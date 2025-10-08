import React, { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Switch,
  FormControlLabel,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { useAlerts } from '../../hooks/useAlerts';

const RulesPage: React.FC = () => {
  const { rules, addRule, updateRule, deleteRule } = useAlerts();
  const [openDialog, setOpenDialog] = useState(false);
  const [editingRule, setEditingRule] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    metric: 'ctr',
    condition: 'below',
    threshold: 0,
    timeWindow: 24,
    severity: 'medium',
    campaigns: 'all',
    isActive: true,
    notificationChannels: ['email'],
  });

  const metrics = [
    { value: 'ctr', label: 'Click-Through Rate (CTR)' },
    { value: 'cpc', label: 'Cost Per Click (CPC)' },
    { value: 'cpa', label: 'Cost Per Acquisition (CPA)' },
    { value: 'roas', label: 'Return On Ad Spend (ROAS)' },
    { value: 'impressions', label: 'Impressions' },
    { value: 'clicks', label: 'Clicks' },
    { value: 'conversions', label: 'Conversions' },
    { value: 'spend', label: 'Spend' },
  ];

  const conditions = [
    { value: 'above', label: 'Above' },
    { value: 'below', label: 'Below' },
    { value: 'percent_change_above', label: 'Percent Change Above' },
    { value: 'percent_change_below', label: 'Percent Change Below' },
    { value: 'standard_deviation', label: 'Standard Deviation' },
  ];

  const severities = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' },
  ];

  const notificationOptions = [
    { value: 'email', label: 'Email' },
    { value: 'slack', label: 'Slack' },
    { value: 'sms', label: 'SMS' },
    { value: 'dashboard', label: 'Dashboard Only' },
  ];

  const handleOpenDialog = (rule?: any) => {
    if (rule) {
      setEditingRule(rule);
      setFormData({
        name: rule.name,
        description: rule.description || '',
        metric: rule.metric,
        condition: rule.condition,
        threshold: rule.threshold,
        timeWindow: rule.timeWindow || 24,
        severity: rule.severity,
        campaigns: rule.campaigns || 'all',
        isActive: rule.isActive,
        notificationChannels: rule.notificationChannels || ['email'],
      });
    } else {
      setEditingRule(null);
      setFormData({
        name: '',
        description: '',
        metric: 'ctr',
        condition: 'below',
        threshold: 0,
        timeWindow: 24,
        severity: 'medium',
        campaigns: 'all',
        isActive: true,
        notificationChannels: ['email'],
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSelectChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSwitchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      isActive: e.target.checked,
    });
  };

  const handleNotificationChange = (e: any) => {
    setFormData({
      ...formData,
      notificationChannels: e.target.value,
    });
  };

  const handleSubmit = () => {
    const newRule = {
      id: editingRule ? editingRule.id : Date.now().toString(),
      ...formData,
    };

    if (editingRule) {
      updateRule(newRule);
    } else {
      addRule(newRule);
    }

    handleCloseDialog();
  };

  const handleDeleteRule = (id: string) => {
    if (window.confirm('Are you sure you want to delete this rule?')) {
      deleteRule(id);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Alert Rules
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Create New Rule
        </Button>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="body1" color="text.secondary" paragraph>
                Configure rules to detect anomalies in your ad campaign performance. When a rule's conditions are met, 
                an alert will be triggered and sent through your configured notification channels.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Status</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Metric</TableCell>
                  <TableCell>Condition</TableCell>
                  <TableCell>Threshold</TableCell>
                  <TableCell>Severity</TableCell>
                  <TableCell>Campaigns</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rules.map((rule) => (
                  <TableRow key={rule.id}>
                    <TableCell>
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          bgcolor: rule.isActive ? 'success.main' : 'text.disabled',
                          display: 'inline-block',
                          mr: 1,
                        }}
                      />
                      {rule.isActive ? 'Active' : 'Inactive'}
                    </TableCell>
                    <TableCell>{rule.name}</TableCell>
                    <TableCell>{rule.metric}</TableCell>
                    <TableCell>
                      {rule.condition === 'above'
                        ? 'Above'
                        : rule.condition === 'below'
                        ? 'Below'
                        : rule.condition === 'percent_change_above'
                        ? '% Change Above'
                        : rule.condition === 'percent_change_below'
                        ? '% Change Below'
                        : 'Std Deviation'}
                    </TableCell>
                    <TableCell>{rule.threshold}</TableCell>
                    <TableCell>
                      <Box
                        sx={{
                          bgcolor:
                            rule.severity === 'low'
                              ? 'info.light'
                              : rule.severity === 'medium'
                              ? 'warning.light'
                              : rule.severity === 'high'
                              ? 'error.light'
                              : 'error.dark',
                          color: 'white',
                          px: 1,
                          py: 0.5,
                          borderRadius: 1,
                          display: 'inline-block',
                        }}
                      >
                        {rule.severity.charAt(0).toUpperCase() + rule.severity.slice(1)}
                      </Box>
                    </TableCell>
                    <TableCell>{rule.campaigns || 'All'}</TableCell>
                    <TableCell>
                      <IconButton size="small" onClick={() => handleOpenDialog(rule)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" onClick={() => handleDeleteRule(rule.id)}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
                {rules.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center">
                      No rules configured. Click "Create New Rule" to add one.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>{editingRule ? 'Edit Alert Rule' : 'Create New Alert Rule'}</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                name="name"
                label="Rule Name"
                value={formData.name}
                onChange={handleInputChange}
                fullWidth
                required
                margin="normal"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                name="description"
                label="Description"
                value={formData.description}
                onChange={handleInputChange}
                fullWidth
                multiline
                rows={2}
                margin="normal"
              />
            </Grid>

            <Grid item xs={12}>
              <Divider sx={{ my: 2 }}>Condition</Divider>
            </Grid>

            <Grid item xs={12} sm={4}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Metric</InputLabel>
                <Select
                  name="metric"
                  value={formData.metric}
                  onChange={handleSelectChange}
                  label="Metric"
                >
                  {metrics.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Condition</InputLabel>
                <Select
                  name="condition"
                  value={formData.condition}
                  onChange={handleSelectChange}
                  label="Condition"
                >
                  {conditions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                name="threshold"
                label="Threshold Value"
                type="number"
                value={formData.threshold}
                onChange={handleInputChange}
                fullWidth
                margin="normal"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                name="timeWindow"
                label="Time Window (hours)"
                type="number"
                value={formData.timeWindow}
                onChange={handleInputChange}
                fullWidth
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Severity</InputLabel>
                <Select
                  name="severity"
                  value={formData.severity}
                  onChange={handleSelectChange}
                  label="Severity"
                >
                  {severities.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <Divider sx={{ my: 2 }}>Scope & Notifications</Divider>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                name="campaigns"
                label="Campaigns (comma-separated IDs or 'all')"
                value={formData.campaigns}
                onChange={handleInputChange}
                fullWidth
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Notification Channels</InputLabel>
                <Select
                  name="notificationChannels"
                  multiple
                  value={formData.notificationChannels}
                  onChange={handleNotificationChange}
                  label="Notification Channels"
                >
                  {notificationOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.isActive}
                    onChange={handleSwitchChange}
                    name="isActive"
                    color="primary"
                  />
                }
                label="Rule Active"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">
            {editingRule ? 'Update Rule' : 'Create Rule'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default RulesPage;