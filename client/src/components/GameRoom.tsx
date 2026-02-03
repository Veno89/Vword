import React, { useEffect, useState } from 'react';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';
import { Board } from './Board';
import { Rack } from './Rack';
import { GameState, PlacedTile } from '../types';

export const GameRoom: React.FC = () => {
  const { socket } = useSocket();
  const { user } = useAuth();
  const [game, setGame] = useState<GameState | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Gameplay state
  const [selectedTileIndex, setSelectedTileIndex] = useState<number | null>(null);
  const [placedTiles, setPlacedTiles] = useState<PlacedTile[]>([]);

  useEffect(() => {
    if (!socket) return;

    socket.on('game_created', (newGame) => {
      setGame(newGame);
      setLoading(false);
      resetTurnState();
    });

    socket.on('game_joined', (updatedGame) => {
      setGame(updatedGame);
      setLoading(false);
      resetTurnState();
    });

    socket.on('game_updated', (updatedGame) => {
        setGame(updatedGame);
        setLoading(false);
        resetTurnState();
    });

    socket.on('error', (err) => {
        setError(err.message);
        setLoading(false);
        setTimeout(() => setError(null), 3000);
    });

    return () => {
      socket.off('game_created');
      socket.off('game_joined');
      socket.off('game_updated');
      socket.off('error');
    };
  }, [socket]);

  const resetTurnState = () => {
      setPlacedTiles([]);
      setSelectedTileIndex(null);
  };

  const createGame = () => {
    setLoading(true);
    socket?.emit('create_game', { userId: user?.id, username: user?.username });
  };

  const joinGame = () => {
      const gameId = prompt("Enter Game ID:");
      if (gameId) {
          setLoading(true);
          socket?.emit('join_game', { gameId, userId: user?.id, username: user?.username });
      }
  };

  const handleTileClick = (index: number) => {
      if (selectedTileIndex === index) {
          setSelectedTileIndex(null); // Deselect
      } else {
          setSelectedTileIndex(index);
      }
  };

  const handleCellClick = (row: number, col: number) => {
      if (!game) return;
      const myPlayer = game.players.find((p) => p.userId === user?.id);
      if (!myPlayer) return;

      // Check if cell is occupied by board state
      if (game.board[row][col].letter) return;

      // Check if cell is occupied by a placed tile
      const existingPlacedTileIndex = placedTiles.findIndex(t => t.row === row && t.col === col);
      if (existingPlacedTileIndex !== -1) {
          // If clicked on a placed tile, return it to rack
          const newPlacedTiles = [...placedTiles];
          newPlacedTiles.splice(existingPlacedTileIndex, 1);
          setPlacedTiles(newPlacedTiles);
          return;
      }

      // If we have a selected tile, place it
      if (selectedTileIndex !== null) {
          const tile = myPlayer.rack[selectedTileIndex];
          setPlacedTiles([
              ...placedTiles,
              {
                  letter: tile.letter,
                  value: tile.value,
                  row,
                  col,
                  rackIndex: selectedTileIndex
              }
          ]);
          setSelectedTileIndex(null);
      }
  };

  const handleRecall = () => {
      setPlacedTiles([]);
  };

  const handlePlay = () => {
      if (placedTiles.length === 0) return;
      setLoading(true);
      socket?.emit('make_move', {
          gameId: game?.id,
          userId: user?.id,
          move: placedTiles.map(({ letter, value, row, col }) => ({ letter, value, row, col }))
      });
  };

  if (!game) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Game Lobby</h2>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <button onClick={createGame} disabled={loading} style={{ padding: '10px 20px', fontSize: '18px', cursor: 'pointer' }}>
            Create New Game
            </button>
            <button onClick={joinGame} disabled={loading} style={{ padding: '10px 20px', fontSize: '18px', cursor: 'pointer' }}>
            Join Game
            </button>
        </div>
      </div>
    );
  }

  const myPlayer = game.players.find((p) => p.userId === user?.id);
  const isMyTurn = game.players[game.currentPlayerIndex].userId === user?.id;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '20px' }}>
      <div style={{ marginBottom: '10px', color: 'white' }}>
        Game ID: <strong>{game.id}</strong> | Status: {game.status} |
        <span style={{ color: isMyTurn ? '#4caf50' : '#f44336', marginLeft: '10px' }}>
             {isMyTurn ? "YOUR TURN" : "WAITING"}
        </span>
      </div>
      {error && <div style={{ color: 'red', backgroundColor: 'white', padding: '5px' }}>{error}</div>}

      <div style={{ display: 'flex', gap: '20px' }}>
         <div style={{ color: 'white' }}>
             <h3>Players</h3>
             {game.players.map((p) => (
                 <div key={p.userId} style={{ fontWeight: p.userId === user?.id ? 'bold' : 'normal' }}>
                     {p.username}: {p.score}
                 </div>
             ))}

             <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                 <button
                    onClick={handlePlay}
                    disabled={!isMyTurn || placedTiles.length === 0}
                    style={{ padding: '10px', cursor: 'pointer', backgroundColor: '#4caf50', color: 'white', border: 'none' }}
                 >
                     PLAY
                 </button>
                 <button
                    onClick={handleRecall}
                    disabled={placedTiles.length === 0}
                    style={{ padding: '10px', cursor: 'pointer' }}
                 >
                     Recall
                 </button>
             </div>
         </div>
         <Board
            board={game.board}
            placedTiles={placedTiles}
            onCellClick={handleCellClick}
         />
      </div>

      {myPlayer && (
          <Rack
            tiles={myPlayer.rack}
            selectedTileIndex={selectedTileIndex}
            hiddenIndices={placedTiles.map(t => t.rackIndex)}
            onTileClick={handleTileClick}
          />
      )}
    </div>
  );
};
