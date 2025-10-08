// Mock data for the ad campaign alerting system

// Campaign data
export const campaigns = [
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

// Alert data
export const alerts = [
  {
    id: 'alert-001',
    title: 'CTR Below Threshold',
    message: 'Click-through rate has dropped below 2% threshold for Product Launch campaign',
    campaign: 'Product Launch',
    campaignId: 'camp-004',
    metric: 'CTR',
    value: 1.8,
    threshold: 2.0,
    timestamp: '2023-07-15T09:30:00Z',
    severity: 'high',
    resolved: false,
    acknowledged: false,
  },
  {
    id: 'alert-002',
    title: 'CPA Increase',
    message: 'Cost per acquisition has increased by 25% in the last 24 hours for Retargeting Campaign',
    campaign: 'Retargeting Campaign',
    campaignId: 'camp-002',
    metric: 'CPA',
    value: 34.24,
    threshold: 30.0,
    timestamp: '2023-07-15T10:15:00Z',
    severity: 'medium',
    resolved: false,
    acknowledged: true,
  },
  {
    id: 'alert-003',
    title: 'Budget Overspend',
    message: 'Product Launch campaign has exceeded daily budget by 15%',
    campaign: 'Product Launch',
    campaignId: 'camp-004',
    metric: 'Spend',
    value: 7654.32,
    threshold: 7000.0,
    timestamp: '2023-07-15T08:45:00Z',
    severity: 'high',
    resolved: false,
    acknowledged: false,
  },
  {
    id: 'alert-004',
    title: 'Low ROAS',
    message: 'Return on ad spend has dropped below target for Competitor Keywords campaign',
    campaign: 'Competitor Keywords',
    campaignId: 'camp-006',
    metric: 'ROAS',
    value: 1.9,
    threshold: 2.0,
    timestamp: '2023-07-14T22:30:00Z',
    severity: 'medium',
    resolved: false,
    acknowledged: true,
  },
  {
    id: 'alert-005',
    title: 'High Impression Share',
    message: 'Impression share has increased significantly for Summer Sale campaign',
    campaign: 'Summer Sale 2023',
    campaignId: 'camp-001',
    metric: 'Impression Share',
    value: 85.2,
    threshold: 75.0,
    timestamp: '2023-07-14T16:20:00Z',
    severity: 'low',
    resolved: true,
    acknowledged: true,
  },
];

// Rule data
export const rules = [
  {
    id: 'rule-001',
    name: 'CTR Below Threshold',
    description: 'Alert when CTR drops below expected performance',
    metric: 'ctr',
    condition: 'below',
    threshold: 2.0,
    timeWindow: 24,
    severity: 'high',
    campaigns: 'all',
    isActive: true,
    notificationChannels: ['email', 'dashboard'],
  },
  {
    id: 'rule-002',
    name: 'CPA Increase',
    description: 'Alert when CPA increases by more than 20%',
    metric: 'cpa',
    condition: 'percent_change_above',
    threshold: 20.0,
    timeWindow: 24,
    severity: 'medium',
    campaigns: 'all',
    isActive: true,
    notificationChannels: ['email', 'slack', 'dashboard'],
  },
  {
    id: 'rule-003',
    name: 'Budget Overspend',
    description: 'Alert when campaign exceeds daily budget',
    metric: 'spend',
    condition: 'above',
    threshold: 100.0,
    timeWindow: 24,
    severity: 'high',
    campaigns: 'all',
    isActive: true,
    notificationChannels: ['email', 'sms', 'dashboard'],
  },
  {
    id: 'rule-004',
    name: 'Low ROAS',
    description: 'Alert when ROAS falls below target',
    metric: 'roas',
    condition: 'below',
    threshold: 2.0,
    timeWindow: 48,
    severity: 'medium',
    campaigns: 'all',
    isActive: true,
    notificationChannels: ['email', 'dashboard'],
  },
  {
    id: 'rule-005',
    name: 'High Impression Share',
    description: 'Alert when impression share exceeds target',
    metric: 'impression_share',
    condition: 'above',
    threshold: 75.0,
    timeWindow: 24,
    severity: 'low',
    campaigns: 'all',
    isActive: true,
    notificationChannels: ['dashboard'],
  },
];

// Time series data for charts
export const timeSeriesData = {
  ctr: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'CTR %',
        data: [2.1, 2.3, 2.2, 2.4, 2.0, 2.5, 2.4],
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.2)',
      },
      {
        label: 'Expected Range',
        data: [2.2, 2.2, 2.2, 2.2, 2.2, 2.2, 2.2],
        borderColor: 'rgba(75, 192, 192, 0.5)',
        borderDashed: [5, 5],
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
      },
      {
        label: 'Budget',
        data: [2300, 2300, 2300, 2300, 2300, 2300, 2300],
        borderColor: 'rgba(255, 99, 132, 0.5)',
        borderDashed: [5, 5],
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
      },
      {
        label: 'Target',
        data: [3.0, 3.0, 3.0, 3.0, 3.0, 3.0, 3.0],
        borderColor: 'rgba(153, 102, 255, 0.5)',
        borderDashed: [5, 5],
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
      },
    ],
  },
};

