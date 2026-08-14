import React, { useState } from 'react';
import { BarChart3, TrendingUp, Globe, PieChart, Activity, Clock, Zap, Layers, AlertTriangle, ShieldCheck, Award } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { LatencyChart } from '../components/charts/LatencyChart';
import { RequestVolumeChart } from '../components/charts/RequestVolumeChart';
import { ErrorRateChart } from '../components/charts/ErrorRateChart';
import { TrafficDistributionChart } from '../components/charts/TrafficDistributionChart';
import { HeatmapChart } from '../components/charts/HeatmapChart';
import { MOCK_TIMESERIES, MOCK_REGIONS, MOCK_STATUS_CODES, MOCK_HEATMAP } from '../data/mockMetrics';
import { MOCK_SERVICES } from '../data/mockServices';

export const AnalyticsPage: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'24h' | '7d' | '30d'>('24h');
  const [comparisonMode, setComparisonMode] = useState<'prev_period' | 'prev_year'>('prev_period');

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Observability & Latency Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Microsecond response percentiles, 5xx error frequency, edge region mapping, and heatmap analysis.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
            {(['24h', '7d', '30d'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  timeframe === tf
                    ? 'bg-white dark:bg-dark-card text-brand-600 dark:text-brand-400 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Last {tf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* HEALTH SCORE BANNER & TOP SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Health Score Indicator */}
        <Card className="p-4 bg-gradient-to-br from-brand-600 to-secondary-600 text-white flex items-center justify-between shadow-lg">
          <div>
            <span className="text-3xs uppercase font-semibold text-brand-100">System Health Score</span>
            <div className="text-3xl font-extrabold font-mono mt-0.5">98 / 100</div>
            <span className="text-3xs text-emerald-200 font-semibold flex items-center gap-1 mt-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Optimal Performance
            </span>
          </div>
          <Award className="w-10 h-10 opacity-80" />
        </Card>

        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xs text-slate-400 uppercase font-semibold">P95 Latency</span>
            <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">34.2 ms</div>
            <span className="text-3xs text-emerald-600 font-semibold">-4.1ms vs prior week</span>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-accent-50 text-accent-600 dark:bg-accent-950 dark:text-accent-400">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xs text-slate-400 uppercase font-semibold">Peak Usage Window</span>
            <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">12:00 UTC</div>
            <span className="text-3xs text-slate-400">142k req/min peak</span>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xs text-slate-400 uppercase font-semibold">Active Datacenters</span>
            <div className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">18 Edge Nodes</div>
          </div>
        </Card>
      </div>

      {/* TOP CHARTS: LATENCY & REQUESTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <CardHeader className="px-0 pt-0 pb-4">
            <CardTitle>Latency Percentiles (p50 / p95 / p99)</CardTitle>
            <CardDescription>Response duration curves over {timeframe}</CardDescription>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            <LatencyChart data={MOCK_TIMESERIES} height={280} />
          </CardContent>
        </Card>

        <Card className="p-5">
          <CardHeader className="px-0 pt-0 pb-4">
            <CardTitle>Request Ingestion Throughput</CardTitle>
            <CardDescription>Global telemetry requests per minute</CardDescription>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            <RequestVolumeChart data={MOCK_TIMESERIES} height={280} />
          </CardContent>
        </Card>
      </div>

      {/* HEATMAP SECTION */}
      <Card className="p-5">
        <CardHeader className="px-0 pt-0 pb-4">
          <CardTitle>Response Time Heatmap (Hours vs Days)</CardTitle>
          <CardDescription>Load bottlenecks and peak latency hours</CardDescription>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          <HeatmapChart data={MOCK_HEATMAP} />
        </CardContent>
      </Card>

      {/* TOP SERVICES & STATUS CODES */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-5 space-y-4">
          <CardHeader className="px-0 pt-0 pb-2">
            <CardTitle>Top Microservices by Traffic Volume</CardTitle>
            <CardDescription>Request throughput share</CardDescription>
          </CardHeader>
          <CardContent className="px-0 pb-0 space-y-3">
            {MOCK_SERVICES.map((srv) => (
              <div key={srv.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800 text-xs">
                <div>
                  <span className="font-semibold text-slate-900 dark:text-white">{srv.name}</span>
                  <span className="block text-2xs text-slate-400 font-mono">{srv.endpointUrl}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold font-mono text-slate-900 dark:text-white">{srv.requestsPerMin.toLocaleString()} req/m</span>
                  <span className="block text-3xs text-emerald-600 font-semibold">{srv.currentLatencyMs}ms avg</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Status Codes Distribution */}
        <Card className="p-5 flex flex-col justify-between">
          <CardHeader className="px-0 pt-0 pb-2">
            <CardTitle>HTTP Status Code Breakdown</CardTitle>
            <CardDescription>Response status breakdown</CardDescription>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            <TrafficDistributionChart data={MOCK_STATUS_CODES} type="statusCode" height={200} />
            <div className="space-y-1.5 pt-2 text-2xs">
              {MOCK_STATUS_CODES.map((sc, i) => (
                <div key={i} className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: sc.color }} />
                    <span>{sc.code}</span>
                  </span>
                  <span className="font-bold font-mono">{sc.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
