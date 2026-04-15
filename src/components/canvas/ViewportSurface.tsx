import { PropsWithChildren } from "react";
import { useCanvasPanZoom } from "../../hooks/useCanvasPanZoom";

export function ViewportSurface({ children }: PropsWithChildren) {
  const {
    surfaceRef,
    isDragging,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handleWheel,
  } = useCanvasPanZoom();

  return (
    <div
      ref={surfaceRef}
      className={["viewport-surface", isDragging ? "is-dragging" : ""]
        .filter(Boolean)
        .join(" ")}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onWheel={handleWheel}
    >
      {children}
    </div>
  );
}
