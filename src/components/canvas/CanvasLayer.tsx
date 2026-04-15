import { PropsWithChildren } from "react";

interface CanvasLayerProps extends PropsWithChildren {
  className?: string;
}

export function CanvasLayer({ children, className }: CanvasLayerProps) {
  return <div className={["canvas-layer", className].filter(Boolean).join(" ")}>{children}</div>;
}
