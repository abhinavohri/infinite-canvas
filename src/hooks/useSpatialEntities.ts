import { useEntityStore } from "../state/entityStore";

export function useSpatialEntities() {
  return useEntityStore();
}
