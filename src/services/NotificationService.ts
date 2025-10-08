import { Alert } from '../context/AlertContext';

// Notification channel types
export type NotificationChannel = 'email' | 'slack' | 'sms' | 'push' | 'webhook';

// Notification template interface
export interface NotificationTemplate {
  id: string;
  name: string;
  channel: NotificationChannel;
  subject: string;
  body: string;
  variables: string[];
}

// User notification preferences
export interface NotificationPreference {
  userId: string;
  channels: {
    [key in NotificationChannel]?: {
      enabled: boolean;
      config: any; // Channel-specific configuration
    };
  };
  alertTypes: string[]; // Types of alerts the user wants to receive
  schedules: {
    daily?: boolean;
    weekly?: boolean;
    immediate?: boolean;
  };
}

// Notification service class
class NotificationService {
  private static instance: NotificationService;
  private templates: NotificationTemplate[] = [];
  private preferences: Record<string, NotificationPreference> = {};
  
  // Mock templates for testing
  private mockTemplates: NotificationTemplate[] = [
    {
      id: '1',
      name: 'Critical Alert',
      channel: 'email',
      subject: 'CRITICAL: {{alertType}} detected in {{campaignName}}',
      body: 'A critical anomaly has been detected in campaign {{campaignName}}.\n\nMetric: {{metricName}}\nCurrent Value: {{currentValue}}\nThreshold: {{threshold}}\n\nPlease review the campaign performance immediately.',
      variables: ['alertType', 'campaignName', 'metricName', 'currentValue', 'threshold']
    },
    {
      id: '2',
      name: 'Warning Alert',
      channel: 'slack',
      subject: 'Warning: {{alertType}} in {{campaignName}}',
      body: ':warning: *Warning Alert*\nCampaign: {{campaignName}}\nMetric: {{metricName}}\nValue: {{currentValue}}\nThreshold: {{threshold}}',
      variables: ['alertType', 'campaignName', 'metricName', 'currentValue', 'threshold']
    },
    {
      id: '3',
      name: 'Daily Summary',
      channel: 'email',
      subject: 'Daily Campaign Performance Summary',
      body: 'Here is your daily summary of campaign performance:\n\n{{summaryContent}}\n\nTotal Alerts: {{totalAlerts}}\nResolved: {{resolvedAlerts}}\nPending: {{pendingAlerts}}',
      variables: ['summaryContent', 'totalAlerts', 'resolvedAlerts', 'pendingAlerts']
    }
  ];

  // Mock user preferences
  private mockPreferences: Record<string, NotificationPreference> = {
    'admin': {
      userId: 'admin',
      channels: {
        email: { 
          enabled: true, 
          config: { address: 'admin@example.com' } 
        },
        slack: { 
          enabled: true, 
          config: { channel: '#alerts-admin' } 
        },
        sms: { 
          enabled: false, 
          config: {} 
        },
        push: { 
          enabled: true, 
          config: {} 
        },
        webhook: { 
          enabled: false, 
          config: {} 
        }
      },
      alertTypes: ['critical', 'warning', 'info'],
      schedules: {
        daily: true,
        weekly: true,
        immediate: true
      }
    },
    'manager': {
      userId: 'manager',
      channels: {
        email: { 
          enabled: true, 
          config: { address: 'manager@example.com' } 
        },
        slack: { 
          enabled: true, 
          config: { channel: '#alerts-managers' } 
        },
        sms: { 
          enabled: true, 
          config: { number: '+1234567890' } 
        },
        push: { 
          enabled: false, 
          config: {} 
        },
        webhook: { 
          enabled: false, 
          config: {} 
        }
      },
      alertTypes: ['critical', 'warning'],
      schedules: {
        daily: true,
        weekly: false,
        immediate: true
      }
    },
    'analyst': {
      userId: 'analyst',
      channels: {
        email: { 
          enabled: true, 
          config: { address: 'analyst@example.com' } 
        },
        slack: { 
          enabled: false, 
          config: {} 
        },
        sms: { 
          enabled: false, 
          config: {} 
        },
        push: { 
          enabled: true, 
          config: {} 
        },
        webhook: { 
          enabled: false, 
          config: {} 
        }
      },
      alertTypes: ['warning', 'info'],
      schedules: {
        daily: true,
        weekly: true,
        immediate: false
      }
    }
  };

  private constructor() {
    // Initialize with mock data
    this.templates = [...this.mockTemplates];
    this.preferences = {...this.mockPreferences};
  }

  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  // Get all notification templates
  public getTemplates(): NotificationTemplate[] {
    return this.templates;
  }

  // Get template by ID
  public getTemplateById(id: string): NotificationTemplate | undefined {
    return this.templates.find(template => template.id === id);
  }

  // Add new template
  public addTemplate(template: Omit<NotificationTemplate, 'id'>): NotificationTemplate {
    const newTemplate = {
      ...template,
      id: Date.now().toString()
    };
    this.templates.push(newTemplate);
    return newTemplate;
  }

  // Update template
  public updateTemplate(id: string, template: Partial<NotificationTemplate>): NotificationTemplate | null {
    const index = this.templates.findIndex(t => t.id === id);
    if (index === -1) return null;
    
    this.templates[index] = {
      ...this.templates[index],
      ...template
    };
    return this.templates[index];
  }

  // Delete template
  public deleteTemplate(id: string): boolean {
    const initialLength = this.templates.length;
    this.templates = this.templates.filter(t => t.id !== id);
    return this.templates.length < initialLength;
  }

