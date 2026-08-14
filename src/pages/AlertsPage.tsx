import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Plus,
  Search,
  Filter,
  ShieldAlert,
  Clock,
  UserCheck,
  X,
  FileText,
  Activity,
  ArrowRight,
  ChevronRight,
  GitBranch,
  Layers,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/Table';
import { Input, SearchInput } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { MOCK_ALERTS, MOCK_ALERT_RULES } from '../data/mockAlerts';
import { SystemAlert, AlertSeverity, AlertState } from '../types/alert';
import { formatRelativeTime } from '../utils/formatters';
import { useNotifications } from '../contexts/NotificationContext';
import { CodeSnippet } from '../components/shared/CodeSnippet';

export const AlertsPage: React.FC = () => {
  const [alerts, setAlerts] = useState<SystemAlert[]>(MOCK_ALERTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [selectedAlertDrawer, setSelectedAlertDrawer] = useState<SystemAlert | null>(null);
  const [isRuleModalOpen, setIsRuleModalOpen] = useState(false);
  const { addNotification } = useNotifications();

  // Rule Modal state
  const [ruleName, setRuleName] = useState('');
  const [ruleThreshold, setRuleThreshold] = useState('500');

  const filteredAlerts = alerts.filter((alt) => {
    const matchesSearch =
      alt.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alt.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || alt.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  const handleAcknowledge = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, state: 'acknowledged', acknowledgedAt: new Date().toISOString() }
          : a
      )
    );
    addNotification('info', 'Alert Acknowledged', 'Incident assigned to Elena Rostova.');
  };

  const handleResolve = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, state: 'resolved', resolvedAt: new Date().toISOString() }
          : a
      )
    );
    if (selectedAlertDrawer?.id === id) {
      setSelectedAlertDrawer((prev) => (prev ? { ...prev, state: 'resolved' } : null));
    }
    addNotification('success', 'Alert Resolved', 'Incident marked resolved and mitigation recorded.');
  };

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRuleModalOpen(false);
    setRuleName('');
    addNotification('success', 'Alert Rule Active', 'PagerDuty & Slack escalation routes active.');
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Incident Alert Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time threshold breaches, root cause analysis, affected services, and timelines.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setIsRuleModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Create Alert Rule
        </Button>
      </div>

      {/* SUMMARY STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xs text-slate-400 uppercase font-semibold">Active Triggered</span>
            <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono">
              {alerts.filter((a) => a.state === 'triggered').length}
            </div>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xs text-slate-400 uppercase font-semibold">Acknowledged</span>
            <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono">
              {alerts.filter((a) => a.state === 'acknowledged').length}
            </div>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xs text-slate-400 uppercase font-semibold">Resolved Today</span>
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">
              {alerts.filter((a) => a.state === 'resolved').length}
            </div>
          </div>
        </Card>
      </div>

      {/* MAIN ALERTS TABLE & DRAWER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`space-y-4 ${selectedAlertDrawer ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          {/* FILTER & SEARCH */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800">
            <div className="w-full md:w-80">
              <SearchInput
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search alerts by service or message..."
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                <Filter className="w-3.5 h-3.5" /> Severity:
              </div>
              {(['all', 'critical', 'warning', 'info'] as const).map((sev) => (
                <button
                  key={sev}
                  onClick={() => setSeverityFilter(sev)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                    severityFilter === sev
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          {/* TABLE */}
          <Card className="p-0 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Severity</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Triggered</TableHead>
                  <TableHead>State</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAlerts.map((alt) => (
                  <TableRow
                    key={alt.id}
                    onClick={() => setSelectedAlertDrawer(alt)}
                    className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    <TableCell>
                      <Badge
                        variant={
                          alt.severity === 'critical'
                            ? 'critical'
                            : alt.severity === 'warning'
                            ? 'warning'
                            : 'info'
                        }
                      >
                        {alt.severity}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold text-slate-900 dark:text-white">
                      {alt.serviceName}
                    </TableCell>
                    <TableCell className="max-w-md">
                      <span className="text-xs text-slate-700 dark:text-slate-300 line-clamp-1">{alt.message}</span>
                    </TableCell>
                    <TableCell className="text-xs font-mono text-slate-400">
                      {formatRelativeTime(alt.triggeredAt)}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-0.5 rounded text-3xs font-bold uppercase ${
                          alt.state === 'triggered'
                            ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                            : alt.state === 'acknowledged'
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {alt.state}
                      </span>
                    </TableCell>
                    <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        {alt.state === 'triggered' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleAcknowledge(alt.id)}
                            leftIcon={<UserCheck className="w-3 h-3" />}
                          >
                            Ack
                          </Button>
                        )}
                        {alt.state !== 'resolved' && (
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleResolve(alt.id)}
                            leftIcon={<CheckCircle2 className="w-3 h-3" />}
                          >
                            Resolve
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>

        {/* INCIDENT DETAIL DRAWER WITH TIMELINE & ROOT CAUSE */}
        {selectedAlertDrawer && (
          <Card className="p-6 space-y-5 h-fit border-l-4 border-l-brand-500">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-500" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Incident Details & Root Cause</h3>
              </div>
              <button
                onClick={() => setSelectedAlertDrawer(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-2xs text-slate-400 uppercase font-semibold">Service Affected</span>
                <div className="text-sm font-bold text-slate-900 dark:text-white">{selectedAlertDrawer.serviceName}</div>
              </div>

              <div>
                <span className="text-2xs text-slate-400 uppercase font-semibold">Message</span>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                  {selectedAlertDrawer.message}
                </p>
              </div>

              {/* Root Cause Analysis */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <span className="text-3xs uppercase tracking-wider font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                  <GitBranch className="w-3 h-3" /> Root Cause Hypothesis
                </span>
                <p className="text-2xs text-slate-600 dark:text-slate-300 leading-snug">
                  High queue pressure on SMTP relay workers. P95 latency spiked to 920ms during automated user notification dispatch.
                </p>
              </div>

              {/* Incident Timeline */}
              <div className="space-y-2 pt-1">
                <span className="text-3xs uppercase font-semibold text-slate-400">Incident Timeline</span>
                <div className="space-y-2 border-l-2 border-slate-200 dark:border-slate-800 pl-3 text-xs">
                  <div className="relative">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">Alert Triggered</span>
                    <div className="text-3xs text-slate-400 font-mono">{new Date(selectedAlertDrawer.triggeredAt).toLocaleTimeString()}</div>
                  </div>
                  {selectedAlertDrawer.acknowledgedAt && (
                    <div className="relative">
                      <span className="font-semibold text-amber-600">Acknowledged by On-Call</span>
                      <div className="text-3xs text-slate-400 font-mono">{new Date(selectedAlertDrawer.acknowledgedAt).toLocaleTimeString()}</div>
                    </div>
                  )}
                  {selectedAlertDrawer.resolvedAt && (
                    <div className="relative">
                      <span className="font-semibold text-emerald-600">Resolved & Mitigated</span>
                      <div className="text-3xs text-slate-400 font-mono">{new Date(selectedAlertDrawer.resolvedAt).toLocaleTimeString()}</div>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                {selectedAlertDrawer.state !== 'resolved' && (
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => handleResolve(selectedAlertDrawer.id)}
                    leftIcon={<CheckCircle2 className="w-4 h-4" />}
                  >
                    Resolve Incident
                  </Button>
                )}
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* CREATE ALERT RULE MODAL */}
      <Modal
        isOpen={isRuleModalOpen}
        onClose={() => setIsRuleModalOpen(false)}
        title="Create New Alerting Rule"
        description="Specify threshold triggers for PagerDuty and Slack escalation."
      >
        <form onSubmit={handleCreateRule} className="space-y-4">
          <Input
            label="Rule Name"
            placeholder="e.g. P95 Latency Exceeds 400ms"
            value={ruleName}
            onChange={(e) => setRuleName(e.target.value)}
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Metric</label>
              <select className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-dark-card text-slate-900 dark:text-slate-100 p-2 text-sm">
                <option value="latency">P95 Latency (ms)</option>
                <option value="error_rate">Error Rate (%)</option>
                <option value="uptime">Uptime (%)</option>
              </select>
            </div>
            <Input
              label="Threshold Value"
              type="number"
              value={ruleThreshold}
              onChange={(e) => setRuleThreshold(e.target.value)}
              required
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button variant="ghost" type="button" onClick={() => setIsRuleModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Activate Alert Rule
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
