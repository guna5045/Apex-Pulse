import React from 'react';
import { HeatmapCell } from '../../types/analytics';
import { cn } from '../../utils/cn';

export const HeatmapChart: React.FC<{ data: HeatmapCell[] }> = ({ data }) => {
  const getCellColor = (latency: number) => {
    if (latency < 30) return 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
    if (latency < 60) return 'bg-cyan-500/30 text-cyan-700 dark:text-cyan-300 border-cyan-500/30';
    if (latency < 90) return 'bg-amber-500/40 text-amber-700 dark:text-amber-300 border-amber-500/40';
    return 'bg-red-500/60 text-white border-red-500/60 font-bold';
  };

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[650px] space-y-2">
        <div className="grid grid-cols-[60px_repeat(12,1fr)] gap-1 text-center text-2xs text-slate-400 font-mono">
          <div></div>
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i}>{String(i * 2).padStart(2, '0')}:00</div>
          ))}
        </div>

        {days.map((day) => {
          const dayCells = data.filter((c) => c.day === day);
          return (
            <div key={day} className="grid grid-cols-[60px_repeat(12,1fr)] gap-1 items-center">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{day}</span>
              {dayCells.map((cell, idx) => (
                <div
                  key={idx}
                  title={`${day} ${cell.hour}:00 - Avg Latency: ${cell.latency}ms (Error: ${cell.errorRate}%)`}
                  className={cn(
                    'h-8 rounded flex items-center justify-center text-2xs font-mono border transition-all hover:scale-105 hover:z-10 cursor-pointer',
                    getCellColor(cell.latency)
                  )}
                >
                  {cell.latency}m
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};
