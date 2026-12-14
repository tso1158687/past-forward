// Bakes one chapter's static map assets from open data into public/map/<chapter>/:
//   - terrain.bin / terrain.json : elevation grid (AWS Terrain Tiles, "terrarium" encoding), whole
//     metres, stored as gzipped planar residuals (see `TERRAIN_ENCODING`)
//   - rivers.json                : river centre lines (Natural Earth 1:10m, public domain), plus
//     any waterways the chapter adds from OpenStreetMap (ODbL)
//   - borders.json               : the chapter's borders (OpenHistoricalMap, CC0, or Natural
//     Earth, public domain)
//   - railways.json              : railways open at the time, today's track (OpenStreetMap, ODbL)
//
// Run with `pnpm bake:map <chapter>`, or `pnpm bake:map <chapter> railways` (or terrain, rivers,
// borders) for one asset. What each chapter bakes is in tools/map-chapters.mjs. Downloads are
// cached in tools/.cache so re-runs are offline.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import { MAP_CHAPTERS } from './map-chapters.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE_DIR = join(ROOT, 'tools', '.cache');

const [CHAPTER_ID, ONLY] = process.argv.slice(2);
const CHAPTER = MAP_CHAPTERS[CHAPTER_ID];
if (!CHAPTER) {
  console.error(
    `Usage: pnpm bake:map <chapter> [terrain|rivers|borders|railways]\n` +
      `Chapters: ${Object.keys(MAP_CHAPTERS).join(', ')}`,
  );
  process.exit(1);
}
const OUTPUT_DIR = join(ROOT, 'public', 'map', CHAPTER_ID);
/** The chapter's region. Degrees, WGS84. */
const BOUNDS = CHAPTER.bounds;
const GRID_WIDTH = 2048;
/**
 * Zoom 8 is about 0.4 km a pixel at these latitudes, enough for a region 600 to 800 km wide. A
 * chapter whose region is smaller, and so drawn larger, asks for a higher zoom: one whose pixel
 * is no coarser than a cell of the grid (the region's width over GRID_WIDTH).
 */
const TILE_ZOOM = CHAPTER.tileZoom ?? 8;
/**
 * How much larger than the other chapters' maps this one is drawn (the chapter's `mapScale` in
 * the application). Lines are simplified that much less, so that they look as fine on screen.
 */
const MAP_SCALE = CHAPTER.mapScale ?? 1;
const TILE_SIZE = 256;
/**
 * Elevation is stored as Int16 in whole metres. Finer steps showed no difference on the map, even
 * close up over the flat Pripyat marshes, but made the file nearly four times as large
 * (decisions D63).
 */
const METERS_PER_UNIT = 1;
const SPIKE_THRESHOLD_METERS = 150;

const TERRAIN_TILE_URL = (z, x, y) =>
  `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
const NATURAL_EARTH_URL = (name) =>
  `https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/${name}.geojson`;
const RIVER_DATASETS = ['ne_10m_rivers_lake_centerlines', 'ne_10m_rivers_europe'];

const OHM_OVERPASS_URL = 'https://overpass-api.openhistoricalmap.org/api/interpreter';
/** Points closer than this to the simplified line are dropped; the relief grid is about 0.4 km. */
const BORDER_TOLERANCE_KM = 0.15 / MAP_SCALE;

async function fetchCached(url, cacheName) {
  const cachePath = join(CACHE_DIR, cacheName);
  if (existsSync(cachePath)) return readFile(cachePath);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Download failed (${response.status}): ${url}`);
  const data = Buffer.from(await response.arrayBuffer());
  await mkdir(dirname(cachePath), { recursive: true });
  await writeFile(cachePath, data);
  return data;
}

// ---------- Terrain ----------

const degToRad = (deg) => (deg * Math.PI) / 180;

/** Web Mercator pixel coordinates at TILE_ZOOM. */
function lonLatToMercatorPixel(lon, lat) {
  const worldSize = TILE_SIZE * 2 ** TILE_ZOOM;
  const latRad = degToRad(lat);
  return {
    x: ((lon + 180) / 360) * worldSize,
    y: ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * worldSize,
  };
}

function gridHeightForSquareCells() {
  const midLat = (BOUNDS.south + BOUNDS.north) / 2;
  const widthKm = (BOUNDS.east - BOUNDS.west) * Math.cos(degToRad(midLat));
  const heightKm = BOUNDS.north - BOUNDS.south;
  return Math.round(GRID_WIDTH * (heightKm / widthKm));
}

async function loadElevationTiles() {
  const topLeft = lonLatToMercatorPixel(BOUNDS.west, BOUNDS.north);
  const bottomRight = lonLatToMercatorPixel(BOUNDS.east, BOUNDS.south);
  const tiles = new Map();
  const jobs = [];
  // One extra pixel of margin so bilinear sampling never leaves the loaded tiles.
  for (
    let ty = Math.floor((topLeft.y - 1) / TILE_SIZE);
    ty <= Math.floor((bottomRight.y + 1) / TILE_SIZE);
    ty++
  ) {
    for (
      let tx = Math.floor((topLeft.x - 1) / TILE_SIZE);
      tx <= Math.floor((bottomRight.x + 1) / TILE_SIZE);
      tx++
    ) {
      jobs.push(
        fetchCached(
          TERRAIN_TILE_URL(TILE_ZOOM, tx, ty),
          `terrarium/${TILE_ZOOM}-${tx}-${ty}.png`,
        ).then((data) => tiles.set(`${tx}/${ty}`, PNG.sync.read(data))),
      );
    }
  }
  await Promise.all(jobs);
  return tiles;
}

