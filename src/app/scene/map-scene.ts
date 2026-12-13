import type CameraControls from 'camera-controls';
import {
  BufferGeometry,
  Color,
  Material,
  Object3D,
  PerspectiveCamera,
  Plane,
  Raycaster,
  Scene,
  Texture,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { ElevationGrid } from '../core/geo/elevation-grid';
import { GeoBounds, GeographicLocation } from '../core/geo/geo-types';
import { clearScreenPoint, ScreenRect } from './camera/clear-point';
import { createMapControls, moveToInitialView } from './camera/map-controls';
import { createBorderLayer, SceneBorder } from './layers/border-layer';
import { CityMarker, createCityLayer } from './layers/city-layer';
import { createRiverLayer, SceneRiver } from './layers/river-layer';
import { createRailwayLayer, SceneRailway } from './layers/railway-layer';
import { GuessLayer, GuessView } from './layers/guess-layer';
import { KeyedLabelLayer } from './layers/keyed-label-layer';
import { createPlaceLayer, placeLabels, PlaceMarker } from './layers/place-layer';
import { SituationLayer, SituationView } from './layers/situation-layer';
import { onClickWithoutDrag } from './layers/label';
import { UnitLayer, UnitMarker, UnitTrail, UnitTransition } from './layers/unit-layer';
import { SCENE_CONFIG } from './scene-config';
import { createTerrainMesh, createTerrainSurfaceGeometry } from './terrain/terrain-mesh';
import { createTerrainSurface, TerrainSurface } from './terrain/terrain-surface';
import { createTerrainTexture } from './terrain/terrain-texture';

/** Everything the scene draws. It is plain data: the scene never decides what is on the map. */
export interface MapSceneContent {
  readonly elevation: ElevationGrid;
  /** How many scene units a kilometre on the ground takes; see `createMapProjection`. */
  readonly mapScale: number;
  /** How many times taller than life the relief is drawn; left out, `SCENE_CONFIG` decides. */
  readonly verticalExaggeration?: number;
  readonly rivers: readonly SceneRiver[];
  readonly borders: readonly SceneBorder[];
  readonly railways: readonly SceneRailway[];
  readonly cities: readonly CityMarker[];
}

export interface MapSceneEvents {
  onCitySelected(cityId: string): void;
  onUnitSelected(unitId: string): void;
  /** A point of the ground was picked while the scene was asked to pick; see `setPicking`. */
  onMapPicked(location: GeographicLocation): void;
}

const MAX_PIXEL_RATIO = 2;
/**
 * The ground under the pointer is found by meeting the pointer's ray with a level plane, then
 * again with a plane at the height of the ground found, a few times over; the terrain is gentle
 * enough at map scale that this settles within a fraction of a kilometre.
 */
const GROUND_PICK_PASSES = 4;

/**
 * The 3D presentation of the map. It owns the three.js renderer, camera and layers, renders into
 * `host`, and exposes a small imperative API to the UI. It contains no history logic.
 */
export class MapScene {
  private readonly renderer: WebGLRenderer;
  private readonly labelRenderer = new CSS2DRenderer();
  private readonly scene = new Scene();
  private readonly camera: PerspectiveCamera;
  private readonly controls: CameraControls;
  private readonly surface: TerrainSurface;
  private readonly unitLayer: UnitLayer;
  private readonly situationLayer: SituationLayer;
  private readonly raycaster = new Raycaster();
  private readonly placeLayer: KeyedLabelLayer;
  private readonly guessLayer: GuessLayer;
  private readonly resizeObserver: ResizeObserver;
  /** While true, a click on the bare map picks a point of the ground instead of a piece. */
  private picking = false;
  private readonly hillshadeStrength: number;

  private animationFrame = 0;
  private lastFrameTime = performance.now();
  private needsRender = true;

  constructor(
    private readonly host: HTMLElement,
    content: MapSceneContent,
    events: MapSceneEvents,
  ) {
    this.renderer = new WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
    this.scene.background = new Color(SCENE_CONFIG.backgroundColor);

    const exaggeration = content.verticalExaggeration ?? SCENE_CONFIG.verticalExaggeration;
    // Relief drawn less tall is shaded less strongly by the same share, so that mountains do not
    // come out as a pattern of black and white.
    this.hillshadeStrength =
      SCENE_CONFIG.hillshadeStrength * (exaggeration / SCENE_CONFIG.verticalExaggeration);
    this.surface = createTerrainSurface(content.elevation, exaggeration, content.mapScale);
    const mapSize = this.surface.projection.size;
    const surfaceGeometry = createTerrainSurfaceGeometry(
      this.surface,
      SCENE_CONFIG.terrainMeshColumns,
    );
    this.unitLayer = new UnitLayer(this.surface);
    this.situationLayer = new SituationLayer(this.surface, surfaceGeometry);
    this.placeLayer = createPlaceLayer(this.surface);
    this.guessLayer = new GuessLayer(this.surface);
    this.scene.add(
      this.createTerrain(surfaceGeometry),
      this.situationLayer.object,
      createRiverLayer(content.rivers, this.surface),
      createRailwayLayer(content.railways, this.surface),
      createBorderLayer(content.borders, this.surface),
      createCityLayer(content.cities, this.surface, (id) => events.onCitySelected(id)),
      this.unitLayer.object,
      this.placeLayer.object,
      this.guessLayer.object,
    );

    this.camera = new PerspectiveCamera(SCENE_CONFIG.camera.fieldOfViewDegrees, 1, 1, 6000);
    this.mountDomElements();
    this.resize();
    // Controls listen on the host so that drags starting on a label still move the map.
    this.controls = createMapControls(this.camera, host, mapSize);
    this.listenForPointer(events);

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(host);
    this.animationFrame = requestAnimationFrame(this.renderFrame);
  }

  /**
   * Smoothly centres the view on a place, keeping the current viewing angle. `distanceKm` is how
   * far the camera ends up from it, in kilometres on the ground; closer shows less of the map.
   * Without it the camera takes the usual distance for looking at one place.
   */
  focusOn(location: GeographicLocation, distanceKm?: number): void {
    const target = this.surface.positionAt(location);
    const distance =
      distanceKm === undefined
        ? SCENE_CONFIG.camera.focusDistance
        : distanceKm * this.surface.projection.scale;
    void this.controls.moveTo(target.x, 0, target.z, true);
    void this.controls.dollyTo(distance, true);
  }

  /**
   * Pans the map just enough that a place no longer sits under one of `obstacles` (the panels
   * over the map, in pixels from its top left). It works from where the camera is heading, so it
   * can follow a `focusOn` that is still under way; a place already clear stays where it is.
   */
  revealLocation(location: GeographicLocation, obstacles: readonly ScreenRect[]): void {
    const width = this.host.clientWidth;
    const height = this.host.clientHeight;
    if (width === 0 || height === 0) return;

    const camera = this.camera.clone();
    const target = this.controls.getTarget(new Vector3(), true);
    this.controls.getPosition(camera.position, true);
    camera.lookAt(target);
    camera.updateMatrixWorld();

    const place = this.surface.positionAt(location);
    const projected = place.clone().project(camera);
    const goal = clearScreenPoint(
      { x: ((projected.x + 1) / 2) * width, y: ((1 - projected.y) / 2) * height },
      obstacles,
      { width, height },
    );
    if (!goal) return;

    // Moving the view by `shift` brings `place` to where the ray through `goal` meets its level.
    const ray = new Raycaster();
    ray.setFromCamera(new Vector2((goal.x / width) * 2 - 1, 1 - (goal.y / height) * 2), camera);
    const meeting = ray.ray.intersectPlane(
      new Plane(new Vector3(0, 1, 0), -place.y),
      new Vector3(),
    );
    if (!meeting) return;
    const shift = place.sub(meeting);
    void this.controls.moveTo(target.x + shift.x, target.y, target.z + shift.z, true);
  }

  /**
   * Shows exactly these units and their trails, replacing whatever was shown before. Units that
   * were already on the map slide to their new place as `transition` says.
   */
  setUnits(
    markers: readonly UnitMarker[],
    trails: readonly UnitTrail[],
    transition: UnitTransition,
  ): void {
    this.unitLayer.update(markers, trails, transition);
    this.needsRender = true;
  }

  /**
   * Shades exactly this estimate of the front, or none, fading over from the previous one in
   * `fadeSeconds`.
   */
  setSituation(view: SituationView | undefined, fadeSeconds: number): void {
    this.situationLayer.update(view, fadeSeconds);
    this.needsRender = true;
  }

  /** Points out exactly these places, replacing whatever was highlighted before. */
  setPlaces(markers: readonly PlaceMarker[]): void {
    this.placeLayer.update(placeLabels(markers));
    this.needsRender = true;
  }

  /** Shows exactly this guess and, if it has one, its answer; or none. */
  setGuess(view: GuessView | undefined): void {
    this.guessLayer.update(view);
    this.needsRender = true;
  }

  /**
   * While picking, a click on the bare map reports the point of the ground under it and the
   * pieces no longer answer the pointer. City names keep answering clicks as they always do.
   */
  setPicking(picking: boolean): void {
    this.picking = picking;
    this.host.dataset['picking'] = String(picking);
    if (picking && this.unitLayer.setHovered(undefined)) this.needsRender = true;
  }

  resetView(): void {
    moveToInitialView(
      this.controls,
      this.camera,
      this.surface.projection.size,
      this.host.clientWidth,
      true,
    );
  }

  dispose(): void {
    cancelAnimationFrame(this.animationFrame);
    this.resizeObserver.disconnect();
    this.controls.dispose();
    this.unitLayer.dispose();
    this.situationLayer.dispose();
    this.guessLayer.dispose();
    this.scene.traverse(disposeObject);
    this.renderer.dispose();
    this.renderer.domElement.remove();
    this.labelRenderer.domElement.remove();
    delete this.host.dataset['zoom'];
    delete this.host.dataset['picking'];
  }

  private createTerrain(surfaceGeometry: BufferGeometry): Object3D {
    const { grid, projection } = this.surface;
    const colorMap = createTerrainTexture(grid, {
      cellSizeMeters: {
        eastWest: ((projection.size.width / projection.scale) * 1000) / (grid.width - 1),
        northSouth: ((projection.size.depth / projection.scale) * 1000) / (grid.height - 1),
      },
      reliefStrength: this.hillshadeStrength,
    });
    colorMap.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    return createTerrainMesh(this.surface, surfaceGeometry, colorMap, {
      columns: SCENE_CONFIG.terrainMeshColumns,
      baseDepth: SCENE_CONFIG.baseDepth,
    });
  }

  /**
   * Pieces are meshes, not DOM labels, so hovering and clicking them needs a ray into the scene.
   * Only the bare map counts: a pointer on a label that answers it itself (a city's name, say)
   * must not also reach a piece that happens to lie under that label.
   */
  private listenForPointer(events: MapSceneEvents): void {
    const onBareMap = (event: Event) => event.target === this.renderer.domElement;
    this.host.addEventListener('pointermove', (event) => {
      const unitId = onBareMap(event) && !this.picking ? this.unitUnderPointer(event) : undefined;
      this.host.style.cursor = unitId ? 'pointer' : '';
      if (this.unitLayer.setHovered(unitId)) this.needsRender = true;
    });
    this.host.addEventListener('pointerleave', () => {
      if (this.unitLayer.setHovered(undefined)) this.needsRender = true;
    });
    onClickWithoutDrag(this.host, (event) => {
      if (!onBareMap(event)) return;
      if (this.picking) {
        const location = this.groundUnderPointer(event);
        if (location) events.onMapPicked(location);
        return;
      }
      const unitId = this.unitUnderPointer(event);
      if (unitId) events.onUnitSelected(unitId);
    });
  }

  private unitUnderPointer(event: MouseEvent): string | undefined {
    this.aimRay(event);
    return this.unitLayer.unitAt(this.raycaster);
  }

  /** The place on the map under the pointer, or undefined when the pointer is off the map. */
  private groundUnderPointer(event: MouseEvent): GeographicLocation | undefined {
    this.aimRay(event);
    const { projection } = this.surface;
    const level = new Plane(new Vector3(0, 1, 0), 0);
    const hit = new Vector3();
    let location: GeographicLocation | undefined;
    for (let pass = 0; pass < GROUND_PICK_PASSES; pass++) {
      if (!this.raycaster.ray.intersectPlane(level, hit)) return undefined;
      location = projection.unproject({ x: hit.x, z: hit.z });
      if (!isWithin(location, projection.bounds)) return undefined;
      level.constant = -this.surface.positionAt(location).y;
    }
    return location;
  }

  /** Points the ray from the camera through the pointer. */
  private aimRay(event: MouseEvent): void {
    const bounds = this.host.getBoundingClientRect();
    const pointer = new Vector2(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      1 - ((event.clientY - bounds.top) / bounds.height) * 2,
    );
    this.raycaster.setFromCamera(pointer, this.camera);
  }

  private mountDomElements(): void {
    const labels = this.labelRenderer.domElement;
    labels.classList.add('map-labels');
    this.host.append(this.renderer.domElement, labels);
  }

  private resize(): void {
    const { clientWidth: width, clientHeight: height } = this.host;
    if (width === 0 || height === 0) return;
    this.renderer.setSize(width, height);
    this.labelRenderer.setSize(width, height);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.needsRender = true;
  }

  /**
   * Renders only when the camera moved, a piece or the shading is still changing, or something was
   * invalidated, to stay idle otherwise.
   */
  private readonly renderFrame = (time: number): void => {
    this.animationFrame = requestAnimationFrame(this.renderFrame);
    const deltaSeconds = (time - this.lastFrameTime) / 1000;
    this.lastFrameTime = time;

    const cameraMoved = this.controls.update(deltaSeconds);
    const unitsAnimating = this.unitLayer.animate(deltaSeconds);
    const situationFading = this.situationLayer.animate(deltaSeconds);
    if (!cameraMoved && !unitsAnimating && !situationFading && !this.needsRender) return;
    this.needsRender = false;

    this.unitLayer.setView({
      cameraDistance: this.controls.distance,
      azimuthRadians: this.controls.azimuthAngle,
    });

    this.host.dataset['zoom'] =
      this.controls.distance > SCENE_CONFIG.minorLabelMaxDistance ? 'far' : 'near';
    this.renderer.render(this.scene, this.camera);
    this.labelRenderer.render(this.scene, this.camera);
  };
}

function isWithin({ lon, lat }: GeographicLocation, bounds: GeoBounds): boolean {
  return lon >= bounds.west && lon <= bounds.east && lat >= bounds.south && lat <= bounds.north;
}

function disposeObject(object: Object3D): void {
  const { geometry, material } = object as Partial<{
    geometry: { dispose(): void };
    material: Material | Material[];
  }>;
  geometry?.dispose();
  for (const item of [material ?? []].flat()) {
    (item as Material & { map?: Texture | null }).map?.dispose();
    item.dispose();
  }
}
