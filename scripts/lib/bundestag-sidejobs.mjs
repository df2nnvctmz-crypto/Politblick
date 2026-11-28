// Rebuilds sidejobs.json from the members' profile pages on bundestag.de when abgeordnetenwatch
// is unreachable. See bundestag.mjs for the page format.
//
// Like the core fallback, the last abgeordnetenwatch snapshot is the seed. abgeordnetenwatch
// copies these disclosures from the same pages but adds topics (which build-lobby-links.mjs
// matches on) and sometimes splits one Bundestag entry into several. So, per member:
//   * a disclosure the snapshot already has (same category, same organisation, same income)
//     keeps the snapshot's entries unchanged — ids, topics and all;
//   * a disclosure that is new on the Bundestag page is added (no topics, synthetic id);
//   * an income that changed replaces the snapshot's entries for that disclosure;
//   * a snapshot entry the page no longer lists is dropped.
// Guards stop the job if profile pages can't be found or parsed for more than a few members,
// or if an implausible share of existing disclosures would disappear.
import { makePacer, normalizeOrgName, readJsonFile } from './common.mjs';
import {
  fetchBundestag,
  fetchMemberDirectory,
  makeMemberMatcher,
  parseDisclosures,
  parseProfileName,
  syntheticSidejobId,
} from './bundestag.mjs';

const pace = makePacer(1200);

/** Members whose profile page may be missing or unparseable before the job refuses. */
const MAX_MISSING_SHARE = 0.03;
/** Share of the snapshot's disclosures that may vanish in one run before the job refuses. */
const MAX_DROPPED_SHARE = 0.05;

function sameOrg(prevOrg, entry) {
  const p = normalizeOrgName(prevOrg);
  if (!p) return false;
  const a = normalizeOrgName(entry.organization);
  const b = normalizeOrgName(entry.organizationFull);
  return p === a || p === b || b.startsWith(p) || p.startsWith(a);
}

/** Merges one member's Bundestag disclosures onto their snapshot entries. Exported for tests. */
export function mergeMemberDisclosures(mandateId, prevEntries, btEntries) {
  const used = new Set();
  const out = [];
  let added = 0;
  for (const entry of btEntries) {
    const group = prevEntries.filter((p, i) => !used.has(i) && p.categoryLabel === entry.categoryLabel && sameOrg(p.organization, entry));
    const incomeMatches = entry.income == null || group.some((p) => p.income === entry.income);
    if (group.length > 0 && incomeMatches) {
      for (const p of group) used.add(prevEntries.indexOf(p));
      out.push(...group);
      continue;
    }
    for (const p of group) used.add(prevEntries.indexOf(p));
    out.push({
      id: syntheticSidejobId(mandateId, entry),
      title: entry.title || entry.organization,
      jobTitleExtra: null,
      organization: entry.organization || null,
      categoryLabel: entry.categoryLabel,
      income: entry.income,
      incomeLevel: entry.incomeLevel,
      interval: entry.interval,
      topics: [],
      additionalInfo: entry.additionalInfo,
    });
    added++;
  }
  const dropped = prevEntries.length - used.size;
  return { entries: out, added, dropped };
}

export async function fetchSidejobsFromBundestag() {
  const roster = await readJsonFile('roster.json', null);
  const prev = await readJsonFile('sidejobs.json', null);
  if (!roster?.members?.length || !prev) {
    throw new Error('The Bundestag fallback needs the existing roster.json and sidejobs.json snapshot.');
  }
  const match = makeMemberMatcher(roster.members);

  console.log('Fetching the Bundestag member directory…');
  const directory = await fetchMemberDirectory(pace);
  console.log(`  ${directory.length} profile pages listed`);

  console.log('Reading each profile page…');
  const result = {};
  const found = new Set();
  let unparseable = 0;
  let added = 0;
  let dropped = 0;
  let done = 0;
  for (const { url } of directory) {
    await pace();
    const html = await fetchBundestag(url);
    const name = parseProfileName(html);
    const surname = name ? name.replace(/\([^)]*\)/g, '').trim().split(/\s+/).pop() : '';
    const member = name ? match({ displayName: name, surname, firstName: name.split(/\s+/)[0], party: null }) : null;
    if (!member || found.has(member.mandateId)) continue; // former member, or a duplicate listing
    const disclosures = parseDisclosures(html);
    if (disclosures === null) {
      unparseable++;
      console.warn(`  no disclosure section on ${url} (${name}) — keeping the snapshot's entries`);
      if (prev[member.mandateId]) result[member.mandateId] = prev[member.mandateId];
      found.add(member.mandateId);
      continue;
    }
    found.add(member.mandateId);
    const merged = mergeMemberDisclosures(member.mandateId, prev[member.mandateId] ?? [], disclosures);
    added += merged.added;
    dropped += merged.dropped;
    if (merged.entries.length > 0) result[member.mandateId] = merged.entries;
    done++;
    if (done % 50 === 0) console.log(`  ${done} members…`);
  }

  const missing = roster.members.filter((m) => !found.has(m.mandateId));
  for (const m of missing) {
    console.warn(`  no profile page found for ${m.name} — keeping the snapshot's entries`);
    if (prev[m.mandateId]) result[m.mandateId] = prev[m.mandateId];
  }
  if (missing.length + unparseable > roster.members.length * MAX_MISSING_SHARE) {
    throw new Error(`${missing.length} members without a profile page and ${unparseable} unparseable — the page format probably changed.`);
  }
  const prevTotal = Object.values(prev).reduce((n, l) => n + l.length, 0);
  if (dropped > prevTotal * MAX_DROPPED_SHARE) {
    throw new Error(`${dropped} of ${prevTotal} existing disclosures would disappear — the page format probably changed.`);
  }
  console.log(`  ${Object.keys(result).length} members with disclosures; ${added} new or changed entries, ${dropped} dropped`);
  return result;
}
