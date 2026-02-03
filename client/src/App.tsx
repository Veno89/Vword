import React from 'react';
import './App.css';
import { useSocket } from './context/SocketContext';
import { useAuth } from './context/AuthContext';
import { AuthForm } from './components/AuthForm';
import { GameRoom } from './components/GameRoom';

function App() {
  const { isConnected } = useSocket();
  const { user, logout } = useAuth();

  return (
    <div className="App">
      <header className="App-header">
        <h1>Vword</h1>
        <div style={{ margin: '10px', padding: '5px', backgroundColor: isConnected ? '#4caf50' : '#f44336', color: 'white', borderRadius: '4px' }}>
          Server Status: {isConnected ? 'Connected' : 'Disconnected'}
        </div>

        {!user ? (
          <AuthForm />
        ) : (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
              <h3>Welcome, {user.username}!</h3>
              <button onClick={logout} style={{ padding: '5px 10px', cursor: 'pointer' }}>Logout</button>
            </div>

            <GameRoom />
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
