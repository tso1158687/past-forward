// Closes the fronts read from the daily situation maps of the Normandy chapter into the outlines
// of the ground the Allies held each evening:
//   tools/atlas-reading/normandy-1944/final.json
//     -> tools/front-reading/normandy-1944/fronts.json
// Then run: node tools/front-reading/outline-situations.mjs normandy-1944
//
// Run from the project root: node tools/front-reading/normandy-1944/make-fronts.mjs
//
// The maps draw the front as lines that end on the coast. The ground held is what lies between a
// line and the sea, so every outline here is a front closed by a line out at sea; the map does not
// shade the sea, so the course of that line does not show. A front whose two ends lie on the coast
// inside the stretch held by a longer one (the Germans cut off in the north of the Cotentin, a
// headland still holding out) bounds ground the Allies did not hold: the outline goes round it,
// and it is written out as a pocket. How the lines were read and chosen is in
// docs/research/normandy-front-situation.md.

import { gunzipSync } from 'node:zlib';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..', '..');
const MAP_DIR = join(ROOT, 'public', 'map', 'normandy-1944');
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

const KM_PER_DEGREE = 111.195;

function distanceKm(a, b) {
  const scale = Math.cos(((a[1] + b[1]) / 2) * (Math.PI / 180));
  return Math.hypot((a[0] - b[0]) * scale, a[1] - b[1]) * KM_PER_DEGREE;
}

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

const lengthKm = (line) =>
  line.slice(1).reduce((sum, point, i) => sum + distanceKm(line[i], point), 0);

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
 * A line a few kilometres out at sea: up the west coast of the Cotentin, round the Cap de la
 * Hague and Barfleur, down into the Baie des Veys and along the Calvados coast to the mouth of
 * the Seine. Positions along it grow from the south-west to the east.
 */
const SEA_ROUTE = [
  [-1.63, 48.82],
  [-1.64, 48.95],
  [-1.63, 49.05],
  [-1.66, 49.15],
  [-1.68, 49.22],
  [-1.75, 49.3],
  [-1.82, 49.36],
  [-1.86, 49.44],
  [-1.89, 49.52],
  [-1.92, 49.57],
  [-1.9, 49.61],
  [-1.94, 49.65],
  [-1.985, 49.7],
  [-1.97, 49.745],
  [-1.88, 49.75],
  [-1.78, 49.72],
  [-1.68, 49.69],
  [-1.6, 49.68],
  [-1.52, 49.7],
  [-1.45, 49.725],
  [-1.38, 49.735],
  [-1.28, 49.72],
  [-1.21, 49.69],
  [-1.19, 49.62],
  [-1.22, 49.58],
  [-1.25, 49.54],
  [-1.24, 49.52],
  [-1.2, 49.46],
  [-1.14, 49.41],
  [-1.12, 49.385],
  [-1.08, 49.4],
  [-1.04, 49.42],
  [-0.98, 49.42],
  [-0.9, 49.4],
  [-0.8, 49.375],
  [-0.7, 49.365],
  [-0.6, 49.37],
  [-0.5, 49.365],
  [-0.4, 49.36],
  [-0.3, 49.345],
  [-0.22, 49.31],
  [-0.12, 49.32],
  [-0.02, 49.35],
  [0.06, 49.4],
  [0.12, 49.44],
];

{
  const elevationAt = loadElevation();
  SEA_ROUTE.slice(1).forEach((point, i) => {
    for (let step = 0; step <= 40; step++) {
      const t = step / 40;
      const at = [
        SEA_ROUTE[i][0] + (point[0] - SEA_ROUTE[i][0]) * t,
        SEA_ROUTE[i][1] + (point[1] - SEA_ROUTE[i][1]) * t,
      ];
      if (elevationAt(at) > 0) throw new Error(`The sea route crosses land at ${at}`);
    }
  });
}

