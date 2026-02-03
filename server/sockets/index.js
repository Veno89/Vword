module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });

    // Basic Ping/Pong for connection test
    socket.on('ping', () => {
      socket.emit('pong', { message: 'Server is listening' });
    });

    // Join Game
    socket.on('join_game', (gameId) => {
      socket.join(gameId);
      console.log(`Socket ${socket.id} joined game ${gameId}`);
      io.to(gameId).emit('message', { system: true, text: `Player joined` });
    });
  });
};
