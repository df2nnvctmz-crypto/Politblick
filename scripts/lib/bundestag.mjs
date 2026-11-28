// Fallback data source: the Bundestag's own publications on bundestag.de.
//
// abgeordnetenwatch.de remains the primary source for roster, votes and sidejobs — it adds
// editorial value (topics, plain-language summaries, linked Drucksachen) that the Bundestag
// does not publish. But it is a third party, and since late November 2026 its API answers
// automated clients with a BunnyCDN bot challenge. Everything it serves about votes and side
// income is a repackaging of these primary publications, so when it is unreachable the fetch
// scripts rebuild from here instead of freezing:
//
//   * Votes:     one XLSX per namentliche Abstimmung, linked from the vote list on
//                bundestag.de/parlament/plenum/abstimmung/liste — every member, their
//                Fraktion and their vote.
//   * Roster:    the newest of those files lists every sitting member with their Fraktion.
//                The official MdB-Stammdaten XML fills in details for members who are new.
//   * Sidejobs:  the "Veröffentlichungspflichtige Angaben" section of each member's profile page.
//
// None of this is a documented API: the vote list is the endpoint the website itself pages
// through, and the profile pages are HTML. So every parser here is strict and every caller
// checks the result against hard invariants (member counts, totals, agreement with the last
// abgeordnetenwatch snapshot) — a format change must stop the job, never publish wrong numbers.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { inflateRawSync } from 'node:zlib';
import { normalizeOrgName, sleep } from './common.mjs';

export const BT_BASE = 'https://www.bundestag.de';
const VOTE_LIST_URL = `${BT_BASE}/ajax/filterlist/de/parlament/plenum/abstimmung/liste/462112-462112`;
const MEMBER_LIST_URL = `${BT_BASE}/ajax/filterlist/de/abgeordnete/1040594-1040594`;
export const STAMMDATEN_URL = `${BT_BASE}/resource/blob/472878/MdB-Stammdaten.zip`;
const USER_AGENT = 'politblick-bot (https://github.com/df2nnvctmz-crypto/Politblick)';

// ---------------------------------------------------------------------------------------------
// HTTP

/** GET with timeout and retry. Returns a Buffer (binary) or string. */
export async function fetchBundestag(url, { binary = false, attempts = 4 } = {}) {
  // Development aid only: with BT_CACHE_DIR set, responses are cached on disk so a parser fix
  // can be re-run against ~700 pages without re-crawling them. Never set in the workflows.
  const cacheDir = process.env.BT_CACHE_DIR;
  const cachePath = cacheDir ? path.join(cacheDir, createHash('sha1').update(url).digest('hex')) : null;
  if (cachePath && existsSync(cachePath)) {
    const cached = readFileSync(cachePath);
    return binary ? cached : cached.toString('utf8');
  }
  const body = await fetchBundestagUncached(url, { binary, attempts });
  if (cachePath) {
    mkdirSync(cacheDir, { recursive: true });
    writeFileSync(cachePath, body);
  }
  return body;
}

async function fetchBundestagUncached(url, { binary, attempts }) {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT }, signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      return binary ? Buffer.from(await res.arrayBuffer()) : await res.text();
    } catch (e) {
      lastError = e;
      if (attempt < attempts - 1) await sleep(2000 * 2 ** attempt);
    }
  }
  throw lastError;
}

// ---------------------------------------------------------------------------------------------
// Minimal ZIP + XLSX reading (no dependency: the fetch jobs run without `npm ci`).

/** Every file in a ZIP archive, by name → Buffer. Reads the central directory, so data
 * descriptors and odd local headers don't matter. Only stored (0) and deflate (8) entries. */
export function readZip(buf) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error('Not a ZIP file (no end-of-central-directory record)');
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const files = new Map();
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('Corrupt ZIP central directory');
    const method = buf.readUInt16LE(p + 10);
    const compSize = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const localOffset = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nameLen);
    p += 46 + nameLen + extraLen + commentLen;
    const lNameLen = buf.readUInt16LE(localOffset + 26);
    const lExtraLen = buf.readUInt16LE(localOffset + 28);
    const start = localOffset + 30 + lNameLen + lExtraLen;
    const raw = buf.subarray(start, start + compSize);
    if (method === 0) files.set(name, raw);
    else if (method === 8) files.set(name, inflateRawSync(raw));
    else throw new Error(`Unsupported ZIP compression method ${method} for ${name}`);
  }
  return files;
}

