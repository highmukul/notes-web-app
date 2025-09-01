// /src/App.jsx
import React, { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from './theme';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignUpPage';
import { NotesApp } from './pages/NotesApp';
import { AuthProvider} from './context/AuthProvider';
import { useAuth } from './context/auth-context';

function Root() {
  const [view, setView] = useState('home'); // 'home' | 'login' | 'signup' | 'app'
  const { user, ready } = useAuth();

  if (!ready) return null;

  if (user) return <NotesApp />;

  if (view === 'login') return <LoginPage onLogin={() => setView('app')} goSignup={() => setView('signup')} />;
  if (view === 'signup') return <SignupPage onComplete={() => setView('app')} />;
  return <HomePage onGetStarted={() => setView('login')} />;
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Root />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
