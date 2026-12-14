import { Component, input, output } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { GeographicLocation } from './core/geo/geo-types';
import { HistoricalBorder } from './core/history/scenario';
import { City } from './data/map/city';
import { FRANCE_CHAPTER } from './data/scenarios/france-1940/chapter';
import { NANJING_CHAPTER } from './data/scenarios/nanjing-1937/chapter';
import { NORMANDY_CHAPTER } from './data/scenarios/normandy-1944/chapter';
import { SHANGHAI_CHAPTER } from './data/scenarios/shanghai-1937/chapter';
import { STALINGRAD_CHAPTER } from './data/scenarios/stalingrad-1942/chapter';
import { VYAZMA_CHAPTER } from './data/scenarios/vyazma-1941/chapter';
import { WUHAN_CHAPTER } from './data/scenarios/wuhan-1938/chapter';
import type { GuessView } from './scene/layers/guess-layer';
import type { PlaceMarker } from './scene/layers/place-layer';
import type { SituationView } from './scene/layers/situation-layer';
import type { UnitMarker, UnitTrail, UnitTransition } from './scene/layers/unit-layer';
import { CURRENT_CHAPTER } from './ui/chapters/current-chapter';
import { MapView } from './ui/map-view/map-view';
import { TimelineStore } from './ui/timeline/timeline-store';

/**
 * The real map needs WebGL, which the unit-test environment does not provide. The stub registers
 * itself under the MapView token so that App's view query still finds it, and records what the
 * app asks the map to do.
 */
@Component({
  selector: 'app-map-view',
  template: '',
  providers: [{ provide: MapView, useExisting: MapViewStub }],
})
class MapViewStub {
  readonly cities = input.required<readonly City[]>();
  readonly borders = input<readonly HistoricalBorder[]>([]);
  readonly units = input<readonly UnitMarker[]>([]);
  readonly unitTrails = input<readonly UnitTrail[]>([]);
  readonly unitTransition = input<UnitTransition>({ seconds: 0, easing: 'eased' });
  readonly situation = input<SituationView | undefined>(undefined);
  readonly places = input<readonly PlaceMarker[]>([]);
  readonly guess = input<GuessView | undefined>(undefined);
  readonly picking = input(false);
  readonly citySelected = output<string>();
  readonly unitSelected = output<string>();
  readonly mapPicked = output<GeographicLocation>();
  readonly cameraRequests: unknown[] = [];
  focusOn(location: unknown, distanceKm?: number): void {
    this.cameraRequests.push({ location, distanceKm });
  }
  resetView(): void {
    this.cameraRequests.push('reset');
  }
}

