import React from 'react';
import { UserProvider } from './contexts/UserContext';
import HomePage from './pages/HomePage';

function App() {
  return (
    <UserProvider>
      <div className="App">
        <HomePage />
      </div>
    </UserProvider>
  );
}

export default App;