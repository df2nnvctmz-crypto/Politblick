# Politblick

## Data pipeline

There is no backend. Every dataset is fetched on a schedule by GitHub Actions, committed to
this repo, and served as static JSON — so visitor traffic never reaches the upstream APIs.

| Script | Source | Writes | Schedule |
| --- | --- | --- | --- |
| `fetch-core.mjs` | abgeordnetenwatch, fallback bundestag.de | `public/data/roster,polls,poll-results.json` | every 4 h |
| `fetch-sidejobs.mjs` | abgeordnetenwatch, fallback bundestag.de | `public/data/sidejobs.json` | daily |
| `fetch-lobbyregister.mjs` | Lobbyregister API v2 | `data/lobby-register.json` | weekly |
| `fetch-parteispenden.mjs` | bundestag.de (HTML) | `public/data/party-donations.json` | daily |
| `fetch-committees.mjs` | abgeordnetenwatch (keeps snapshot if unreachable) | `public/data/committees.json` | weekly |
| `fetch-hearings.mjs` | bundestag.de (HTML) | `data/hearings.json` | every 4 h, incremental (full re-crawl weekly) |
| `build-hearings.mjs` | *(no network)* | `public/data/hearings.json` | after `fetch-hearings` and `fetch-lobbyregister` |
| `fetch-history.mjs` | abgeordnetenwatch | `public/data/vote-history.json` | manual (`workflow_dispatch`) |
| `build-vote-history-summary.mjs` | *(no network)* | `public/data/vote-history-summary.json` | same job as `fetch-history` |
| `verify-vote-history-summary.mjs` | *(no network)* | *(checks only)* | that job **and** every deploy |
| `build-lobby-links.mjs` | *(no network)* | `public/data/lobby-links.json` | after every fetch |
| `build-stories.mjs` | *(no network)* | `public/data/stories.json` | after `fetch-core` and `fetch-parteispenden` |
| `verify-stories.mjs` | *(no network)* | *(checks only)* | every deploy |

`data/` is **not** served — it holds the ~5 MB register snapshot that only the derive step
reads. Only `public/data/` reaches the browser.

### Fallback when abgeordnetenwatch is unreachable

Since late November 2026 abgeordnetenwatch's API answers automated clients with a BunnyCDN bot
challenge (`HTTP 403` with a `cdn-challenge` header). `fetchJson` recognises that and fails at
once, and `fetch-core` and `fetch-sidejobs` then rebuild the same files from the Bundestag's own
publications (`scripts/lib/bundestag*.mjs`):

- **Votes:** the XLSX file of every namentliche Abstimmung, from the vote list on bundestag.de.
  A vote abgeordnetenwatch already published keeps its entry and result unchanged; the official
  file is only used to cross-check the member matching, vote by vote. A vote that is new gets an
  entry built from the file, with a synthetic id (`21113001` = term 21, session 113, vote 1) and
  no topics, summary or Drucksachen, since those are abgeordnetenwatch's editorial additions.
- **Roster:** the member list of the newest vote file. Existing members keep their ids, so every
  URL stays valid; new members get their id from the official MdB-Stammdaten.
- **Sidejobs:** the "Veröffentlichungspflichtige Angaben" on each member's profile page, merged
  onto the snapshot so existing entries keep their ids and topics.

Strict guards (ballots per file, roster churn, share of known votes that match, share of
disclosures that vanish) stop the job instead of publishing data from a page whose format
changed. The run is marked with a warning annotation, and `meta.json` records
`coreSource`/`sidejobsSource`. Once abgeordnetenwatch answers again, everything is rebuilt from
it as before; polls that only existed in the fallback then return under abgeordnetenwatch's ids.

### The vote archive, and why it is not on a schedule

`fetch-history.mjs` backfills *closed* legislature periods — currently 132 (2021-2025) and 111
(2017-2021). Closed periods are immutable, so it runs once by hand, the result is committed,
and the every-4h `fetch-core.mjs` keeps touching only the current term forever after. Adding an
older term (97, 83, 67 — back to 2005) is a one-line change to `HISTORY_PERIOD_IDS`.

The point of it is base rates. A single overlap between a member's declared role and a vote is
noise; the same member breaking with their fraction on the fourth energy bill in eight years is
a pattern, and only an archive can tell those apart. Nothing about the *claims* the site makes
changes — it is the same declarations, measured against more votes.