function elevationAtPixel(tiles, px, py) {
  const tile = tiles.get(`${Math.floor(px / TILE_SIZE)}/${Math.floor(py / TILE_SIZE)}`);
  const offset = ((py % TILE_SIZE) * TILE_SIZE + (px % TILE_SIZE)) * 4;
  const [r, g, b] = [tile.data[offset], tile.data[offset + 1], tile.data[offset + 2]];
  return r * 256 + g + b / 256 - 32768;
}

function sampleElevation(tiles, lon, lat) {
  const { x, y } = lonLatToMercatorPixel(lon, lat);
  // Pixel values sit at pixel centres.
  const fx = x - 0.5;
  const fy = y - 0.5;
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const tx = fx - x0;
  const ty = fy - y0;
  const top = elevationAtPixel(tiles, x0, y0) * (1 - tx) + elevationAtPixel(tiles, x0 + 1, y0) * tx;
  const bottom =
    elevationAtPixel(tiles, x0, y0 + 1) * (1 - tx) + elevationAtPixel(tiles, x0 + 1, y0 + 1) * tx;
  return top * (1 - ty) + bottom * ty;
}

/**
 * The source data contains a few isolated void spikes (e.g. -696 m in the middle of the Lublin
 * upland). A sample that differs wildly from the median of its neighbours is replaced by it.
 */
function removeSpikes(elevations, width, height) {
  let replaced = 0;
  const source = Float32Array.from(elevations);
  for (let row = 1; row < height - 1; row++) {
    for (let col = 1; col < width - 1; col++) {
      const neighbours = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr !== 0 || dc !== 0) neighbours.push(source[(row + dr) * width + col + dc]);
        }
      }
      neighbours.sort((a, b) => a - b);
      const median = (neighbours[3] + neighbours[4]) / 2;
      if (Math.abs(source[row * width + col] - median) > SPIKE_THRESHOLD_METERS) {
        elevations[row * width + col] = median;
        replaced++;
      }
    }
  }
  return replaced;
}

/** The smallest or largest value within `radius` samples along rows, then along columns. */
function squareWindowExtreme(values, width, height, radius, pick) {
  const alongRows = new Float32Array(values.length);
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      let extreme = values[row * width + col];
      for (let c = Math.max(0, col - radius); c <= Math.min(width - 1, col + radius); c++) {
        extreme = pick(extreme, values[row * width + c]);
      }
      alongRows[row * width + col] = extreme;
    }
  }
  const result = new Float32Array(values.length);
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      let extreme = alongRows[row * width + col];
      for (let r = Math.max(0, row - radius); r <= Math.min(height - 1, row + radius); r++) {
        extreme = pick(extreme, alongRows[r * width + col]);
      }
      result[row * width + col] = extreme;
    }
  }
  return result;
}

/** The mean over a square window, as two passes of a running mean. */
function squareWindowMean(values, width, height, radius) {
  const alongRows = new Float32Array(values.length);
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      let sum = 0;
      let count = 0;
      for (let c = Math.max(0, col - radius); c <= Math.min(width - 1, col + radius); c++) {
        sum += values[row * width + c];
        count++;
      }
      alongRows[row * width + col] = sum / count;
    }
  }
  const result = new Float32Array(values.length);
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      let sum = 0;
      let count = 0;
      for (let r = Math.max(0, row - radius); r <= Math.min(height - 1, row + radius); r++) {
        sum += alongRows[r * width + col];
        count++;
      }
      result[row * width + col] = sum / count;
    }
  }
  return result;
}

/**
 * Smooths flat ground and leaves hills as they are. At a zoom finer than the first chapters' the
 * elevation data shows, on a plain, the roofs, trees and measuring noise of a surface model: a
 * few metres up and down from one sample to the next, which the hillshade turns into a grain.
 * Where the ground, averaged over `spanKm`, rises or falls less than `flatMeters` within
 * `reliefKm`, the average is drawn; from `hillMeters` up the data is kept as it is, and in
 * between the two are mixed.
 */
function calmFlats(elevations, width, height, { spanKm, reliefKm, flatMeters, hillMeters }) {
  const midLat = (BOUNDS.north + BOUNDS.south) / 2;
  const cellKm = ((BOUNDS.east - BOUNDS.west) * Math.cos(degToRad(midLat)) * 111.32) / (width - 1);
  const meanRadius = Math.max(1, Math.round(spanKm / cellKm / 2));
  const reliefRadius = Math.max(1, Math.round(reliefKm / cellKm / 2));
  // Two passes of the mean are close to a bell-shaped blur, which leaves no square edges.
  const mean = squareWindowMean(
    squareWindowMean(elevations, width, height, meanRadius),
    width,
    height,
    meanRadius,
  );
  const highest = squareWindowExtreme(mean, width, height, reliefRadius, Math.max);
  const lowest = squareWindowExtreme(mean, width, height, reliefRadius, Math.min);
  let calmed = 0;
  for (let i = 0; i < elevations.length; i++) {
    const t = Math.min(
      1,
      Math.max(0, (highest[i] - lowest[i] - flatMeters) / (hillMeters - flatMeters)),
    );
    const hill = t * t * (3 - 2 * t);
    if (hill < 1) calmed++;
    elevations[i] = mean[i] + (elevations[i] - mean[i]) * hill;
  }
  return calmed;
}

