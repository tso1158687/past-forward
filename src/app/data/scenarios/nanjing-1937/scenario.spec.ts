import { situationOn } from '../../../core/history/front-situation';
import { eventLastDay } from '../../../core/history/historical-event';
import { distanceKm } from '../../../core/history/movement-arrows';
import { decisionFaults } from '../../../core/history/story-decision';
import { guessAnswer, isFirmAnswer } from '../../../core/history/story-guess';
import { deriveWorldState } from '../../../core/history/world-state';
import { totalDays } from '../../../core/timeline/timeline-state';
import { NANJING_CHAPTER } from './chapter';
import { NANJING_CITIES } from './cities';
import { JAPANESE_DIVISIONS } from './japanese-units';
import { NANJING_SCENARIO } from './scenario';
import { dec, nov } from './unit-positions';

/** The area covered by the baked terrain (public/map/nanjing-1937/terrain.json). */
const MAP_BOUNDS = { west: 118, east: 121.6, south: 30.5, north: 32.6 };
/** The map is drawn this much larger than a campaign-sized one, so distances that matter shrink. */
const MAP_SCALE = NANJING_CHAPTER.mapScale ?? 1;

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
  const city = NANJING_CITIES.find((candidate) => candidate.id === cityId);
  if (!city) throw new Error(`Unknown place "${cityId}"`);
  return city.location;
};

