import { describe, expect, it } from 'vitest';
import {
  canonicalBtFraction,
  makeMemberMatcher,
  nameKey,
  parseDisclosures,
  parseVoteFile,
  parseVoteListPage,
  syntheticPollId,
} from './bundestag.mjs';
import { mergeMemberDisclosures } from './bundestag-sidejobs.mjs';

/**
 * The Bundestag fallback reads HTML and XLSX that nobody promised to keep stable, and its output
 * is the vote record of named people. These pin the parsing and, above all, the name matching:
 * a wrong match does not throw, it attributes one member's vote to another.
 */

// A minimal stored (uncompressed) ZIP, enough to exercise the XLSX reader without a fixture file.
function makeZip(files) {
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const [name, content] of Object.entries(files)) {
    const data = Buffer.from(content, 'utf8');
    const nameBuf = Buffer.from(name, 'utf8');
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(0, 8);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(0, 10);
    central.writeUInt32LE(data.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt32LE(offset, 42);
    locals.push(local, nameBuf, data);
    centrals.push(central, nameBuf);
    offset += 30 + nameBuf.length + data.length;
  }
  const centralBuf = Buffer.concat(centrals);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(Object.keys(files).length, 8);
  eocd.writeUInt16LE(Object.keys(files).length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, centralBuf, eocd]);
}

function voteXlsx(rows) {
  const header = ['Wahlperiode', 'Sitzungnr', 'Abstimmnr', 'Fraktion/Gruppe', 'Name', 'Vorname', 'Titel', 'ja', 'nein', 'Enthaltung', 'ungültig', 'nichtabgegeben', 'Bezeichnung'];
  const cols = 'ABCDEFGHIJKLM';
  const cell = (c, r, v) => (typeof v === 'number' ? `<c r="${c}${r}"><v>${v}</v></c>` : `<c r="${c}${r}" t="inlineStr"><is><t>${v}</t></is></c>`);
  const xmlRows = [header, ...rows].map((row, i) => `<row r="${i + 1}">${row.map((v, j) => (v === '' ? '' : cell(cols[j], i + 1, v))).join('')}</row>`);
  return makeZip({ 'xl/worksheets/sheet1.xml': `<worksheet><sheetData>${xmlRows.join('')}</sheetData></worksheet>` });
}

describe('nameKey', () => {
  it('ignores titles, disambiguators and diacritics', () => {
    expect(nameKey('Dr. Johann David Wadephul')).toBe(nameKey('Johann David Wadephul'));
    expect(nameKey('Michael Brand (Fulda)')).toBe(nameKey('Michael Brand'));
    expect(nameKey('Cansın Köktürk')).toBe(nameKey('Cansin Koektuerk'));
    expect(nameKey('Rainer Groß')).toBe(nameKey('Rainer Gross'));
    expect(nameKey('Christian Frhr. von Stetten')).toBe(nameKey('Christian von Stetten'));
  });
});

describe('makeMemberMatcher', () => {
  const roster = [
    { id: 1, name: 'Leif Bodin', party: 'CDU/CSU' },
    { id: 2, name: 'Jamila Anna Schäfer', party: 'Grüne' },
    { id: 3, name: 'Sebastian Schäfer', party: 'Grüne' },
    { id: 4, name: 'Alexander Hoffmann', party: 'CDU/CSU' },
    { id: 5, name: 'Philip Hoffmann', party: 'CDU/CSU' },
    { id: 6, name: 'Michael „Moses“ Arndt', party: 'Linke' },
  ];
  const match = makeMemberMatcher(roster);

  it('matches on surname plus a shared first name when the full names differ', () => {
    expect(match({ displayName: 'Leif Erik Bodin', surname: 'Bodin', firstName: 'Leif Erik', party: 'CDU/CSU' })?.id).toBe(1);
    expect(match({ displayName: 'Jamila Schäfer', surname: 'Schäfer', firstName: 'Jamila', party: 'Grüne' })?.id).toBe(2);
    expect(match({ displayName: 'Philip M. A. Hoffmann', surname: 'Hoffmann', firstName: 'Philip M. A.', party: 'CDU/CSU' })?.id).toBe(5);
    expect(match({ displayName: 'Dr. Michael Arndt', surname: 'Arndt', firstName: 'Michael', party: 'Linke' })?.id).toBe(6);
  });

  it('refuses to guess between two members with the same surname and Fraktion', () => {
    expect(match({ displayName: 'Hans Hoffmann', surname: 'Hoffmann', firstName: 'Hans', party: 'CDU/CSU' })).toBeNull();
  });

  it('does not match someone who is not in the roster', () => {
    expect(match({ displayName: 'Erika Mustermann', surname: 'Mustermann', firstName: 'Erika', party: 'SPD' })).toBeNull();
  });
});