/**
 * Levels a river plain whose relief in the elevation data is today's buildings rather than
 * ground: the data is a surface model, and at the scale of a city-sized chapter a district of
 * tower blocks reads as hills. Ground counts as a hill only where it stays above `belowMeters`
 * across `minFeatureKm` (a tower does not: the streets around it are low); everything else is
 * drawn at `levelMeters`. Between `belowMeters` and twice that, a hill fades into the plain.
 * `noHills` lists boxes known to have no natural hill at all, where even a dense cluster of
 * towers is levelled.
 */
function levelPlain(
  elevations,
  width,
  height,
  { belowMeters, levelMeters, minFeatureKm, noHills = [] },
) {
  const midLat = (BOUNDS.north + BOUNDS.south) / 2;
  const cellKm = ((BOUNDS.east - BOUNDS.west) * Math.cos(degToRad(midLat)) * 111.32) / (width - 1);
  const radius = Math.max(1, Math.round(minFeatureKm / cellKm / 2));
  const eroded = squareWindowExtreme(elevations, width, height, radius, Math.min);
  const opened = squareWindowExtreme(eroded, width, height, radius, Math.max);
  const hillFree = rasterizeRings(
    noHills.map(({ west, east, south, north }) => [
      [west, south],
      [east, south],
      [east, north],
      [west, north],
      [west, south],
    ]),
    width,
    height,
  );
  let levelled = 0;
  for (let i = 0; i < elevations.length; i++) {
    if (elevations[i] <= 0) continue;
    const t =
      hillFree[i] === 1 ? 0 : Math.min(1, Math.max(0, (opened[i] - belowMeters) / belowMeters));
    const hill = t * t * (3 - 2 * t);
    if (hill < 1) levelled++;
    elevations[i] = levelMeters + (elevations[i] - levelMeters) * hill;
  }
  return levelled;
}

/**
 * terrain.bin holds, for each sample, how far it is from what its west, north and north-west
 * neighbours predict (west + north - north-west), gzipped. Neighbouring heights are close, so the
 * residuals are small and compress well; src/app/data/map/terrain-encoding.ts undoes this.
 */
const TERRAIN_ENCODING = 'planar-residual-int16-gzip';

/** Int16 arithmetic wraps on both sides, so even a residual out of range decodes exactly. */
function planarResiduals(samples, width, height) {
  const residuals = new Int16Array(samples.length);
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const i = row * width + col;
      const west = col > 0 ? samples[i - 1] : 0;
      const north = row > 0 ? samples[i - width] : 0;
      const northWest = col > 0 && row > 0 ? samples[i - width - 1] : 0;
      residuals[i] = samples[i] - (west + north - northWest);
    }
  }
  return residuals;
}

async function bakeTerrain() {
  const tiles = await loadElevationTiles();
  const width = GRID_WIDTH;
  const height = gridHeightForSquareCells();
  const elevations = new Float32Array(width * height);

  // Row 0 is the northern edge; samples sit on grid nodes, so both edges of the bounds are included.
  for (let row = 0; row < height; row++) {
    const lat = BOUNDS.north - (row / (height - 1)) * (BOUNDS.north - BOUNDS.south);
    for (let col = 0; col < width; col++) {
      const lon = BOUNDS.west + (col / (width - 1)) * (BOUNDS.east - BOUNDS.west);
      elevations[row * width + col] = sampleElevation(tiles, lon, lat);
    }
  }
  const spikes = removeSpikes(elevations, width, height);
  const calmed = CHAPTER.calmFlats ? calmFlats(elevations, width, height, CHAPTER.calmFlats) : 0;
  const levelled = CHAPTER.plain ? levelPlain(elevations, width, height, CHAPTER.plain) : 0;
  const landMask = CHAPTER.landMask
    ? await applyLandMask(elevations, width, height, CHAPTER.landMask)
    : undefined;

  const samples = new Int16Array(width * height);
  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < elevations.length; i++) {
    min = Math.min(min, elevations[i]);
    max = Math.max(max, elevations[i]);
    samples[i] = Math.round(elevations[i] / METERS_PER_UNIT);
  }

  const meta = {
    bounds: BOUNDS,
    width,
    height,
    metersPerUnit: METERS_PER_UNIT,
    encoding: TERRAIN_ENCODING,
    minElevationMeters: Math.round(min),
    maxElevationMeters: Math.round(max),
    source: `Terrain Tiles on AWS Open Data (Mapzen terrarium), zoom ${TILE_ZOOM}`,
  };
  const encoded = gzipSync(Buffer.from(planarResiduals(samples, width, height).buffer), {
    level: 9,
  });
  await writeFile(join(OUTPUT_DIR, 'terrain.bin'), encoded);
  await writeFile(join(OUTPUT_DIR, 'terrain.json'), JSON.stringify(meta, null, 2) + '\n');
  console.log(
    `terrain: ${width}x${height}, ${meta.minElevationMeters}..${meta.maxElevationMeters} m, ${spikes} spikes removed` +
      (calmed ? `, ${calmed} samples of flat ground smoothed` : '') +
      (levelled ? `, ${levelled} samples levelled as plain` : '') +
      (landMask ? `, land mask raised ${landMask.raised} and sank ${landMask.sunk} samples` : ''),
  );
}

