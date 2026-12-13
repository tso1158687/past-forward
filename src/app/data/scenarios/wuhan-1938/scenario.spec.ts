import { situationOn } from '../../../core/history/front-situation';
import { eventLastDay } from '../../../core/history/historical-event';
import { distanceKm } from '../../../core/history/movement-arrows';
import { decisionFaults } from '../../../core/history/story-decision';
import { guessAnswer, isFirmAnswer } from '../../../core/history/story-guess';
import { deriveWorldState } from '../../../core/history/world-state';
import { totalDays } from '../../../core/timeline/timeline-state';
import { WUHAN_CHAPTER } from './chapter';
import { WUHAN_CITIES } from './cities';
import { JAPANESE_DIVISIONS } from './japanese-units';
import { WUHAN_SCENARIO } from './scenario';
import { aug, jul, jun, oct, sep } from './unit-positions';

/** The area covered by the baked terrain (public/map/wuhan-1938/terrain.json). */
const MAP_BOUNDS = { west: 112.9, east: 117.8, south: 28.5, north: 32.7 };
/** The map is drawn this much larger than a campaign-sized one, so distances that matter shrink. */
const MAP_SCALE = WUHAN_CHAPTER.mapScale ?? 1;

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

/** How far a place is from the nearest point on the edge of any of the outlines, in kilometres. */
function kmFromOutlines(outlines: readonly (readonly Point[])[], place: Point): number {
  const STEPS = 40;
  let nearest = Infinity;
  for (const outline of outlines) {
    outline.forEach((from, index) => {
      const to = outline[(index + 1) % outline.length];
      for (let step = 0; step <= STEPS; step++) {
        const along = step / STEPS;
        const point = {
          lon: from.lon + (to.lon - from.lon) * along,
          lat: from.lat + (to.lat - from.lat) * along,
        };
        nearest = Math.min(nearest, distanceKm(point, place));
      }
    });
  }
  return nearest;
}

/** A place of the map's own list, so that the tests use the coordinates the map shows. */
const placeOf = (cityId: string): Point => {
  const city = WUHAN_CITIES.find((candidate) => candidate.id === cityId);
  if (!city) throw new Error(`Unknown place "${cityId}"`);
  return city.location;
};

