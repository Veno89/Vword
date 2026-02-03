import React from 'react';
import { Tile } from './Tile';
import { BoardCell, PlacedTile } from '../types';

interface BoardProps {
  board: BoardCell[][];
  placedTiles: PlacedTile[];
  onCellClick: (row: number, col: number) => void;
}

export const Board: React.FC<BoardProps> = ({ board, placedTiles, onCellClick }) => {
  const getCellColor = (bonus: string | null) => {
    switch(bonus) {
      case 'TW': return '#ff7f50'; // Orange
      case 'DW': return '#ffb6c1'; // Pink
      case 'TL': return '#87ceeb'; // Blue
      case 'DL': return '#98fb98'; // Light Green
      default: return '#fff8dc'; // Cream
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(15, 32px)', gap: '1px', backgroundColor: '#333', padding: '5px', border: '5px solid #5d4037' }}>
      {board.map((row, rIndex) => (
        row.map((cell: BoardCell, cIndex: number) => {
          // Check if there is a temporarily placed tile here
          const placedTile = placedTiles.find(t => t.row === rIndex && t.col === cIndex);

          return (
            <div
              key={`${rIndex}-${cIndex}`}
              onClick={() => onCellClick(rIndex, cIndex)}
              style={{
                width: '32px',
                height: '32px',
                backgroundColor: getCellColor(cell.bonus),
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: '10px',
                cursor: 'pointer'
              }}
            >
              {placedTile ? (
                <div style={{ opacity: 0.8 }}> {/* Visual cue for uncommitted tile */}
                  <Tile letter={placedTile.letter} value={placedTile.value} />
                </div>
              ) : cell.letter ? (
                <Tile letter={cell.letter} value={cell.value!} />
              ) : (
                <span style={{ userSelect: 'none' }}>{cell.bonus}</span>
              )}
            </div>
          );
        })
      ))}
    </div>
  );
};
