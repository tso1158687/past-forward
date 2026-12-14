// Turns the unit symbols the two reader groups recorded on the 12th Army Group situation maps into
// positions for the evenings of 7 to 30 June 1944: the Allied divisions, and the German formations
// as Allied intelligence drew them.
//
// Usage, from the project root (after outline-situations.mjs has written situations.ts):
//   node tools/atlas-reading/normandy-1944/map-symbols.mjs
//     read/A*.json, read/B*.json, the chapter's situations.ts and cities.ts, the baked terrain
//       -> src/app/data/scenarios/normandy-1944/allied-map-positions.ts   (run prettier on both)
//       -> src/app/data/scenarios/normandy-1944/german-map-positions.ts
//       -> tools/atlas-reading/normandy-1944/map-symbols-report.json      what was used and left out
//
// The rule (docs/research/normandy-unit-positions.md, "寫進資料時的規則"):
// - a symbol counts when both readers recorded it: the same number, drawn the same way (solid for
//   the US Army, dashed for the British and Canadians, hatched for the Germans), marked with the
//   formation's size by at least one of them, and the two readings within AGREE_KM of each other;
//   its place is half-way between them;
// - a symbol drawn with a staff stands where the staff ends (the dot), a plain box where the box is
//   (NOT_A_STAFF lists the one symbol whose "staff" turned out to be a boundary line);
// - it must stand on land. An Allied symbol must also lie inside the ground the Allies held that
//   evening or within NEAR_FRONT_KM of the front (the sheets park the divisions still at sea, and
//   the boxes whose staffs lead ashore, out in the Channel); a German one outside that ground or
//   within NEAR_FRONT_KM of the front;
// - of several symbols of one formation, a plain box is taken before a staffed one, and then the
//   one nearest to where the formation stood the evening before;
// - a symbol within SAME_PLACE_KM of the formation's last position keeps that position: the
//   readings are not exact enough to tell a move of a kilometre or two from none;
// - two formations share a number three times: "3" drawn dashed is the British or the Canadian
//   3rd Division, "2" drawn solid the US 2nd Infantry or 2nd Armored, "2" drawn hatched the 2nd
//   Panzer or the 2nd SS Panzer Division. They are told apart by the letters or the branch sign
//   the readers recorded, and failing that by which of the two stood nearer the evening before
//   (within SAME_UNIT_KM, and the other one at least twice as far); left out when neither tells.
//   A division whose own letters stand on a symbol that evening takes no unlettered one as well:
//   the sheet of 12 June draws two boxes lettered "CDN 3" and a third "3" without letters.
// - a symbol the sheet marks "(ELMS)", "(ELEMENTS)" or "(ELEMENT)" stands for elements of the
//   formation, not for the formation, and is left out, except for the two pieces that are
//   themselves battlegroups of a division (the 265th and the 275th); so is a hatched number
//   followed by "GA" (a German Air Force field division, another formation with the same number:
//   the 17th at Le Havre is not the 17th SS).
// The German symbols are what the Allied staff believed that night, not what German records say;
// the descriptions and the note on every such position say so.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gunzipSync } from 'node:zlib';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..', '..');
const SCENARIO_DIR = join(ROOT, 'src', 'app', 'data', 'scenarios', 'normandy-1944');
const MAP_DIR = join(ROOT, 'public', 'map', 'normandy-1944');

const AGREE_KM = 3;
const NEAR_FRONT_KM = 2;
const SAME_PLACE_KM = 2;
const SAME_UNIT_KM = 8;
const AT_PLACE_KM = 1;
const SOURCE_ID = '12ag-situation-maps';

