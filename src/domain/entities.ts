export type EntityKind =
  | "building"
  | "room"
  | "desk"
  | "device"
  | "sensor"
  | "annotation";

export interface SpatialEntity {
  id: string;
  kind: EntityKind;
  label: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  metadata?: Record<string, unknown>;
}

export interface EntityDetails extends SpatialEntity {
  description?: string;
  updatedAt?: string;
}

export interface MockEntityRecord extends EntityDetails {
  updatedAt: string;
}
