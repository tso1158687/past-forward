import { GeographicLocation } from '../../core/geo/geo-types';
import { FrontSituation } from '../../core/history/front-situation';
import { LocalizedText } from '../../core/i18n/localized-text';
import type { SituationView } from '../../scene/layers/situation-layer';

export interface SituationLabels {
  readonly front: string;
  readonly pocket: string;
  readonly asOf: (name: string, date: string) => string;
}

type TextOf = (text: LocalizedText) => string;

/**
 * What the map shades for a situation; nothing when there is none to show. `heldFrom` is the
 * evening the situation is of, written out, when that is not the evening on screen: the names on
 * the map then say so.
 */
export function toSituationView(
  situation: FrontSituation | undefined,
  reach: readonly GeographicLocation[],
  labels: SituationLabels,
  text: TextOf,
  heldFrom?: string,
): SituationView | undefined {
  if (!situation) return undefined;
  const named = (name: string) => (heldFrom ? labels.asOf(name, heldFrom) : name);
  return {
    front: situation.germanFront,
    reach,
    reachAreas: situation.reached ?? [],
    arrows: situation.arrows,
    frontLabel: named(labels.front),
    pockets: situation.pockets.map((pocket) => ({
      outline: pocket.outline,
      label: named(labels.pocket),
      description: text(pocket.description),
    })),
  };
}