/** The divisions the sheets draw, by how their symbol is drawn and numbered. */
const DIVISIONS = [
  { id: 'us-1', drawn: 'solid', number: '1' },
  { id: 'us-2', drawn: 'solid', number: '2', kind: 'infantry' },
  { id: 'us-2ad', drawn: 'solid', number: '2', kind: 'armoured' },
  { id: 'us-3ad', drawn: 'solid', number: '3' },
  { id: 'us-4', drawn: 'solid', number: '4' },
  { id: 'us-9', drawn: 'solid', number: '9' },
  { id: 'us-29', drawn: 'solid', number: '29' },
  { id: 'us-30', drawn: 'solid', number: '30' },
  { id: 'us-79', drawn: 'solid', number: '79' },
  { id: 'us-83', drawn: 'solid', number: '83' },
  { id: 'us-90', drawn: 'solid', number: '90' },
  { id: 'us-82ab', drawn: 'solid', number: '82' },
  { id: 'us-101ab', drawn: 'solid', number: '101' },
  { id: 'gb-3', drawn: 'dashed', number: '3', nation: 'BR' },
  { id: 'ca-3', drawn: 'dashed', number: '3', nation: 'CDN' },
  { id: 'gb-6ab', drawn: 'dashed', number: '6' },
  { id: 'gb-7ad', drawn: 'dashed', number: '7' },
  { id: 'gb-11ad', drawn: 'dashed', number: '11' },
  { id: 'gb-15', drawn: 'dashed', number: '15' },
  { id: 'gb-43', drawn: 'dashed', number: '43' },
  { id: 'gb-49', drawn: 'dashed', number: '49' },
  { id: 'gb-50', drawn: 'dashed', number: '50' },
  { id: 'gb-51', drawn: 'dashed', number: '51' },
  { id: 'gb-53', drawn: 'dashed', number: '53' },
  { id: 'gb-59', drawn: 'dashed', number: '59' },
  { id: 'gb-gad', drawn: 'dashed', number: 'GUARDS' },
  { id: 'de-709', drawn: 'hatched', number: '709' },
  { id: 'de-243', drawn: 'hatched', number: '243' },
  { id: 'de-91', drawn: 'hatched', number: '91' },
  { id: 'de-77', drawn: 'hatched', number: '77' },
  { id: 'de-352', drawn: 'hatched', number: '352' },
  { id: 'de-353', drawn: 'hatched', number: '353' },
  { id: 'de-716', drawn: 'hatched', number: '716' },
  { id: 'de-346', drawn: 'hatched', number: '346' },
  { id: 'de-711', drawn: 'hatched', number: '711' },
  { id: 'de-kg265', drawn: 'hatched', number: '265' },
  { id: 'de-kg275', drawn: 'hatched', number: '275' },
  { id: 'de-21pz', drawn: 'hatched', number: '21' },
  { id: 'de-12ss', drawn: 'hatched', number: '12' },
  { id: 'de-17ss', drawn: 'hatched', number: '17' },
  { id: 'de-lehr', drawn: 'hatched', number: 'LEHR' },
  { id: 'de-3para', drawn: 'hatched', number: '3' },
  { id: 'de-2pz', drawn: 'hatched', number: '2', nation: 'ARMY' },
  { id: 'de-2ss', drawn: 'hatched', number: '2', nation: 'SS' },
  { id: 'de-fjr6', drawn: 'hatched', number: '6', mark: 'iii' },
];

const isGerman = (division) => division.drawn === 'hatched';

/**
 * Symbols both readers recorded with a staff where, looked at again on the sheet, the dashes
 * leaving the box are not a staff (no dot at their end; they run on as a boundary between two
 * formations). Such a symbol stands where its box is.
 */
const NOT_A_STAFF = [{ date: '0622', drawn: 'hatched', number: '91' }];

/** The pieces that stand for a battlegroup of a division: on the sheets, that division's "(ELEMENTS)". */
const BATTLEGROUPS = ['de-kg265', 'de-kg275'];

// ---------- Geometry ----------

const RADIANS = Math.PI / 180;

function km(a, b) {
  const x = (b[0] - a[0]) * Math.cos(((a[1] + b[1]) / 2) * RADIANS);
  const y = b[1] - a[1];
  return Math.hypot(x, y) * 111.195;
}

function toSegmentKm(p, a, b) {
  const scale = Math.cos(((a[1] + b[1]) / 2) * RADIANS);
  const [ax, ay, bx, by, px, py] = [a[0] * scale, a[1], b[0] * scale, b[1], p[0] * scale, p[1]];
  const length = (bx - ax) ** 2 + (by - ay) ** 2;
  const t =
    length === 0
      ? 0
      : Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / length));
  return km(p, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
}

