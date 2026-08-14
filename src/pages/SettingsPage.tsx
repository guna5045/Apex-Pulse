import React, { useState } from 'react';
import {
  User,
  Bell,
  Key,
  CreditCard,
  Shield,
  Palette,
  Check,
  Copy,
  Plus,
  Trash2,
  Lock,
  RefreshCw,
  Laptop,
  Smartphone,
  Globe,
  Upload,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Tabs } from '../components/ui/Tabs';
import { Badge } from '../components/ui/Badge';
import { useNotifications } from '../contexts/NotificationContext';
import { useTheme } from '../contexts/ThemeContext';
import { CodeSnippet } from '../components/shared/CodeSnippet';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/Table';

export const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const { theme, setTheme } = useTheme();
  const { addNotification } = useNotifications();

  // Profile Form state
  const [name, setName] = useState('Elena Rostova');
  const [company, setCompany] = useState('Apex Pulse Inc.');
  const [timezone, setTimezone] = useState('UTC-5 (Eastern Time)');

  // API Keys state
  const [apiKeys, setApiKeys] = useState([
    { id: 'key-1', name: 'Production Collector Key', key: 'pk_live_apex_89327192', created: '2026-06-12' },
    { id: 'key-2', name: 'Staging Integration Key', key: 'pk_test_apex_11204891', created: '2026-07-28' },
  ]);

  const activeSessions = [
    { id: 'ses-1', device: 'Chrome on macOS (Current)', ip: '198.51.100.14', location: 'San Francisco, US', active: 'Just now' },
    { id: 'ses-2', device: 'Apex Pulse Mobile (iOS)', ip: '172.56.21.90', location: 'New York, US', active: '2h ago' },
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification('success', 'Settings Saved', 'Profile settings successfully updated.');
  };

  const handleGenerateApiKey = () => {
    const newKey = {
      id: `key-${Date.now()}`,
      name: `Generated Key ${apiKeys.length + 1}`,
      key: `pk_live_apex_${Math.random().toString(36).substr(2, 10)}`,
      created: new Date().toISOString().split('T')[0],
    };
    setApiKeys([...apiKeys, newKey]);
    addNotification('success', 'API Key Generated', 'Store your new bearer key securely.');
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Workspace Settings & Configuration
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage workspace profile, API credentials, notification webhooks, and security sessions.
        </p>
      </div>

      {/* TABS */}
      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'profile', label: 'Profile & Avatar', icon: <User className="w-4 h-4" /> },
          { id: 'theme', label: 'Appearance & Theme', icon: <Palette className="w-4 h-4" /> },
          { id: 'apikeys', label: 'API Keys & Tokens', icon: <Key className="w-4 h-4" /> },
          { id: 'notifications', label: 'Notification Channels', icon: <Bell className="w-4 h-4" /> },
          { id: 'billing', label: 'Billing & Usage Meters', icon: <CreditCard className="w-4 h-4" /> },
          { id: 'security', label: 'Security & Active Sessions', icon: <Shield className="w-4 h-4" /> },
        ]}
      />

      {/* PROFILE TAB */}
      {activeTab === 'profile' && (
        <Card className="p-6 max-w-2xl space-y-6">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">User Profile & Workspace</h3>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                alt="Profile"
                className="w-14 h-14 rounded-full object-cover ring-4 ring-brand-500/20"
              />
              <div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  leftIcon={<Upload className="w-3.5 h-3.5" />}
                  onClick={() => addNotification('info', 'Avatar Upload', 'Avatar image picker triggered.')}
                >
                  Upload New Photo
                </Button>
                <p className="text-2xs text-slate-400 mt-1">PNG, JPG, or SVG. Max size 2MB.</p>
              </div>
            </div>

            <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input label="Workspace Name" value={company} onChange={(e) => setCompany(e.target.value)} required />

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Default Timezone</label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-dark-card text-slate-900 dark:text-slate-100 p-2 text-sm"
              >
                <option value="UTC-5 (Eastern Time)">UTC-5 (Eastern Time)</option>
                <option value="UTC+0 (London)">UTC+0 (London)</option>
                <option value="UTC+1 (Frankfurt)">UTC+1 (Frankfurt)</option>
                <option value="UTC+5:30 (India Standard Time)">UTC+5:30 (India Standard Time)</option>
              </select>
            </div>

            <div className="pt-2">
              <Button type="submit" variant="primary">
                Save Profile Changes
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* THEME TAB */}
      {activeTab === 'theme' && (
        <Card className="p-6 max-w-2xl space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">Theme & Appearance</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Choose your interface theme preference.</p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <button
              onClick={() => {
                setTheme('light');
                addNotification('info', 'Theme Switched', 'Interface set to Light Mode.');
              }}
              className={`p-4 rounded-xl border text-left space-y-2 transition-all ${
                theme === 'light'
                  ? 'border-brand-500 ring-2 ring-brand-500/20 bg-brand-50/50 dark:bg-brand-950/20'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="font-bold text-sm text-slate-900 dark:text-white">Light Mode (Default)</div>
              <p className="text-2xs text-slate-500">Clean white backgrounds and soft gray borders.</p>
            </button>

            <button
              onClick={() => {
                setTheme('dark');
                addNotification('info', 'Theme Switched', 'Interface set to Dark Mode.');
              }}
              className={`p-4 rounded-xl border text-left space-y-2 transition-all ${
                theme === 'dark'
                  ? 'border-brand-500 ring-2 ring-brand-500/20 bg-brand-50/50 dark:bg-brand-950/20'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="font-bold text-sm text-slate-900 dark:text-white">Dark Mode</div>
              <p className="text-2xs text-slate-500">Deep slate backgrounds with high contrast text.</p>
            </button>
          </div>
        </Card>
      )}

      {/* API KEYS TAB */}
      {activeTab === 'apikeys' && (
        <div className="space-y-6 max-w-3xl">
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Workspace Ingestion Keys</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Use bearer keys to authenticate telemetry payloads from SDKs and agents.
                </p>
              </div>
              <Button variant="primary" size="sm" onClick={handleGenerateApiKey} leftIcon={<Plus className="w-4 h-4" />}>
                Generate New Key
              </Button>
            </div>

            <div className="space-y-3">
              {apiKeys.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="font-semibold text-xs text-slate-900 dark:text-white">{item.name}</div>
                    <div className="font-mono text-xs text-brand-600 dark:text-brand-400">{item.key}</div>
                    <div className="text-3xs text-slate-400">Created: {item.created}</div>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setApiKeys(apiKeys.filter((k) => k.id !== item.id));
                      addNotification('info', 'Key Revoked', `API Key ${item.name} revoked.`);
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* NOTIFICATIONS TAB */}
      {activeTab === 'notifications' && (
        <Card className="p-6 space-y-6 max-w-2xl">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">Notification Escalation Webhooks</h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white">Slack #alerts-critical</div>
                <div className="text-2xs text-slate-400">Webhook URL: https://hooks.slack.com/services/T00/B00/X00</div>
              </div>
              <Badge variant="operational">Connected</Badge>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white">PagerDuty On-Call Service</div>
                <div className="text-2xs text-slate-400">Integration Key: pd_live_9981273912</div>
              </div>
              <Badge variant="operational">Connected</Badge>
            </div>
          </div>
        </Card>
      )}

      {/* BILLING TAB */}
      {activeTab === 'billing' && (
        <Card className="p-6 space-y-6 max-w-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Current Plan</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Professional Plan — ₹2,399 / month (Billed Annually)</p>
            </div>
            <Badge variant="brand">Active Plan</Badge>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Monitored Service Endpoints</span>
                <span>6 of 50 Used</span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-brand-500 w-[12%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Monthly Ingestion Throughput</span>
                <span>4.8M of 50M Telemetry Events</span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-accent-500 w-[10%]" />
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* SECURITY & SESSION HISTORY TAB */}
      {activeTab === 'security' && (
        <div className="space-y-6 max-w-3xl">
          <Card className="p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Active Sessions & Security</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Device</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Last Active</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activeSessions.map((ses) => (
                  <TableRow key={ses.id}>
                    <TableCell className="font-medium text-slate-900 dark:text-white">{ses.device}</TableCell>
                    <TableCell className="text-xs font-mono text-slate-400">{ses.ip}</TableCell>
                    <TableCell className="text-xs text-slate-400">{ses.active}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      )}
    </div>
  );
};
