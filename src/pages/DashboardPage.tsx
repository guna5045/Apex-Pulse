import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Server,
  AlertTriangle,
  FileText,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  RefreshCw,
  Plus,
  Zap,
  Globe,
  GitCommit,
  ShieldCheck,
  Radio,
  Layers,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { LatencyChart } from '../components/charts/LatencyChart';
import { RequestVolumeChart } from '../components/charts/RequestVolumeChart';
import { MOCK_SERVICES } from '../data/mockServices';
import { MOCK_ALERTS } from '../data/mockAlerts';
import { MOCK_LOGS } from '../data/mockLogs';
import { MOCK_TIMESERIES } from '../data/mockMetrics';
import { formatCompactNumber, formatLatency, formatRelativeTime } from '../utils/formatters';
import { useNotifications } from '../contexts/NotificationContext';

export const DashboardPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'1h' | '24h' | '7d'>('24h');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { addNotification } = useNotifications();

  // Simulated dynamic live pulse jitter state
  const [liveLatency, setLiveLatency] = useState(34.2);
  const [liveRequests, setLiveRequests] = useState(148200);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveLatency((prev) => parseFloat((prev + (Math.random() * 1.6 - 0.8)).toFixed(1)));
      setLiveRequests((prev) => Math.floor(prev + (Math.random() * 200 - 100)));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      addNotification('success', 'Telemetry Refreshed', 'Synced latest synthetic probes from 18 edge datacenters.');
    }, 500);
  };

  const operationalCount = MOCK_SERVICES.filter((s) => s.status === 'operational').length;
  const totalCount = MOCK_SERVICES.length;
  const activeAlertsCount = MOCK_ALERTS.filter((a) => a.state === 'triggered').length;

  const recentDeployments = [
    { id: 'dep-1', service: 'Authentication API', version: 'v2.14.0', time: '14m ago', status: 'Success', author: 'Marcus V.' },
    { id: 'dep-2', service: 'Payment Service', version: 'v1.8.2', time: '2h ago', status: 'Success', author: 'Sarah J.' },
    { id: 'dep-3', service: 'Search Query Engine', version: 'v3.0.1', time: '5h ago', status: 'Success', author: 'Alex C.' },
  ];

  const liveActivities = [
    { id: 'act-1', text: 'P95 Latency dropped below 35ms threshold', time: 'Just now', type: 'info' },
    { id: 'act-2', text: 'SMTP Gateway queue backlog detected (Notification Service)', time: '12m ago', type: 'warning' },
    { id: 'act-3', text: 'Automated SSL cert renewal passed for auth.api.apexpulse.io', time: '1h ago', type: 'success' },
  ];

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              System Overview & Health
            </h1>
            <Badge variant="operational" pulse>Live Telemetry</Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time observability pulse across {totalCount} production services.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
            {(['1h', '24h', '7d'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  timeRange === range
                    ? 'bg-white dark:bg-dark-card text-brand-600 dark:text-brand-400 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            isLoading={isRefreshing}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            Refresh
          </Button>

          <Link to="/services">
            <Button variant="primary" size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
              Add Service
            </Button>
          </Link>
        </div>
      </div>

      {/* 6 TOP KPI CARDS WITH LIVE JITTER */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Total Requests */}
        <Card hoverable className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-3xs font-semibold text-slate-500 uppercase">Total Requests</span>
            <Activity className="w-4 h-4 text-brand-500" />
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">
            {formatCompactNumber(liveRequests)}/m
          </div>
          <span className="text-3xs text-emerald-600 font-semibold flex items-center gap-0.5">
            <TrendingUp className="w-3 h-3" /> +8.4% volume
          </span>
        </Card>

        {/* Avg Latency */}
        <Card hoverable className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-3xs font-semibold text-slate-500 uppercase">Avg Latency</span>
            <Clock className="w-4 h-4 text-accent-500" />
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">
            {liveLatency} ms
          </div>
          <span className="text-3xs text-emerald-600 font-semibold">-4.1ms faster</span>
        </Card>

        {/* Error Rate */}
        <Card hoverable className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-3xs font-semibold text-slate-500 uppercase">Error Rate</span>
            <AlertCircle className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">0.02%</div>
          <span className="text-3xs text-emerald-600 font-semibold">Nominal (&lt;0.1%)</span>
        </Card>

        {/* Global Uptime */}
        <Card hoverable className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-3xs font-semibold text-slate-500 uppercase">Global Uptime</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">99.98%</div>
          <span className="text-3xs text-slate-400 font-medium">90d SLA Guarantee</span>
        </Card>

        {/* Active Services */}
        <Card hoverable className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-3xs font-semibold text-slate-500 uppercase">Active Services</span>
            <Server className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">{operationalCount}/{totalCount}</div>
          <span className="text-3xs text-emerald-600 font-semibold">1 Degraded Queue</span>
        </Card>

        {/* Monthly Growth */}
        <Card hoverable className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-3xs font-semibold text-slate-500 uppercase">Monthly Growth</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">+14.2%</div>
          <span className="text-3xs text-slate-400 font-medium">Throughput scale</span>
        </Card>
      </div>

      {/* CHARTS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <CardHeader className="px-0 pt-0 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Latency Percentiles (p50 / p95 / p99)</CardTitle>
                <CardDescription>Response duration curves over real-time window</CardDescription>
              </div>
              <Link to="/analytics" className="text-xs text-brand-600 font-medium hover:underline flex items-center gap-1">
                Full Analytics <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            <LatencyChart data={MOCK_TIMESERIES} height={260} />
          </CardContent>
        </Card>

        <Card className="p-5">
          <CardHeader className="px-0 pt-0 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Request Volume Throughput</CardTitle>
                <CardDescription>Requests per minute trends</CardDescription>
              </div>
              <Link to="/analytics" className="text-xs text-brand-600 font-medium hover:underline flex items-center gap-1">
                Traffic Breakdown <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            <RequestVolumeChart data={MOCK_TIMESERIES} height={260} />
          </CardContent>
        </Card>
      </div>

      {/* RECENT DEPLOYMENTS & LIVE ACTIVITY FEED */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Deployments */}
        <Card className="p-5">
          <CardHeader className="px-0 pt-0 pb-3 flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Microservice Deployments</CardTitle>
              <CardDescription>Automated CI/CD release markers</CardDescription>
            </div>
            <GitCommit className="w-4 h-4 text-brand-500" />
          </CardHeader>
          <CardContent className="px-0 pb-0 space-y-3">
            {recentDeployments.map((dep) => (
              <div key={dep.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 text-xs">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-brand-100 dark:bg-brand-950 text-brand-600">
                    <GitCommit className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">{dep.service}</div>
                    <div className="text-3xs text-slate-400">Deployed by {dep.author} • {dep.time}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-3xs px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {dep.version}
                  </span>
                  <Badge variant="operational">{dep.status}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Live Activity Feed */}
        <Card className="p-5">
          <CardHeader className="px-0 pt-0 pb-3 flex flex-row items-center justify-between">
            <div>
              <CardTitle>Live Activity & Telemetry Feed</CardTitle>
              <CardDescription>Automated synthetic probe event stream</CardDescription>
            </div>
            <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
          </CardHeader>
          <CardContent className="px-0 pb-0 space-y-3">
            {liveActivities.map((act) => (
              <div key={act.id} className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-800 dark:text-slate-200">{act.text}</span>
                  <span className="text-3xs font-mono text-slate-400">{act.time}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* SERVICES PULSE & RECENT ALERTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-5">
          <CardHeader className="px-0 pt-0 pb-4 flex flex-row items-center justify-between">
            <div>
              <CardTitle>Service Health Pulse</CardTitle>
              <CardDescription>Real-time statuses across production microservices</CardDescription>
            </div>
            <Link to="/services">
              <Button variant="ghost" size="sm">
                View All ({totalCount}) →
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="px-0 pb-0 space-y-3">
            {MOCK_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 relative flex shrink-0">
                    {srv.status === 'operational' && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    )}
                  </span>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-900 dark:text-white">{srv.name}</h4>
                    <p className="text-2xs text-slate-400 font-mono">{srv.endpointUrl}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-right">
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white font-mono">
                      {formatLatency(srv.currentLatencyMs)}
                    </div>
                    <div className="text-2xs text-slate-400">{formatCompactNumber(srv.requestsPerMin)}/m</div>
                  </div>
                  <Badge variant={srv.status === 'operational' ? 'operational' : 'degraded'}>
                    {srv.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Alerts Feed */}
        <Card className="p-5">
          <CardHeader className="px-0 pt-0 pb-4 flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Alerts</CardTitle>
              <CardDescription>{activeAlertsCount} active incident requiring attention</CardDescription>
            </div>
            <Link to="/alerts">
              <Button variant="ghost" size="sm">
                Manage Alerts
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="px-0 pb-0 space-y-3">
            {MOCK_ALERTS.map((alert) => (
              <div
                key={alert.id}
                className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <Badge
                    variant={
                      alert.severity === 'critical'
                        ? 'critical'
                        : alert.severity === 'warning'
                        ? 'warning'
                        : 'info'
                    }
                  >
                    {alert.severity}
                  </Badge>
                  <span className="text-3xs text-slate-400 font-mono">
                    {formatRelativeTime(alert.triggeredAt)}
                  </span>
                </div>
                <h5 className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {alert.serviceName}
                </h5>
                <p className="text-2xs text-slate-500 dark:text-slate-400 leading-snug">
                  {alert.message}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
