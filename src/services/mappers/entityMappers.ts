import { SpatialEntity, EntityKind } from "../../domain/entities";
import { ViewportState } from "../../domain/viewport";
import { worldToScreen } from "../../utils/coordinates";

export interface RenderableEntity {
  entity: SpatialEntity;
  shape: "rect" | "circle";
  fill: string;
  stroke: string;
  screenX: number;
  screenY: number;
  screenWidth: number;
  screenHeight: number;
  labelVisible: boolean;
  detailVisible: boolean;
  secondaryLabel: string | null;
}

const DEFAULT_ENTITY_SIZE: Record<EntityKind, { width: number; height: number }> =
  {
    building: { width: 920, height: 680 },
    room: { width: 180, height: 120 },
    desk: { width: 54, height: 36 },
    device: { width: 20, height: 20 },
    sensor: { width: 14, height: 14 },
    annotation: { width: 18, height: 18 },
  };

const ENTITY_COLORS: Record<EntityKind, { fill: string; stroke: string }> = {
  building: { fill: "#324a63", stroke: "#90a4bb" },
  room: { fill: "#427a75", stroke: "#9ce3d6" },
  desk: { fill: "#89714d", stroke: "#f1d1a2" },
  device: { fill: "#d46f4d", stroke: "#ffd2c4" },
  sensor: { fill: "#5a8c54", stroke: "#c2efba" },
  annotation: { fill: "#7e6471", stroke: "#efd5de" },
};

function getShape(kind: EntityKind) {
  if (kind === "device" || kind === "sensor" || kind === "annotation") {
    return "circle";
  }

  return "rect";
}

export function toRenderableEntity(
  entity: SpatialEntity,
  viewport: ViewportState,
): RenderableEntity {
  const metadata = entity.metadata ?? {};
  const fallbackSize = DEFAULT_ENTITY_SIZE[entity.kind];
  const width = entity.width ?? fallbackSize.width;
  const height = entity.height ?? fallbackSize.height;
  const shape = getShape(entity.kind);
  const point = worldToScreen({ x: entity.x, y: entity.y }, viewport);
  const colors = ENTITY_COLORS[entity.kind];
  const fill =
    typeof metadata.color === "string" ? metadata.color : colors.fill;
  const stroke =
    typeof metadata.stroke === "string" ? metadata.stroke : colors.stroke;
  const zone = typeof metadata.zone === "string" ? metadata.zone : null;
  const status = typeof metadata.status === "string" ? metadata.status : null;
  const detailLevel =
    typeof metadata.detailLevel === "number"
      ? `L${metadata.detailLevel}`
      : null;
  const secondaryLabel = [zone, status, detailLevel].filter(Boolean).join(" · ");
  const detailVisible = viewport.zoom >= 2.4;
  const showDensePointLabels =
    (entity.kind === "device" || entity.kind === "sensor") &&
    viewport.zoom >= 1.35;

  return {
    entity,
    shape,
    fill,
    stroke,
    screenX: point.x,
    screenY: point.y,
    screenWidth: Math.max(width * viewport.zoom, shape === "circle" ? 8 : 1),
    screenHeight: Math.max(height * viewport.zoom, shape === "circle" ? 8 : 1),
    labelVisible:
      entity.kind === "building" ||
      viewport.zoom >= 0.55 ||
      (entity.kind === "annotation" && viewport.zoom >= 0.35) ||
      showDensePointLabels,
    detailVisible,
    secondaryLabel: secondaryLabel || null,
  };
}
