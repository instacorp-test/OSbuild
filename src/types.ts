export interface OperationalDomain {
  id: string;
  name: string;
  status: 'active' | 'standby' | 'optimizing' | 'auditing';
  icon: string;
}

export interface Metric {
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'neutral';
  color?: string;
}

export interface SecurityEvent {
  timestamp: string;
  event: string;
  level: 'low' | 'medium' | 'high' | 'critical';
  target: string;
}

export interface TradeSession {
  module: string;
  simHours: number;
  labHours: number;
  status: 'compliant' | 'warning' | 'pending';
}
