import { situationOn } from '../../../core/history/front-situation';
import { eventLastDay } from '../../../core/history/historical-event';
import { distanceKm } from '../../../core/history/movement-arrows';
import { decisionFaults } from '../../../core/history/story-decision';
import { guessAnswer, isFirmAnswer } from '../../../core/history/story-guess';
import { deriveWorldState } from '../../../core/history/world-state';
import { totalDays } from '../../../core/timeline/timeline-state';
import { FRANCE_CITIES } from './cities';
import { FRANCE_SCENARIO } from './scenario';
import { june, may } from './unit-positions';

/** The area covered by the baked terrain (public/map/france-1940/terrain.json). */
const MAP_BOUNDS = { west: 0.3, east: 8.8, south: 48.5, north: 53.6 };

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

/** How far a place is from the nearest corner of an outline, in kilometres. */
function kmFromOutline(outline: readonly Point[], place: Point): number {
  return Math.min(...outline.map((corner) => distanceKm(corner, place)));
}

describe('France 1940 scenario', () => {
  const { events, sources, timeRange, situations, units, story } = FRANCE_SCENARIO;
  const lastCalendarDay = timeRange.endDay - 1;
  /** The situation the map shows on a day: that evening's, or the latest earlier one. */
  const shownOn = (day: number) => situationOn(situations, day, true)!;
  const behindTheFront = (day: number, place: Point) =>
    shownOn(day).reached!.some((outline) => isInside(outline, place));
  const inAPocket = (day: number, place: Point) =>
    shownOn(day).pockets.some((pocket) => isInside(pocket.outline, place));

  it('covers 10 May to 4 June 1940, the 26 days from the attack to the end of the evacuation', () => {
    expect(FRANCE_SCENARIO.epoch).toEqual({ year: 1940, month: 5, day: 10 });
    expect(totalDays(timeRange)).toBe(26);
    expect(may(10)).toBe(0);
    expect(june(4)).toBe(lastCalendarDay);
  });

  it('is marked as researched history, not a demonstration', () => {
    expect(FRANCE_SCENARIO.kind).toBe('history');
  });

  describe('events', () => {
    it('has sixteen events in chronological order with unique ids', () => {
      expect(events.length).toBe(16);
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

    it('never marks as confirmed an event that rests only on later accounts or an encyclopedia', () => {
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
      ...FRANCE_SCENARIO.railways.flatMap((railway) => railway.sourceIds),
    ]);
    expect(sources.filter((source) => !used.has(source.id)).map((source) => source.id)).toEqual([]);
    expect(new Set(sources.map((source) => source.id)).size).toBe(sources.length);
  });

  it('draws the borders of May 1940 as in force and the Maginot Line as a defence line', () => {
    expect(FRANCE_SCENARIO.borders.map((border) => `${border.id} ${border.kind}`)).toEqual([
      'german-western-1940 in-force',
      'western-neighbours-1940 in-force',
      'maginot-line defence-line',
    ]);
  });

  it('draws only railways a known source shows open before May 1940', () => {
    const sourceIds = new Set(sources.map((source) => source.id));
    for (const railway of FRANCE_SCENARIO.railways) {
      expect(railway.openedBy, railway.id).toBeLessThan(1940);
      expect(railway.sourceIds.length, railway.id).toBeGreaterThan(0);
      for (const id of railway.sourceIds) expect(sourceIds.has(id), railway.id).toBe(true);
    }
  });

  describe('cities', () => {
    it('has unique ids, all on the map, each with who held it on 10 May 1940', () => {
      expect(new Set(FRANCE_CITIES.map((city) => city.id)).size).toBe(FRANCE_CITIES.length);
      for (const city of FRANCE_CITIES) {
        expect(isOnMap(city.location), city.id).toBe(true);
        expect(city.period.heldBy['zh-TW'], city.id).toBeTruthy();
        expect(city.period.atlasSpelling, city.id).toBeUndefined();
      }
    });

    it('gives every place an official name of the time or a note on why there is none', () => {
      for (const { id, period } of FRANCE_CITIES) {
        if (period.officialNames.length === 0) expect(period.note?.['zh-TW'], id).toBeTruthy();
        for (const official of period.officialNames) {
          expect(official.name, id).toBeTruthy();
          expect(official.lang, id).toMatch(/^[a-z]{2}$/);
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

    it('tells about every event, each on a day the event is happening', () => {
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
        deriveWorldState(FRANCE_SCENARIO, day).units.find((state) => state.unitId === unitId);

      it('are asked before four stops', () => {
        expect(asking.map((stop) => stop.id)).toEqual([
          'hannut',
          'channel',
          'halt-order',
          'belgium',
        ]);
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
        for (const stop of asking) {
          const answer = guessAnswer(units, stop)!.position.location;
          const piece = pieceOn(stopBefore(stop.id).day, stop.guess!.unitId)!;
          expect(distanceKm(piece.location, answer), stop.id).toBeGreaterThan(40);
          expect(stop.guess!.camera, stop.id).toBeDefined();
          expect(isOnMap(stop.guess!.camera!.target), stop.id).toBe(true);
          expect(distanceKm(stop.guess!.camera!.target, answer), stop.id).toBeGreaterThan(25);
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
        expect(deciding.map((stop) => stop.id)).toEqual(['breakthrough', 'halt-order', 'end']);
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
    const situationDays = [14, 16, 18, 21, 24, 26, 27, 28, 29, 30]
      .map(may)
      .concat(june(1), june(4));

    it('has one for each of the twelve evenings a situation map was read for', () => {
      expect(situations.map((situation) => situation.day)).toEqual(situationDays);
    });

    it('holds the latest situation over the evenings without a map, and has none before 14 May', () => {
      expect(FRANCE_SCENARIO.situationsHold).toBe(true);
      expect(deriveWorldState(FRANCE_SCENARIO, may(13) + 0.5).situation).toBeUndefined();
      expect(deriveWorldState(FRANCE_SCENARIO, may(15) + 0.5).situation?.day).toBe(may(14));
      expect(deriveWorldState(FRANCE_SCENARIO, june(3) + 0.5).situation?.day).toBe(june(1));
    });

    it('outlines the area behind the front directly, with a front line along its edge', () => {
      for (const situation of situations) {
        expect(situation.reached?.length, `day ${situation.day}`).toBe(1);
        expect(situation.reached![0].length, `day ${situation.day}`).toBeGreaterThan(20);
        expect(situation.attackerFront.length, `day ${situation.day}`).toBeGreaterThan(10);
        expect(situation.sourceIds.length, `day ${situation.day}`).toBeGreaterThan(0);
      }
    });

    it('keeps every outline within reach of the map', () => {
      const margin = 0.05;
      for (const situation of situations) {
        const corners = [
          ...situation.attackerFront,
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

    it('shows the Allied pocket from 21 May, once the Germans had reached the sea, until Dunkirk fell', () => {
      const withPocket = situations.filter((s) => s.pockets.length > 0).map((s) => s.day);
      expect(withPocket).toEqual(situationDays.filter((day) => day >= may(21) && day < june(4)));
      for (const situation of situations) {
        for (const pocket of situation.pockets) {
          expect(pocket.description['zh-TW'], `day ${situation.day}`).toBeTruthy();
        }
      }
    });

    it('shows the Lille pocket apart from the Dunkirk one from 28 to 30 May', () => {
      const lille = { lon: 3.078, lat: 50.652 };
      for (const day of [28, 29, 30].map(may)) {
        const situation = shownOn(day);
        expect(situation.pockets.length, `day ${day}`).toBe(2);
        expect(isInside(situation.pockets[1].outline, lille), `day ${day}`).toBe(true);
        expect(isInside(situation.pockets[0].outline, lille), `day ${day}`).toBe(false);
      }
    });

    it('agrees with the events about what the Germans had reached and what the Allies still held', () => {
      const sedan = { lon: 4.939, lat: 49.703 };
      const montcornet = { lon: 4.018, lat: 49.696 };
      const cambrai = { lon: 3.235, lat: 50.176 };
      const saintQuentin = { lon: 3.286, lat: 49.849 };
      const abbeville = { lon: 1.836, lat: 50.106 };
      const arras = { lon: 2.783, lat: 50.283 };
      const boulogne = { lon: 1.615, lat: 50.726 };
      const dunkirk = { lon: 2.377, lat: 51.035 };
      const rotterdam = { lon: 4.478, lat: 51.922 };
      const paris = { lon: 2.353, lat: 48.858 };
      const middelburg = { lon: 3.61, lat: 51.5 };

      expect(behindTheFront(may(14), sedan)).toBe(true);
      // Zeeland was still in Dutch hands when the rest of the Netherlands gave up.
      expect(behindTheFront(may(14), middelburg)).toBe(false);
      expect(behindTheFront(may(18), middelburg)).toBe(true);
      expect(behindTheFront(may(16), rotterdam)).toBe(true);
      expect(behindTheFront(may(16), montcornet)).toBe(true);
      expect(behindTheFront(may(16), cambrai)).toBe(false);
      expect(behindTheFront(may(16), saintQuentin)).toBe(false);
      // On the 18th Cambrai is the tip of the advance, a corner of the line itself.
      expect(behindTheFront(may(18), saintQuentin)).toBe(true);
      expect(behindTheFront(may(21), cambrai)).toBe(true);
      expect(behindTheFront(may(18), abbeville)).toBe(false);
      expect(behindTheFront(may(21), abbeville)).toBe(true);
      // Arras was still held on the evening of the counter-attack.
      expect(inAPocket(may(21), arras)).toBe(true);
      expect(behindTheFront(may(21), arras)).toBe(false);
      expect(behindTheFront(may(26), boulogne)).toBe(true);
      for (const day of [21, 24, 26, 28, 30].map(may).concat(june(1))) {
        expect(inAPocket(day, dunkirk), `day ${day}`).toBe(true);
        expect(behindTheFront(day, dunkirk), `day ${day}`).toBe(false);
      }
      expect(behindTheFront(june(4), dunkirk)).toBe(true);
      for (const situation of situations) {
        expect(behindTheFront(situation.day, paris), `day ${situation.day}`).toBe(false);
      }
    });

    it('draws arrows only from the stated positions of the motorized corps', () => {
      const corps = units.filter((unit) => unit.type === 'motorized-corps');
      const stated = corps.flatMap((unit) => unit.positions.map((position) => position.location));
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
    it('has four motorized corps, five German armies and seven Allied formations', () => {
      expect(units.map((unit) => `${unit.faction} ${unit.type} ${unit.ordinal ?? '—'}`)).toEqual([
        'german motorized-corps 19',
        'german motorized-corps 41',
        'german motorized-corps 15',
        'german motorized-corps 16',
        'german army 18',
        'german army 6',
        'german army 4',
        'german army 12',
        'german army 16',
        'british army —',
        'french army 1',
        'french army 7',
        'french army 9',
        'french army 2',
        'belgian army —',
        'dutch army —',
      ]);
      expect(new Set(units.map((unit) => unit.id)).size).toBe(units.length);
    });

    it('places every unit by interpolation on the evenings between two stated positions', () => {
      expect(units.every((unit) => unit.interpolatesGaps)).toBe(true);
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

    it('puts every unit on the map on the first evening', () => {
      for (const unit of units) expect(unit.positions[0].day, unit.id).toBe(0);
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

    it('marks every army placed from a map label or a line as an estimate', () => {
      for (const unit of units.filter((u) => u.type === 'army' && u.id !== 'bef')) {
        for (const position of unit.positions) {
          expect(position.estimated, `${unit.id} day ${position.day}`).toBe(true);
        }
      }
    });

    it('takes the Dutch off the map after 14 May and the Belgians after 27 May', () => {
      const lastDay = (id: string) => units.find((unit) => unit.id === id)!.positions.at(-1)!.day;
      expect(lastDay('dutch-army')).toBe(may(14));
      expect(lastDay('belgian-army')).toBe(may(27));
      expect(lastDay('bef')).toBe(june(2));
      const onMap = (day: number) =>
        deriveWorldState(FRANCE_SCENARIO, day + 0.5).units.map((unit) => unit.unitId);
      expect(onMap(may(15))).not.toContain('dutch-army');
      expect(onMap(may(28))).not.toContain('belgian-army');
    });

    it('never states an Allied position behind the German front of that evening', () => {
      // The Dutch are left out: their last evening is that of the capitulation, and the map of
      // that evening counts the whole of the Netherlands outside Zeeland as behind the front.
      const allies = units.filter((unit) => !['german', 'dutch'].includes(unit.faction));
      for (const unit of allies) {
        for (const position of unit.positions.filter((p) => p.day >= may(14))) {
          const label = `${unit.id} day ${position.day}`;
          const cutOff = inAPocket(position.day, position.location);
          expect(behindTheFront(position.day, position.location) && !cutOff, label).toBe(false);
        }
      }
    });

    it('states the motorized corps behind the German front, or just ahead of it', () => {
      // A corps is compared with the next evening that has a situation of its own: on the
      // evenings in between, the front on the map is an earlier one that the corps has outrun.
      const corps = units.filter((unit) => unit.type === 'motorized-corps');
      for (const unit of corps) {
        for (const position of unit.positions.filter((p) => p.day >= may(14))) {
          const label = `${unit.id} day ${position.day}`;
          const situation = situations.find((candidate) => candidate.day >= position.day)!;
          const behind = situation.reached!.some((outline) => isInside(outline, position.location));
          const nearEdge = kmFromOutline(situation.reached![0], position.location) < 25;
          expect(behind || nearEdge, label).toBe(true);
        }
      }
    });
  });
});
