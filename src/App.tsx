import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import Metrics from './pages/Metrics/Metrics';
import Rules from './pages/Rules/Rules';
import Campaigns from './pages/Campaigns/Campaigns';
import Trends from './pages/Trends/Trends';
import Forecast from './pages/Forecast/Forecast';
import PlatformIntegration from './pages/PlatformIntegration/PlatformIntegration';
import Communication from './pages/Communication/Communication';
import Display from './pages/Display/Display';
import Login from './pages/Auth/Login';
import { useAuth } from './hooks/useAuth';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#f50057',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 500,
    },
    h6: {
      fontWeight: 500,
    },
  },
});

const App: React.FC = () => {
  const { user } = useAuth();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {user ? (
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/metrics" element={<Metrics />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/trends" element={<Trends />} />
            <Route path="/forecast" element={<Forecast />} />
            <Route path="/platform-integration" element={<PlatformIntegration />} />
            <Route path="/communication" element={<Communication />} />
            <Route path="/display" element={<Display />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Layout>
      ) : (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      )}
    </ThemeProvider>
  );
};

export default App;