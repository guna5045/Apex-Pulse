export type AlertSeverity = 'critical' | 'warning' | 'info';
export type AlertState = 'triggered' | 'acknowledged' | 'resolved';

export interface AlertRule {
  id: string;
  name: string;
  serviceId: string;
  metric: 'latency' | 'error_rate' | 'status_code' | 'uptime';
  condition: 'gt' | 'lt' | 'eq';
  threshold: number;
  durationMinutes: number;
  severity: AlertSeverity;
  enabled: boolean;
  channel: string[];
}

export interface SystemAlert {
  id: string;
  ruleId: string;
  serviceId: string;
  serviceName: string;
  severity: AlertSeverity;
  state: AlertState;
  message: string;
  triggeredAt: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
  assignedTo?: string;
}