describe('App', () => {
  async function render() {
    TestBed.overrideComponent(App, {
      remove: { imports: [MapView] },
      add: { imports: [MapViewStub] },
    });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const map = fixture.debugElement.children
      .map((child) => child.componentInstance as unknown)
      .find((instance): instance is MapViewStub => instance instanceof MapViewStub)!;
    return { fixture, element, map, store: TestBed.inject(TimelineStore) };
  }

  const eventLink = (element: HTMLElement, title: string) =>
    [...element.querySelectorAll<HTMLButtonElement>('.event-link')].find((button) =>
      button.textContent?.includes(title),
    )!;

  it('shows the brand and chapter, and says where unit positions come from', async () => {
    const { element } = await render();
    expect(element.querySelector('.brand')?.textContent).toContain('歷史進行式');
    expect(element.querySelector('h1')?.textContent).toContain('巴巴羅薩行動');
    expect(element.querySelector('.data-notice')?.textContent).toContain('1942 年德軍參謀本部圖集');
  });

  it('asks the map to draw both borders, and says where they come from and that one is no longer a border', async () => {
    const { element, map } = await render();
    expect(map.borders().map((border) => border.id)).toEqual([
      'german-soviet-1941',
      'polish-soviet-1939',
    ]);
    const notice = element.querySelector('.data-notice')?.textContent;
    expect(notice).toContain('OpenHistoricalMap');
    expect(notice).toContain('1941 年它已經不是國界');
  });

  it('shades the estimated front of the current evening and names it as an estimate', async () => {
    const { fixture, element, map, store } = await render();
    expect(map.situation()?.frontLabel).toContain('估計');
    expect(map.situation()?.pockets).toEqual([]);

    store.seek(6.5);
    await fixture.whenStable();
    const pockets = map.situation()?.pockets ?? [];
    expect(pockets.length).toBe(2);
    expect(pockets[0].label).toContain('估計');
    expect(pockets[0].description).toContain('圖集對這一圈的標註');
    expect(element.querySelector('.data-notice')?.textContent).toContain('不代表全部被佔領');
  });

  it('hands the map a new shading only when the date changes, not at every moment of a day', async () => {
    const { fixture, map, store } = await render();
    store.seek(6.1);
    await fixture.whenStable();
    const morning = map.situation();

    store.seek(6.9);
    await fixture.whenStable();
    expect(map.situation()).toBe(morning);

    store.seek(7.1);
    await fixture.whenStable();
    expect(map.situation()).not.toBe(morning);
  });

  it('hands the map new pieces only when they change, not at every moment of a day', async () => {
    const { fixture, map, store } = await render();
    store.seek(6.1);
    await fixture.whenStable();
    const morning = map.units();

    store.seek(6.9);
    await fixture.whenStable();
    expect(map.units()).toBe(morning);

    store.seek(7.1);
    await fixture.whenStable();
    expect(map.units()).not.toBe(morning);
  });

  describe('story', () => {
    beforeEach(() => vi.stubGlobal('requestAnimationFrame', () => 0));
    afterEach(() => vi.unstubAllGlobals());

    const button = (element: HTMLElement, text: string) =>
      [...element.querySelectorAll<HTMLButtonElement>('button')].find((candidate) =>
        candidate.textContent?.includes(text),
      );

    it('starts from the title bar, shows the narration in place of the event panel, and turns the camera', async () => {
      const { fixture, element, map } = await render();
      button(element, '開始導覽')!.click();
      await fixture.whenStable();

      expect(element.querySelector('app-story-panel')?.textContent).toContain('導覽 1／14');
      expect(element.querySelector('app-story-panel h2')?.textContent).toContain('這一章');
      expect(element.querySelector('app-event-panel')).toBeNull();
      expect(button(element, '開始導覽')).toBeUndefined();
      expect(map.cameraRequests.at(-1)).toBe('reset');

      button(element, '下一站')!.click();
      await fixture.whenStable();
      button(element, '下一站')!.click();
      await fixture.whenStable();
      expect(element.querySelector('app-story-panel h2')?.textContent).toContain('尼曼河上的橋');
      expect(map.cameraRequests.at(-1)).toMatchObject({ distanceKm: 260 });
    });

    it('asks where a corps got to before the fourth stop, and shows the guess beside the atlas', async () => {
      const { fixture, element, map, store } = await render();
      button(element, '開始導覽')!.click();
      await fixture.whenStable();
      for (let i = 0; i < 3; i++) {
        button(element, '下一站')!.click();
        await fixture.whenStable();
      }
      const panel = () => element.querySelector('app-story-panel')?.textContent ?? '';
      expect(panel()).toContain('先猜猜看');
      expect(panel()).toContain('第 39 摩托化軍');
      expect(map.picking()).toBe(true);

      map.mapPicked.emit({ lon: 25.03, lat: 54.19 });
      await fixture.whenStable();
      store.travelTo(1);
      await fixture.whenStable();
      expect(panel()).toContain('格羅德諾的反擊');
      expect(panel()).toContain('幾乎就是這裡。');
      expect(map.guess()?.actual?.label).toBe('來源記載：沃羅諾沃以西');
    });

    it('steps aside when the user moves the timeline, and offers to resume', async () => {
      const { fixture, element, store } = await render();
      button(element, '開始導覽')!.click();
      await fixture.whenStable();
      button(element, '下一站')!.click();
      await fixture.whenStable();

      store.seek(10);
      await fixture.whenStable();
      expect(element.querySelector('app-story-panel')).toBeNull();
      expect(element.querySelector('app-event-panel')).not.toBeNull();

      button(element, '繼續導覽（第 2 站）')!.click();
      await fixture.whenStable();
      expect(element.querySelector('app-story-panel h2')?.textContent).toContain('全線進攻');
    });
  });

  const unitIds = (map: MapViewStub) => map.units().map((unit) => unit.id);

  it('puts on the map the units that a source places on the first day, and no demonstration badge', async () => {
    const { element, map } = await render();
    expect(unitIds(map)).toEqual([
      'xxiv-motorized-corps',
      'xxxxvii-motorized-corps',
      'xxxix-motorized-corps',
      'lvii-motorized-corps',
      'german-4th-army',
      'german-9th-army',
      'soviet-3rd-army',
      'soviet-10th-army',
      'soviet-4th-army',
    ]);
    expect(element.querySelector('.demo-badge')).toBeNull();
  });

  it('moves the units with the timeline and drops those without a source for the day', async () => {
    const { fixture, map, store } = await render();
    const corpsAt = () => map.units().find((unit) => unit.id === 'xxiv-motorized-corps')?.location;
    expect(corpsAt()).toEqual({ lon: 24, lat: 52 });

    store.seek(6.5);
    await fixture.whenStable();

    expect(corpsAt()).toEqual({ lon: 29.193, lat: 53.127 });
    expect(unitIds(map)).toContain('soviet-13th-army');
    expect(unitIds(map)).not.toContain('soviet-3rd-army');
  });

  it('draws a trail behind each unit and breaks it where the marker was re-placed', async () => {
    const { fixture, map, store } = await render();
    const linesOf = (unitId: string) =>
      map.unitTrails().find((trail) => trail.unitId === unitId)?.lines ?? [];
    expect(linesOf('xxiv-motorized-corps').map((line) => line.length)).toEqual([1]);
    expect(linesOf('xxxxvi-motorized-corps')).toEqual([]);

    store.seek(6.5);
    await fixture.whenStable();

    expect(linesOf('xxiv-motorized-corps').map((line) => line.length)).toEqual([7]);
    // The 12th Panzer Division led LVII Corps until 27 June; on the 28th the marker is re-placed.
    expect(linesOf('lvii-motorized-corps').map((line) => line.length)).toEqual([6, 1]);
    // The 3rd Army was last placed on 27 June; its trail stays although it is off the map today.
    expect(linesOf('soviet-3rd-army').map((line) => line.length)).toEqual([1, 1]);
  });

  it('slides the pieces at the pace of the playback', async () => {
    const { fixture, map, store } = await render();
    expect(map.unitTransition()).toEqual({ seconds: 0.6, easing: 'eased' });
    store.play();
    await fixture.whenStable();
    expect(map.unitTransition()).toEqual({ seconds: 1, easing: 'linear' });
    store.pause();
  });

  it('shows the selected unit with its sources, and keeps it selected when it leaves the map', async () => {
    const { fixture, element, map, store } = await render();
    expect(element.querySelector('app-unit-panel')).toBeNull();

    map.unitSelected.emit('soviet-3rd-army');
    await fixture.whenStable();

    expect(element.querySelector('app-unit-panel h2')?.textContent).toBe('第 3 集團軍');
    expect(element.querySelector('app-unit-panel .description')?.textContent).toContain('格羅德諾');
    expect(
      map
        .units()
        .filter((unit) => unit.selected)
        .map((unit) => unit.id),
    ).toEqual(['soviet-3rd-army']);

    store.seek(2);
    await fixture.whenStable();
    expect(element.querySelector('app-unit-panel .absent')?.textContent).toContain('沒有來源');

    element.querySelector<HTMLButtonElement>('app-unit-panel .close')!.click();
    await fixture.whenStable();
    expect(element.querySelector('app-unit-panel')).toBeNull();
  });

  it('says so on the city card when no official name of 1941 was found', async () => {
    const { fixture, element, map } = await render();
    map.citySelected.emit('vilnius');
    await fixture.whenStable();

    const panel = element.querySelector('.city-panel')?.textContent ?? '';
    expect(panel).toContain('查不到法令上的名稱');
    expect(panel).toContain('Wilna');
    expect(panel).toContain('Вильнюс');
    expect(element.querySelector('.city-panel .period-name')).toBeNull();
  });

  it('shows the selected city and asks the map to focus on it', async () => {
    const { fixture, element, map } = await render();
    expect(element.querySelector('.city-panel')).toBeNull();

    map.citySelected.emit('minsk');
    await fixture.whenStable();

    expect(element.querySelector('.city-panel h2')?.textContent).toContain('明斯克');
    expect(element.querySelector('.city-panel')?.textContent).toContain('53.90°N, 27.57°E');
    const panel = element.querySelector('.city-panel')?.textContent ?? '';
    expect(panel).toContain('白俄羅斯 SSR');
    expect(panel).toContain('Минск');
    expect(element.querySelector('.city-panel .period-name')?.getAttribute('lang')).toBe('ru');
    expect(panel).toContain('1942 年德軍圖集上的寫法');
    expect(map.cameraRequests).toEqual([
      { location: { lon: 27.565, lat: 53.902 }, distanceKm: undefined },
    ]);
  });

  it('goes to an event: moves the timeline, points out its places and turns the camera', async () => {
    const { fixture, element, map, store } = await render();
    expect(map.places()).toEqual([]);

    eventLink(element, '尼曼河').click();
    await fixture.whenStable();

    expect(store.timeline()).toMatchObject({ currentDay: 0, playing: false });
    expect(element.querySelector('app-event-panel h2')?.textContent).toContain('尼曼河');
    expect(map.places().map((place) => place.label)).toEqual(['阿利圖斯', '梅爾基內']);
    expect(map.cameraRequests).toEqual([{ location: { lon: 24.1, lat: 54.25 }, distanceKm: 260 }]);
  });

  it('shows the whole map for an event that spans the whole front', async () => {
    const { fixture, element, map } = await render();
    eventLink(element, '德軍全線進攻').click();
    await fixture.whenStable();
    expect(map.places()).toEqual([]);
    expect(map.cameraRequests).toEqual(['reset']);
  });

  it('goes to an event clicked on the timeline track', async () => {
    const { fixture, element, store } = await render();
    element.querySelector<HTMLButtonElement>('.event-marker[aria-label="明斯克陷落"]')!.click();
    await fixture.whenStable();
    expect(store.timeline().currentDay).toBe(6);
    expect(element.querySelector('app-event-panel h2')?.textContent).toBe('明斯克陷落');
    expect(element.querySelector('.event-marker.selected')?.getAttribute('aria-label')).toBe(
      '明斯克陷落',
    );
  });

  it('stops pointing out places once the timeline leaves the event', async () => {
    const { fixture, element, map, store } = await render();
    eventLink(element, '尼曼河').click();
    await fixture.whenStable();
    store.seek(4.5);
    await fixture.whenStable();
    expect(map.places()).toEqual([]);
  });
  it('offers the other chapters, each with an address that opens it', async () => {
    const { element } = await render();
    const links = [...element.querySelectorAll<HTMLAnchorElement>('.chapter-menu a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '?chapter=france-1940',
      '?chapter=vyazma-1941',
      '?chapter=shanghai-1937',
      '?chapter=nanjing-1937',
      '?chapter=wuhan-1938',
      '?chapter=stalingrad-1942',
      '?chapter=normandy-1944',
    ]);
    expect(links[0].textContent).toContain('法國戰役');
    expect(links[1].textContent).toContain('颱風行動');
    expect(links[2].textContent).toContain('淞滬會戰');
    expect(links[3].textContent).toContain('南京保衛戰');
    expect(links[4].textContent).toContain('武漢會戰');
    expect(links[5].textContent).toContain('史達林格勒戰役');
  });
  it('offers the same chapters in a drop-down, for a screen too narrow for the links', async () => {
    const { element } = await render();
    const links = [...element.querySelectorAll<HTMLAnchorElement>('.chapter-menu a')];
    const select = element.querySelector<HTMLSelectElement>('.chapter-select')!;
    const [placeholder, ...choices] = [...select.options];
    expect(placeholder.disabled).toBe(true);
    expect(select.value).toBe('');
    expect(choices.map((choice) => choice.value)).toEqual(
      links.map((link) => link.getAttribute('href')),
    );
    expect(choices.map((choice) => choice.textContent?.trim())).toEqual(
      links.map((link) => link.textContent?.trim()),
    );
  });
});

