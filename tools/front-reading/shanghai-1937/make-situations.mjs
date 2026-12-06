// Turns the arbitrated front estimates of the Shanghai chapter into its evening situations:
//   fronts.json
//     -> final.json                                   (every outline with its shore stretches
//                                                      filled in, for checking)
//     -> src/app/data/scenarios/shanghai-1937/situations.ts
//
// Run from the project root: node tools/front-reading/shanghai-1937/make-situations.mjs
//
// What the lines are, which source each rests on and what they do not mean is in
// docs/research/shanghai-front-situation.md.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..', '..');
const MAP_DIR = join(ROOT, 'public', 'map', 'shanghai-1937');
const OUTPUT = join(ROOT, 'src', 'app', 'data', 'scenarios', 'shanghai-1937', 'situations.ts');

const EPOCH = Date.UTC(1937, 7, 13);
const dayOf = (date) => Math.round((Date.parse(`${date}T00:00:00Z`) - EPOCH) / 86_400_000);

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

// ---------- Geometry ----------

const KM_PER_DEGREE = 111.195;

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

// ---------- The map: the shores an outline can follow ----------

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
  return {
    bounds: meta.bounds,
    at: ([lon, lat]) => {
      const col = Math.round(((lon - west) / (east - west)) * (width - 1));
      const row = Math.round(((north - lat) / (north - south)) * (height - 1));
      if (col < 0 || col >= width || row < 0 || row >= height) return undefined;
      return samples[row * width + col] * meta.metersPerUnit;
    },
  };
}

const elevation = loadElevation();
const isWater = (point) => (elevation.at(point) ?? -1) <= 0;

/** The first water met going from `start` in steps of `step`, or nothing within `limit` steps. */
function firstWater(start, step, limit) {
  let point = start;
  for (let i = 0; i < limit; i++) {
    if (isWater(point)) return point;
    point = [point[0] + step[0], point[1] + step[1]];
  }
  return undefined;
}

/**
 * The shore of the peninsula as the baked relief has it (today's coast; see the research
 * document): the south bank of the Yangtze from west to east, the outer coast from north to
 * south, then the north shore of Hangzhou Bay from east to west.
 */
function coastRoute() {
  const yangtze = [];
  for (let lon = 120.95; lon <= 121.515; lon += 0.01) {
    const shore = firstWater([lon, lon < 121.3 ? 31.45 : 31.33], [0, 0.002], 280);
    if (shore) yangtze.push(shore);
  }
  const outer = [];
  for (let lat = 31.37; lat >= 30.86; lat -= 0.015) {
    const shore = firstWater([121.6, lat], [0.002, 0], 220);
    if (shore) outer.push(shore);
  }
  const bay = [];
  for (let lon = 121.94; lon >= 120.98; lon -= 0.015) {
    const shore = firstWater([lon, 30.95], [0, -0.002], 220);
    if (shore) bay.push(shore);
  }
  return [...yangtze, ...outer, ...bay];
}

/** The Huangpu from its mouth at Wusong upstream, as baked from OpenStreetMap. */
function huangpuRoute() {
  const river = readJson(join(MAP_DIR, 'rivers.json')).rivers.find((r) => r.name === 'Huangpu');
  const line = [...river.lines].sort((a, b) => b.length - a.length)[0];
  // Stored from the upper river down; the mouth is the northern end.
  return line[0][1] > line.at(-1)[1] ? line : [...line].reverse();
}

const ROUTES = { coast: coastRoute(), huangpu: huangpuRoute() };

// `--routes` prints the shores an outline can follow, for choosing the points of fronts.json.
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

/** How far from a route a point may lie and still be taken as lying on it. */
const ON_ROUTE_KM = 4;

