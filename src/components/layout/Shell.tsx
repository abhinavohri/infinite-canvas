import { InfiniteCanvas } from "../canvas/InfiniteCanvas";
import { ResetViewButton } from "../controls/ResetViewButton";
import { ZoomControls } from "../controls/ZoomControls";
import { DebugPanel } from "../panels/DebugPanel";
import { EntityDetailsPanel } from "../panels/EntityDetailsPanel";
import { useSpatialEntities } from "../../hooks/useSpatialEntities";
import { useViewport } from "../../hooks/useViewport";
import { useVisibleRegion } from "../../hooks/useVisibleRegion";
import { useUiStore } from "../../state/uiStore";

export function Shell() {
  const { viewport } = useViewport();
  const visibleBounds = useVisibleRegion();
  const { entities, loading, error, lastQuery } = useSpatialEntities();
  const { selectedEntityId } = useUiStore();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="topbar-label">Base Scaffold</p>
          <h1>Infinite Canvas Explorer</h1>
          <p className="topbar-copy">
            Raw CSV loading, full-detail entities, naive scans, and simple SVG
            rendering. This setup is intentionally heavy so you can optimize it later.
          </p>
        </div>

        <div className="topbar-actions">
          <ZoomControls />
          <ResetViewButton />
        </div>
      </header>

      <div className="shell-body">
        <section className="workspace">
          <div className="canvas-frame">
            <InfiniteCanvas />
            <DebugPanel
              viewport={viewport}
              bounds={visibleBounds}
              entityCount={entities.length}
              loading={loading}
              error={error}
              lastQuery={lastQuery}
              selectedEntityId={selectedEntityId}
            />
          </div>
        </section>

        <aside className="side-panel">
          <EntityDetailsPanel />
        </aside>
      </div>
    </div>
  );
}
