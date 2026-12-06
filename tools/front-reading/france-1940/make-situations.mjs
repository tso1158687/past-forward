// Turns the two readers' front lines into the evening situations of the France chapter:
//   read/A.json, read/B.json + overrides.json
//     -> final.json                                  (the line used for each evening, and how far
//                                                     the two readers were apart)
//     -> src/app/data/scenarios/france-1940/situations.ts
//
// Run from the project root: node tools/front-reading/france-1940/make-situations.mjs
// Add `--compare` to only print how the two readings differ, without writing anything.
//
// What the lines are and how they were read is in docs/research/france-front-situation.md.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..', '..');
const MAP_DIR = join(ROOT, 'public', 'map', 'france-1940');
const OUTPUT = join(ROOT, 'src', 'app', 'data', 'scenarios', 'france-1940', 'situations.ts');

const EPOCH = Date.UTC(1940, 4, 10);
const dayOf = (date) => Math.round((Date.parse(`${date}T00:00:00Z`) - EPOCH) / 86_400_000);

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

// ---------- Geometry ----------

const KM_PER_DEGREE = 111.195;
const kmBetween = ([lonA, latA], [lonB, latB]) => {
  const meanLat = ((latA + latB) / 2) * (Math.PI / 180);
  return Math.hypot((lonA - lonB) * Math.cos(meanLat), latA - latB) * KM_PER_DEGREE;
};

/** Distance from a point to a segment, and how far along the segment the nearest point lies. */
function nearestOnSegment(point, a, b) {
  const scale = Math.cos(((a[1] + b[1]) / 2) * (Math.PI / 180));
  const [px, py] = [point[0] * scale, point[1]];
  const [ax, ay] = [a[0] * scale, a[1]];
  const [bx, by] = [b[0] * scale, b[1]];
  const lengthSquared = (bx - ax) ** 2 + (by - ay) ** 2;
  const t =
    lengthSquared === 0
      ? 0
      : Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / lengthSquared));
  const km = Math.hypot(px - (ax + t * (bx - ax)), py - (ay + t * (by - ay))) * KM_PER_DEGREE;
  return { km, t };
}

function distanceToLine(point, line) {
  let best = Infinity;
  for (let i = 1; i < line.length; i++) {
    best = Math.min(best, nearestOnSegment(point, line[i - 1], line[i]).km);
  }
  return best;
}

/** How far apart two readings of the same line are: mean and greatest distance, in km. */
function separation(lineA, lineB) {
  const distances = [
    ...lineA.map((point) => distanceToLine(point, lineB)),
    ...lineB.map((point) => distanceToLine(point, lineA)),
  ];
  return {
    meanKm: distances.reduce((sum, km) => sum + km, 0) / distances.length,
    maxKm: Math.max(...distances),
  };
}

const round = (value) => Math.round(value * 1000) / 1000;
const rounded = (line) => line.map(([lon, lat]) => [round(lon), round(lat)]);

// ---------- The map: where the sea is ----------

