import { WorldBounds } from "./viewport";

export interface TileCoordinate {
  x: number;
  y: number;
  zoom: number;
}

export interface TileRegion {
  id: string;
  coordinate: TileCoordinate;
  bounds: WorldBounds;
}

// TODO: wire these types into real tile-based fetching once the starter moves past naive region scans.
