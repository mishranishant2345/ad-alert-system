import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  TextField,
  InputAdornment,
  IconButton,
  Card,
  CardContent,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  LinearProgress,
  Tooltip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import VisibilityIcon from '@mui/icons-material/Visibility';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useAlerts } from '../../hooks/useAlerts';

// Mock campaign data
const mockCampaigns = [
  {
    id: 'camp-001',
    name: 'Summer Sale 2023',
    platform: 'Google Ads',
    status: 'active',
    budget: 5000,
    spend: 3245.67,
    impressions: 125000,
    clicks: 3200,
    ctr: 2.56,
    conversions: 128,
    cpa: 25.36,
    roas: 3.2,
    health: 'good',
    anomalies: 0,
    lastUpdated: '10 minutes ago',
  },
  {
    id: 'camp-002',
    name: 'Retargeting Campaign',
    platform: 'Facebook',
    status: 'active',
    budget: 3000,
    spend: 2876.32,
    impressions: 98000,
    clicks: 2100,
    ctr: 2.14,
    conversions: 84,
    cpa: 34.24,
    roas: 2.8,
    health: 'warning',
    anomalies: 1,
    lastUpdated: '5 minutes ago',
  },
  {
    id: 'camp-003',
    name: 'Brand Awareness',
    platform: 'Instagram',
    status: 'active',
    budget: 2500,
    spend: 1245.89,
    impressions: 75000,
    clicks: 1500,
    ctr: 2.0,
    conversions: 45,
    cpa: 27.69,
    roas: 3.5,
    health: 'good',
    anomalies: 0,
    lastUpdated: '15 minutes ago',
  },
  {
    id: 'camp-004',
    name: 'Product Launch',
    platform: 'Google Ads',
    status: 'active',
    budget: 8000,
    spend: 7654.32,
    impressions: 210000,
    clicks: 4500,
    ctr: 2.14,
    conversions: 180,
    cpa: 42.52,
    roas: 2.1,
    health: 'critical',
    anomalies: 2,
    lastUpdated: '2 minutes ago',
  },
  {
    id: 'camp-005',
    name: 'Holiday Special',
    platform: 'Facebook',
    status: 'paused',
    budget: 4000,
    spend: 3987.65,
    impressions: 145000,
    clicks: 3800,
    ctr: 2.62,
    conversions: 152,
    cpa: 26.23,
    roas: 3.8,
    health: 'good',
    anomalies: 0,
    lastUpdated: '1 day ago',
  },
  {
    id: 'camp-006',
    name: 'Competitor Keywords',
    platform: 'Google Ads',
    status: 'active',
    budget: 3500,
    spend: 2345.67,
    impressions: 85000,
    clicks: 1700,
    ctr: 2.0,
    conversions: 51,
    cpa: 46.01,
    roas: 1.9,
    health: 'warning',
    anomalies: 1,
    lastUpdated: '30 minutes ago',
  },
  {
    id: 'camp-007',
    name: 'Remarketing - Abandoned Cart',
    platform: 'Facebook',
    status: 'active',
    budget: 2000,
    spend: 1876.54,
    impressions: 65000,
    clicks: 2200,
    ctr: 3.38,
    conversions: 110,
    cpa: 17.06,
    roas: 5.2,
    health: 'good',
    anomalies: 0,
    lastUpdated: '45 minutes ago',
  },
];

