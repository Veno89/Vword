# Vword

A full-stack Wordfeud clone built with React, Node.js/Express, MongoDB, and Socket.IO.

## Features
- **Multiplayer Word Game:** Create and join games in real-time.
- **Interactive Board:** Place tiles, recall moves, and submit plays.
- **Authentication:** User registration and login (JWT).
- **Resilient Backend:** Works with MongoDB or falls back to in-memory storage for quick testing.

## Tech Stack
- **Frontend:** React (TypeScript), Socket.IO Client
- **Backend:** Node.js, Express, Socket.IO
- **Database:** MongoDB (Mongoose)

## Getting Started

To run the game locally, you will need two terminal windows.

### 1. Start the Backend
```bash
cd server
npm install
npm start
```
*Note: If you don't have MongoDB running, the server will automatically switch to "Mock User Model" mode, allowing you to register and play with data stored in memory (reset on restart).*

### 2. Start the Frontend
```bash
cd client
npm install
npm start
```
The application will open at `http://localhost:3000`.

## How to Play

1.  **Register:** Click "Need an account? Register" on the home screen. Enter a username and password.
2.  **Create Game:** Once logged in, click "Create New Game". This will generate a Game ID.
3.  **Join Game:** Open a second browser window (or Incognito), register as a different user, and click "Join Game". Enter the Game ID from the first player.
4.  **Gameplay:**
    -   **Select Tile:** Click a tile in your rack to select it (highlighted gold).
    -   **Place Tile:** Click an empty square on the board to place the selected tile.
    -   **Recall:** Click "Recall" to return all unplayed tiles to your rack.
    -   **Play:** Click "PLAY" to submit your move. The turn will pass to the other player.

## Development Notes
-   **Structure:**
    -   `server/`: Backend API and Socket logic.
    -   `client/`: React Frontend.
-   **Game Logic:** Core rules (board setup, validation, scoring) are located in `server/utils/gameLogic.js`.
