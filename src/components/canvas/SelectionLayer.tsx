import { RenderableEntity } from "../../services/mappers/entityMappers";

interface SelectionLayerProps {
  selectedEntity: RenderableEntity | null;
  hoveredEntity: RenderableEntity | null;
}

function renderHighlight(
  entity: RenderableEntity,
  color: string,
  strokeWidth: number,
  padding: number,
) {
  if (entity.shape === "rect") {
    return (
      <rect
        key={`${entity.entity.id}-${color}`}
        x={entity.screenX - padding}
        y={entity.screenY - padding}
        width={entity.screenWidth + padding * 2}
        height={entity.screenHeight + padding * 2}
        rx={10}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={color === "#f8ce8a" ? "6 4" : undefined}
      />
    );
  }

  return (
    <circle
      key={`${entity.entity.id}-${color}`}
      cx={entity.screenX}
      cy={entity.screenY}
      r={entity.screenWidth / 2 + padding}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeDasharray={color === "#f8ce8a" ? "6 4" : undefined}
    />
  );
}

export function SelectionLayer({
  selectedEntity,
  hoveredEntity,
}: SelectionLayerProps) {
  const overlays = [
    hoveredEntity &&
    hoveredEntity.entity.id !== selectedEntity?.entity.id
      ? renderHighlight(hoveredEntity, "#f8ce8a", 2, 5)
      : null,
    selectedEntity ? renderHighlight(selectedEntity, "#ffffff", 2.5, 8) : null,
  ];

  return <g className="selection-layer" pointerEvents="none">{overlays}</g>;
}
