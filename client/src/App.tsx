import React, { useState } from 'react';
import './App.css';
import { useSocket } from './context/SocketContext';

function App() {
  const [user, setUser] = useState<string | null>(null);
  const { isConnected } = useSocket();

  return (
    <div className="App">
      <header className="App-header">
        <h1>Vword</h1>
        <div style={{ margin: '10px', padding: '5px', backgroundColor: isConnected ? '#4caf50' : '#f44336', color: 'white', borderRadius: '4px' }}>
          Server Status: {isConnected ? 'Connected' : 'Disconnected'}
        </div>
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
