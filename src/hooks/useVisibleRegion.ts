import { useMemo } from "react";
import { getViewportBounds } from "../utils/coordinates";
import { useViewport } from "./useViewport";

export function useVisibleRegion() {
  const { viewport } = useViewport();

  return useMemo(() => getViewportBounds(viewport), [viewport]);
}
