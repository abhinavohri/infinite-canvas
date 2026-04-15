import {
  ScreenPoint,
  ViewportState,
  WorldBounds,
  WorldPoint,
} from "../domain/viewport";

export function worldToScreen(
  point: WorldPoint,
  viewport: ViewportState,
): ScreenPoint {
  return {
    x: (point.x - viewport.centerX) * viewport.zoom + viewport.width / 2,
    y: (point.y - viewport.centerY) * viewport.zoom + viewport.height / 2,
  };
}

export function screenToWorld(
  point: ScreenPoint,
  viewport: ViewportState,
): WorldPoint {
  return {
    x: (point.x - viewport.width / 2) / viewport.zoom + viewport.centerX,
    y: (point.y - viewport.height / 2) / viewport.zoom + viewport.centerY,
  };
}

export function getViewportBounds(viewport: ViewportState): WorldBounds {
  const halfWidth = viewport.width / (2 * viewport.zoom);
  const halfHeight = viewport.height / (2 * viewport.zoom);

  return {
    minX: viewport.centerX - halfWidth,
    minY: viewport.centerY - halfHeight,
    maxX: viewport.centerX + halfWidth,
    maxY: viewport.centerY + halfHeight,
  };
}