describe('canonicalBtFraction', () => {
  it('maps the vote files’ labels to the site’s party names', () => {
    expect(canonicalBtFraction('BÜ90/GR')).toBe('Grüne');
    expect(canonicalBtFraction('Die Linke')).toBe('Linke');
    expect(canonicalBtFraction('Fraktionslos')).toBe('Fraktionslos');
  });
  it('throws on an unknown label instead of inventing a party', () => {
    expect(() => canonicalBtFraction('Neue Gruppe')).toThrow();
  });
});

describe('parseVoteFile', () => {
  it('reads ballots by header name', () => {
    const buf = voteXlsx([
      [21, 113, 1, 'CDU/CSU', 'Abraham', 'Knut', '', 1, 0, 0, 0, 0, 'Knut Abraham'],
      [21, 113, 1, 'BÜ90/GR', 'Notz', 'Konstantin', 'von', 0, 1, 0, 0, 0, 'Dr. Konstantin von Notz'],
      [21, 113, 1, 'AfD', 'Storch', 'Beatrix', 'von', 0, 0, 0, 0, 1, 'Beatrix von Storch'],
    ]);
    const parsed = parseVoteFile(buf);
    expect([parsed.wp, parsed.sitzung, parsed.abstimmung]).toEqual([21, 113, 1]);
    expect(parsed.ballots.map((b) => [b.displayName, b.party, b.vote])).toEqual([
      ['Knut Abraham', 'CDU/CSU', 'yes'],
      ['Dr. Konstantin von Notz', 'Grüne', 'no'],
      ['Beatrix von Storch', 'AfD', 'no_show'],
    ]);
    expect(syntheticPollId(parsed.wp, parsed.sitzung, parsed.abstimmung)).toBe(21113001);
  });

  it('rejects a row with no or several vote marks', () => {
    const buf = voteXlsx([[21, 1, 1, 'SPD', 'Muster', 'Max', '', 1, 1, 0, 0, 0, 'Max Muster']]);
    expect(() => parseVoteFile(buf)).toThrow(/vote marks/);
  });
});

describe('parseVoteListPage', () => {
  it('takes the vote date from the file name, not the publication date', () => {
    const html = `<tr class="e-table__row m-documents__tableRow"><td class="x"> 9. Oktober 2026 </td><td></td><td>
      <a href="https://www.bundestag.de/resource/blob/1/20261008_10.pdf"><span><span>Gesetzentwurf zur Besteuerung</span></span></a>
      <a href="https://www.bundestag.de/resource/blob/2/20261008_10_xls.xlsx">XLSX-Version zum Herunterladen</a></td></tr>`;
    expect(parseVoteListPage(html)).toEqual([
      {
        date: '2026-10-08',
        title: 'Gesetzentwurf zur Besteuerung',
        pdfUrl: 'https://www.bundestag.de/resource/blob/1/20261008_10.pdf',
        xlsxUrl: 'https://www.bundestag.de/resource/blob/2/20261008_10_xls.xlsx',
      },
    ]);
  });
});