/** Position along the sea route nearest to a point, and how far the point lies from it. */
function routePosition(point) {
  let best = { km: Infinity, position: 0 };
  for (let i = 1; i < SEA_ROUTE.length; i++) {
    const { km, t } = nearestOnSegment(point, SEA_ROUTE[i - 1], SEA_ROUTE[i]);
    if (km < best.km) best = { km, position: i - 1 + t };
  }
  return best;
}

function routePoint(position) {
  const i = Math.min(Math.floor(position), SEA_ROUTE.length - 2);
  const t = position - i;
  const [a, b] = [SEA_ROUTE[i], SEA_ROUTE[i + 1]];
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

/** The sea route from one position back to an earlier one, ends included. */
function routeBack(from, to) {
  const points = [routePoint(from)];
  for (let i = Math.ceil(from) - 1; i >= Math.ceil(to); i--) points.push(SEA_ROUTE[i]);
  points.push(routePoint(to));
  return points;
}

/** An end of a front counts as lying on the coast when the sea route passes within this. */
const COAST_WITHIN_KM = 9;

// ---------- Outlines ----------

/** A front that ends on the coast at both ends, turned to run from the south-west to the east. */
function coastal(front, where) {
  const ends = [routePosition(front.points[0]), routePosition(front.points.at(-1))];
  for (const end of ends) {
    if (end.km > COAST_WITHIN_KM) {
      throw new Error(
        `${where} ${front.name}: an end lies ${end.km.toFixed(1)} km from the sea route; ` +
          `give the front as "lines" if it does not reach the coast`,
      );
    }
  }
  const forward = ends[0].position <= ends[1].position;
  return {
    name: front.name,
    pocket: front.pocket,
    points: forward ? front.points : front.points.toReversed(),
    low: Math.min(ends[0].position, ends[1].position),
    high: Math.max(ends[0].position, ends[1].position),
  };
}

function eveningOutlines(evening) {
  const where = evening.date;
  const fronts = (evening.fronts ?? []).map((front) => coastal(front, where));
  const within = (inner, outer) =>
    inner !== outer && inner.low >= outer.low && inner.high <= outer.high;
  const outer = fronts.filter((front) => !fronts.some((other) => within(front, other)));
  const areas = outer.map((front) => {
    const enclaves = fronts.filter((other) => within(other, front)).sort((a, b) => b.high - a.high);
    for (const enclave of enclaves) {
      if (enclaves.some((other) => within(enclave, other))) {
        throw new Error(`${where}: ${enclave.name} lies inside another enclave`);
      }
    }
    const outline = [front.points];
    let position = front.high;
    for (const enclave of enclaves) {
      outline.push({ edge: routeBack(position, enclave.high) }, enclave.points.toReversed());
      position = enclave.low;
    }
    outline.push({ edge: routeBack(position, front.low) });
    return { name: front.name, km: lengthKm(front.points), outline };
  });
  // Ground held away from the coast: the source draws it as a closed line.
  for (const ring of evening.rings ?? []) {
    areas.push({ name: ring.name, km: 0, outline: [[...ring.points, ring.points[0]]] });
  }
  const longest = Math.max(...areas.map((area) => area.km));
  const pockets = fronts
    .filter((front) => front.pocket !== undefined && outer.every((other) => other !== front))
    .map((front) => ({
      outline: [...front.points, ...routeBack(front.high, front.low)],
      description: front.pocket,
    }));
  return {
    date: evening.date,
    basis: evening.basis,
    areas: areas.map(({ name, km, outline }) => ({ name, main: km === longest, outline })),
    ...(evening.lines?.length ? { lines: evening.lines } : {}),
    ...(pockets.length > 0 ? { pockets } : {}),
    sourceIds: evening.sourceIds,
  };
}

const { evenings } = readJson(join(ROOT, 'tools', 'atlas-reading', 'normandy-1944', 'final.json'));
writeFileSync(
  join(HERE, 'fronts.json'),
  JSON.stringify({ evenings: evenings.map(eveningOutlines) }, null, 1) + '\n',
);
console.log(`fronts.json: ${evenings.length} evenings`);