describe('App on the France chapter', () => {
  async function render() {
    TestBed.overrideProvider(CURRENT_CHAPTER, { useValue: FRANCE_CHAPTER });
    TestBed.overrideComponent(App, {
      remove: { imports: [MapView] },
      add: { imports: [MapViewStub] },
    });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const map = fixture.debugElement.children
      .map((child) => child.componentInstance as unknown)
      .find((instance): instance is MapViewStub => instance instanceof MapViewStub)!;
    return { fixture, element, map, store: TestBed.inject(TimelineStore) };
  }

  it('shows the chapter, its own notice and a way back to the first chapter', async () => {
    const { element } = await render();
    expect(element.querySelector('h1')?.textContent).toContain('法國戰役');
    const notice = element.querySelector('.data-notice')?.textContent;
    expect(notice).toContain('沒有找到可以取得的逐日德軍圖集');
    expect(notice).not.toContain('1942 年德軍參謀本部圖集');
    const link = element.querySelector<HTMLAnchorElement>('.chapter-menu a')!;
    expect(link.textContent).toContain('明斯克');
    expect(link.getAttribute('href')).toBe('?chapter=minsk-1941');
  });

  it('plays the 26 days from 10 May 1940 with the cities and borders of this chapter', async () => {
    const { element, map, store } = await render();
    expect(store.scenario).toBe(FRANCE_CHAPTER.scenario);
    expect(element.querySelector('app-timeline-bar')?.textContent).toContain('1940年5月10日');
    expect(map.cities().map((city) => city.id)).toContain('dunkirk');
    expect(map.borders().map((border) => border.id)).toEqual([
      'german-western-1940',
      'western-neighbours-1940',
      'maginot-line',
    ]);
  });

  it('puts the country on the Allied pieces and the type of formation on the German ones', async () => {
    const { map } = await render();
    const symbolOf = (id: string) => map.units().find((unit) => unit.id === id)?.symbol;
    expect(symbolOf('bef')).toEqual({ kind: 'character', character: '英' });
    expect(symbolOf('french-9th-army')).toEqual({ kind: 'character', character: '法' });
    expect(symbolOf('belgian-army')).toEqual({ kind: 'character', character: '比' });
    expect(symbolOf('dutch-army')).toEqual({ kind: 'character', character: '荷' });
    expect(symbolOf('xix-motorized-corps')).toEqual({ kind: 'character', character: '甲' });
    expect(map.units().find((unit) => unit.id === 'bef')?.number).toBe('');
  });

  it('marks a unit between two stated evenings as interpolated', async () => {
    const { fixture, map, store } = await render();
    // The XIX corps is stated on 14 and 18 May; the 16th lies between.
    store.seek(6.5);
    await fixture.whenStable();
    expect(map.units().find((unit) => unit.id === 'xix-motorized-corps')?.basis).toBe(
      'interpolated',
    );
  });

  it('says which evening the estimate is of when it is held over a day without a map', async () => {
    const { fixture, map, store } = await render();
    store.seek(4.5);
    await fixture.whenStable();
    expect(map.situation()?.frontLabel).toBe('德軍戰線（估計）');
    store.seek(5.5);
    await fixture.whenStable();
    expect(map.situation()?.frontLabel).toBe('德軍戰線（5月14日晚的估計）');
    store.seek(11.5);
    await fixture.whenStable();
    expect(map.situation()?.pockets[0].label).toBe('被切斷的盟軍（估計）');
  });

  it('shows nothing shaded on the first four days, for which no situation map could be read', async () => {
    const { fixture, map, store } = await render();
    expect(map.situation()).toBeUndefined();
    store.seek(3.5);
    await fixture.whenStable();
    expect(map.situation()).toBeUndefined();
  });

  describe('guessing before a stop', () => {
    beforeEach(() => vi.stubGlobal('requestAnimationFrame', () => 0));
    afterEach(() => vi.unstubAllGlobals());

    const button = (element: HTMLElement, text: string) =>
      [...element.querySelectorAll<HTMLButtonElement>('button')].find((candidate) =>
        candidate.textContent?.includes(text),
      );
    const panelText = (element: HTMLElement) =>
      element.querySelector('app-story-panel')?.textContent ?? '';

    /** Starts the story and steps to the stop before the first question (stop 4 of 14). */
    async function reachFirstQuestion() {
      const rendered = await render();
      const { fixture, element } = rendered;
      button(element, '開始導覽')!.click();
      await fixture.whenStable();
      for (let i = 0; i < 3; i++) {
        button(element, '下一站')!.click();
        await fixture.whenStable();
      }
      expect(panelText(element)).toContain('導覽 4／14');
      button(element, '下一站')!.click();
      await fixture.whenStable();
      return rendered;
    }

    it('asks where the corps got to, on the evening before, and waits for a point on the map', async () => {
      const { element, map, store } = await reachFirstQuestion();
      expect(panelText(element)).toContain('先猜猜看');
      expect(panelText(element)).toContain('第 15 摩托化軍');
      expect(panelText(element)).not.toContain('平原上的坦克戰');
      expect(map.picking()).toBe(true);
      // Still the evening of 11 May: the answer is not on the map yet.
      expect(store.calendarDay()).toBe(1);
      expect(map.guess()).toBeUndefined();
      expect(map.cameraRequests.at(-1)).toMatchObject({ distanceKm: 430 });
    });

    it('measures a point picked on the map against the stated position and shows both', async () => {
      const { fixture, element, map, store } = await reachFirstQuestion();
      map.mapPicked.emit({ lon: 5.3, lat: 50.2 });
      await fixture.whenStable();
      expect(map.picking()).toBe(false);
      expect(panelText(element)).toContain('導覽 5／14');
      // The timeline is playing through to 12 May; until it arrives only the guess is shown.
      expect(map.guess()).toEqual({
        guess: { label: '你的猜測', location: { lon: 5.3, lat: 50.2 } },
      });
      expect(panelText(element)).toContain('看它實際到了哪裡');

      store.travelTo(2);
      await fixture.whenStable();
      expect(map.guess()?.actual).toEqual({
        label: '來源記載：迪南',
        location: { lon: 4.912, lat: 50.258 },
      });
      expect(panelText(element)).toContain('你的猜測離來源記載的位置約 28 公里。');
      expect(panelText(element)).toContain('相去不遠。');
      expect(panelText(element)).toContain('來源記載：哈爾德日記：第 7 裝甲師到達迪南。');
    });

    it("takes a click on a city's name as the guess instead of opening the city card", async () => {
      const { fixture, element, map, store } = await reachFirstQuestion();
      map.citySelected.emit('dinant');
      await fixture.whenStable();
      store.travelTo(2);
      await fixture.whenStable();
      expect(element.querySelector('.city-panel')).toBeNull();
      expect(panelText(element)).toContain('幾乎就是這裡。');
    });

    it('goes on without a guess when the reader passes, and shows no markers', async () => {
      const { fixture, element, map } = await reachFirstQuestion();
      button(element, '不猜，直接看')!.click();
      await fixture.whenStable();
      expect(panelText(element)).toContain('平原上的坦克戰');
      expect(panelText(element)).not.toContain('你的猜測');
      expect(map.guess()).toBeUndefined();
      expect(map.picking()).toBe(false);
    });

    it('goes back to the stop the question was asked on', async () => {
      const { fixture, element, map } = await reachFirstQuestion();
      button(element, '回到這一站')!.click();
      await fixture.whenStable();
      expect(panelText(element)).toContain('艾伯特運河');
      expect(map.picking()).toBe(false);
    });
  });

  describe('deciding on a stop', () => {
    beforeEach(() => vi.stubGlobal('requestAnimationFrame', () => 0));
    afterEach(() => vi.unstubAllGlobals());

    const button = (element: HTMLElement, text: string) =>
      [...element.querySelectorAll<HTMLButtonElement>('button')].find((candidate) =>
        candidate.textContent?.includes(text),
      );
    const panelText = (element: HTMLElement) =>
      element.querySelector('app-story-panel')?.textContent ?? '';

    /** Starts the story and steps to the eighth stop, passing the question on the way. */
    async function reachFirstDecision() {
      const rendered = await render();
      const { fixture, element } = rendered;
      button(element, '開始導覽')!.click();
      await fixture.whenStable();
      while (!panelText(element).includes('導覽 8／14')) {
        (button(element, '不猜，直接看') ?? button(element, '下一站'))!.click();
        await fixture.whenStable();
      }
      return rendered;
    }

    it('stops after the scene and offers three courses instead of the way on', async () => {
      const { element } = await reachFirstDecision();
      expect(panelText(element)).toContain('換你決定');
      expect(panelText(element)).toContain('法第 9 集團軍的防線瓦解');
      // What was decided is held back.
      expect(panelText(element)).not.toContain('德軍的高層反而緊張起來');
      expect(element.querySelectorAll('app-story-panel button.course')).toHaveLength(3);
      expect(button(element, '下一站')).toBeUndefined();
      expect(button(element, '離開導覽')).toBeDefined();
    });

    it('says what was decided, how each course stands in the sources and which one the reader picked', async () => {
      const { fixture, element } = await reachFirstDecision();
      button(element, '不要停，繼續向西推進')!.click();
      await fixture.whenStable();

      const courses = [...element.querySelectorAll('app-story-panel li.course')].map((course) =>
        course.textContent?.replace(/\s+/g, ' ').trim(),
      );
      expect(courses).toHaveLength(3);
      expect(courses[0]).toContain('有人提出，不是當時的決定');
      expect(courses[0]).toContain('你選的');
      expect(courses[0]).toContain('哈爾德 17 日上午');
      expect(courses[1]).toContain('當時的決定');
      expect(courses[1]).not.toContain('你選的');
      expect(courses[2]).toContain('有人提出，不是當時的決定');
      expect(courses[2]).toContain('貢比涅');
      expect(panelText(element)).toContain('德軍的高層反而緊張起來');
      expect(button(element, '下一站')).toBeDefined();
    });

    it('says what was decided all the same when the reader passes', async () => {
      const { fixture, element } = await reachFirstDecision();
      button(element, '不選，直接看')!.click();
      await fixture.whenStable();
      expect(panelText(element)).toContain('當時的決定');
      expect(panelText(element)).not.toContain('你選的');
      expect(panelText(element)).toContain('德軍的高層反而緊張起來');
    });

    it('lists the guesses and the decisions of the run on the last stop, once its own decision is dealt with', async () => {
      const { fixture, element } = await reachFirstDecision();
      button(element, '先停在桑布爾河與瓦茲河')!.click();
      await fixture.whenStable();
      while (!panelText(element).includes('導覽 14／14')) {
        (button(element, '不猜，直接看') ??
          button(element, '不選，直接看') ??
          button(element, '下一站'))!.click();
        await fixture.whenStable();
      }
      expect(panelText(element)).toContain('換你決定');
      expect(panelText(element)).not.toContain('這一趟你的選擇');

      button(element, '到此為止')!.click();
      await fixture.whenStable();
      expect(panelText(element)).toContain('這一趟你的選擇');
      expect(panelText(element)).toContain('你選的和當時的決定一樣：先停在桑布爾河與瓦茲河');
      expect(panelText(element)).toContain('沒有選');
      expect(panelText(element)).toContain('當時：守住運河線，先不渡過，讓部隊靠攏');
      expect(panelText(element)).toContain('你選的和當時的決定一樣：到此為止');
      expect(panelText(element)).toContain('這一趟你的猜測');
      expect(button(element, '從頭再走一次')).toBeDefined();
    });
  });
});

