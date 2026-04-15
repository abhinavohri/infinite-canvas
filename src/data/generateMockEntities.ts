import { EntityKind, MockEntityRecord } from "../domain/entities";

export interface MockDatasetConfig {
  seed: number;
  buildingRows: number;
  buildingColumns: number;
  spacingX: number;
  spacingY: number;
}

function createDeterministicRandom(seed: number) {
  let value = seed >>> 0;

  return () => {
    value = (1664525 * value + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function buildTimestamp(index: number) {
  const month = ((index % 12) + 1).toString().padStart(2, "0");
  const day = ((index % 28) + 1).toString().padStart(2, "0");
  return `2026-${month}-${day}T12:00:00.000Z`;
}

function buildMetadata(kind: EntityKind, row: number, column: number) {
  return {
    zone: `R${row + 1}-C${column + 1}`,
    status: (row + column) % 3 === 0 ? "active" : "idle",
    owner: `${kind}-ops`,
  };
}

export function generateMockEntities(
  config: MockDatasetConfig,
): MockEntityRecord[] {
  const random = createDeterministicRandom(config.seed);
  const entities: MockEntityRecord[] = [];
  const rowOffset = (config.buildingRows - 1) / 2;
  const columnOffset = (config.buildingColumns - 1) / 2;

  for (let row = 0; row < config.buildingRows; row += 1) {
    for (let column = 0; column < config.buildingColumns; column += 1) {
      const clusterCenterX =
        (column - columnOffset) * config.spacingX + (random() - 0.5) * 200;
      const clusterCenterY =
        (row - rowOffset) * config.spacingY + (random() - 0.5) * 180;
      const buildingWidth = 920 + Math.round(random() * 260);
      const buildingHeight = 660 + Math.round(random() * 180);
      const buildingX = clusterCenterX - buildingWidth / 2;
      const buildingY = clusterCenterY - buildingHeight / 2;
      const buildingId = `building-${row}-${column}`;
      const indexBase = entities.length;

      entities.push({
        id: buildingId,
        kind: "building",
        label: `Building ${row + 1}-${column + 1}`,
        x: buildingX,
        y: buildingY,
        width: buildingWidth,
        height: buildingHeight,
        metadata: buildMetadata("building", row, column),
        description: "Large container entity for a local cluster of rooms and desks.",
        updatedAt: buildTimestamp(indexBase),
      });

      const roomWidth = Math.floor((buildingWidth - 140) / 4);
      const roomHeight = Math.floor((buildingHeight - 120) / 2);

      for (let roomRow = 0; roomRow < 2; roomRow += 1) {
        for (let roomColumn = 0; roomColumn < 4; roomColumn += 1) {
          const roomId = `${buildingId}-room-${roomRow}-${roomColumn}`;
          const roomX = buildingX + 40 + roomColumn * (roomWidth + 12);
          const roomY = buildingY + 40 + roomRow * (roomHeight + 16);
          const roomIndex = entities.length;

          entities.push({
            id: roomId,
            kind: "room",
            label: `Room ${roomRow + 1}${String.fromCharCode(65 + roomColumn)}`,
            x: roomX,
            y: roomY,
            width: roomWidth,
            height: roomHeight,
            metadata: buildMetadata("room", row, column),
            description: "Room entity generated inside a building footprint.",
            updatedAt: buildTimestamp(roomIndex),
          });
        }
      }

      for (let deskRow = 0; deskRow < 4; deskRow += 1) {
        for (let deskColumn = 0; deskColumn < 8; deskColumn += 1) {
          const deskIndex = entities.length;
          const deskX = buildingX + 70 + deskColumn * 105 + random() * 12;
          const deskY = buildingY + 90 + deskRow * 145 + random() * 12;

          entities.push({
            id: `${buildingId}-desk-${deskRow}-${deskColumn}`,
            kind: "desk",
            label: `Desk ${deskRow + 1}-${deskColumn + 1}`,
            x: deskX,
            y: deskY,
            width: 54,
            height: 36,
            metadata: buildMetadata("desk", row, column),
            description: "Basic desk block used to inflate the dataset size for the starter.",
            updatedAt: buildTimestamp(deskIndex),
          });
        }
      }

      for (let deviceIndex = 0; deviceIndex < 8; deviceIndex += 1) {
        const itemIndex = entities.length;
        const deviceX = buildingX + 100 + (deviceIndex % 4) * 220 + random() * 16;
        const deviceY =
          buildingY + buildingHeight - 120 + Math.floor(deviceIndex / 4) * 40;

        entities.push({
          id: `${buildingId}-device-${deviceIndex}`,
          kind: "device",
          label: `Device ${deviceIndex + 1}`,
          x: deviceX,
          y: deviceY,
          metadata: {
            ...buildMetadata("device", row, column),
            battery: 40 + Math.round(random() * 60),
          },
          description: "Device point entity. Rendered as a simple circle.",
          updatedAt: buildTimestamp(itemIndex),
        });
      }

      for (let sensorIndex = 0; sensorIndex < 4; sensorIndex += 1) {
        const itemIndex = entities.length;
        const sensorX =
          sensorIndex % 2 === 0 ? buildingX + 16 : buildingX + buildingWidth - 16;
        const sensorY =
          sensorIndex < 2 ? buildingY + 16 : buildingY + buildingHeight - 16;

        entities.push({
          id: `${buildingId}-sensor-${sensorIndex}`,
          kind: "sensor",
          label: `Sensor ${sensorIndex + 1}`,
          x: sensorX,
          y: sensorY,
          metadata: {
            ...buildMetadata("sensor", row, column),
            temperature: 20 + Math.round(random() * 6),
          },
          description: "Corner sensor used for placeholder inspection data.",
          updatedAt: buildTimestamp(itemIndex),
        });
      }

      const annotationIndex = entities.length;
      entities.push({
        id: `${buildingId}-annotation`,
        kind: "annotation",
        label: `Note ${row + 1}-${column + 1}`,
        x: buildingX + buildingWidth / 2,
        y: buildingY - 24,
        metadata: buildMetadata("annotation", row, column),
        description: "Annotation marker floating near the building entrance.",
        updatedAt: buildTimestamp(annotationIndex),
      });
    }
  }

  return entities;
}
