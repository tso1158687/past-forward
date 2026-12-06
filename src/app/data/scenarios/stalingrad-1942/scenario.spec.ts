import { situationOn } from '../../../core/history/front-situation';
import { eventLastDay } from '../../../core/history/historical-event';
import { distanceKm } from '../../../core/history/movement-arrows';
import { decisionFaults } from '../../../core/history/story-decision';
import { guessAnswer, isFirmAnswer } from '../../../core/history/story-guess';
import { deriveWorldState } from '../../../core/history/world-state';
import { totalDays } from '../../../core/timeline/timeline-state';
import { STALINGRAD_CHAPTER } from './chapter';
import { STALINGRAD_CITIES } from './cities';
import { GERMAN_FORMATIONS } from './german-units';
import { STALINGRAD_SCENARIO } from './scenario';
import { aug, dec, feb, jan, jul, nov, oct, sep } from './unit-positions';

/** The area covered by the baked terrain (public/map/stalingrad-1942/terrain.json). */
const MAP_BOUNDS = { west: 39.4, east: 46, south: 47, north: 50.7 };
/** The map is drawn this much larger than a campaign-sized one, so distances that matter shrink. */
const MAP_SCALE = STALINGRAD_CHAPTER.mapScale ?? 1;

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
  const city = STALINGRAD_CITIES.find((candidate) => candidate.id === cityId);
  if (!city) throw new Error(`Unknown place "${cityId}"`);
  return city.location;
};

