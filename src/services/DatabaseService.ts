import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Alert } from '../context/AlertContext';

// Database schema types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'analyst';
  created_at: string;
  last_login: string;
}

export interface Campaign {
  id: string;
  name: string;
  platform: string;
  status: 'active' | 'paused' | 'completed';
  budget: number;
  spent: number;
  start_date: string;
  end_date: string | null;
  target_audience: string[];
  owner_id: string;
  health_status: 'healthy' | 'warning' | 'critical';
  last_updated: string;
}

export interface Metric {
  id: string;
  campaign_id: string;
  name: string;
  value: number;
  timestamp: string;
  category: 'performance' | 'engagement' | 'conversion' | 'cost';
}

export interface Rule {
  id: string;
  name: string;
  description: string;
  metric_name: string;
  condition: 'above' | 'below' | 'equal' | 'percent_change';
  threshold: number;
  severity: 'critical' | 'warning' | 'info';
  created_by: string;
  created_at: string;
  updated_at: string;
  is_active: boolean;
  platforms: string[];
  campaign_ids: string[] | null;
}

export interface AlertRecord {
  id: string;
  rule_id: string;
  campaign_id: string;
  metric_name: string;
  current_value: number;
  threshold: number;
  triggered_at: string;
  status: 'new' | 'acknowledged' | 'resolved';
  acknowledged_by: string | null;
  resolved_by: string | null;
  resolution_note: string | null;
}

export interface NotificationSetting {
  user_id: string;
  channels: Record<string, any>;
  alert_types: string[];
  schedules: Record<string, boolean>;
}

class DatabaseService {
  private static instance: DatabaseService;
  private supabase: SupabaseClient;
  private isInitialized: boolean = false;
  
  // Mock data for development
  private mockUsers: User[] = [
    {
      id: 'admin',
      email: 'admin@example.com',
      name: 'Admin User',
      role: 'admin',
      created_at: '2023-01-01T00:00:00Z',
      last_login: '2023-06-15T10:30:00Z'
    },
    {
      id: 'manager',
      email: 'manager@example.com',
      name: 'Campaign Manager',
      role: 'manager',
      created_at: '2023-01-15T00:00:00Z',
      last_login: '2023-06-14T14:45:00Z'
    },
    {
      id: 'analyst',
      email: 'analyst@example.com',
      name: 'Data Analyst',
      role: 'analyst',
      created_at: '2023-02-01T00:00:00Z',
      last_login: '2023-06-15T09:15:00Z'
    }
  ];
  
  private mockCampaigns: Campaign[] = [
    {
      id: 'camp-001',
      name: 'Summer Sale Promotion',
      platform: 'Facebook',
      status: 'active',
      budget: 5000,
      spent: 3200,
      start_date: '2023-05-01T00:00:00Z',
      end_date: '2023-07-31T00:00:00Z',
      target_audience: ['18-35', 'urban', 'tech-savvy'],
      owner_id: 'manager',
      health_status: 'healthy',
      last_updated: '2023-06-15T08:00:00Z'
    },
    {
      id: 'camp-002',
      name: 'Product Launch Campaign',
      platform: 'Google Ads',
      status: 'active',
      budget: 10000,
      spent: 4500,
      start_date: '2023-06-01T00:00:00Z',
      end_date: '2023-08-31T00:00:00Z',
      target_audience: ['25-45', 'professionals', 'high-income'],
      owner_id: 'manager',
      health_status: 'warning',
      last_updated: '2023-06-15T08:00:00Z'
    },
    {
      id: 'camp-003',
      name: 'Brand Awareness',
      platform: 'Instagram',
      status: 'active',
      budget: 3000,
      spent: 2800,
      start_date: '2023-04-15T00:00:00Z',
      end_date: '2023-06-30T00:00:00Z',
      target_audience: ['18-30', 'fashion-enthusiasts', 'urban'],
      owner_id: 'manager',
      health_status: 'critical',
      last_updated: '2023-06-15T08:00:00Z'
    },
    {
      id: 'camp-004',
      name: 'Retargeting Campaign',
      platform: 'Facebook',
      status: 'paused',
      budget: 2000,
      spent: 1200,
      start_date: '2023-05-15T00:00:00Z',
      end_date: null,
      target_audience: ['previous-visitors', '30-50'],
      owner_id: 'manager',
      health_status: 'warning',
      last_updated: '2023-06-10T10:30:00Z'
    },
    {
      id: 'camp-005',
      name: 'Holiday Special',
      platform: 'Google Ads',
      status: 'completed',
      budget: 4000,
      spent: 4000,
      start_date: '2023-01-01T00:00:00Z',
      end_date: '2023-02-15T00:00:00Z',
      target_audience: ['all-ages', 'gift-shoppers'],
      owner_id: 'manager',
      health_status: 'healthy',
      last_updated: '2023-02-16T12:00:00Z'
    }
  ];
  
