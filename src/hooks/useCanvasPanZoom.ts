import {
  PointerEventHandler,
  WheelEventHandler,
  useEffect,
  useRef,
  useState,
} from "react";
import { useViewport } from "./useViewport";

interface DragState {
  pointerId: number;
  clientX: number;
  clientY: number;
}

export function useCanvasPanZoom() {
  const { panByScreenDelta, setSize, viewport, zoomAtScreenPoint } = useViewport();
  const [isDragging, setIsDragging] = useState(false);
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<DragState | null>(null);

  useEffect(() => {
    const node = surfaceRef.current;

    if (!node) {
      return;
    }

    setSize(node.clientWidth, node.clientHeight);

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];

      if (entry) {
        setSize(entry.contentRect.width, entry.contentRect.height);
      }
    });

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [setSize]);

  const handlePointerDown: PointerEventHandler<HTMLDivElement> = (event) => {
    if (event.button !== 0) {
      return;
    }

    dragStateRef.current = {
      pointerId: event.pointerId,
      clientX: event.clientX,
      clientY: event.clientY,
    };

    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove: PointerEventHandler<HTMLDivElement> = (event) => {
    const dragState = dragStateRef.current;

    if (!dragState || dragState.pointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - dragState.clientX;
    const deltaY = event.clientY - dragState.clientY;

    dragStateRef.current = {
      pointerId: event.pointerId,
      clientX: event.clientX,
      clientY: event.clientY,
    };

    panByScreenDelta({
      x: deltaX,
      y: deltaY,
    });
  };

  const finishDrag: PointerEventHandler<HTMLDivElement> = (event) => {
    if (dragStateRef.current?.pointerId !== event.pointerId) {
      return;
    }

    dragStateRef.current = null;
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleWheel: WheelEventHandler<HTMLDivElement> = (event) => {
    event.preventDefault();

    const node = surfaceRef.current;

    if (!node) {
      return;
    }

    const rect = node.getBoundingClientRect();
    const zoomFactor = Math.exp(-event.deltaY * 0.0012);

    zoomAtScreenPoint(viewport.zoom * zoomFactor, {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return {
    surfaceRef,
    isDragging,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp: finishDrag,
    handlePointerCancel: finishDrag,
    handleWheel,
  };
}
