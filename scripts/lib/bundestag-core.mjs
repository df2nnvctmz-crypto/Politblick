// Rebuilds roster.json, polls.json and poll-results.json from bundestag.de when
// abgeordnetenwatch.de is unreachable. See bundestag.mjs for the sources.
//
// Design: the last committed abgeordnetenwatch snapshot is the seed, not something to replace.
//   * A vote abgeordnetenwatch already published keeps its poll entry AND its result exactly as
//     they were (its id, URL, topics, summary and Drucksachen are editorial work the Bundestag
//     doesn't publish). The Bundestag's own file for that vote is only used to CHECK the
//     mapping: if the two sources disagree on more than a handful of individual votes, the
//     member matching is wrong and the job stops.
//   * A vote that is new since the snapshot gets a poll entry built from the Bundestag file,
//     with a synthetic id (see syntheticPollId) and no topics/summary/Drucksachen.
//   * The roster is the member list of the newest vote file: existing members keep their
//     abgeordnetenwatch ids (so every URL stays valid), Fraktion changes are picked up, members
//     who left are dropped and new ones get their official Bundestag id.
//
// When abgeordnetenwatch is reachable again, fetch-core rebuilds everything from it as before;
// polls that only existed here then reappear under abgeordnetenwatch's ids.
import {
  FALLBACK_PARTY_COLOR,
  REAL_PARTY_COLORS,
  computePollResult,
  initialsOf,
  makePacer,
  readJsonFile,
} from './common.mjs';
import {
  BT_BASE,
  fetchBundestag,
  fetchStammdatenForTerm,
  fetchVoteList,
  makeMemberMatcher,
  nameKey,
  parseVoteFile,
  syntheticPollId,
} from './bundestag.mjs';

const pace = makePacer(1000);

/** Seat count bounds for a sane vote file (the 21st Bundestag has 630 seats). */
const MIN_BALLOTS = 590;
const MAX_BALLOTS = 740;
/** Roster churn beyond this between two runs means matching broke, not that 15 MPs left. */
const MAX_ROSTER_CHANGES = 15;
/** Share of individual votes on an already-published poll the two sources may disagree on. */
const MAX_DISAGREEMENT = 0.01;

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function totalsOf(result) {
  return `${result.totalYes}/${result.totalNo}/${result.totalAbstain}`;
}

/** Whether a vote passed. Simple majority of votes cast, except for an amendment of the
 * Grundgesetz, which needs two thirds of all members (Art. 79 GG). Kanzlerwahl and other
 * absolute-majority votes aren't distinguishable from the file alone; they are rare and their
 * outcome is the same under both rules unless the margin is razor-thin. */
function acceptedFrom(result, title, seats) {
  if (/grundgesetz/i.test(title || '')) return result.totalYes >= Math.ceil((2 * seats) / 3);
  return result.totalYes > result.totalNo;
}