`vote-history.json` is not shaped like `poll-results.json`. That format repeats each member's
name and party inside every vote row, which costs 2.9 MB for 63 polls and would cost ~17 MB for
338. Instead each archived poll carries two strings aligned to that period's member index: one
character per member for the vote, one for the fraction they held **on the day of that vote**.
The second string is not redundant with the member's roster party — members change fraction
mid-term, and "voted against their own fraction" is only meaningful against the fraction they
actually sat in at the time.

Vote rows are deduplicated per mandate first (`dedupeVotesByMandate`), because abgeordnetenwatch
sometimes returns several rows for the same member on the same poll — six identical "no" rows for
one member on poll 4119, and occasionally contradictory ones (one "yes" *and* one "no"). They
cluster around members who left their fraction mid-term. This matters beyond the duplicated member:
counting every row inflates that whole fraction's tally, and on a close vote that can move its
majority line, which is what "voted against their own fraction" is measured against for *every*
member of the fraction. A cast vote beats a `no_show`; two different cast votes are unresolvable,
so that mandate is dropped from that poll rather than guessed at.

Alongside them each archived poll stores the same `partyBreakdown` (with its `majority`) that
`computePollResult` writes into `poll-results.json`, produced by the same exported `majorityOf`.
That is what lets `src/voteHistory.ts` rebuild an ordinary `PollResult` from an archived poll and
call `computeMemberAlignment()` **unchanged** — so a vote from 2019 and a vote from last week are
judged by one definition of "against their own fraction", not two that can drift apart. The
frontend never re-derives a majority line of its own.

`vote-history.json` is deliberately *not* part of `useSnapshot()`. It is ~1.3 MB and only a member
profile needs it, whereas the snapshot blocks the first paint of every page — so it is fetched on
first use and cached for the session, and a visitor who never opens a profile never pays for it.

The landing page needs one line of that context per member, and pulling 2.6 MB into the first page
every visitor sees — most of whom never scroll that far — would be a real regression for a single
sentence. So `build-vote-history-summary.mjs` derives `vote-history-summary.json`: per-politician
aggregates only, **15 KB gzipped**, small enough to sit in the blocking snapshot. It carries no
per-vote detail, so profiles still read the full archive.

That summary necessarily restates the alignment rule `computeMemberAlignment()` owns, because one
runs in Node at build time and the other in the browser. Two implementations of a rule that decides
whether a named person "voted against their party" will drift eventually, and the failure is silent
— a wrong percentage looks exactly like a right one. `verify-vote-history-summary.mjs` therefore
rebuilds every fraction's majority from the raw vote strings, sharing no code with either side, and
exits non-zero on any disagreement.

