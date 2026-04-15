import { useSelectedEntity } from "../../hooks/useSelectedEntity";

export function EntityDetailsPanel() {
  const { selectedEntityId, selectedEntity, loading, error } = useSelectedEntity();
  const metadataEntries = Object.entries(selectedEntity?.metadata ?? {});

  return (
    <div className="panel details-panel">
      <div className="panel-header">
        <p className="panel-label">Entity Details</p>
        <h2>{selectedEntity?.label ?? "Nothing selected"}</h2>
        <p className="panel-copy">
          Click any entity on the canvas to inspect its placeholder details.
        </p>
      </div>

      {!selectedEntityId ? (
        <div className="panel-empty">
          The right rail stays intentionally simple. It is only the shell for the
          richer inspector you will optimize later.
        </div>
      ) : null}

      {selectedEntityId ? (
        <div className="details-content">
          <div className="details-grid">
            <div className="details-item">
              <span>ID</span>
              <strong>{selectedEntityId}</strong>
            </div>
            <div className="details-item">
              <span>Kind</span>
              <strong>{selectedEntity?.kind ?? "loading"}</strong>
            </div>
            <div className="details-item">
              <span>World Position</span>
              <strong>
                {selectedEntity
                  ? `${selectedEntity.x.toFixed(0)}, ${selectedEntity.y.toFixed(0)}`
                  : "loading"}
              </strong>
            </div>
            <div className="details-item">
              <span>Size</span>
              <strong>
                {selectedEntity?.width && selectedEntity?.height
                  ? `${selectedEntity.width} x ${selectedEntity.height}`
                  : "point"}
              </strong>
            </div>
          </div>

          <div className="details-block">
            <h3>Description</h3>
            <p>{selectedEntity?.description ?? "Fetching entity details..."}</p>
          </div>

          <div className="details-block">
            <h3>Metadata</h3>
            {metadataEntries.length ? (
              <dl className="metadata-list">
                {metadataEntries.map(([key, value]) => (
                  <div key={key} className="metadata-row">
                    <dt>{key}</dt>
                    <dd>{String(value)}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="panel-muted">No metadata attached to this entity.</p>
            )}
          </div>

          <div className="details-block">
            <h3>Fetch State</h3>
            <p>{loading ? "Loading details..." : "Details request complete."}</p>
            {error ? <p className="panel-error">{error}</p> : null}
            {selectedEntity?.updatedAt ? (
              <p className="panel-muted">Updated at {selectedEntity.updatedAt}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