describe('App on the Vyazma chapter', () => {
  async function render() {
    TestBed.overrideProvider(CURRENT_CHAPTER, { useValue: VYAZMA_CHAPTER });
    TestBed.overrideComponent(App, {
      remove: { imports: [MapView] },
      add: { imports: [MapViewStub] },
    });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const map = fixture.debugElement.children
      .map((child) => child.componentInstance as unknown)
      .find((instance): instance is MapViewStub => instance instanceof MapViewStub)!;
    return { fixture, element, map, store: TestBed.inject(TimelineStore) };
  }

  it('shows the chapter, its own notice and the way to the other chapters', async () => {
    const { element } = await render();
    expect(element.querySelector('h1')?.textContent).toContain('颱風行動');
    const notice = element.querySelector('.data-notice')?.textContent;
    expect(notice).toContain('圖集只有 9 個晚上有圖');
    expect(notice).not.toContain('沒有找到可以取得的逐日德軍圖集');
    const links = [...element.querySelectorAll<HTMLAnchorElement>('.chapter-menu a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '?chapter=minsk-1941',
      '?chapter=france-1940',
      '?chapter=shanghai-1937',
      '?chapter=nanjing-1937',
      '?chapter=wuhan-1938',
      '?chapter=stalingrad-1942',
      '?chapter=normandy-1944',
    ]);
  });

  it('plays the 17 days from 30 September 1941 with the cities and the defence line of this chapter', async () => {
    const { element, map, store } = await render();
    expect(store.scenario).toBe(VYAZMA_CHAPTER.scenario);
    expect(element.querySelector('app-timeline-bar')?.textContent).toContain('1941年9月30日');
    expect(map.cities().map((city) => city.id)).toContain('vyazma');
    expect(map.borders().map((border) => border.id)).toEqual(['mozhaisk-line']);
  });

  it('puts the eleven German formations on the map from the first evening', async () => {
    const { map } = await render();
    expect(map.units().length).toBe(11);
    expect(map.units().find((unit) => unit.id === 'xxiv-motorized-corps')?.symbol).toEqual({
      kind: 'character',
      character: '甲',
    });
  });

  it('marks a corps between two sheets of the atlas as interpolated', async () => {
    const { fixture, map, store } = await render();
    // The atlas has sheets for 9 and 13 October; the 11th lies between.
    store.seek(11.5);
    await fixture.whenStable();
    expect(map.units().find((unit) => unit.id === 'xli-motorized-corps')?.basis).toBe(
      'interpolated',
    );
  });

  it('says which evening the front is of when it is held over a day without a sheet', async () => {
    const { fixture, map, store } = await render();
    expect(map.situation()?.frontLabel).toBe('德軍前緣（估計）');
    store.seek(3.5);
    await fixture.whenStable();
    expect(map.situation()?.frontLabel).toBe('德軍前緣（估計），10月2日晚的圖');
    store.seek(7.5);
    await fixture.whenStable();
    expect(map.situation()?.pockets.length).toBe(1);
    expect(map.situation()?.pockets[0].label).toBe('前緣後方的蘇軍（估計）');
  });
});

