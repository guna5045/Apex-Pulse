import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Footer } from '../components/navigation/Footer';
import { ThemeToggle } from '../components/shared/ThemeToggle';
import { Button } from '../components/ui/Button';
import { ToastContainer } from '../components/ui/Toast';
import { ArrowRight, Menu, X } from 'lucide-react';

export const LandingLayout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-light-bg dark:bg-dark-bg text-slate-900 dark:text-slate-100 selection:bg-brand-500 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/logo.svg" alt="Apex Pulse" className="w-8 h-8" />
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              APEX<span className="text-brand-600 dark:text-brand-400">PULSE</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link to="/services" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Services
            </Link>
            <Link to="/pricing" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Pricing
            </Link>
            <Link to="/docs" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Docs
            </Link>
            <Link to="/contact" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Contact
            </Link>
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Launch Console
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 dark:text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-dark-card p-4 space-y-3">
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium py-1"
            >
              Services
            </Link>
            <Link
              to="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium py-1"
            >
              Pricing
            </Link>
            <Link
              to="/docs"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium py-1"
            >
              Docs
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium py-1"
            >
              Contact
            </Link>
            <div className="pt-2 flex flex-col gap-2">
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" className="w-full">
                  Launch Console
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Landing Footer */}
      <Footer />
      <ToastContainer />
    </div>
  );
};
