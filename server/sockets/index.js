const { initializeBoard, initializeBag, drawTiles, validateMove, updateBoard, calculateScore } = require('../utils/gameLogic');
const Game = require('../models/Game'); // Or mock if not using Mongo
// const User = require('../models/User');

// Simple in-memory game store for rapid prototyping if DB issues persist
const games = {};

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });

    socket.on('create_game', async ({ userId, username }) => {
      try {
        const gameId = Math.random().toString(36).substring(2, 9);
        const bag = initializeBag();
        const board = initializeBoard();
        const playerRack = drawTiles(bag, 7);

        const newGame = {
          id: gameId,
          players: [{
            userId,
            username,
            rack: playerRack,
            score: 0
          }],
          board,
          bag,
          currentPlayerIndex: 0,
          status: 'waiting'
        };

        games[gameId] = newGame;

        socket.join(gameId);
        socket.emit('game_created', newGame);
        console.log(`Game created: ${gameId} by ${username}`);
      } catch (err) {
        console.error(err);
        socket.emit('error', { message: 'Failed to create game' });
      }
    });

    socket.on('join_game', ({ gameId, userId, username }) => {
      const game = games[gameId];
      if (!game) {
        return socket.emit('error', { message: 'Game not found' });
      }

      if (game.players.some(p => p.userId === userId)) {
        // Re-join logic
        socket.join(gameId);
        socket.emit('game_joined', game);
        return;
      }

      if (game.players.length >= 2) {
        return socket.emit('error', { message: 'Game is full' });
      }

      const playerRack = drawTiles(game.bag, 7);
      game.players.push({
        userId,
        username,
        rack: playerRack,
        score: 0
      });
      game.status = 'active';

      socket.join(gameId);
      io.to(gameId).emit('game_updated', game);
      console.log(`User ${username} joined game ${gameId}`);
    });

    socket.on('get_game', (gameId) => {
        const game = games[gameId];
        if (game) {
            socket.emit('game_updated', game);
        }
    });

    socket.on('make_move', ({ gameId, userId, move }) => {
        const game = games[gameId];
        if (!game) return socket.emit('error', { message: 'Game not found' });

        const playerIndex = game.players.findIndex(p => p.userId === userId);
        if (playerIndex === -1) return socket.emit('error', { message: 'Player not in game' });

        if (game.currentPlayerIndex !== playerIndex) {
            return socket.emit('error', { message: 'Not your turn' });
        }

        const validation = validateMove(game, move, userId);
        if (!validation.valid) {
            return socket.emit('error', { message: validation.message });
        }

        // Apply Move
        updateBoard(game, move);
        const score = calculateScore(game, move);
        game.players[playerIndex].score += score;

        // Remove tiles from rack
        const player = game.players[playerIndex];
        // For each tile played, remove one instance of that letter from rack
        move.forEach(playedTile => {
            const index = player.rack.findIndex(r => r.letter === playedTile.letter);
            if (index !== -1) player.rack.splice(index, 1);
        });

        // Refill Rack
        const newTiles = drawTiles(game.bag, 7 - player.rack.length);
        player.rack.push(...newTiles);

        // Switch Turn
        game.currentPlayerIndex = (game.currentPlayerIndex + 1) % game.players.length;

        // Broadcast
        io.to(gameId).emit('game_updated', game);
        console.log(`Move made in game ${gameId} by ${userId}. Score: ${score}`);
    });
  });
};
