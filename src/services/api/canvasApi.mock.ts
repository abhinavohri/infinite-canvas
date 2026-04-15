import {
  CanvasApi,
  RegionEntitiesResponse,
  VisibleRegionQuery,
} from "../../domain/api";
import { EntityDetails, MockEntityRecord } from "../../domain/entities";
import { loadEntitiesFromCsv } from "./canvasCsvLoader";
import { boundsIntersectEntity } from "../../utils/bounds";

const DEEPEST_DETAIL_DUMP_ZOOM = 4.6;

function wait(delayMs: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, delayMs);
  });
}

function toRegionResponse(entities: MockEntityRecord[]): RegionEntitiesResponse {
  return {
    entities: entities.map(({ description, updatedAt, ...entity }) => entity),
    totalInRegion: entities.length,
    nextCursor: null,
  };
}

function toEntityDetails(entity: MockEntityRecord): EntityDetails {
  return {
    ...entity,
  };
}

async function fetchEntitiesForRegion(
  query: VisibleRegionQuery,
): Promise<RegionEntitiesResponse> {
  await wait(180);
  const allEntities = await loadEntitiesFromCsv();
  const padding =
    query.zoom >= 1.4 ? 520 : query.zoom >= 0.7 ? 280 : 140;
  const matches =
    query.zoom >= DEEPEST_DETAIL_DUMP_ZOOM
      ? allEntities.filter((entity) =>
          query.kinds ? query.kinds.includes(entity.kind) : true,
        )
      : allEntities.filter((entity) => {
          if (query.kinds && !query.kinds.includes(entity.kind)) {
            return false;
          }

          return boundsIntersectEntity(query.bounds, entity, padding);
        });

  return toRegionResponse(matches);
}

async function fetchEntityDetails(entityId: string): Promise<EntityDetails | null> {
  await wait(120);
  const allEntities = await loadEntitiesFromCsv();
  const entity = allEntities.find((item) => item.id === entityId);
  return entity ? toEntityDetails(entity) : null;
}

export const mockCanvasApi: CanvasApi = {
  fetchEntitiesForRegion,
  fetchEntityDetails,
};

// TODO: replace the raw CSV bootstrap with tile-based or paged region endpoints.
// TODO: add request cancellation via AbortController.
// TODO: stop reparsing and scanning the full deepest-detail dataset in the browser.
// TODO: remove the full-dataset dump at extreme zoom and switch to proper LOD/tile fetches.
