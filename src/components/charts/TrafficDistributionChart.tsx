import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { TrafficByRegion, StatusCodeBreakdown } from '../../types/analytics';
import { useTheme } from '../../contexts/ThemeContext';
import { formatCompactNumber } from '../../utils/formatters';

const REGION_COLORS = ['#2563eb', '#4f46e5', '#06b6d4', '#10b981', '#f59e0b'];

export const TrafficDistributionChart: React.FC<{
  data: TrafficByRegion[] | StatusCodeBreakdown[];
  type?: 'region' | 'statusCode';
  height?: number;
}> = ({ data, type = 'region', height = 260 }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={85}
            paddingAngle={4}
            dataKey={type === 'region' ? 'requestCount' : 'count'}
            nameKey={type === 'region' ? 'region' : 'code'}
          >
            {data.map((entry, index) => {
              const color =
                type === 'statusCode'
                  ? (entry as StatusCodeBreakdown).color
                  : REGION_COLORS[index % REGION_COLORS.length];
              return <Cell key={`cell-${index}`} fill={color} stroke={isDark ? '#0f172a' : '#fff'} strokeWidth={2} />;
            })}
          </Pie>
          <Tooltip
            formatter={(value: number) => [formatCompactNumber(value), 'Volume']}
            contentStyle={{
              backgroundColor: isDark ? '#0f172a' : '#ffffff',
              borderColor: isDark ? '#334155' : '#e2e8f0',
              borderRadius: '8px',
              color: isDark ? '#f8fafc' : '#0f172a',
              fontSize: '12px',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