/** The stretch of a route between the points nearest to `from` and `to`, ends included. */
function routeBetween(name, from, to, where) {
  const route = ROUTES[name];
  if (!route) throw new Error(`${where}: no route called ${name}`);
  const [start, end] = [routePosition(route, from), routePosition(route, to)];
  for (const [label, found] of [
    ['from', start],
    ['to', end],
  ]) {
    if (found.km > ON_ROUTE_KM) {
      throw new Error(
        `${where}: "${label}" is ${found.km.toFixed(1)} km from the ${name} route; move it onto the shore`,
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
 * An outline is a list of parts: a run of points on land (a stretch of front);
 * `{ along, from, to }`, the shore between two points; or `{ edge }`, points along a limit that is
 * not a front (the boundary of the foreign settlements, which the Japanese army did not enter, or
 * a stretch of shore the routes do not cover). Returns the closed ring and the runs of front.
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
    } else {
      ring.push(...routeBetween(part.along, part.from, part.to, where));
    }
  }
  const tidy = rounded(ring).filter(
    (point, i, all) => i === 0 || point[0] !== all[i - 1][0] || point[1] !== all[i - 1][1],
  );
  const crossing = crossesItself(tidy);
  if (crossing) {
    throw new Error(`${where}: the outline crosses itself near ${JSON.stringify(crossing)}`);
  }
  const { west, east, south, north } = elevation.bounds;
  for (const [lon, lat] of tidy) {
    if (lon < west || lon > east || lat < south || lat > north) {
      throw new Error(`${where}: ${lon}, ${lat} is outside the map`);
    }
  }
  return { ring: tidy, fronts: fronts.map(rounded) };
}

// ---------- Evenings ----------

const { evenings } = readJson(join(HERE, 'fronts.json'));

const resolved = evenings.map((evening) => {
  const where = evening.date;
  const day = dayOf(evening.date);
  const areas = evening.areas.map((area) => ({
    ...resolveOutline(area.outline, `${where} ${area.name}`),
    name: area.name,
    main: area.main === true,
  }));
  const mains = areas.filter((area) => area.main);
  if (mains.length !== 1 || mains[0].fronts.length === 0) {
    throw new Error(`${where}: exactly one area must be "main" and have a run of front`);
  }
  // The main front is the longest run of the main area; every other run is a further front.
  const runs = areas.flatMap((area) => area.fronts.map((front) => ({ front, main: area.main })));
  const mainRun = runs.filter((run) => run.main).sort((a, b) => b.front.length - a.front.length)[0];
  return {
    date: evening.date,
    day,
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
  if (i > 0 && evening.day <= resolved[i - 1].day) {
    throw new Error(`${evening.date}: evenings must be in ascending order`);
  }
});

writeFileSync(join(HERE, 'final.json'), JSON.stringify({ evenings: resolved }, null, 1) + '\n');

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

const file = `import { GeographicLocation } from '../../../core/geo/geo-types';
import { FrontSituation, Pocket } from '../../../core/history/front-situation';
import { LocalizedText } from '../../../core/i18n/localized-text';

/*
 * Generated by tools/front-reading/shanghai-1937/make-situations.mjs from the arbitrated front
 * estimates in fronts.json; do not edit by hand. Which source each line rests on, and what the
 * lines and outlines do and do not mean, is recorded in docs/research/shanghai-front-situation.md.
 * To change anything, change that document and fronts.json first, then generate this file again.
 *
 * The arrows are not part of the estimates: scenario.ts adds them from the unit positions.
 */

type Coordinates = readonly (readonly [lon: number, lat: number])[];

const places = (coordinates: Coordinates): GeographicLocation[] =>
  coordinates.map(([lon, lat]) => ({ lon, lat }));

const pocket = (outline: Coordinates, description: LocalizedText): Pocket => ({
  outline: places(outline),
  description,
});

/** One evening as estimated from the sources for that day. */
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

export const SHANGHAI_FRONTS: readonly FrontSituation[] = [
${entries}
];
`;

writeFileSync(OUTPUT, file);
console.log(
  `wrote ${resolved.length} evenings: ${resolved.map((e) => `${e.date.slice(5)}(${e.reached.length})`).join(' ')}`,
);