const XML_ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
export function decodeXml(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
    if (e.toLowerCase() === 'nbsp') return ' ';
    return XML_ENTITIES[e.toLowerCase()] ?? m;
  });
}

/** First worksheet of an XLSX as an array of rows, each { A: '…', B: '…' } keyed by column. */
export function readXlsxRows(buf) {
  const files = readZip(buf);
  const sharedXml = files.get('xl/sharedStrings.xml')?.toString('utf8') ?? '';
  const shared = [...sharedXml.matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) =>
    decodeXml([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join('')),
  );
  const sheetName = [...files.keys()].filter((k) => /^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort()[0];
  if (!sheetName) throw new Error('XLSX has no worksheet');
  const sheet = files.get(sheetName).toString('utf8');
  const rows = [];
  for (const rowMatch of sheet.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
    const row = {};
    for (const c of rowMatch[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attrs = c[1];
      const ref = /\br="([A-Z]+)\d+"/.exec(attrs)?.[1];
      if (!ref) continue;
      const body = c[2] ?? '';
      const type = /\bt="([^"]+)"/.exec(attrs)?.[1];
      let value;
      if (type === 'inlineStr') value = decodeXml([...body.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join(''));
      else {
        const v = /<v>([\s\S]*?)<\/v>/.exec(body)?.[1];
        if (v == null) continue;
        value = type === 's' ? shared[Number(v)] : decodeXml(v);
      }
      row[ref] = value;
    }
    rows.push(row);
  }
  return rows;
}

// ---------------------------------------------------------------------------------------------
// Fractions and names

/** The Fraktion labels used in the vote XLSX files → the site's canonical party names. */
const BT_FRACTION_NAMES = new Map([
  ['cdu/csu', 'CDU/CSU'],
  ['spd', 'SPD'],
  ['afd', 'AfD'],
  ['bü90/gr', 'Grüne'],
  ['bündnis 90/die grünen', 'Grüne'],
  ['grüne', 'Grüne'],
  ['die linke', 'Linke'],
  ['die linke.', 'Linke'],
  ['linke', 'Linke'],
  ['fdp', 'FDP'],
  ['bsw', 'BSW'],
  ['fraktionslos', 'Fraktionslos'],
]);

export function canonicalBtFraction(label) {
  const key = String(label || '').trim().toLowerCase();
  const name = BT_FRACTION_NAMES.get(key);
  if (!name) throw new Error(`Unknown Fraktion label in Bundestag vote file: "${label}"`);
  return name;
}

/** Comparison key for a person's name: no titles, no "(Fulda)"-style disambiguators, no
 * diacritics, umlauts transliterated, letters only. "Dr. Johann David Wadephul" and
 * "Johann David Wadephul" share a key; so do "Kögel" and "Koegel", "Cansın" and "Cansin". */
export function nameKey(name) {
  return String(name || '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/„[^“]*“|"[^"]*"/g, ' ')
    .replace(/\b(Dr|Prof|Frhr|Freiherr|Freifrau|Graf|Gräfin)\.?(?=\s|$)/gi, ' ')
    .replace(/\b(h\.\s?c\.|med\.|phil\.|rer\.\s?nat\.|jur\.|pol\.|Ing\.)/gi, ' ')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z]/g, '');
}

function firstNameTokens(name) {
  return String(name || '')
    .replace(/\([^)]*\)/g, ' ')
    .split(/[\s-]+/)
    .map(nameKey)
    .filter(Boolean);
}

/**
 * Builds a matcher from Bundestag person records to roster members. Tiers, most specific first:
 *   1. identical full-name key;
 *   2. same surname, and a first-name token in common (middle names and "Leif Erik"/"Leif"
 *      differ between the two sources);
 *   3. same surname and same Fraktion, if that is unique.
 * Ambiguity at any tier is a non-match, never a guess.
 */
