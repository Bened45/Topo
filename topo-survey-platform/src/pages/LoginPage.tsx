import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button, Container, Paper, CircularProgress, Alert } from '@mui/material';

import logo from '../assets/logo.svg';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [npi, setNpi] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);


  const handleSendOtp = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    // Simulate a short delay for UX and then navigate to the OTP page
    setTimeout(() => {
      navigate('/otp', { state: { npi, email } });
    }, 1000);
  };

  return (
    <Container component="main" maxWidth="xs">
      <Paper elevation={3} sx={{ mt: 8, p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <img src={logo} alt="AYIKÙGBAN Logo" width="64" height="64" style={{ marginBottom: '16px' }} />
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 1, color: 'primary.main' }}>
          AYIKÙGBAN
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Bienvenue ! Connectez-vous pour continuer.
        </Typography>
        <Typography component="h2" variant="h6" sx={{ mb: 2 }}>
          Authentification
        </Typography>
        <Box component="form" noValidate sx={{ mt: 1 }} onSubmit={handleSendOtp}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="npi"
            label="NPI (Numéro Personnel d'Identification)"
            name="npi"
            autoFocus
            value={npi}
            onChange={(e) => setNpi(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Adresse Email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Envoyer OTP"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default LoginPage;