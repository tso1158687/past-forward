import { reachedLine, situationOn } from '../../../core/history/front-situation';
import { eventLastDay } from '../../../core/history/historical-event';
import { distanceKm } from '../../../core/history/movement-arrows';
import { decisionFaults } from '../../../core/history/story-decision';
import { guessAnswer, isFirmAnswer } from '../../../core/history/story-guess';
import { deriveWorldState } from '../../../core/history/world-state';
import { totalDays } from '../../../core/timeline/timeline-state';
import { VYAZMA_CITIES } from './cities';
import { VYAZMA_SCENARIO } from './scenario';
import { oct, sept } from './unit-positions';

/** The area covered by the baked terrain (public/map/vyazma-1941/terrain.json). */
const MAP_BOUNDS = { west: 30, east: 40, south: 51, north: 57.2 };

interface Point {
  readonly lon: number;
  readonly lat: number;
}

const isOnMap = ({ lon, lat }: Point) =>
  lon >= MAP_BOUNDS.west &&
  lon <= MAP_BOUNDS.east &&
  lat >= MAP_BOUNDS.south &&
  lat <= MAP_BOUNDS.north;

/**
 * How far east of a north-to-south front line a place lies, in kilometres; negative when it is
 * behind the line. Where the line crosses the place's latitude more than once, its easternmost
 * crossing counts, as the shading west of the line covers everything up to it.
 */
function kmAheadOf(front: readonly Point[], place: Point): number {
  let lineLon = -Infinity;
  for (let i = 1; i < front.length; i++) {
    const [a, b] = [front[i - 1], front[i]];
    if (a.lat === b.lat || (a.lat - place.lat) * (b.lat - place.lat) > 0) continue;
    lineLon = Math.max(lineLon, a.lon + ((place.lat - a.lat) / (b.lat - a.lat)) * (b.lon - a.lon));
  }
  return (place.lon - lineLon) * 111.32 * Math.cos((place.lat * Math.PI) / 180);
}

/**
 * How far a place lies outside the land west of a front line, in kilometres: zero when it is
 * behind the line, otherwise its distance to the nearest stretch of the line. Unlike kmAheadOf this
 * does not grow where the line turns back west below a narrow thrust.
 */
function kmOutside(front: readonly Point[], place: Point): number {
  if (kmAheadOf(front, place) <= 0) return 0;
  let nearest = Infinity;
  for (let i = 1; i < front.length; i++) {
    const [a, b] = [front[i - 1], front[i]];
    for (let step = 0; step <= 20; step++) {
      const t = step / 20;
      const point = { lon: a.lon + t * (b.lon - a.lon), lat: a.lat + t * (b.lat - a.lat) };
      nearest = Math.min(nearest, distanceKm(point, place));
    }
  }
  return nearest;
}

/** The nine evenings the atlas has a sheet for. */
const ATLAS_EVENINGS = [sept(30), ...[1, 2, 4, 6, 7, 9, 13, 16].map(oct)];