const toLineKm = (p, line) =>
  Math.min(...line.slice(1).map((point, i) => toSegmentKm(p, line[i], point)));

function inside(p, ring) {
  let within = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = [ring[i], ring[j]];
    if (
      a[1] > p[1] !== b[1] > p[1] &&
      p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]
    ) {
      within = !within;
    }
  }
  return within;
}

const middle = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

const DIRECTIONS = ['北', '東北', '東', '東南', '南', '西南', '西', '西北'];

/** The eight-point direction from one place to another. */
function direction(from, to) {
  const x = (to[0] - from[0]) * Math.cos(((from[1] + to[1]) / 2) * RADIANS);
  const y = to[1] - from[1];
  const bearing = (Math.atan2(x, y) / RADIANS + 360) % 360;
  return DIRECTIONS[Math.round(bearing / 45) % 8];
}

// ---------- What the chapter already holds ----------

/** Bundles one of the chapter's TypeScript files into a temporary module and returns its exports. */
async function load(file) {
  const folder = mkdtempSync(join(tmpdir(), 'allied-symbols-'));
  try {
    const bundle = join(folder, 'module.mjs');
    execFileSync(join(ROOT, 'node_modules', '.bin', 'esbuild'), [
      join(SCENARIO_DIR, file),
      '--bundle',
      '--format=esm',
      '--log-level=error',
      `--outfile=${bundle}`,
    ]);
    return await import(pathToFileURL(bundle).href);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

function loadElevation() {
  const meta = JSON.parse(readFileSync(join(MAP_DIR, 'terrain.json'), 'utf8'));
  const residuals = new Int16Array(
    new Uint8Array(gunzipSync(readFileSync(join(MAP_DIR, 'terrain.bin')))).buffer,
  );
  const { width, height } = meta;
  const samples = new Int16Array(width * height);
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const i = row * width + col;
      const west = col > 0 ? samples[i - 1] : 0;
      const north = row > 0 ? samples[i - width] : 0;
      const northWest = col > 0 && row > 0 ? samples[i - width - 1] : 0;
      samples[i] = residuals[i] + west + north - northWest;
    }
  }
  const { west, east, south, north } = meta.bounds;
  return ([lon, lat]) => {
    const col = Math.round(((lon - west) / (east - west)) * (width - 1));
    const row = Math.round(((north - lat) / (north - south)) * (height - 1));
    if (col < 0 || col >= width || row < 0 || row >= height) return undefined;
    return samples[row * width + col] * meta.metersPerUnit;
  };
}

const { NORMANDY_FRONTS } = await load('situations.ts');
const { NORMANDY_CITIES } = await load('cities.ts');
const elevationAt = loadElevation();
const lonLat = ({ lon, lat }) => [lon, lat];

/** Why a point cannot be where a formation of that side stood that evening, or undefined when it can. */
function notHeld(point, day, german) {
  if (!(elevationAt(point) > 0)) return 'at sea';
  const situation = NORMANDY_FRONTS.find((front) => front.day === day);
  const fronts = [situation.attackerFront, ...situation.furtherFronts].map((line) =>
    line.map(lonLat),
  );
  if (fronts.some((line) => line.length > 1 && toLineKm(point, line) <= NEAR_FRONT_KM)) {
    return undefined;
  }
  const reached = situation.reached.some((ring) => inside(point, ring.map(lonLat)));
  return reached === german ? 'beyond the front' : undefined;
}

/** "卡昂以北約 4 公里" for a point, from the nearest place the map names. */
function placeOf(point) {
  const nearest = NORMANDY_CITIES.map((city) => ({
    city,
    away: km(lonLat(city.location), point),
  })).sort((a, b) => a.away - b.away)[0];
  const name = nearest.city.name['zh-TW'];
  if (nearest.away < AT_PLACE_KM) return name;
  const toward = direction(lonLat(nearest.city.location), point);
  return `${name}${toward.length === 1 ? '以' : ''}${toward}約 ${Math.round(nearest.away)} 公里`;
}