  private mockMetrics: Metric[] = [
    // Campaign 1 metrics
    {
      id: 'metric-001',
      campaign_id: 'camp-001',
      name: 'clicks',
      value: 5200,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'performance'
    },
    {
      id: 'metric-002',
      campaign_id: 'camp-001',
      name: 'impressions',
      value: 120000,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'performance'
    },
    {
      id: 'metric-003',
      campaign_id: 'camp-001',
      name: 'ctr',
      value: 4.33,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'performance'
    },
    {
      id: 'metric-004',
      campaign_id: 'camp-001',
      name: 'conversions',
      value: 320,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'conversion'
    },
    {
      id: 'metric-005',
      campaign_id: 'camp-001',
      name: 'cpa',
      value: 10.00,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'cost'
    },
    
    // Campaign 2 metrics
    {
      id: 'metric-006',
      campaign_id: 'camp-002',
      name: 'clicks',
      value: 3100,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'performance'
    },
    {
      id: 'metric-007',
      campaign_id: 'camp-002',
      name: 'impressions',
      value: 85000,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'performance'
    },
    {
      id: 'metric-008',
      campaign_id: 'camp-002',
      name: 'ctr',
      value: 3.65,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'performance'
    },
    {
      id: 'metric-009',
      campaign_id: 'camp-002',
      name: 'conversions',
      value: 180,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'conversion'
    },
    {
      id: 'metric-010',
      campaign_id: 'camp-002',
      name: 'cpa',
      value: 25.00,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'cost'
    },
    
    // Campaign 3 metrics
    {
      id: 'metric-011',
      campaign_id: 'camp-003',
      name: 'clicks',
      value: 8500,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'performance'
    },
    {
      id: 'metric-012',
      campaign_id: 'camp-003',
      name: 'impressions',
      value: 200000,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'performance'
    },
    {
      id: 'metric-013',
      campaign_id: 'camp-003',
      name: 'ctr',
      value: 4.25,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'performance'
    },
    {
      id: 'metric-014',
      campaign_id: 'camp-003',
      name: 'engagement_rate',
      value: 1.2,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'engagement'
    },
    {
      id: 'metric-015',
      campaign_id: 'camp-003',
      name: 'cpm',
      value: 14.00,
      timestamp: '2023-06-15T00:00:00Z',
      category: 'cost'
    }
  ];
  