describe('App on the Shanghai chapter', () => {
  async function render() {
    TestBed.overrideProvider(CURRENT_CHAPTER, { useValue: SHANGHAI_CHAPTER });
    TestBed.overrideComponent(App, {
      remove: { imports: [MapView] },
      add: { imports: [MapViewStub] },
    });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const map = fixture.debugElement.children
      .map((child) => child.componentInstance as unknown)
      .find((instance): instance is MapViewStub => instance instanceof MapViewStub)!;
    return { fixture, element, map, store: TestBed.inject(TimelineStore) };
  }

  it('shows the chapter, its own notice and the way to the other chapters', async () => {
    const { element } = await render();
    expect(element.querySelector('h1')?.textContent).toContain('淞滬會戰');
    const notice = element.querySelector('.data-notice')?.textContent;
    expect(notice).toContain('這場會戰沒有找到逐日的態勢圖');
    expect(notice).toContain('14 個部隊有棋子（十二個師、一個軍與一個集團軍的總司令部）');
    expect(notice).not.toContain('圖集只有 9 個晚上有圖');
    const links = [...element.querySelectorAll<HTMLAnchorElement>('.chapter-menu a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '?chapter=minsk-1941',
      '?chapter=france-1940',
      '?chapter=vyazma-1941',
      '?chapter=nanjing-1937',
      '?chapter=wuhan-1938',
      '?chapter=stalingrad-1942',
      '?chapter=normandy-1944',
    ]);
  });

  it('plays the 92 days from 13 August 1937 with the places and settlement limits of this chapter', async () => {
    const { element, map, store } = await render();
    expect(store.scenario).toBe(SHANGHAI_CHAPTER.scenario);
    expect(element.querySelector('app-timeline-bar')?.textContent).toContain('1937年8月13日');
    expect(map.cities().map((city) => city.id)).toContain('luodian');
    expect(map.borders().map((border) => border.id)).toEqual([
      'international-settlement',
      'french-concession',
    ]);
  });

  it('opens with only the formations a source places on the first day, marked by their type', async () => {
    const { map } = await render();
    expect(map.units().map((unit) => unit.id)).toEqual(['jp-snlf', 'cn-88d', 'cn-87d']);
    const pieceOf = (id: string) => map.units().find((unit) => unit.id === id);
    expect(pieceOf('jp-snlf')?.symbol).toEqual({ kind: 'character', character: '陸' });
    expect(pieceOf('cn-88d')?.symbol).toEqual({ kind: 'character', character: '師' });
    expect(pieceOf('cn-88d')?.number).toBe('88');
  });

  it('brings the Japanese divisions onto the map as they land, and interpolates between stated days', async () => {
    const { fixture, map, store } = await render();
    // 23 August, the evening of the landings on the Yangtze shore.
    store.seek(10.5);
    await fixture.whenStable();
    expect(map.units().map((unit) => unit.id)).toContain('jp-11d');
    // The 11th Division is stated on 28 August and 28 September; 10 September lies between.
    store.seek(28.5);
    await fixture.whenStable();
    expect(map.units().find((unit) => unit.id === 'jp-11d')?.basis).toBe('interpolated');
  });

  it('says which evening the estimate is of when it is held, and shows the Sihang Warehouse pocket', async () => {
    const { fixture, map, store } = await render();
    expect(map.situation()?.frontLabel).toBe('日軍戰線（估計）');
    store.seek(1.5);
    await fixture.whenStable();
    expect(map.situation()?.frontLabel).toBe('日軍戰線（8月13日晚的估計）');
    // 27 October, the evening after the withdrawal from Zhabei.
    store.seek(75.5);
    await fixture.whenStable();
    expect(map.situation()?.pockets.length).toBe(1);
    expect(map.situation()?.pockets[0].label).toBe('被圍的國軍（估計）');
  });
});