export async function fetchCoreFromBundestag() {
  const meta = await readJsonFile('meta.json', {});
  const prevRoster = await readJsonFile('roster.json', null);
  const prevPolls = await readJsonFile('polls.json', null);
  const prevResults = await readJsonFile('poll-results.json', null);
  if (!prevRoster?.members?.length || !prevPolls?.length || !prevResults || !meta.legislaturePeriodId) {
    throw new Error('The Bundestag fallback needs an existing snapshot (roster, polls, poll results, meta) to keep ids stable.');
  }
  const period = { id: meta.legislaturePeriodId, label: meta.legislatureLabel };

  const earliest = prevPolls.reduce((min, p) => (p.date < min ? p.date : min), prevPolls[0].date);
  console.log(`Fetching the Bundestag vote list (since ${earliest})…`);
  const list = await fetchVoteList(addDays(earliest, -2), pace);
  console.log(`  ${list.length} votes listed`);
  if (list.length < prevPolls.length * 0.9) {
    throw new Error(`Bundestag vote list has only ${list.length} votes but the snapshot has ${prevPolls.length} — list format changed?`);
  }

  console.log('Downloading each vote file…');
  const files = [];
  for (const entry of list) {
    await pace();
    const parsed = parseVoteFile(await fetchBundestag(entry.xlsxUrl, { binary: true }));
    if (parsed.ballots.length < MIN_BALLOTS || parsed.ballots.length > MAX_BALLOTS) {
      throw new Error(`${entry.xlsxUrl} has ${parsed.ballots.length} ballots — expected one per seat`);
    }
    files.push({ ...entry, ...parsed });
  }
  files.sort((a, b) => b.date.localeCompare(a.date) || b.sitzung - a.sitzung || b.abstimmung - a.abstimmung);
  const wp = files[0].wp;

  // ---- Roster, from the newest vote file ----
  const matchPrev = makeMemberMatcher(prevRoster.members);
  const newest = files[0];
  const members = [];
  const unmatched = [];
  const seen = new Set();
  for (const b of newest.ballots) {
    const m = matchPrev(b);
    if (m && !seen.has(m.id)) {
      seen.add(m.id);
      members.push({ ...m, party: b.party, color: REAL_PARTY_COLORS[b.party] || FALLBACK_PARTY_COLOR });
    } else unmatched.push(b);
  }

  let stammdaten = null;
  const stammdatenFor = async (ballot) => {
    stammdaten ??= await fetchStammdatenForTerm(wp);
    const matchSd = makeMemberMatcher(stammdaten.map((s) => ({ ...s, name: s.displayName, party: null })));
    return matchSd({ ...ballot, party: null });
  };
  const newMembers = [];
  for (const b of unmatched) {
    const sd = await stammdatenFor(b);
    // Not in the Stammdaten yet (it is refreshed every few months): a stable id from the name,
    // in a range that can't collide with abgeordnetenwatch's or the Bundestag's ids.
    const id = sd?.btId ?? 99_000_000 + (Math.abs([...nameKey(b.displayName)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7)) % 1_000_000);
    const name = b.displayName.replace(/^(Dr\.|Prof\.)\s+/g, '').trim();
    newMembers.push({
      id,
      mandateId: id,
      name,
      party: b.party,
      color: REAL_PARTY_COLORS[b.party] || FALLBACK_PARTY_COLOR,
      constituency: sd?.constituency ?? '',
      initials: initialsOf(name),
      profileUrl: `${BT_BASE}/abgeordnete`,
      photoUrl: null,
    });
  }
  members.push(...newMembers);
  members.sort((a, b) => a.name.localeCompare(b.name, 'de'));
  const removed = prevRoster.members.filter((m) => !seen.has(m.id));
  console.log(`  roster: ${members.length} members (${newMembers.length} new, ${removed.length} left)`);
  for (const m of newMembers) console.log(`    + ${m.name} (${m.party})`);
  for (const m of removed) console.log(`    - ${m.name} (${m.party})`);
  if (newMembers.length > MAX_ROSTER_CHANGES || removed.length > MAX_ROSTER_CHANGES) {
    throw new Error(`Roster changed by +${newMembers.length}/-${removed.length} in one run — member matching is probably broken.`);
  }

  // Everyone a ballot can belong to: current members plus those who left since the snapshot.
  const matchAny = makeMemberMatcher([...members, ...removed]);

  const resultFromFile = async (file) => {
    const raw = [];
    for (const b of file.ballots) {
      let m = matchAny(b);
      if (!m) {
        const sd = await stammdatenFor(b);
        if (!sd) throw new Error(`Cannot identify "${b.displayName}" (${b.party}) in ${file.xlsxUrl}`);
        m = { mandateId: sd.btId, name: sd.displayName };
      }
      raw.push({ mandate: { id: m.mandateId, label: m.name }, fraction: { label: b.party }, vote: b.vote });
    }
    return computePollResult(raw);
  };

  // ---- Polls ----
  const usedPrev = new Set();
  const polls = [];
  const pollResults = {};
  let checked = 0;
  for (const file of files) {
    const fresh = await resultFromFile(file);
    const candidates = prevPolls.filter(
      (p) => !usedPrev.has(p.id) && prevResults[p.id] && Math.abs(Date.parse(p.date) - Date.parse(file.date)) <= 86_400_000,
    );
    // Totals alone can't identify the vote: the official file and abgeordnetenwatch differ by a
    // vote or two after corrections, and two votes on one day can be only a few votes apart
    // (5 Dec 2025: 454/130/0 and 455/130/3). Comparing member by member can: the same vote
    // agrees on ~99%+ of ballots, a different one on far fewer.
    let prev = null;
    let bestDisagree = Infinity;
    for (const p of candidates) {
      const before = new Map(prevResults[p.id].votes.map((v) => [v.mandateId, v.vote]));
      let disagree = 0;
      for (const v of fresh.votes) if (before.has(v.mandateId) && before.get(v.mandateId) !== v.vote) disagree++;
      if (disagree < bestDisagree) {
        bestDisagree = disagree;
        prev = p;
      }
    }
    if (prev && bestDisagree > fresh.votes.length * MAX_DISAGREEMENT) prev = null;

    if (prev) {
      usedPrev.add(prev.id);
      if (bestDisagree > 0) {
        console.log(`  poll ${prev.id}: ${bestDisagree} individual vote(s) differ from the official file (${totalsOf(prevResults[prev.id])} vs ${totalsOf(fresh)}) — keeping the snapshot`);
      }
      checked++;
      polls.push(prev);
      pollResults[prev.id] = prevResults[prev.id];
      continue;
    }

    const id = syntheticPollId(file.wp, file.sitzung, file.abstimmung);
    const title = file.title || `Namentliche Abstimmung vom ${file.date.split('-').reverse().join('.')}`;
    polls.push({
      id,
      title,
      date: file.date,
      topic: '',
      topics: [],
      accepted: acceptedFrom(fresh, title, members.length),
      url: file.pdfUrl || file.xlsxUrl,
      drucksachen: [...new Set([...title.matchAll(/\b(\d{2})\/(\d{2,6})\b/g)].map((m) => `${m[1]}/${Number(m[2])}`))],
      summary: null,
      source: 'bundestag',
    });
    pollResults[id] = fresh;
    console.log(`  new vote ${id} (${file.date}): ${title} — ${totalsOf(fresh)}`);
  }

  // Published by abgeordnetenwatch but not (or no longer) in the Bundestag's list: keep it.
  for (const p of prevPolls) {
    if (usedPrev.has(p.id)) continue;
    console.warn(`  poll ${p.id} (${p.date}, ${p.title}) not found in the Bundestag list — kept from the snapshot`);
    polls.push(p);
    pollResults[p.id] = prevResults[p.id];
  }
  const keptOnly = prevPolls.length - usedPrev.size;
  if (keptOnly > Math.max(3, prevPolls.length * 0.05)) {
    throw new Error(`${keptOnly} of ${prevPolls.length} known polls could not be matched to a Bundestag vote file — matching is broken.`);
  }

  polls.sort((a, b) => b.date.localeCompare(a.date));
  console.log(`  ${polls.length} polls (${checked} cross-checked against the snapshot, ${polls.length - checked - keptOnly} new)`);
  return { period, members, polls, pollResults };
}