export function makeMemberMatcher(members) {
  const byFull = new Map();
  for (const m of members) {
    const k = nameKey(m.name);
    byFull.set(k, byFull.has(k) ? null : m); // null marks an ambiguous key
  }
  return function match({ displayName, surname, firstName, party }) {
    const full = byFull.get(nameKey(displayName));
    if (full) return full;
    const sur = nameKey(surname);
    if (!sur) return null;
    const sameSurname = members.filter((m) => nameKey(m.name).endsWith(sur));
    if (sameSurname.length === 0) return null;
    const firsts = new Set(firstNameTokens(firstName));
    const byFirst = sameSurname.filter((m) => firstNameTokens(m.name).some((t) => firsts.has(t)));
    if (byFirst.length === 1) return byFirst[0];
    const pool = byFirst.length > 1 ? byFirst : sameSurname;
    const byParty = party ? pool.filter((m) => m.party === party) : [];
    if (byParty.length === 1) return byParty[0];
    if (pool.length === 1 && byFirst.length === 1) return pool[0];
    return null;
  };
}

// ---------------------------------------------------------------------------------------------
// Vote list and vote files

const GERMAN_MONTHS = {
  januar: '01', februar: '02', märz: '03', april: '04', mai: '05', juni: '06',
  juli: '07', august: '08', september: '09', oktober: '10', november: '11', dezember: '12',
};

