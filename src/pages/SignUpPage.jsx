// /src/pages/SignupPage.jsx
import React, { useState } from 'react';
import { Container, Paper, Typography, TextField, Button, Alert, Box } from '@mui/material';
import { useAuth } from '../context/auth-context';

export const SignupPage = ({ onComplete }) => {
  const { signup } = useAuth();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      await signup(email, password, name);
      onComplete();
    } catch  {
      setErr('Failed to sign up. Try a different email.');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h5" sx={{ mb: 1 }}>Create Account</Typography>
        <Typography variant="body2" sx={{ opacity: 0.8, mb: 2 }}>Join to save notes in the cloud.</Typography>
        {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}
        <Box component="form" onSubmit={handleSubmit}>
          <TextField fullWidth label="Name" value={name} onChange={(e) => setName(e.target.value)} sx={{ mb: 2 }} />
          <TextField fullWidth type="email" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} sx={{ mb: 2 }} />
          <TextField fullWidth type="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)} sx={{ mb: 3 }} />
          <Button fullWidth variant="contained" size="large" type="submit">Sign Up</Button>
        </Box>
      </Paper>
    </Container>
  );
};