const CampaignsPage: React.FC = () => {
  const { alerts } = useAlerts();
  const [searchTerm, setSearchTerm] = useState('');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [healthFilter, setHealthFilter] = useState('all');

  // Filter campaigns based on search and filters
  const filteredCampaigns = mockCampaigns.filter((campaign) => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         campaign.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlatform = platformFilter === 'all' || campaign.platform === platformFilter;
    const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
    const matchesHealth = healthFilter === 'all' || campaign.health === healthFilter;
    
    return matchesSearch && matchesPlatform && matchesStatus && matchesHealth;
  });

  // Calculate summary metrics
  const totalCampaigns = filteredCampaigns.length;
  const activeCampaigns = filteredCampaigns.filter(c => c.status === 'active').length;
  const campaignsWithAnomalies = filteredCampaigns.filter(c => c.anomalies > 0).length;
  const totalSpend = filteredCampaigns.reduce((sum, campaign) => sum + campaign.spend, 0);
  const totalBudget = filteredCampaigns.reduce((sum, campaign) => sum + campaign.budget, 0);
  const budgetUtilization = (totalSpend / totalBudget) * 100;

  // Get health status color
  const getHealthColor = (health: string) => {
    switch (health) {
      case 'good':
        return 'success';
      case 'warning':
        return 'warning';
      case 'critical':
        return 'error';
      default:
        return 'default';
    }
  };

  // Get health status icon
  const getHealthIcon = (health: string) => {
    switch (health) {
      case 'good':
        return <CheckCircleIcon fontSize="small" />;
      case 'warning':
        return <WarningIcon fontSize="small" />;
      case 'critical':
        return <WarningIcon fontSize="small" />;
      default:
        return null;
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Campaign Health Monitor
        </Typography>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Campaigns
              </Typography>
              <Typography variant="h4">{totalCampaigns}</Typography>
              <Typography variant="body2" color="text.secondary">
                {activeCampaigns} active
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Budget Utilization
              </Typography>
              <Typography variant="h4">{budgetUtilization.toFixed(1)}%</Typography>
              <LinearProgress 
                variant="determinate" 
                value={budgetUtilization > 100 ? 100 : budgetUtilization} 
                color={budgetUtilization > 90 ? "error" : "primary"}
                sx={{ mt: 1, mb: 1 }}
              />
              <Typography variant="body2" color="text.secondary">
                ${totalSpend.toLocaleString()} of ${totalBudget.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: campaignsWithAnomalies > 0 ? 'warning.light' : 'background.paper' }}>
            <CardContent>
              <Typography color={campaignsWithAnomalies > 0 ? 'warning.contrastText' : 'text.secondary'} gutterBottom>
                Campaigns with Anomalies
              </Typography>
              <Typography variant="h4" color={campaignsWithAnomalies > 0 ? 'warning.contrastText' : 'text.primary'}>
                {campaignsWithAnomalies}
              </Typography>
              <Typography variant="body2" color={campaignsWithAnomalies > 0 ? 'warning.contrastText' : 'text.secondary'}>
                {campaignsWithAnomalies > 0 ? 'Requires attention' : 'All campaigns healthy'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Last Data Update
              </Typography>
              <Typography variant="h6">2 minutes ago</Typography>
              <Typography variant="body2" color="text.secondary">
                Auto-refreshes every 5 min
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search campaigns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              size="small"
            />
          </Grid>
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel id="platform-filter-label">Platform</InputLabel>
                <Select
                  labelId="platform-filter-label"
                  id="platform-filter"
                  value={platformFilter}
                  label="Platform"
                  onChange={(e) => setPlatformFilter(e.target.value)}
                >
                  <MenuItem value="all">All Platforms</MenuItem>
                  <MenuItem value="Google Ads">Google Ads</MenuItem>
                  <MenuItem value="Facebook">Facebook</MenuItem>
                  <MenuItem value="Instagram">Instagram</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel id="status-filter-label">Status</InputLabel>
                <Select
                  labelId="status-filter-label"
                  id="status-filter"
                  value={statusFilter}
                  label="Status"
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <MenuItem value="all">All Statuses</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="paused">Paused</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel id="health-filter-label">Health</InputLabel>
                <Select
                  labelId="health-filter-label"
                  id="health-filter"
                  value={healthFilter}
                  label="Health"
                  onChange={(e) => setHealthFilter(e.target.value)}
                >
                  <MenuItem value="all">All Health</MenuItem>
                  <MenuItem value="good">Good</MenuItem>
                  <MenuItem value="warning">Warning</MenuItem>
                  <MenuItem value="critical">Critical</MenuItem>
                </Select>
              </FormControl>
              <IconButton>
                <FilterListIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Campaigns Table */}
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell>Campaign</TableCell>
              <TableCell>Platform</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Budget</TableCell>
              <TableCell align="right">Spend</TableCell>
              <TableCell align="right">CTR</TableCell>
              <TableCell align="right">CPA</TableCell>
              <TableCell align="right">ROAS</TableCell>
              <TableCell>Health</TableCell>
              <TableCell>Last Updated</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCampaigns.map((campaign) => (
              <TableRow
                key={campaign.id}
                sx={{
                  '&:last-child td, &:last-child th': { border: 0 },
                  bgcolor: campaign.anomalies > 0 ? 'rgba(255, 152, 0, 0.08)' : 'inherit',
                }}
              >
                <TableCell component="th" scope="row">
                  <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="body1" fontWeight="medium">
                      {campaign.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {campaign.id}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>{campaign.platform}</TableCell>
                <TableCell>
                  <Chip
                    label={campaign.status}
                    size="small"
                    color={campaign.status === 'active' ? 'success' : 'default'}
                  />
                </TableCell>
                <TableCell align="right">${campaign.budget.toLocaleString()}</TableCell>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    ${campaign.spend.toLocaleString()}
                    <Box
                      sx={{
                        width: 50,
                        ml: 1,
                      }}
                    >
                      <LinearProgress
                        variant="determinate"
                        value={(campaign.spend / campaign.budget) * 100}
                        color={campaign.spend > campaign.budget ? 'error' : 'primary'}
                      />
                    </Box>
                  </Box>
                </TableCell>
                <TableCell align="right">{campaign.ctr.toFixed(2)}%</TableCell>
                <TableCell align="right">${campaign.cpa.toFixed(2)}</TableCell>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    {campaign.roas < 2 ? (
                      <TrendingDownIcon fontSize="small" color="error" sx={{ mr: 0.5 }} />
                    ) : (
                      <TrendingUpIcon fontSize="small" color="success" sx={{ mr: 0.5 }} />
                    )}
                    {campaign.roas.toFixed(1)}x
                  </Box>
                </TableCell>
                <TableCell>
                  <Tooltip title={`${campaign.anomalies} anomalies detected`} placement="top">
                    <Chip
                      icon={getHealthIcon(campaign.health)}
                      label={campaign.health}
                      size="small"
                      color={getHealthColor(campaign.health) as any}
                      sx={{ textTransform: 'capitalize' }}
                    />
                  </Tooltip>
                </TableCell>
                <TableCell>{campaign.lastUpdated}</TableCell>
                <TableCell>
                  <IconButton size="small">
                    <VisibilityIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {filteredCampaigns.length === 0 && (
              <TableRow>
                <TableCell colSpan={11} align="center" sx={{ py: 3 }}>
                  No campaigns match your filters
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default CampaignsPage;