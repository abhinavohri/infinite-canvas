import Papa from "papaparse";
import { MockEntityRecord } from "../../domain/entities";

interface SpatialEntityCsvRow {
  entity_id: string;
  label: string;
  parent_id: string;
  cluster_id: string;
  kind: MockEntityRecord["kind"];
  X: number;
  Y: number;
  width: number;
  height: number;
  color: string;
  importance: number;
  density_band: string;
  status: string;
  detail_level: number;
  zone: string;
}

let csvEntitiesPromise: Promise<MockEntityRecord[]> | null = null;

function asOptionalDimension(value: number) {
  return Number.isFinite(value) && value > 0 ? value : undefined;
}

function toEntityDescription(kind: MockEntityRecord["kind"], detailLevel: number) {
  return `CSV-backed ${kind} entity from the deepest detail dataset (detail level ${detailLevel}).`;
}

function parseCsvEntities(csvText: string) {
  const parsed = Papa.parse<SpatialEntityCsvRow>(csvText, {
    header: true,
    dynamicTyping: true,
    skipEmptyLines: true,
  });

  if (parsed.errors.length > 0) {
    throw new Error(parsed.errors[0]?.message || "Failed to parse entities.csv");
  }

  return parsed.data
    .filter((row) => row.entity_id && row.kind)
    .map<MockEntityRecord>((row) => ({
      id: String(row.entity_id),
      kind: row.kind,
      label: row.label || "",
      x: Number(row.X) || 0,
      y: Number(row.Y) || 0,
      width: asOptionalDimension(Number(row.width)),
      height: asOptionalDimension(Number(row.height)),
      metadata: {
        parentId: row.parent_id || null,
        clusterId: row.cluster_id || null,
        color: row.color || null,
        importance: Number(row.importance) || 0,
        densityBand: row.density_band || "deep",
        status: row.status || "active",
        detailLevel: Number(row.detail_level) || 0,
        zone: row.zone || "unknown",
      },
      description: toEntityDescription(row.kind, Number(row.detail_level) || 0),
      updatedAt: "2026-04-16T00:00:00.000Z",
    }));
}

export async function loadEntitiesFromCsv() {
  if (!csvEntitiesPromise) {
    csvEntitiesPromise = fetch("/entities.csv")
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(
            'Missing "/entities.csv". Run "npm run generate:csv" to create the raw dataset.',
          );
        }

        return response.text();
      })
      .then(parseCsvEntities);
  }

  return csvEntitiesPromise;
}
