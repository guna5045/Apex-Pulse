import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Activity,
  Server,
  AlertTriangle,
  FileText,
  BarChart3,
  Users,
  Settings,
  BookOpen,
  DollarSign,
  HelpCircle,
  ExternalLink,
  ChevronLeft,
} from 'lucide-react';
import { cn } from '../../utils/cn';

interface SidebarProps {
  isOpen: boolean;
  onCloseMobile: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onCloseMobile,
  isCollapsed,
  onToggleCollapse,
}) => {
  const navItems = [
    { label: 'Overview', path: '/dashboard', icon: <Activity className="w-4 h-4" /> },
    { label: 'Monitored Services', path: '/services', icon: <Server className="w-4 h-4" />, badge: '6' },
    { label: 'Alerts & Incidents', path: '/alerts', icon: <AlertTriangle className="w-4 h-4" />, badge: '1 Critical', badgeVariant: 'critical' },
    { label: 'Live Logs', path: '/logs', icon: <FileText className="w-4 h-4" /> },
    { label: 'Analytics', path: '/analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { label: 'Team & Access', path: '/team', icon: <Users className="w-4 h-4" /> },
    { label: 'Settings', path: '/settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const secondaryNav = [
    { label: 'Pricing & Plans', path: '/pricing', icon: <DollarSign className="w-4 h-4" /> },
    { label: 'Documentation', path: '/docs', icon: <BookOpen className="w-4 h-4" /> },
    { label: 'Contact Support', path: '/contact', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={cn(
          'fixed top-0 bottom-0 left-0 z-40 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-dark-card transition-all duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          isCollapsed ? 'w-20' : 'w-64'
        )}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800">
          <Link to="/" className="flex items-center gap-3 overflow-hidden">
            <img src="/logo.svg" alt="Apex Pulse" className="w-8 h-8 shrink-0" />
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                  APEX<span className="text-brand-600 dark:text-brand-400">PULSE</span>
                </span>
                <span className="text-3xs font-medium text-slate-400 uppercase tracking-widest mt-0.5">
                  Observability
                </span>
              </div>
            )}
          </Link>

          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex items-center justify-center p-1.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            <ChevronLeft className={cn('w-4 h-4 transition-transform', isCollapsed && 'rotate-180')} />
          </button>
        </div>

        {/* Navigation Section */}
        <div className="flex-1 overflow-y-auto p-3 space-y-6">
          <div>
            {!isCollapsed && (
              <p className="px-3 text-3xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                CORE MONITORING
              </p>
            )}
            <nav className="space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all group relative',
                      isActive
                        ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                    )
                  }
                >
                  <span className="shrink-0">{item.icon}</span>
                  {!isCollapsed && <span className="flex-1 truncate">{item.label}</span>}
                  {!isCollapsed && item.badge && (
                    <span
                      className={cn(
                        'px-2 py-0.5 text-3xs font-semibold rounded-full',
                        item.badgeVariant === 'critical'
                          ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          <div>
            {!isCollapsed && (
              <p className="px-3 text-3xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                RESOURCE & BILLING
              </p>
            )}
            <nav className="space-y-1">
              {secondaryNav.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all group',
                      isActive
                        ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                    )
                  }
                >
                  <span className="shrink-0">{item.icon}</span>
                  {!isCollapsed && <span className="flex-1 truncate">{item.label}</span>}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        {/* Footer Status Widget */}
        {!isCollapsed && (
          <div className="p-3 m-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-2xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Apex Pulse Systems
              </span>
              <span className="text-3xs text-emerald-600 dark:text-emerald-400 font-bold">99.99%</span>
            </div>
            <p className="text-3xs text-slate-400 mt-1">All Global Ingestion Nodes Operational</p>
            <Link
              to="/contact"
              className="mt-2 flex items-center justify-between text-3xs font-medium text-brand-600 dark:text-brand-400 hover:underline"
            >
              <span>Public Status Page</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        )}
      </aside>
    </>
  );
};
