// Expands the recipe of a chapter whose evenings are drawn from the towns the sources date
// ("occupied X on the 19th") into the outlines of fronts.json:
//   tools/front-reading/<chapter>/recipes.json + src/app/data/scenarios/<chapter>/cities.ts
//     -> tools/front-reading/<chapter>/fronts.json
// Then run: node tools/front-reading/outline-situations.mjs <chapter>
//
// Run from the project root: node tools/front-reading/town-fronts.mjs <chapter>
//
// A recipe names places instead of repeating coordinates, so that a line through a town runs
// through the very point the map labels. Which source dates each town is in the chapter's
// docs/research/<short>-front-situation.md; the format is described in the README.md beside the
// recipe.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..');

const chapterId = process.argv[2];
if (!chapterId) {
  console.error('usage: node tools/front-reading/town-fronts.mjs <chapter>');
  process.exit(1);
}

const READING_DIR = join(HERE, chapterId);
const recipe = JSON.parse(readFileSync(join(READING_DIR, 'recipes.json'), 'utf8'));

/** The places of the chapter's map, by id: `place('id', 'name', 'name', lon, lat, …)`. */
const citiesSource = readFileSync(
  join(ROOT, 'src', 'app', 'data', 'scenarios', chapterId, 'cities.ts'),
  'utf8',
);
const cities = new Map(
  [
    ...citiesSource.matchAll(/place\(\s*'([^']+)',\s*'[^']*',\s*'[^']*',\s*([\d.]+),\s*([\d.]+)/g),
  ].map(([, id, lon, lat]) => [id, [Number(lon), Number(lat)]]),
);

/** A point of a recipe: coordinates, a place of the recipe's own list, or a place of the map. */
function pointOf(ref, where) {
  if (Array.isArray(ref)) return ref;
  const own = recipe.places?.[ref];
  if (own) return own.at;
  const city = cities.get(ref);
  if (city) return city;
  throw new Error(`${where}: no place called "${ref}" in the recipe or on the map`);
}

const pointsOf = (refs, where) => refs.map((ref) => pointOf(ref, where));

/** A stretch of one of the recipe's named paths, in either direction, as a limit that is no front. */
function pathStretch({ path, from = 0, to }, where) {
  const points = recipe.paths?.[path]?.points;
  if (!points) throw new Error(`${where}: no path called "${path}"`);
  const last = to ?? points.length - 1;
  const stretch =
    from <= last ? points.slice(from, last + 1) : points.slice(last, from + 1).toReversed();
  return { edge: pointsOf(stretch, where) };
}

function partOf(part, where) {
  if (Array.isArray(part)) return pointsOf(part, where);
  if (part.edge) return { edge: pointsOf(part.edge, where) };
  if (part.path) return pathStretch(part, where);
  if (part.along) {
    return {
      ...part,
      from: pointOf(part.from, where),
      to: pointOf(part.to, where),
    };
  }
  throw new Error(`${where}: a part must be a run of places, { edge }, { path } or { along }`);
}

const evenings = recipe.evenings.map((evening) =>
  evening.blank
    ? evening
    : {
        date: evening.date,
        basis: evening.basis,
        areas: evening.areas.map((area) => ({
          name: area.name,
          ...(area.main ? { main: true } : {}),
          outline: area.outline.map((part) => partOf(part, `${evening.date} ${area.name}`)),
        })),
        sourceIds: evening.sourceIds,
      },
);

writeFileSync(join(READING_DIR, 'fronts.json'), JSON.stringify({ evenings }, null, 1) + '\n');
console.log(`wrote ${evenings.length} evenings to ${chapterId}/fronts.json`);
