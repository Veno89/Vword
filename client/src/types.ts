export interface TileType {
  letter: string;
  value: number;
}

export interface BoardCell {
  letter: string | null;
  value: number | null;
  bonus: string | null;
}

export interface Player {
  userId: string;
  username: string;
  score: number;
  rack: TileType[];
}

export interface GameState {
  id: string;
  players: Player[];
  board: BoardCell[][];
  currentPlayerIndex: number;
  status: string;
  bag: TileType[];
}

export interface PlacedTile {
  letter: string;
  value: number;
  row: number;
  col: number;
  rackIndex: number; // To know which tile from rack was used
}
