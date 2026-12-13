import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { GeographicLocation } from '../../core/geo/geo-types';
import { HistoricalBorder, HistoricalRailway } from '../../core/history/scenario';
import { mapAssetsPath } from '../../data/chapters/chapter';
import { City } from '../../data/map/city';
import { loadMapAssets, MapAssets } from '../../data/map/map-assets';
import type { GuessView } from '../../scene/layers/guess-layer';
import type { PlaceMarker } from '../../scene/layers/place-layer';
import type { SituationView } from '../../scene/layers/situation-layer';
import type { UnitMarker, UnitTrail, UnitTransition } from '../../scene/layers/unit-layer';
import type { MapScene, MapSceneContent } from '../../scene/map-scene';
import { CURRENT_CHAPTER } from '../chapters/current-chapter';
import { LocaleService } from '../i18n/locale-service';

type MapStatus = 'loading' | 'ready' | 'failed';

/**
 * Hosts the 3D map. It turns app data into the plain content the scene draws and forwards scene
 * events as Angular outputs; the scene itself knows nothing about Angular.
 */
@Component({
  selector: 'app-map-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './map-view.html',
  styleUrl: './map-view.css',
})
export class MapView {
  readonly cities = input.required<readonly City[]>();
  /** Borders to draw; the course of each comes from the map assets. */
  readonly borders = input<readonly HistoricalBorder[]>([]);
  /** Railways to draw; the course of each comes from the map assets. */
  readonly railways = input<readonly HistoricalRailway[]>([]);
  /** Units to show right now. */
  readonly units = input<readonly UnitMarker[]>([]);
  /** Where the units have been so far. */
  readonly unitTrails = input<readonly UnitTrail[]>([]);
  /** The estimated front to shade right now, if one is stated for the day. */
  readonly situation = input<SituationView | undefined>(undefined);
  /** How units get to a new location when `units` changes; the shading fades over the same time. */
  readonly unitTransition = input<UnitTransition>({ seconds: 0, easing: 'eased' });
  /** Places to point out, such as where the selected event happened. */
  readonly places = input<readonly PlaceMarker[]>([]);
  /** The reader's guess to show, with its answer once that is revealed. */
  readonly guess = input<GuessView | undefined>(undefined);
  /**
   * While true, a click on the bare map emits `mapPicked` with the place under it instead of
   * selecting a unit. A click on a city's name still emits `citySelected`.
   */
  readonly picking = input(false);
  readonly citySelected = output<string>();
  readonly unitSelected = output<string>();
  readonly mapPicked = output<GeographicLocation>();

  protected readonly i18n = inject(LocaleService);
  private readonly chapter = inject(CURRENT_CHAPTER);
  protected readonly status = signal<MapStatus>('loading');

  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  private scene?: MapScene;
  private destroyed = false;

  constructor() {
    afterNextRender(() => void this.createScene());
    effect(() => {
      // Read the input before the optional call: while the scene is still loading, `?.` would
      // skip the read and the effect would never learn that it depends on `units`.
      const units = this.units();
      const trails = this.unitTrails();
      // How to get there is read at the moment of the change; it must not cause one itself.
      const transition = untracked(this.unitTransition);
      this.scene?.setUnits(units, trails, transition);
    });
    effect(() => {
      const situation = this.situation();
      const transition = untracked(this.unitTransition);
      this.scene?.setSituation(situation, transition.seconds);
    });
    effect(() => {
      const places = this.places();
      this.scene?.setPlaces(places);
    });
    effect(() => {
      const guess = this.guess();
      this.scene?.setGuess(guess);
    });
    effect(() => {
      const picking = this.picking();
      this.scene?.setPicking(picking);
    });
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      this.scene?.dispose();
    });
  }

  focusOn(location: GeographicLocation, distanceKm?: number): void {
    this.scene?.focusOn(location, distanceKm);
  }

  resetView(): void {
    this.scene?.resetView();
  }

  /** Pans the map just enough that `location` is not hidden under any of `panels`. */
  revealLocation(location: GeographicLocation, panels: readonly Element[]): void {
    const map = this.host().nativeElement.getBoundingClientRect();
    const obstacles = panels
      .map((panel) => panel.getBoundingClientRect())
      .filter((rect) => rect.width > 0 && rect.height > 0)
      .map((rect) => ({
        left: rect.left - map.left,
        top: rect.top - map.top,
        right: rect.right - map.left,
        bottom: rect.bottom - map.top,
      }));
    this.scene?.revealLocation(location, obstacles);
  }

  private async createScene(): Promise<void> {
    try {
      // three.js is loaded on demand so it stays out of the initial bundle.
      const [assets, { MapScene }] = await Promise.all([
        loadMapAssets(mapAssetsPath(this.chapter.id)),
        import('../../scene/map-scene'),
      ]);
      if (this.destroyed) return;
      this.scene = new MapScene(this.host().nativeElement, this.toSceneContent(assets), {
        onCitySelected: (cityId) => this.citySelected.emit(cityId),
        onUnitSelected: (unitId) => this.unitSelected.emit(unitId),
        onMapPicked: (location) => this.mapPicked.emit(location),
      });
      // The effects above could not reach the scene while it was still loading.
      this.scene.setUnits(this.units(), this.unitTrails(), { seconds: 0, easing: 'eased' });
      this.scene.setSituation(this.situation(), 0);
      this.scene.setPlaces(this.places());
      this.scene.setGuess(this.guess());
      this.scene.setPicking(this.picking());
      this.status.set('ready');
    } catch (error) {
      console.error('Map failed to initialise', error);
      this.status.set('failed');
    }
  }

  private toSceneContent(assets: MapAssets): MapSceneContent {
    return {
      elevation: assets.elevation,
      mapScale: this.chapter.mapScale,
      verticalExaggeration: this.chapter.verticalExaggeration,
      rivers: assets.rivers.map((river) => {
        const name = this.chapter.riverNames[river.name];
        return { ...river, label: name ? this.i18n.text(name) : undefined };
      }),
      borders: this.borders().map((border) => {
        const course = assets.borders.find((line) => line.id === border.id);
        if (!course) throw new Error(`The map assets have no border "${border.id}"`);
        return {
          kind: border.kind,
          lines: course.lines,
          label: this.i18n.text(border.name),
          labelPlacement: border.namePlacement,
        };
      }),
      railways: this.railways().map((railway) => {
        const course = assets.railways.find((line) => line.id === railway.id);
        if (!course) throw new Error(`The map assets have no railway "${railway.id}"`);
        return { lines: course.lines };
      }),
      cities: this.cities().map((city) => ({
        id: city.id,
        label: this.i18n.text(city.name),
        location: city.location,
        rank: city.rank,
      })),
    };
  }
}
