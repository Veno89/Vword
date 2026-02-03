import React, { useEffect, useState } from 'react';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';
import { Board } from './Board';
import { Rack } from './Rack';

export const GameRoom: React.FC = () => {
  const { socket } = useSocket();
  const { user } = useAuth();
  const [game, setGame] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!socket) return;

    socket.on('game_created', (newGame) => {
      setGame(newGame);
      setLoading(false);
    });

    socket.on('game_joined', (updatedGame) => {
      setGame(updatedGame);
      setLoading(false);
    });

    socket.on('game_updated', (updatedGame) => {
        setGame(updatedGame);
    });

    return () => {
      socket.off('game_created');
      socket.off('game_joined');
      socket.off('game_updated');
    };
  }, [socket]);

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

  const myPlayer = game.players.find((p: any) => p.userId === user?.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '20px' }}>
      <div style={{ marginBottom: '10px', color: 'white' }}>
        Game ID: <strong>{game.id}</strong> | Status: {game.status}
      </div>
      <div style={{ display: 'flex', gap: '20px' }}>
         <div style={{ color: 'white' }}>
             <h3>Players</h3>
             {game.players.map((p: any) => (
                 <div key={p.userId}>{p.username}: {p.score}</div>
             ))}
         </div>
         <Board board={game.board} />
      </div>

      {myPlayer && (
          <Rack tiles={myPlayer.rack} />
      )}
    </div>
  );
};
