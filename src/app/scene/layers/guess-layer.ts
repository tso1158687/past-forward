import { Group } from 'three';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { GeographicLocation } from '../../core/geo/geo-types';
import { TerrainSurface } from '../terrain/terrain-surface';
import { KeyedLabel, KeyedLabelLayer } from './keyed-label-layer';

/** A labelled point of the guessing game. */
export interface GuessPoint {
  readonly label: string;
  readonly location: GeographicLocation;
}

/** The reader's guess on the map and, once it is revealed, the answer it is measured against. */
export interface GuessView {
  readonly guess: GuessPoint;
  readonly actual?: GuessPoint;
}

/** A dark line with bright dashes along it, so that it reads on pale and dark ground alike. */
const LINK_COLOR = '#1b1708';
const LINK_WIDTH_PIXELS = 5;
const DASH_COLOR = '#ffd35c';
const DASH_WIDTH_PIXELS = 2.5;
/** Dash and gap lengths in scene units (kilometres on the ground). */
const DASH_KM = 4;
const GAP_KM = 3;
const LIFT_ABOVE_TERRAIN = 0.6;
/** Above everything else drawn on the ground, the unit trails (3) included. */
const LINK_RENDER_ORDER = 4;
const DASH_RENDER_ORDER = 4.1;

/**
 * Draws a guess as a pin, and the answer as a ring joined to it by a line, so that the two are
 * seen side by side. Styling of the two labels is in map-labels.css (`.guess-marker`).
 */
export class GuessLayer {
  readonly object = new Group();
  private readonly labels: KeyedLabelLayer;
  private link: LineSegments2[] = [];

  constructor(private readonly surface: TerrainSurface) {
    this.labels = new KeyedLabelLayer(surface, { className: 'guess-marker', anchor: [0.5, 1] });
    this.object.add(this.labels.object);
  }

  /** Shows exactly this guess, or none. */
  update(view: GuessView | undefined): void {
    this.labels.update(view ? toLabels(view) : []);
    this.removeLink();
    if (view?.actual) this.addLink(view.guess.location, view.actual.location);
  }

  dispose(): void {
    this.removeLink();
  }

  private addLink(from: GeographicLocation, to: GeographicLocation): void {
    const positions = [
      ...this.surface.positionAt(from, LIFT_ABOVE_TERRAIN).toArray(),
      ...this.surface.positionAt(to, LIFT_ABOVE_TERRAIN).toArray(),
    ];
    // Like the other overlays, the line ignores depth, so a hill in between does not hide it.
    const line = new LineSegments2(
      new LineSegmentsGeometry().setPositions(positions),
      new LineMaterial({
        color: LINK_COLOR,
        linewidth: LINK_WIDTH_PIXELS,
        transparent: true,
        opacity: 0.8,
        depthTest: false,
        depthWrite: false,
      }),
    );
    line.renderOrder = LINK_RENDER_ORDER;

    const dashes = new LineSegments2(
      new LineSegmentsGeometry().setPositions(positions),
      new LineMaterial({
        color: DASH_COLOR,
        linewidth: DASH_WIDTH_PIXELS,
        dashed: true,
        dashSize: DASH_KM,
        gapSize: GAP_KM,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      }),
    );
    dashes.computeLineDistances();
    dashes.renderOrder = DASH_RENDER_ORDER;

    this.link = [line, dashes];
    this.object.add(line, dashes);
  }

  private removeLink(): void {
    for (const part of this.link) {
      this.object.remove(part);
      part.geometry.dispose();
      part.material.dispose();
    }
    this.link = [];
  }
}

function toLabels(view: GuessView): KeyedLabel[] {
  const labels: KeyedLabel[] = [
    { id: 'guess', text: view.guess.label, location: view.guess.location, data: { kind: 'guess' } },
  ];
  if (view.actual) {
    labels.push({
      id: 'actual',
      text: view.actual.label,
      location: view.actual.location,
      data: { kind: 'actual' },
    });
  }
  return labels;
}