describe('App on the Nanjing chapter', () => {
  async function render() {
    TestBed.overrideProvider(CURRENT_CHAPTER, { useValue: NANJING_CHAPTER });
    TestBed.overrideComponent(App, {
      remove: { imports: [MapView] },
      add: { imports: [MapViewStub] },
    });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const map = fixture.debugElement.children
      .map((child) => child.componentInstance as unknown)
      .find((instance): instance is MapViewStub => instance instanceof MapViewStub)!;
    return { fixture, element, map, store: TestBed.inject(TimelineStore) };
  }

  it('shows the chapter, its own notice and the way to the other chapters', async () => {
    const { element } = await render();
    expect(element.querySelector('h1')?.textContent).toContain('南京保衛戰');
    const notice = element.querySelector('.data-notice')?.textContent;
    expect(notice).toContain('南京衛戍司令長官部');
    expect(notice).toContain('各來源的數字不相加');
    expect(notice).not.toContain('一個集團軍的總司令部');
    const links = [...element.querySelectorAll<HTMLAnchorElement>('.chapter-menu a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '?chapter=minsk-1941',
      '?chapter=france-1940',
      '?chapter=vyazma-1941',
      '?chapter=shanghai-1937',
      '?chapter=wuhan-1938',
      '?chapter=stalingrad-1942',
      '?chapter=normandy-1944',
    ]);
  });

  it('plays the 35 days from 13 November 1937 with the places of this chapter and no border', async () => {
    const { element, map, store } = await render();
    expect(store.scenario).toBe(NANJING_CHAPTER.scenario);
    expect(element.querySelector('app-timeline-bar')?.textContent).toContain('1937年11月13日');
    expect(map.cities().map((city) => city.id)).toContain('zhonghuamen');
    expect(map.borders()).toEqual([]);
  });

  it('opens with the two divisions the sources place on the first day, and brings on the garrison command later', async () => {
    const { fixture, map, store } = await render();
    expect(map.units().map((unit) => unit.id)).toEqual(['jp-16d', 'cn-128d']);
    expect(map.units()[0].symbol).toEqual({ kind: 'character', character: '師' });
    expect(map.units()[0].number).toBe('16');
    // 3 December: the Garrison Command is stated on 27 November and 12 December.
    store.seek(20.5);
    await fixture.whenStable();
    expect(map.units().find((unit) => unit.id === 'cn-nanjing-garrison')?.basis).toBe(
      'interpolated',
    );
    expect(map.units().find((unit) => unit.id === 'jp-kunisaki')?.symbol).toEqual({
      kind: 'character',
      character: '支',
    });
  });

  it('says which evening the estimate is of when it is held, and shows no pocket', async () => {
    const { fixture, map, store } = await render();
    expect(map.situation()?.frontLabel).toBe('日軍戰線（估計）');
    store.seek(1.5);
    await fixture.whenStable();
    expect(map.situation()?.frontLabel).toBe('日軍戰線（11月13日晚的估計）');
    expect(map.situation()?.pockets).toEqual([]);
  });
});

