import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Bell,
  Menu,
  ChevronDown,
  User,
  Settings,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { ThemeToggle } from '../shared/ThemeToggle';
import { CommandPalette } from '../shared/CommandPalette';
import { useNotifications } from '../../contexts/NotificationContext';
import { MOCK_ALERTS } from '../../data/mockAlerts';

export const Navbar: React.FC<{ onToggleSidebar: () => void }> = ({ onToggleSidebar }) => {
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotifMenuOpen, setIsNotifMenuOpen] = useState(false);
  const { addNotification } = useNotifications();

  const activeAlerts = MOCK_ALERTS.filter((a) => a.state === 'triggered');

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-dark-card/80 backdrop-blur-md px-4 sm:px-6">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Quick Search Bar / Command Palette Trigger */}
          <button
            onClick={() => setIsCmdOpen(true)}
            className="hidden sm:flex items-center gap-3 w-64 md:w-80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 transition-colors text-xs"
          >
            <Search className="w-4 h-4 text-slate-400" />
            <span className="flex-1 text-left">Search console or jump...</span>
            <kbd className="px-1.5 py-0.5 text-2xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded font-mono text-slate-500 dark:text-slate-400">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile search button */}
          <button
            onClick={() => setIsCmdOpen(true)}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 sm:hidden"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Global Theme Toggle */}
          <ThemeToggle />

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsNotifMenuOpen(!isNotifMenuOpen)}
              className="relative p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {activeAlerts.length > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                </span>
              )}
            </button>

            {isNotifMenuOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 shadow-xl z-50 p-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-white">Active Alerts</h4>
                  <span className="text-2xs bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 px-2 py-0.5 rounded-full font-medium">
                    {activeAlerts.length} Active
                  </span>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800/50 max-h-64 overflow-y-auto my-2">
                  {activeAlerts.map((alert) => (
                    <div key={alert.id} className="py-2.5 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                          {alert.serviceName}
                        </span>
                        <span className="text-2xs text-slate-400">14m ago</span>
                      </div>
                      <p className="text-2xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                        {alert.message}
                      </p>
                    </div>
                  ))}
                </div>
                <Link
                  to="/alerts"
                  onClick={() => setIsNotifMenuOpen(false)}
                  className="block text-center text-xs font-medium text-brand-600 dark:text-brand-400 hover:underline pt-2 border-t border-slate-100 dark:border-slate-800"
                >
                  View all alerts & rules →
                </Link>
              </div>
            )}
          </div>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-1" />

          {/* User Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                alt="Elena Rostova"
                className="w-7 h-7 rounded-full object-cover ring-2 ring-brand-500/30"
              />
              <span className="hidden md:inline-block text-xs font-medium text-slate-700 dark:text-slate-200">
                Elena R.
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 shadow-xl z-50 p-2">
                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">Elena Rostova</p>
                  <p className="text-2xs text-slate-400">elena@apexpulse.io</p>
                  <div className="mt-1.5 inline-flex items-center gap-1 text-2xs text-emerald-600 dark:text-emerald-400 font-medium">
                    <ShieldCheck className="w-3 h-3" /> Pro Workspace Owner
                  </div>
                </div>

                <div className="py-1">
                  <Link
                    to="/settings"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <User className="w-4 h-4 text-slate-400" />
                    <span>Profile Settings</span>
                  </Link>
                  <Link
                    to="/team"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <Settings className="w-4 h-4 text-slate-400" />
                    <span>Team & RBAC</span>
                  </Link>
                </div>

                <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      addNotification('info', 'Logged Out', 'You have been signed out of Apex Pulse console demo.');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Command Palette Modal */}
      <CommandPalette isOpen={isCmdOpen} onClose={() => setIsCmdOpen(false)} />
    </>
  );
};
