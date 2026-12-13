import { ElevationGrid } from '../../core/geo/elevation-grid';
import { terrainColor } from './terrain-palette';
import { createTerrainTexture, waterShares } from './terrain-texture';

const WIDTH = 16;
const HEIGHT = 8;
/** The first column of water: flat land west of it, a lake east of it. */
const SHORE = 8;

function grid(metersAt: (column: number, row: number) => number): ElevationGrid {
  const samples = new Int16Array(WIDTH * HEIGHT);
  for (let row = 0; row < HEIGHT; row++) {
    for (let column = 0; column < WIDTH; column++) {
      samples[row * WIDTH + column] = metersAt(column, row);
    }
  }
  return {
    bounds: { west: 0, east: 1, south: 0, north: 1 },
    width: WIDTH,
    height: HEIGHT,
    metersPerUnit: 1,
    samples,
  };
}

const lakeshore = grid((column) => (column < SHORE ? 4 : -1));
const row = 4;

describe('waterShares', () => {
  it('is nothing on a map without water', () => {
    expect(Array.from(waterShares(grid(() => 120))).every((share) => share === 0)).toBe(true);
  });

  it('is all land inland and all water out on it, with a ramp across the shore', () => {
    const shares = waterShares(lakeshore);
    const across = Array.from(shares.slice(row * WIDTH, (row + 1) * WIDTH));
    expect(across[SHORE - 2]).toBe(0);
    expect(across[SHORE + 1]).toBe(1);
    // Along a straight shore the ramp is the last sample of land and the first of water; the
    // shore lies between the two.
    expect(across[SHORE - 1]).toBeGreaterThan(0);
    expect(across[SHORE]).toBeLessThan(1);
    expect(across[SHORE - 1]).toBeLessThan(across[SHORE]);
    expect(across[SHORE - 1] + across[SHORE]).toBeCloseTo(1, 5);
  });
});

describe('createTerrainTexture', () => {
  const texture = createTerrainTexture(lakeshore, {
    cellSizeMeters: { eastWest: 150, northSouth: 150 },
    reliefStrength: 20,
  });
  const pixels = texture.image.data as Uint8Array;
  const colorAt = (column: number) =>
    Array.from(pixels.slice((row * WIDTH + column) * 4, (row * WIDTH + column) * 4 + 3));
  const flatLand = terrainColor(4).map(Math.floor);

  it('shades flat ground beside a lake as flat, not as a step down to the water', () => {
    // Four samples inland the water is out of reach of both the shading and the shore's ramp.
    expect(colorAt(SHORE - 4)).toEqual(flatLand);
    // The last sample of land is mixed towards the water but never darker than both.
    const sea = terrainColor(0);
    colorAt(SHORE - 1).forEach((value, channel) => {
      expect(value).toBeGreaterThanOrEqual(Math.floor(Math.min(flatLand[channel], sea[channel])));
      expect(value).toBeLessThanOrEqual(Math.ceil(Math.max(flatLand[channel], sea[channel])));
    });
  });

  it('draws the shore as a mix of the two colours rather than a hard edge', () => {
    const green = (column: number) => colorAt(column)[1];
    const blue = (column: number) => colorAt(column)[2];
    // From land to water the blue rises step by step over several samples.
    const blues = [SHORE - 2, SHORE - 1, SHORE, SHORE + 1].map(blue);
    expect(blues).toEqual([...blues].sort((a, b) => a - b));
    expect(new Set(blues).size).toBe(blues.length);
    expect(green(SHORE - 4)).toBeGreaterThan(blue(SHORE - 4));
    expect(blue(SHORE + 3)).toBeGreaterThan(green(SHORE + 3));
  });
});