// ---------- Land mask ----------

/** Lowest height given to land that lies below sea level, and to water above it. */
const MASKED_LAND_METERS = 1;
const MASKED_WATER_METERS = -1;

/** Outer rings and holes of every polygon of a GeoJSON geometry, as flat list of rings. */
function polygonRings(geometry) {
  if (!geometry) return [];
  const polygons = geometry.type === 'MultiPolygon' ? geometry.coordinates : [geometry.coordinates];
  return polygons.flat();
}

/**
 * Marks the grid samples inside a set of rings (even-odd rule, so holes and islands in lakes come
 * out right). Works one grid row at a time on the edges that cross that row.
 */
function rasterizeRings(rings, width, height) {
  const inside = new Uint8Array(width * height);
  const lonSpan = BOUNDS.east - BOUNDS.west;
  const latSpan = BOUNDS.north - BOUNDS.south;
  const edges = [];
  for (const ring of rings) {
    for (let i = 1; i < ring.length; i++) {
      const [ax, ay] = ring[i - 1];
      const [bx, by] = ring[i];
      if (ay === by) continue;
      if (Math.max(ay, by) < BOUNDS.south || Math.min(ay, by) > BOUNDS.north) continue;
      edges.push(ay < by ? [ax, ay, bx, by] : [bx, by, ax, ay]);
    }
  }
  for (let row = 0; row < height; row++) {
    const lat = BOUNDS.north - (row / (height - 1)) * latSpan;
    const crossings = [];
    for (const [ax, ay, bx, by] of edges) {
      if (lat < ay || lat >= by) continue;
      crossings.push(ax + ((lat - ay) / (by - ay)) * (bx - ax));
    }
    crossings.sort((a, b) => a - b);
    for (let i = 0; i + 1 < crossings.length; i += 2) {
      const first = Math.max(0, Math.ceil(((crossings[i] - BOUNDS.west) / lonSpan) * (width - 1)));
      const last = Math.min(
        width - 1,
        Math.floor(((crossings[i + 1] - BOUNDS.west) / lonSpan) * (width - 1)),
      );
      for (let col = first; col <= last; col++) inside[row * width + col] = 1;
    }
  }
  return inside;
}

/**
 * Makes "at or below zero" mean water and "above zero" mean land, for a region where land lies
 * below sea level. A sample counts as land where Natural Earth has land, unless it is in one of
 * the chapter's open lakes or in an area that was still water at the time.
 */
async function applyLandMask(elevations, width, height, { lakes, waterIn1940 = [] }) {
  const land = JSON.parse(
    await fetchCached(NATURAL_EARTH_URL('ne_10m_land'), 'ne_10m_land.geojson'),
  );
  const lakeData = JSON.parse(
    await fetchCached(NATURAL_EARTH_URL('ne_10m_lakes'), 'ne_10m_lakes.geojson'),
  );
  const isLand = rasterizeRings(
    land.features.flatMap((feature) => polygonRings(feature.geometry)),
    width,
    height,
  );
  const isLake = rasterizeRings(
    lakeData.features
      .filter((feature) => lakes.includes(feature.properties.name))
      .flatMap((feature) => polygonRings(feature.geometry)),
    width,
    height,
  );
  const wasWater = rasterizeRings(
    waterIn1940.map((ring) => [...ring, ring[0]]),
    width,
    height,
  );
  let raised = 0;
  let sunk = 0;
  for (let i = 0; i < elevations.length; i++) {
    const dry = isLand[i] === 1 && isLake[i] === 0 && wasWater[i] === 0;
    if (dry && elevations[i] < MASKED_LAND_METERS) {
      elevations[i] = MASKED_LAND_METERS;
      raised++;
    } else if (!dry && isLand[i] === 1 && elevations[i] > MASKED_WATER_METERS) {
      // A lake or a later polder that the elevation data shows as dry ground.
      elevations[i] = MASKED_WATER_METERS;
      sunk++;
    }
  }
  return { raised, sunk };
}

// ---------- Rivers ----------

const isInsideBounds = ([lon, lat]) =>
  lon >= BOUNDS.west && lon <= BOUNDS.east && lat >= BOUNDS.south && lat <= BOUNDS.north;

/** Splits a line into the runs of consecutive points that lie inside the region. */
function clipLineToBounds(line) {
  const runs = [];
  let current = [];
  for (const point of line) {
    if (isInsideBounds(point)) {
      current.push(point.map((value) => Math.round(value * 1e4) / 1e4));
    } else if (current.length > 0) {
      runs.push(current);
      current = [];
    }
  }
  if (current.length > 0) runs.push(current);
  return runs.filter((run) => run.length >= 2);
}

function featureLines(geometry) {
  if (!geometry) return [];
  return geometry.type === 'MultiLineString' ? geometry.coordinates : [geometry.coordinates];
}

/**
 * Added waterways rank below every Natural Earth river, so they are drawn as minor ones, unless
 * the chapter gives one a rank of its own.
 */
const WATERWAY_SCALE_RANK = 12;
const WATERWAY_TOLERANCE_KM = 0.2 / MAP_SCALE;

