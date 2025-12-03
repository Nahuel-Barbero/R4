import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import InitialChoice from './pages/InitialChoice';
import Login from './components/Login';
import './index.css';

function RootController() {
  const [view, setView] = useState('initial'); // 'initial' | 'app' | 'login'
  const [authUser, setAuthUser] = useState(null); // null | {id,email,...}

  const go = (next) => setView(next);

  const onLoginSuccess = (user) => {
    setAuthUser(user);
    setView('app');
  };

  if (view === 'initial') {
    return <InitialChoice onSelect={go} />;
  }

  if (view === 'app') {
    return (
      <App
        isAuth={!!authUser}
        authUser={authUser}
        onBack={() => setView('initial')}
        navigateToLogin={() => setView('login')}
      />
    );
  }

  if (view === 'login') {
    return <Login onBack={() => setView('initial')} onLoginSuccess={onLoginSuccess} />;
  }

  return null;
}

const root = createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <RootController />
  </BrowserRouter>
);
