// Placeholder for tile logic
// This will be replaced with full tile bag and rack implementation

export const TILE_BAG = [
  { letter: 'A', value: 1, count: 9 },
  { letter: 'B', value: 3, count: 2 },
  { letter: 'C', value: 3, count: 2 },
  // ... add all tiles as per Wordfeud/Scrabble rules
];

export function getInitialRack() {
  // Return 7 random tiles from the bag (placeholder logic)
  return TILE_BAG.slice(0, 7).map(tile => tile.letter);
}