/**
 * An OpenStreetMap waterway, joined into lines: the member ways of a waterway relation, or, for a
 * waterway nobody has gathered into a relation, every waterway in the region with that name.
 * `within` narrows the region when another waterway of the same name lies elsewhere on the map.
 */
async function loadWaterway({ relation, wayName, within = BOUNDS }) {
  if (relation) {
    const query = `[out:json][timeout:180];relation(${relation});way(r);out geom;`;
    const { elements } = await queryOsm(query, `osm/waterway-${relation}.json`);
    return chainWays(elements);
  }
  const box = [within.south, within.west, within.north, within.east].join(',');
  const query = `[out:json][timeout:180];way["waterway"]["name"="${wayName}"](${box});out geom;`;
  const { elements } = await queryOsm(query, `osm/waterway-named-${wayName}-${CHAPTER_ID}.json`);
  return chainWays(elements);
}

async function bakeRivers() {
  const riversByName = new Map();
  for (const dataset of CHAPTER.naturalEarthRivers === false ? [] : RIVER_DATASETS) {
    const geojson = JSON.parse(await fetchCached(NATURAL_EARTH_URL(dataset), `${dataset}.geojson`));
    for (const feature of geojson.features) {
      const lines = featureLines(feature.geometry).flatMap(clipLineToBounds);
      if (lines.length === 0) continue;
      const { name, name_en: nameEn, scalerank } = feature.properties;
      const key = nameEn ?? name ?? `unnamed-${riversByName.size}`;
      const river = riversByName.get(key) ?? { name: key, scaleRank: scalerank, lines: [] };
      river.scaleRank = Math.min(river.scaleRank, scalerank);
      river.lines.push(...lines);
      riversByName.set(key, river);
    }
  }
  for (const { name, scaleRank = WATERWAY_SCALE_RANK, ...waterway } of CHAPTER.waterways ?? []) {
    const lines = (await loadWaterway(waterway))
      .flatMap(clipLineToBounds)
      .map((line) => simplifyLine(line, WATERWAY_TOLERANCE_KM));
    if (lines.length === 0) throw new Error(`Waterway ${name} has no line inside the region`);
    const river = riversByName.get(name) ?? { name, scaleRank, lines: [] };
    river.lines.push(...lines);
    riversByName.set(name, river);
  }
  const rivers = [...riversByName.values()].sort((a, b) => a.scaleRank - b.scaleRank);
  const output = {
    source: [
      ...(CHAPTER.naturalEarthRivers === false
        ? []
        : ['Natural Earth 1:10m rivers (public domain)']),
      ...(CHAPTER.waterways ? ['added waterways © OpenStreetMap contributors (ODbL)'] : []),
    ].join('; '),
    rivers,
  };
  await writeFile(join(OUTPUT_DIR, 'rivers.json'), JSON.stringify(output) + '\n');
  console.log(
    `rivers: ${rivers.length} (${rivers.map((r) => `${r.name}:${r.scaleRank}`).join(', ')})`,
  );
}

// ---------- Borders ----------

/** The member ways of a boundary relation that touch the region, keyed by way id. */
async function loadBoundaryWays(relationId) {
  const margin = 0.2;
  const box = [
    BOUNDS.south - margin,
    BOUNDS.west - margin,
    BOUNDS.north + margin,
    BOUNDS.east + margin,
  ];
  const query = `[out:json][timeout:120];relation(${relationId});way(r)(${box.join(',')});out geom;`;
  const url = `${OHM_OVERPASS_URL}?data=${encodeURIComponent(query)}`;
  const response = JSON.parse(await fetchCached(url, `ohm/relation-${relationId}.json`));
  const ways = new Map(response.elements.map((way) => [way.id, way]));
  return { ways, dataTimestamp: response.osm3s.timestamp_osm_base };
}

/** Joins ways that share an end node into the longest possible chains of [lon, lat] points. */
function chainWays(ways) {
  const waysByEndNode = new Map();
  for (const way of ways) {
    for (const node of [way.nodes[0], way.nodes.at(-1)]) {
      waysByEndNode.set(node, [...(waysByEndNode.get(node) ?? []), way]);
    }
  }
  const used = new Set();
  const pointsOf = (way) => way.geometry.map(({ lon, lat }) => [lon, lat]);
  /** The one unused way that continues from `node`, with its points ordered away from it. */
  const continuationFrom = (node) => {
    const candidates = waysByEndNode.get(node).filter((way) => !used.has(way.id));
    if (candidates.length !== 1) return undefined;
    const [way] = candidates;
    const startsHere = way.nodes[0] === node;
    return {
      way,
      points: startsHere ? pointsOf(way) : pointsOf(way).reverse(),
      endNode: startsHere ? way.nodes.at(-1) : way.nodes[0],
    };
  };

  const chains = [];
  for (const first of ways) {
    if (used.has(first.id)) continue;
    used.add(first.id);
    let chain = pointsOf(first);
    for (let end = first.nodes.at(-1), next; (next = continuationFrom(end)); end = next.endNode) {
      used.add(next.way.id);
      chain = [...chain, ...next.points.slice(1)];
    }
    for (let start = first.nodes[0], next; (next = continuationFrom(start)); start = next.endNode) {
      used.add(next.way.id);
      chain = [...next.points.slice(1).reverse(), ...chain];
    }
    chains.push(chain);
  }
  return chains;
}