describe('Nanjing 1937 scenario', () => {
  const { events, sources, timeRange, situations, units, story } = NANJING_SCENARIO;
  const lastCalendarDay = timeRange.endDay - 1;
  /** The situation the map shows on a day: that evening's, or the latest earlier one. */
  const shownOn = (day: number) => situationOn(situations, day, true)!;
  const heldOn = (day: number, place: Point) =>
    shownOn(day).reached!.some((outline) => isInside(outline, place));

  it('covers 13 November to 17 December 1937, the 35 days from the landings at Baimaokou to the entry ceremony', () => {
    expect(NANJING_SCENARIO.epoch).toEqual({ year: 1937, month: 11, day: 13 });
    expect(totalDays(timeRange)).toBe(35);
    expect(nov(13)).toBe(0);
    expect(dec(1)).toBe(nov(30) + 1);
    expect(dec(17)).toBe(lastCalendarDay);
  });

  it('is marked as researched history, with the Japanese as the side on the offensive', () => {
    expect(NANJING_SCENARIO.kind).toBe('history');
    expect(NANJING_SCENARIO.attacker).toBe('japanese');
  });

  describe('events', () => {
    it('has thirty-four events in chronological order with unique ids', () => {
      expect(events.length).toBe(34);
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
      // The two events on the days after the city fell were written from the documents themselves:
      // every figure in them keeps its source, period and area, so they are allowed to run longer.
      const writtenInFull = new Set(['mopping-up', 'after-the-fall']);
      for (const event of events.filter((candidate) => !writtenInFull.has(candidate.id))) {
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
      ...NANJING_SCENARIO.railways.flatMap((railway) => railway.sourceIds),
    ]);
    expect(sources.filter((source) => !used.has(source.id)).map((source) => source.id)).toEqual([]);
    expect(new Set(sources.map((source) => source.id)).size).toBe(sources.length);
  });

  it('draws no border: no line read for the chapter was in force between the two sides', () => {
    expect(NANJING_SCENARIO.borders).toEqual([]);
  });

  it('draws only railways a known source shows open before 1937', () => {
    const sourceIds = new Set(sources.map((source) => source.id));
    expect(NANJING_SCENARIO.railways.map((railway) => railway.id)).toEqual([
      'jinghu',
      'hu-hang',
      'jiangnan',
      'jinpu',
    ]);
    for (const railway of NANJING_SCENARIO.railways) {
      expect(railway.openedBy, railway.id).toBeLessThan(1937);
      expect(railway.sourceIds.length, railway.id).toBeGreaterThan(0);
      for (const id of railway.sourceIds) expect(sourceIds.has(id), railway.id).toBe(true);
    }
  });

  describe('cities', () => {
    it('has unique ids, all on the map, each with what it belonged to in November 1937', () => {
      expect(new Set(NANJING_CITIES.map((city) => city.id)).size).toBe(NANJING_CITIES.length);
      for (const city of NANJING_CITIES) {
        expect(isOnMap(city.location), city.id).toBe(true);
        expect(city.period.heldBy['zh-TW'], city.id).toBeTruthy();
        expect(city.period.atlasSpelling, city.id).toBeUndefined();
      }
    });

    it('gives every place an official name of the time', () => {
      for (const { id, period } of NANJING_CITIES) {
        expect(period.officialNames.length, id).toBeGreaterThan(0);
        for (const official of period.officialNames) {
          expect(official.name, id).toBeTruthy();
          expect(official.lang, id).toMatch(/^[a-z]{2}(-[A-Z][a-z]{3})?$/);
        }
      }
    });
  });

  describe('story', () => {
    it('has fourteen stops with unique ids, in order of day, inside the time range', () => {
      expect(story.length).toBe(14);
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
        deriveWorldState(NANJING_SCENARIO, day).units.find((state) => state.unitId === unitId);

      it('are asked before two stops', () => {
        expect(asking.map((stop) => stop.id)).toEqual(['suzhou', 'general-attack']);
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
        expect(deciding.map((stop) => stop.id)).toEqual(['truce']);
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
      nov(13),
      nov(15),
      nov(19),
      nov(25),
      nov(26),
      nov(30),
      dec(2),
      dec(5),
      dec(8),
      dec(10),
      dec(13),
      dec(14),
    ];

    it('has one for each of the twelve evenings listed in the research notes', () => {
      expect(situations.map((situation) => situation.day)).toEqual(situationDays);
    });

    it('holds the latest situation over the evenings without one of their own', () => {
      expect(NANJING_SCENARIO.situationsHold).toBe(true);
      expect(deriveWorldState(NANJING_SCENARIO, nov(22) + 0.5).situation?.day).toBe(nov(19));
      expect(deriveWorldState(NANJING_SCENARIO, dec(12) + 0.5).situation?.day).toBe(dec(10));
      expect(deriveWorldState(NANJING_SCENARIO, dec(17) + 0.5).situation?.day).toBe(dec(14));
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

    it('adds the ground north of the Yangtze as areas of their own, on 13 and 14 December', () => {
      const areasOn = (day: number) => shownOn(day).reached!.length;
      for (const day of situationDays.filter((candidate) => candidate < dec(13)))
        expect(areasOn(day), `day ${day}`).toBe(1);
      // The Kunisaki detachment opposite the city on the 13th, the Amaya detachment at Yangzhou
      // on the 14th.
      expect(areasOn(dec(13))).toBe(2);
      expect(areasOn(dec(14))).toBe(3);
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
      // inside the outline or one of its corners.
      const reachedOn = (day: number, place: Point) =>
        heldOn(day, place) || kmFromOutlines(shownOn(day).reached!, place) < 0.5;
      const takenBetween = (cityId: string, before: number, by: number) => {
        expect(reachedOn(before, placeOf(cityId)), `${cityId} before`).toBe(false);
        expect(reachedOn(by, placeOf(cityId)), `${cityId} after`).toBe(true);
      };

      // North of Lake Tai: the Shanghai Expeditionary Army.
      takenBetween('changshu', nov(15), nov(19));
      takenBetween('suzhou', nov(15), nov(19));
      takenBetween('wuxi', nov(25), nov(26));
      takenBetween('changzhou', nov(26), nov(30));
      takenBetween('jiangyin', nov(30), dec(2));
      takenBetween('jintan', nov(30), dec(2));
      takenBetween('jurong', dec(2), dec(5));
      takenBetween('zhenjiang', dec(5), dec(8));
      takenBetween('zijinshan', dec(10), dec(13));
      // South of it: the 10th Army.
      takenBetween('jiaxing', nov(15), nov(19));
      takenBetween('huzhou', nov(19), nov(25));
      takenBetween('changxing', nov(19), nov(25));
      takenBetween('yixing', nov(26), nov(30));
      takenBetween('guangde', nov(26), nov(30));
      takenBetween('lishui', dec(2), dec(5));
      takenBetween('xuancheng', dec(5), dec(8));
      takenBetween('niushoushan', dec(8), dec(10));
      takenBetween('dangtu', dec(8), dec(10));
      takenBetween('wuhu', dec(8), dec(10));
      // The city, and the north bank after it.
      takenBetween('nanjing', dec(10), dec(13));
      takenBetween('xiaguan', dec(10), dec(13));
      takenBetween('jiangpu', dec(10), dec(13));
      takenBetween('yangzhou', dec(13), dec(14));
    });

    it('never shows as reached the places the Japanese records do not say were taken by then', () => {
      for (const situation of situations) {
        const label = `day ${situation.day}`;
        // Today's Ningguo is not the "Ningguo" of the Japanese records, which is Xuancheng.
        expect(heldOn(situation.day, placeOf('ningguo')), label).toBe(false);
        // Chuxian fell on 20 December, after the chapter ends.
        expect(heldOn(situation.day, placeOf('chuxian')), label).toBe(false);
        if (situation.day < dec(13)) {
          for (const id of ['nanjing', 'pukou', 'jiangpu', 'yangzhou'])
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

    it('has eight Japanese divisions, three detachments, the Chinese command and three Chinese formations', () => {
      expect(
        units.map((unit) => `${unit.faction} ${unit.type} ${unit.ordinal ?? unit.id}`),
      ).toEqual([
        'japanese division 16',
        'japanese division 9',
        'japanese division 3',
        'japanese division 11',
        'japanese detachment jp-amaya',
        'japanese division 13',
        'japanese detachment jp-yamada',
        'japanese division 6',
        'japanese division 114',
        'japanese division 18',
        'japanese detachment jp-kunisaki',
        'chinese army-group cn-nanjing-garrison',
        'chinese division 128',
        'chinese corps 7',
        'chinese division 51',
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

    it('rests every Japanese position on at least one record of the Japanese army', () => {
      // Another source may stand beside it: the press report that the column for Wuhu set out
      // from Xuancheng is part of the reason the records' "Ningguo" is read as Xuancheng.
      for (const { id, positions } of japanese) {
        for (const position of positions) {
          expect(
            position.sourceIds.some((sourceId) => sourceId.startsWith('jacar-')),
            `${id} day ${position.day}`,
          ).toBe(true);
        }
      }
    });

    it('states the Japanese units inside the area reached that evening, or near its edge', () => {
      // A unit is compared with the next evening that has an outline of its own: on the evenings
      // in between, the line on the map is an earlier one that the unit has outrun.
      // The landing at Baimaokou before dawn on 13 November is the exception: no source gives the
      // size of the beachhead that evening, so none is outlined.
      const landedThatDay = (unitId: string, day: number) => unitId === 'jp-16d' && day === nov(13);
      for (const unit of japanese) {
        for (const position of unit.positions) {
          if (landedThatDay(unit.id, position.day)) continue;
          const label = `${unit.id} day ${position.day}`;
          const situation =
            situations.find((candidate) => candidate.day >= position.day) ?? situations.at(-1)!;
          const inside = situation.reached!.some((outline) => isInside(outline, position.location));
          const nearEdge = kmFromOutlines(situation.reached!, position.location) < 15;
          expect(inside || nearEdge, label).toBe(true);
        }
      }
    });

    it('places the Chinese formations from the archive catalogue, at least twice, never as read first-hand', () => {
      const formations = chinese.filter((unit) => unit.id !== 'cn-nanjing-garrison');
      expect(formations).toHaveLength(3);
      for (const { id, positions } of formations) {
        expect(positions.length, id).toBeGreaterThanOrEqual(2);
        for (const position of positions) {
          const label = `${id} day ${position.day}`;
          expect(position.sourceIds, label).toContain('drnh-catalogue');
          expect(position.description['zh-TW'], label).toMatch(/^國史館目錄的摘要：/);
        }
      }
      for (const { id, positions } of chinese) {
        for (const position of positions) {
          if (position.sourceIds.includes('drnh-catalogue'))
            expect(position.certainty, `${id} day ${position.day}`).toBe('reported');
        }
      }
    });

    it('keeps the Chinese pieces outside the area reached until the city falls', () => {
      for (const unit of chinese) {
        for (const position of unit.positions.filter((candidate) => candidate.day < dec(13)))
          expect(heldOn(position.day, position.location), `${unit.id} day ${position.day}`).toBe(
            false,
          );
      }
    });
  });
});
