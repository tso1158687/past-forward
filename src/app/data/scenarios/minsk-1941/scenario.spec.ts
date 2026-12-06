import { reachedLine } from '../../../core/history/front-situation';
import { eventLastDay } from '../../../core/history/historical-event';
import { distanceKm } from '../../../core/history/movement-arrows';
import { decisionFaults } from '../../../core/history/story-decision';
import { guessAnswer, isFirmAnswer } from '../../../core/history/story-guess';
import { deriveWorldState } from '../../../core/history/world-state';
import { totalDays } from '../../../core/timeline/timeline-state';
import { MINSK_SCENARIO } from './scenario';

/** The area covered by the baked terrain (public/map/terrain.json). */
const MAP_BOUNDS = { west: 19.5, east: 31.5, south: 50.5, north: 56 };

const isOnMap = ({ lon, lat }: { lon: number; lat: number }) =>
  lon >= MAP_BOUNDS.west &&
  lon <= MAP_BOUNDS.east &&
  lat >= MAP_BOUNDS.south &&
  lat <= MAP_BOUNDS.north;

interface Point {
  readonly lon: number;
  readonly lat: number;
}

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

describe('Minsk 1941 scenario', () => {
  const { events, sources, timeRange } = MINSK_SCENARIO;
  const lastCalendarDay = timeRange.endDay - 1;

  it('covers 22 June to 9 July 1941, the 18 days of the Soviet official periodisation', () => {
    expect(MINSK_SCENARIO.epoch).toEqual({ year: 1941, month: 6, day: 22 });
    expect(totalDays(timeRange)).toBe(18);
  });

  it('is marked as researched history, not a demonstration', () => {
    expect(MINSK_SCENARIO.kind).toBe('history');
  });

  it('lists events in chronological order with unique ids', () => {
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
      for (const id of event.sourceIds) expect(sourceIds.has(id), `${event.id} → ${id}`).toBe(true);
    }
  });

  it('has no source that nothing refers to', () => {
    const used = new Set([
      ...events.flatMap((event) => event.sourceIds),
      ...MINSK_SCENARIO.units.flatMap((unit) => unit.positions.flatMap((p) => p.sourceIds)),
      ...MINSK_SCENARIO.situations.flatMap((situation) => situation.sourceIds),
      ...MINSK_SCENARIO.story.flatMap((stop) => stop.sourceIds),
      ...MINSK_SCENARIO.railways.flatMap((railway) => railway.sourceIds),
    ]);
    expect(sources.filter((source) => !used.has(source.id)).map((source) => source.id)).toEqual([]);
  });

  it('explains what is uncertain whenever an event is not fully confirmed', () => {
    for (const event of events.filter((e) => e.certainty !== 'confirmed')) {
      expect(event.certaintyNote?.['zh-TW'], event.id).toBeTruthy();
    }
  });

  it('keeps every place and camera target on the map', () => {
    for (const event of events) {
      for (const place of event.places) expect(isOnMap(place.location), event.id).toBe(true);
      if (event.camera) expect(isOnMap(event.camera.target), event.id).toBe(true);
    }
  });

  it('draws the German–Soviet border of June 1941 as in force and the old Polish–Soviet border as former', () => {
    expect(MINSK_SCENARIO.borders.map(({ id, kind }) => ({ id, kind }))).toEqual([
      { id: 'german-soviet-1941', kind: 'in-force' },
      { id: 'polish-soviet-1939', kind: 'former' },
    ]);
    for (const border of MINSK_SCENARIO.borders) {
      expect(border.name['zh-TW'], border.id).toBeTruthy();
    }
  });

  it('draws only railways a known source shows open before June 1941', () => {
    const { railways } = MINSK_SCENARIO;
    const sourceIds = new Set(sources.map((source) => source.id));
    expect(new Set(railways.map((railway) => railway.id)).size).toBe(railways.length);
    expect(railways.length).toBe(10);
    for (const railway of railways) {
      expect(railway.name['zh-TW'], railway.id).toBeTruthy();
      expect(railway.openedBy, railway.id).toBeLessThan(1941);
      expect(railway.sourceIds.length, railway.id).toBeGreaterThan(0);
      for (const id of railway.sourceIds) expect(sourceIds.has(id), id).toBe(true);
    }
  });

  describe('story', () => {
    const { story, units } = MINSK_SCENARIO;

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
        deriveWorldState(MINSK_SCENARIO, day).units.find((state) => state.unitId === unitId);

      it('are asked before four stops', () => {
        expect(asking.map((stop) => stop.id)).toEqual([
          'grodno-counterattack',
          'vilnius-and-slonim',
          'bialystok-ring',
          'lepel-counterstroke',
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
        expect(deciding.map((stop) => stop.id)).toEqual(['advance-resumes']);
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
    const { situations } = MINSK_SCENARIO;

    it('has one for every evening of the time range, in order', () => {
      expect(situations.map((situation) => situation.day)).toEqual(
        Array.from({ length: lastCalendarDay + 1 }, (_, day) => day),
      );
    });

    it('draws each front from beyond the northern edge of the map to beyond the southern edge', () => {
      for (const { day, attackerFront } of situations) {
        expect(attackerFront.length, `day ${day}`).toBeGreaterThanOrEqual(2);
        expect(attackerFront[0].lat, `day ${day}`).toBeGreaterThanOrEqual(MAP_BOUNDS.north);
        expect(attackerFront.at(-1)!.lat, `day ${day}`).toBeLessThanOrEqual(MAP_BOUNDS.south);
        const latitudes = attackerFront.map((point) => point.lat);
        expect(latitudes, `day ${day}`).toEqual([...latitudes].sort((a, b) => b - a));
      }
    });

    it('keeps every area of Soviet forces on the map, with what the atlas writes in it', () => {
      for (const { day, pockets } of situations) {
        for (const pocket of pockets) {
          expect(pocket.outline.length, `day ${day}`).toBeGreaterThanOrEqual(3);
          expect(pocket.outline.every(isOnMap), `day ${day}`).toBe(true);
          expect(pocket.description['zh-TW'], `day ${day}`).toBeTruthy();
        }
      }
    });

    it('shows Soviet forces behind the front only on the evenings the atlas rings them', () => {
      const withAreas = situations.filter((s) => s.pockets.length > 0).map((s) => s.day);
      // 23, 24 and 27–30 June; 3–7 July.
      expect(withAreas).toEqual([1, 2, 5, 6, 7, 8, 11, 12, 13, 14, 15]);
    });

    it('draws the German arrows the atlas shows, each at least partly on the map', () => {
      expect(situations.reduce((sum, s) => sum + s.arrows.length, 0)).toBe(194);
      for (const { day, arrows } of situations) {
        for (const arrow of arrows) {
          expect(arrow.points.length, `day ${day}`).toBeGreaterThanOrEqual(2);
          expect(arrow.points.some(isOnMap), `day ${day}`).toBe(true);
        }
      }
    });

    it('cites a known source for every evening', () => {
      const sourceIds = new Set(sources.map((source) => source.id));
      for (const situation of situations) {
        expect(situation.sourceIds.length, `day ${situation.day}`).toBeGreaterThan(0);
        for (const id of situation.sourceIds) expect(sourceIds.has(id), id).toBe(true);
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

    it('shades a reach that never moves back west, and is never behind the evening front', () => {
      const latitudes = Array.from({ length: 56 }, (_, i) => MAP_BOUNDS.south + i * 0.1);
      let previous: readonly Point[] = [];
      for (const { day, attackerFront } of situations) {
        const reach = reachedLine(situations, day);
        for (const lat of latitudes) {
          const place = { lon: MAP_BOUNDS.west, lat };
          // The reach lies at or east of every point a line passes through at that latitude.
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

    /*
     * Milestone 5: an event and the shading of the same evening must not contradict each other.
     * Each place an event says the Germans had reached lies behind that evening's front, or ahead
     * of it by no more than the front's stated precision (docs/research/minsk-front-situation.md).
     */
    it('puts every place the Germans reached, by the events, behind the front of that evening', () => {
      const PRECISION_KM = 20;
      const reached: readonly { event: string; day: number; places: readonly string[] }[] = [
        { event: 'neman-bridges', day: 0, places: ['Alytus', 'Merkinė'] },
        { event: 'vilnius', day: 2, places: ['Vilnius'] },
        { event: 'slonim-withdrawal', day: 2, places: ['Slonim'] },
        { event: 'minsk-falls', day: 6, places: ['Minsk'] },
        { event: 'berezina-crossings', day: 7, places: ['Bobruisk'] },
        { event: 'berezina-crossings', day: 9, places: ['Bobruisk', 'Borisov'] },
        { event: 'lepel-counterstroke', day: 14, places: ['Senno'] },
      ];
      for (const { event: id, day, places } of reached) {
        const event = events.find((candidate) => candidate.id === id);
        const front = situations.find((situation) => situation.day === day)?.attackerFront ?? [];
        for (const name of places) {
          const place = event?.places.find((candidate) => candidate.name.en === name);
          if (!place) throw new Error(`${id} has no place "${name}"`);
          expect(kmAheadOf(front, place.location), `${name}, day ${day}`).toBeLessThanOrEqual(
            PRECISION_KM,
          );
        }
      }
      // Where the Dvina was first crossed on 4 July is disputed; one of the two places will do.
      const crossing = events.find((event) => event.id === 'advance-resumes');
      const front = situations.find((situation) => situation.day === 12)?.attackerFront ?? [];
      const nearest = Math.min(
        ...(crossing?.places ?? []).map((place) => kmAheadOf(front, place.location)),
      );
      expect(nearest).toBeLessThanOrEqual(PRECISION_KM);
    });
  });

  describe('units', () => {
    const { units } = MINSK_SCENARIO;
    const unit = (id: string) => units.find((candidate) => candidate.id === id)!;
    const daysOf = (id: string) => unit(id).positions.map((position) => position.day);
    const allDays = Array.from({ length: 18 }, (_, day) => day);

    it('has the five motorized corps, two German armies and four Soviet armies', () => {
      expect(units.filter((u) => u.faction === 'german').map((u) => u.id)).toEqual([
        'xxiv-motorized-corps',
        'xxxxvi-motorized-corps',
        'xxxxvii-motorized-corps',
        'xxxix-motorized-corps',
        'lvii-motorized-corps',
        'german-4th-army',
        'german-9th-army',
      ]);
      expect(units.filter((u) => u.faction === 'soviet').map((u) => u.id)).toEqual([
        'soviet-3rd-army',
        'soviet-10th-army',
        'soviet-4th-army',
        'soviet-13th-army',
      ]);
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

    it('places a motorized corps on every evening it appears on the atlas sheets that were read', () => {
      for (const id of ['xxiv', 'xxxxvii', 'xxxix', 'lvii']) {
        expect(daysOf(`${id}-motorized-corps`), id).toEqual(allDays);
      }
      // Its panzer division was still behind the area read on the first three evenings.
      expect(daysOf('xxxxvi-motorized-corps')).toEqual(allDays.slice(3));
    });

    it('leaves the 9th Army off the map on 6 July, when its headquarters could not be read', () => {
      expect(daysOf('german-4th-army')).toEqual(allDays);
      expect(daysOf('german-9th-army')).toEqual(allDays.filter((day) => day !== 14));
    });

    it('shows a Soviet army only on days with a Soviet-side source', () => {
      expect(daysOf('soviet-3rd-army')).toEqual([0, 5]);
      expect(daysOf('soviet-10th-army')).toEqual([0, 4, 5, 6, 10]);
      expect(daysOf('soviet-4th-army')).toEqual([0, 1, 2, 3, 4, 5, 11]);
      expect(daysOf('soviet-13th-army')).toEqual([6, 8]);
      for (const army of units.filter((u) => u.faction === 'soviet')) {
        const sourceIds = army.positions.flatMap((position) => position.sourceIds);
        expect(sourceIds, army.id).not.toContain('okh-atlas');
      }
    });

    it('never fills the days between two stated positions with a guess', () => {
      expect(units.filter((u) => u.interpolatesGaps).map((u) => u.id)).toEqual([]);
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

    it('gives every unit a type and the number of its designation', () => {
      const symbols = units.map((u) => `${u.faction} ${u.type} ${u.ordinal}`);
      expect(symbols).toEqual([
        'german motorized-corps 24',
        'german motorized-corps 46',
        'german motorized-corps 47',
        'german motorized-corps 39',
        'german motorized-corps 57',
        'german army 4',
        'german army 9',
        'soviet army 3',
        'soviet army 10',
        'soviet army 4',
        'soviet army 13',
      ]);
    });

    it('breaks the movement only where the marker starts to stand for another part of the unit', () => {
      const breaks = units.flatMap((u) =>
        u.positions.filter((p) => p.breaksMovement).map((p) => `${u.id} day ${p.day}`),
      );
      expect(breaks).toEqual([
        'lvii-motorized-corps day 6',
        'soviet-4th-army day 3',
        'soviet-4th-army day 4',
      ]);
    });

    it('moves the LVII Motorized Corps marker back west on 28 June, as the atlas attribution implies', () => {
      const [before, after] = [5, 6].map((day) =>
        unit('lvii-motorized-corps').positions.find((position) => position.day === day)!,
      );
      expect(before.description['zh-TW']).toContain('第 12 裝甲師');
      expect(after.description['zh-TW']).toContain('第 19 裝甲師');
      expect(after.location.lon).toBeLessThan(before.location.lon - 1);
    });
  });
});
