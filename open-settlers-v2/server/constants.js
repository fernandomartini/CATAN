// Game Constants
const TILE_TYPES = [
  ...Array(4).fill('WOOD'),
  ...Array(4).fill('SHEEP'),
  ...Array(4).fill('WHEAT'),
  ...Array(3).fill('BRICK'),
  ...Array(3).fill('ORE'),
  'DESERT'
]; // Total 19

const NUMBER_TOKENS = [2, 3, 3, 4, 4, 5, 5, 6, 6, 8, 8, 9, 9, 10, 10, 11, 11, 12]; // Total 18

const BUILDING_COSTS = {
  ROAD: { brick: 1, wood: 1 },
  SETTLEMENT: { brick: 1, wood: 1, sheep: 1, wheat: 1 },
  CITY: { ore: 3, wheat: 2 },
  DEV_CARD: { ore: 1, sheep: 1, wheat: 1 }
};

const DEV_CARD_COUNTS = {
  KNIGHT: 14,
  VP: 5,
  ROAD_BUILDING: 2,
  YEAR_OF_PLENTY: 2,
  MONOPOLY: 2
};

module.exports = { TILE_TYPES, NUMBER_TOKENS, BUILDING_COSTS, DEV_CARD_COUNTS };
    