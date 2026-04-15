import { SpatialEntity } from "../domain/entities";
import { WorldBounds } from "../domain/viewport";

export function boundsContainPoint(
  bounds: WorldBounds,
  x: number,
  y: number,
  padding = 0,
) {
  return (
    x >= bounds.minX - padding &&
    x <= bounds.maxX + padding &&
    y >= bounds.minY - padding &&
    y <= bounds.maxY + padding
  );
}

export function boundsIntersectEntity(
  bounds: WorldBounds,
  entity: SpatialEntity,
  padding = 0,
) {
  if (entity.width !== undefined && entity.height !== undefined) {
    return !(
      entity.x + entity.width < bounds.minX - padding ||
      entity.x > bounds.maxX + padding ||
      entity.y + entity.height < bounds.minY - padding ||
      entity.y > bounds.maxY + padding
    );
  }

  return boundsContainPoint(bounds, entity.x, entity.y, padding);
}
