import { boundsCenter, GeoBounds, GeographicLocation } from './geo-types';

/**
 * Position on the flat map plane, in map units from the map centre: kilometres times the
 * projection's `scale`. East is +x, south is +z.
 */
export interface MapPoint {
  readonly x: number;
  readonly z: number;
}

export interface MapProjection {
  readonly bounds: GeoBounds;
  /** How many map units a kilometre on the ground takes. */
  readonly scale: number;
  /** Width (east–west) and depth (north–south) of the projected bounds in map units. */
  readonly size: { readonly width: number; readonly depth: number };
  project(location: GeographicLocation): MapPoint;
  unproject(point: MapPoint): GeographicLocation;
}

const KM_PER_DEGREE = 111.195;

/**
 * Equirectangular projection centred on the region. East–west scale is exact at the central
 * latitude and off by a few percent at the northern and southern edges of the MVP region, which is
 * acceptable for a regional map. It is the only place that knows how degrees map to the scene.
 *
 * `scale` is how many map units a kilometre takes. A campaign fought over 700 km is drawn at 1; a
 * battle fought within 150 km is drawn larger, so that its map is as big on screen and everything
 * sized for the map (camera limits, dashes, pieces) fits it the same way.
 */
export function createMapProjection(bounds: GeoBounds, scale = 1): MapProjection {
  const center = boundsCenter(bounds);
  const unitsPerLatDegree = KM_PER_DEGREE * scale;
  const unitsPerLonDegree = unitsPerLatDegree * Math.cos((center.lat * Math.PI) / 180);

  return {
    bounds,
    scale,
    size: {
      width: (bounds.east - bounds.west) * unitsPerLonDegree,
      depth: (bounds.north - bounds.south) * unitsPerLatDegree,
    },
    project: ({ lon, lat }) => ({
      x: (lon - center.lon) * unitsPerLonDegree,
      z: -(lat - center.lat) * unitsPerLatDegree,
    }),
    unproject: ({ x, z }) => ({
      lon: center.lon + x / unitsPerLonDegree,
      lat: center.lat - z / unitsPerLatDegree,
    }),
  };
}
