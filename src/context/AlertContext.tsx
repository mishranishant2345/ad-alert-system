import React, { createContext, useState, useEffect } from 'react';

export interface Alert {
  id: string;
  campaignId: string;
  campaignName: string;
  platform: string;
  metric: string;
  value: number;
  threshold: number;
  status: 'active' | 'acknowledged' | 'resolved';
  priority: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  description: string;
}

export interface Rule {
  id: string;
  name: string;
  metric: string;
  platform: string;
  scope: 'all' | 'campaign' | 'campaign-group';
  scopeId?: string;
  condition: {
    operator: 'greater_than' | 'less_than' | 'percent_change' | 'std_deviation' | 'moving_avg_crossover';
    value: number;
    unit?: string;
    timeWindow: number;
    timeUnit: 'minutes' | 'hours' | 'days';
  };
  priority: 'low' | 'medium' | 'high' | 'critical';
  actions: string[];
  isActive: boolean;
  lastTriggered?: string;
}

interface AlertContextType {
  alerts: Alert[];
  rules: Rule[];
  addRule: (rule: Omit<Rule, 'id'>) => void;
  updateRule: (id: string, rule: Partial<Rule>) => void;
  deleteRule: (id: string) => void;
  acknowledgeAlert: (id: string) => void;
  resolveAlert: (id: string) => void;
  loading: boolean;
}

export const AlertContext = createContext<AlertContextType>({
  alerts: [],
  rules: [],
  addRule: () => {},
  updateRule: () => {},
  deleteRule: () => {},
  acknowledgeAlert: () => {},
  resolveAlert: () => {},
  loading: false,
});

export const AlertProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [rules, setRules] = useState<Rule[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Load initial data
    const loadData = async () => {
      try {
        // In a real app, this would fetch from an API
        // For now, we'll use mock data
        const mockRules: Rule[] = [
          {
            id: '1',
            name: 'CTR Drop Alert - Google Ads',
            metric: 'CTR',
            platform: 'Google Ads',
            scope: 'all',
            condition: {
              operator: 'std_deviation',
              value: 1.5,
              timeWindow: 3,
              timeUnit: 'hours',
            },
            priority: 'critical',
            actions: ['email', 'slack'],
            isActive: true,
            lastTriggered: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          },
          {
            id: '2',
            name: 'Spend Spike Alert - All Platforms',
            metric: 'Spend',
            platform: 'All',
            scope: 'all',
            condition: {
              operator: 'percent_change',
              value: 20,
              unit: '%',
              timeWindow: 24,
              timeUnit: 'hours',
            },
            priority: 'high',
            actions: ['email'],
            isActive: true,
          },
        ];

        const mockAlerts: Alert[] = [
          {
            id: '1',
            campaignId: 'camp-1',
            campaignName: 'Summer Sale 2024',
            platform: 'Google Ads',
            metric: 'CTR',
            value: 1.2,
            threshold: 3.0,
            status: 'active',
            priority: 'critical',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            description: 'CTR dropped below 1.5 standard deviations from average',
          },
          {
            id: '2',
            campaignId: 'camp-2',
            campaignName: 'Product Launch Q4',
            platform: 'Facebook',
            metric: 'Impressions',
            value: 45000,
            threshold: 50000,
            status: 'active',
            priority: 'medium',
            timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
            description: 'Impressions dropped below daily target',
          },
        ];

        setRules(mockRules);
        setAlerts(mockAlerts);
      } catch (error) {
        console.error('Failed to load alert data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();

    // Simulate real-time alerts
    const alertInterval = setInterval(() => {
      const randomTrigger = Math.random();
      if (randomTrigger > 0.8) {
        const newAlert: Alert = {
          id: `alert-${Date.now()}`,
          campaignId: `camp-${Math.floor(Math.random() * 5) + 1}`,
          campaignName: `Campaign ${Math.floor(Math.random() * 5) + 1}`,
          platform: ['Google Ads', 'Facebook', 'TikTok', 'LinkedIn'][Math.floor(Math.random() * 4)],
          metric: ['CTR', 'CPC', 'Impressions', 'Spend'][Math.floor(Math.random() * 4)],
          value: Math.random() * 100,
          threshold: Math.random() * 100,
          status: 'active',
          priority: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)] as any,
          timestamp: new Date().toISOString(),
          description: 'Anomaly detected in campaign performance',
        };

        setAlerts(prev => [newAlert, ...prev]);
      }
    }, 30000);

    return () => clearInterval(alertInterval);
  }, []);

  const addRule = (rule: Omit<Rule, 'id'>) => {
    const newRule: Rule = {
      ...rule,
      id: `rule-${Date.now()}`,
    };
    setRules(prev => [...prev, newRule]);
  };

  const updateRule = (id: string, updates: Partial<Rule>) => {
    setRules(prev => 
      prev.map(rule => (rule.id === id ? { ...rule, ...updates } : rule))
    );
  };

  const deleteRule = (id: string) => {
    setRules(prev => prev.filter(rule => rule.id !== id));
  };

  const acknowledgeAlert = (id: string) => {
    setAlerts(prev =>
      prev.map(alert => (alert.id === id ? { ...alert, status: 'acknowledged' } : alert))
    );
  };

  const resolveAlert = (id: string) => {
    setAlerts(prev =>
      prev.map(alert => (alert.id === id ? { ...alert, status: 'resolved' } : alert))
    );
  };

  return (
    <AlertContext.Provider
      value={{
        alerts,
        rules,
        addRule,
        updateRule,
        deleteRule,
        acknowledgeAlert,
        resolveAlert,
        loading,
      }}
    >
      {children}
    </AlertContext.Provider>
  );
};