/** Douglas–Peucker simplification with the tolerance measured in kilometres on the ground. */
function simplifyLine(line, toleranceKm) {
  const kmPerDegLat = 111.2;
  const kmPerDegLon = kmPerDegLat * Math.cos(degToRad((BOUNDS.south + BOUNDS.north) / 2));
  const flat = line.map(([lon, lat]) => [lon * kmPerDegLon, lat * kmPerDegLat]);
  const distanceToSegment = ([px, py], [ax, ay], [bx, by]) => {
    const lengthSquared = (bx - ax) ** 2 + (by - ay) ** 2;
    const t =
      lengthSquared === 0
        ? 0
        : Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / lengthSquared));
    return Math.hypot(px - (ax + t * (bx - ax)), py - (ay + t * (by - ay)));
  };

  const keep = new Array(line.length).fill(false);
  keep[0] = keep[line.length - 1] = true;
  const pending = [[0, line.length - 1]];
  while (pending.length > 0) {
    const [first, last] = pending.pop();
    let farthest = -1;
    let farthestDistance = toleranceKm;
    for (let i = first + 1; i < last; i++) {
      const distance = distanceToSegment(flat[i], flat[first], flat[last]);
      if (distance > farthestDistance) {
        farthest = i;
        farthestDistance = distance;
      }
    }
    if (farthest === -1) continue;
    keep[farthest] = true;
    pending.push([first, farthest], [farthest, last]);
  }
  return line.filter((_, i) => keep[i]);
}

/** Borders taken from Natural Earth: every boundary line between the listed pairs of countries. */
async function bakeNaturalEarthBorders(lines) {
  const dataset = 'ne_10m_admin_0_boundary_lines_land';
  const geojson = JSON.parse(await fetchCached(NATURAL_EARTH_URL(dataset), `${dataset}.geojson`));
  const borders = lines.map(({ id, pairs }) => {
    const separates = ({ ADM0_A3_L: left, ADM0_A3_R: right }) =>
      pairs.some(([a, b]) => (a === left && b === right) || (a === right && b === left));
    const parts = geojson.features
      .filter((feature) => separates(feature.properties))
      .flatMap((feature) => featureLines(feature.geometry))
      .flatMap(clipLineToBounds)
      .sort((a, b) => b.length - a.length);
    if (parts.length === 0) throw new Error(`Border ${id} has no line inside the region`);
    return { id, pairs, lines: parts };
  });
  // Lines whose course the chapter states outright, such as a fortified line traced through the
  // positions of its forts.
  for (const { id, lines: courses, source } of CHAPTER.borders.drawn ?? []) {
    borders.push({ id, source, lines: courses.flatMap(clipLineToBounds) });
  }
  // A chapter may have no state border at all, only lines it states itself.
  const fromNaturalEarth = borders.some((border) => border.pairs);
  const output = {
    source: fromNaturalEarth
      ? 'Natural Earth 1:10m boundary lines (public domain)'
      : 'Lines stated by the chapter; each names its own source',
    borders,
  };
  await writeFile(join(OUTPUT_DIR, 'borders.json'), JSON.stringify(output) + '\n');
  console.log(
    `borders: ${borders.map((b) => `${b.id}: ${b.lines.length} lines, ${b.lines.flat().length} points`).join('; ')}`,
  );
}

async function bakeBorders() {
  if (CHAPTER.borders.source === 'natural-earth') {
    await bakeNaturalEarthBorders(CHAPTER.borders.lines);
    return;
  }
  const borders = [];
  for (const { id, relations } of CHAPTER.borders.lines) {
    const loaded = [];
    // One request at a time: this is a small volunteer-run server.
    for (const relationId of relations) loaded.push(await loadBoundaryWays(relationId));
    // Two relations name the states on either side, and the border is what they share; one
    // relation alone is an enclave drawn whole, such as a foreign settlement inside a city.
    const course = [...loaded[0].ways.values()].filter(
      (way) => loaded.length === 1 || loaded[1].ways.has(way.id),
    );
    const lines = chainWays(course)
      .flatMap(clipLineToBounds)
      .map((line) => simplifyLine(line, BORDER_TOLERANCE_KM))
      .sort((a, b) => b.length - a.length);
    if (lines.length === 0) throw new Error(`Border ${id} has no line inside the region`);
    // OpenHistoricalMap keeps being edited; this is the state of the newer of the two downloads.
    const dataTimestamp = loaded
      .map((relation) => relation.dataTimestamp)
      .sort()
      .at(-1);
    borders.push({ id, relations, dataTimestamp, lines });
  }
  // Lines whose course the chapter states outright, such as a defence line sketched through
  // the places the sources name.
  for (const { id, lines: courses, source } of CHAPTER.borders.drawn ?? []) {
    borders.push({ id, source, lines: courses.flatMap(clipLineToBounds) });
  }
  const output = {
    source: 'OpenHistoricalMap (CC0), boundary relations as listed for each border',
    borders,
  };
  await writeFile(join(OUTPUT_DIR, 'borders.json'), JSON.stringify(output) + '\n');
  console.log(
    `borders: ${borders.map((b) => `${b.id}: ${b.lines.length} lines, ${b.lines.flat().length} points`).join('; ')}`,
  );
}

// ---------- Railways ----------

