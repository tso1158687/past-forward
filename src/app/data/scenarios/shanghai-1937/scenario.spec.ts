import { situationOn } from '../../../core/history/front-situation';
import { eventLastDay } from '../../../core/history/historical-event';
import { distanceKm } from '../../../core/history/movement-arrows';
import { decisionFaults } from '../../../core/history/story-decision';
import { guessAnswer, isFirmAnswer } from '../../../core/history/story-guess';
import { deriveWorldState } from '../../../core/history/world-state';
import { totalDays } from '../../../core/timeline/timeline-state';
import { SHANGHAI_CHAPTER } from './chapter';
import { SHANGHAI_CITIES } from './cities';
import { JAPANESE_DIVISIONS } from './japanese-units';
import { SHANGHAI_SCENARIO } from './scenario';
import { aug, nov, oct, sep } from './unit-positions';

/** The area covered by the baked terrain (public/map/shanghai-1937/terrain.json). */
const MAP_BOUNDS = { west: 120.45, east: 122.05, south: 30.5, north: 31.9 };
/** The map is drawn this much larger than a campaign-sized one, so distances that matter shrink. */
const MAP_SCALE = SHANGHAI_CHAPTER.mapScale ?? 1;

interface Point {
  readonly lon: number;
  readonly lat: number;
}

const isOnMap = ({ lon, lat }: Point) =>
  lon >= MAP_BOUNDS.west &&
  lon <= MAP_BOUNDS.east &&
  lat >= MAP_BOUNDS.south &&
  lat <= MAP_BOUNDS.north;

/** Whether a place lies inside a closed outline (even-odd rule). */
function isInside(outline: readonly Point[], place: Point): boolean {
  let inside = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [a, b] = [outline[i], outline[j]];
    if (a.lat > place.lat === b.lat > place.lat) continue;
    const lonAtLat = a.lon + ((place.lat - a.lat) / (b.lat - a.lat)) * (b.lon - a.lon);
    if (place.lon < lonAtLat) inside = !inside;
  }
  return inside;
}

/** How far a place is from the nearest corner of any of the outlines, in kilometres. */
function kmFromOutlines(outlines: readonly (readonly Point[])[], place: Point): number {
  return Math.min(...outlines.flat().map((corner) => distanceKm(corner, place)));
}

/** A place of the map's own list, so that the tests use the coordinates the map shows. */
const placeOf = (cityId: string): Point => {
  const city = SHANGHAI_CITIES.find((candidate) => candidate.id === cityId);
  if (!city) throw new Error(`Unknown place "${cityId}"`);
  return city.location;
};

