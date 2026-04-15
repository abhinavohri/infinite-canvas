import { useViewportStore } from "../state/viewportStore";

export function useViewport() {
  return useViewportStore();
}