const OSM_OVERPASS_URLS = [
  'https://overpass-api.de/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
];
const RAILWAYS = CHAPTER.railways.lines;
/** Track between two stations is looked for within their bounding box widened by this much. */
const RAIL_CORRIDOR_DEGREES = 0.3;
/** A route this much longer than the straight line has probably strayed onto another line. */
const RAIL_MAX_DETOUR = 1.5;
const RAILWAY_TOLERANCE_KM = 0.3 / MAP_SCALE;
/**
 * Way ends this close are taken to be joined: in today's network a few pieces meet without a shared
 * node (2 m apart at Zhabinka); pieces of a lifted line's bed often lie farther apart.
 */
const TRACK_GAP_KM = 0.02;
const FORMER_TRACK_GAP_KM = 0.3;

/** Runs an Overpass query on the OpenStreetMap servers in turn, waiting between attempts. */
async function queryOsm(query, cacheName) {
  const cachePath = join(CACHE_DIR, cacheName);
  if (existsSync(cachePath)) return JSON.parse(await readFile(cachePath, 'utf8'));
  // The public servers are often busy; wait longer after each failure.
  for (let attempt = 0; attempt < 10; attempt++) {
    if (attempt > 0) {
      await new Promise((resolve) => setTimeout(resolve, Math.min(attempt * 30_000, 120_000)));
    }
    const url = OSM_OVERPASS_URLS[attempt % OSM_OVERPASS_URLS.length];
    const text = (await postWithFetch(url, query)) ?? postWithCurl(url, query);
    // A query that runs out of time or memory still answers 200, with partial data and a remark.
    if (!text || JSON.parse(text).remark) continue;
    await mkdir(dirname(cachePath), { recursive: true });
    await writeFile(cachePath, text);
    return JSON.parse(text);
  }
  throw new Error(`Overpass kept failing for ${cacheName}`);
}

/** Set once Node cannot connect at all, so that later queries go straight to curl. */
let fetchUnreachable = false;

async function postWithFetch(url, query) {
  if (fetchUnreachable) return undefined;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'User-Agent': 'map-research/1.0' },
    body: new URLSearchParams({ data: query }),
    signal: AbortSignal.timeout(300_000),
  }).catch((error) => {
    if (error?.cause?.code === 'ETIMEDOUT' || error?.cause?.code === 'ECONNREFUSED') {
      fetchUnreachable = true;
    }
    return undefined;
  });
  return response?.ok ? response.text() : undefined;
}

/**
 * On some machines a firewall lets curl reach the Overpass servers but not Node; curl then
 * fetches the same response.
 */
function postWithCurl(url, query) {
  const result = spawnSync(
    'curl',
    [
      '-sf',
      '-A',
      'map-research/1.0',
      '--max-time',
      '300',
      '--data-urlencode',
      `data=${query}`,
      url,
    ],
    { encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 },
  );
  return result.status === 0 ? result.stdout : undefined;
}

const kmBetween = ([lonA, latA], [lonB, latB]) => {
  const kmPerDegLon = 111.32 * Math.cos(degToRad((latA + latB) / 2));
  return Math.hypot((lonA - lonB) * kmPerDegLon, (latA - latB) * 110.57);
};

/** Shortest path along the track network from `from` to `to`, as node ids; undefined if none. */
function shortestPath(neighbours, from, to) {
  const distance = new Map([[from, 0]]);
  const previous = new Map();
  const done = new Set();
  // A plain array is fast enough for corridors of a few thousand nodes.
  const queue = [[0, from]];
  while (queue.length > 0) {
    let best = 0;
    for (let i = 1; i < queue.length; i++) if (queue[i][0] < queue[best][0]) best = i;
    const [d, node] = queue.splice(best, 1)[0];
    if (done.has(node)) continue;
    done.add(node);
    if (node === to) break;
    for (const [next, length] of neighbours.get(node) ?? []) {
      if (d + length < (distance.get(next) ?? Infinity)) {
        distance.set(next, d + length);
        previous.set(next, node);
        queue.push([d + length, next]);
      }
    }
  }
  if (!done.has(to)) return undefined;
  const path = [to];
  while (path[0] !== from) path.unshift(previous.get(path[0]));
  return path;
}

/**
 * Today's track from one station to the next; with `formerTrack`, also disused and lifted track
 * as OpenStreetMap maps it.
 */
