import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Activity,
  Server,
  AlertTriangle,
  FileText,
  BarChart3,
  Users,
  Settings,
  BookOpen,
  DollarSign,
  Mail,
  ArrowRight,
} from 'lucide-react';

interface CommandItem {
  id: string;
  title: string;
  category: string;
  route: string;
  icon: React.ReactNode;
}

const COMMANDS: CommandItem[] = [
  { id: 'cmd-dash', title: 'Dashboard Overview', category: 'Navigation', route: '/dashboard', icon: <Activity className="w-4 h-4" /> },
  { id: 'cmd-srv', title: 'Monitored Services', category: 'Navigation', route: '/services', icon: <Server className="w-4 h-4" /> },
  { id: 'cmd-alt', title: 'System Alerts', category: 'Navigation', route: '/alerts', icon: <AlertTriangle className="w-4 h-4" /> },
  { id: 'cmd-log', title: 'Log Stream', category: 'Navigation', route: '/logs', icon: <FileText className="w-4 h-4" /> },
  { id: 'cmd-ana', title: 'Advanced Analytics', category: 'Navigation', route: '/analytics', icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'cmd-team', title: 'Team Members & RBAC', category: 'Settings', route: '/team', icon: <Users className="w-4 h-4" /> },
  { id: 'cmd-set', title: 'Workspace Settings & API Keys', category: 'Settings', route: '/settings', icon: <Settings className="w-4 h-4" /> },
  { id: 'cmd-prc', title: 'Subscription & Pricing Plans', category: 'Billing', route: '/pricing', icon: <DollarSign className="w-4 h-4" /> },
  { id: 'cmd-doc', title: 'Developer Documentation', category: 'Resources', route: '/docs', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'cmd-cnt', title: 'Contact Sales & Support', category: 'Resources', route: '/contact', icon: <Mail className="w-4 h-4" /> },
];

export const CommandPalette: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredCommands = COMMANDS.filter(
    (cmd) =>
      cmd.title.toLowerCase().includes(query.toLowerCase()) ||
      cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (route: string) => {
    navigate(route);
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="relative w-full max-w-xl rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 shadow-2xl z-10 overflow-hidden"
          >
            {/* Search Header */}
            <div className="flex items-center px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search route... (e.g. Services, Logs, API Keys)"
                className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs text-slate-400 bg-slate-100 dark:bg-slate-800 rounded font-mono">
                ESC
              </kbd>
            </div>

            {/* List */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filteredCommands.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matching commands found.
                </div>
              ) : (
                filteredCommands.map((cmd) => (
                  <button
                    key={cmd.id}
                    onClick={() => handleSelect(cmd.route)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-sm text-slate-700 dark:text-slate-200 hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-brand-950/50 dark:hover:text-brand-300 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="p-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:bg-brand-100 group-hover:text-brand-600 dark:group-hover:bg-brand-900 dark:group-hover:text-brand-400">
                        {cmd.icon}
                      </span>
                      <div>
                        <div className="font-medium">{cmd.title}</div>
                        <div className="text-xs text-slate-400">{cmd.category}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 text-brand-600 transition-opacity" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