// User data
export const users = [
  {
    id: 'user-001',
    email: 'admin@example.com',
    password: 'password', // In a real app, this would be hashed
    name: 'Admin User',
    role: 'admin',
    preferences: {
      notifications: {
        email: true,
        slack: true,
        sms: true,
      },
      dashboardLayout: 'default',
    },
  },
  {
    id: 'user-002',
    email: 'manager@example.com',
    password: 'password', // In a real app, this would be hashed
    name: 'Marketing Manager',
    role: 'manager',
    preferences: {
      notifications: {
        email: true,
        slack: true,
        sms: false,
      },
      dashboardLayout: 'compact',
    },
  },
  {
    id: 'user-003',
    email: 'analyst@example.com',
    password: 'password', // In a real app, this would be hashed
    name: 'Data Analyst',
    role: 'analyst',
    preferences: {
      notifications: {
        email: true,
        slack: false,
        sms: false,
      },
      dashboardLayout: 'detailed',
    },
  },
];

// Notification templates
export const notificationTemplates = {
  email: {
    subject: 'Alert: {alertTitle}',
    body: `
      <h2>Alert: {alertTitle}</h2>
      <p>Campaign: {campaignName}</p>
      <p>Metric: {metric}</p>
      <p>Current Value: {value}</p>
      <p>Threshold: {threshold}</p>
      <p>Severity: {severity}</p>
      <p>Time: {timestamp}</p>
      <p>Please check your dashboard for more details.</p>
    `,
  },
  slack: {
    title: 'Alert: {alertTitle}',
    body: `
      *Campaign:* {campaignName}
      *Metric:* {metric}
      *Current Value:* {value}
      *Threshold:* {threshold}
      *Severity:* {severity}
      *Time:* {timestamp}
    `,
  },
  sms: {
    body: 'Alert: {alertTitle} for {campaignName}. {metric}: {value} vs threshold: {threshold}. Severity: {severity}',
  },
};

// Platform integration settings
export const platformIntegrations = {
  googleAds: {
    enabled: true,
    apiKey: 'mock-google-ads-api-key',
    refreshInterval: 15, // minutes
    metrics: ['impressions', 'clicks', 'ctr', 'conversions', 'cpa', 'spend'],
  },
  facebook: {
    enabled: true,
    apiKey: 'mock-facebook-api-key',
    refreshInterval: 30, // minutes
    metrics: ['impressions', 'clicks', 'ctr', 'conversions', 'cpa', 'spend'],
  },
  instagram: {
    enabled: true,
    apiKey: 'mock-instagram-api-key',
    refreshInterval: 30, // minutes
    metrics: ['impressions', 'clicks', 'ctr', 'conversions', 'cpa', 'spend'],
  },
  twitter: {
    enabled: false,
    apiKey: '',
    refreshInterval: 60, // minutes
    metrics: ['impressions', 'clicks', 'ctr', 'conversions', 'cpa', 'spend'],
  },
  linkedin: {
    enabled: false,
    apiKey: '',
    refreshInterval: 60, // minutes
    metrics: ['impressions', 'clicks', 'ctr', 'conversions', 'cpa', 'spend'],
  },
};

// System settings
export const systemSettings = {
  refreshInterval: 5, // minutes
  dataRetentionPeriod: 90, // days
  alertThrottling: {
    enabled: true,
    maxAlertsPerHour: 10,
    cooldownPeriod: 15, // minutes
  },
  notificationSettings: {
    email: {
      enabled: true,
      smtpServer: 'smtp.example.com',
      smtpPort: 587,
      smtpUser: 'alerts@example.com',
    },
    slack: {
      enabled: true,
      webhookUrl: 'https://hooks.slack.com/services/mock-webhook',
      channel: '#campaign-alerts',
    },
    sms: {
      enabled: true,
      provider: 'twilio',
      accountSid: 'mock-account-sid',
      authToken: 'mock-auth-token',
      fromNumber: '+15551234567',
    },
  },
};