  private mockRules: Rule[] = [
    {
      id: 'rule-001',
      name: 'High CPA Alert',
      description: 'Alert when CPA exceeds threshold',
      metric_name: 'cpa',
      condition: 'above',
      threshold: 20,
      severity: 'warning',
      created_by: 'admin',
      created_at: '2023-05-01T00:00:00Z',
      updated_at: '2023-05-01T00:00:00Z',
      is_active: true,
      platforms: ['Facebook', 'Google Ads'],
      campaign_ids: null
    },
    {
      id: 'rule-002',
      name: 'Low CTR Alert',
      description: 'Alert when CTR falls below threshold',
      metric_name: 'ctr',
      condition: 'below',
      threshold: 2.5,
      severity: 'critical',
      created_by: 'admin',
      created_at: '2023-05-02T00:00:00Z',
      updated_at: '2023-05-02T00:00:00Z',
      is_active: true,
      platforms: ['Facebook', 'Google Ads', 'Instagram'],
      campaign_ids: null
    },
    {
      id: 'rule-003',
      name: 'Budget Depletion',
      description: 'Alert when budget is 90% depleted',
      metric_name: 'budget_utilization',
      condition: 'above',
      threshold: 90,
      severity: 'warning',
      created_by: 'manager',
      created_at: '2023-05-10T00:00:00Z',
      updated_at: '2023-05-10T00:00:00Z',
      is_active: true,
      platforms: ['Facebook', 'Google Ads', 'Instagram'],
      campaign_ids: null
    },
    {
      id: 'rule-004',
      name: 'Conversion Drop',
      description: 'Alert when conversions drop by more than 30%',
      metric_name: 'conversions',
      condition: 'percent_change',
      threshold: -30,
      severity: 'critical',
      created_by: 'admin',
      created_at: '2023-05-15T00:00:00Z',
      updated_at: '2023-05-15T00:00:00Z',
      is_active: true,
      platforms: ['Facebook', 'Google Ads'],
      campaign_ids: null
    }
  ];
  
  private mockAlerts: AlertRecord[] = [
    {
      id: 'alert-001',
      rule_id: 'rule-001',
      campaign_id: 'camp-002',
      metric_name: 'cpa',
      current_value: 25.00,
      threshold: 20.00,
      triggered_at: '2023-06-15T08:00:00Z',
      status: 'new',
      acknowledged_by: null,
      resolved_by: null,
      resolution_note: null
    },
    {
      id: 'alert-002',
      rule_id: 'rule-003',
      campaign_id: 'camp-003',
      metric_name: 'budget_utilization',
      current_value: 93.33,
      threshold: 90.00,
      triggered_at: '2023-06-14T10:15:00Z',
      status: 'acknowledged',
      acknowledged_by: 'manager',
      resolved_by: null,
      resolution_note: null
    },
    {
      id: 'alert-003',
      rule_id: 'rule-004',
      campaign_id: 'camp-001',
      metric_name: 'conversions',
      current_value: -35.00,
      threshold: -30.00,
      triggered_at: '2023-06-13T14:30:00Z',
      status: 'resolved',
      acknowledged_by: 'manager',
      resolved_by: 'manager',
      resolution_note: 'Adjusted targeting parameters to improve conversion rate.'
    }
  ];
  
  private constructor() {
    // Initialize Supabase client
    this.supabase = createClient(
      'https://your-supabase-url.supabase.co',
      'your-supabase-anon-key'
    );
  }
  
