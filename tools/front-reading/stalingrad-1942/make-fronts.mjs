// Puts the chosen map readings of the Stalingrad chapter together into the outlines of
// fronts.json:
//   tools/front-reading/stalingrad-1942/recipes.json + read/*.json
//     -> tools/front-reading/stalingrad-1942/fronts.json
// Then run: node tools/front-reading/outline-situations.mjs stalingrad-1942
//
// Run from the project root: node tools/front-reading/stalingrad-1942/make-fronts.mjs
//
// A recipe says, for one evening, which reader's segments make up the outline of the ground held
// by the German side, in which order, and where the outline follows a river or the edge of the
// map instead. Why each choice was made is in docs/research/stalingrad-front-situation.md; the
// format is described in README.md beside this file.

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..', '..');
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

const { bounds } = readJson(join(ROOT, 'public', 'map', 'stalingrad-1942', 'terrain.json'));
const ROUTES = JSON.parse(
  execFileSync(
    'node',
    [join(HERE, '..', 'outline-situations.mjs'), 'stalingrad-1942', '--routes'],
    { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 },
  ).toString(),
);

const KM_PER_DEGREE = 111.195;

/** The point of a river nearest to `point`, and how far away it is. */
function onRiver(name, point, where) {
  const route = ROUTES[name];
  if (!route) throw new Error(`${where}: no river called ${name} on the baked map`);
  let best = { km: Infinity, at: point };
  for (let i = 1; i < route.length; i++) {
    const [a, b] = [route[i - 1], route[i]];
    const scale = Math.cos(((a[1] + b[1]) / 2) * (Math.PI / 180));
    const [dx, dy] = [(b[0] - a[0]) * scale, b[1] - a[1]];
    const lengthSquared = dx * dx + dy * dy;
    const t =
      lengthSquared === 0
        ? 0
        : Math.max(
            0,
            Math.min(1, ((point[0] - a[0]) * scale * dx + (point[1] - a[1]) * dy) / lengthSquared),
          );
    const at = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const km = Math.hypot((point[0] - at[0]) * scale, point[1] - at[1]) * KM_PER_DEGREE;
    if (km < best.km) best = { km, at };
  }
  return best;
}

/** A reader's line is taken as lying on a river when its end is no farther from it than this. */
const SNAP_WITHIN_KM = 30;

const inside = ([lon, lat]) =>
  lon >= bounds.west && lon <= bounds.east && lat >= bounds.south && lat <= bounds.north;

/** Where the segment from an inside point to an outside one leaves the map. */
function atEdge(insidePoint, outsidePoint) {
  let t = 1;
  const [x0, y0] = insidePoint;
  const [x1, y1] = outsidePoint;
  if (x1 < bounds.west) t = Math.min(t, (bounds.west - x0) / (x1 - x0));
  if (x1 > bounds.east) t = Math.min(t, (bounds.east - x0) / (x1 - x0));
  if (y1 < bounds.south) t = Math.min(t, (bounds.south - y0) / (y1 - y0));
  if (y1 > bounds.north) t = Math.min(t, (bounds.north - y0) / (y1 - y0));
  return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
}

/** The longest stretch of a run that lies on the map, cut where it crosses the edge. */
function clipped(run) {
  const stretches = [];
  let current = [];
  run.forEach((point, i) => {
    if (inside(point)) {
      if (current.length === 0 && i > 0) current.push(atEdge(point, run[i - 1]));
      current.push(point);
    } else if (current.length > 0) {
      current.push(atEdge(current.at(-1), point));
      stretches.push(current);
      current = [];
    }
  });
  if (current.length > 0) stretches.push(current);
  return stretches.sort((a, b) => b.length - a.length)[0] ?? [];
}

const readings = new Map();
function reading(file) {
  if (!readings.has(file)) readings.set(file, readJson(join(HERE, 'read', `${file}.json`)));
  return readings.get(file);
}

/** The points a reader gave for one segment (or the pocket) of one evening on one map. */
function readRun(part, where) {
  const [file, date, map, segment] = part.read;
  const evening = reading(file).evenings.find(
    (candidate) => candidate.date === date && candidate.map.startsWith(map),
  );
  if (!evening) throw new Error(`${where}: ${file} has no reading of ${map} for ${date}`);
  const points = segment === 'pocket' ? evening.pocket : evening.front?.[segment];
  if (!points) throw new Error(`${where}: ${file} ${date} ${map} has no segment ${segment}`);
  let run = points.map((point) => [point.lon, point.lat]);
  run = run.slice(part.from ?? 0, part.to === undefined ? undefined : part.to + 1);
  if (part.reverse) run.reverse();
  // A whole ring is closed; a stretch of one is spliced with other parts and stays open.
  const whole = part.from === undefined && part.to === undefined;
  if (segment === 'pocket' && whole) run.push(run[0]);
  return clipped(run);
}

function buildOutline(parts, where) {
  // First the runs of points, so that a river stretch can start and end where its neighbours do.
  const runs = parts.map((part) => {
    if (part.read) return readRun(part, where);
    if (part.points) return part.points;
    if (part.edge) return part.edge;
    return undefined;
  });
  return parts.map((part, i) => {
    if (part.read || part.points) return runs[i];
    if (part.edge) return { edge: part.edge };
    if (part.along) {
      const before = part.from ?? runs[i - 1]?.at(-1);
      const after = part.to ?? runs[i + 1]?.[0];
      if (!before || !after) throw new Error(`${where}: the ${part.along} stretch has an open end`);
      const [from, to] = [before, after].map((point) => {
        const found = onRiver(part.along, point, where);
        if (found.km > SNAP_WITHIN_KM) {
          throw new Error(
            `${where}: ${JSON.stringify(point)} is ${found.km.toFixed(0)} km from the ${part.along}`,
          );
        }
        return found.at;
      });
      return { along: part.along, from, to, ...(part.front === false ? {} : { front: true }) };
    }
    throw new Error(`${where}: a part must have read, points, along or edge`);
  });
}

const { evenings } = readJson(join(HERE, 'recipes.json'));

const built = evenings.map((evening) =>
  evening.blank
    ? evening
    : {
        date: evening.date,
        basis: evening.basis,
        areas: evening.areas.map((area) => ({
          name: area.name,
          ...(area.main ? { main: true } : {}),
          outline: buildOutline(area.outline, `${evening.date} ${area.name}`),
        })),
        ...(evening.lines
          ? { lines: evening.lines.map((line) => readRun(line, `${evening.date} line`)) }
          : {}),
        sourceIds: evening.sourceIds,
      },
);

writeFileSync(join(HERE, 'fronts.json'), JSON.stringify({ evenings: built }, null, 1) + '\n');
console.log(`wrote ${built.length} evenings to fronts.json`);