async function routeBetween(from, to, formerTrack, trackFilter = '') {
  const west = Math.min(from.lon, to.lon) - RAIL_CORRIDOR_DEGREES;
  const east = Math.max(from.lon, to.lon) + RAIL_CORRIDOR_DEGREES;
  const south = Math.min(from.lat, to.lat) - RAIL_CORRIDOR_DEGREES;
  const north = Math.max(from.lat, to.lat) + RAIL_CORRIDOR_DEGREES;
  const bbox = `${south},${west},${north},${east}`;
  // Sidings are left out of today's network; a former line's bed is taken whatever its tags (the
  // disused crossing into Belarus east of Białystok is mapped as a spur).
  const former = formerTrack ? `way["railway"~"^(disused|abandoned)$"](${bbox});` : '';
  const query = `[out:json][timeout:180];(way["railway"="rail"][!"service"]${trackFilter}(${bbox});${former});out geom;`;
  const suffix = (formerTrack ? '-former' : '') + (trackFilter ? '-filtered' : '');
  const { elements } = await queryOsm(query, `osm/rail-${from.id}-${to.id}${suffix}.json`);

  const position = new Map();
  const neighbours = new Map();
  const link = (a, b, length) => neighbours.set(a, [...(neighbours.get(a) ?? []), [b, length]]);
  for (const way of elements) {
    way.nodes.forEach((node, i) => position.set(node, [way.geometry[i].lon, way.geometry[i].lat]));
    for (let i = 1; i < way.nodes.length; i++) {
      const length = kmBetween(position.get(way.nodes[i - 1]), position.get(way.nodes[i]));
      link(way.nodes[i - 1], way.nodes[i], length);
      link(way.nodes[i], way.nodes[i - 1], length);
    }
  }
  const gap = formerTrack ? FORMER_TRACK_GAP_KM : TRACK_GAP_KM;
  const ends = [...new Set(elements.flatMap((way) => [way.nodes[0], way.nodes.at(-1)]))];
  for (const a of ends) {
    for (const b of ends) {
      const length = kmBetween(position.get(a), position.get(b));
      if (a < b && length <= gap) {
        link(a, b, length);
        link(b, a, length);
      }
    }
  }
  // A station node usually sits beside the track rather than on it.
  const nearest = ({ lon, lat }) =>
    [...position.keys()].reduce((best, node) =>
      kmBetween(position.get(node), [lon, lat]) < kmBetween(position.get(best), [lon, lat])
        ? node
        : best,
    );
  const path = shortestPath(neighbours, nearest(from), nearest(to));
  const label = `${from.name} → ${to.name}`;
  if (!path) throw new Error(`No track found ${label}`);
  const points = path.map((node) => position.get(node));
  const length = points.slice(1).reduce((sum, point, i) => sum + kmBetween(points[i], point), 0);
  const straight = kmBetween([from.lon, from.lat], [to.lon, to.lat]);
  if (length > straight * RAIL_MAX_DETOUR) {
    throw new Error(`Track ${label} is ${Math.round(length)} km for ${Math.round(straight)} km`);
  }
  return { points, label: `${label} ${Math.round(length)} km` };
}

/**
 * The route between two stations, looked for first on the tracks the chapter's filter keeps (for
 * instance main lines that are not high-speed lines, which did not exist at the time), and on
 * every track only where that finds nothing: not every stretch of old line carries the tags.
 */
async function routeOnMainLines(from, to, formerTrack) {
  const { trackFilter } = CHAPTER.railways;
  if (!trackFilter) return routeBetween(from, to, formerTrack);
  try {
    return await routeBetween(from, to, formerTrack, trackFilter);
  } catch (error) {
    console.warn(`${error.message}; trying every track`);
    const leg = await routeBetween(from, to, formerTrack);
    return { ...leg, label: `${leg.label} (all tracks)` };
  }
}

async function bakeRailways() {
  if (RAILWAYS.length === 0) {
    await writeFile(join(OUTPUT_DIR, 'railways.json'), JSON.stringify({ railways: [] }) + '\n');
    console.log('railways: none listed for this chapter');
    return;
  }
  const stationIds = [...new Set(RAILWAYS.flatMap((railway) => railway.stations))];
  const stationsResponse = await queryOsm(
    `[out:json][timeout:60];node(id:${stationIds.join(',')});out;`,
    // The chapter is part of the name: two chapters with the same number of stations (Wuhan and
    // Normandy both list 31) would otherwise read each other's cached answer.
    `osm/stations-${CHAPTER_ID}-${stationIds.length}.json`,
  );
  const stations = new Map(
    stationsResponse.elements.map((node) => [
      node.id,
      { id: node.id, lon: node.lon, lat: node.lat, name: node.tags?.name ?? String(node.id) },
    ]),
  );
  const railways = [];
  const legs = [];
  for (const { id, stations: stops, formerTrackAfter = [] } of RAILWAYS) {
    let line = [];
    for (let i = 1; i < stops.length; i++) {
      const [from, to] = [stations.get(stops[i - 1]), stations.get(stops[i])];
      if (!from || !to)
        throw new Error(`Railway ${id}: station ${stops[i - 1]} or ${stops[i]} not found`);
      const leg = await routeOnMainLines(from, to, formerTrackAfter.includes(from.id));
      legs.push(leg.label);
      line = [...line, ...(line.length > 0 ? leg.points.slice(1) : leg.points)];
    }
    const lines = clipLineToBounds(line).map((part) => simplifyLine(part, RAILWAY_TOLERANCE_KM));
    railways.push({ id, stations: stops.map((stop) => stations.get(stop).name), lines });
  }
  const output = {
    source: `OpenStreetMap contributors (ODbL), today’s track; which lines existed then is in ${CHAPTER.railways.researchDocument}`,
    dataTimestamp: stationsResponse.osm3s?.timestamp_osm_base,
    railways,
  };
  await writeFile(join(OUTPUT_DIR, 'railways.json'), JSON.stringify(output) + '\n');
  console.log(`railways: ${railways.length} lines; legs: ${legs.join('; ')}`);
}

await mkdir(OUTPUT_DIR, { recursive: true });
if (!ONLY || ONLY === 'terrain') await bakeTerrain();
if (!ONLY || ONLY === 'rivers') await bakeRivers();
if (!ONLY || ONLY === 'borders') await bakeBorders();
if (!ONLY || ONLY === 'railways') await bakeRailways();
