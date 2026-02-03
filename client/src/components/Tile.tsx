import React from 'react';

interface TileProps {
  letter: string;
  value: number;
  onClick?: () => void;
  selected?: boolean;
}

export const Tile: React.FC<TileProps> = ({ letter, value, onClick, selected }) => {
  return (
    <div
      onClick={onClick}
      style={{
        width: '30px',
        height: '30px',
        backgroundColor: selected ? '#ffd700' : '#f0d9b5',
        border: '1px solid #8b4513',
        borderRadius: '4px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: 'bold',
        position: 'relative',
        color: 'black'
      }}
    >
      {letter}
      <span style={{ fontSize: '8px', position: 'absolute', bottom: '2px', right: '2px' }}>{value}</span>
    </div>
  );
};