describe('Stalingrad 1942 scenario', () => {
  const { events, sources, timeRange, situations, units, story } = STALINGRAD_SCENARIO;
  const lastCalendarDay = timeRange.endDay - 1;
  /** The situation the map shows on a day: that evening's, or the latest earlier one. */
  const shownOn = (day: number) => situationOn(situations, day, true)!;
  const heldOn = (day: number, place: Point) =>
    shownOn(day).reached!.some((outline) => isInside(outline, place));

  it('covers 17 July 1942 to 2 February 1943, the 201 days from the upper Chir to the last message', () => {
    expect(STALINGRAD_SCENARIO.epoch).toEqual({ year: 1942, month: 7, day: 17 });
    expect(totalDays(timeRange)).toBe(201);
    expect(jul(17)).toBe(0);
    expect(aug(1)).toBe(jul(31) + 1);
    expect(sep(1)).toBe(aug(31) + 1);
    expect(oct(1)).toBe(sep(30) + 1);
    expect(nov(1)).toBe(oct(31) + 1);
    expect(dec(1)).toBe(nov(30) + 1);
    expect(jan(1)).toBe(dec(31) + 1);
    expect(feb(1)).toBe(jan(31) + 1);
    expect(feb(2)).toBe(lastCalendarDay);
  });

  it('is marked as researched history, with the Germans as the side on the offensive', () => {
    expect(STALINGRAD_SCENARIO.kind).toBe('history');
    expect(STALINGRAD_SCENARIO.attacker).toBe('german');
  });

  describe('events', () => {
    it('has forty-seven events in chronological order with unique ids', () => {
      expect(events.length).toBe(47);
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

    it('never marks as confirmed an event that rests only on reference works', () => {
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
      ...STALINGRAD_SCENARIO.railways.flatMap((railway) => railway.sourceIds),
    ]);
    expect(sources.filter((source) => !used.has(source.id)).map((source) => source.id)).toEqual([]);
    expect(new Set(sources.map((source) => source.id)).size).toBe(sources.length);
  });

  it('draws no border: the fighting was far inside the Soviet Union', () => {
    expect(STALINGRAD_SCENARIO.borders).toEqual([]);
  });

  it('draws only railways a known source shows open before 1942', () => {
    const sourceIds = new Set(sources.map((source) => source.id));
    expect(STALINGRAD_SCENARIO.railways.map((railway) => railway.id)).toEqual([
      'stalingrad-likhaya',
      'stalingrad-povorino',
      'stalingrad-tikhoretskaya',
      'rossosh-likhaya',
    ]);
    for (const railway of STALINGRAD_SCENARIO.railways) {
      expect(railway.openedBy, railway.id).toBeLessThan(1942);
      expect(railway.sourceIds.length, railway.id).toBeGreaterThan(0);
      for (const id of railway.sourceIds) expect(sourceIds.has(id), railway.id).toBe(true);
    }
  });

  describe('cities', () => {
    it('has unique ids, all on the map, each with which side held it on 17 July 1942', () => {
      expect(new Set(STALINGRAD_CITIES.map((city) => city.id)).size).toBe(STALINGRAD_CITIES.length);
      for (const city of STALINGRAD_CITIES) {
        expect(isOnMap(city.location), city.id).toBe(true);
        expect(city.period.heldBy['zh-TW'], city.id).toBeTruthy();
        expect(city.period.atlasSpelling, city.id).toBeUndefined();
      }
    });

    it('gives every place an official name of the time', () => {
      for (const { id, period } of STALINGRAD_CITIES) {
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
        deriveWorldState(STALINGRAD_SCENARIO, day).units.find((state) => state.unitId === unitId);

      it('are asked before three stops', () => {
        expect(asking.map((stop) => stop.id)).toEqual(['don-crossing', 'kalach-bridge', 'aksay']);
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
        expect(deciding.map((stop) => stop.id)).toEqual(['hold-or-break-out', 'myshkova']);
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
      jul(17),
      jul(25),
      aug(19),
      sep(3),
      nov(18),
      nov(19),
      nov(28),
      dec(12),
      dec(24),
      jan(9),
      jan(12),
      jan(17),
      jan(19),
      jan(22),
    ];
    /** The evening of the first day of the Soviet counter-offensive, for which no map was found. */
    const blankDay = nov(19);
    const drawn = situations.filter((situation) => situation.day !== blankDay);

    it('has one for each of the fourteen evenings listed in the research notes', () => {
      expect(situations.map((situation) => situation.day)).toEqual(situationDays);
    });

    it('holds the latest situation over the evenings without one of their own', () => {
      expect(STALINGRAD_SCENARIO.situationsHold).toBe(true);
      expect(deriveWorldState(STALINGRAD_SCENARIO, aug(10) + 0.5).situation?.day).toBe(jul(25));
      expect(deriveWorldState(STALINGRAD_SCENARIO, oct(15) + 0.5).situation?.day).toBe(sep(3));
      expect(deriveWorldState(STALINGRAD_SCENARIO, feb(2) + 0.5).situation?.day).toBe(jan(22));
    });

    it('draws nothing from 19 to 27 November, the days no map read shows a front for', () => {
      for (const day of [nov(19), nov(23), nov(27)]) {
        const shown = shownOn(day);
        expect(shown.day, `day ${day}`).toBe(blankDay);
        expect(shown.attackerFront, `day ${day}`).toEqual([]);
        expect(shown.reached, `day ${day}`).toEqual([]);
        expect(shown.sourceIds, `day ${day}`).toEqual([]);
      }
    });

    it('outlines the area the Germans held on every other evening, with a front line along its edge', () => {
      for (const situation of drawn) {
        const label = `day ${situation.day}`;
        expect(situation.reached?.length, label).toBeGreaterThan(0);
        for (const outline of situation.reached!) expect(outline.length, label).toBeGreaterThan(3);
        expect(situation.attackerFront.length, label).toBeGreaterThan(2);
        expect(situation.sourceIds.length, label).toBeGreaterThan(0);
      }
    });

    it('shows the encircled army as a second German-held area, from 28 November to 19 January', () => {
      // The pocket is ground the attacker of the chapter holds, so it is an area and not a
      // `pocket`, which the map would draw as a surrounded defender.
      const areasOn = (day: number) => shownOn(day).reached!.length;
      expect(areasOn(nov(18))).toBe(1);
      for (const day of [nov(28), dec(12), dec(24), jan(9), jan(12), jan(17), jan(19), jan(21)])
        expect(areasOn(day), `day ${day}`).toBe(2);
      // No map read shows the ring after 17 January; from the 22nd it is not drawn.
      expect(areasOn(jan(22))).toBe(1);
      for (const situation of situations) expect(situation.pockets).toEqual([]);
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

    it('agrees with the events about what the Germans had taken, and when', () => {
      const takenBetween = (place: Point, before: number, by: number, label: string) => {
        expect(heldOn(before, place), `${label} before`).toBe(false);
        expect(heldOn(by, place), `${label} after`).toBe(true);
      };

      // The bridgehead west of the Don, from Kalach to Nizhne-Chirskaya, was cleared from 7 August.
      takenBetween(placeOf('nizhnechirskaya'), jul(25), aug(19), 'Nizhne-Chirskaya');
      // LI Corps crossed the Don at Vertyachiy on 21 August.
      takenBetween(placeOf('vertyachiy'), aug(19), sep(3), 'Vertyachiy');
      // Gumrak station fell on 4 September; the evening of the 3rd still shows it held.
      takenBetween(placeOf('gumrak'), sep(3), nov(18), 'Gumrak');
      takenBetween(placeOf('kotelnikovo'), jul(25), aug(19), 'Kotelnikovo');
    });

    it('agrees with the events about what the Germans had lost, and when', () => {
      const lostBetween = (place: Point, before: number, by: number, label: string) => {
        expect(heldOn(before, place), `${label} before`).toBe(true);
        expect(heldOn(by, place), `${label} after`).toBe(false);
      };

      // The Soviet armies broke through at Kletskaya on 19 November and met at Kalach on the 23rd.
      lostBetween(placeOf('kletskaya'), nov(18), nov(28), 'Kletskaya');
      lostBetween(placeOf('kalach'), nov(18), nov(28), 'Kalach');
      // Kotelnikovo was retaken on 29 December.
      lostBetween(placeOf('kotelnikovo'), dec(24), jan(9), 'Kotelnikovo');
      // Pitomnik airfield was lost on 16 January.
      lostBetween(placeOf('pitomnik'), jan(12), jan(17), 'Pitomnik');
    });

    it('keeps the encircled army around Gumrak and the city, and the ground east of the Volga Soviet', () => {
      for (const day of [nov(28), dec(12), dec(24), jan(9), jan(12), jan(17)]) {
        for (const id of ['gumrak', 'mamayev', 'central-station', 'tractor'])
          expect(heldOn(day, placeOf(id)), `${id} day ${day}`).toBe(true);
      }
      const eastOfTheVolga = { lon: 45.2, lat: 48.7 };
      for (const situation of drawn) {
        const label = `day ${situation.day}`;
        expect(heldOn(situation.day, eastOfTheVolga), label).toBe(false);
        expect(heldOn(situation.day, placeOf('kamyshin')), label).toBe(false);
        expect(heldOn(situation.day, placeOf('frolovo')), label).toBe(false);
      }
    });

    it('draws arrows only between stated positions of the German armies and corps', () => {
      const stated = GERMAN_FORMATIONS.flatMap((unit) =>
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
    const german = units.filter((unit) => unit.faction === 'german');
    const soviet = units.filter((unit) => unit.faction === 'soviet');

    it('has seven German formations, twelve Soviet ones, a Romanian army and an Italian one', () => {
      expect(units.map((unit) => `${unit.faction} ${unit.type} ${unit.ordinal ?? '—'}`)).toEqual([
        'german army 6',
        'german motorized-corps 14',
        'german corps 51',
        'german corps 11',
        'german army 4',
        'german motorized-corps 48',
        'german motorized-corps 57',
        'soviet army 62',
        'soviet army 1',
        'soviet army 1',
        'soviet army 5',
        'soviet army 21',
        'soviet army 65',
        'soviet army 51',
        'soviet army 57',
        'soviet army 2',
        'soviet motorized-corps 4',
        'soviet motorized-corps 26',
        'soviet division 13',
        'romanian army 3',
        'italian army 8',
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

    it('rests every position on the two official histories', () => {
      const histories = new Set([
        'ziemke-bauer-moscow-to-stalingrad',
        'ziemke-stalingrad-to-berlin',
      ]);
      for (const { id, positions } of units) {
        for (const position of positions) {
          for (const sourceId of position.sourceIds)
            expect(histories.has(sourceId), `${id} day ${position.day}`).toBe(true);
        }
      }
    });

    it('never lets a Soviet piece wait or drift deep inside ground the Germans held', () => {
      // Every day is checked, not only the stated ones: a piece that waits or is interpolated
      // between two stated positions is on the map on those days too. A piece is compared with
      // the outline shown that evening and with the next one drawn: in the summer the first is
      // the one it stands in front of, in the winter the second is the one it has pushed back.
      // The two pieces in the city are left out: the maps the outlines were read from are too
      // small to show the strip along the Volga that the 62nd Army held.
      const inTheCity = new Set(['su-62a', 'su-13gd']);
      const checked = new Set(
        soviet.filter((unit) => !inTheCity.has(unit.id)).map((unit) => unit.id),
      );
      const deepInside = (outlines: readonly (readonly Point[])[], place: Point) =>
        outlines.some((outline) => isInside(outline, place)) &&
        kmFromOutlines(outlines, place) > 25;
      for (let day = timeRange.startDay; day <= lastCalendarDay; day++) {
        const next = situations.find((candidate) => candidate.day > day) ?? situations.at(-1)!;
        const shown = deriveWorldState(STALINGRAD_SCENARIO, day + 0.5).units;
        for (const { unitId, location } of shown.filter((state) => checked.has(state.unitId))) {
          const overrun =
            deepInside(shownOn(day).reached!, location) && deepInside(next.reached!, location);
          expect(overrun, `${unitId} day ${day}`).toBe(false);
        }
      }
    });

    it('states the German formations inside the area held, or near its edge', () => {
      // A formation is compared with the next evening that has an outline: on the evenings in
      // between, the front on the map is an earlier one that it has outrun. After 19 January the
      // ring is no longer drawn, so the formations in the city are compared with the last ring.
      const outlined = situations.filter((situation) => situation.reached!.length > 0);
      const lastRing = situations.find((situation) => situation.day === jan(19))!;
      for (const unit of german) {
        for (const position of unit.positions) {
          const label = `${unit.id} day ${position.day}`;
          const situation =
            position.day > lastRing.day
              ? lastRing
              : outlined.find((candidate) => candidate.day >= position.day)!;
          const inside = situation.reached!.some((outline) => isInside(outline, position.location));
          const nearEdge = kmFromOutlines(situation.reached!, position.location) < 25;
          expect(inside || nearEdge, label).toBe(true);
        }
      }
    });
  });
});