It is wired in twice so that is not left to memory. `fetch-history.yml` (manual only — closed terms
are immutable, so a schedule would spend ~600 requests reproducing a byte-identical file) fetches,
rebuilds the summary and verifies in one job, committing nothing if the check fails. And every
deploy runs it before `npm run build`, so a stale summary blocks the release rather than publishing
wrong loyalty percentages about named people. It catches four cases: a mismatched number, a summary
missing while the archive is present, a summary built from a *different* archive than the committed
one (the summary carries the archive's own `generatedAt` for exactly this), and — exiting 0 — a
checkout with no archive at all, so a data-less clone still builds.

That timestamp inheritance is also why the builder is a pure function of its input: rebuilding it
produces byte-identical output, so the check can run anywhere without creating spurious diffs.

The profile shows it as a "Langzeit-Bilanz": the member's divergence count over every archived
vote, **next to their own fraction's average on those same votes**. The comparison is the point.
97% loyalty reads as independent beside a fraction at 99% and as unremarkable beside one at 95%,
and only the second number tells you which.

**The archive holds only *completed* terms — 2005-09-18 to 2025-03-24.** The current term is not in
it, and is not in any long-run figure. That boundary is easy to lose sight of, because a member's
long-run loyalty is rendered directly above a list of their current-term votes which it does not
count; every such figure therefore carries the range (`2005–2025`) rather than an open-ended
"seit 2005", which read as "through today". Adding the current term would mean re-running
`fetch-history.mjs` on every core refresh instead of once, so the split is deliberate — but if the
two are ever merged, the labels are the thing to fix first.

63% of current members have an earlier mandate on
file; for the rest the section says so plainly rather than showing a misleading zero.

`data/topic-merge-map.json` reconciles the topic vocabulary across terms: the 2017-2021
Bundestag used 39 topic labels where the current one uses 23. It maps only genuine *renamings*
(`Naturschutz` → `Umwelt`). Where a retired label was **split** across several current ones —
`Innere Angelegenheiten` is now three separate labels — it is deliberately left unmapped, since
guessing which half a vote belonged to would file real votes under a topic they were never
about. The script validates every mapping target against the live current vocabulary and fails
loudly rather than emitting a topic key that matches nothing.

### Why fetch and derive are separate

`build-lobby-links.mjs` makes no network calls. The matching rules (name normalisation, which
declared ties count, how a curated stance applies) are the part that changes most often, so
iterating on them is `node scripts/build-lobby-links.mjs` against committed inputs — two
seconds, and a reviewable diff — rather than a fresh 140-request crawl.

### How the lobby join works

The Lobbyregister records which Bundestag *Drucksache* each organisation lobbies on. Poll
records from abgeordnetenwatch link to their Drucksachen in `field_intro`. Normalising both to
`21/5921` form joins the two, connecting an organisation to a specific roll-call vote — and via
the vote record, to how each member voted.

Members are connected to organisations through their own declared outside roles
(`sidejobs.json`), matched on exact normalised organisation name. Exact rather than fuzzy is
deliberate: a false positive attaches a lobbying tie to the wrong person.

A weaker second tier — "same policy area", `topicalTies` in the output — catches ties where the
organisation never cited the specific Drucksache: a member's org lists a *specific* field of
interest (never a generic one — see `data/lobby-topic-map.json`'s own guardrails) that matches
the poll's topic. Matching uses **every** topic a poll carries, not just the first: 71% of polls
are tagged with more than one, and six labels (Verkehr, Wirtschaft, Staat und Verwaltung, Soziale
Sicherung, Innere Sicherheit, Wissenschaft) never appear first at all. Keying off the first alone
meant a bill tagged `["Wirtschaft", "Energie"]` was tested only against the (unmapped) Wirtschaft
fields and produced no energy ties at all — and no committee boost for the members actually
sitting on the energy committee. `poll.topic` remains the primary label for display;
`poll.topics` is what anything matching on topic must use.

Matching on every topic also makes the *topic map* carry more weight, which exposed a second
problem: a topic can be non-discriminating even when its fields are perfectly specific.
`Öffentliche Finanzen, Steuern und Abgaben` sits on 25% of polls but is the primary topic of
almost none of them, so it tied every registered bank to every budget-adjacent bill — including
the Chancellery's own budget. It is now unmapped, and the map's `_readme` records why. Committee membership (`committees.json`) can promote a topical tie: if the
member also sits on the Bundestag committee actually responsible for that topic — a fact that
comes for free from abgeordnetenwatch's own data, since committees carry the same topic
vocabulary as polls — that's flagged as `onRelevantCommittee`, a materially stronger, still
non-document signal. Never conflate either tier with a declared-Drucksache conflict in the UI.

`partyLobbySummary` and the organisation-centric lookups (`useOrgList`/`useOrgDetail` in
`src/lobby.ts`) are pure re-views of the same joined data from a different angle — no new
fetching, just aggregating `affiliations` by party or by organisation instead of by member.

### Committee hearings

Before most bills come to a vote, the committee in charge holds a public hearing and publishes the
written statements submitted for it. `fetch-hearings.mjs` scrapes every committee's hearing pages;
`build-hearings.mjs` links statement authors to the Lobbyregister; the bill page joins a hearing to
a vote in the browser, on the Drucksache numbers both carry. The rules live in
`scripts/lib/hearings.mjs` and are pinned by `hearings.test.mjs`. The point of all of them is that
nothing unparseable or unmatched is ever turned into a claim:

- **Hearing ↔ vote only through a shared Drucksache.** Never by title or topic. The numbers come from
  the page's document list, the agenda line, or the *first* paragraph of the write-up — never the
  rest of the prose, which cites neighbouring laws. The first paragraph was checked against the
  document list on every page that has both (49/49 agreed); without it the Arbeit-und-Soziales,
  Recht and Verkehr committees, which publish no document list, would have no Drucksache at all.
- **A hearing covers the bill as it stood that day.** Committees amend bills after hearing them,
  and sometimes graft unrelated measures onto them — the 2026 Tankrabatt was inserted into an
  insurance-supervision bill (21/6561) whose hearing never discussed fuel. The Drucksache join
  cannot see that, so every hearing card says so, unconditionally.
- **Register links on the name only, strictly.** Exact after `normalizeOrgName`, or with one trailing
  upper-case acronym dropped (`… (DGB)`), or with a trailing city dropped *if* it is the register
  entry's own city. A name two register entries share is never linked. `data/hearing-org-aliases.json`
  holds hand-reviewed exceptions in both directions, and an alias to an unknown id fails the build.
  At the first crawl that linked 303 of 1,700 statements (201 distinct name pairs, all reviewed by hand).
- **Names stay the Bundestag's.** The author is the link text minus only what provably is not a
  name: the document number, "Stellungnahme" and a lower-case article, a trailing Drucksache
  reference or "zur NN. Sitzung …". Some committees end every label with the hearing's topic
  ("… - Deutscher Anwaltverein - Nachrichtendienstrecht"); that segment is removed only when at
  least three and at least half of that hearing's statements share it — an affiliation two experts
  share (ver.di on 2 of 42) is kept. `build-hearings.mjs` re-derives names from the stored labels,
  so a rule change is a re-run, not a re-crawl.
- **People are never their employer.** "Prof. Dr. X, Universität Y" is an expert speaking for
  themself, so a statement by a person is never linked to the institution named next to them.
- **A statement is not a position.** It shows that someone commented, not which way; the PDF is linked.
- **No match is not a negative.** A vote with no hearing shows no hearings section rather than
  "no hearing took place", and an unlinked author is shown in the Bundestag's own spelling without
  any claim about whether they are registered.

The crawl fails instead of writing when any request fails, when fewer than 15 committees are found,
or when it finds more than 15% fewer hearings than the last snapshot — a layout change on
bundestag.de returns *fewer* pages rather than an error, and committing that would quietly remove
hearings from bill pages. `HEARINGS_ALLOW_SHRINK=1` accepts a genuine drop (a new term).

It runs every 4 hours, like the core data, because a fast-tracked bill can be heard and voted on
in the same week. Runs are incremental: the committee listings are read every time (that is how new
and withdrawn hearings are found), but a hearing page is only re-read when it is new, upcoming,
undated or at most 30 days old; older ones are reused from the snapshot. Once a week, or with
`HEARINGS_FULL=1`, every page is re-read. A run that finds nothing new writes nothing, so it makes
no commit.

### What this data cannot show

Germany publishes **no register of meetings between lobbyists and MPs**. Nothing here is a
recorded contact — it is organisations' and members' own declarations.

The register also never records whether an organisation was *for* or *against* a bill. That
direction is therefore never inferred. `data/lobby-positions.json` is a hand-curated,
source-linked file, and it is the only thing that can make the site claim someone "voted
against this organisation's position". Where no curated stance exists, the organisation's own
wording is shown and no direction is asserted.

## Sitzungswochen-Briefing

`build-stories.mjs` writes one briefing per *Sitzungswoche* — an ISO week (keyed by its Monday)
in which at least one roll-call vote happened, read straight off `polls.json`. There is no
hand-kept sitting calendar. Output is:

- `public/data/stories.json` — a compact index of every week (~2 KB gzipped). It rides in the
  blocking snapshot and powers the landing-page tiles (three most recent) and the "Briefing
  anzeigen" buttons on `/abstimmungen` (every week).
- `public/data/stories/<montag>.json` — one week's full briefing. Its page
  (`/sitzungswoche/<montag>`, prerendered like the rest) lazy-loads it on first use.

The landing-page tile is an overview only — a line of key numbers. The detail page is where the
prose lives: a lead sentence sits next to each chart so the text explains the numbers where
they are shown.

Donations are partitioned across the weeks by publication date: week *i* owns everything
published in `[Monday(i), Monday(i+1))`, and the newest week owns everything from its Monday
on. Nothing published in a sitting break is lost — it falls into the next week. Donations
published before the term's first sitting week belong to no week (no "previous week" for them
to be *since*), which is also why the term's first sitting week is the only one allowed to
carry no new donation.

**No prose is written here.** The briefing reads as sentences, but every one of them is a
template with number slots in `src/data.ts` (`TRANSLATIONS`, the `SITZUNGSWOCHE` block) — the
component only picks which template applies (one vote vs. several, some divergence vs. none, …)
and fills the slots. The whole value is that each number checks against a source, so a
generated sentence — one nobody verified — costs more than it adds. `build-stories.mjs` emits
numbers, ids, and labels that are themselves data.

Like `build-vote-history-summary.mjs`, it restates a frontend rule (`computeDivergences`) in
Node and inherits `generatedAt` from its inputs so an unchanged rebuild is an empty diff.
`verify-stories.mjs` recomputes every issue's divergence counts and donation sums from the raw
snapshots, shares no code with the builder, and fails the deploy on any disagreement or on a
stale build.

## Tests

`npm test` (vitest, `npm run test:watch` to iterate). Every deploy runs it before `npm run
build`, alongside `verify-vote-history-summary.mjs` and `verify-stories.mjs`, so a broken join
key blocks the release rather than publishing a wrong figure about a named person.

They cover the **pure functions that decide what the site asserts about an identifiable
person** — not the rendering. Four things, and deliberately only those:

| File | What it pins |
| --- | --- |
| `scripts/lib/common.test.mjs` | The join keys: which fraction a vote was cast under, and whether two spellings are one organisation |
| `scripts/lib/hearings.test.mjs` | Which hearing statement is shown as coming from a registered organisation, and which Drucksachen a hearing is tied to |
| `src/polls.test.ts` | What "Parteitreue" and "gegen die eigene Fraktion" count, and what they refuse to count |
| `src/donations.test.ts` | That one donor is summed once across every spelling the Bundestag publishes them under |
| `src/format.test.ts`, `src/sorting.test.ts`, `src/urlParams.test.ts` | Name transliteration, null ordering, and that already-shared URLs keep resolving |

Most of the cases are regressions with the bug written into the comment, because the failures
that matter here are all silent: a name that normalises wrong does not throw, it attaches a
lobbying tie to the wrong politician, and the page looks exactly the same either way. The
same reasoning as `verify-vote-history-summary.mjs`, one layer down.

Two invariants are worth naming, because they are the ones a plausible-looking change breaks:

- **`computeMemberAlignment` and `computeAllAlignments` must agree.** They are two
  implementations of one rule — the per-member one for a profile, the batch one for the
  630-row search list — and `src/polls.test.ts` asserts they return the same thing for the
  same input. This is the same drift hazard `verify-vote-history-summary.mjs` exists to catch
  between Node and the browser, except both copies live in one file.
- **A donor-total map is keyed by the *canonical* name.** Reading it with a raw `donor` string
  misses for exactly the donors the canonicalisation exists to reconcile, and the miss is
  indistinguishable from a legitimate "this donor gave once" — so it silently prints a
  too-small number next to a company and a party. Read it through `lookupDonorTotal`, never
  with a bare `.get()`.

Not covered: React components, routing end-to-end, and the fetch scripts' network handling.
The prerender step in `npm run build` is the de-facto smoke test for rendering — it walks all
~1,150 routes through a real browser and fails the build if any of them throw. After it,
`scripts/audit-links.mjs` fails the build if a prerendered page has an `<a href>` to an internal
URL without a built page: GitHub Pages answers those with a real 404, which Search Console reports.

A member's vote and lobby tabs are deliberately not built (~1,260 pages of mostly repeated or empty
content on a young domain). `SubTabBar` gives their links an href only once a person hovers or
focuses them, so they open in a new tab like any link but are not crawled. If they ever should be
indexed, add them to `buildRoutes()` and mark them `crawlable` in `App.tsx`.

### API key

`fetch-lobbyregister.mjs` needs a Lobbyregister API key. It tries, in order: the `LOBBY_API_KEY`
secret, a built-in copy of the shared key the Bundestag publishes openly, and finally the key
re-scraped from the open-data page (which self-heals a rotation). Each candidate is probed
before use. Set `LOBBY_API_KEY` to an individual key — request one from
`lobbyregister@bundestag.de` — to stop depending on the shared one.