  // Get user preferences
  public getUserPreferences(userId: string): NotificationPreference | undefined {
    return this.preferences[userId];
  }

  // Update user preferences
  public updateUserPreferences(userId: string, preferences: Partial<NotificationPreference>): NotificationPreference {
    if (!this.preferences[userId]) {
      this.preferences[userId] = {
        userId,
        channels: {},
        alertTypes: [],
        schedules: {}
      };
    }
    
    this.preferences[userId] = {
      ...this.preferences[userId],
      ...preferences,
      // Merge nested objects properly
      channels: {
        ...this.preferences[userId].channels,
        ...(preferences.channels || {})
      },
      schedules: {
        ...this.preferences[userId].schedules,
        ...(preferences.schedules || {})
      }
    };
    
    return this.preferences[userId];
  }

  // Send notification for an alert
  public async sendNotification(alert: Alert, userId: string): Promise<boolean> {
    const userPrefs = this.preferences[userId];
    if (!userPrefs) return false;
    
    // Check if user wants this type of alert
    if (!userPrefs.alertTypes.includes(alert.severity)) return false;
    
    // For immediate alerts
    if (userPrefs.schedules.immediate) {
      // Send to all enabled channels
      const promises = Object.entries(userPrefs.channels)
        .filter(([_, config]) => config.enabled)
        .map(([channel]) => this.sendToChannel(channel as NotificationChannel, alert, userId));
      
      await Promise.all(promises);
      return true;
    }
    
    // For scheduled alerts, we would queue them for later delivery
    // This is a mock implementation
    console.log(`Alert ${alert.id} queued for scheduled delivery to user ${userId}`);
    return true;
  }

  // Send to specific channel
  private async sendToChannel(
    channel: NotificationChannel, 
    alert: Alert, 
    userId: string
  ): Promise<boolean> {
    const userPrefs = this.preferences[userId];
    if (!userPrefs || !userPrefs.channels[channel]?.enabled) return false;
    
    // Get appropriate template
    const template = this.templates.find(t => 
      t.channel === channel && 
      t.name.toLowerCase().includes(alert.severity)
    );
    
    if (!template) return false;
    
    // Replace variables in template
    const subject = this.replaceVariables(template.subject, {
      alertType: alert.severity,
      campaignName: alert.campaignName,
      metricName: alert.metricName,
      currentValue: alert.currentValue.toString(),
      threshold: alert.threshold.toString()
    });
    
    const body = this.replaceVariables(template.body, {
      alertType: alert.severity,
      campaignName: alert.campaignName,
      metricName: alert.metricName,
      currentValue: alert.currentValue.toString(),
      threshold: alert.threshold.toString()
    });
    
    // Mock sending notification based on channel
    switch (channel) {
      case 'email':
        return this.sendEmail(userPrefs.channels.email?.config.address, subject, body);
      case 'slack':
        return this.sendSlack(userPrefs.channels.slack?.config.channel, body);
      case 'sms':
        return this.sendSMS(userPrefs.channels.sms?.config.number, body);
      case 'push':
        return this.sendPushNotification(userId, subject, body);
      case 'webhook':
        return this.sendWebhook(userPrefs.channels.webhook?.config.url, { alert, subject, body });
      default:
        return false;
    }
  }

  // Helper to replace variables in templates
  private replaceVariables(text: string, variables: Record<string, string>): string {
    let result = text;
    Object.entries(variables).forEach(([key, value]) => {
      result = result.replace(new RegExp(`{{${key}}}`, 'g'), value);
    });
    return result;
  }

  // Mock channel implementations
  private async sendEmail(to: string, subject: string, body: string): Promise<boolean> {
    console.log(`[EMAIL] To: ${to}, Subject: ${subject}, Body: ${body}`);
    return true;
  }

  private async sendSlack(channel: string, message: string): Promise<boolean> {
    console.log(`[SLACK] Channel: ${channel}, Message: ${message}`);
    return true;
  }

  private async sendSMS(number: string, message: string): Promise<boolean> {
    console.log(`[SMS] To: ${number}, Message: ${message}`);
    return true;
  }

  private async sendPushNotification(userId: string, title: string, body: string): Promise<boolean> {
    console.log(`[PUSH] User: ${userId}, Title: ${title}, Body: ${body}`);
    return true;
  }

  private async sendWebhook(url: string, data: any): Promise<boolean> {
    console.log(`[WEBHOOK] URL: ${url}, Data:`, data);
    return true;
  }

  // Send daily summary to users who have subscribed to it
  public async sendDailySummary(summaryData: {
    summaryContent: string;
    totalAlerts: number;
    resolvedAlerts: number;
    pendingAlerts: number;
  }): Promise<void> {
    const dailyTemplate = this.templates.find(t => t.name === 'Daily Summary');
    if (!dailyTemplate) return;
    
    // Find users who want daily summaries
    const usersForDaily = Object.values(this.preferences)
      .filter(pref => pref.schedules.daily);
    
    for (const user of usersForDaily) {
      if (user.channels.email?.enabled) {
        const emailAddress = user.channels.email.config.address;
        const subject = dailyTemplate.subject;
        const body = this.replaceVariables(dailyTemplate.body, {
          summaryContent: summaryData.summaryContent,
          totalAlerts: summaryData.totalAlerts.toString(),
          resolvedAlerts: summaryData.resolvedAlerts.toString(),
          pendingAlerts: summaryData.pendingAlerts.toString()
        });
        
        await this.sendEmail(emailAddress, subject, body);
      }
    }
  }
}

export default NotificationService;