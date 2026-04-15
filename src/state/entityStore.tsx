import {
  PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { VisibleRegionQuery } from "../domain/api";
import { SpatialEntity } from "../domain/entities";
import { useVisibleRegion } from "../hooks/useVisibleRegion";
import { useViewport } from "../hooks/useViewport";
import { canvasApi } from "../services/api/canvasApi";

interface EntityContextValue {
  entities: SpatialEntity[];
  loading: boolean;
  error: string | null;
  lastQuery: VisibleRegionQuery | null;
  refetch: () => Promise<void>;
}

const EntityContext = createContext<EntityContextValue | null>(null);

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unknown region query error";
}

export function EntityProvider({ children }: PropsWithChildren) {
  const bounds = useVisibleRegion();
  const { viewport } = useViewport();
  const [entities, setEntities] = useState<SpatialEntity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastQuery, setLastQuery] = useState<VisibleRegionQuery | null>(null);

  const query = useMemo(
    () => ({
      bounds,
      zoom: viewport.zoom,
    }),
    [bounds, viewport.zoom],
  );

  const runRegionQuery = async (
    nextQuery: VisibleRegionQuery,
    isActive: () => boolean = () => true,
  ) => {
    setLoading(true);
    setError(null);
    setLastQuery(nextQuery);

    try {
      const response = await canvasApi.fetchEntitiesForRegion(nextQuery);

      if (!isActive()) {
        return;
      }

      setEntities(response.entities);
    } catch (caughtError) {
      if (!isActive()) {
        return;
      }

      setError(getErrorMessage(caughtError));
    } finally {
      if (isActive()) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    let active = true;

    // TODO: debounce viewport-driven queries before hitting real APIs.
    // TODO: cancel stale requests instead of only ignoring old responses.
    // TODO: cache previous region results keyed by bounds + zoom.
    void runRegionQuery(query, () => active);

    return () => {
      active = false;
    };
  }, [query]);

  const value = useMemo(
    () => ({
      entities,
      loading,
      error,
      lastQuery,
      refetch: () => runRegionQuery(query),
    }),
    [entities, loading, error, lastQuery, query],
  );

  return <EntityContext.Provider value={value}>{children}</EntityContext.Provider>;
}

export function useEntityStore() {
  const context = useContext(EntityContext);

  if (!context) {
    throw new Error("useEntityStore must be used within EntityProvider");
  }

  return context;
}
