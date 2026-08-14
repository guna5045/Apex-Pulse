import React from 'react';
import { ServiceStatus } from '../../types/service';
import { cn } from '../../utils/cn';

export interface StatusIndicatorProps {
  status: ServiceStatus;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  size = 'md',
  showLabel = true,
}) => {
  const colors = {
    operational: 'bg-emerald-500',
    degraded: 'bg-amber-500',
    outage: 'bg-red-500',
    maintenance: 'bg-cyan-500',
  };

  const labels = {
    operational: 'Operational',
    degraded: 'Degraded Performance',
    outage: 'Major Outage',
    maintenance: 'Under Maintenance',
  };

  const sizes = {
    sm: 'h-2 w-2',
    md: 'h-2.5 w-2.5',
    lg: 'h-3.5 w-3.5',
  };

  return (
    <div className="inline-flex items-center gap-2">
      <span className="relative flex items-center justify-center">
        {status === 'operational' || status === 'degraded' || status === 'outage' ? (
          <span
            className={cn(
              'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
              colors[status]
            )}
          />
        ) : null}
        <span className={cn('relative inline-flex rounded-full', colors[status], sizes[size])} />
      </span>
      {showLabel && (
        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
          {labels[status]}
        </span>
      )}
    </div>
  );
};
