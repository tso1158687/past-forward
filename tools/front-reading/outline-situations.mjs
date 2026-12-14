// Turns the front estimates of a chapter whose sources draw no readable front into its evening
// situations:
//   tools/front-reading/<chapter>/fronts.json
//     -> tools/front-reading/<chapter>/final.json     (every outline with its river stretches
//                                                      filled in, for checking)
//     -> src/app/data/scenarios/<chapter>/situations.ts
//
// Run from the project root: node tools/front-reading/outline-situations.mjs <chapter>
// Add --routes to print the river lines an outline can follow instead of writing anything.
//
// What the lines are, which source each rests on and what they do not mean is in the chapter's
// docs/research/<short>-front-situation.md. The format of fronts.json is described in
// tools/front-reading/<chapter>/README.md.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..');

/** The chapters made this way: day 0 of each and the name its situations are exported under. */
const CHAPTERS = {
  'nanjing-1937': { epoch: '1937-11-13', exportName: 'NANJING_FRONTS', short: 'nanjing' },
  'wuhan-1938': { epoch: '1938-06-12', exportName: 'WUHAN_FRONTS', short: 'wuhan' },
  'stalingrad-1942': { epoch: '1942-07-17', exportName: 'STALINGRAD_FRONTS', short: 'stalingrad' },
  'normandy-1944': { epoch: '1944-06-06', exportName: 'NORMANDY_FRONTS', short: 'normandy' },
};

const chapterId = process.argv[2];
const chapter = CHAPTERS[chapterId];
if (!chapter) {
  console.error(`usage: node tools/front-reading/outline-situations.mjs <chapter> [--routes]
chapters: ${Object.keys(CHAPTERS).join(', ')}`);
  process.exit(1);
}

const READING_DIR = join(HERE, chapterId);
const MAP_DIR = join(ROOT, 'public', 'map', chapterId);
const OUTPUT = join(ROOT, 'src', 'app', 'data', 'scenarios', chapterId, 'situations.ts');

const EPOCH = Date.parse(`${chapter.epoch}T00:00:00Z`);
const dayOf = (date) => Math.round((Date.parse(`${date}T00:00:00Z`) - EPOCH) / 86_400_000);

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

// ---------- Geometry ----------

const KM_PER_DEGREE = 111.195;

function distanceKm(a, b) {
  const scale = Math.cos(((a[1] + b[1]) / 2) * (Math.PI / 180));
  return Math.hypot((a[0] - b[0]) * scale, a[1] - b[1]) * KM_PER_DEGREE;
}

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

const round = (value) => Math.round(value * 10_000) / 10_000;
const rounded = (line) => line.map(([lon, lat]) => [round(lon), round(lat)]);

/** Whether segments ab and cd cross each other away from their end points. */
function segmentsCross(a, b, c, d) {
  const side = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  const [d1, d2, d3, d4] = [side(c, d, a), side(c, d, b), side(a, b, c), side(a, b, d)];
  return d1 * d2 < 0 && d3 * d4 < 0;
}

function crossesItself(ring) {
  const n = ring.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      if (segmentsCross(ring[i], ring[(i + 1) % n], ring[j], ring[(j + 1) % n])) {
        return [ring[i], ring[j]];
      }
    }
  }
  return undefined;
}

// ---------- The map: the rivers an outline can follow ----------

const { bounds } = readJson(join(MAP_DIR, 'terrain.json'));
const { rivers } = readJson(join(MAP_DIR, 'rivers.json'));

/** Pieces of one river whose ends lie closer than this are taken as one line. */
const JOIN_WITHIN_KM = 25;

/**
 * A river as one line: its longest baked piece, with the other pieces joined on wherever an end
 * of one lies near an end of the line so far. Pieces that never come near (a side channel, the
 * far side of a lake) are left out.
 */
function riverRoute(name) {
  const river = rivers.find((candidate) => candidate.name === name);
  if (!river) return undefined;
  const pieces = [...river.lines].sort((a, b) => b.length - a.length);
  let route = pieces.shift();
  let joined = true;
  while (joined && pieces.length > 0) {
    joined = false;
    for (const [index, piece] of pieces.entries()) {
      const ends = [
        { km: distanceKm(route.at(-1), piece[0]), make: () => [...route, ...piece] },
        {
          km: distanceKm(route.at(-1), piece.at(-1)),
          make: () => [...route, ...piece.toReversed()],
        },
        { km: distanceKm(route[0], piece.at(-1)), make: () => [...piece, ...route] },
        { km: distanceKm(route[0], piece[0]), make: () => [...piece.toReversed(), ...route] },
      ].sort((a, b) => a.km - b.km);
      if (ends[0].km <= JOIN_WITHIN_KM) {
        route = ends[0].make();
        pieces.splice(index, 1);
        joined = true;
        break;
      }
    }
  }
  return route;
}

