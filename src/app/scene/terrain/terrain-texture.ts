import {
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  RGBAFormat,
  SRGBColorSpace,
} from 'three';
import { ElevationGrid } from '../../core/geo/elevation-grid';
import { isSea, terrainColor } from './terrain-palette';

interface HillshadeOptions {
  /** Ground distance between neighbouring samples, in metres. */
  readonly cellSizeMeters: { readonly eastWest: number; readonly northSouth: number };
  /** Slope multiplier; higher values make gentle relief more visible. */
  readonly reliefStrength: number;
}

/** Light from the north-west, 45° above the horizon – the cartographic convention. */
const LIGHT = normalize([-1, 1, Math.SQRT2]);
const FLAT_GROUND_LIGHT = LIGHT[2];
const MIN_SHADE = 0.5;
const MAX_SHADE = 1.3;
/** Weights of the blur that turns the stepped edge of the water into a smooth one. */
const SHORE_BLUR = [1, 4, 6, 4, 1].map((weight) => weight / 16);
/** The blurred share of water at which a sample is all land, and at which it is all water. */
const SHORE_LAND = 0.2;
const SHORE_WATER = 0.8;
/** Just above and at sea level: the colours a shore fades between. */
const LOWEST_LAND_METERS = 0.001;
const SEA_LEVEL_METERS = 0;

/**
 * Paints the terrain colour map: hypsometric tint multiplied by hillshade. The shading is baked
 * into the texture so the relief reads the same from every camera angle.
 */
export function createTerrainTexture(grid: ElevationGrid, options: HillshadeOptions): DataTexture {
  const { width, height } = grid;
  const pixels = new Uint8Array(width * height * 4);
  const metersAt = (column: number, row: number) =>
    grid.samples[clampIndex(row, height) * width + clampIndex(column, width)] * grid.metersPerUnit;

  // Every stretch of water is stored at or below zero, a lake on a plain a few metres up
  // included. Shaded as it is stored, each shore would be a step down to the water, dark on one
  // side of a lake and bright on the other; so beside water the ground is shaded as level.
  const groundAt = (column: number, row: number, shoreMeters: number) => {
    const meters = metersAt(column, row);
    return isSea(meters) ? shoreMeters : meters;
  };
  const water = waterShares(grid);
  const shoreLand = terrainColor(LOWEST_LAND_METERS);
  const shoreSea = terrainColor(SEA_LEVEL_METERS);

  for (let row = 0; row < height; row++) {
    for (let column = 0; column < width; column++) {
      const meters = metersAt(column, row);
      const sea = isSea(meters);
      const shade = sea
        ? 1
        : hillshade(
            (groundAt(column + 1, row, meters) - groundAt(column - 1, row, meters)) /
              (2 * options.cellSizeMeters.eastWest),
            // Row 0 is north, so the previous row is the northern neighbour.
            (groundAt(column, row - 1, meters) - groundAt(column, row + 1, meters)) /
              (2 * options.cellSizeMeters.northSouth),
            options.reliefStrength,
          );
      // Each sample is either land or water, which alone would draw a shore in steps. Near a
      // shore the two colours are mixed by how much water lies around the sample.
      const share = water[row * width + column];
      const land = sea ? shoreLand : terrainColor(meters);
      const waters = sea ? terrainColor(meters) : shoreSea;
      const offset = (row * width + column) * 4;
      for (let channel = 0; channel < 3; channel++) {
        pixels[offset + channel] = Math.min(
          255,
          land[channel] * shade * (1 - share) + waters[channel] * share,
        );
      }
      pixels[offset + 3] = 255;
    }
  }

  const texture = new DataTexture(pixels, width, height, RGBAFormat);
  texture.colorSpace = SRGBColorSpace;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

/**
 * For every sample, how much of it is drawn as water: 0 inland, 1 out on the water, and a ramp
 * across a shore. The ramp follows the blurred outline of the water, so a shore that the samples
 * describe in steps comes out as a curve.
 */
export function waterShares(grid: ElevationGrid): Float32Array {
  const { width, height } = grid;
  const isWater = new Float32Array(width * height);
  let anyWater = false;
  for (let i = 0; i < isWater.length; i++) {
    if (isSea(grid.samples[i] * grid.metersPerUnit)) {
      isWater[i] = 1;
      anyWater = true;
    }
  }
  if (!anyWater) return isWater;

  const reach = (SHORE_BLUR.length - 1) / 2;
  const alongRows = new Float32Array(width * height);
  for (let row = 0; row < height; row++) {
    for (let column = 0; column < width; column++) {
      let sum = 0;
      for (let tap = -reach; tap <= reach; tap++) {
        sum += SHORE_BLUR[tap + reach] * isWater[row * width + clampIndex(column + tap, width)];
      }
      alongRows[row * width + column] = sum;
    }
  }
  const shares = new Float32Array(width * height);
  for (let row = 0; row < height; row++) {
    for (let column = 0; column < width; column++) {
      let sum = 0;
      for (let tap = -reach; tap <= reach; tap++) {
        sum += SHORE_BLUR[tap + reach] * alongRows[clampIndex(row + tap, height) * width + column];
      }
      const t = Math.min(1, Math.max(0, (sum - SHORE_LAND) / (SHORE_WATER - SHORE_LAND)));
      shares[row * width + column] = t * t * (3 - 2 * t);
    }
  }
  return shares;
}

/** Brightness factor for a slope (rise per metre towards east / north); 1 means flat ground. */
function hillshade(slopeEast: number, slopeNorth: number, reliefStrength: number): number {
  const normal = normalize([-slopeEast * reliefStrength, -slopeNorth * reliefStrength, 1]);
  const light = normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2];
  return Math.min(Math.max(light / FLAT_GROUND_LIGHT, MIN_SHADE), MAX_SHADE);
}

function normalize(vector: [number, number, number]): [number, number, number] {
  const length = Math.hypot(vector[0], vector[1], vector[2]);
  return [vector[0] / length, vector[1] / length, vector[2] / length];
}

function clampIndex(index: number, size: number): number {
  return Math.min(Math.max(index, 0), size - 1);
}