function loadElevation() {
  const meta = readJson(join(MAP_DIR, 'terrain.json'));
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

/**
 * A line out at sea, from off the mouth of the Somme round the coast to the mouth of the Ems.
 * An outline that has to get from one stretch of coast to another follows it, so that it never
 * cuts across land; the map does not shade the sea, so its exact course does not show.
 */
const SEA_ROUTE = [
  [1.42, 50.2],
  [1.38, 50.55],
  [1.42, 50.9],
  [1.72, 51.08],
  [2.3, 51.16],
  [2.9, 51.34],
  [3.25, 51.56],
  [3.45, 51.9],
  [3.9, 52.2],
  [4.3, 52.7],
  [4.5, 53.15],
  [5.2, 53.5],
  [6.2, 53.58],
  [6.9, 53.52],
];

/** Position along the sea route nearest to a point: segment index plus fraction along it. */
function routePosition(point) {
  let best = { km: Infinity, position: 0 };
  for (let i = 1; i < SEA_ROUTE.length; i++) {
    const { km, t } = nearestOnSegment(point, SEA_ROUTE[i - 1], SEA_ROUTE[i]);
    if (km < best.km) best = { km, position: i - 1 + t };
  }
  return best.position;
}

function routePoint(position) {
  const i = Math.min(Math.floor(position), SEA_ROUTE.length - 2);
  const t = position - i;
  const [a, b] = [SEA_ROUTE[i], SEA_ROUTE[i + 1]];
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

/** The sea route between two positions along it, in either direction, ends included. */
function routeBetween(from, to) {
  const points = [routePoint(from)];
  if (from < to) {
    for (let i = Math.floor(from) + 1; i <= Math.floor(to); i++) points.push(SEA_ROUTE[i]);
  } else {
    for (let i = Math.ceil(from) - 1; i >= Math.ceil(to); i--) points.push(SEA_ROUTE[i]);
  }
  points.push(routePoint(to));
  return points;
}

// ---------- The line the Germans started from ----------

/** Where the borders of Germany, Luxembourg and France meet, at Schengen. */
const TRIPOINT = [6.367, 49.469];
/**
 * From the Maginot Line's western end the front that did not move: the French border with
 * Belgium and Luxembourg, eastwards to the German border.
 */
const FIXED_FRONT = [[5.46, 49.56], [5.82, 49.55], [5.98, 49.49], [6.09, 49.46], TRIPOINT];

/**
 * Germany's border with the Netherlands, Belgium and Luxembourg as one line from the Ems down to
 * Schengen, chained from the baked border pieces.
 */
function startLine() {
  const border = readJson(join(MAP_DIR, 'borders.json')).borders.find(
    (candidate) => candidate.id === 'german-western-1940',
  );
  const unused = border.lines.map((line) => [...line]);
  const takeNearest = (end) => {
    let best = { km: Infinity };
    unused.forEach((line, index) => {
      for (const reversed of [false, true]) {
        const start = reversed ? line.at(-1) : line[0];
        const km = kmBetween(end, start);
        if (km < best.km) best = { km, index, reversed };
      }
    });
    return best;
  };
  // The northernmost piece end is where the border reaches the Ems estuary.
  let chain;
  {
    const ends = unused.flatMap((line, index) => [
      { point: line[0], index, reversed: false },
      { point: line.at(-1), index, reversed: true },
    ]);
    const northernmost = ends.reduce((a, b) => (b.point[1] > a.point[1] ? b : a));
    const [line] = unused.splice(northernmost.index, 1);
    chain = northernmost.reversed ? line.reverse() : line;
  }
  while (kmBetween(chain.at(-1), TRIPOINT) > 3) {
    const next = takeNearest(chain.at(-1));
    if (next.km > 5) throw new Error(`The border breaks off ${next.km.toFixed(1)} km short`);
    const [line] = unused.splice(next.index, 1);
    chain = [...chain, ...(next.reversed ? line.reverse() : line)];
    // A piece may run on past Schengen along the French border: stop at the tripoint.
    const nearest = chain.reduce(
      (best, point, index) => {
        const km = kmBetween(point, TRIPOINT);
        return km < best.km ? { km, index } : best;
      },
      { km: Infinity, index: -1 },
    );
    if (nearest.km <= 3) chain = chain.slice(0, nearest.index + 1);
  }
  return simplify(chain, 1.5);
}

/** Douglas–Peucker with the tolerance in kilometres. */
function simplify(line, toleranceKm) {
  const keep = new Array(line.length).fill(false);
  keep[0] = keep[line.length - 1] = true;
  const pending = [[0, line.length - 1]];
  while (pending.length > 0) {
    const [first, last] = pending.pop();
    let farthest = -1;
    let farthestKm = toleranceKm;
    for (let i = first + 1; i < last; i++) {
      const { km } = nearestOnSegment(line[i], line[first], line[last]);
      if (km > farthestKm) {
        farthest = i;
        farthestKm = km;
      }
    }
    if (farthest === -1) continue;
    keep[farthest] = true;
    pending.push([first, farthest], [farthest, last]);
  }
  return line.filter((_, i) => keep[i]);
}

// ---------- Readings ----------

const coordinates = (vertices) => (vertices ? vertices.map(({ lon, lat }) => [lon, lat]) : null);

/**
 * The readings by evening and map: an evening that two maps show was read from both, and the
 * arbitration says which map to use.
 */
function loadReadings() {
  const byDate = new Map();
  for (const reader of ['A', 'B']) {
    const path = join(HERE, 'read', `${reader}.json`);
    if (!existsSync(path)) continue;
    for (const evening of readJson(path).evenings) {
      const key = `${evening.date} ${evening.map}`;
      const entry = byDate.get(key) ?? {};
      entry[reader] = {
        map: evening.map,
        confidence: evening.confidence,
        front: coordinates(evening.front),
        northFront: coordinates(evening.northFront),
        southFront: coordinates(evening.southFront),
      };
      byDate.set(key, entry);
    }
  }
  return new Map([...byDate.entries()].sort(([a], [b]) => a.localeCompare(b)));
}

const LINE_KINDS = ['front', 'northFront', 'southFront'];

/** Whether two segments cross somewhere other than at a shared end. */
function segmentsCross([a, b], [c, d]) {
  const side = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  const [d1, d2, d3, d4] = [side(c, d, a), side(c, d, b), side(a, b, c), side(a, b, d)];
  return d1 * d2 < 0 && d3 * d4 < 0;
}

/** How many times a line crosses itself; a line read in the right order never does. */
function selfCrossings(line) {
  let crossings = 0;
  for (let i = 1; i < line.length; i++) {
    for (let j = i + 2; j < line.length; j++) {
      if (segmentsCross([line[i - 1], line[i]], [line[j - 1], line[j]])) crossings++;
    }
  }
  return crossings;
}

function compare(readings) {
  const rows = [];
  for (const [key, { A, B }] of readings) {
    const [date, map] = key.split(' ');
    for (const kind of LINE_KINDS) {
      const [a, b] = [A?.[kind], B?.[kind]];
      if (!a && !b) continue;
      const row = {
        date,
        map,
        kind,
        pointsA: a?.length ?? 0,
        pointsB: b?.length ?? 0,
        crossingsA: a ? selfCrossings(a) : 0,
        crossingsB: b ? selfCrossings(b) : 0,
      };
      if (a && b) Object.assign(row, separation(a, b));
      rows.push(row);
    }
  }
  return rows;
}

function printComparison(rows) {
  console.log(
    'date        map               line        A pts  B pts  mean km  max km  self-crossings A/B',
  );
  for (const row of rows) {
    console.log(
      [
        row.date,
        row.map.padEnd(17),
        row.kind.padEnd(10),
        String(row.pointsA).padStart(6),
        String(row.pointsB).padStart(6),
        row.meanKm === undefined ? '      —' : row.meanKm.toFixed(1).padStart(8),
        row.maxKm === undefined ? '     —' : row.maxKm.toFixed(1).padStart(7),
        `  ${row.crossingsA}/${row.crossingsB}`,
      ].join(' '),
    );
  }
}

// ---------- Outlines ----------

/** From the southern end of a front line along the fixed front to the German border. */
function southClosure(lastPoint) {
  let nearest = 0;
  FIXED_FRONT.forEach((point, index) => {
    if (kmBetween(point, lastPoint) < kmBetween(FIXED_FRONT[nearest], lastPoint)) nearest = index;
  });
  // Do not double back: start at the nearest fixed point that lies east of the line's end.
  while (nearest < FIXED_FRONT.length - 1 && FIXED_FRONT[nearest][0] <= lastPoint[0]) nearest++;
  return FIXED_FRONT.slice(nearest);
}

function outlines({ front, northFront, southFront }, border) {
  const borderNorthwards = [...border].reverse();
  const emsMouth = routePosition(border[0]);
  if (front) {
    // The front from the coast down to the fixed front, back up the border, home by sea.
    const reached = [
      ...front,
      ...southClosure(front.at(-1)),
      ...borderNorthwards.slice(1),
      ...routeBetween(emsMouth, routePosition(front[0])),
    ];
    return { reached: [reached], pocket: null, frontLine: front };
  }
  const south = [...southFront, ...southClosure(southFront.at(-1)), ...borderNorthwards.slice(1)];
  const sommeMouth = routePosition(southFront[0]);
  if (!northFront) {
    return {
      reached: [[...south, ...routeBetween(emsMouth, sommeMouth)]],
      pocket: null,
      frontLine: southFront,
    };
  }
  const [pocketNorth, pocketSouth] = [
    routePosition(northFront[0]),
    routePosition(northFront.at(-1)),
  ];
  const reached = [
    ...south,
    ...routeBetween(emsMouth, pocketNorth),
    ...northFront,
    ...routeBetween(pocketSouth, sommeMouth),
  ];
  const pocket = [...northFront, ...routeBetween(pocketSouth, pocketNorth)];
  return { reached: [reached], pocket, frontLine: southFront };
}

// ---------- Main ----------

const readings = loadReadings();
const comparison = compare(readings);
printComparison(comparison);
if (process.argv.includes('--compare')) process.exit(0);

const overrides = readJson(join(HERE, 'overrides.json'));
const elevationAt = loadElevation();
for (const point of SEA_ROUTE) {
  if (elevationAt(point) > 0) throw new Error(`Sea route point ${point} is on land`);
}
const border = startLine();

/**
 * The line to use for one evening, read from the map the arbitration names by the reader it
 * names; `null` in the arbitration leaves the line out. The arbitration may then change its ends:
 * `move` puts a point of the reading somewhere else, `dropFirst` and `dropLast` take points off,
 * `prepend` and `append` add points, and `continueWith` carries the line on
 * along the line of another evening from where the two come closest, for a map that stops drawing
 * short of the fixed front. Each such change is explained in the arbitration's `note`.
 */
function chosen(date, kind) {
  const decision = overrides.evenings[date];
  const choice = decision[kind];
  if (choice === null) return null;
  const reader = choice?.reader ?? overrides.defaultReader;
  const read = readings.get(`${date} ${decision.map}`)?.[reader]?.[kind];
  if (!read) return null;
  let line = [...read];
  for (const [index, point] of choice?.move ?? []) line[index] = point;
  if (choice?.dropFirst) line = line.slice(choice.dropFirst);
  if (choice?.prepend) line = [...choice.prepend, ...line];
  if (choice?.dropLast) line = line.slice(0, -choice.dropLast);
  if (choice?.append) line = [...line, ...choice.append];
  if (choice?.continueWith) {
    const other = chosen(choice.continueWith, kind);
    let nearest = 0;
    other.forEach((point, index) => {
      if (kmBetween(point, line.at(-1)) < kmBetween(other[nearest], line.at(-1))) nearest = index;
    });
    line = [...line, ...other.slice(nearest + 1)];
  }
  if (selfCrossings(line) > 0) throw new Error(`${date} ${kind}: the line crosses itself`);
  return line;
}

const evenings = [];
let heldSouthFront = null;
for (const date of Object.keys(overrides.evenings).sort()) {
  const decision = overrides.evenings[date];
  const lines = {
    front: chosen(date, 'front'),
    northFront: chosen(date, 'northFront'),
    southFront: chosen(date, 'southFront'),
  };
  let southFrontHeldFrom;
  if (!lines.front) {
    if (lines.southFront) heldSouthFront = { date, line: lines.southFront };
    else if (heldSouthFront) {
      lines.southFront = heldSouthFront.line;
      southFrontHeldFrom = heldSouthFront.date;
    } else throw new Error(`${date}: no southern front to use`);
  }
  const { reached, pocket, frontLine } = outlines(lines, border);
  evenings.push({
    date,
    day: dayOf(date),
    sourceIds: decision.sourceIds,
    note: decision.note,
    southFrontHeldFrom,
    front: rounded(frontLine),
    reached: reached.map(rounded),
    pockets: [
      ...(pocket ? [{ outline: rounded(pocket), description: decision.pocketDescription }] : []),
      ...(decision.extraPockets ?? []),
    ],
  });
}

writeFileSync(
  join(HERE, 'final.json'),
  JSON.stringify({ comparison, border: rounded(border), evenings }, null, 1) + '\n',
);

const coordinateList = (line) => `[${line.map(([lon, lat]) => `[${lon}, ${lat}]`).join(', ')}]`;
const quoted = (text) => `'${text.replaceAll("'", "\\'")}'`;
const blocks = evenings.map(({ date, day, front, reached, pockets, sourceIds }) => {
  const pocketList = pockets
    .map(
      ({ outline, description }) =>
        `pocket(${coordinateList(outline)}, { 'zh-TW': ${quoted(description)} })`,
    )
    .join(', ');
  return `  // ${date}
  evening(
    ${day},
    ${coordinateList(front)},
    [${reached.map(coordinateList).join(', ')}],
    [${pocketList}],
    [${sourceIds.map(quoted).join(', ')}],
  ),`;
});

writeFileSync(
  OUTPUT,
  `import { GeographicLocation } from '../../../core/geo/geo-types';
import { FrontSituation, Pocket } from '../../../core/history/front-situation';
import { LocalizedText } from '../../../core/i18n/localized-text';

/*
 * Generated by tools/front-reading/france-1940/make-situations.mjs from the arbitrated reading of
 * the situation maps; do not edit by hand. How the maps were read, and what the lines and outlines
 * do and do not mean, is recorded in docs/research/france-front-situation.md. To change anything,
 * change that document and the readings or overrides first, then generate this file again.
 *
 * The arrows are not part of the reading: scenario.ts adds them from the unit positions.
 */

type Coordinates = readonly (readonly [lon: number, lat: number])[];

const places = (coordinates: Coordinates): GeographicLocation[] =>
  coordinates.map(([lon, lat]) => ({ lon, lat }));

const pocket = (outline: Coordinates, description: LocalizedText): Pocket => ({
  outline: places(outline),
  description,
});

/** One evening as read from the situation map for that day. */
const evening = (
  day: number,
  front: Coordinates,
  reached: readonly Coordinates[],
  pockets: readonly Pocket[],
  sourceIds: readonly string[],
): FrontSituation => ({
  day,
  attackerFront: places(front),
  reached: reached.map(places),
  pockets,
  arrows: [],
  sourceIds,
});

export const FRANCE_FRONTS: readonly FrontSituation[] = [
${blocks.join('\n')}
];
`,
);
console.log(`\nWrote ${evenings.length} evenings to final.json and situations.ts`);
