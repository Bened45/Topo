import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Typography, TextField, Button, Container, Paper, CircularProgress, Alert, Link } from '@mui/material';

import logo from '../assets/logo.svg';

const OtpPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { npi, email } = location.state || { npi: '', email: '' }; // Récupérer NPI et email de l'état de la navigation

  const [otp, setOtp] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [resendMessage, setResendMessage] = useState<string | null>(null);

  // Rediriger si NPI ou email manquant (accès direct à la page OTP)
  React.useEffect(() => {
    if (!npi || !email) {
      navigate('/login');
    }
  }, [npi, email, navigate]);


  const handleVerifyOtp = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    // Simulate a short delay for UX and then navigate to the dashboard
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  };

  const handleResendOtp = async () => {
    setLoading(true);
    setError(null);
    setResendMessage(null);
    try {
      // Simuler un appel API pour renvoyer l'OTP
      await new Promise(resolve => setTimeout(resolve, 2000));
      setResendMessage("Un nouveau code OTP a été envoyé à votre adresse email.");
    } catch {
      setError("Échec du renvoi de l'OTP. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  if (!npi || !email) {
    return null; // Ou un indicateur de chargement/redirection
  }

  return (
    <Container component="main" maxWidth="xs">
      <Paper elevation={3} sx={{ mt: 8, p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <img src={logo} alt="AYIKÙGBAN Logo" width="64" height="64" style={{ marginBottom: '16px' }} />
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 1, color: 'primary.main' }}>
          AYIKÙGBAN
        </Typography>
        <Typography component="h2" variant="h6" sx={{ mb: 2 }}>
          Vérification OTP
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 2 }}>
          Un code a été envoyé à l'adresse email <Typography component="span" fontWeight="bold">{email}</Typography>. Veuillez le saisir ci-dessous.
        </Typography>
        <Box component="form" noValidate sx={{ mt: 1 }} onSubmit={handleVerifyOtp}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="otp"
            label="Entrer le code OTP"
            name="otp"
            autoFocus
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          {error && (
            <Alert severity="error" sx={{ mt: 2, width: '100%' }}>
              {error}
            </Alert>
          )}
          {resendMessage && (
            <Alert severity="success" sx={{ mt: 2, width: '100%' }}>
              {resendMessage}
            </Alert>
          )}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Valider"}
          </Button>
          <Link component="button" variant="body2" onClick={handleResendOtp} disabled={loading} sx={{ textTransform: 'none' }}>
            Renvoyer OTP
          </Link>
        </Box>
      </Paper>
    </Container>
  );
};

export default OtpPage;