import { useMemo } from "react";
import { useSpatialEntities } from "../../hooks/useSpatialEntities";
import { useViewport } from "../../hooks/useViewport";
import { useUiStore } from "../../state/uiStore";
import { toRenderableEntity } from "../../services/mappers/entityMappers";
import { CanvasLayer } from "./CanvasLayer";
import { EntityLayer } from "./EntityLayer";
import { SelectionLayer } from "./SelectionLayer";
import { ViewportSurface } from "./ViewportSurface";

export function InfiniteCanvas() {
  const { viewport } = useViewport();
  const { entities, loading } = useSpatialEntities();
  const {
    selectedEntityId,
    hoveredEntityId,
    setSelectedEntityId,
    setHoveredEntityId,
    clearSelection,
  } = useUiStore();

  const renderableEntities = useMemo(
    () => entities.map((entity) => toRenderableEntity(entity, viewport)),
    [entities, viewport],
  );

  const selectedEntity = useMemo(
    () =>
      renderableEntities.find((entity) => entity.entity.id === selectedEntityId) ??
      null,
    [renderableEntities, selectedEntityId],
  );

  const hoveredEntity = useMemo(
    () =>
      renderableEntities.find((entity) => entity.entity.id === hoveredEntityId) ??
      null,
    [renderableEntities, hoveredEntityId],
  );

  return (
    <ViewportSurface>
      <CanvasLayer className="canvas-svg-layer">
        <svg
          className="canvas-svg"
          width={viewport.width}
          height={viewport.height}
          viewBox={`0 0 ${viewport.width} ${viewport.height}`}
        >
          <rect
            className="canvas-hit-surface"
            x={0}
            y={0}
            width={viewport.width}
            height={viewport.height}
            fill="transparent"
            onClick={clearSelection}
          />

          <EntityLayer
            entities={renderableEntities}
            selectedEntityId={selectedEntityId}
            hoveredEntityId={hoveredEntityId}
            onSelectEntity={setSelectedEntityId}
            onHoverEntity={setHoveredEntityId}
          />

          <SelectionLayer
            selectedEntity={selectedEntity}
            hoveredEntity={hoveredEntity}
          />
        </svg>
      </CanvasLayer>

      {loading ? <div className="canvas-status">Fetching visible region...</div> : null}
    </ViewportSurface>
  );
}