describe('App on the Wuhan chapter', () => {
  async function render() {
    TestBed.overrideProvider(CURRENT_CHAPTER, { useValue: WUHAN_CHAPTER });
    TestBed.overrideComponent(App, {
      remove: { imports: [MapView] },
      add: { imports: [MapViewStub] },
    });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const map = fixture.debugElement.children
      .map((child) => child.componentInstance as unknown)
      .find((instance): instance is MapViewStub => instance instanceof MapViewStub)!;
    return { fixture, element, map, store: TestBed.inject(TimelineStore) };
  }

  it('shows the chapter, its own notice and the way to the other chapters', async () => {
    const { element } = await render();
    expect(element.querySelector('h1')?.textContent).toContain('武漢會戰');
    const notice = element.querySelector('.data-notice')?.textContent;
    expect(notice).toContain('14 個部隊有棋子（八個師、三個軍、一個軍團與兩位將領所部）');
    expect(notice).toContain('共 15 個晚上');
    expect(notice).not.toContain('南京衛戍司令長官部');
    const links = [...element.querySelectorAll<HTMLAnchorElement>('.chapter-menu a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '?chapter=minsk-1941',
      '?chapter=france-1940',
      '?chapter=vyazma-1941',
      '?chapter=shanghai-1937',
      '?chapter=nanjing-1937',
      '?chapter=stalingrad-1942',
      '?chapter=normandy-1944',
    ]);
  });

  it('plays the 142 days from 12 June 1938 with the places of this chapter and no border', async () => {
    const { element, map, store } = await render();
    expect(store.scenario).toBe(WUHAN_CHAPTER.scenario);
    expect(element.querySelector('app-timeline-bar')?.textContent).toContain('1938年6月12日');
    expect(map.cities().map((city) => city.id)).toContain('tianjiazhen');
    expect(map.borders()).toEqual([]);
  });

  it('opens with the detachment at Anqing, and interpolates between stated days', async () => {
    const { fixture, map, store } = await render();
    expect(map.units().map((unit) => unit.id)).toEqual(['jp-hata']);
    expect(map.units()[0].symbol).toEqual({ kind: 'character', character: '支' });
    expect(map.units()[0].number).toBe('');
    // 2 July: the 6th Division is stated on 18 June and 24 July.
    store.seek(20.5);
    await fixture.whenStable();
    expect(map.units().find((unit) => unit.id === 'jp-6d')?.basis).toBe('interpolated');
    expect(map.units().find((unit) => unit.id === 'jp-6d')?.number).toBe('6');
  });

  it('says which evening the estimate is of when it is held, and shows no pocket', async () => {
    const { fixture, map, store } = await render();
    expect(map.situation()?.frontLabel).toBe('日軍戰線（估計）');
    store.seek(3.5);
    await fixture.whenStable();
    expect(map.situation()?.frontLabel).toBe('日軍戰線（6月13日晚的估計）');
    expect(map.situation()?.pockets).toEqual([]);
  });
});

