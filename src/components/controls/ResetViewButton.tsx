import { useViewport } from "../../hooks/useViewport";

export function ResetViewButton() {
  const { resetViewport } = useViewport();

  return (
    <button className="toolbar-button toolbar-button--secondary" type="button" onClick={resetViewport}>
      Reset View
    </button>
  );
}