describe('Wuhan 1938 scenario', () => {
  const { events, sources, timeRange, situations, units, story } = WUHAN_SCENARIO;
  const lastCalendarDay = timeRange.endDay - 1;
  /** The situation the map shows on a day: that evening's, or the latest earlier one. */
  const shownOn = (day: number) => situationOn(situations, day, true)!;
  const heldOn = (day: number, place: Point) =>
    shownOn(day).reached!.some((outline) => isInside(outline, place));

  it('covers 12 June to 31 October 1938, the 142 days from the taking of Anqing to the message on leaving Wuhan', () => {
    expect(WUHAN_SCENARIO.epoch).toEqual({ year: 1938, month: 6, day: 12 });
    expect(totalDays(timeRange)).toBe(142);
    expect(jun(12)).toBe(0);
    expect(jul(1)).toBe(jun(30) + 1);
    expect(aug(1)).toBe(jul(31) + 1);
    expect(sep(1)).toBe(aug(31) + 1);
    expect(oct(1)).toBe(sep(30) + 1);
    expect(oct(31)).toBe(lastCalendarDay);
  });

  it('is marked as researched history, with the Japanese as the side on the offensive', () => {
    expect(WUHAN_SCENARIO.kind).toBe('history');
    expect(WUHAN_SCENARIO.attacker).toBe('japanese');
  });

  describe('events', () => {
    it('has forty-three events in chronological order with unique ids', () => {
      expect(events.length).toBe(43);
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

    it('keeps its summaries and notes short enough to read on the panel', () => {
      for (const event of events) {
        expect(event.summary['zh-TW'].length, event.id).toBeLessThanOrEqual(300);
        expect(event.certaintyNote?.['zh-TW'].length ?? 0, event.id).toBeLessThanOrEqual(220);
      }
    });
  });

  it('has no source that nothing refers to', () => {
    const used = new Set([
      ...events.flatMap((event) => event.sourceIds),
      ...units.flatMap((unit) => unit.positions.flatMap((p) => p.sourceIds)),
      ...situations.flatMap((situation) => situation.sourceIds),
      ...story.flatMap((stop) => stop.sourceIds),
      ...WUHAN_SCENARIO.railways.flatMap((railway) => railway.sourceIds),
    ]);
    expect(sources.filter((source) => !used.has(source.id)).map((source) => source.id)).toEqual([]);
    expect(new Set(sources.map((source) => source.id)).size).toBe(sources.length);
  });

  it('draws no border: no line read for the chapter was in force between the two sides', () => {
    expect(WUHAN_SCENARIO.borders).toEqual([]);
  });

  it('draws only railways a known source shows open before 1938', () => {
    const sourceIds = new Set(sources.map((source) => source.id));
    expect(WUHAN_SCENARIO.railways.map((railway) => railway.id)).toEqual(['pinghan', 'yuehan']);
    for (const railway of WUHAN_SCENARIO.railways) {
      expect(railway.openedBy, railway.id).toBeLessThan(1938);
      expect(railway.sourceIds.length, railway.id).toBeGreaterThan(0);
      for (const id of railway.sourceIds) expect(sourceIds.has(id), railway.id).toBe(true);
    }
  });

  describe('cities', () => {
    it('has unique ids, all on the map, each with what it belonged to in June 1938', () => {
      expect(new Set(WUHAN_CITIES.map((city) => city.id)).size).toBe(WUHAN_CITIES.length);
      for (const city of WUHAN_CITIES) {
        expect(isOnMap(city.location), city.id).toBe(true);
        expect(city.period.heldBy['zh-TW'], city.id).toBeTruthy();
        expect(city.period.atlasSpelling, city.id).toBeUndefined();
      }
    });

    it('gives every place an official name of the time', () => {
      for (const { id, period } of WUHAN_CITIES) {
        expect(period.officialNames.length, id).toBeGreaterThan(0);
        for (const official of period.officialNames) {
          expect(official.name, id).toBeTruthy();
          expect(official.lang, id).toMatch(/^[a-z]{2}(-[A-Z][a-z]{3})?$/);
        }
      }
    });
  });

  describe('story', () => {
    it('has nineteen stops with unique ids, in order of day, inside the time range', () => {
      expect(story.length).toBe(19);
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
        for (const stop of stops)
          expect(stop.day, `${stop.id}: ${event.id}`).toBeGreaterThanOrEqual(event.startDay);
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
        deriveWorldState(WUHAN_SCENARIO, day).units.find((state) => state.unitId === unitId);

      it('are asked before three stops', () => {
        expect(asking.map((stop) => stop.id)).toEqual(['up-the-river', 'luoshan', 'to-huangpi']);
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
        expect(deciding.map((stop) => stop.id)).toEqual(['safety-zone']);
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
      jun(12),
      jun(13),
      jun(18),
      jul(4),
      jul(26),
      aug(2),
      aug(30),
      sep(7),
      sep(21),
      sep(29),
      oct(12),
      oct(22),
      oct(25),
      oct(27),
      oct(31),
    ];

    it('has one for each of the fifteen evenings listed in the research notes', () => {
      expect(situations.map((situation) => situation.day)).toEqual(situationDays);
    });

    it('holds the latest situation over the evenings without one of their own', () => {
      expect(WUHAN_SCENARIO.situationsHold).toBe(true);
      expect(deriveWorldState(WUHAN_SCENARIO, jul(10) + 0.5).situation?.day).toBe(jul(4));
      expect(deriveWorldState(WUHAN_SCENARIO, sep(15) + 0.5).situation?.day).toBe(sep(7));
      expect(deriveWorldState(WUHAN_SCENARIO, oct(26) + 0.5).situation?.day).toBe(oct(25));
    });

    it('outlines the area the Japanese had reached on every evening, with a front line along its edge', () => {
      for (const situation of situations) {
        const label = `day ${situation.day}`;
        expect(situation.reached?.length, label).toBeGreaterThan(0);
        for (const outline of situation.reached!) expect(outline.length, label).toBeGreaterThan(3);
        expect(situation.attackerFront.length, label).toBeGreaterThanOrEqual(2);
        expect(situation.sourceIds.length, label).toBeGreaterThan(0);
        expect(situation.pockets, label).toEqual([]);
      }
    });

    it('adds the ground south of the Yangtze from 4 July and that of the 2nd Army from 30 August', () => {
      for (const day of situationDays) {
        const expected = day < jul(4) ? 1 : day < aug(30) ? 2 : 3;
        expect(shownOn(day).reached!.length, `day ${day}`).toBe(expected);
      }
    });

    it('keeps every outline within reach of the map', () => {
      const margin = 0.02;
      for (const situation of situations) {
        const corners = [
          ...situation.attackerFront,
          ...(situation.furtherFronts ?? []).flat(),
          ...situation.reached!.flat(),
        ];
        for (const { lon, lat } of corners) {
          expect(lon, `day ${situation.day}`).toBeGreaterThanOrEqual(MAP_BOUNDS.west - margin);
          expect(lon, `day ${situation.day}`).toBeLessThanOrEqual(MAP_BOUNDS.east + margin);
          expect(lat, `day ${situation.day}`).toBeGreaterThanOrEqual(MAP_BOUNDS.south - margin);
          expect(lat, `day ${situation.day}`).toBeLessThanOrEqual(MAP_BOUNDS.north + margin);
        }
      }
    });

    it('agrees with the events about which towns the Japanese had taken, and when', () => {
      // A town on the line itself is a corner of the outline, so it counts as reached when it is
      // inside the outline or on its edge. Only towns a record says were taken are listed: the
      // places a column is only said to have reached or passed are left to the research notes.
      const reachedOn = (day: number, place: Point) =>
        heldOn(day, place) || kmFromOutlines(shownOn(day).reached!, place) < 0.5;
      const takenBetween = (cityId: string, before: number, by: number) => {
        expect(reachedOn(before, placeOf(cityId)), `${cityId} before`).toBe(false);
        expect(reachedOn(by, placeOf(cityId)), `${cityId} after`).toBe(true);
      };

      // North of the Yangtze: the 6th Division and the detachments beside it.
      takenBetween('tongcheng', jun(12), jun(13));
      takenBetween('qianshan', jun(13), jun(18));
      takenBetween('taihu', jul(4), jul(26));
      takenBetween('susong', jul(26), aug(2));
      takenBetween('huangmei', jul(26), aug(2));
      takenBetween('guangji', aug(30), sep(7));
      takenBetween('tianjiazhen', sep(21), sep(29));
      takenBetween('qichun', sep(29), oct(12));
      takenBetween('xishui', oct(12), oct(22));
      takenBetween('xinzhou', oct(22), oct(25));
      takenBetween('huangpi', oct(22), oct(25));
      // On and south of the river: the Hata detachment and the divisions from Jiujiang.
      takenBetween('pengze', jun(18), jul(4));
      takenBetween('hukou', jun(18), jul(4));
      takenBetween('jiujiang', jul(4), jul(26));
      takenBetween('xingzi', aug(2), aug(30));
      takenBetween('ruichang', aug(2), aug(30));
      takenBetween('mahuiling', aug(30), sep(7));
      takenBetween('fuchikou', sep(21), sep(29));
      takenBetween('aikou', sep(29), oct(12));
      takenBetween('yangxin', oct(12), oct(22));
      takenBetween('daye', oct(12), oct(22));
      takenBetween('echeng', oct(12), oct(22));
      takenBetween('gedian', oct(22), oct(25));
      takenBetween('dean', oct(25), oct(27));
      takenBetween('xianning', oct(27), oct(31));
      // North of the Dabie Mountains: the 2nd Army.
      takenBetween('luan', aug(2), aug(30));
      takenBetween('huoshan', aug(2), aug(30));
      takenBetween('gushi', aug(30), sep(7));
      takenBetween('yejiji', aug(30), sep(7));
      takenBetween('fujinshan', sep(7), sep(21));
      takenBetween('shangcheng', sep(7), sep(21));
      takenBetween('huangchuan', sep(7), sep(21));
      takenBetween('luoshan', sep(7), sep(21));
      takenBetween('xinyang', sep(29), oct(12));
      // The three towns.
      takenBetween('hankou', oct(22), oct(25));
      takenBetween('wuchang', oct(25), oct(27));
      takenBetween('hanyang', oct(25), oct(27));
    });

    it('shows Anqing as reached from 13 June, the later of the two dates the records give', () => {
      expect(heldOn(jun(12), placeOf('anqing'))).toBe(false);
      expect(
        heldOn(jun(13), placeOf('anqing')) ||
          kmFromOutlines(shownOn(jun(13)).reached!, placeOf('anqing')) < 0.5,
      ).toBe(true);
    });

    it('never shows as reached the places the Japanese took only after the chapter ends', () => {
      for (const situation of situations) {
        const label = `day ${situation.day}`;
        // Puqi fell in the first days of November and Yueyang on the 11th; Nanchang in 1939.
        for (const id of ['puqi', 'yueyang', 'nanchang'])
          expect(heldOn(situation.day, placeOf(id)), `${id} ${label}`).toBe(false);
        if (situation.day < oct(25)) {
          for (const id of ['hankou', 'wuchang', 'hanyang'])
            expect(heldOn(situation.day, placeOf(id)), `${id} ${label}`).toBe(false);
        }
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
      expect(situations.flatMap((situation) => situation.arrows).length).toBeGreaterThan(0);
    });
  });

  describe('units', () => {
    const japanese = units.filter((unit) => unit.faction === 'japanese');
    const chinese = units.filter((unit) => unit.faction === 'chinese');

    it('has nine Japanese divisions and seven detachments, and fourteen Chinese formations', () => {
      expect(
        units.map((unit) => `${unit.faction} ${unit.type} ${unit.ordinal ?? unit.id}`),
      ).toEqual([
        'japanese division 6',
        'japanese division 9',
        'japanese division 27',
        'japanese division 101',
        'japanese division 106',
        'japanese detachment jp-hata',
        'japanese division 3',
        'japanese division 10',
        'japanese division 13',
        'japanese division 16',
        'japanese detachment jp-imamura',
        'japanese detachment jp-shima',
        'japanese detachment jp-ishihara',
        'japanese detachment jp-takashina',
        'japanese detachment jp-okada',
        'japanese detachment jp-suzuki',
        'chinese division 53',
        'chinese division 26',
        'chinese corps cn-liu-ruming',
        'chinese corps 4',
        'chinese division 52',
        'chinese division 195',
        'chinese corps 71',
        'chinese corps 55',
        'chinese division 38',
        'chinese corps 17',
        'chinese division 79',
        'chinese division 87',
        'chinese corps cn-yu-jishi',
        'chinese division 190',
      ]);
      expect(new Set(units.map((unit) => unit.id)).size).toBe(units.length);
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

    it('rests every Japanese position on a record of the Japanese army or on the monographs written from them', () => {
      for (const { id, positions } of japanese) {
        for (const position of positions) {
          expect(
            position.sourceIds.some(
              (sourceId) => sourceId.startsWith('jacar-') || sourceId.startsWith('jm-'),
            ),
            `${id} day ${position.day}`,
          ).toBe(true);
        }
      }
    });

    it('marks as read first-hand only the four positions whose page images were looked at', () => {
      const firstHand = units.flatMap((unit) =>
        unit.positions
          .filter((position) => position.certainty === 'confirmed')
          .map((position) => `${unit.id} ${position.day}`),
      );
      expect(firstHand).toEqual([
        `jp-6d ${oct(23)}`,
        `jp-6d ${oct(24)}`,
        `jp-hata ${jul(4)}`,
        `jp-okada ${sep(21)}`,
      ]);
    });

    it('places every Chinese formation from the archive catalogue, at least twice, never as read first-hand', () => {
      for (const { id, positions } of chinese) {
        expect(positions.length, id).toBeGreaterThanOrEqual(2);
        for (const position of positions) {
          const label = `${id} day ${position.day}`;
          expect(position.sourceIds, label).toContain('drnh-catalogue');
          // The catalogue gives a summary of each telegram; the telegrams were not read.
          expect(position.certainty, label).toBe('reported');
        }
      }
    });

    it('keeps the Chinese formations out of the area the Japanese had reached, or on its edge', () => {
      // A Chinese formation fights at the front, so it stands outside the outline or on a town
      // the outline joins. It is compared with the outline shown that evening and with the next
      // one, because the towns it defended are taken between the two.
      for (const unit of chinese) {
        for (const position of unit.positions) {
          const label = `${unit.id} day ${position.day}`;
          const shown = shownOn(position.day);
          const next =
            situations.find((candidate) => candidate.day >= position.day) ?? situations.at(-1)!;
          for (const situation of [shown, next]) {
            const inside = situation.reached!.some((outline) =>
              isInside(outline, position.location),
            );
            const nearEdge = kmFromOutlines(situation.reached!, position.location) < 10;
            expect(!inside || nearEdge, label).toBe(true);
          }
        }
      }
    });

    it('states the Japanese units inside the area reached that evening, or near its edge', () => {
      // A unit is compared with the next evening that has an outline of its own: on the evenings
      // in between, the line on the map is an earlier one that the unit has outrun.
      // The Hata detachment at Anqing on 12 June is the exception: the records give 12 and 13 June
      // for the town, and the outline shows it from the later date.
      const beforeItsOutline = (unitId: string, day: number) =>
        unitId === 'jp-hata' && day === jun(12);
      for (const unit of japanese) {
        for (const position of unit.positions) {
          if (beforeItsOutline(unit.id, position.day)) continue;
          const label = `${unit.id} day ${position.day}`;
          const situation =
            situations.find((candidate) => candidate.day >= position.day) ?? situations.at(-1)!;
          const inside = situation.reached!.some((outline) => isInside(outline, position.location));
          // An estimated position is a point worked out from a bearing and a distance, or the
          // centre of a district, so it may fall a few kilometres beyond the towns the outline joins.
          const nearEdge = kmFromOutlines(situation.reached!, position.location) < 10;
          expect(inside || nearEdge, label).toBe(true);
        }
      }
    });
  });
});
