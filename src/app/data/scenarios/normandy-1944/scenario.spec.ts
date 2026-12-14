import { situationOn } from '../../../core/history/front-situation';
import { eventLastDay } from '../../../core/history/historical-event';
import { distanceKm } from '../../../core/history/movement-arrows';
import { decisionFaults } from '../../../core/history/story-decision';
import { guessAnswer, isFirmAnswer } from '../../../core/history/story-guess';
import { deriveWorldState } from '../../../core/history/world-state';
import { totalDays } from '../../../core/timeline/timeline-state';
import { ALLIED_MAP_POSITIONS } from './allied-map-positions';
import { ALLIED_UNITS } from './allied-units';
import { NORMANDY_CHAPTER } from './chapter';
import { NORMANDY_CITIES } from './cities';
import { GERMAN_MAP_POSITIONS } from './german-map-positions';
import { NORMANDY_SCENARIO } from './scenario';
import { jun } from './unit-positions';

/**
 * The area covered by the baked terrain (public/map/normandy-1944/terrain.json); the same bounds
 * as NORMANDY_1944 in tools/map-chapters.mjs.
 */
const MAP_BOUNDS = { west: -2.0, east: 0.25, south: 48.8, north: 49.9 };
/** The map is drawn this much larger than a campaign-sized one, so distances that matter shrink. */
const MAP_SCALE = NORMANDY_CHAPTER.mapScale ?? 1;
/** The situation maps the fronts and the symbols were read from. */
const SITUATION_MAPS = '12ag-situation-maps';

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
  const city = NORMANDY_CITIES.find((candidate) => candidate.id === cityId);
  if (!city) throw new Error(`Unknown place "${cityId}"`);
  return city.location;
};

