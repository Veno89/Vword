import React from 'react';
import { Tile } from './Tile';

interface RackProps {
  tiles: { letter: string; value: number }[];
}

export const Rack: React.FC<RackProps> = ({ tiles }) => {
  return (
    <div style={{ display: 'flex', gap: '5px', padding: '10px', backgroundColor: '#5d4037', borderRadius: '4px', marginTop: '10px', justifyContent: 'center' }}>
      {tiles.map((tile, index) => (
        <Tile key={index} letter={tile.letter} value={tile.value} />
      ))}
    </div>
  );
};