describe('parseDisclosures', () => {
  const page = `<h1 class="m-biography__introName">Philipp Amthor</h1>
    Veröffentlichungspflichtige Angaben <div class="m-biography__infos"><div>
    <h3>Entgeltliche Tätigkeiten neben dem Mandat</h3>
    <ul class="voa_list bt-liste"><li>CDU Landesverband Mecklenburg-Vorpommern, Schwerin, </li><li>Generalsekretär (bis 06.05.2025), monatlich, 500,00 EUR, Brutto </li></ul>
    <h3>Funktionen in Körperschaften und Anstalten des öffentlichen Rechts</h3>
    <ul class="voa_list bt-liste"><li>Landkreis Vorpommern-Greifswald, Greifswald, </li><li>Mitglied des Kreistages (bis 06.05.2025) </li><li>monatlich, 1.300,00 EUR, Brutto </li></ul>
    </div><div class="m-biography__infoDisclaimer">`;

  it('splits organisation, title, amount and interval', () => {
    expect(parseDisclosures(page)).toEqual([
      {
        categoryLabel: 'Vergütete Tätigkeit neben dem Mandat',
        organization: 'CDU Landesverband Mecklenburg-Vorpommern',
        organizationFull: 'CDU Landesverband Mecklenburg-Vorpommern, Schwerin',
        title: 'Generalsekretär (bis 06.05.2025)',
        income: 500,
        incomeLevel: null,
        interval: 'monthly',
        additionalInfo: 'Brutto',
      },
      {
        categoryLabel: 'Funktion in einer öffentlich-rechtlichen Körperschaft',
        organization: 'Landkreis Vorpommern-Greifswald',
        organizationFull: 'Landkreis Vorpommern-Greifswald, Greifswald',
        title: 'Mitglied des Kreistages (bis 06.05.2025)',
        income: 1300,
        incomeLevel: null,
        interval: 'monthly',
        additionalInfo: 'Brutto',
      },
    ]);
  });

  it('tells "no section" (format changed) apart from "nothing disclosed"', () => {
    expect(parseDisclosures('<h1>Someone</h1>')).toBeNull();
    expect(parseDisclosures('Veröffentlichungspflichtige Angaben <div class="m-biography__infoDisclaimer"> <div class="m-biography__infos">')).toEqual([]);
  });
});

describe('mergeMemberDisclosures', () => {
  const prev = [
    { id: 10, title: 'Mitglied des Kreistages', organization: 'Landkreis Vorpommern-Greifswald', categoryLabel: 'Funktion in einer öffentlich-rechtlichen Körperschaft', income: 300, interval: 'monthly', topics: ['Kommunales'] },
    { id: 11, title: 'Mitglied des Kreistages', organization: 'Landkreis Vorpommern-Greifswald', categoryLabel: 'Funktion in einer öffentlich-rechtlichen Körperschaft', income: null, interval: null, topics: [] },
    { id: 12, title: 'Beirat', organization: 'Alte Firma GmbH', categoryLabel: 'Unternehmensfunktion', income: null, interval: null, topics: [] },
  ];
  const bt = (over) => ({ categoryLabel: 'Funktion in einer öffentlich-rechtlichen Körperschaft', organization: 'Landkreis Vorpommern-Greifswald', organizationFull: 'Landkreis Vorpommern-Greifswald, Greifswald', title: 'Mitglied des Kreistages', income: 300, incomeLevel: null, interval: 'monthly', additionalInfo: 'Brutto', ...over });

  it('keeps the snapshot entries (ids, topics) for an unchanged disclosure and drops vanished ones', () => {
    const r = mergeMemberDisclosures(1, prev, [bt({})]);
    expect(r.entries.map((e) => e.id)).toEqual([10, 11]);
    expect(r.added).toBe(0);
    expect(r.dropped).toBe(1);
  });

  it('replaces the entries when the income changed, and adds new disclosures', () => {
    const r = mergeMemberDisclosures(1, prev, [bt({ income: 450 }), bt({ categoryLabel: 'Unternehmensfunktion', organization: 'Neue AG', organizationFull: 'Neue AG, Köln', title: 'Aufsichtsrat', income: null, interval: null })]);
    expect(r.entries.map((e) => [e.organization, e.income])).toEqual([
      ['Landkreis Vorpommern-Greifswald', 450],
      ['Neue AG', null],
    ]);
    expect(r.added).toBe(2);
    expect(r.entries.every((e) => e.id >= 900_000_000)).toBe(true);
  });
});
