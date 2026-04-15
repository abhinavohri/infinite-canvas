export interface WorldPoint {
  x: number;
  y: number;
}

export interface ScreenPoint {
  x: number;
  y: number;
}

export interface WorldBounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface ViewportState {
  centerX: number;
  centerY: number;
  zoom: number;
  width: number;
  height: number;
}

export const MIN_ZOOM = 0.04;
export const MAX_ZOOM = 5;

export const DEFAULT_VIEWPORT: ViewportState = {
  centerX: 0,
  centerY: 0,
  zoom: 0.18,
  width: 1280,
  height: 720,
};