// ---------- The readings ----------

/** Every evening read by a reader of this group: { MMDD: { reader, units } }. */
function readings(group) {
  const found = {};
  for (const file of readdirSync(join(HERE, 'read')).sort()) {
    if (!file.startsWith(group) || !file.endsWith('.json')) continue;
    const read = JSON.parse(readFileSync(join(HERE, 'read', file), 'utf8'));
    for (const [date, reading] of Object.entries(read)) {
      found[date] = { reader: file.slice(0, -5), units: reading.units ?? [] };
    }
  }
  return found;
}

const KINDS = {
  infantry: 'infantry',
  armoured: 'armoured',
  armor: 'armoured',
  airborne: 'airborne',
};
const UNSURE_MARKS = ['?', '', 'unsure'];

/** Two readings of a symbol agree that it is of this size when one says so and the other does not say otherwise. */
const sized = (a, b, mark) =>
  [a.mark, b.mark].includes(mark) &&
  [a.mark, b.mark].every((m) => m === mark || UNSURE_MARKS.includes(m));

/** What a recorded symbol says about itself. */
function symbol(unit) {
  const written = String(unit.label ?? '').toUpperCase();
  const label = written.replace(/\(.*?\)|\?/g, '');
  const name = /GUARD|\bGDS?\b/.test(label) ? 'GUARDS' : /LEHR/.test(label) ? 'LEHR' : undefined;
  const number = name ?? (/DAS REICH/.test(label) ? '2' : (label.match(/\d+/)?.[0] ?? ''));
  const german = unit.drawn === 'hatched';
  return {
    drawn: unit.drawn,
    number,
    nation: german
      ? /SS|DAS REICH/.test(label)
        ? 'SS'
        : 'ARMY'
      : /CDN|CAN/.test(label)
        ? 'CDN'
        : /\bBR\b/.test(label)
          ? 'BR'
          : undefined,
    kind: KINDS[unit.kind],
    mark: String(unit.echelon ?? '').toLowerCase(),
    elements: /\bEL(?:EMENT|M)S?\b/.test(written),
    airForce: german && /^\s*\d+\s*G/.test(label),
    box: unit.box ?? undefined,
    dot: unit.dot ?? undefined,
  };
}

/** The symbols both readers recorded, each with the place half-way between the two readings. */
function agreed(aUnits, bUnits, date) {
  const marks = [...new Set(DIVISIONS.map((d) => d.mark ?? 'xx'))];
  const left = bUnits.map(symbol).filter((b) => b.box || b.dot);
  const pairs = [];
  for (const a of aUnits.map(symbol)) {
    if (!a.number || !(a.box || a.dot)) continue;
    const boxOnly = NOT_A_STAFF.some(
      (ruling) => ruling.date === date && ruling.drawn === a.drawn && ruling.number === a.number,
    );
    const staffed = (b) => Boolean(a.dot && b.dot) && !boxOnly;
    const places = (b) => (staffed(b) ? [a.dot, b.dot] : [a.box ?? a.dot, b.box ?? b.dot]);
    const same = left
      .filter((b) => b.drawn === a.drawn && b.number === a.number)
      .filter((b) => marks.some((mark) => sized(a, b, mark)))
      .map((b) => ({ b, apart: km(...places(b)) }))
      .sort((x, y) => x.apart - y.apart)[0];
    if (!same || same.apart > AGREE_KM) continue;
    left.splice(left.indexOf(same.b), 1);
    pairs.push({
      drawn: a.drawn,
      number: a.number,
      nation: a.nation === same.b.nation ? a.nation : (a.nation ?? same.b.nation),
      nations: [a.nation, same.b.nation],
      mark: marks.find((mark) => sized(a, same.b, mark)),
      kinds: [a.kind, same.b.kind].filter(Boolean),
      staffed: staffed(same.b),
      elements: a.elements || same.b.elements,
      airForce: a.airForce || same.b.airForce,
      point: middle(...places(same.b)),
      apartKm: same.apart,
    });
  }
  return pairs;
}

