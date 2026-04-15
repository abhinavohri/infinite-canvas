import {
  PropsWithChildren,
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_VIEWPORT,
  MAX_ZOOM,
  MIN_ZOOM,
  ScreenPoint,
  ViewportState,
} from "../domain/viewport";
import { screenToWorld } from "../utils/coordinates";
import { clamp } from "../utils/math";

interface ViewportContextValue {
  viewport: ViewportState;
  setSize: (width: number, height: number) => void;
  panByScreenDelta: (delta: ScreenPoint) => void;
  zoomAtScreenPoint: (nextZoom: number, point: ScreenPoint) => void;
  stepZoom: (direction: "in" | "out") => void;
  resetViewport: () => void;
}

const ViewportContext = createContext<ViewportContextValue | null>(null);

export function ViewportProvider({ children }: PropsWithChildren) {
  const [viewport, setViewport] = useState<ViewportState>(DEFAULT_VIEWPORT);

  const setSize = (width: number, height: number) => {
    setViewport((current) => {
      if (current.width === width && current.height === height) {
        return current;
      }

      return {
        ...current,
        width,
        height,
      };
    });
  };

  const panByScreenDelta = (delta: ScreenPoint) => {
    setViewport((current) => ({
      ...current,
      centerX: current.centerX - delta.x / current.zoom,
      centerY: current.centerY - delta.y / current.zoom,
    }));
  };

  const zoomAtScreenPoint = (nextZoom: number, point: ScreenPoint) => {
    setViewport((current) => {
      const clampedZoom = clamp(nextZoom, MIN_ZOOM, MAX_ZOOM);

      if (clampedZoom === current.zoom) {
        return current;
      }

      const anchor = screenToWorld(point, current);

      return {
        ...current,
        zoom: clampedZoom,
        centerX: anchor.x - (point.x - current.width / 2) / clampedZoom,
        centerY: anchor.y - (point.y - current.height / 2) / clampedZoom,
      };
    });
  };

  const stepZoom = (direction: "in" | "out") => {
    const factor = direction === "in" ? 1.2 : 1 / 1.2;

    zoomAtScreenPoint(viewport.zoom * factor, {
      x: viewport.width / 2,
      y: viewport.height / 2,
    });
  };

  const resetViewport = () => {
    setViewport((current) => ({
      ...DEFAULT_VIEWPORT,
      width: current.width,
      height: current.height,
    }));
  };

  const value = useMemo(
    () => ({
      viewport,
      setSize,
      panByScreenDelta,
      zoomAtScreenPoint,
      stepZoom,
      resetViewport,
    }),
    [viewport],
  );

  return (
    <ViewportContext.Provider value={value}>{children}</ViewportContext.Provider>
  );
}

export function useViewportStore() {
  const context = useContext(ViewportContext);

  if (!context) {
    throw new Error("useViewportStore must be used within ViewportProvider");
  }

  return context;
}
