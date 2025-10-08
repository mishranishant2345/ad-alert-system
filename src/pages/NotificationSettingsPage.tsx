import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Switch,
  FormControlLabel,
  TextField,
  Button,
  Divider,
  Card,
  CardContent,
  CardHeader,
  Tabs,
  Tab,
  Chip,
  IconButton,
  Alert,
  Snackbar
} from '@mui/material';
import { Save as SaveIcon, Add as AddIcon, Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material';
import NotificationService, { NotificationPreference, NotificationTemplate, NotificationChannel } from '../services/NotificationService';
import { useAuth } from '../hooks/useAuth';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`notification-tabpanel-${index}`}
      aria-labelledby={`notification-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const NotificationSettingsPage: React.FC = () => {
  const { user } = useAuth();
  const notificationService = NotificationService.getInstance();
  const [tabValue, setTabValue] = useState(0);
  const [preferences, setPreferences] = useState<NotificationPreference | null>(null);
  const [templates, setTemplates] = useState<NotificationTemplate[]>([]);
  const [editingTemplate, setEditingTemplate] = useState<NotificationTemplate | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Load user preferences and templates
  useEffect(() => {
    if (user) {
      const userPrefs = notificationService.getUserPreferences(user.id);
      if (userPrefs) {
        setPreferences(userPrefs);
      }
      setTemplates(notificationService.getTemplates());
    }
  }, [user]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleChannelToggle = (channel: NotificationChannel) => {
    if (!preferences) return;
    
    setPreferences({
      ...preferences,
      channels: {
        ...preferences.channels,
        [channel]: {
          ...preferences.channels[channel],
          enabled: !preferences.channels[channel]?.enabled
        }
      }
    });
  };

  const handleChannelConfigChange = (channel: NotificationChannel, key: string, value: string) => {
    if (!preferences) return;
    
    setPreferences({
      ...preferences,
      channels: {
        ...preferences.channels,
        [channel]: {
          ...preferences.channels[channel],
          config: {
            ...preferences.channels[channel]?.config,
            [key]: value
          }
        }
      }
    });
  };

  const handleScheduleToggle = (schedule: 'daily' | 'weekly' | 'immediate') => {
    if (!preferences) return;
    
    setPreferences({
      ...preferences,
      schedules: {
        ...preferences.schedules,
        [schedule]: !preferences.schedules[schedule]
      }
    });
  };

  const handleAlertTypeToggle = (alertType: string) => {
    if (!preferences) return;
    
    const alertTypes = [...preferences.alertTypes];
    const index = alertTypes.indexOf(alertType);
    
    if (index === -1) {
      alertTypes.push(alertType);
    } else {
      alertTypes.splice(index, 1);
    }
    
    setPreferences({
      ...preferences,
      alertTypes
    });
  };

  const savePreferences = () => {
    if (!user || !preferences) return;
    
    notificationService.updateUserPreferences(user.id, preferences);
    setSnackbarMessage('Notification preferences saved successfully');
    setSnackbarOpen(true);
  };

  const handleEditTemplate = (template: NotificationTemplate) => {
    setEditingTemplate({...template});
  };

  const handleTemplateChange = (field: keyof NotificationTemplate, value: string) => {
    if (!editingTemplate) return;
    
    setEditingTemplate({
      ...editingTemplate,
      [field]: value
    });
  };

  const saveTemplate = () => {
    if (!editingTemplate) return;
    
    if (editingTemplate.id) {
      notificationService.updateTemplate(editingTemplate.id, editingTemplate);
    } else {
      notificationService.addTemplate(editingTemplate as Omit<NotificationTemplate, 'id'>);
    }
    
    setTemplates(notificationService.getTemplates());
    setEditingTemplate(null);
    setSnackbarMessage('Template saved successfully');
    setSnackbarOpen(true);
  };

  const createNewTemplate = () => {
    setEditingTemplate({
      id: '',
      name: 'New Template',
      channel: 'email',
      subject: '',
      body: '',
      variables: []
    });
  };

  const deleteTemplate = (id: string) => {
    notificationService.deleteTemplate(id);
    setTemplates(notificationService.getTemplates());
    setSnackbarMessage('Template deleted successfully');
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  if (!user || !preferences) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h4">Loading notification settings...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>Notification Settings</Typography>
      
      <Paper sx={{ width: '100%', mb: 4 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          centered
        >
          <Tab label="Notification Channels" />
          <Tab label="Alert Types & Schedules" />
          <Tab label="Templates" />
        </Tabs>
        
        {/* Notification Channels Tab */}
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={3}>
            {/* Email Settings */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardHeader 
                  title="Email Notifications" 
                  action={
                    <FormControlLabel
                      control={
                        <Switch
                          checked={preferences.channels.email?.enabled || false}
                          onChange={() => handleChannelToggle('email')}
                          color="primary"
                        />
                      }
                      label={preferences.channels.email?.enabled ? "Enabled" : "Disabled"}
                    />
                  }
                />
                <CardContent>
                  <TextField
                    fullWidth
                    label="Email Address"
                    value={preferences.channels.email?.config?.address || ''}
                    onChange={(e) => handleChannelConfigChange('email', 'address', e.target.value)}
                    margin="normal"
                    disabled={!preferences.channels.email?.enabled}
                  />
                </CardContent>
              </Card>
            </Grid>
            
            {/* Slack Settings */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardHeader 
                  title="Slack Notifications" 
                  action={
                    <FormControlLabel
                      control={
                        <Switch
                          checked={preferences.channels.slack?.enabled || false}
                          onChange={() => handleChannelToggle('slack')}
                          color="primary"
                        />
                      }
                      label={preferences.channels.slack?.enabled ? "Enabled" : "Disabled"}
                    />
                  }
                />
                <CardContent>
                  <TextField
                    fullWidth
                    label="Slack Channel"
                    value={preferences.channels.slack?.config?.channel || ''}
                    onChange={(e) => handleChannelConfigChange('slack', 'channel', e.target.value)}
                    margin="normal"
                    disabled={!preferences.channels.slack?.enabled}
                  />
                </CardContent>
              </Card>
            </Grid>
            
            {/* SMS Settings */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardHeader 
                  title="SMS Notifications" 
                  action={
                    <FormControlLabel
                      control={
                        <Switch
                          checked={preferences.channels.sms?.enabled || false}
                          onChange={() => handleChannelToggle('sms')}
                          color="primary"
                        />
                      }
                      label={preferences.channels.sms?.enabled ? "Enabled" : "Disabled"}
                    />
                  }
                />
                <CardContent>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={preferences.channels.sms?.config?.number || ''}
                    onChange={(e) => handleChannelConfigChange('sms', 'number', e.target.value)}
                    margin="normal"
                    disabled={!preferences.channels.sms?.enabled}
                  />
                </CardContent>
              </Card>
            </Grid>
            
            {/* Push Notifications */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardHeader 
                  title="Push Notifications" 
                  action={
                    <FormControlLabel
                      control={
                        <Switch
                          checked={preferences.channels.push?.enabled || false}
                          onChange={() => handleChannelToggle('push')}
                          color="primary"
                        />
                      }
                      label={preferences.channels.push?.enabled ? "Enabled" : "Disabled"}
                    />
                  }
                />
                <CardContent>
                  <Typography variant="body2" color="textSecondary">
                    Push notifications will be sent to your browser or mobile app when enabled.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            
            {/* Webhook Settings */}
            <Grid item xs={12}>
              <Card>
                <CardHeader 
                  title="Webhook Notifications" 
                  action={
                    <FormControlLabel
                      control={
                        <Switch
                          checked={preferences.channels.webhook?.enabled || false}
                          onChange={() => handleChannelToggle('webhook')}
                          color="primary"
                        />
                      }
                      label={preferences.channels.webhook?.enabled ? "Enabled" : "Disabled"}
                    />
                  }
                />
                <CardContent>
                  <TextField
                    fullWidth
                    label="Webhook URL"
                    value={preferences.channels.webhook?.config?.url || ''}
                    onChange={(e) => handleChannelConfigChange('webhook', 'url', e.target.value)}
                    margin="normal"
                    disabled={!preferences.channels.webhook?.enabled}
                  />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>
        
        {/* Alert Types & Schedules Tab */}
        <TabPanel value={tabValue} index={1}>
          <Grid container spacing={3}>
            {/* Alert Types */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardHeader title="Alert Types" />
                <CardContent>
                  <Typography variant="body2" color="textSecondary" paragraph>
                    Select which types of alerts you want to receive:
                  </Typography>
                  
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                    {['critical', 'warning', 'info'].map((alertType) => (
                      <Chip
                        key={alertType}
                        label={alertType.charAt(0).toUpperCase() + alertType.slice(1)}
                        color={preferences.alertTypes.includes(alertType) ? 'primary' : 'default'}
                        onClick={() => handleAlertTypeToggle(alertType)}
                        sx={{ textTransform: 'capitalize' }}
                      />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            
            {/* Schedules */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardHeader title="Notification Schedule" />
                <CardContent>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={preferences.schedules.immediate || false}
                        onChange={() => handleScheduleToggle('immediate')}
                        color="primary"
                      />
                    }
                    label="Send immediate alerts"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={preferences.schedules.daily || false}
                        onChange={() => handleScheduleToggle('daily')}
                        color="primary"
                      />
                    }
                    label="Send daily summary"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={preferences.schedules.weekly || false}
                        onChange={() => handleScheduleToggle('weekly')}
                        color="primary"
                      />
                    }
                    label="Send weekly summary"
                  />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>
        
        {/* Templates Tab */}
        <TabPanel value={tabValue} index={2}>
          <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Notification Templates</Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={createNewTemplate}
            >
              Create Template
            </Button>
          </Box>
          
          {editingTemplate ? (
            <Card sx={{ mb: 3 }}>
              <CardHeader title={editingTemplate.id ? "Edit Template" : "Create Template"} />
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Template Name"
                      value={editingTemplate.name}
                      onChange={(e) => handleTemplateChange('name', e.target.value)}
                      margin="normal"
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      select
                      fullWidth
                      label="Channel"
                      value={editingTemplate.channel}
                      onChange={(e) => handleTemplateChange('channel', e.target.value as NotificationChannel)}
                      margin="normal"
                      SelectProps={{
                        native: true,
                      }}
                    >
                      <option value="email">Email</option>
                      <option value="slack">Slack</option>
                      <option value="sms">SMS</option>
                      <option value="push">Push</option>
                      <option value="webhook">Webhook</option>
                    </TextField>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Subject"
                      value={editingTemplate.subject}
                      onChange={(e) => handleTemplateChange('subject', e.target.value)}
                      margin="normal"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Body"
                      value={editingTemplate.body}
                      onChange={(e) => handleTemplateChange('body', e.target.value)}
                      margin="normal"
                      multiline
                      rows={6}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                      Available variables: {{alertType}}, {{campaignName}}, {{metricName}}, {{currentValue}}, {{threshold}}, {{summaryContent}}, {{totalAlerts}}, {{resolvedAlerts}}, {{pendingAlerts}}
                    </Typography>
                    <TextField
                      fullWidth
                      label="Variables (comma separated)"
                      value={editingTemplate.variables.join(', ')}
                      onChange={(e) => handleTemplateChange('variables', e.target.value.split(',').map(v => v.trim()))}
                      margin="normal"
                    />
                  </Grid>
                </Grid>
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                  <Button
                    variant="outlined"
                    onClick={() => setEditingTemplate(null)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={<SaveIcon />}
                    onClick={saveTemplate}
                  >
                    Save Template
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ) : (
            <Grid container spacing={2}>
              {templates.map((template) => (
                <Grid item xs={12} md={6} key={template.id}>
                  <Card>
                    <CardHeader 
                      title={template.name}
                      subheader={`Channel: ${template.channel}`}
                      action={
                        <Box>
                          <IconButton onClick={() => handleEditTemplate(template)}>
                            <EditIcon />
                          </IconButton>
                          <IconButton onClick={() => deleteTemplate(template.id)}>
                            <DeleteIcon />
                          </IconButton>
                        </Box>
                      }
                    />
                    <CardContent>
                      <Typography variant="subtitle1">Subject:</Typography>
                      <Typography variant="body2" paragraph>{template.subject}</Typography>
                      
                      <Typography variant="subtitle1">Body:</Typography>
                      <Typography variant="body2" paragraph sx={{ whiteSpace: 'pre-line' }}>{template.body}</Typography>
                      
                      <Typography variant="subtitle2">Variables:</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {template.variables.map((variable) => (
                          <Chip key={variable} label={variable} size="small" />
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </TabPanel>
      </Paper>
      
      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<SaveIcon />}
          onClick={savePreferences}
        >
          Save Preferences
        </Button>
      </Box>
      
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert onClose={handleSnackbarClose} severity="success" sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default NotificationSettingsPage;