describe('Vyazma 1941 scenario', () => {
  const { events, sources, timeRange, situations, units, story } = VYAZMA_SCENARIO;
  const lastCalendarDay = timeRange.endDay - 1;
  const frontOn = (day: number) => situations.find((s) => s.day === day)!.attackerFront;

  it('covers 30 September to 16 October 1941, 17 days', () => {
    expect(VYAZMA_SCENARIO.epoch).toEqual({ year: 1941, month: 9, day: 30 });
    expect(totalDays(timeRange)).toBe(17);
    expect(sept(30)).toBe(0);
    expect(oct(16)).toBe(lastCalendarDay);
  });

  it('is marked as researched history, not a demonstration', () => {
    expect(VYAZMA_SCENARIO.kind).toBe('history');
  });

  describe('events', () => {
    it('has nineteen events in chronological order with unique ids', () => {
      expect(events.length).toBe(19);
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

    it('marks as reported or disputed every event that rests on encyclopedias and the atlas alone', () => {
      // The atlas shows who stood where on an evening; it does not date the fall of a town.
      const kindOf = new Map(sources.map((source) => [source.id, source.kind]));
      for (const event of events) {
        const texts = event.sourceIds.filter(
          (id) => id !== 'okh-atlas' && ['primary', 'official-history'].includes(kindOf.get(id)!),
        );
        if (texts.length === 0) expect(event.certainty, event.id).not.toBe('confirmed');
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
      ...VYAZMA_SCENARIO.railways.flatMap((railway) => railway.sourceIds),
    ]);
    expect(sources.filter((source) => !used.has(source.id)).map((source) => source.id)).toEqual([]);
    expect(new Set(sources.map((source) => source.id)).size).toBe(sources.length);
  });

  it('draws no state border, only the Mozhaisk line as a defence line', () => {
    expect(VYAZMA_SCENARIO.borders.map((border) => `${border.id} ${border.kind}`)).toEqual([
      'mozhaisk-line defence-line',
    ]);
  });

  it('draws thirteen railways, each shown open before October 1941 by a known source', () => {
    const sourceIds = new Set(sources.map((source) => source.id));
    expect(VYAZMA_SCENARIO.railways.length).toBe(13);
    for (const railway of VYAZMA_SCENARIO.railways) {
      expect(railway.openedBy, railway.id).toBeLessThan(1941);
      expect(railway.sourceIds.length, railway.id).toBeGreaterThan(0);
      for (const id of railway.sourceIds) expect(sourceIds.has(id), railway.id).toBe(true);
    }
  });

  describe('cities', () => {
    it('has 62 with unique ids, all on the map, each with who held it on 30 September 1941', () => {
      expect(VYAZMA_CITIES.length).toBe(62);
      expect(new Set(VYAZMA_CITIES.map((city) => city.id)).size).toBe(VYAZMA_CITIES.length);
      for (const city of VYAZMA_CITIES) {
        expect(isOnMap(city.location), city.id).toBe(true);
        expect(city.period.heldBy['zh-TW'], city.id).toContain('蘇聯');
        expect(city.period.heldBy.en, city.id).toContain('Soviet Union');
      }
    });

    it('gives every place an official name of the time, in Russian', () => {
      for (const { id, period } of VYAZMA_CITIES) {
        expect(period.officialNames.length, id).toBeGreaterThan(0);
        for (const official of period.officialNames) {
          expect(official.name, id).toMatch(/[А-Яа-яЁё]/);
          expect(official.lang, id).toBe('ru');
        }
      }
    });

    it('shows Kalinin and Gzhatsk under the names of the time', () => {
      const nameOf = (id: string) => VYAZMA_CITIES.find((city) => city.id === id)?.name['zh-TW'];
      expect(nameOf('kalinin')).toBe('加里寧（今特維爾）');
      expect(nameOf('gzhatsk')).toBe('格扎茨克');
    });

    it('stands where the events put the same towns', () => {
      const cityAt = new Map(VYAZMA_CITIES.map((city) => [city.name.en, city.location]));
      for (const event of events) {
        for (const place of event.places) {
          const city = cityAt.get(place.name.en ?? '');
          if (city) expect(distanceKm(city, place.location), place.name.en).toBeLessThan(1);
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

    it('tells about every event exactly once, never before the event has begun', () => {
      for (const event of events) {
        const stops = story.filter((stop) => stop.eventIds.includes(event.id));
        expect(stops.length, event.id).toBe(1);
        expect(stops[0].day, event.id).toBeGreaterThanOrEqual(event.startDay);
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
        deriveWorldState(VYAZMA_SCENARIO, day).units.find((state) => state.unitId === unitId);

      it('are asked before two stops', () => {
        expect(asking.map((stop) => stop.id)).toEqual(['typhoon', 'north-turn']);
      });

      it('each have as their answer a position read first-hand and pinned to a place', () => {
        for (const stop of asking) {
          const answer = guessAnswer(units, stop);
          expect(answer, stop.id).toBeDefined();
          expect(isFirmAnswer(answer!.position), stop.id).toBe(true);
        }
      });

      it('are each answered on an evening the atlas has a sheet for', () => {
        for (const stop of asking) expect(ATLAS_EVENINGS, stop.id).toContain(stop.day);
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

      it('are put on the stop listed in the research notes', () => {
        expect(deciding.map((stop) => stop.id)).toEqual(['withdrawal']);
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

      it('say so on screen when no source read for the chapter records a course', () => {
        for (const stop of deciding) {
          for (const option of stop.decision!.options.filter((o) => o.standing === 'unrecorded'))
            expect(option.note['zh-TW'], option.id).toContain('讀過的來源裡沒有人這樣提出');
        }
      });
    });
  });

  describe('front situations', () => {
    it('has one for each of the nine evenings the atlas has a sheet for', () => {
      expect(situations.map((situation) => situation.day)).toEqual(ATLAS_EVENINGS);
    });

    it('holds the latest sheet over the evenings without one', () => {
      expect(VYAZMA_SCENARIO.situationsHold).toBe(true);
      expect(deriveWorldState(VYAZMA_SCENARIO, oct(3) + 0.5).situation?.day).toBe(oct(2));
      expect(deriveWorldState(VYAZMA_SCENARIO, oct(12) + 0.5).situation?.day).toBe(oct(9));
      expect(deriveWorldState(VYAZMA_SCENARIO, oct(15) + 0.5).situation?.day).toBe(oct(13));
      expect(situationOn(situations, oct(16), true)?.day).toBe(oct(16));
    });

    it('draws each front from beyond the northern edge of the map to beyond the southern edge', () => {
      for (const { day, attackerFront, reached } of situations) {
        expect(reached, `day ${day}`).toBeUndefined();
        expect(attackerFront.length, `day ${day}`).toBeGreaterThan(10);
        expect(attackerFront[0].lat, `day ${day}`).toBeGreaterThanOrEqual(MAP_BOUNDS.north);
        expect(attackerFront.at(-1)!.lat, `day ${day}`).toBeLessThanOrEqual(MAP_BOUNDS.south);
      }
    });

    it('runs every front from north to south without turning back', () => {
      for (const { day, attackerFront } of situations) {
        for (let i = 1; i < attackerFront.length; i++) {
          expect(attackerFront[i].lat, `day ${day}, point ${i}`).toBeLessThan(
            attackerFront[i - 1].lat,
          );
        }
      }
    });

    it('keeps every front between the western and eastern edges of the map', () => {
      for (const { day, attackerFront } of situations) {
        for (const point of attackerFront) {
          expect(point.lon, `day ${day}`).toBeGreaterThan(MAP_BOUNDS.west);
          expect(point.lon, `day ${day}`).toBeLessThan(MAP_BOUNDS.east);
        }
      }
    });

    it('shades a reach that never moves back west, and is never behind the evening front', () => {
      const latitudes = Array.from({ length: 62 }, (_, i) => MAP_BOUNDS.south + 0.05 + i * 0.1);
      let previous: readonly Point[] = [];
      for (const { day, attackerFront } of situations) {
        const reach = reachedLine(situations, day);
        for (const lat of latitudes) {
          const place = { lon: MAP_BOUNDS.west, lat };
          expect(kmAheadOf(reach, place), `day ${day}, ${lat}°N`).toBeLessThanOrEqual(
            kmAheadOf(attackerFront, place) + 1e-6,
          );
          if (previous.length > 0) {
            expect(kmAheadOf(reach, place), `day ${day}, ${lat}°N`).toBeLessThanOrEqual(
              kmAheadOf(previous, place) + 1e-6,
            );
          }
        }
        previous = reach;
      }
    });

    it('rings Soviet forces only on the three evenings the atlas closes a ring round them', () => {
      const rings = situations
        .filter((s) => s.pockets.length > 0)
        .map((s) => [s.day, s.pockets.length]);
      // One ring west of Vyazma on 7 October; two near Bryansk on 13 and 16 October.
      expect(rings).toEqual([
        [oct(7), 1],
        [oct(13), 2],
        [oct(16), 2],
      ]);
    });

    it('keeps every ring on the map and behind the front, with what the atlas writes of it', () => {
      for (const { day, pockets, attackerFront } of situations) {
        for (const pocket of pockets) {
          expect(pocket.outline.length, `day ${day}`).toBeGreaterThanOrEqual(3);
          expect(pocket.outline.every(isOnMap), `day ${day}`).toBe(true);
          const lon = pocket.outline.reduce((sum, p) => sum + p.lon, 0) / pocket.outline.length;
          const lat = pocket.outline.reduce((sum, p) => sum + p.lat, 0) / pocket.outline.length;
          expect(kmAheadOf(attackerFront, { lon, lat }), `day ${day}`).toBeLessThan(0);
          expect(pocket.description['zh-TW'], `day ${day}`).toMatch(/圖集/);
          expect(pocket.description.en, `day ${day}`).toBeTruthy();
        }
      }
    });

    it('puts the Vyazma ring west of Vyazma and the Bryansk rings south and east of Bryansk', () => {
      const centreOf = (outline: readonly Point[]) => ({
        lon: outline.reduce((sum, p) => sum + p.lon, 0) / outline.length,
        lat: outline.reduce((sum, p) => sum + p.lat, 0) / outline.length,
      });
      const vyazma = { lon: 34.285, lat: 55.21 };
      const bryansk = { lon: 34.367, lat: 53.25 };
      const ring = centreOf(situations.find((s) => s.day === oct(7))!.pockets[0].outline);
      expect(ring.lon).toBeLessThan(vyazma.lon);
      expect(distanceKm(ring, vyazma)).toBeLessThan(80);
      for (const day of [oct(13), oct(16)]) {
        const centres = situations
          .find((s) => s.day === day)!
          .pockets.map((p) => centreOf(p.outline));
        const southWest = centres.filter((c) => c.lat < bryansk.lat && c.lon < bryansk.lon + 0.2);
        const northEast = centres.filter((c) => c.lat > bryansk.lat && c.lon > bryansk.lon);
        expect(southWest.length, `day ${day}`).toBe(1);
        expect(northEast.length, `day ${day}`).toBe(1);
      }
    });

    it('cites the atlas for every evening', () => {
      for (const situation of situations) expect(situation.sourceIds).toEqual(['okh-atlas']);
    });

    /*
     * An event and the shading of the same evening must not contradict each other. Each town the
     * atlas shows German troops in, by the events, lies behind that evening's front, or outside
     * it by no more than the reading's precision (docs/research/vyazma-front-situation.md).
     */
    it('puts every town the events say the atlas shows the Germans in behind the front of that evening', () => {
      const PRECISION_KM = 20;
      const reached: readonly { event: string; day: number; place: string }[] = [
        { event: 'guderian-attacks', day: oct(1), place: 'Sevsk' },
        { event: 'orel', day: oct(4), place: 'Oryol' },
        { event: 'southern-breakthrough', day: oct(4), place: 'Mosalsk' },
        { event: 'southern-breakthrough', day: oct(6), place: 'Yukhnov' },
        { event: 'bryansk-falls', day: oct(6), place: 'Karachev' },
        { event: 'vyazma-pocket', day: oct(7), place: 'Vyazma' },
        { event: 'gzhatsk', day: oct(9), place: 'Gzhatsk (now Gagarin)' },
        { event: 'kaluga', day: oct(13), place: 'Kaluga' },
        { event: 'mtsensk', day: oct(13), place: 'Mtsensk' },
        { event: 'kalinin', day: oct(16), place: 'Kalinin (now Tver)' },
      ];
      for (const { event: id, day, place: name } of reached) {
        const place = events.find((e) => e.id === id)?.places.find((p) => p.name.en === name);
        if (!place) throw new Error(`${id} has no place "${name}"`);
        expect(kmOutside(frontOn(day), place.location), `${name}, day ${day}`).toBeLessThanOrEqual(
          PRECISION_KM,
        );
      }
    });

    it('leaves ahead of the front what the events say the Germans had not yet reached', () => {
      const placeOf = (eventId: string, name: string) =>
        events.find((e) => e.id === eventId)!.places.find((p) => p.name.en === name)!.location;
      const moscow = placeOf('moscow-evacuation', 'Moscow');
      for (const { day, attackerFront } of situations)
        expect(kmAheadOf(attackerFront, moscow), `day ${day}`).toBeGreaterThan(60);
      expect(kmAheadOf(frontOn(oct(2)), placeOf('orel', 'Oryol'))).toBeGreaterThan(0);
      // The sheet of 6 October already has a German symbol at Vyazma; that of 4 October has none.
      expect(kmAheadOf(frontOn(oct(4)), placeOf('vyazma-pocket', 'Vyazma'))).toBeGreaterThan(0);
      expect(
        kmAheadOf(frontOn(oct(7)), placeOf('gzhatsk', 'Gzhatsk (now Gagarin)')),
      ).toBeGreaterThan(0);
      expect(kmAheadOf(frontOn(oct(9)), placeOf('mtsensk', 'Mtsensk'))).toBeGreaterThan(0);
      expect(kmAheadOf(frontOn(oct(9)), placeOf('kaluga', 'Kaluga'))).toBeGreaterThan(0);
      expect(kmAheadOf(frontOn(oct(9)), placeOf('kalinin', 'Kalinin (now Tver)'))).toBeGreaterThan(
        0,
      );
      // Mozhaisk is still ahead of the last sheet; so is Tula, on every sheet.
      const cityAt = (id: string) => VYAZMA_CITIES.find((city) => city.id === id)!.location;
      expect(kmAheadOf(frontOn(oct(16)), cityAt('mozhaysk'))).toBeGreaterThan(0);
      for (const { day, attackerFront } of situations)
        expect(kmAheadOf(attackerFront, cityAt('tula')), `day ${day}`).toBeGreaterThan(0);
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
      expect(situations[0].arrows).toEqual([]);
      expect(situations.flatMap((situation) => situation.arrows).length).toBeGreaterThan(30);
    });
  });

  describe('units', () => {
    it('has the eight motorized corps and the three infantry armies of Army Group Centre, and no Soviet unit', () => {
      expect(units.map((unit) => `${unit.faction} ${unit.type} ${unit.ordinal ?? '—'}`)).toEqual([
        'german motorized-corps 24',
        'german motorized-corps 47',
        'german motorized-corps 48',
        'german motorized-corps 40',
        'german motorized-corps 46',
        'german motorized-corps 57',
        'german motorized-corps 41',
        'german motorized-corps 56',
        'german army 9',
        'german army 4',
        'german army 2',
      ]);
      expect(new Set(units.map((unit) => unit.id)).size).toBe(units.length);
    });

    it('places every unit by interpolation on the evenings between two sheets', () => {
      expect(units.every((unit) => unit.interpolatesGaps)).toBe(true);
    });

    it('states a position for every unit on each of the nine evenings of the atlas, and on no other', () => {
      for (const { id, positions } of units)
        expect(
          positions.map((position) => position.day),
          id,
        ).toEqual(ATLAS_EVENINGS);
    });

    it('backs every position with the atlas and keeps it on the map', () => {
      for (const { id, positions } of units) {
        for (const position of positions) {
          const label = `${id} day ${position.day}`;
          expect(position.sourceIds, label).toEqual(['okh-atlas']);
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

    it('breaks the trail only where the marker changes to another division', () => {
      const broken = units.flatMap((unit) =>
        unit.positions.filter((p) => p.breaksMovement).map((p) => `${unit.id} ${p.day}`),
      );
      expect(broken).toEqual([`lvi-motorized-corps ${oct(13)}`, `lvi-motorized-corps ${oct(16)}`]);
    });

    it('states the motorized corps behind the front of the same evening, or just ahead of it', () => {
      // The line joins the foremost symbols of all arms; a corps marker is one of them or stands
      // behind them. The allowance is the precision of the two readings.
      const PRECISION_KM = 20;
      for (const unit of units.filter((u) => u.type === 'motorized-corps')) {
        for (const position of unit.positions) {
          const label = `${unit.id} day ${position.day}`;
          expect(kmAheadOf(frontOn(position.day), position.location), label).toBeLessThanOrEqual(
            PRECISION_KM,
          );
        }
      }
    });

    it('keeps every army headquarters behind the front of the same evening', () => {
      for (const unit of units.filter((u) => u.type === 'army')) {
        for (const position of unit.positions) {
          const label = `${unit.id} day ${position.day}`;
          expect(kmAheadOf(frontOn(position.day), position.location), label).toBeLessThan(0);
        }
      }
    });

    it('moves no corps further than a motorized formation could go between two sheets', () => {
      // The two longest steps are both between positions read first-hand: the 4th Panzer Division
      // from Sevsk to Kromy on 2 October (113 km), and the marker of LVII Corps passing from the
      // 20th Panzer Division to the 3rd Motorized Division on 7 October (103 km). A larger step
      // means a wrong reading.
      for (const unit of units.filter((u) => u.type === 'motorized-corps')) {
        for (let i = 1; i < unit.positions.length; i++) {
          const [from, to] = [unit.positions[i - 1], unit.positions[i]];
          if (to.breaksMovement) continue;
          const perDay = distanceKm(from.location, to.location) / (to.day - from.day);
          expect(perDay, `${unit.id} day ${to.day}`).toBeLessThan(120);
        }
      }
    });
  });
});
