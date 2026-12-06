import { MilitaryUnit, UnitPosition } from './scenario';
import { StoryStop } from './story';
import {
  CLOSE_GUESS_KM,
  gradeGuess,
  guessAnswer,
  guessCloseness,
  isFirmAnswer,
  NEAR_GUESS_KM,
  revealCamera,
} from './story-guess';

const position = (day: number, lon: number, lat: number): UnitPosition => ({
  day,
  location: { lon, lat },
  description: { 'zh-TW': '說明' },
  certainty: 'confirmed',
  estimated: false,
  breaksMovement: false,
  sourceIds: ['source'],
});

const corps: MilitaryUnit = {
  id: 'corps',
  name: { 'zh-TW': '某軍' },
  faction: 'german',
  type: 'motorized-corps',
  placement: { 'zh-TW': '最前面的師' },
  interpolatesGaps: true,
  positions: [position(2, 4.9, 50.3), position(10, 1.8, 50.1)],
};

const stop = (day: number, unitId?: string): StoryStop => ({
  id: `stop-${day}`,
  day,
  title: { 'zh-TW': '站' },
  narration: [{ 'zh-TW': '旁白' }],
  eventIds: [],
  sourceIds: ['source'],
  ...(unitId
    ? { guess: { unitId, question: { 'zh-TW': '到了哪裡？' }, answerPlace: { 'zh-TW': '某地' } } }
    : {}),
});

describe('guessAnswer', () => {
  it("is the unit's stated position on the evening the stop shows", () => {
    expect(guessAnswer([corps], stop(10, 'corps'))).toEqual({
      unit: corps,
      position: corps.positions[1],
    });
  });

  it('is undefined for a stop that asks nothing', () => {
    expect(guessAnswer([corps], stop(10))).toBeUndefined();
  });

  it('is undefined when the data states no position for that evening, rather than an interpolated one', () => {
    expect(guessAnswer([corps], stop(6, 'corps'))).toBeUndefined();
    expect(guessAnswer([corps], stop(10, 'another-corps'))).toBeUndefined();
  });
});

describe('isFirmAnswer', () => {
  it('accepts only a position read first-hand and pinned to a place', () => {
    const firm = position(1, 0, 0);
    expect(isFirmAnswer(firm)).toBe(true);
    expect(isFirmAnswer({ ...firm, estimated: true })).toBe(false);
    expect(isFirmAnswer({ ...firm, certainty: 'reported' })).toBe(false);
  });
});

describe('guessCloseness', () => {
  it('calls a guess close, near or far by how far it is from the answer', () => {
    expect(guessCloseness(0)).toBe('close');
    expect(guessCloseness(CLOSE_GUESS_KM)).toBe('close');
    expect(guessCloseness(CLOSE_GUESS_KM + 1)).toBe('near');
    expect(guessCloseness(NEAR_GUESS_KM)).toBe('near');
    expect(guessCloseness(NEAR_GUESS_KM + 1)).toBe('far');
  });

  it('is stricter on a map drawn larger', () => {
    expect(guessCloseness(CLOSE_GUESS_KM / 5, 5)).toBe('close');
    expect(guessCloseness(CLOSE_GUESS_KM / 5 + 1, 5)).toBe('near');
    expect(guessCloseness(NEAR_GUESS_KM / 5 + 1, 5)).toBe('far');
  });
});

describe('gradeGuess', () => {
  it('measures the guess against the answer over the ground', () => {
    // One degree of latitude is about 111 km.
    const result = gradeGuess('stop', { lon: 2, lat: 50 }, { lon: 2, lat: 51 });
    expect(result.distanceKm).toBeCloseTo(111.2, 0);
    expect(result).toMatchObject({ stopId: 'stop', closeness: 'far' });
  });

  it('is right on target when the guess is the answer', () => {
    const place = { lon: 1.835, lat: 50.105 };
    expect(gradeGuess('stop', place, place)).toMatchObject({ distanceKm: 0, closeness: 'close' });
  });
});

describe('revealCamera', () => {
  it('looks halfway between the guess and the answer, from far enough to hold both', () => {
    const result = gradeGuess('stop', { lon: 2, lat: 50 }, { lon: 4, lat: 51 });
    const camera = revealCamera(result, 200);
    expect(camera.target).toEqual({ lon: 3, lat: 50.5 });
    expect(camera.distanceKm).toBeGreaterThan(result.distanceKm * 2);
  });

  it('comes no closer than the stop itself would', () => {
    const place = { lon: 2, lat: 50 };
    expect(revealCamera(gradeGuess('stop', place, place), 260).distanceKm).toBe(260);
  });
});
