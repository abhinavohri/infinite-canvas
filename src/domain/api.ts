import { EntityDetails, EntityKind, SpatialEntity } from "./entities";
import { WorldBounds } from "./viewport";

export interface VisibleRegionQuery {
  bounds: WorldBounds;
  zoom: number;
  kinds?: EntityKind[];
}

export interface RegionEntitiesResponse {
  entities: SpatialEntity[];
  totalInRegion?: number;
  nextCursor?: string | null;
}

export interface CanvasApi {
  fetchEntitiesForRegion: (
    query: VisibleRegionQuery,
  ) => Promise<RegionEntitiesResponse>;
  fetchEntityDetails: (entityId: string) => Promise<EntityDetails | null>;
}