/**
 * The division a symbol stands for, or undefined when nothing tells two candidates apart. A
 * candidate already named by its letters on another symbol this evening is not given this one.
 */
function divisionOf(pair, lastPlace, named = new Set()) {
  const candidates = DIVISIONS.filter(
    (d) => d.drawn === pair.drawn && d.number === pair.number && (d.mark ?? 'xx') === pair.mark,
  );
  if (candidates.length < 2) return candidates[0];
  const told = candidates.filter(
    (d) =>
      (d.nation !== undefined && pair.nations.every((nation) => nation === d.nation)) ||
      (d.kind !== undefined &&
        pair.kinds.length > 0 &&
        pair.kinds.every((kind) => kind === d.kind)),
  );
  if (told.length === 1) return told[0];
  const near = candidates
    .filter((d) => lastPlace.has(d.id) && !named.has(d.id))
    .map((d) => ({ d, away: km(lastPlace.get(d.id), pair.point) }))
    .sort((x, y) => x.away - y.away);
  const clearly = near.length === 1 || (near.length > 1 && near[1].away >= 2 * near[0].away);
  if (near.length > 0 && near[0].away <= SAME_UNIT_KM && clearly) return near[0].d;
  return undefined;
}

// ---------- Evening by evening ----------

const [groupA, groupB] = [readings('A'), readings('B')];
const dates = Object.keys(groupA)
  .filter((date) => date in groupB && date !== '0606')
  .sort();
const positions = new Map(DIVISIONS.map((d) => [d.id, []]));
const lastPlace = new Map();
const report = {};

for (const date of dates) {
  const dayOfMonth = Number(date.slice(2));
  const day = dayOfMonth - 6;
  const pairs = agreed(groupA[date].units, groupB[date].units, date).filter((pair) =>
    DIVISIONS.some(
      (d) => d.drawn === pair.drawn && d.number === pair.number && (d.mark ?? 'xx') === pair.mark,
    ),
  );
  const left = [];
  const byDivision = new Map();
  // The symbols that say which division they are come first: they place the ones that do not.
  const told = (pair) => divisionOf(pair, new Map()) !== undefined;
  for (const pair of [...pairs.filter(told), ...pairs.filter((pair) => !told(pair))]) {
    const tonight = new Map([
      ...lastPlace,
      ...[...byDivision].map(([id, found]) => [id, found[0].point]),
    ]);
    const division = divisionOf(pair, tonight, told(pair) ? undefined : new Set(byDivision.keys()));
    const why = pair.airForce
      ? 'another formation with this number'
      : pair.elements && !BATTLEGROUPS.includes(division?.id)
        ? 'elements only'
        : division
          ? notHeld(pair.point, day, isGerman(division))
          : 'cannot tell which division';
    if (why) {
      left.push({
        symbol: `${pair.number} ${pair.drawn}`,
        at: pair.point.map((v) => +v.toFixed(3)),
        why,
      });
      continue;
    }
    byDivision.set(division.id, [...(byDivision.get(division.id) ?? []), pair]);
  }
  const used = [];
  for (const [id, found] of byDivision) {
    const before = lastPlace.get(id);
    const [chosen] = found.sort(
      (x, y) =>
        Number(x.staffed) - Number(y.staffed) ||
        (before ? km(before, x.point) - km(before, y.point) : x.apartKm - y.apartKm),
    );
    const stays = before !== undefined && km(before, chosen.point) <= SAME_PLACE_KM;
    const point = stays ? before : chosen.point.map((v) => +v.toFixed(3));
    lastPlace.set(id, point);
    positions
      .get(id)
      .push({ dayOfMonth, point, staffed: chosen.staffed, stays, apartKm: chosen.apartKm });
    used.push({
      id,
      at: point,
      staffed: chosen.staffed,
      stays,
      apartKm: +chosen.apartKm.toFixed(1),
    });
  }
  report[date] = { readers: [groupA[date].reader, groupB[date].reader], used, left };
}

// ---------- Output ----------

