import React, { useState } from 'react';
import {
  Server,
  Plus,
  Search,
  Filter,
  Activity,
  Clock,
  AlertTriangle,
  Globe,
  MoreVertical,
  Play,
  CheckCircle2,
  Settings,
  ExternalLink,
  SlidersHorizontal,
  Info,
  X,
  ShieldCheck,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input, SearchInput } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { MOCK_SERVICES } from '../data/mockServices';
import { MonitoredService, ServiceStatus } from '../types/service';
import { formatCompactNumber, formatLatency } from '../utils/formatters';
import { useNotifications } from '../contexts/NotificationContext';
import { LatencyChart } from '../components/charts/LatencyChart';

export const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<MonitoredService[]>(MOCK_SERVICES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [selectedEnvFilter, setSelectedEnvFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'latency' | 'uptime'>('name');
  const [selectedServiceModal, setSelectedServiceModal] = useState<MonitoredService | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [testingServiceId, setTestingServiceId] = useState<string | null>(null);
  const { addNotification } = useNotifications();

  // New Service Form state
  const [newServiceName, setNewServiceName] = useState('');
  const [newServiceUrl, setNewServiceUrl] = useState('');
  const [newServiceEnv, setNewServiceEnv] = useState<'production' | 'staging' | 'development'>('production');
  const [newServiceCategory, setNewServiceCategory] = useState<'Core API' | 'Payments' | 'Notifications' | 'Analytics' | 'Search'>('Core API');

  const filteredServices = services
    .filter((srv) => {
      const matchesSearch =
        srv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        srv.endpointUrl.toLowerCase().includes(searchQuery.toLowerCase()) ||
        srv.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        selectedStatusFilter === 'all' || srv.status === selectedStatusFilter;
      const matchesEnv =
        selectedEnvFilter === 'all' || srv.environment === selectedEnvFilter;
      return matchesSearch && matchesStatus && matchesEnv;
    })
    .sort((a, b) => {
      if (sortBy === 'latency') return a.currentLatencyMs - b.currentLatencyMs;
      if (sortBy === 'uptime') return b.uptime90d - a.uptime90d;
      return a.name.localeCompare(b.name);
    });

  const handleCreateService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServiceName || !newServiceUrl) return;

    const newSrv: MonitoredService = {
      id: `srv-user-${Date.now().toString().slice(-4)}`,
      name: newServiceName,
      slug: newServiceName.toLowerCase().replace(/\s+/g, '-'),
      category: newServiceCategory,
      endpointUrl: newServiceUrl,
      environment: newServiceEnv,
      status: 'operational',
      uptime90d: 100.0,
      currentLatencyMs: Math.floor(Math.random() * 30 + 15),
      p95LatencyMs: Math.floor(Math.random() * 60 + 35),
      errorRate: 0.0,
      requestsPerMin: 1200,
      lastIncident: null,
      region: 'us-east-1 (N. Virginia)',
      checkIntervalSec: 10,
      history: [],
    };

    setServices([newSrv, ...services]);
    setIsAddModalOpen(false);
    setNewServiceName('');
    setNewServiceUrl('');
    addNotification('success', 'Endpoint Created', `Started synthetic health probes for ${newSrv.name}.`);
  };

  const handleTestEndpoint = (srvId: string, srvName: string) => {
    setTestingServiceId(srvId);
    setTimeout(() => {
      setTestingServiceId(null);
      addNotification('success', 'Health Probe OK', `HTTP 200 OK returned from ${srvName} (24ms).`);
    }, 700);
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Monitored Services & Endpoints
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Synthetic heartbeats, historical SLA bars, and incident logs across environments.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setIsAddModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Monitored Endpoint
        </Button>
      </div>

      {/* FILTER & SEARCH STRIP */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800">
        <div className="w-full lg:w-80">
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, URL, or category..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Status filter */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <Filter className="w-3.5 h-3.5" /> Status:
          </div>
          {(['all', 'operational', 'degraded', 'outage'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                selectedStatusFilter === st
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {st}
            </button>
          ))}

          {/* Environment filter */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 ml-2">
            Env:
          </div>
          {(['all', 'production', 'staging', 'development'] as const).map((env) => (
            <button
              key={env}
              onClick={() => setSelectedEnvFilter(env)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-colors ${
                selectedEnvFilter === env
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
              }`}
            >
              {env}
            </button>
          ))}
        </div>
      </div>

      {/* SERVICES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((srv) => (
          <Card key={srv.id} hoverable className="p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">{srv.name}</h3>
                    <span className="uppercase text-3xs font-bold px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {srv.environment}
                    </span>
                  </div>
                  <span className="inline-block px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 text-3xs font-semibold">
                    {srv.category}
                  </span>
                </div>
                <Badge variant={srv.status === 'operational' ? 'operational' : 'degraded'} pulse>
                  {srv.status}
                </Badge>
              </div>

              {/* Endpoint URL */}
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 text-2xs font-mono text-slate-500 dark:text-slate-400 truncate flex items-center justify-between">
                <span className="truncate">{srv.endpointUrl}</span>
                <a href={srv.endpointUrl} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-600 ml-1">
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* 90-Day Health Progress Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-3xs text-slate-400 font-semibold uppercase">
                  <span>90-Day SLA Health</span>
                  <span className="text-emerald-600 font-bold">{srv.uptime90d}%</span>
                </div>
                <div className="flex gap-1 h-2.5 w-full rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full ${
                      srv.uptime90d > 99.9 ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${srv.uptime90d}%` }}
                  />
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-100 dark:border-slate-800 text-center">
                <div>
                  <span className="text-3xs text-slate-400 uppercase font-semibold">Latency</span>
                  <div className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                    {formatLatency(srv.currentLatencyMs)}
                  </div>
                </div>
                <div>
                  <span className="text-3xs text-slate-400 uppercase font-semibold">Uptime</span>
                  <div className="text-sm font-bold text-emerald-600 font-mono">
                    {srv.uptime90d}%
                  </div>
                </div>
                <div>
                  <span className="text-3xs text-slate-400 uppercase font-semibold">Error Rate</span>
                  <div
                    className={`text-sm font-bold font-mono ${
                      srv.errorRate > 1 ? 'text-red-500' : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {srv.errorRate}%
                  </div>
                </div>
              </div>

              {/* Location & Interval */}
              <div className="flex items-center justify-between text-3xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Globe className="w-3 h-3 text-brand-500" /> {srv.region}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" /> Check every {srv.checkIntervalSec}s
                </span>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="pt-3 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 text-xs"
                isLoading={testingServiceId === srv.id}
                onClick={() => handleTestEndpoint(srv.id, srv.name)}
                leftIcon={<Play className="w-3 h-3" />}
              >
                Test Probe
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="px-2"
                onClick={() => setSelectedServiceModal(srv)}
              >
                <Info className="w-4 h-4 text-slate-400" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* SERVICE DETAILS MODAL */}
      <Modal
        isOpen={!!selectedServiceModal}
        onClose={() => setSelectedServiceModal(null)}
        title={selectedServiceModal?.name || 'Service Details'}
        description={`Environment: ${selectedServiceModal?.environment} • Region: ${selectedServiceModal?.region}`}
        maxWidth="lg"
      >
        {selectedServiceModal && (
          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 font-mono text-2xs text-slate-400">
              {selectedServiceModal.endpointUrl}
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                <span className="text-3xs uppercase text-slate-400 font-semibold">Current Latency</span>
                <div className="text-lg font-bold font-mono text-slate-900 dark:text-white">
                  {selectedServiceModal.currentLatencyMs}ms
                </div>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                <span className="text-3xs uppercase text-slate-400 font-semibold">90-Day SLA</span>
                <div className="text-lg font-bold font-mono text-emerald-600">
                  {selectedServiceModal.uptime90d}%
                </div>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                <span className="text-3xs uppercase text-slate-400 font-semibold">P95 Latency</span>
                <div className="text-lg font-bold font-mono text-slate-900 dark:text-white">
                  {selectedServiceModal.p95LatencyMs}ms
                </div>
              </div>
            </div>

            {selectedServiceModal.lastIncident && (
              <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-800 dark:text-amber-200">
                <span className="font-bold">Recent Incident Log:</span> {selectedServiceModal.lastIncident}
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <Button variant="primary" onClick={() => setSelectedServiceModal(null)}>
                Close Details
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* ADD SERVICE MODAL */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Monitored Service Endpoint"
        description="Configure automated synthetic probes across global regions."
      >
        <form onSubmit={handleCreateService} className="space-y-4">
          <Input
            label="Service Name"
            placeholder="e.g. Order Processing API"
            value={newServiceName}
            onChange={(e) => setNewServiceName(e.target.value)}
            required
          />
          <Input
            label="Endpoint URL"
            placeholder="https://api.yourdomain.com/v1/health"
            value={newServiceUrl}
            onChange={(e) => setNewServiceUrl(e.target.value)}
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Category</label>
              <select
                value={newServiceCategory}
                onChange={(e) => setNewServiceCategory(e.target.value as any)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-dark-card text-slate-900 dark:text-slate-100 p-2 text-sm focus:ring-brand-500"
              >
                <option value="Core API">Core API</option>
                <option value="Payments">Payments</option>
                <option value="Notifications">Notifications</option>
                <option value="Analytics">Analytics</option>
                <option value="Search">Search</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Environment</label>
              <select
                value={newServiceEnv}
                onChange={(e) => setNewServiceEnv(e.target.value as any)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-dark-card text-slate-900 dark:text-slate-100 p-2 text-sm focus:ring-brand-500"
              >
                <option value="production">Production</option>
                <option value="staging">Staging</option>
                <option value="development">Development</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button variant="ghost" type="button" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Start Monitoring Endpoint
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
