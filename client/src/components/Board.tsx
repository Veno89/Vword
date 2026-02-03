import React from 'react';
import { Tile } from './Tile';

interface BoardProps {
  board: any[][];
}

export const Board: React.FC<BoardProps> = ({ board }) => {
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
        row.map((cell: any, cIndex: number) => (
          <div
            key={`${rIndex}-${cIndex}`}
            style={{
              width: '32px',
              height: '32px',
              backgroundColor: getCellColor(cell.bonus),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '10px'
            }}
          >
            {cell.letter ? (
               <Tile letter={cell.letter} value={cell.value} />
            ) : (
               <span>{cell.bonus}</span>
            )}
          </div>
        ))
      ))}
    </div>
  );
};