describe('Normandy 1944 scenario', () => {
  const { events, sources, timeRange, situations, units, story } = NORMANDY_SCENARIO;
  const lastCalendarDay = timeRange.endDay - 1;
  /** The situation the map shows on a day: that evening's, or the latest earlier one. */
  const shownOn = (day: number) => situationOn(situations, day, true)!;
  /** Ground the Allies held that evening: inside the area reached and not in a German pocket. */
  const heldOn = (day: number, place: Point) =>
    shownOn(day).reached!.some((outline) => isInside(outline, place)) &&
    !shownOn(day).pockets.some((pocket) => isInside(pocket.outline, place));

  it('covers 6 to 30 June 1944, 25 days', () => {
    expect(NORMANDY_SCENARIO.epoch).toEqual({ year: 1944, month: 6, day: 6 });
    expect(totalDays(timeRange)).toBe(25);
    expect(jun(6)).toBe(0);
    expect(jun(30)).toBe(lastCalendarDay);
  });

  it('is marked as researched history, with the western Allies as the side on the offensive', () => {
    expect(NORMANDY_SCENARIO.kind).toBe('history');
    expect(NORMANDY_SCENARIO.attacker).toBe('allied');
  });

  describe('events', () => {
    it('has forty events in chronological order with unique ids', () => {
      expect(events.length).toBe(40);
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

    it('never marks as confirmed an event that no official history or document of the time records', () => {
      const kindOf = new Map(sources.map((source) => [source.id, source.kind]));
      for (const event of events.filter((e) => e.certainty === 'confirmed')) {
        const firstHand = event.sourceIds.filter((id) =>
          ['primary', 'official-history'].includes(kindOf.get(id)!),
        );
        expect(firstHand.length, event.id).toBeGreaterThan(0);
      }
    });

    it('gives every event a place and keeps places and camera targets on the map', () => {
      for (const event of events) {
        expect(event.places.length, event.id).toBeGreaterThan(0);
        for (const place of event.places) expect(isOnMap(place.location), event.id).toBe(true);
        expect(event.camera, event.id).toBeDefined();
        expect(isOnMap(event.camera!.target), event.id).toBe(true);
      }
    });

    it('keeps its summaries and notes short enough to read on the panel', () => {
      for (const event of events) {
        expect(event.summary['zh-TW'].length, event.id).toBeLessThanOrEqual(300);
        expect(event.certaintyNote?.['zh-TW'].length ?? 0, event.id).toBeLessThanOrEqual(220);
      }
    });

    it('tells of the killing of prisoners in a node of its own, from the Canadian official history alone', () => {
      const node = events.find((event) => event.id === 'prisoners-killed')!;
      expect(node.sourceIds).toEqual(['stacey-victory']);
      expect(node.summary['zh-TW'].startsWith('加拿大官方戰史記：')).toBe(true);
      // The stop of the story repeats the node's sentences and adds none of its own.
      const stop = story.find((candidate) => candidate.id === 'prisoners')!;
      expect(stop.eventIds).toEqual(['prisoners-killed']);
      expect(stop.narration.map((paragraph) => paragraph['zh-TW']).join('')).toBe(
        node.summary['zh-TW'],
      );
    });
  });

  it('has no source that nothing refers to', () => {
    const used = new Set([
      ...events.flatMap((event) => event.sourceIds),
      ...units.flatMap((unit) => unit.positions.flatMap((p) => p.sourceIds)),
      ...situations.flatMap((situation) => situation.sourceIds),
      ...story.flatMap((stop) => stop.sourceIds),
      ...NORMANDY_SCENARIO.railways.flatMap((railway) => railway.sourceIds),
    ]);
    expect(sources.filter((source) => !used.has(source.id)).map((source) => source.id)).toEqual([]);
    expect(new Set(sources.map((source) => source.id)).size).toBe(sources.length);
  });

  it('draws no border: the fighting was inside France', () => {
    expect(NORMANDY_SCENARIO.borders).toEqual([]);
  });

  it('draws only railways a known source shows open before 1944', () => {
    const sourceIds = new Set(sources.map((source) => source.id));
    expect(NORMANDY_SCENARIO.railways.map((railway) => railway.id)).toEqual([
      'paris-cherbourg',
      'lison-folligny',
      'paris-granville',
      'mezidon-argentan',
      'lisieux-trouville',
      'dives-trouville',
    ]);
    for (const railway of NORMANDY_SCENARIO.railways) {
      expect(railway.openedBy, railway.id).toBeLessThan(1944);
      expect(railway.sourceIds.length, railway.id).toBeGreaterThan(0);
      for (const id of railway.sourceIds) expect(sourceIds.has(id), railway.id).toBe(true);
    }
  });

  it('keeps every city on the map, with a unique id', () => {
    expect(new Set(NORMANDY_CITIES.map((city) => city.id)).size).toBe(NORMANDY_CITIES.length);
    for (const city of NORMANDY_CITIES) expect(isOnMap(city.location), city.id).toBe(true);
  });

  it('draws the map five times as large, as the 160 km it covers asks for', () => {
    expect(NORMANDY_CHAPTER.mapScale).toBe(5);
  });

  describe('story', () => {
    it('has fifteen stops with unique ids, in order of day, inside the time range', () => {
      expect(story.length).toBe(15);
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

    it('tells about every event once, never before the day it begins', () => {
      for (const event of events) {
        const stops = story.filter((stop) => stop.eventIds.includes(event.id));
        expect(stops.length, event.id).toBe(1);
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
        deriveWorldState(NORMANDY_SCENARIO, day).units.find((state) => state.unitId === unitId);

      it('are asked before two stops', () => {
        expect(asking.map((stop) => stop.id)).toEqual(['peninsula-cut', 'epsom']);
      });

      it('each have as their answer a position read first-hand and pinned to a place', () => {
        for (const stop of asking) {
          const answer = guessAnswer(units, stop);
          expect(answer, stop.id).toBeDefined();
          expect(isFirmAnswer(answer!.position), stop.id).toBe(true);
          expect(answer!.position.sourceIds, stop.id).not.toContain(SITUATION_MAPS);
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
        expect(deciding.map((stop) => stop.id)).toEqual(['first-evening', 'peninsula-cut']);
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

      it('say so on the screen when no source read records anyone proposing a course', () => {
        for (const stop of deciding) {
          for (const option of stop.decision!.options.filter((o) => o.standing === 'unrecorded'))
            expect(option.note['zh-TW'], `${stop.id}: ${option.id}`).toContain(
              '讀過的來源裡沒有人這樣提出',
            );
        }
      });
    });
  });

  describe('front situations', () => {
    it('has one for each of the twenty-five evenings', () => {
      expect(situations.map((situation) => situation.day)).toEqual(
        Array.from({ length: 25 }, (_, index) => jun(6 + index)),
      );
    });

    it('outlines the ground the Allies held every evening, with a front line along its edge', () => {
      for (const situation of situations) {
        const label = `day ${situation.day}`;
        expect(situation.reached?.length, label).toBeGreaterThan(0);
        for (const outline of situation.reached!) expect(outline.length, label).toBeGreaterThan(3);
        expect(situation.attackerFront.length, label).toBeGreaterThan(2);
        expect(situation.sourceIds.length, label).toBeGreaterThan(0);
      }
    });

    it('rests 6 June on the maps of the official histories and every later evening on the situation maps', () => {
      expect(situations[0].sourceIds).not.toContain(SITUATION_MAPS);
      for (const situation of situations.slice(1))
        expect(situation.sourceIds, `day ${situation.day}`).toContain(SITUATION_MAPS);
    });

    it('shows the beachheads as separate areas on 6 June and as one from 13 June', () => {
      expect(situations[0].reached!.length).toBeGreaterThan(2);
      for (const situation of situations.filter((candidate) => candidate.day >= jun(13)))
        expect(situation.reached!.length, `day ${situation.day}`).toBe(1);
    });

    it('marks the Germans cut off in the north of the Cotentin from 18 June', () => {
      for (const situation of situations) {
        const label = `day ${situation.day}`;
        if (situation.day < jun(18)) expect(situation.pockets, label).toEqual([]);
        else expect(situation.pockets.length, label).toBeGreaterThan(0);
        for (const pocket of situation.pockets) {
          expect(pocket.outline.length, label).toBeGreaterThan(3);
          expect(pocket.description['zh-TW'], label).toBeTruthy();
        }
      }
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

    it('agrees with the events about what the Allies had taken, and when', () => {
      // A sheet drawn at 1:500,000 cannot tell which side of the line a town on it is, and the
      // two readings of a line differ by about as much: within a kilometre of the edge a place
      // counts as neither held nor not held.
      const edgesOn = (day: number) => [
        ...shownOn(day).reached!,
        ...shownOn(day).pockets.map((pocket) => pocket.outline),
      ];
      const onTheLine = (day: number, place: Point) => kmFromOutlines(edgesOn(day), place) < 1;
      const takenBetween = (cityId: string, before: number, by: number) => {
        const place = placeOf(cityId);
        expect(heldOn(before, place) || onTheLine(before, place), `${cityId} before`).toBe(false);
        expect(heldOn(by, place) || onTheLine(by, place), `${cityId} after`).toBe(true);
      };

      // Bayeux was entered on the morning of 7 June. The sheet for that evening still draws the
      // line north of the town; the one for the 8th has it inside.
      takenBetween('bayeux', jun(7), jun(8));
      // Isigny was entered in the night of 8 to 9 June.
      takenBetween('isigny-sur-mer', jun(8), jun(9));
      // Carentan fell on 12 June.
      takenBetween('carentan', jun(11), jun(12));
      // Patrols entered Caumont on the evening of 12 June; it was cleared on the 13th.
      takenBetween('caumont', jun(12), jun(13));
      // Tilly changed hands until the 50th Division had it by 19 June.
      takenBetween('tilly-sur-seulles', jun(10), jun(20));
      // Saint-Sauveur-le-Vicomte was occupied on 16 June.
      takenBetween('saint-sauveur-le-vicomte', jun(15), jun(16));
      // The 9th Division reached Barneville on the morning of 18 June.
      takenBetween('barneville', jun(16), jun(18));
      // Montebourg was entered on 19 June. From 13 to 18 June the sheets draw the line through
      // the town, so the last evening that clearly shows it German is the 12th.
      takenBetween('montebourg', jun(12), jun(20));
      // Valognes was found empty on 20 June.
      takenBetween('valognes', jun(18), jun(20));
      // Schlieben surrendered on 26 June and the arsenal on the 27th.
      takenBetween('cherbourg', jun(24), jun(27));
      // Fontenay was attacked on 25 June and Cheux taken on the 26th.
      takenBetween('cheux', jun(25), jun(27));
    });

    it('keeps Caumont, the tip of the American line, on the front from 13 June to the end of the month', () => {
      for (const situation of situations.filter((candidate) => candidate.day >= jun(13))) {
        const edges = situation.reached!;
        expect(kmFromOutlines(edges, placeOf('caumont')), `day ${situation.day}`).toBeLessThan(2);
      }
    });

    it('agrees with the events about what the Allies had not taken by the end of June', () => {
      for (const situation of situations) {
        for (const cityId of ['caen', 'saint-lo', 'villers-bocage', 'carpiquet', 'hill-112'])
          expect(heldOn(situation.day, placeOf(cityId)), `${cityId} day ${situation.day}`).toBe(
            false,
          );
      }
    });

    it('draws arrows only between stated positions of the Allied divisions', () => {
      const stated = ALLIED_UNITS.flatMap((unit) =>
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
    const allied = units.filter((unit) => unit.faction !== 'german');
    const german = units.filter((unit) => unit.faction === 'german');
    const unitById = (id: string) => units.find((unit) => unit.id === id)!;
    const symbolsOf = (unit: (typeof units)[number]) =>
      (unit.faction === 'german' ? GERMAN_MAP_POSITIONS : ALLIED_MAP_POSITIONS)[unit.id] ?? [];
    const positionOn = (unit: (typeof units)[number], day: number) =>
      unit.positions.find((position) => position.day === day);

    it('has twenty-three Allied divisions and twenty-four German formations', () => {
      const count = (faction: string) => units.filter((unit) => unit.faction === faction).length;
      expect([count('american'), count('british'), count('canadian'), count('german')]).toEqual([
        13, 9, 1, 24,
      ]);
      expect(new Set(units.map((unit) => unit.id)).size).toBe(units.length);
      expect(allied.every((unit) => unit.type.endsWith('division'))).toBe(true);
    });

    it('states at most one position per calendar day, in order, inside the time range', () => {
      for (const { id, positions } of units) {
        expect(positions.length, id).toBeGreaterThan(0);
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

    it('marks every position read from a symbol on the situation maps as an estimate, never as seen first-hand', () => {
      for (const { id, positions } of units) {
        for (const position of positions.filter((p) => p.sourceIds.includes(SITUATION_MAPS))) {
          const label = `${id} day ${position.day}`;
          expect(position.estimated, label).toBe(true);
          expect(isFirmAnswer(position), label).toBe(false);
          expect(position.day, label).toBeGreaterThan(jun(6));
        }
      }
    });

    it('says of every German symbol that it is what Allied intelligence believed that night', () => {
      for (const unit of german) {
        for (const position of unit.positions.filter((p) => p.sourceIds.includes(SITUATION_MAPS))) {
          const label = `${unit.id} day ${position.day}`;
          expect(position.description['zh-TW'], label).toContain('盟軍情報當晚的判斷');
          expect(position.note!['zh-TW'], label).toContain('不是德軍自己的紀錄');
        }
        if (GERMAN_MAP_POSITIONS[unit.id])
          expect(unit.placement!['zh-TW'], unit.id).toContain('不是德軍自己的紀錄');
      }
    });

    it('lets a position an official history states take the day over the symbol on the map', () => {
      for (const unit of units) {
        const fromTexts = unit.positions.filter((p) => !p.sourceIds.includes(SITUATION_MAPS));
        const textDays = new Set(fromTexts.map((position) => position.day));
        for (const symbol of symbolsOf(unit))
          if (textDays.has(symbol.day))
            expect(
              positionOn(unit, symbol.day)?.sourceIds,
              `${unit.id} day ${symbol.day}`,
            ).not.toContain(SITUATION_MAPS);
      }
    });

    // The histories write where a formation fought, the sheets where its box was drawn: taking
    // them on alternate evenings sent the pieces back and forth (D165).
    it('goes straight between two text positions four evenings apart or fewer, without the symbols between', () => {
      for (const unit of units) {
        const textDays = unit.positions
          .filter((p) => !p.sourceIds.includes(SITUATION_MAPS))
          .map((position) => position.day);
        const between = (day: number) =>
          textDays.some((from, index) => {
            const to = textDays[index + 1];
            return to !== undefined && from < day && day < to && to - from <= 4;
          });
        for (const symbol of symbolsOf(unit)) {
          if (textDays.includes(symbol.day)) continue;
          const label = `${unit.id} day ${symbol.day}`;
          expect(positionOn(unit, symbol.day) === undefined, label).toBe(between(symbol.day));
        }
      }
    });

    // 23 June: the "17 GA" the sheet draws at Le Havre is an air force field division, 112 km
    // from the 17th SS; 28 June on: the only "243" left is marked "(ELMS)", south of the Americans.
    it('takes no symbol of another formation or of mere elements for the formation itself', () => {
      const leHavre = { lon: 0.17, lat: 49.61 };
      for (const position of unitById('de-17ss').positions)
        expect(distanceKm(position.location, leHavre), `day ${position.day}`).toBeGreaterThan(80);
      expect(unitById('de-243').positions.at(-1)?.day).toBe(jun(27));
      for (const { id, positions } of units)
        for (let index = 1; index < positions.length; index += 1) {
          const [from, to] = [positions[index - 1], positions[index]];
          if (to.day - from.day > 1) continue;
          expect(distanceKm(from.location, to.location), `${id} day ${to.day}`).toBeLessThan(45);
        }
    });

    // The sheets write "(ELEMENTS)" beside the 711th from 13 June on (plain only on the 21st); the
    // Canadian 3rd Division has two lettered boxes on 12 June and takes neither the unlettered
    // "3" nor a place off them; the dashes leaving the 91st's box on 22 June are no staff.
    it('reads "(ELEMENTS)" however it is spelt, lettered symbols before unlettered ones, and no boundary as a staff', () => {
      const symbolDays = (id: string) =>
        symbolsOf(unitById(id))
          .map((position) => position.day)
          .filter((day) => day >= jun(13));
      expect(symbolDays('de-711')).toEqual([jun(21)]);
      const canadians = positionOn(unitById('ca-3'), jun(12))!;
      expect(distanceKm(canadians.location, { lon: -0.369, lat: 49.237 })).toBeLessThan(0.5);
      const ninetyFirst = positionOn(unitById('de-91'), jun(22))!;
      expect(distanceKm(ninetyFirst.location, { lon: -1.604, lat: 49.282 })).toBeLessThan(0.5);
    });

    it('shows every division and formation the generated symbols exist for, except the three seen on fewer than three evenings', () => {
      const shown = new Set(units.map((unit) => unit.id));
      const leftOut = [
        ...Object.keys(ALLIED_MAP_POSITIONS),
        ...Object.keys(GERMAN_MAP_POSITIONS),
      ].filter((id) => !shown.has(id));
      expect(leftOut.sort()).toEqual(['gb-59', 'gb-gad']);
    });

    it('states the Allied divisions on ground the Allies held, or near its edge', () => {
      for (const unit of allied) {
        for (const position of unit.positions) {
          const label = `${unit.id} day ${position.day}`;
          const { reached } = shownOn(position.day);
          const inside = reached!.some((outline) => isInside(outline, position.location));
          expect(inside || kmFromOutlines(reached!, position.location) < 3, label).toBe(true);
        }
      }
    });

    it('states the German formations outside the ground the Allies held, in a pocket, or near the front', () => {
      for (const unit of german) {
        for (const position of unit.positions) {
          const label = `${unit.id} day ${position.day}`;
          const { reached, pockets } = shownOn(position.day);
          const behindAlliedLines =
            heldOn(position.day, position.location) &&
            kmFromOutlines(
              [...reached!, ...pockets.map((pocket) => pocket.outline)],
              position.location,
            ) > 5;
          expect(behindAlliedLines, label).toBe(false);
        }
      }
    });

    it('never lets a piece wait or drift deep into the other side’s ground between two stated evenings', () => {
      // Every evening is checked, not only the stated ones: a piece that is placed by a straight
      // line between two stated positions is on the map on those evenings too.
      for (let day = timeRange.startDay; day <= lastCalendarDay; day++) {
        const { reached, pockets } = shownOn(day);
        const edges = [...reached!, ...pockets.map((pocket) => pocket.outline)];
        for (const { unitId, location } of deriveWorldState(NORMANDY_SCENARIO, day + 0.5).units) {
          const label = `${unitId} day ${day}`;
          const isGerman = unitId.startsWith('de-');
          const onTheWrongSide = isGerman ? heldOn(day, location) : !heldOn(day, location);
          expect(onTheWrongSide && kmFromOutlines(edges, location) > 8, label).toBe(false);
        }
      }
    });
  });
});
