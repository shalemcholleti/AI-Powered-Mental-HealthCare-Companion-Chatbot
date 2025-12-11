import React, { useState } from 'react';
import { Login } from './components/Login';
import { Chat } from './components/Chat';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = (email: string, password: string) => {
    // In a real app, you'd validate credentials here
    setIsAuthenticated(true);
  };

  return (
    <div className="min-h-screen">
      {!isAuthenticated ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Chat />
      )}
    </div>
  );
}

export default App;