  public static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }
  
  // Initialize the database with schema and mock data
  public async initialize(): Promise<boolean> {
    if (this.isInitialized) return true;
    
    try {
      // In a real implementation, we would create tables and insert initial data
      // For now, we'll just set the flag to true
      this.isInitialized = true;
      console.log('Database initialized with mock data');
      return true;
    } catch (error) {
      console.error('Failed to initialize database:', error);
      return false;
    }
  }
  
  // User methods
  public async getUsers(): Promise<User[]> {
    // In a real implementation, we would query Supabase
    // For now, return mock data
    return this.mockUsers;
  }
  
  public async getUserById(id: string): Promise<User | null> {
    return this.mockUsers.find(user => user.id === id) || null;
  }
  
  public async getUserByEmail(email: string): Promise<User | null> {
    return this.mockUsers.find(user => user.email === email) || null;
  }
  
  // Campaign methods
  public async getCampaigns(): Promise<Campaign[]> {
    return this.mockCampaigns;
  }
  
  public async getCampaignById(id: string): Promise<Campaign | null> {
    return this.mockCampaigns.find(campaign => campaign.id === id) || null;
  }
  
  public async getCampaignsByPlatform(platform: string): Promise<Campaign[]> {
    return this.mockCampaigns.filter(campaign => campaign.platform === platform);
  }
  
  public async getCampaignsByStatus(status: 'active' | 'paused' | 'completed'): Promise<Campaign[]> {
    return this.mockCampaigns.filter(campaign => campaign.status === status);
  }
  
  public async getCampaignsByHealth(health: 'healthy' | 'warning' | 'critical'): Promise<Campaign[]> {
    return this.mockCampaigns.filter(campaign => campaign.health_status === health);
  }
  
  // Metric methods
  public async getMetricsByCampaignId(campaignId: string): Promise<Metric[]> {
    return this.mockMetrics.filter(metric => metric.campaign_id === campaignId);
  }
  
  public async getMetricsByName(name: string): Promise<Metric[]> {
    return this.mockMetrics.filter(metric => metric.name === name);
  }
  
  public async getLatestMetrics(limit: number = 10): Promise<Metric[]> {
    // Sort by timestamp descending and take the first 'limit' items
    return [...this.mockMetrics]
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  }
  
  // Rule methods
  public async getRules(): Promise<Rule[]> {
    return this.mockRules;
  }
  
  public async getRuleById(id: string): Promise<Rule | null> {
    return this.mockRules.find(rule => rule.id === id) || null;
  }
  
  public async getActiveRules(): Promise<Rule[]> {
    return this.mockRules.filter(rule => rule.is_active);
  }
  
  public async createRule(rule: Omit<Rule, 'id' | 'created_at' | 'updated_at'>): Promise<Rule> {
    const newRule: Rule = {
      ...rule,
      id: `rule-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    this.mockRules.push(newRule);
    return newRule;
  }
  
  public async updateRule(id: string, updates: Partial<Rule>): Promise<Rule | null> {
    const index = this.mockRules.findIndex(rule => rule.id === id);
    if (index === -1) return null;
    
    this.mockRules[index] = {
      ...this.mockRules[index],
      ...updates,
      updated_at: new Date().toISOString()
    };
    
    return this.mockRules[index];
  }
  
  public async deleteRule(id: string): Promise<boolean> {
    const initialLength = this.mockRules.length;
    this.mockRules = this.mockRules.filter(rule => rule.id !== id);
    return this.mockRules.length < initialLength;
  }
  
  // Alert methods
  public async getAlerts(): Promise<AlertRecord[]> {
    return this.mockAlerts;
  }
  
  public async getAlertById(id: string): Promise<AlertRecord | null> {
    return this.mockAlerts.find(alert => alert.id === id) || null;
  }
  
  public async getAlertsByStatus(status: 'new' | 'acknowledged' | 'resolved'): Promise<AlertRecord[]> {
    return this.mockAlerts.filter(alert => alert.status === status);
  }
  
  public async getAlertsByCampaignId(campaignId: string): Promise<AlertRecord[]> {
    return this.mockAlerts.filter(alert => alert.campaign_id === campaignId);
  }
  
  public async createAlert(alert: Omit<AlertRecord, 'id' | 'triggered_at'>): Promise<AlertRecord> {
    const newAlert: AlertRecord = {
      ...alert,
      id: `alert-${Date.now()}`,
      triggered_at: new Date().toISOString()
    };
    
    this.mockAlerts.push(newAlert);
    return newAlert;
  }
  
  public async updateAlertStatus(
    id: string, 
    status: 'acknowledged' | 'resolved', 
    userId: string, 
    note?: string
  ): Promise<AlertRecord | null> {
    const index = this.mockAlerts.findIndex(alert => alert.id === id);
    if (index === -1) return null;
    
    const updates: Partial<AlertRecord> = { status };
    
    if (status === 'acknowledged') {
      updates.acknowledged_by = userId;
    } else if (status === 'resolved') {
      updates.resolved_by = userId;
      updates.resolution_note = note || null;
    }
    
    this.mockAlerts[index] = {
      ...this.mockAlerts[index],
      ...updates
    };
    
    return this.mockAlerts[index];
  }
  
  // Helper method to convert Alert from context to AlertRecord for database
  public convertContextAlertToRecord(alert: Alert): Omit<AlertRecord, 'id' | 'triggered_at'> {
    return {
      rule_id: alert.ruleId,
      campaign_id: alert.campaignId,
      metric_name: alert.metricName,
      current_value: alert.currentValue,
      threshold: alert.threshold,
      status: 'new',
      acknowledged_by: null,
      resolved_by: null,
      resolution_note: null
    };
  }
}

export default DatabaseService;