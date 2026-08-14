export type ServiceStatus = 'operational' | 'degraded' | 'outage' | 'maintenance';

export interface ServiceMetricHistory {
  timestamp: string;
  latency: number;
  requests: number;
  errors: number;
}

export interface MonitoredService {
  id: string;
  name: string;
  slug: string;
  category: 'Core API' | 'Payments' | 'Notifications' | 'Analytics' | 'Search' | 'Infrastructure';
  endpointUrl: string;
  environment: 'production' | 'staging' | 'development';
  status: ServiceStatus;
  uptime90d: number;
  currentLatencyMs: number;
  p95LatencyMs: number;
  errorRate: number;
  requestsPerMin: number;
  lastIncident: string | null;
  region: string;
  checkIntervalSec: number;
  history: ServiceMetricHistory[];
}
