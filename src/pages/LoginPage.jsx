// /src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Paper, Alert } from '@mui/material';
import { useAuth } from '../context/auth-context';

export const LoginPage = ({ onLogin, goSignup }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }
    try {
      await login(email, password);
      onLogin();
    } catch {
      setError('Invalid email or password.');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h5" sx={{ mb: 1 }}>Welcome Back</Typography>
        <Typography variant="body2" sx={{ opacity: 0.8, mb: 2 }}>Sign in to continue</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Box component="form" onSubmit={handleLogin}>
          <TextField fullWidth label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} sx={{ mb: 2 }} />
          <TextField fullWidth label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} sx={{ mb: 3 }} />
          <Button fullWidth variant="contained" size="large" type="submit">Log In</Button>
        </Box>
        <Button onClick={goSignup} sx={{ mt: 2 }}>Need an account? Sign up</Button>
      </Paper>
    </Container>
  );
};
