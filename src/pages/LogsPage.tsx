import React, { useState } from 'react';
import {
  FileText,
  Search,
  Filter,
  RefreshCw,
  Terminal,
  Download,
  Copy,
  ChevronRight,
  X,
  Code2,
  Play,
  Pause,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, SearchInput } from '../components/ui/Input';
import { MOCK_LOGS } from '../data/mockLogs';
import { LogEntry, LogLevel } from '../types/log';
import { CodeSnippet } from '../components/shared/CodeSnippet';
import { useNotifications } from '../contexts/NotificationContext';

export const LogsPage: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>(MOCK_LOGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [isStreaming, setIsStreaming] = useState(true);
  const { addNotification } = useNotifications();

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.traceId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = selectedLevel === 'ALL' || log.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  const toggleStreaming = () => {
    setIsStreaming(!isStreaming);
    addNotification(
      'info',
      isStreaming ? 'Stream Paused' : 'Stream Resumed',
      isStreaming ? 'Live log ingestion tail paused.' : 'Tailing real-time HTTP trace logs.'
    );
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Developer Live Log Stream
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time monospaced HTTP access logs and OpenTelemetry trace spans.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant={isStreaming ? 'primary' : 'outline'}
            size="sm"
            onClick={toggleStreaming}
            leftIcon={isStreaming ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          >
            {isStreaming ? 'Pause Tail' : 'Resume Tail'}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => addNotification('success', 'Export Completed', 'Exported log stream to apex-pulse-logs.jsonl.')}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Export JSON
          </Button>
        </div>
      </div>

      {/* FILTER STRIP */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800">
        <div className="w-full md:w-96">
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by path, traceId, message, or IP address..."
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          <span className="text-xs font-semibold text-slate-400 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Level:
          </span>
          {(['ALL', 'ERROR', 'WARN', 'INFO', 'DEBUG'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                selectedLevel === lvl
                  ? lvl === 'ERROR'
                    ? 'bg-red-600 text-white'
                    : lvl === 'WARN'
                    ? 'bg-amber-500 text-white'
                    : 'bg-brand-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN TERMINAL LAYOUT & JSON DRAWER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LOG LIST TERMINAL */}
        <div className={`space-y-2 ${selectedLog ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          <Card className="p-0 overflow-hidden bg-slate-950 border-slate-800 text-slate-200 font-mono text-xs shadow-2xl">
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-slate-400">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-brand-400" />
                <span className="font-semibold text-xs text-slate-200">apex-telemetry-tail.log</span>
                {isStreaming && (
                  <span className="flex h-2 w-2 relative ml-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                )}
              </div>
              <span className="text-3xs text-slate-500">{filteredLogs.length} Entries Filtered</span>
            </div>

            {/* Terminal Entries Body */}
            <div className="divide-y divide-slate-900 max-h-[600px] overflow-y-auto">
              {filteredLogs.length === 0 ? (
                <div className="p-12 text-center text-slate-500">No matching log entries found.</div>
              ) : (
                filteredLogs.map((log) => (
                  <div
                    key={log.id}
                    onClick={() => setSelectedLog(log)}
                    className={`p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-900 cursor-pointer transition-colors ${
                      selectedLog?.id === log.id ? 'bg-slate-900 ring-1 ring-brand-500/50' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`px-1.5 py-0.5 rounded text-3xs font-bold shrink-0 ${
                          log.level === 'ERROR'
                            ? 'bg-red-950 text-red-400 border border-red-800'
                            : log.level === 'WARN'
                            ? 'bg-amber-950 text-amber-400 border border-amber-800'
                            : 'bg-slate-800 text-cyan-400'
                        }`}
                      >
                        {log.level}
                      </span>
                      <span className="text-slate-400 text-3xs shrink-0">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                      <span className="text-slate-300 font-semibold shrink-0">{log.serviceName}</span>
                      <span className="text-slate-400 truncate">{log.message}</span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 text-3xs">
                      <span className="px-1.5 py-0.5 bg-slate-900 rounded border border-slate-800 text-slate-300">
                        {log.method} {log.path}
                      </span>
                      <span
                        className={`font-bold ${
                          log.statusCode >= 500
                            ? 'text-red-400'
                            : log.statusCode >= 400
                            ? 'text-amber-400'
                            : 'text-emerald-400'
                        }`}
                      >
                        {log.statusCode}
                      </span>
                      <span className="text-slate-400">{log.durationMs}ms</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>

        {/* LOG DETAIL JSON DRAWER */}
        {selectedLog && (
          <Card className="p-5 space-y-4 h-fit">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-brand-500" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Log Payload Inspector</h3>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800/60">
                <span className="text-slate-400">Trace ID:</span>
                <span className="font-mono font-bold text-brand-600 dark:text-brand-400">{selectedLog.traceId}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800/60">
                <span className="text-slate-400">Timestamp:</span>
                <span className="font-mono">{new Date(selectedLog.timestamp).toISOString()}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800/60">
                <span className="text-slate-400">Client IP:</span>
                <span className="font-mono">{selectedLog.ipAddress}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800/60">
                <span className="text-slate-400">Duration:</span>
                <span className="font-mono font-bold text-emerald-600">{selectedLog.durationMs}ms</span>
              </div>
            </div>

            {selectedLog.payload && (
              <div className="space-y-1.5 pt-2">
                <span className="text-2xs uppercase tracking-wider font-semibold text-slate-400">JSON Payload</span>
                <CodeSnippet code={JSON.stringify(selectedLog.payload, null, 2)} language="json" />
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  );
};
