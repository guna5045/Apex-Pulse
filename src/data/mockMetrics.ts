import { TimeSeriesPoint, TrafficByRegion, StatusCodeBreakdown, HeatmapCell } from '../types/analytics';

export const MOCK_TIMESERIES: TimeSeriesPoint[] = [
  { time: '00:00', requests: 42000, errors: 42, latencyP50: 24, latencyP95: 58, latencyP99: 110 },
  { time: '02:00', requests: 28000, errors: 18, latencyP50: 22, latencyP95: 52, latencyP99: 98 },
  { time: '04:00', requests: 19000, errors: 12, latencyP50: 20, latencyP95: 48, latencyP99: 90 },
  { time: '06:00', requests: 35000, errors: 30, latencyP50: 26, latencyP95: 64, latencyP99: 125 },
  { time: '08:00', requests: 78000, errors: 95, latencyP50: 38, latencyP95: 92, latencyP99: 180 },
  { time: '10:00', requests: 125000, errors: 210, latencyP50: 45, latencyP95: 115, latencyP99: 240 },
  { time: '12:00', requests: 142000, errors: 480, latencyP50: 52, latencyP95: 140, latencyP99: 310 },
  { time: '14:00', requests: 138000, errors: 310, latencyP50: 48, latencyP95: 128, latencyP99: 275 },
  { time: '16:00', requests: 115000, errors: 180, latencyP50: 42, latencyP95: 105, latencyP99: 210 },
  { time: '18:00', requests: 92000, errors: 110, latencyP50: 35, latencyP95: 82, latencyP99: 165 },
  { time: '20:00', requests: 68000, errors: 65, latencyP50: 29, latencyP95: 70, latencyP99: 140 },
  { time: '22:00', requests: 51000, errors: 48, latencyP50: 26, latencyP95: 61, latencyP99: 120 },
];

export const MOCK_REGIONS: TrafficByRegion[] = [
  { region: 'us-east-1 (N. Virginia)', percentage: 42, requestCount: 3850000 },
  { region: 'eu-central-1 (Frankfurt)', percentage: 26, requestCount: 2380000 },
  { region: 'ap-northeast-1 (Tokyo)', percentage: 18, requestCount: 1650000 },
  { region: 'us-west-2 (Oregon)', percentage: 10, requestCount: 915000 },
  { region: 'sa-east-1 (São Paulo)', percentage: 4, requestCount: 366000 },
];

export const MOCK_STATUS_CODES: StatusCodeBreakdown[] = [
  { code: '200 OK', count: 8540000, color: '#10b981' },
  { code: '201 Created', count: 420000, color: '#06b6d4' },
  { code: '400 Bad Request', count: 45000, color: '#f59e0b' },
  { code: '401 Unauthorized', count: 18000, color: '#6366f1' },
  { code: '404 Not Found', count: 32000, color: '#8b5cf6' },
  { code: '500 Server Error', count: 8400, color: '#ef4444' },
  { code: '504 Gateway Timeout', count: 3200, color: '#dc2626' },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const MOCK_HEATMAP: HeatmapCell[] = Array.from({ length: 7 * 12 }).map((_, i) => {
  const dayIndex = Math.floor(i / 12);
  const hourIndex = (i % 12) * 2;
  const isPeak = hourIndex >= 10 && hourIndex <= 16 && dayIndex < 5;
  const latency = Math.floor(20 + (isPeak ? Math.random() * 80 + 40 : Math.random() * 25));
  return {
    day: DAYS[dayIndex],
    hour: hourIndex,
    latency,
    errorRate: parseFloat((latency > 80 ? Math.random() * 1.8 + 0.5 : Math.random() * 0.2).toFixed(2)),
  };
});
