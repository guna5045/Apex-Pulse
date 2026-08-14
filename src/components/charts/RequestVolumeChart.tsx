import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { TimeSeriesPoint } from '../../types/analytics';
import { useTheme } from '../../contexts/ThemeContext';
import { formatCompactNumber } from '../../utils/formatters';

export const RequestVolumeChart: React.FC<{ data: TimeSeriesPoint[]; height?: number }> = ({
  data,
  height = 300,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
            tickFormatter={(val) => formatCompactNumber(val)}
          />
          <Tooltip
            formatter={(value: number) => [formatCompactNumber(value), 'Requests']}
            contentStyle={{
              backgroundColor: isDark ? '#0f172a' : '#ffffff',
              borderColor: isDark ? '#334155' : '#e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 10px 25px -5px rgba(0,0,0,0.2)',
              color: isDark ? '#f8fafc' : '#0f172a',
              fontSize: '12px',
            }}
          />
          <Bar dataKey="requests" name="Total Requests" fill="#4f46e5" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
