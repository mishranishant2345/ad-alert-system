import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  Divider,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useAlerts } from '../../hooks/useAlerts';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const DashboardPage: React.FC = () => {
  const { alerts } = useAlerts();
  const [timeRange, setTimeRange] = useState('7d');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedMetric, setSelectedMetric] = useState('ctr');

  // Mock data for KPIs
  const kpiData = {
    ctr: {
      value: '2.4%',
      change: '+0.3%',
      trend: 'up',
      anomalies: 2,
    },
    cpc: {
      value: '$1.25',
      change: '-$0.10',
      trend: 'down',
      anomalies: 0,
    },
    conversions: {
      value: '1,245',
      change: '+12%',
      trend: 'up',
      anomalies: 0,
    },
    spend: {
      value: '$15,420',
      change: '+$1,200',
      trend: 'up',
      anomalies: 1,
    },
    roas: {
      value: '3.2x',
      change: '-0.1x',
      trend: 'down',
      anomalies: 1,
    },
    impressions: {
      value: '1.2M',
      change: '+5%',
      trend: 'up',
      anomalies: 0,
    },
  };

  // Mock chart data
  const chartData = {
    ctr: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: 'CTR %',
          data: [2.1, 2.3, 2.2, 2.4, 2.0, 2.5, 2.4],
          borderColor: 'rgb(53, 162, 235)',
          backgroundColor: 'rgba(53, 162, 235, 0.2)',
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Expected Range',
          data: [2.2, 2.2, 2.2, 2.2, 2.2, 2.2, 2.2],
          borderColor: 'rgba(75, 192, 192, 0.5)',
          borderDashed: [5, 5],
          borderWidth: 1,
          pointRadius: 0,
          fill: false,
        },
      ],
    },
    cpc: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: 'CPC $',
          data: [1.35, 1.32, 1.30, 1.28, 1.25, 1.22, 1.25],
          borderColor: 'rgb(75, 192, 192)',
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          fill: true,
          tension: 0.4,
        },
      ],
    },
    conversions: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: 'Conversions',
          data: [165, 170, 180, 190, 175, 185, 180],
          borderColor: 'rgb(255, 159, 64)',
          backgroundColor: 'rgba(255, 159, 64, 0.2)',
          fill: true,
          tension: 0.4,
        },
      ],
    },
    spend: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: 'Spend $',
          data: [2100, 2200, 2150, 2300, 2250, 2200, 2220],
          borderColor: 'rgb(255, 99, 132)',
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Budget',
          data: [2300, 2300, 2300, 2300, 2300, 2300, 2300],
          borderColor: 'rgba(255, 99, 132, 0.5)',
          borderDashed: [5, 5],
          borderWidth: 1,
          pointRadius: 0,
          fill: false,
        },
      ],
    },
    roas: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: 'ROAS',
          data: [3.3, 3.2, 3.3, 3.1, 3.2, 3.0, 3.2],
          borderColor: 'rgb(153, 102, 255)',
          backgroundColor: 'rgba(153, 102, 255, 0.2)',
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Target',
          data: [3.0, 3.0, 3.0, 3.0, 3.0, 3.0, 3.0],
          borderColor: 'rgba(153, 102, 255, 0.5)',
          borderDashed: [5, 5],
          borderWidth: 1,
          pointRadius: 0,
          fill: false,
        },
      ],
    },
    impressions: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: 'Impressions',
          data: [165000, 170000, 175000, 172000, 178000, 180000, 182000],
          borderColor: 'rgb(54, 162, 235)',
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          fill: true,
          tension: 0.4,
        },
      ],
    },
  };

  // Chart options
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
    interaction: {
      mode: 'nearest' as const,
      axis: 'x' as const,
      intersect: false,
    },
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleTimeRangeChange = (event: any) => {
    setTimeRange(event.target.value);
  };

  const handleMetricSelect = (metric: string) => {
    setSelectedMetric(metric);
    handleMenuClose();
  };

  // Filter active alerts
  const activeAlerts = alerts.filter((alert) => !alert.resolved);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Campaign Performance Dashboard
        </Typography>
        <FormControl sx={{ minWidth: 120 }} size="small">
          <InputLabel id="time-range-label">Time Range</InputLabel>
          <Select
            labelId="time-range-label"
            id="time-range"
            value={timeRange}
            label="Time Range"
            onChange={handleTimeRangeChange}
          >
            <MenuItem value="24h">Last 24 Hours</MenuItem>
            <MenuItem value="7d">Last 7 Days</MenuItem>
            <MenuItem value="30d">Last 30 Days</MenuItem>
            <MenuItem value="90d">Last 90 Days</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {activeAlerts.length > 0 && (
        <Paper
          sx={{
            p: 2,
            mb: 3,
            bgcolor: 'warning.light',
            color: 'warning.contrastText',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <WarningIcon sx={{ mr: 2 }} />
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              {activeAlerts.length} Active Anomalies Detected
            </Typography>
            <Typography variant="body2">
              {activeAlerts.length === 1
                ? 'There is 1 active anomaly that requires your attention.'
                : `There are ${activeAlerts.length} active anomalies that require your attention.`}
            </Typography>
          </Box>
          <Button
            variant="contained"
            color="warning"
            size="small"
            sx={{ ml: 'auto', color: 'white' }}
          >
            View All Alerts
          </Button>
        </Paper>
      )}

      <Grid container spacing={3}>
        {/* KPI Cards */}
        {Object.entries(kpiData).map(([key, data]) => (
          <Grid item xs={12} sm={6} md={4} key={key}>
            <Card
              sx={{
                position: 'relative',
                border: data.anomalies > 0 ? '1px solid' : 'none',
                borderColor: 'warning.main',
              }}
            >
              {data.anomalies > 0 && (
                <Chip
                  icon={<WarningIcon />}
                  label={`${data.anomalies} anomaly detected`}
                  color="warning"
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    zIndex: 1,
                  }}
                />
              )}
              <CardContent
                sx={{
                  cursor: 'pointer',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
                onClick={() => handleMetricSelect(key)}
              >
                <Typography color="text.secondary" gutterBottom>
                  {key.toUpperCase()}
                </Typography>
                <Typography variant="h4" component="div">
                  {data.value}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                  {data.trend === 'up' ? (
                    <TrendingUpIcon
                      color={key === 'cpc' ? 'error' : 'success'}
                      fontSize="small"
                      sx={{ mr: 0.5 }}
                    />
                  ) : (
                    <TrendingDownIcon
                      color={key === 'cpc' ? 'success' : 'error'}
                      fontSize="small"
                      sx={{ mr: 0.5 }}
                    />
                  )}
                  <Typography
                    variant="body2"
                    color={
                      (data.trend === 'up' && key !== 'cpc') ||
                      (data.trend === 'down' && key === 'cpc')
                        ? 'success.main'
                        : 'error.main'
                    }
                  >
                    {data.change}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}

        {/* Chart Section */}
        <Grid item xs={12}>
          <Paper
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 400,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography component="h2" variant="h6" color="primary" gutterBottom>
                {selectedMetric.toUpperCase()} Performance Trend
              </Typography>
              <IconButton aria-label="settings" onClick={handleMenuClick}>
                <MoreVertIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                {Object.keys(kpiData).map((metric) => (
                  <MenuItem
                    key={metric}
                    onClick={() => handleMetricSelect(metric)}
                    selected={selectedMetric === metric}
                  >
                    {metric.toUpperCase()}
                  </MenuItem>
                ))}
              </Menu>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ height: '100%', position: 'relative' }}>
              <Line options={chartOptions} data={chartData[selectedMetric as keyof typeof chartData]} />
            </Box>
          </Paper>
        </Grid>

        {/* Recent Alerts */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography component="h2" variant="h6" color="primary" gutterBottom>
              Recent Alerts
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {alerts.length > 0 ? (
              alerts.slice(0, 5).map((alert) => (
                <Box
                  key={alert.id}
                  sx={{
                    p: 2,
                    mb: 1,
                    border: '1px solid',
                    borderColor: alert.resolved ? 'success.light' : 'warning.light',
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {alert.resolved ? (
                    <CheckCircleIcon color="success" sx={{ mr: 2 }} />
                  ) : (
                    <WarningIcon color="warning" sx={{ mr: 2 }} />
                  )}
                  <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="subtitle1">{alert.title}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {alert.timestamp}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {alert.message}
                    </Typography>
                    <Box sx={{ display: 'flex', mt: 1, gap: 1 }}>
                      <Chip
                        label={alert.campaign}
                        size="small"
                        variant="outlined"
                      />
                      <Chip
                        label={alert.metric}
                        size="small"
                        variant="outlined"
                        color="primary"
                      />
                      <Chip
                        label={alert.severity}
                        size="small"
                        color={
                          alert.severity === 'high'
                            ? 'error'
                            : alert.severity === 'medium'
                            ? 'warning'
                            : 'info'
                        }
                      />
                    </Box>
                  </Box>
                  {!alert.resolved && (
                    <Button variant="outlined" size="small" sx={{ ml: 2 }}>
                      Acknowledge
                    </Button>
                  )}
                </Box>
              ))
            ) : (
              <Typography variant="body1" color="text.secondary" align="center" sx={{ py: 3 }}>
                No alerts to display
              </Typography>
            )}
            {alerts.length > 5 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                <Button variant="text">View All Alerts</Button>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DashboardPage;