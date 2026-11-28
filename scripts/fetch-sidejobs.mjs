#!/usr/bin/env node
// Fetches disclosed outside income (Nebeneinkuenfte) for every current member. This changes
// far less often than votes, and at ~630 requests it's the slow one (~25 min paced under the
// rate limit), so it runs on its own, less frequent schedule rather than alongside fetch-core.
//
// If abgeordnetenwatch is unreachable, the same file is rebuilt from the members' profile pages
// on bundestag.de instead — see lib/bundestag-sidejobs.mjs.
import {
  API_BASE,
  fetchAllPaginated,
  fetchCurrentLegislaturePeriod,
  makePacer,
  transformMandate,
  transformSidejob,
  writeJsonFile,
  writeMetaFile,
} from './lib/common.mjs';
import { fetchSidejobsFromBundestag } from './lib/bundestag-sidejobs.mjs';

const pace = makePacer(2500); // slower pace — this script alone makes ~630 requests

async function fetchFromAbgeordnetenwatch() {
  console.log('Fetching current legislature period…');
  const period = await fetchCurrentLegislaturePeriod();

  console.log('Fetching roster (candidacies-mandates)…');
  await pace();
  const rawMandates = await fetchAllPaginated(
    (start, end) => `${API_BASE}/candidacies-mandates?parliament_period=${period.id}&range_start=${start}&range_end=${end}`,
    pace,
  );
  const members = rawMandates.map(transformMandate).filter(Boolean);
  console.log(`  ${members.length} members`);

  console.log('Fetching sidejobs for each member…');
  const sidejobsByMandate = {};
  let done = 0;
  for (const member of members) {
    await pace();
    const raw = await fetchAllPaginated(
      (start, end) => `${API_BASE}/sidejobs?mandates=${member.mandateId}&range_start=${start}&range_end=${end}`,
      pace,
    );
    if (raw.length > 0) sidejobsByMandate[member.mandateId] = raw.map(transformSidejob);
    done++;
    if (done % 50 === 0) console.log(`  ${done}/${members.length}…`);
  }
  console.log(`  ${Object.keys(sidejobsByMandate).length} members with at least one disclosed activity`);
  return sidejobsByMandate;
}

async function main() {
  let sidejobsByMandate;
  let source = 'abgeordnetenwatch';
  try {
    sidejobsByMandate = await fetchFromAbgeordnetenwatch();
  } catch (e) {
    console.warn(`abgeordnetenwatch.de is unavailable: ${e.message}`);
    console.warn('Falling back to the members\' profile pages on bundestag.de.');
    if (process.env.GITHUB_ACTIONS) console.log(`::warning title=fetch-sidejobs fallback::abgeordnetenwatch.de unavailable (${e.message.slice(0, 200)}); used bundestag.de instead.`);
    sidejobsByMandate = await fetchSidejobsFromBundestag();
    source = 'bundestag';
  }

  await writeJsonFile('sidejobs.json', sidejobsByMandate);
  await writeMetaFile({ sidejobsGeneratedAt: new Date().toISOString(), sidejobsSource: source });

  console.log(`Done (source: ${source}).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