describe('App on the Stalingrad chapter', () => {
  async function render() {
    TestBed.overrideProvider(CURRENT_CHAPTER, { useValue: STALINGRAD_CHAPTER });
    TestBed.overrideComponent(App, {
      remove: { imports: [MapView] },
      add: { imports: [MapViewStub] },
    });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const map = fixture.debugElement.children
      .map((child) => child.componentInstance as unknown)
      .find((instance): instance is MapViewStub => instance instanceof MapViewStub)!;
    return { fixture, element, map, store: TestBed.inject(TimelineStore) };
  }

  it('shows the chapter, its own notice and the way to the other chapters', async () => {
    const { element } = await render();
    expect(element.querySelector('h1')?.textContent).toContain('史達林格勒戰役');
    const notice = element.querySelector('.data-notice')?.textContent;
    expect(notice).toContain('201 天裡只有 11 個晚上有圖可以描');
    expect(notice).not.toContain('14 個部隊有棋子（八個師、三個軍、一個軍團與兩位將領所部）');
    const links = [...element.querySelectorAll<HTMLAnchorElement>('.chapter-menu a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '?chapter=minsk-1941',
      '?chapter=france-1940',
      '?chapter=vyazma-1941',
      '?chapter=shanghai-1937',
      '?chapter=nanjing-1937',
      '?chapter=wuhan-1938',
      '?chapter=normandy-1944',
    ]);
  });

  it('plays the 201 days from 17 July 1942 with the places of this chapter and no border', async () => {
    const { element, map, store } = await render();
    expect(store.scenario).toBe(STALINGRAD_CHAPTER.scenario);
    expect(element.querySelector('app-timeline-bar')?.textContent).toContain('1942年7月17日');
    expect(map.cities().map((city) => city.id)).toContain('kalach');
    expect(map.borders()).toEqual([]);
  });

  it('opens with no piece, since no source places a formation on the first day, and brings them on later', async () => {
    const { fixture, map, store } = await render();
    expect(map.units()).toEqual([]);
    // 15 September, in the city.
    store.seek(60.5);
    await fixture.whenStable();
    const pieceOf = (id: string) => map.units().find((unit) => unit.id === id);
    expect(pieceOf('de-51k')?.symbol).toEqual({ kind: 'character', character: '軍' });
    expect(pieceOf('de-51k')?.number).toBe('51');
    expect(pieceOf('su-13gd')?.symbol).toEqual({ kind: 'star' });
    expect(pieceOf('su-13gd')?.number).toBe('13');
    expect(pieceOf('su-62a')?.basis).toBe('interpolated');
  });

  it('says which evening the line is of when it is held over the days without a map', async () => {
    const { fixture, map, store } = await render();
    expect(map.situation()?.frontLabel).toBe('德軍戰線（估計）');
    store.seek(3.5);
    await fixture.whenStable();
    expect(map.situation()?.frontLabel).toBe('德軍戰線（7月17日晚的估計）');
  });
});

describe('App on the Normandy chapter', () => {
  async function render() {
    TestBed.overrideProvider(CURRENT_CHAPTER, { useValue: NORMANDY_CHAPTER });
    TestBed.overrideComponent(App, {
      remove: { imports: [MapView] },
      add: { imports: [MapViewStub] },
    });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const map = fixture.debugElement.children
      .map((child) => child.componentInstance as unknown)
      .find((instance): instance is MapViewStub => instance instanceof MapViewStub)!;
    return { fixture, element, map, store: TestBed.inject(TimelineStore) };
  }

  it('shows the chapter, its own notice and the way to the other chapters', async () => {
    const { element } = await render();
    expect(element.querySelector('h1')?.textContent).toContain('諾曼第登陸');
    const notice = element.querySelector('.data-notice')?.textContent;
    expect(notice).toContain('是盟軍情報當晚的判斷，不是德軍自己的紀錄');
    expect(notice).toContain('只照加拿大官方戰史的原句寫');
    expect(notice).not.toContain('資料還在查證中');
    const links = [...element.querySelectorAll<HTMLAnchorElement>('.chapter-menu a')];
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '?chapter=minsk-1941',
      '?chapter=france-1940',
      '?chapter=vyazma-1941',
      '?chapter=shanghai-1937',
      '?chapter=nanjing-1937',
      '?chapter=wuhan-1938',
      '?chapter=stalingrad-1942',
    ]);
  });

  it('offers the chapter in the menu of another chapter, with an address that opens it', async () => {
    TestBed.overrideProvider(CURRENT_CHAPTER, { useValue: STALINGRAD_CHAPTER });
    TestBed.overrideComponent(App, {
      remove: { imports: [MapView] },
      add: { imports: [MapViewStub] },
    });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const links = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>(
        '.chapter-menu a',
      ),
    ];
    const link = links.find(
      (candidate) => candidate.getAttribute('href') === '?chapter=normandy-1944',
    );
    expect(link?.textContent).toContain('諾曼第登陸（1944）');
  });

  it('plays the 25 days from 6 June 1944 with the places of this chapter and no border', async () => {
    const { element, map, store } = await render();
    expect(store.scenario).toBe(NORMANDY_CHAPTER.scenario);
    expect(element.querySelector('app-timeline-bar')?.textContent).toContain('1944年6月6日');
    expect(map.cities().map((city) => city.id)).toContain('caen');
    expect(map.borders()).toEqual([]);
  });

  it('opens on 6 June with the nine divisions that landed and the German formations a history places that day', async () => {
    const { fixture, map, store } = await render();
    const pieceOf = (id: string) => map.units().find((unit) => unit.id === id);
    const allied = map.units().filter((unit) => !unit.id.startsWith('de-'));
    expect(allied.map((unit) => unit.id).sort()).toEqual(
      ['ca-3', 'gb-3', 'gb-50', 'gb-6ab', 'us-1', 'us-101ab', 'us-29', 'us-4', 'us-82ab'].sort(),
    );
    expect(pieceOf('us-1')?.number).toBe('1');
    expect(pieceOf('de-21pz')?.number).toBe('21');
    // 20 June: the divisions that came ashore later are on the map, placed by their symbols.
    store.seek(14.5);
    await fixture.whenStable();
    expect(pieceOf('us-9')?.basis).toBe('estimated');
    expect(pieceOf('gb-7ad')?.basis).toBe('estimated');
    // The 3rd British Division is told on the sheets of 22 and 27 June, not between.
    store.seek(18.5);
    await fixture.whenStable();
    expect(pieceOf('gb-3')?.basis).toBe('interpolated');
  });

  it('shows the Allied line of that evening, and from 18 June the Germans cut off in the Cotentin', async () => {
    const { fixture, map, store } = await render();
    expect(map.situation()?.frontLabel).toBe('盟軍戰線（估計）');
    expect(map.situation()?.pockets).toEqual([]);
    store.seek(12.5);
    await fixture.whenStable();
    expect(map.situation()?.pockets.length).toBeGreaterThan(0);
  });
});
