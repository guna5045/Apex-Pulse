import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { TimeSeriesPoint } from '../../types/analytics';
import { useTheme } from '../../contexts/ThemeContext';

export const LatencyChart: React.FC<{ data: TimeSeriesPoint[]; height?: number }> = ({
  data,
  height = 300,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="p50Grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
            </linearGradient>
            <linearGradient id="p95Grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
            </linearGradient>
            <linearGradient id="p99Grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={isDark ? '#1e293b' : '#e2e8f0'}
            vertical={false}
          />
          <XAxis
            dataKey="time"
            stroke={isDark ? '#64748b' : '#94a3b8'}
            fontSize={12}
            tickLine={false}
          />
          <YAxis
            stroke={isDark ? '#64748b' : '#94a3b8'}
            fontSize={12}
            tickLine={false}
            unit="ms"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: isDark ? '#0f172a' : '#ffffff',
              borderColor: isDark ? '#334155' : '#e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 10px 25px -5px rgba(0,0,0,0.2)',
              color: isDark ? '#f8fafc' : '#0f172a',
              fontSize: '12px',
            }}
          />
          <Area
            type="monotone"
            dataKey="latencyP50"
            name="p50 (ms)"
            stroke="#2563eb"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#p50Grad)"
          />
          <Area
            type="monotone"
            dataKey="latencyP95"
            name="p95 (ms)"
            stroke="#06b6d4"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#p95Grad)"
          />
          <Area
            type="monotone"
            dataKey="latencyP99"
            name="p99 (ms)"
            stroke="#f59e0b"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#p99Grad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
