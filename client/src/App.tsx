
import React, { useState } from 'react';
import './App.css';

function App() {
  const [user, setUser] = useState<string | null>(null);
  // Placeholder for board, tiles, chat, and login
  return (
    <div className="App">
      <header className="App-header">
        <h1>Vword</h1>
        {!user ? (
          <div>
            <input type="text" placeholder="Enter username" onChange={e => setUser(e.target.value)} />
            <button onClick={() => setUser(user)}>Login</button>
          </div>
        ) : (
          <div>
            <div className="game-board">Game board will appear here</div>
            <div className="tiles-rack">Your tiles will appear here</div>
            <div className="chat-box">Chat will appear here</div>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
