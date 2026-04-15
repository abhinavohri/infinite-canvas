import { MouseEvent } from "react";
import { RenderableEntity } from "../../services/mappers/entityMappers";

interface EntityLayerProps {
  entities: RenderableEntity[];
  selectedEntityId: string | null;
  hoveredEntityId: string | null;
  onSelectEntity: (entityId: string) => void;
  onHoverEntity: (entityId: string | null) => void;
}

function getEntityOpacity(isSelected: boolean, isHovered: boolean) {
  if (isSelected) {
    return 1;
  }

  if (isHovered) {
    return 0.95;
  }

  return 0.82;
}

export function EntityLayer({
  entities,
  selectedEntityId,
  hoveredEntityId,
  onSelectEntity,
  onHoverEntity,
}: EntityLayerProps) {
  const handleClick =
    (entityId: string) => (event: MouseEvent<SVGGElement | SVGRectElement | SVGCircleElement>) => {
      event.stopPropagation();
      onSelectEntity(entityId);
    };

  return (
    <g className="entity-layer">
      {entities.map((item) => {
        const isSelected = item.entity.id === selectedEntityId;
        const isHovered = item.entity.id === hoveredEntityId;
        const opacity = getEntityOpacity(isSelected, isHovered);

        return (
          <g
            key={item.entity.id}
            className="entity-node"
            onMouseEnter={() => onHoverEntity(item.entity.id)}
            onMouseLeave={() => onHoverEntity(null)}
            onClick={handleClick(item.entity.id)}
          >
            {item.shape === "rect" ? (
              <rect
                x={item.screenX}
                y={item.screenY}
                width={item.screenWidth}
                height={item.screenHeight}
                rx={item.entity.kind === "desk" ? 4 : 8}
                fill={item.fill}
                fillOpacity={opacity}
                stroke={item.stroke}
                strokeWidth={isSelected ? 2.5 : isHovered ? 2 : 1}
              />
            ) : (
              <circle
                cx={item.screenX}
                cy={item.screenY}
                r={item.screenWidth / 2}
                fill={item.fill}
                fillOpacity={opacity}
                stroke={item.stroke}
                strokeWidth={isSelected ? 2.5 : isHovered ? 2 : 1}
              />
            )}

            {item.labelVisible ? (
              <>
                <text
                  className="entity-label"
                  x={item.shape === "rect" ? item.screenX + 8 : item.screenX + item.screenWidth / 2 + 6}
                  y={item.shape === "rect" ? item.screenY + 18 : item.screenY - 6}
                >
                  {item.entity.label}
                </text>
                {item.detailVisible && item.secondaryLabel ? (
                  <text
                    className="entity-sub-label"
                    x={item.shape === "rect" ? item.screenX + 8 : item.screenX + item.screenWidth / 2 + 6}
                    y={item.shape === "rect" ? item.screenY + 31 : item.screenY + 8}
                  >
                    {item.secondaryLabel}
                  </text>
                ) : null}
              </>
            ) : null}
          </g>
        );
      })}
    </g>
  );
}
