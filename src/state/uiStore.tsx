import {
  PropsWithChildren,
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

interface UiContextValue {
  selectedEntityId: string | null;
  hoveredEntityId: string | null;
  setSelectedEntityId: (entityId: string | null) => void;
  setHoveredEntityId: (entityId: string | null) => void;
  clearSelection: () => void;
}

const UiContext = createContext<UiContextValue | null>(null);

export function UiProvider({ children }: PropsWithChildren) {
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);
  const [hoveredEntityId, setHoveredEntityId] = useState<string | null>(null);

  const value = useMemo(
    () => ({
      selectedEntityId,
      hoveredEntityId,
      setSelectedEntityId,
      setHoveredEntityId,
      clearSelection: () => setSelectedEntityId(null),
    }),
    [selectedEntityId, hoveredEntityId],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUiStore() {
  const context = useContext(UiContext);

  if (!context) {
    throw new Error("useUiStore must be used within UiProvider");
  }

  return context;
}
