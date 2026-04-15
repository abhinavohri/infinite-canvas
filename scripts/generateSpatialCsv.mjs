import fs from "node:fs";
import path from "node:path";

const outputPath = path.join(process.cwd(), "public", "entities.csv");

const config = {
  seed: 17,
  buildingRows: 18,
  buildingColumns: 20,
  spacingX: 2400,
  spacingY: 1900,
  roomRows: 2,
  roomColumns: 4,
  deskRowsPerRoom: 12,
  deskColumnsPerRoom: 18,
  deviceRowsPerRoom: 8,
  deviceColumnsPerRoom: 14,
  sensorRowsPerRoom: 4,
  sensorColumnsPerRoom: 7,
  annotationsPerRoom: 8,
};

const colorByKind = {
  building: "#324a63",
  room: "#427a75",
  desk: "#89714d",
  device: "#d46f4d",
  sensor: "#5a8c54",
  annotation: "#7e6471",
};

function createRandom(seed) {
  let value = seed >>> 0;

  return () => {
    value = (Math.imul(1664525, value) + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function csvEscape(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function createWriter(targetPath) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  return fs.createWriteStream(targetPath);
}

async function writeLine(stream, line) {
  if (!stream.write(line)) {
    await new Promise((resolve) => stream.once("drain", resolve));
  }
}

function buildZone(row, column, roomRow, roomColumn) {
  return `B${row + 1}-${column + 1}/R${roomRow + 1}${String.fromCharCode(65 + roomColumn)}`;
}

async function generate() {
  const random = createRandom(config.seed);
  const stream = createWriter(outputPath);
  let rowCount = 0;

  await writeLine(
    stream,
    [
      "entity_id",
      "label",
      "parent_id",
      "cluster_id",
      "kind",
      "X",
      "Y",
      "width",
      "height",
      "color",
      "importance",
      "density_band",
      "status",
      "detail_level",
      "zone",
    ].join(",") + "\n",
  );

  const rowOffset = (config.buildingRows - 1) / 2;
  const columnOffset = (config.buildingColumns - 1) / 2;

  for (let buildingRow = 0; buildingRow < config.buildingRows; buildingRow += 1) {
    for (
      let buildingColumn = 0;
      buildingColumn < config.buildingColumns;
      buildingColumn += 1
    ) {
      const clusterId = `cluster-${buildingRow}-${buildingColumn}`;
      const buildingId = `building-${buildingRow}-${buildingColumn}`;
      const buildingWidth = 1260 + Math.round(random() * 120);
      const buildingHeight = 900 + Math.round(random() * 80);
      const buildingX =
        (buildingColumn - columnOffset) * config.spacingX -
        buildingWidth / 2 +
        (random() - 0.5) * 120;
      const buildingY =
        (buildingRow - rowOffset) * config.spacingY -
        buildingHeight / 2 +
        (random() - 0.5) * 100;
      const buildingStatus = random() > 0.15 ? "active" : "maintenance";

      await writeLine(
        stream,
        [
          buildingId,
          `Building ${buildingRow + 1}-${buildingColumn + 1}`,
          "",
          clusterId,
          "building",
          buildingX.toFixed(3),
          buildingY.toFixed(3),
          buildingWidth,
          buildingHeight,
          colorByKind.building,
          1000 + buildingRow * 3 + buildingColumn,
          "macro",
          buildingStatus,
          0,
          `B${buildingRow + 1}-${buildingColumn + 1}`,
        ]
          .map(csvEscape)
          .join(",") + "\n",
      );
      rowCount += 1;

      const roomWidth = Math.floor((buildingWidth - 180) / config.roomColumns);
      const roomHeight = Math.floor((buildingHeight - 140) / config.roomRows);

      for (let roomRow = 0; roomRow < config.roomRows; roomRow += 1) {
        for (let roomColumn = 0; roomColumn < config.roomColumns; roomColumn += 1) {
          const roomId = `${buildingId}-room-${roomRow}-${roomColumn}`;
          const zone = buildZone(
            buildingRow,
            buildingColumn,
            roomRow,
            roomColumn,
          );
          const roomX = buildingX + 50 + roomColumn * (roomWidth + 14);
          const roomY = buildingY + 50 + roomRow * (roomHeight + 22);
          const roomStatus = random() > 0.08 ? "active" : "staged";

          await writeLine(
            stream,
            [
              roomId,
              `Room ${roomRow + 1}${String.fromCharCode(65 + roomColumn)}`,
              buildingId,
              clusterId,
              "room",
              roomX.toFixed(3),
              roomY.toFixed(3),
              roomWidth,
              roomHeight,
              colorByKind.room,
              700 + roomRow * 50 + roomColumn * 20,
              "room",
              roomStatus,
              1,
              zone,
            ]
              .map(csvEscape)
              .join(",") + "\n",
          );
          rowCount += 1;

          const deskMarginX = 10;
          const deskMarginY = 10;
          const deskStepX =
            (roomWidth - deskMarginX * 2) / (config.deskColumnsPerRoom + 1);
          const deskStepY =
            (roomHeight - deskMarginY * 2) / (config.deskRowsPerRoom + 1);

          for (
            let deskRow = 0;
            deskRow < config.deskRowsPerRoom;
            deskRow += 1
          ) {
            for (
              let deskColumn = 0;
              deskColumn < config.deskColumnsPerRoom;
              deskColumn += 1
            ) {
              const deskX =
                roomX + deskMarginX + (deskColumn + 1) * deskStepX + (random() - 0.5) * 3;
              const deskY =
                roomY + deskMarginY + (deskRow + 1) * deskStepY + (random() - 0.5) * 3;

              await writeLine(
                stream,
                [
                  `${roomId}-desk-${deskRow}-${deskColumn}`,
                  `Desk ${deskRow + 1}-${deskColumn + 1}`,
                  roomId,
                  clusterId,
                  "desk",
                  deskX.toFixed(3),
                  deskY.toFixed(3),
                  12,
                  8,
                  colorByKind.desk,
                  140 + deskRow * 2 + deskColumn,
                  "deep",
                  "active",
                  2,
                  zone,
                ]
                  .map(csvEscape)
                  .join(",") + "\n",
              );
              rowCount += 1;
            }
          }

          const deviceStepX =
            (roomWidth - 20) / (config.deviceColumnsPerRoom + 1);
          const deviceStepY =
            (roomHeight - 20) / (config.deviceRowsPerRoom + 1);

          for (
            let deviceRow = 0;
            deviceRow < config.deviceRowsPerRoom;
            deviceRow += 1
          ) {
            for (
              let deviceColumn = 0;
              deviceColumn < config.deviceColumnsPerRoom;
              deviceColumn += 1
            ) {
              const deviceX =
                roomX + 10 + (deviceColumn + 1) * deviceStepX + (random() - 0.5) * 3;
              const deviceY =
                roomY + 10 + (deviceRow + 1) * deviceStepY + (random() - 0.5) * 3;
              const deviceStatus = random() > 0.1 ? "active" : "warning";

              await writeLine(
                stream,
                [
                  `${roomId}-device-${deviceRow}-${deviceColumn}`,
                  `Device ${deviceRow + 1}-${deviceColumn + 1}`,
                  roomId,
                  clusterId,
                  "device",
                  deviceX.toFixed(3),
                  deviceY.toFixed(3),
                  0,
                  0,
                  colorByKind.device,
                  80 + deviceRow * 2 + deviceColumn,
                  "deep",
                  deviceStatus,
                  3,
                  zone,
                ]
                  .map(csvEscape)
                  .join(",") + "\n",
              );
              rowCount += 1;
            }
          }

          const sensorStepX =
            (roomWidth - 18) / (config.sensorColumnsPerRoom + 1);
          const sensorStepY =
            (roomHeight - 18) / (config.sensorRowsPerRoom + 1);

          for (
            let sensorRow = 0;
            sensorRow < config.sensorRowsPerRoom;
            sensorRow += 1
          ) {
            for (
              let sensorColumn = 0;
              sensorColumn < config.sensorColumnsPerRoom;
              sensorColumn += 1
            ) {
              const sensorX =
                roomX + 9 + (sensorColumn + 1) * sensorStepX + (random() - 0.5) * 3;
              const sensorY =
                roomY + 9 + (sensorRow + 1) * sensorStepY + (random() - 0.5) * 3;

              await writeLine(
                stream,
                [
                  `${roomId}-sensor-${sensorRow}-${sensorColumn}`,
                  `Sensor ${sensorRow + 1}-${sensorColumn + 1}`,
                  roomId,
                  clusterId,
                  "sensor",
                  sensorX.toFixed(3),
                  sensorY.toFixed(3),
                  0,
                  0,
                  colorByKind.sensor,
                  40 + sensorRow * 2 + sensorColumn,
                  "deep",
                  "active",
                  3,
                  zone,
                ]
                  .map(csvEscape)
                  .join(",") + "\n",
              );
              rowCount += 1;
            }
          }

          for (
            let annotationIndex = 0;
            annotationIndex < config.annotationsPerRoom;
            annotationIndex += 1
          ) {
            const annotationX =
              roomX + 28 + (annotationIndex / config.annotationsPerRoom) * (roomWidth - 56);
            const annotationY =
              roomY + 20 + (annotationIndex % 2) * (roomHeight - 40);

            await writeLine(
              stream,
              [
                `${roomId}-annotation-${annotationIndex}`,
                `Note ${annotationIndex + 1}`,
                roomId,
                clusterId,
                "annotation",
                annotationX.toFixed(3),
                annotationY.toFixed(3),
                0,
                0,
                colorByKind.annotation,
                30 + annotationIndex,
                "deep",
                annotationIndex % 2 === 0 ? "active" : "queued",
                4,
                zone,
              ]
                .map(csvEscape)
                .join(",") + "\n",
            );
            rowCount += 1;
          }
        }
      }
    }
  }

  await new Promise((resolve, reject) => {
    stream.end((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });

  console.log(`Generated ${rowCount.toLocaleString()} entities at ${outputPath}`);
}

generate().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
