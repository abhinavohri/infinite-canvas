import { useViewport } from "../../hooks/useViewport";

export function ZoomControls() {
  const { stepZoom } = useViewport();

  return (
    <div className="control-group">
      <button
        className="toolbar-button"
        type="button"
        onClick={() => stepZoom("out")}
      >
        Zoom Out
      </button>
      <button
        className="toolbar-button"
        type="button"
        onClick={() => stepZoom("in")}
      >
        Zoom In
      </button>
    </div>
  );
}
