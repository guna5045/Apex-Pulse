export interface TimeSeriesPoint {
  time: string;
  requests: number;
  errors: number;
  latencyP50: number;
  latencyP95: number;
  latencyP99: number;
}

export interface TrafficByRegion {
  region: string;
  percentage: number;
  requestCount: number;
}

export interface StatusCodeBreakdown {
  code: string;
  count: number;
  color: string;
}

export interface HeatmapCell {
  hour: number;
  day: string;
  latency: number;
  errorRate: number;
}
