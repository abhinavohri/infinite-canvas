import { VisibleRegionQuery } from "../../domain/api";
import { ViewportState, WorldBounds } from "../../domain/viewport";
import { roundTo } from "../../utils/math";

interface DebugPanelProps {
  viewport: ViewportState;
  bounds: WorldBounds;
  entityCount: number;
  loading: boolean;
  error: string | null;
  lastQuery: VisibleRegionQuery | null;
  selectedEntityId: string | null;
}

export function DebugPanel({
  viewport,
  bounds,
  entityCount,
  loading,
  error,
  lastQuery,
  selectedEntityId,
}: DebugPanelProps) {
  return (
    <aside className="debug-panel">
      <div className="debug-panel__header">
        <strong>Debug</strong>
        <span>Viewport + region query</span>
      </div>

      <dl className="debug-list">
        <div>
          <dt>Zoom</dt>
          <dd>{roundTo(viewport.zoom, 3)}</dd>
        </div>
        <div>
          <dt>Center</dt>
          <dd>
            {roundTo(viewport.centerX, 0)}, {roundTo(viewport.centerY, 0)}
          </dd>
        </div>
        <div>
          <dt>Bounds</dt>
          <dd>
            {roundTo(bounds.minX, 0)}, {roundTo(bounds.minY, 0)} to{" "}
            {roundTo(bounds.maxX, 0)}, {roundTo(bounds.maxY, 0)}
          </dd>
        </div>
        <div>
          <dt>Rendered</dt>
          <dd>{entityCount}</dd>
        </div>
        <div>
          <dt>Loading</dt>
          <dd>{loading ? "yes" : "no"}</dd>
        </div>
        <div>
          <dt>Selected</dt>
          <dd>{selectedEntityId ?? "none"}</dd>
        </div>
        <div>
          <dt>Last Query Zoom</dt>
          <dd>{lastQuery ? roundTo(lastQuery.zoom, 3) : "n/a"}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{error ?? "ok"}</dd>
        </div>
      </dl>
    </aside>
  );
}