const ROUTES = Object.fromEntries(
  rivers
    .filter((river) => !river.name.startsWith('unnamed'))
    .map((river) => [river.name, riverRoute(river.name)]),
);

if (process.argv.includes('--routes')) {
  console.log(JSON.stringify(ROUTES));
  process.exit(0);
}

/** Position along a route nearest to a point: segment index plus fraction along it. */
function routePosition(route, point) {
  let best = { km: Infinity, position: 0 };
  for (let i = 1; i < route.length; i++) {
    const { km, t } = nearestOnSegment(point, route[i - 1], route[i]);
    if (km < best.km) best = { km, position: i - 1 + t };
  }
  return best;
}

function routePoint(route, position) {
  const i = Math.min(Math.floor(position), route.length - 2);
  const t = position - i;
  const [a, b] = [route[i], route[i + 1]];
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

/** How far from a river a point may lie and still be taken as lying on it. */
const ON_ROUTE_KM = 6;

/** The stretch of a river between the points nearest to `from` and `to`, ends included. */
function routeBetween(name, from, to, where) {
  const route = ROUTES[name];
  if (!route) throw new Error(`${where}: no river called ${name} on the baked map`);
  const [start, end] = [routePosition(route, from), routePosition(route, to)];
  for (const [label, found] of [
    ['from', start],
    ['to', end],
  ]) {
    if (found.km > ON_ROUTE_KM) {
      throw new Error(
        `${where}: "${label}" is ${found.km.toFixed(1)} km from the ${name}; move it onto the river`,
      );
    }
  }
  const points = [routePoint(route, start.position)];
  if (start.position <= end.position) {
    for (let i = Math.floor(start.position) + 1; i <= Math.floor(end.position); i++) {
      points.push(route[i]);
    }
  } else {
    for (let i = Math.floor(start.position); i > Math.floor(end.position); i--) {
      points.push(route[i]);
    }
  }
  points.push(routePoint(route, end.position));
  return points;
}

// ---------- Outlines ----------

/**
 * An outline is a list of parts that together go once round an area:
 * - a run of points: a stretch of front across the land;
 * - `{ along, from, to }`: the river of that name between two points. It is a stretch of front
 *   only with `"front": true` (the two sides faced each other across the river); otherwise it is
 *   just where the area ends;
 * - `{ edge }`: points along a limit that is not a front (the edge of the map, a lake shore).
 * Returns the closed ring and the runs of front.
 */
function resolveOutline(parts, where) {
  const ring = [];
  const fronts = [];
  for (const part of parts) {
    if (Array.isArray(part)) {
      if (part.length < 2) throw new Error(`${where}: a run of front needs at least two points`);
      ring.push(...part);
      fronts.push(part);
    } else if (part.edge) {
      ring.push(...part.edge);
    } else if (part.along) {
      const stretch = routeBetween(part.along, part.from, part.to, where);
      ring.push(...stretch);
      if (part.front === true) fronts.push(stretch);
    } else {
      throw new Error(`${where}: a part must be a run of points, { along } or { edge }`);
    }
  }
  const tidy = rounded(ring).filter(
    (point, i, all) => i === 0 || point[0] !== all[i - 1][0] || point[1] !== all[i - 1][1],
  );
  const crossing = crossesItself(tidy);
  if (crossing) {
    throw new Error(`${where}: the outline crosses itself near ${JSON.stringify(crossing)}`);
  }
  const { west, east, south, north } = bounds;
  for (const [lon, lat] of tidy) {
    if (lon < west || lon > east || lat < south || lat > north) {
      throw new Error(`${where}: ${lon}, ${lat} is outside the map`);
    }
  }
  return { ring: tidy, fronts: fronts.map(rounded) };
}

// ---------- Evenings ----------

const { evenings } = readJson(join(READING_DIR, 'fronts.json'));

const resolved = evenings.map((evening) => {
  const where = evening.date;
  // An evening for which no source gives a line: nothing is drawn until the next one.
  if (evening.blank === true) {
    return {
      date: evening.date,
      day: dayOf(evening.date),
      front: [],
      furtherFronts: [],
      reached: [],
      pockets: [],
      sourceIds: evening.sourceIds ?? [],
    };
  }
  const areas = evening.areas.map((area) => ({
    ...resolveOutline(area.outline, `${where} ${area.name}`),
    main: area.main === true,
  }));
  const mains = areas.filter((area) => area.main);
  if (mains.length !== 1 || mains[0].fronts.length === 0) {
    throw new Error(`${where}: exactly one area must be "main" and have a run of front`);
  }
  // The main front is the longest run of the main area; every other run is a further front.
  const runs = [
    ...areas.flatMap((area) => area.fronts.map((front) => ({ front, main: area.main }))),
    // Stretches of front the source draws on their own, with no area that can be closed round them.
    ...(evening.lines ?? []).map((line) => ({ front: rounded(line), main: false })),
  ];
  const mainRun = runs.filter((run) => run.main).sort((a, b) => b.front.length - a.front.length)[0];
  return {
    date: evening.date,
    day: dayOf(evening.date),
    front: mainRun.front,
    furtherFronts: runs.filter((run) => run !== mainRun).map((run) => run.front),
    reached: areas.map((area) => area.ring),
    pockets: (evening.pockets ?? []).map((pocket) => ({
      outline: rounded(pocket.outline),
      description: pocket.description,
    })),
    sourceIds: evening.sourceIds,
  };
});

resolved.forEach((evening, i) => {
  if (evening.day < 0) throw new Error(`${evening.date}: before the first day of the chapter`);
  if (i > 0 && evening.day <= resolved[i - 1].day) {
    throw new Error(`${evening.date}: evenings must be in ascending order`);
  }
});

writeFileSync(
  join(READING_DIR, 'final.json'),
  JSON.stringify({ evenings: resolved }, null, 1) + '\n',
);

// ---------- situations.ts ----------

const coordinates = (line) => `[${line.map(([lon, lat]) => `[${lon}, ${lat}]`).join(', ')}]`;
const text = (value) => JSON.stringify(value);

const entries = resolved
  .map(
    (evening) => `  // ${evening.date}
  evening(
    ${evening.day},
    ${coordinates(evening.front)},
    [${evening.furtherFronts.map(coordinates).join(', ')}],
    [${evening.reached.map(coordinates).join(', ')}],
    [${evening.pockets
      .map(
        (pocket) =>
          `pocket(${coordinates(pocket.outline)}, { 'zh-TW': ${text(pocket.description)} })`,
      )
      .join(', ')}],
    ${text(evening.sourceIds)},
  ),`,
  )
  .join('\n');

/** The pocket helper is written only when an evening has a pocket, so that the output lints. */
const hasPockets = resolved.some((evening) => (evening.pockets ?? []).length > 0);
const pocketHelper = hasPockets
  ? `const pocket = (outline: Coordinates, description: LocalizedText): Pocket => ({
  outline: places(outline),
  description,
});

`
  : '';

const file = `import { GeographicLocation } from '../../../core/geo/geo-types';
import { FrontSituation, Pocket } from '../../../core/history/front-situation';
${hasPockets ? "import { LocalizedText } from '../../../core/i18n/localized-text';\n" : ''}
/*
 * Generated by tools/front-reading/outline-situations.mjs from the front estimates in
 * tools/front-reading/${chapterId}/fronts.json; do not edit by hand. Which source each line rests
 * on, and what the lines and outlines do and do not mean, is recorded in
 * docs/research/${chapter.short}-front-situation.md. To change anything, change that document and
 * fronts.json first, then generate this file again.
 *
 * The arrows are not part of the estimates: scenario.ts adds them from the unit positions.
 */

type Coordinates = readonly (readonly [lon: number, lat: number])[];

const places = (coordinates: Coordinates): GeographicLocation[] =>
  coordinates.map(([lon, lat]) => ({ lon, lat }));

${pocketHelper}/** One evening as estimated from the sources for that day. */
const evening = (
  day: number,
  front: Coordinates,
  furtherFronts: readonly Coordinates[],
  reached: readonly Coordinates[],
  pockets: readonly Pocket[],
  sourceIds: readonly string[],
): FrontSituation => ({
  day,
  attackerFront: places(front),
  furtherFronts: furtherFronts.map(places),
  reached: reached.map(places),
  pockets,
  arrows: [],
  sourceIds,
});

export const ${chapter.exportName}: readonly FrontSituation[] = [
${entries}
];
`;

writeFileSync(OUTPUT, file);
console.log(
  `wrote ${resolved.length} evenings: ${resolved.map((e) => `${e.date.slice(5)}(${e.reached.length})`).join(' ')}`,
);
