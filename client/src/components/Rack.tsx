import React from 'react';
import { Tile } from './Tile';
import { TileType } from '../types';

interface RackProps {
  tiles: TileType[];
  selectedTileIndex: number | null;
  hiddenIndices: number[]; // Indices of tiles currently on the board
  onTileClick: (index: number) => void;
}

export const Rack: React.FC<RackProps> = ({ tiles, selectedTileIndex, hiddenIndices, onTileClick }) => {
  return (
    <div style={{ display: 'flex', gap: '5px', padding: '10px', backgroundColor: '#5d4037', borderRadius: '4px', marginTop: '10px', justifyContent: 'center', minHeight: '50px', minWidth: '300px' }}>
      {tiles.map((tile, index) => {
        if (hiddenIndices.includes(index)) {
          // Render a placeholder or nothing
           return <div key={index} style={{ width: '30px', height: '30px', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: '4px' }} />;
        }
        return (
          <Tile
            key={index}
            letter={tile.letter}
            value={tile.value}
            selected={selectedTileIndex === index}
            onClick={() => onTileClick(index)}
          />
        );
      })}
    </div>
  );
};
