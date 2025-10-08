import React, { useState } from 'react';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, error, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
  };

  const handleDemoLogin = async (role: string) => {
    switch (role) {
      case 'admin':
        await login('admin@example.com', 'password');
        break;
      case 'manager':
        await login('manager@example.com', 'password');
        break;
      case 'analyst':
        await login('analyst@example.com', 'password');
        break;
      default:
        break;
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            padding: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Typography component="h1" variant="h5">
            Ad Campaign Alerting System
          </Typography>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </Box>

          <Box sx={{ mt: 3, width: '100%' }}>
            <Typography variant="subtitle1" align="center" sx={{ mb: 2 }}>
              Quick Demo Login
            </Typography>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel id="demo-role-label">Select Role</InputLabel>
              <Select
                labelId="demo-role-label"
                id="demo-role"
                label="Select Role"
                defaultValue=""
                onChange={(e) => handleDemoLogin(e.target.value)}
              >
                <MenuItem value="admin">Admin</MenuItem>
                <MenuItem value="manager">Manager</MenuItem>
                <MenuItem value="analyst">Analyst</MenuItem>
              </Select>
            </FormControl>
            <Typography variant="caption" color="text.secondary" align="center" display="block">
              Select a role to instantly log in with demo credentials
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;