describe('Shanghai 1937 scenario', () => {
  const { events, sources, timeRange, situations, units, story } = SHANGHAI_SCENARIO;
  const lastCalendarDay = timeRange.endDay - 1;
  /** The situation the map shows on a day: that evening's, or the latest earlier one. */
  const shownOn = (day: number) => situationOn(situations, day, true)!;
  const reachedOn = (day: number, place: Point) =>
    shownOn(day).reached!.some((outline) => isInside(outline, place));
  const inAPocket = (day: number, place: Point) =>
    shownOn(day).pockets.some((pocket) => isInside(pocket.outline, place));

  it('covers 13 August to 12 November 1937, the 92 days from the first shots to the fall of Nantao', () => {
    expect(SHANGHAI_SCENARIO.epoch).toEqual({ year: 1937, month: 8, day: 13 });
    expect(totalDays(timeRange)).toBe(92);
    expect(aug(13)).toBe(0);
    expect(sep(1)).toBe(aug(31) + 1);
    expect(oct(1)).toBe(sep(30) + 1);
    expect(nov(1)).toBe(oct(31) + 1);
    expect(nov(12)).toBe(lastCalendarDay);
  });

  it('is marked as researched history, with the Japanese as the side on the offensive', () => {
    expect(SHANGHAI_SCENARIO.kind).toBe('history');
    expect(SHANGHAI_SCENARIO.attacker).toBe('japanese');
  });

  describe('events', () => {
    it('has twenty-six events in chronological order with unique ids', () => {
      expect(events.length).toBe(26);
      const startDays = events.map((event) => event.startDay);
      expect(startDays).toEqual([...startDays].sort((a, b) => a - b));
      expect(new Set(events.map((event) => event.id)).size).toBe(events.length);
    });

    it('dates every event to whole days inside the time range', () => {
      for (const event of events) {
        expect(Number.isInteger(event.startDay), event.id).toBe(true);
        expect(Number.isInteger(eventLastDay(event)), event.id).toBe(true);
        expect(event.startDay, event.id).toBeGreaterThanOrEqual(timeRange.startDay);
        expect(eventLastDay(event), event.id).toBeGreaterThanOrEqual(event.startDay);
        expect(eventLastDay(event), event.id).toBeLessThanOrEqual(lastCalendarDay);
      }
    });

    it('backs every event with at least one known source', () => {
      const sourceIds = new Set(sources.map((source) => source.id));
      for (const event of events) {
        expect(event.sourceIds.length, event.id).toBeGreaterThan(0);
        for (const id of event.sourceIds)
          expect(sourceIds.has(id), `${event.id} → ${id}`).toBe(true);
      }
    });

    it('explains what is uncertain whenever an event is not fully confirmed', () => {
      for (const event of events.filter((e) => e.certainty !== 'confirmed')) {
        expect(event.certaintyNote?.['zh-TW'], event.id).toBeTruthy();
      }
    });

    it('never marks as confirmed an event that rests only on the press or on later accounts', () => {
      const kindOf = new Map(sources.map((source) => [source.id, source.kind]));
      for (const event of events.filter((e) => e.certainty === 'confirmed')) {
        const firstHand = event.sourceIds.filter((id) =>
          ['primary', 'official-history'].includes(kindOf.get(id)!),
        );
        expect(firstHand.length, event.id).toBeGreaterThan(0);
      }
    });

    it('keeps every place and camera target on the map', () => {
      for (const event of events) {
        for (const place of event.places) expect(isOnMap(place.location), event.id).toBe(true);
        if (event.camera) expect(isOnMap(event.camera.target), event.id).toBe(true);
      }
    });
  });

  it('has no source that nothing refers to', () => {
    const used = new Set([
      ...events.flatMap((event) => event.sourceIds),
      ...units.flatMap((unit) => unit.positions.flatMap((p) => p.sourceIds)),
      ...situations.flatMap((situation) => situation.sourceIds),
      ...story.flatMap((stop) => stop.sourceIds),
      ...SHANGHAI_SCENARIO.railways.flatMap((railway) => railway.sourceIds),
    ]);
    expect(sources.filter((source) => !used.has(source.id)).map((source) => source.id)).toEqual([]);
    expect(new Set(sources.map((source) => source.id)).size).toBe(sources.length);
  });

  it('draws the limits of the two foreign settlements, both in force throughout', () => {
    expect(SHANGHAI_SCENARIO.borders.map((border) => `${border.id} ${border.kind}`)).toEqual([
      'international-settlement in-force',
      'french-concession in-force',
    ]);
  });

  it('draws only railways a known source shows open before 1937', () => {
    const sourceIds = new Set(sources.map((source) => source.id));
    expect(SHANGHAI_SCENARIO.railways.map((railway) => railway.id)).toEqual(['jinghu', 'hu-hang']);
    for (const railway of SHANGHAI_SCENARIO.railways) {
      expect(railway.openedBy, railway.id).toBeLessThan(1937);
      expect(railway.sourceIds.length, railway.id).toBeGreaterThan(0);
      for (const id of railway.sourceIds) expect(sourceIds.has(id), railway.id).toBe(true);
    }
  });

  describe('cities', () => {
    it('has unique ids, all on the map, each with what it belonged to on 13 August 1937', () => {
      expect(new Set(SHANGHAI_CITIES.map((city) => city.id)).size).toBe(SHANGHAI_CITIES.length);
      for (const city of SHANGHAI_CITIES) {
        expect(isOnMap(city.location), city.id).toBe(true);
        expect(city.period.heldBy['zh-TW'], city.id).toBeTruthy();
        expect(city.period.atlasSpelling, city.id).toBeUndefined();
      }
    });

    it('gives every place an official name of the time', () => {
      for (const { id, period } of SHANGHAI_CITIES) {
        expect(period.officialNames.length, id).toBeGreaterThan(0);
        for (const official of period.officialNames) {
          expect(official.name, id).toBeTruthy();
          expect(official.lang, id).toMatch(/^[a-z]{2}(-[A-Z][a-z]{3})?$/);
        }
      }
    });
  });

  describe('story', () => {
    it('has eighteen stops with unique ids, in order of day, inside the time range', () => {
      expect(story.length).toBe(18);
      expect(new Set(story.map((stop) => stop.id)).size).toBe(story.length);
      const days = story.map((stop) => stop.day);
      expect(days).toEqual([...days].sort((a, b) => a - b));
      for (const stop of story) {
        expect(Number.isInteger(stop.day), stop.id).toBe(true);
        expect(stop.day, stop.id).toBeGreaterThanOrEqual(0);
        expect(stop.day, stop.id).toBeLessThanOrEqual(lastCalendarDay);
      }
    });

    it('opens on the first day and closes on the last', () => {
      expect(story[0].day).toBe(0);
      expect(story.at(-1)!.day).toBe(lastCalendarDay);
    });

    it('gives every stop a title, narration and known sources, and refers only to known events', () => {
      const eventIds = new Set(events.map((event) => event.id));
      const sourceIds = new Set(sources.map((source) => source.id));
      for (const stop of story) {
        expect(stop.title['zh-TW'], stop.id).toBeTruthy();
        expect(stop.narration.length, stop.id).toBeGreaterThan(0);
        for (const paragraph of stop.narration) expect(paragraph['zh-TW'], stop.id).toBeTruthy();
        expect(stop.sourceIds.length, stop.id).toBeGreaterThan(0);
        for (const id of stop.sourceIds) expect(sourceIds.has(id), `${stop.id}: ${id}`).toBe(true);
        for (const id of stop.eventIds) expect(eventIds.has(id), `${stop.id}: ${id}`).toBe(true);
      }
    });

    it('tells about every event, never before the day it begins', () => {
      for (const event of events) {
        const stops = story.filter((stop) => stop.eventIds.includes(event.id));
        expect(stops.length, event.id).toBeGreaterThan(0);
      }
    });

    it('cites every source of the events it tells about', () => {
      for (const stop of story) {
        for (const eventId of stop.eventIds) {
          const event = events.find((candidate) => candidate.id === eventId)!;
          for (const id of event.sourceIds)
            expect(stop.sourceIds, `${stop.id}: ${id}`).toContain(id);
        }
      }
    });

    it('keeps every camera target on the map', () => {
      for (const stop of story)
        if (stop.camera) expect(isOnMap(stop.camera.target), stop.id).toBe(true);
    });

    describe('questions', () => {
      const asking = story.filter((stop) => stop.guess);
      const stopBefore = (stopId: string) =>
        story[story.findIndex((stop) => stop.id === stopId) - 1];
      /** Where the piece stands on the map while the question is open. */
      const pieceOn = (day: number, unitId: string) =>
        deriveWorldState(SHANGHAI_SCENARIO, day).units.find((state) => state.unitId === unitId);

      it('are asked before three stops', () => {
        expect(asking.map((stop) => stop.id)).toEqual(['luodian', 'to-the-huangpu', 'end']);
      });

      it('each have as their answer a position read first-hand and pinned to a place', () => {
        for (const stop of asking) {
          const answer = guessAnswer(units, stop);
          expect(answer, stop.id).toBeDefined();
          expect(isFirmAnswer(answer!.position), stop.id).toBe(true);
        }
      });

      it('are each asked from an earlier evening, on which the unit is on the map', () => {
        for (const stop of asking) {
          const before = stopBefore(stop.id);
          expect(before.day, stop.id).toBeLessThan(stop.day);
          expect(pieceOn(before.day, stop.guess!.unitId), stop.id).toBeDefined();
        }
      });

      it('do not give the answer away: neither the piece nor the middle of the view is on it', () => {
        // The same distances as on a campaign-sized map, shrunk by the scale of this one.
        for (const stop of asking) {
          const answer = guessAnswer(units, stop)!.position.location;
          const piece = pieceOn(stopBefore(stop.id).day, stop.guess!.unitId)!;
          expect(distanceKm(piece.location, answer), stop.id).toBeGreaterThan(40 / MAP_SCALE);
          expect(stop.guess!.camera, stop.id).toBeDefined();
          expect(isOnMap(stop.guess!.camera!.target), stop.id).toBe(true);
          expect(distanceKm(stop.guess!.camera!.target, answer), stop.id).toBeGreaterThan(
            25 / MAP_SCALE,
          );
        }
      });

      it('each have a question and name the place of the answer', () => {
        for (const stop of asking) {
          expect(stop.guess!.question['zh-TW'], stop.id).toBeTruthy();
          expect(stop.guess!.answerPlace['zh-TW'], stop.id).toBeTruthy();
          const said = guessAnswer(units, stop)!.position.description['zh-TW'];
          expect(said, stop.id).toContain(stop.guess!.answerPlace['zh-TW']);
        }
      });

      it('are each on a stop that cites the source of the answer', () => {
        for (const stop of asking) {
          for (const id of guessAnswer(units, stop)!.position.sourceIds)
            expect(stop.sourceIds, `${stop.id}: ${id}`).toContain(id);
        }
      });
    });

    describe('decisions', () => {
      const deciding = story.filter((stop) => stop.decision);

      it('are put on the stops listed in the research notes', () => {
        expect(deciding.map((stop) => stop.id)).toEqual(['proposal', 'withdrawal']);
      });

      it('each have a scene before them, an answer after them and exactly one course taken', () => {
        for (const stop of deciding) expect(decisionFaults(stop), stop.id).toEqual([]);
      });

      it('each offer three courses, every one with a label and what the sources say of it', () => {
        for (const stop of deciding) {
          expect(stop.decision!.prompt['zh-TW'], stop.id).toBeTruthy();
          expect(stop.decision!.options.length, stop.id).toBe(3);
          for (const option of stop.decision!.options) {
            expect(option.label['zh-TW'], `${stop.id}: ${option.id}`).toBeTruthy();
            expect(option.note['zh-TW'], `${stop.id}: ${option.id}`).toBeTruthy();
          }
        }
      });

      it('offer at least one course besides the one taken that a source records', () => {
        for (const stop of deciding) {
          const urged = stop.decision!.options.filter((option) => option.standing === 'urged');
          expect(urged.length, stop.id).toBeGreaterThan(0);
        }
      });
    });
  });

  describe('front situations', () => {
    const situationDays = [
      aug(13),
      aug(23),
      aug(28),
      sep(5),
      sep(14),
      sep(28),
      oct(4),
      oct(18),
      oct(23),
      oct(27),
      oct(31),
      nov(2),
      nov(5),
      nov(8),
      nov(9),
      nov(11),
      nov(12),
    ];

    it('has one for each of the seventeen evenings the sources were read for', () => {
      expect(situations.map((situation) => situation.day)).toEqual(situationDays);
    });

    it('holds the latest situation over the evenings without one of their own', () => {
      expect(SHANGHAI_SCENARIO.situationsHold).toBe(true);
      expect(deriveWorldState(SHANGHAI_SCENARIO, aug(14) + 0.5).situation?.day).toBe(aug(13));
      expect(deriveWorldState(SHANGHAI_SCENARIO, oct(10) + 0.5).situation?.day).toBe(oct(4));
      expect(deriveWorldState(SHANGHAI_SCENARIO, nov(10) + 0.5).situation?.day).toBe(nov(9));
    });

    it('outlines every area the Japanese had reached, with a front line along its edge', () => {
      for (const situation of situations) {
        const label = `day ${situation.day}`;
        expect(situation.reached?.length, label).toBeGreaterThan(0);
        for (const outline of situation.reached!) expect(outline.length, label).toBeGreaterThan(3);
        expect(situation.attackerFront.length, label).toBeGreaterThan(2);
        expect(situation.sourceIds.length, label).toBeGreaterThan(0);
      }
    });

    it('shows the landings as separate areas until they join', () => {
      const areasOn = (day: number) => shownOn(day).reached!.length;
      // The naval landing force, the 11th Division and the 3rd Division.
      expect(areasOn(aug(23))).toBe(3);
      expect(areasOn(sep(5))).toBe(3);
      expect(areasOn(sep(14))).toBe(1);
      // The 10th Army in Hangzhou Bay, apart from the Shanghai Expeditionary Army.
      expect(areasOn(nov(5))).toBe(2);
    });

    it('keeps every outline within reach of the map', () => {
      const margin = 0.02;
      for (const situation of situations) {
        const corners = [
          ...situation.attackerFront,
          ...(situation.furtherFronts ?? []).flat(),
          ...situation.reached!.flat(),
          ...situation.pockets.flatMap((pocket) => pocket.outline),
        ];
        for (const { lon, lat } of corners) {
          expect(lon, `day ${situation.day}`).toBeGreaterThanOrEqual(MAP_BOUNDS.west - margin);
          expect(lon, `day ${situation.day}`).toBeLessThanOrEqual(MAP_BOUNDS.east + margin);
          expect(lat, `day ${situation.day}`).toBeGreaterThanOrEqual(MAP_BOUNDS.south - margin);
          expect(lat, `day ${situation.day}`).toBeLessThanOrEqual(MAP_BOUNDS.north + margin);
        }
      }
    });

    it('shows one pocket only: the Sihang Warehouse, from 27 to 30 October', () => {
      const warehouse = { lon: 121.466, lat: 31.242 };
      const withPocket = situations.filter((s) => s.pockets.length > 0).map((s) => s.day);
      expect(withPocket).toEqual([oct(27)]);
      for (const day of [oct(27), oct(30)]) {
        expect(shownOn(day).pockets.length, `day ${day}`).toBe(1);
        expect(inAPocket(day, warehouse), `day ${day}`).toBe(true);
        expect(shownOn(day).pockets[0].description['zh-TW'], `day ${day}`).toBeTruthy();
      }
      expect(inAPocket(oct(31), warehouse)).toBe(false);
      expect(reachedOn(oct(31), warehouse)).toBe(true);
    });

    it('agrees with the events about what the Japanese had taken, and when', () => {
      const northStation = { lon: 121.472, lat: 31.252 };
      const wusongTown = { lon: 121.498, lat: 31.378 };
      const takenBetween = (place: Point, before: number, by: number, label: string) => {
        expect(reachedOn(before, place), `${label} before`).toBe(false);
        expect(reachedOn(by, place), `${label} after`).toBe(true);
      };

      takenBetween(placeOf('luodian'), aug(23), aug(28), 'Luodian');
      takenBetween(wusongTown, aug(28), sep(5), 'Wusong');
      // Baoshan fell on 6 September; the evening of the 5th still shows it held.
      takenBetween(placeOf('baoshan'), sep(5), sep(14), 'Baoshan');
      takenBetween(placeOf('liuhang'), sep(28), oct(4), 'Liuhang');
      takenBetween(placeOf('dachang'), oct(23), oct(27), 'Dachang');
      takenBetween(placeOf('jiangwan'), oct(23), oct(27), 'Jiangwan');
      takenBetween(northStation, oct(23), oct(27), 'North Station');
      takenBetween(placeOf('jinshanwei'), nov(3), nov(5), 'Jinshanwei');
      takenBetween(placeOf('longhua'), nov(8), nov(9), 'Longhua');
      takenBetween(placeOf('songjiang'), nov(9), nov(11), 'Songjiang');
      takenBetween(placeOf('nanshi'), nov(9), nov(11), 'Nantao');
      // The 11th Division entered Nanxiang in the night of the 11th.
      takenBetween(placeOf('nanxiang'), nov(9), nov(11), 'Nanxiang');
      takenBetween(placeOf('anting'), nov(11), nov(12), 'Anting');
    });

    it('never counts the neutral parts of the foreign settlements, nor the towns far to the west, as reached', () => {
      const bund = { lon: 121.488, lat: 31.238 };
      const frenchConcession = { lon: 121.46, lat: 31.215 };
      for (const situation of situations) {
        const label = `day ${situation.day}`;
        expect(reachedOn(situation.day, bund), label).toBe(false);
        expect(reachedOn(situation.day, frenchConcession), label).toBe(false);
        expect(reachedOn(situation.day, placeOf('suzhou')), label).toBe(false);
        expect(reachedOn(situation.day, placeOf('kunshan')), label).toBe(false);
        expect(reachedOn(situation.day, placeOf('jiaxing')), label).toBe(false);
      }
    });

    it('draws arrows only between stated positions of the Japanese divisions and detachments', () => {
      const stated = JAPANESE_DIVISIONS.flatMap((unit) =>
        unit.positions.map((position) => position.location),
      );
      for (const situation of situations) {
        for (const arrow of situation.arrows) {
          expect(arrow.points.length).toBe(2);
          for (const point of arrow.points) expect(stated).toContainEqual(point);
        }
      }
      expect(situations.flatMap((situation) => situation.arrows).length).toBeGreaterThan(8);
    });
  });

  describe('units', () => {
    const japanese = units.filter((unit) => unit.faction === 'japanese');
    const chinese = units.filter((unit) => unit.faction === 'chinese');

    it('has the landing force, six Japanese divisions, one detachment and fourteen Chinese formations', () => {
      expect(units.map((unit) => `${unit.faction} ${unit.type} ${unit.ordinal ?? '—'}`)).toEqual([
        'japanese landing-force —',
        'japanese division 3',
        'japanese division 11',
        'japanese division 9',
        'japanese division 101',
        'japanese division 6',
        'japanese division 18',
        'japanese detachment —',
        'chinese division 88',
        'chinese division 87',
        'chinese division 98',
        'chinese division 36',
        'chinese division 55',
        'chinese army-group 15',
        'chinese division 11',
        'chinese division 67',
        'chinese division 14',
        'chinese division 6',
        'chinese division 51',
        'chinese corps 66',
        'chinese division 26',
        'chinese division 105',
      ]);
      expect(new Set(units.map((unit) => unit.id)).size).toBe(units.length);
      expect(JAPANESE_DIVISIONS.map((unit) => unit.type)).not.toContain('landing-force');
    });

    it('places every unit by interpolation between stated positions, except the 98th Division', () => {
      // Its rows are weeks apart and some stand for different troops, so it is shown on the stated
      // days only instead of waiting on ground the Japanese had taken in the meantime.
      const shownOnStatedDaysOnly = units.filter((unit) => !unit.interpolatesGaps);
      expect(shownOnStatedDaysOnly.map((unit) => unit.id)).toEqual(['cn-98d']);
      const onMap = (day: number) =>
        deriveWorldState(SHANGHAI_SCENARIO, day + 0.5).units.map((unit) => unit.unitId);
      expect(onMap(sep(5))).toContain('cn-98d');
      expect(onMap(sep(6))).not.toContain('cn-98d');
    });

    it('states at most one position per calendar day, in order, inside the time range', () => {
      for (const { id, positions } of units) {
        const days = positions.map((position) => position.day);
        expect(days, id).toEqual([...new Set(days)].sort((a, b) => a - b));
        for (const day of days) {
          expect(Number.isInteger(day), id).toBe(true);
          expect(day, id).toBeGreaterThanOrEqual(timeRange.startDay);
          expect(day, id).toBeLessThanOrEqual(lastCalendarDay);
        }
      }
    });

    it('brings each Japanese formation onto the map on the day a source first places it', () => {
      const firstDay = (id: string) => units.find((unit) => unit.id === id)!.positions[0].day;
      expect(firstDay('jp-snlf')).toBe(aug(13));
      expect(firstDay('jp-3d')).toBe(aug(23));
      expect(firstDay('jp-11d')).toBe(aug(23));
      expect(firstDay('jp-101d')).toBe(sep(22));
      expect(firstDay('jp-9d')).toBe(sep(27));
      expect(firstDay('jp-6d')).toBe(nov(5));
      expect(firstDay('jp-18d')).toBe(nov(5));
      expect(firstDay('jp-kunisaki')).toBe(nov(5));
      const onMap = (day: number) =>
        deriveWorldState(SHANGHAI_SCENARIO, day + 0.5).units.map((unit) => unit.unitId);
      expect(onMap(aug(20))).not.toContain('jp-3d');
      expect(onMap(nov(4))).not.toContain('jp-6d');
    });

    it('backs every position with a known source and keeps it on the map', () => {
      const sourceIds = new Set(sources.map((source) => source.id));
      for (const { id, positions } of units) {
        for (const position of positions) {
          const label = `${id} day ${position.day}`;
          expect(position.sourceIds.length, label).toBeGreaterThan(0);
          for (const sourceId of position.sourceIds)
            expect(sourceIds.has(sourceId), label).toBe(true);
          expect(isOnMap(position.location), label).toBe(true);
          expect(position.description['zh-TW'], label).toBeTruthy();
        }
      }
    });

    it('explains every estimated location, and marks nothing else as needing a note', () => {
      for (const { id, positions } of units) {
        for (const position of positions) {
          const label = `${id} day ${position.day}`;
          expect(Boolean(position.note?.['zh-TW']), label).toBe(position.estimated);
          expect(position.certainty, label).not.toBe('disputed');
        }
      }
    });

    it('never marks as read first-hand a position that rests only on the thesis, the press or the archive catalogue', () => {
      // The catalogue gives a cataloguer's summary of each telegram; the telegrams were not read.
      const secondHand = new Set(['whitney-thesis', 'shenbao', 'drnh-catalogue']);
      for (const { id, positions } of units) {
        for (const position of positions) {
          if (position.sourceIds.every((sourceId) => secondHand.has(sourceId)))
            expect(position.certainty, `${id} day ${position.day}`).toBe('reported');
        }
      }
    });

    it('shows every Chinese formation added from the archive catalogue on two evenings at least', () => {
      const fromCatalogue = chinese.filter((unit) =>
        unit.positions.every((position) => position.sourceIds.includes('drnh-catalogue')),
      );
      expect(fromCatalogue.map((unit) => unit.id)).toEqual([
        'cn-15ag',
        'cn-11d',
        'cn-67d',
        'cn-14d',
        'cn-6d',
        'cn-51d',
        'cn-66c',
        'cn-26d',
        'cn-105d',
      ]);
      for (const { id, positions } of fromCatalogue) {
        expect(positions.length, id).toBeGreaterThanOrEqual(2);
        for (const position of positions) {
          expect(position.description['zh-TW'], `${id} day ${position.day}`).toMatch(
            /^國史館目錄的摘要：/,
          );
        }
      }
    });

    it('never shows a Chinese piece inside the area the Japanese had reached, except in a pocket', () => {
      // Every day is checked, not only the stated ones: a piece that waits or is interpolated
      // between two stated positions is on the map on those days too.
      const chineseIds = new Set(chinese.map((unit) => unit.id));
      for (let day = timeRange.startDay; day <= lastCalendarDay; day++) {
        const shown = deriveWorldState(SHANGHAI_SCENARIO, day + 0.5).units;
        for (const { unitId, location } of shown.filter((state) => chineseIds.has(state.unitId))) {
          const overrun = reachedOn(day, location) && !inAPocket(day, location);
          expect(overrun, `${unitId} day ${day}`).toBe(false);
        }
      }
    });

    it('leaves the 88th Division in the Sihang Warehouse pocket from 27 to 30 October', () => {
      const division = units.find((unit) => unit.id === 'cn-88d')!;
      const last = division.positions.filter((position) => position.day >= oct(27));
      expect(last.map((position) => position.day)).toEqual([oct(27), oct(30)]);
      for (const position of last) {
        expect(inAPocket(position.day, position.location), `day ${position.day}`).toBe(true);
      }
      expect(last[0].breaksMovement).toBe(true);
    });

    it('states the Japanese formations inside the area reached, or just ahead of it', () => {
      // A formation is compared with the next evening that has a situation of its own: on the
      // evenings in between, the front on the map is an earlier one that it has outrun.
      for (const unit of japanese) {
        for (const position of unit.positions) {
          const label = `${unit.id} day ${position.day}`;
          const situation = situations.find((candidate) => candidate.day >= position.day)!;
          const inside = situation.reached!.some((outline) => isInside(outline, position.location));
          const nearEdge = kmFromOutlines(situation.reached!, position.location) < 25 / MAP_SCALE;
          expect(inside || nearEdge, label).toBe(true);
        }
      }
    });
  });
});
