// Rebuilds sidejobs.json from the members' profile pages on bundestag.de when abgeordnetenwatch
// is unreachable. See bundestag.mjs for the page format.
//
// Like the core fallback, the last abgeordnetenwatch snapshot is the seed. abgeordnetenwatch
// copies these disclosures from the same pages but adds topics (which build-lobby-links.mjs
// matches on) and sometimes splits one Bundestag entry into several. So, per member:
//   * a disclosure the snapshot already has keeps the snapshot's entry unchanged — id, title,
//     topics and all (see mergeMemberDisclosures for how "the same" is decided);
//   * a disclosure that is new on the Bundestag page is added (no topics, synthetic id);
//   * a snapshot entry the page no longer lists, or lists differently, is dropped.
// Guards stop the job if profile pages can't be found or parsed for more than a few members,
// or if the number of entries or the total disclosed income moves implausibly far.
import { makePacer, normalizeOrgName, readJsonFile } from './common.mjs';
import {
  fetchBundestag,
  fetchMemberDirectory,
  makeMemberMatcher,
  parseDisclosures,
  parseProfileName,
  syntheticSidejobId,
} from './bundestag.mjs';

// BT_CACHE_DIR (development only, see fetchBundestag) replays cached pages, which need no pacing.
const pace = process.env.BT_CACHE_DIR && process.env.BT_NO_PACE ? async () => {} : makePacer(1200);

/** Members whose profile page may be missing or unparseable before the job refuses. */
const MAX_MISSING_SHARE = 0.03;
/** How far entry count or total income may move in one run before the job refuses. */
const MAX_SHRINK = 0.1;

function sameOrg(prevOrg, entry) {
  const p = normalizeOrgName(prevOrg);
  if (!p) return false;
  const a = normalizeOrgName(entry.organization);
  const b = normalizeOrgName(entry.organizationFull);
  return p === a || p === b || b.startsWith(p) || p.startsWith(a);
}

/** Merges one member's Bundestag disclosures onto their snapshot entries. Exported for tests.
 *
 * A paid entry is recognised by category and exact amount (amounts to the cent are distinctive;
 * among equal amounts, the one with the same organisation is preferred). An unpaid entry by
 * category and organisation; abgeordnetenwatch sometimes splits one into several ("Mitglied des
 * Vorstandes" / "Schatzmeister"), so every snapshot entry of that group is kept. */
export function mergeMemberDisclosures(mandateId, prevEntries, btEntries) {
  const used = new Set();
  const out = [];
  let added = 0;
  const free = (pred) => prevEntries.map((p, i) => [p, i]).filter(([p, i]) => !used.has(i) && pred(p));
  for (const entry of btEntries) {
    if (entry.income != null) {
      const sameAmount = free((p) => p.categoryLabel === entry.categoryLabel && p.income === entry.income);
      const pick = sameAmount.find(([p]) => sameOrg(p.organization, entry)) ?? sameAmount[0];
      if (pick) {
        used.add(pick[1]);
        out.push(pick[0]);
        continue;
      }
    } else {
      const group = free((p) => p.categoryLabel === entry.categoryLabel && p.income == null && sameOrg(p.organization, entry));
      if (group.length > 0) {
        for (const [p, i] of group) {
          used.add(i);
          out.push(p);
        }
        continue;
      }
    }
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
  const droppedEntries = prevEntries.filter((_, i) => !used.has(i));
  return { entries: out, added, dropped: droppedEntries.length, droppedEntries };
}

/** Annualised disclosed income, the figure the site ranks members by. */
function annualIncome(byMandate) {
  let sum = 0;
  for (const list of Object.values(byMandate)) for (const j of list) sum += (j.interval === 'monthly' ? 12 : 1) * (j.income ?? 0);
  return sum;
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
  const unmatchedPages = [];
  const droppedEntries = [];
  let added = 0;
  let dropped = 0;
  let done = 0;
  for (const { url } of directory) {
    await pace();
    const html = await fetchBundestag(url);
    const name = parseProfileName(html);
    // "Prof. Dr. Anna Rathert (Fulda)" → first names ["Anna"], surname "Rathert".
    const tokens = (name || '').replace(/\([^)]*\)/g, ' ').replace(/\b(Prof|Dr|Frhr|Freiherr)\.?(?=\s|$)/g, ' ').trim().split(/\s+/);
    const surname = tokens[tokens.length - 1] ?? '';
    const member = name ? match({ displayName: name, surname, firstName: tokens.slice(0, -1).join(' '), party: null }) : null;
    if (!member) unmatchedPages.push({ url, name });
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
    for (const d of merged.droppedEntries) droppedEntries.push({ member: member.name, ...d });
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
  if (process.env.BT_DEBUG_FILE) {
    const { writeFileSync } = await import('node:fs');
    writeFileSync(process.env.BT_DEBUG_FILE, JSON.stringify({ unmatchedPages, droppedEntries }, null, 1));
  }
  // A changed page format shows up as entries or income going missing wholesale. Disclosures
  // accumulate over a term, so a real week-on-week drop of a tenth is not plausible.
  const count = (byMandate) => Object.values(byMandate).reduce((n, l) => n + l.length, 0);
  const [prevCount, newCount] = [count(prev), count(result)];
  const [prevIncome, newIncome] = [annualIncome(prev), annualIncome(result)];
  console.log(`  entries ${prevCount} → ${newCount}, annualised income ${Math.round(prevIncome)} € → ${Math.round(newIncome)} €`);
  if (newCount < prevCount * (1 - MAX_SHRINK) || newIncome < prevIncome * (1 - MAX_SHRINK) || newIncome > prevIncome * (1 + MAX_SHRINK)) {
    throw new Error('Disclosure count or total income moved by more than 10% in one run — the page format probably changed.');
  }
  console.log(`  ${Object.keys(result).length} members with disclosures; ${added} new or changed entries, ${dropped} dropped`);
  return result;
}
