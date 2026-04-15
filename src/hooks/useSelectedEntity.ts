import { useEffect, useMemo, useState } from "react";
import { EntityDetails } from "../domain/entities";
import { canvasApi } from "../services/api/canvasApi";
import { useUiStore } from "../state/uiStore";
import { useSpatialEntities } from "./useSpatialEntities";

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unknown entity details error";
}

export function useSelectedEntity() {
  const { selectedEntityId } = useUiStore();
  const { entities } = useSpatialEntities();
  const [details, setDetails] = useState<EntityDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const previewEntity = useMemo(
    () => entities.find((entity) => entity.id === selectedEntityId) ?? null,
    [entities, selectedEntityId],
  );

  useEffect(() => {
    let active = true;

    if (!selectedEntityId) {
      setDetails(null);
      setLoading(false);
      setError(null);
      return () => {
        active = false;
      };
    }

    setDetails(previewEntity ? { ...previewEntity } : null);
    setLoading(true);
    setError(null);

    // TODO: cache entity details by id once detail fetches become more expensive.
    void canvasApi
      .fetchEntityDetails(selectedEntityId)
      .then((response) => {
        if (!active) {
          return;
        }

        setDetails(response);
      })
      .catch((caughtError) => {
        if (!active) {
          return;
        }

        setError(getErrorMessage(caughtError));
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [previewEntity, selectedEntityId]);

  return {
    selectedEntityId,
    selectedEntity: details ?? (previewEntity ? { ...previewEntity } : null),
    loading,
    error,
  };
}
