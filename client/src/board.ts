// Placeholder for board logic
// This will be replaced with full board implementation

const BOARD_SIZE = 15;

export function getInitialBoard() {
  // Create a 15x15 empty board
  return Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null));
}
