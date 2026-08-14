import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, ShieldCheck, Activity } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-dark-bg border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <img src="/logo.svg" alt="Apex Pulse" className="w-8 h-8" />
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                APEX<span className="text-brand-600 dark:text-brand-400">PULSE</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              Modern API monitoring, observability, uptime tracking, and service health analytics platform for modern engineering teams.
            </p>
            <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>All Systems Operational (99.99% Global Uptime)</span>
            </div>
          </div>

          {/* Product */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Product
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/dashboard" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Console Overview
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Monitored Services
                </Link>
              </li>
              <li>
                <Link to="/alerts" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Alert Management
                </Link>
              </li>
              <li>
                <Link to="/logs" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Live Log Stream
                </Link>
              </li>
              <li>
                <Link to="/analytics" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Advanced Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Resources
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/docs" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Documentation Hub
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Contact Sales & Support
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  FAQ & Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Security & Compliance */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Security & Trust
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-500" /> SOC2 Type II Certified
              </li>
              <li className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <Activity className="w-3.5 h-3.5 text-emerald-500" /> ISO 27001 Compliant
              </li>
              <li className="text-slate-400">GDPR & CCPA Enforced</li>
            </ul>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Apex Pulse Inc. All rights reserved. Monitor. Analyze. Optimize.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Security Whitepaper</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