function stripTags(html) {
  return decodeXml(String(html).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

/** One page of the vote list → [{ date, title, pdfUrl, xlsxUrl }]. Exported for tests. */
export function parseVoteListPage(html) {
  const out = [];
  for (const m of html.matchAll(/<tr class="e-table__row m-documents__tableRow"[\s\S]*?<\/tr>/g)) {
    const row = m[0];
    const cells = [...row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map((c) => c[1]);
    const listedDate = (() => {
      const d = /(\d{1,2})\.\s*([A-Za-zäÄ]+)\s+(\d{4})/.exec(stripTags(cells[0] ?? ''));
      if (!d) return null;
      const month = GERMAN_MONTHS[d[2].toLowerCase()];
      return month ? `${d[3]}-${month}-${d[1].padStart(2, '0')}` : null;
    })();
    const links = [...row.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    const xlsx = links.find((l) => /\.xlsx?$/i.test(l[1]));
    if (!xlsx) continue;
    const pdf = links.find((l) => /\.pdf$/i.test(l[1]));
    // The anchor text of the main (first) link is the vote's title; when the first link is the
    // XLSX itself it reads like "Titel  XLSX | 120 KB", so cut the file-type tail off.
    const main = links[0];
    let title = stripTags(main[2]).replace(/\s*\b(PDF|XLSX?)\b.*$/i, '').replace(/^Download\s*/i, '').trim();
    if (/^XLSX-Version/i.test(title)) title = '';
    // The file name starts with the actual vote date (YYYYMMDD); the listed date is the
    // publication date and is sometimes a day later. abgeordnetenwatch dates by the vote.
    const fileDate = /\/(\d{4})(\d{2})(\d{2})[^/]*$/.exec(xlsx[1]);
    const date = fileDate ? `${fileDate[1]}-${fileDate[2]}-${fileDate[3]}` : listedDate;
    if (!date) continue;
    out.push({ date, title: title || null, pdfUrl: pdf ? pdf[1] : null, xlsxUrl: xlsx[1] });
  }
  return out;
}

/** Every vote in the list on or after `sinceDate` (YYYY-MM-DD), newest first. */
export async function fetchVoteList(sinceDate, pace) {
  const seen = new Map();
  const pageSize = 30;
  for (let page = 0; page < 40; page++) {
    await pace();
    const html = await fetchBundestag(`${VOTE_LIST_URL}?limit=${pageSize}&offset=${page * pageSize}&noFilterSet=true`);
    const entries = parseVoteListPage(html);
    if (entries.length === 0) break;
    for (const e of entries) if (e.date >= sinceDate && !seen.has(e.xlsxUrl)) seen.set(e.xlsxUrl, e);
    if (entries.every((e) => e.date < sinceDate)) break;
  }
  return [...seen.values()].sort((a, b) => b.date.localeCompare(a.date));
}

const VOTE_COLUMNS = { ja: 'yes', nein: 'no', enthaltung: 'abstain', ungültig: 'no_show', nichtabgegeben: 'no_show' };

/**
 * One vote XLSX → { wp, sitzung, abstimmung, ballots: [{ surname, firstName, prefix,
 * displayName, party, vote }] }. Columns are located by header name, not position.
 */
export function parseVoteFile(buf) {
  const rows = readXlsxRows(buf);
  if (rows.length < 2) throw new Error('Vote file has no data rows');
  const header = rows[0];
  const col = {};
  for (const [ref, label] of Object.entries(header)) col[String(label).trim().toLowerCase()] = ref;
  for (const needed of ['wahlperiode', 'sitzungnr', 'abstimmnr', 'fraktion/gruppe', 'name', 'vorname', ...Object.keys(VOTE_COLUMNS)]) {
    if (!col[needed]) throw new Error(`Vote file is missing the "${needed}" column — format changed?`);
  }
  const ballots = [];
  for (const row of rows.slice(1)) {
    if (!row[col.name]) continue;
    const marked = Object.entries(VOTE_COLUMNS).filter(([label]) => Number(row[col[label]]) === 1);
    if (marked.length !== 1) throw new Error(`Vote file row for ${row[col.name]} has ${marked.length} vote marks, expected 1`);
    const prefix = col.titel ? (row[col.titel] || '').trim() : '';
    const firstName = String(row[col.vorname] || '').trim();
    const surname = String(row[col.name] || '').trim();
    ballots.push({
      surname,
      firstName,
      prefix,
      displayName: (col.bezeichnung && row[col.bezeichnung]) || [firstName, prefix, surname].filter(Boolean).join(' '),
      party: canonicalBtFraction(row[col['fraktion/gruppe']]),
      vote: marked[0][1],
    });
  }
  const first = rows[1];
  return {
    wp: Number(first[col.wahlperiode]),
    sitzung: Number(first[col.sitzungnr]),
    abstimmung: Number(first[col.abstimmnr]),
    ballots,
  };
}

/** Stable numeric poll id for a vote that abgeordnetenwatch hasn't published:
 * 21 113 001 = term 21, session 113, vote 1. Far above abgeordnetenwatch's poll ids (~7000). */
export function syntheticPollId(wp, sitzung, abstimmung) {
  return wp * 1_000_000 + sitzung * 1000 + abstimmung;
}

// ---------------------------------------------------------------------------------------------
// Stammdaten (official master data)

/** Current-term members from MdB-Stammdaten → [{ btId, firstName, surname, prefix, displayName,
 * constituency }]. Used only to give members who are new since the last snapshot a stable id. */
export async function fetchStammdatenForTerm(wp) {
  const zip = readZip(await fetchBundestag(STAMMDATEN_URL, { binary: true }));
  const xmlName = [...zip.keys()].find((k) => /MDB_STAMMDATEN\.XML$/i.test(k) && !k.startsWith('__MACOSX'));
  if (!xmlName) throw new Error('MdB-Stammdaten archive has no MDB_STAMMDATEN.XML');
  const xml = zip.get(xmlName).toString('utf8');
  const tag = (s, t) => decodeXml(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`).exec(s)?.[1] ?? '').trim();
  const out = [];
  for (const m of xml.matchAll(/<MDB>([\s\S]*?)<\/MDB>/g)) {
    const mdb = m[1];
    const periods = [...mdb.matchAll(/<WAHLPERIODE>([\s\S]*?)<\/WAHLPERIODE>/g)].map((p) => p[1]);
    const current = periods.find((p) => tag(p, 'WP') === String(wp));
    if (!current) continue;
    const names = [...mdb.matchAll(/<NAME>([\s\S]*?)<\/NAME>/g)].map((n) => n[1]);
    const name = names.find((n) => !tag(n, 'HISTORIE_BIS')) ?? names[names.length - 1];
    const firstName = tag(name, 'VORNAME');
    const surname = tag(name, 'NACHNAME');
    const prefix = [tag(name, 'ADEL'), tag(name, 'PRAEFIX')].filter(Boolean).join(' ');
    out.push({
      btId: Number(tag(mdb, 'ID')),
      firstName,
      surname,
      prefix,
      displayName: [firstName, prefix, surname].filter(Boolean).join(' '),
      constituency: tag(current, 'WKR_NAME') || (tag(current, 'LISTE') ? `Landesliste ${tag(current, 'LISTE')}` : ''),
    });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// Member profile pages (sidejobs)

/** The member directory → [{ displayName, surname, url }]. Paged 12 at a time by the site. */
export async function fetchMemberDirectory(pace) {
  const byUrl = new Map();
  for (let page = 0; page < 100; page++) {
    await pace();
    const html = await fetchBundestag(`${MEMBER_LIST_URL}?limit=12&offset=${page * 12}&noFilterSet=true`);
    let added = 0;
    for (const a of html.matchAll(/<a\b[^>]*href="(https:\/\/www\.bundestag\.de\/abgeordnete\/biografien\/[A-Z]\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
      const url = a[1];
      if (byUrl.has(url)) continue;
      const text = stripTags(a[2]);
      // Slug is "nachname_vorname-<id>"; the anchor text carries the display name and Fraktion.
      const slug = /\/([^/]+)-\d+$/.exec(url)?.[1] ?? '';
      const [surnameSlug] = slug.split('_');
      byUrl.set(url, { url, text, surnameSlug });
      added++;
    }
    if (added === 0) break;
  }
  return [...byUrl.values()];
}

/** The profile page's own headline name ("Dr. Johann David Wadephul"). */
export function parseProfileName(html) {
  const h = /<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(html);
  return h ? stripTags(h[1]).replace(/,.*$/, '').trim() : null;
}

/** Bundestag section headings → the category labels the site already uses. */
const SIDEJOB_CATEGORIES = [
  [/^Berufliche Tätigkeit vor der Mitgliedschaft/i, 'Berufliche Tätigkeit vor dem Mandat'],
  [/^Entgeltliche Tätigkeiten? neben dem Mandat/i, 'Vergütete Tätigkeit neben dem Mandat'],
  [/^Funktionen in Unternehmen/i, 'Unternehmensfunktion'],
  [/^Funktionen in Körperschaften und Anstalten des öffentlichen Rechts/i, 'Funktion in einer öffentlich-rechtlichen Körperschaft'],
  [/^Funktionen in Vereinen, Verbänden und Stiftungen/i, 'Vereins- oder Stiftungsfunktion'],
  [/^Beteiligungen an Kapital- oder Personengesellschaften/i, 'Kapital- oder Gesellschaftsanteile'],
  [/^(Spenden|Zuwendungen|Geldwerte Zuwendungen)/i, 'Politische Spende/Zuwendung'],
  [/^Vereinbarungen über künftige Tätigkeiten/i, 'Zusage für eine Tätigkeit nach dem Mandat'],
];

function categoryFor(heading) {
  return SIDEJOB_CATEGORIES.find(([re]) => re.test(heading))?.[1] ?? 'Sonstige Angabe';
}

function parseGermanAmount(s) {
  const n = Number(s.replace(/\./g, '').replace(',', '.'));
  return Number.isFinite(n) ? n : null;
}

/** Parses nested <ul>/<li> markup into [{ text, children }] — `text` is the item's own text,
 * without that of nested lists. Regex can't do this: a nested </ul> ends a lazy match early. */
function parseListTree(html) {
  const root = { text: '', children: [] };
  const stack = [root];
  let current = null; // the <li> whose own text we are collecting
  const liStack = [];
  for (const m of html.matchAll(/<(\/?)(ul|li)\b[^>]*>|<[^>]+>|([^<]+)/g)) {
    const [, closing, tag, text] = m;
    if (text !== undefined) {
      if (current) current.text += ` ${decodeXml(text)}`;
      continue;
    }
    if (tag === 'li' && !closing) {
      const node = { text: '', children: [] };
      stack[stack.length - 1].children.push(node);
      liStack.push(node);
      current = node;
    } else if (tag === 'li' && closing) {
      liStack.pop();
      current = liStack[liStack.length - 1] ?? null;
    } else if (tag === 'ul' && !closing) {
      stack.push(current ?? stack[stack.length - 1]);
    } else if (tag === 'ul' && closing) {
      if (stack.length > 1) stack.pop();
    }
  }
  const clean = (n) => ({ text: n.text.replace(/\s+/g, ' ').trim(), children: n.children.map(clean) });
  return root.children.map(clean);
}

const AMOUNT_RE = /([\d.]+,\d{2})\s*EUR\b/;
const LEVEL_RE = /\bStufe\s*(\d+)\b/i;

function hasAmount(line) {
  return AMOUNT_RE.test(line) || LEVEL_RE.test(line);
}

function trimPunct(s) {
  return s.replace(/^[\s,;:–-]+|[\s,;:–-]+$/g, '').replace(/\s+/g, ' ').trim();
}

/** "Org, City" → "Org": drops the trailing segment, and only when there is more than one. */
function dropCity(line) {
  const segs = trimPunct(line).split(/,\s*/);
  return segs.length > 1 ? segs.slice(0, -1).join(', ') : segs[0];
}

/** "jährlich, 8.253,48 EUR, Brutto" / "2025: 1.360,93 EUR, Brutto" / "Symposium, 2026 „…“,
 * 2.500,00 EUR, Brutto" / "Stufe 3" → [{ income, incomeLevel, interval, additionalInfo, rest }],
 * one per amount: a line can carry several ("monatlich, 13.000,00 EUR, Gewinnausschüttung,
 * zuzüglich 2025, 67.000,00 EUR, Gewinnausschüttung"). `rest` is the text before the amount,
 * minus interval words, years and "zuzüglich". */
function parseAmounts(line) {
  const out = [];
  const matches = [...line.matchAll(/([\d.]+,\d{2})\s*EUR\b/g)];
  const describe = (before) => {
    const word = /\b(monatlich|jährlich|einmalig)\b/i.exec(before)?.[1]?.toLowerCase();
    const rest = trimPunct(
      before
        .replace(/\b(monatlich|jährlich|einmalig|zuzüglich)\b/gi, '')
        .replace(/(^|[\s,;])\d{4}\s*:/g, '$1')
        .replace(/(^|[,;]\s*)\d{4}(?=\s*(,|;|$))/g, '$1')
        .replace(/,\s*\d{4}(?=\s)/g, ' ')
        .replace(/,\s*,/g, ','),
    );
    return { interval: word === 'monatlich' ? 'monthly' : word === 'jährlich' ? 'annual' : null, rest };
  };
  if (matches.length === 0) {
    const level = LEVEL_RE.exec(line);
    if (level) out.push({ income: null, incomeLevel: level[1], additionalInfo: null, ...describe(line.replace(level[0], '')) });
    return out;
  }
  let cursor = 0;
  matches.forEach((m, k) => {
    const before = line.slice(cursor, m.index);
    let after = line.slice(m.index + m[0].length, k + 1 < matches.length ? matches[k + 1].index : line.length);
    // What directly follows the amount ("Brutto", "Gewinn vor Steuern") describes it — up to a
    // part that starts the next amount's own description.
    const nextStart = after.search(/[,;]\s*(zuzüglich|monatlich|jährlich|einmalig|\d{4}\b)/i);
    if (nextStart >= 0 && k + 1 < matches.length) after = after.slice(0, nextStart);
    cursor = m.index + m[0].length + after.length;
    out.push({ income: parseGermanAmount(m[1]), incomeLevel: null, additionalInfo: trimPunct(after) || null, ...describe(before) });
  });
  return out;
}

/** Lines that name an anonymised client or tenant rather than a paying organisation. */
const ANONYMISED_PAYER = /^(Mandant(in)?|Mieter(in)?|Kunde|Kundin|Auftraggeber(in)?|Vertragspartner(in)?)\b/i;

/**
 * The "Veröffentlichungspflichtige Angaben" section of one profile page →
 * [{ categoryLabel, organization, organizationFull, title, income, incomeLevel, interval,
 * additionalInfo }], one entry per disclosed amount — the granularity abgeordnetenwatch uses,
 * which the Datenstories count on ("71 tenancies"). Returns null if the page has no such
 * section at all (as opposed to an empty one), so the caller can tell "nothing disclosed" from
 * "page format changed".
 *
 * Two shapes occur. A function or employment is a flat list — organisation line, title line(s),
 * optional amount line(s). A paid activity with several payers is one line naming the activity
 * ("Vermietung von Immobilien, Berlin", "Rechtsanwalt, Tuttlingen") with a nested list of payer
 * lines each followed by its amount line(s).
 */
export function parseDisclosures(html) {
  const start = html.indexOf('Veröffentlichungspflichtige Angaben');
  if (start < 0) return null;
  const bodyStart = html.indexOf('m-biography__infos', start);
  const end = html.indexOf('m-biography__infoDisclaimer', start);
  if (bodyStart < 0 || end < 0) return null;
  if (bodyStart > end) return []; // section present, nothing disclosed
  const section = html.slice(bodyStart, end);
  const out = [];
  const entry = (categoryLabel, organizationFull, organization, title, amountInfo) =>
    out.push({
      categoryLabel,
      organization: organization || null,
      organizationFull: organizationFull || null,
      title: title || organization || '',
      income: amountInfo?.income ?? null,
      incomeLevel: amountInfo?.incomeLevel ?? null,
      interval: amountInfo?.interval ?? null,
      additionalInfo: amountInfo?.additionalInfo ?? null,
    });

  for (const part of section.split(/<h3\b[^>]*>/).slice(1)) {
    const categoryLabel = categoryFor(stripTags(part.slice(0, part.indexOf('</h3>'))));
    for (const ul of part.matchAll(/<ul\b[^>]*class="[^"]*voa_list[^"]*"[^>]*>/g)) {
      // The tree parser needs the whole list including nested ones: take everything up to the
      // next top-level list or heading.
      const rest = part.slice(ul.index);
      const next = rest.slice(1).search(/<ul\b[^>]*class="[^"]*voa_list|<h3\b/);
      const items = parseListTree(next < 0 ? rest : rest.slice(0, next + 1));
      if (items.length === 0) continue;

      // Nested payer lists carry the amounts in the children. A nested list WITHOUT amounts is
      // only a list of (anonymised) clients under a flat entry; abgeordnetenwatch ignores it too.
      const nestedHead = items.find((it) => it.children.some((c) => hasAmount(c.text)));
      if (nestedHead) {
        const activity = dropCity(nestedHead.text);
        // When the payer list hangs under a title line ("Engelhardmühle Attenhofen, Weißenhorn" /
        // "Inhaber" / payers…), the first line is the member's own business.
        const ownOrg = nestedHead === items[0] ? activity : dropCity(items[0].text);
        let payer = null;
        let payerUsed = false;
        const flushUnpaid = () => {
          if (payer && !payerUsed) {
            const tiedToPayer = !ANONYMISED_PAYER.test(payer) && nestedHead === items[0];
            entry(categoryLabel, payer, tiedToPayer ? dropCity(payer) : ownOrg, `${activity} - ${trimPunct(payer)}`, null);
          }
        };
        for (const child of nestedHead.children) {
          const line = child.text;
          if (!line) continue;
          if (!hasAmount(line)) {
            flushUnpaid();
            payer = line;
            payerUsed = false;
            continue;
          }
          for (const info of parseAmounts(line)) {
            // Customers of the member's own business, and anonymised clients, are not the
            // organisation the member is tied to — the business (or the activity) is.
            if (!payer || ANONYMISED_PAYER.test(payer) || nestedHead !== items[0]) {
              const who = payer ? trimPunct(payer) : '';
              entry(categoryLabel, nestedHead.text, ownOrg, [activity, who, info.rest].filter(Boolean).join(' - '), info);
            } else {
              // A paying organisation: abgeordnetenwatch titles these "Activity - detail", or
              // "Activity - payer" when the amount line has no detail of its own.
              entry(categoryLabel, trimPunct(payer), dropCity(payer), `${activity} - ${info.rest || trimPunct(payer)}`, info);
            }
          }
          payerUsed = true;
        }
        flushUnpaid();
        continue;
      }

      const lines = items.map((it) => it.text).filter(Boolean);
      const organizationFull = trimPunct(lines[0]);
      const organization = dropCity(lines[0]);
      const titleLines = lines.slice(1).filter((l) => !hasAmount(l));
      const amountLines = lines.slice(1).filter(hasAmount);
      const amounts = amountLines.flatMap(parseAmounts);
      // The title is its own line ("Mitglied des Verwaltungsrates") or, when the amount shares
      // the line ("Steuerberater, monatlich, 13.000,00 EUR"), the text before the first amount.
      let base = titleLines.map(trimPunct).join(', ');
      if (!base && amounts[0]?.rest) {
        base = amounts[0].rest;
        amounts[0] = { ...amounts[0], rest: '' };
      }
      base ||= organization;
      if (amounts.length === 0) entry(categoryLabel, organizationFull, organization, base, null);
      for (const info of amounts) entry(categoryLabel, organizationFull, organization, info.rest ? `${base}, ${info.rest}` : base, info);
    }
  }
  return out;
}

/** Key for recognising "the same disclosure" across the two sources. */
export function disclosureKey(categoryLabel, organization) {
  return `${categoryLabel}|${normalizeOrgName(organization)}`;
}

/** Stable numeric id for a disclosure abgeordnetenwatch never assigned one to. */
export function syntheticSidejobId(mandateId, entry) {
  const s = `${mandateId}|${entry.categoryLabel}|${entry.organizationFull}|${entry.title}|${entry.income}`;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  return 900_000_000 + (h % 100_000_000);
}