const SIDES = [
  {
    file: 'allied-map-positions.ts',
    constant: 'ALLIED_MAP_POSITIONS',
    german: false,
    drawnBy: '',
    estimate: '態勢圖的比例尺小，符號只表示這個師大致在哪一帶，不是師部或哪一個團的確切位置。',
    about:
      'Where the sheets draw each Allied division, by unit id, for the evenings of 7 to 30 June.',
  },
  {
    file: 'german-map-positions.ts',
    constant: 'GERMAN_MAP_POSITIONS',
    german: true,
    drawnBy: '（盟軍情報當晚的判斷）',
    estimate:
      '這是盟軍情報當晚的判斷，不是德軍自己的紀錄：第 12 集團軍群的態勢圖把它認為的德軍位置畫成符號。圖的比例尺小，符號只表示大致在哪一帶。',
    about:
      'Where the sheets draw each German formation, by unit id: what the Allied staff believed on the\n * evenings of 7 to 30 June, not what German records say.',
  },
];

function describe({ dayOfMonth, point, staffed, stays, apartKm }, side) {
  const sheet = `第 12 集團軍群 6 月 ${dayOfMonth} 日 24 時的態勢圖${side.drawnBy}`;
  const where = placeOf(point);
  if (stays) {
    return `${sheet}上，這個部隊的符號和前一晚讀出的位置相差不到 ${SAME_PLACE_KM} 公里，沿用前一晚的位置：${where}。`;
  }
  const drawn = staffed
    ? `${sheet}把這個部隊的符號用一條細線指到${where}的一點`
    : `${sheet}把這個部隊的符號畫在${where}`;
  const apart = apartKm < 0.05 ? '相差不到 0.1' : `相差 ${apartKm.toFixed(1)}`;
  return `${drawn}；兩組讀圖者讀出的位置${apart} 公里，取中間，標記放在那裡。`;
}

for (const side of SIDES) {
  const blocks = DIVISIONS.filter((d) => isGerman(d) === side.german)
    .map((d) => [d.id, positions.get(d.id)])
    .filter(([, rows]) => rows.length > 0)
    .map(([id, rows]) => {
      const lines = rows.map(
        (row) =>
          `    placed(jun(${row.dayOfMonth}), ${row.point[0]}, ${row.point[1]}, ${JSON.stringify(describe(row, side))}, RELAYED, MAPS, ESTIMATE),`,
      );
      return `  '${id}': [\n${lines.join('\n')}\n  ],`;
    });
  const output = `import { UnitPosition } from '../../../core/history/scenario';
import { RELAYED, jun, placed } from './unit-positions';

/*
 * Generated by tools/atlas-reading/normandy-1944/map-symbols.mjs from the unit symbols the two
 * reader groups recorded on the 12th Army Group situation maps; do not edit by hand. The rule is
 * in docs/research/normandy-unit-positions.md ("寫進資料時的規則"); what was left out each
 * evening, and why, is in tools/atlas-reading/normandy-1944/map-symbols-report.json.
 */

const MAPS = ['${SOURCE_ID}'];

const ESTIMATE = ${JSON.stringify(side.estimate)};

/** ${side.about} */
export const ${side.constant}: Readonly<Record<string, readonly UnitPosition[]>> = {
${blocks.join('\n')}
};
`;
  writeFileSync(join(SCENARIO_DIR, side.file), output);
}

writeFileSync(join(HERE, 'map-symbols-report.json'), JSON.stringify(report, null, 1) + '\n');
for (const [id, rows] of positions) {
  console.log(
    `${id.padEnd(9)} ${rows.map((row) => (row.stays ? '·' : row.staffed ? 's' : 'b') + row.dayOfMonth).join(' ')}`,
  );
}
const leftOut = Object.values(report).flatMap((evening) => evening.left);
console.log(
  `${[...positions.values()].flat().length} positions; left out: ` +
    [
      'at sea',
      'beyond the front',
      'cannot tell which division',
      'elements only',
      'another formation with this number',
    ]
      .map((why) => `${leftOut.filter((row) => row.why === why).length} ${why}`)
      .join(', '),
);
