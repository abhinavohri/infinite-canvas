import { generateMockEntities } from "./generateMockEntities";

export const MOCK_DATASET_CONFIG = {
  seed: 7,
  buildingRows: 14,
  buildingColumns: 24,
  spacingX: 2200,
  spacingY: 1800,
};

export const MOCK_WORLD_ENTITIES = generateMockEntities(MOCK_DATASET_CONFIG);
