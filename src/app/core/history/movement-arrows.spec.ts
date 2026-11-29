import { MilitaryUnit, UnitPosition } from './scenario';
import { distanceKm, movementArrows } from './movement-arrows';

const at = (
  day: number,
  lon: number,
  options: { estimated?: boolean; breaksMovement?: boolean } = {},
): UnitPosition => ({
  day,
  location: { lon, lat: 50 },
  description: { 'zh-TW': '測試位置' },
  certainty: 'confirmed',
  estimated: options.estimated ?? false,
  breaksMovement: options.breaksMovement ?? false,
  sourceIds: ['source'],
});

const unit = (id: string, positions: UnitPosition[]): MilitaryUnit => ({
  id,
  name: { 'zh-TW': id },
  faction: 'german',
  type: 'motorized-corps',
  ordinal: 1,
  placement: { 'zh-TW': '測試' },
  interpolatesGaps: true,
  positions,
});

describe('distanceKm', () => {
  it('measures a degree of latitude as about 111 km and a degree of longitude as less', () => {
    expect(distanceKm({ lon: 4, lat: 50 }, { lon: 4, lat: 51 })).toBeCloseTo(111.2, 0);
    expect(distanceKm({ lon: 4, lat: 50 }, { lon: 5, lat: 50 })).toBeCloseTo(71.5, 0);
  });
});

describe('movementArrows', () => {
  it('draws an arrow from the last stated position by the earlier day to that of the later day', () => {
    const corps = unit('corps', [at(0, 6), at(2, 5.5), at(4, 5), at(6, 4)]);
    expect(movementArrows([corps], 3, 6, 10)).toEqual([
      {
        points: [
          { lon: 5.5, lat: 50 },
          { lon: 4, lat: 50 },
        ],
        style: 'solid',
      },
    ]);
  });

  it('draws nothing for a unit that no source places on the later day', () => {
    expect(movementArrows([unit('corps', [at(0, 6), at(5, 5)])], 0, 4, 10)).toEqual([]);
  });

  it('draws nothing for a unit not yet placed by the earlier day', () => {
    expect(movementArrows([unit('corps', [at(3, 6), at(5, 5)])], 2, 5, 10)).toEqual([]);
  });

  it('draws nothing for a move shorter than the minimum', () => {
    expect(movementArrows([unit('corps', [at(0, 6), at(4, 5.95)])], 0, 4, 10)).toEqual([]);
  });

  it('draws nothing across a re-placed marker', () => {
    const corps = unit('corps', [at(0, 6), at(2, 4, { breaksMovement: true }), at(4, 3)]);
    expect(movementArrows([corps], 0, 4, 10)).toEqual([]);
    expect(movementArrows([corps], 2, 4, 10)).toHaveLength(1);
  });

  it('dashes an arrow when either end is an estimate', () => {
    const corps = unit('corps', [at(0, 6, { estimated: true }), at(4, 5)]);
    expect(movementArrows([corps], 0, 4, 10)[0].style).toBe('dashed');
  });
});
