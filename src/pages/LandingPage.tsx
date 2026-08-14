import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  Zap,
  ShieldCheck,
  BarChart3,
  Server,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Play,
  Globe,
  Clock,
  Code2,
  Sparkles,
  ChevronDown,
  Layers,
  Users,
  Cpu,
  Radio,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { MOCK_SERVICES } from '../data/mockServices';
import { MOCK_PRICING_TIERS } from '../data/mockPricing';
import { LatencyChart } from '../components/charts/LatencyChart';
import { RequestVolumeChart } from '../components/charts/RequestVolumeChart';
import { MOCK_TIMESERIES } from '../data/mockMetrics';

export const LandingPage: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const stats = [
    { label: 'Global Uptime SLA', value: '99.99%' },
    { label: 'Average Latency', value: '28ms' },
    { label: 'Daily Probes', value: '1.4B+' },
    { label: 'Sub-Second Alerts', value: '<500ms' },
  ];

  const features = [
    {
      icon: <Radio className="w-6 h-6 text-brand-500" />,
      title: 'Real-Time Monitoring',
      description: 'Continuous synthetic heartbeats run every 5 seconds across 18 global edge points to detect micro-outages instantly.',
    },
    {
      icon: <Server className="w-6 h-6 text-emerald-500" />,
      title: 'Service Health Tracking',
      description: 'Live 90-day SLA status bars, error percentages, and latency metrics for Authentication, Payments, and Databases.',
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-amber-500" />,
      title: 'Alert Management',
      description: 'Trigger PagerDuty, Slack webhooks, SMS, or automated cloud recovery scripts before customers experience downtime.',
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-accent-500" />,
      title: 'Observability Analytics',
      description: 'Deep P50, P95, and P99 latency percentiles, error rate trends, and edge traffic distribution by datacenter.',
    },
    {
      icon: <Zap className="w-6 h-6 text-indigo-500" />,
      title: 'Performance Insights',
      description: 'Identify slow database queries, SMTP queue backlogs, and payload anomalies with microsecond resolution.',
    },
    {
      icon: <Users className="w-6 h-6 text-cyan-500" />,
      title: 'Team Collaboration',
      description: 'Role-based access control (RBAC), security audit logs, shared dashboards, and 2FA authentication.',
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Connect Services',
      description: 'Add API endpoint URLs or deploy our 1-line OpenTelemetry middleware for Node, Python, Go, or cURL.',
      icon: <Code2 className="w-6 h-6 text-brand-500" />,
    },
    {
      step: '02',
      title: 'Monitor Metrics',
      description: 'Global probes evaluate status codes, payload hashes, and SSL expiration on continuous heartbeats.',
      icon: <Activity className="w-6 h-6 text-accent-500" />,
    },
    {
      step: '03',
      title: 'Receive Alerts',
      description: 'Sub-second threshold alerts escalate to PagerDuty, Slack channels, or automated webhooks.',
      icon: <AlertTriangle className="w-6 h-6 text-amber-500" />,
    },
    {
      step: '04',
      title: 'Optimize Performance',
      description: 'Analyze response time heatmaps and P99 latency trends to maintain 99.99% service availability.',
      icon: <Zap className="w-6 h-6 text-emerald-500" />,
    },
  ];

  const faqs = [
    {
      question: 'How does Apex Pulse monitor API health?',
      answer: 'Apex Pulse dispatches synthetic HTTP/HTTPS, GraphQL, and gRPC health checks every 5 to 60 seconds from 18 global edge locations. We check status codes, payload response hashes, latency, and SSL certificates.',
    },
    {
      question: 'Can I ingest passive telemetry logs from microservices?',
      answer: 'Yes! Apex Pulse supports standard OpenTelemetry exporters, cURL, Node.js, Python, Go, and Vector forwarders. Integration takes under 3 minutes.',
    },
    {
      question: 'Is there a free trial for teams?',
      answer: 'We offer a 14-day free trial on our Professional tier with full feature access and zero credit card requirements.',
    },
    {
      question: 'What alerting channels are supported?',
      answer: 'Native integrations include PagerDuty, Opsgenie, Slack webhooks, Discord, SMS, Email, and custom HTTP webhooks.',
    },
  ];

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative pt-12 md:pt-20 lg:pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Background Glow Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-brand-500/20 via-accent-500/10 to-secondary-500/20 blur-3xl pointer-events-none rounded-full" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Column Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-200 dark:border-brand-900 bg-brand-50/80 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-brand-500" />
              <span>Apex Pulse 2.0 Observability Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Monitor. Analyze. Optimize.{' '}
              <span className="block bg-gradient-to-r from-brand-600 via-secondary-600 to-accent-500 bg-clip-text text-transparent mt-1">
                Modern API Observability.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Modern observability and monitoring platform for APIs, services, and infrastructure. Real-time latency percentiles, uptime tracking, and sub-second alerting engineered for modern SaaS teams.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link to="/dashboard" className="w-full sm:w-auto">
                <Button size="lg" variant="primary" className="w-full" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Start Monitoring
                </Button>
              </Link>
              <Link to="/dashboard" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full" leftIcon={<Play className="w-4 h-4 fill-current" />}>
                  View Live Demo
                </Button>
              </Link>
            </div>

            <div className="pt-4 flex items-center gap-6 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> No credit card required</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> 5-minute setup</span>
            </div>
          </motion.div>

          {/* Right Column Interactive SaaS Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-dark-card/90 backdrop-blur-md shadow-2xl p-4 sm:p-6 space-y-4 text-left">
              {/* Glass Top Controls */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="ml-2 font-mono text-xs text-slate-400">apex-telemetry-cluster-01</span>
                </div>
                <Badge variant="operational" pulse>PROBE ACTIVE</Badge>
              </div>

              {/* Metric Cards Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                  <span className="text-3xs text-slate-400 uppercase font-semibold">P95 Latency</span>
                  <div className="text-xl font-bold text-slate-900 dark:text-white font-mono mt-0.5">34.2 ms</div>
                  <span className="text-3xs text-emerald-600 font-semibold">Optimal</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                  <span className="text-3xs text-slate-400 uppercase font-semibold">Global Uptime</span>
                  <div className="text-xl font-bold text-emerald-600 font-mono mt-0.5">99.98%</div>
                  <span className="text-3xs text-slate-400">Zero downtime</span>
                </div>
              </div>

              {/* Latency Percentile Graph */}
              <div className="pt-2">
                <div className="flex items-center justify-between text-xs mb-2 font-semibold text-slate-700 dark:text-slate-300">
                  <span>P50 / P95 / P99 Response Curves</span>
                  <span className="text-2xs font-mono text-brand-600">148.2k req/m</span>
                </div>
                <LatencyChart data={MOCK_TIMESERIES} height={190} />
              </div>

              {/* Service Health Indicators */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                {MOCK_SERVICES.slice(0, 2).map((srv) => (
                  <div key={srv.id} className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-900/50">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{srv.name}</span>
                    </div>
                    <span className="font-mono text-2xs text-slate-400">{srv.currentLatencyMs}ms</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* STATISTICS STRIP */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center border-y border-slate-200 dark:border-slate-800 py-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-3xl font-extrabold text-brand-600 dark:text-brand-400 font-mono">
                {stat.value}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 6 PREMIUM FEATURES SECTION */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <Badge variant="brand">Platform Capabilities</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Built for Funded SaaS Engineering Teams
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Complete high-throughput telemetry, uptime management, and root-cause observability in one unified platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <Card key={idx} hoverable className="p-6 space-y-4 relative overflow-hidden group">
              <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 inline-block group-hover:scale-110 transition-transform">
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{feat.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {feat.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* 4-STEP VISUAL WORKFLOW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12 bg-slate-50 dark:bg-slate-900/40 rounded-3xl p-8 sm:p-14 border border-slate-200 dark:border-slate-800">
        <div className="space-y-3 max-w-2xl mx-auto">
          <Badge variant="brand">Simple Setup</Badge>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">How Apex Pulse Works</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Four simple steps to total microservice health visibility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {workflowSteps.map((ws, i) => (
            <Card key={i} className="p-6 space-y-4 relative flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800">{ws.icon}</div>
                  <span className="text-2xl font-extrabold font-mono text-slate-300 dark:text-slate-700">
                    {ws.step}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{ws.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {ws.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* PRICING SECTION PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Transparent SaaS Pricing
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Predictable plans with zero surprise ingest fees.
          </p>

          <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-white dark:bg-dark-card text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                billingCycle === 'annual'
                  ? 'bg-white dark:bg-dark-card text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500'
              }`}
            >
              <span>Annual Billing</span>
              <span className="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 text-3xs px-2 py-0.5 rounded-full font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_PRICING_TIERS.map((tier) => (
            <Card
              key={tier.id}
              className={`p-8 space-y-6 relative flex flex-col justify-between ${
                tier.popular
                  ? 'border-2 border-brand-500 shadow-xl dark:border-brand-500'
                  : ''
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-600 text-white text-3xs font-bold uppercase tracking-wider">
                  {tier.badge}
                </div>
              )}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{tier.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{tier.tagline}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-900 dark:text-white font-mono">
                    ${billingCycle === 'annual' ? tier.priceAnnual : tier.priceMonthly}
                  </span>
                  <span className="text-xs text-slate-400">/ month</span>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {tier.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link to="/dashboard" className="pt-4">
                <Button variant={tier.ctaVariant} className="w-full">
                  {tier.ctaText}
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Answers to common monitoring questions.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <Card key={idx} className="overflow-hidden">
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between font-semibold text-slate-900 dark:text-white text-sm"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    openFaqIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === idx && (
                <div className="px-5 pb-5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                  {faq.answer}
                </div>
              )}
            </Card>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-brand-600 via-secondary-600 to-accent-600 p-8 sm:p-14 text-center text-white space-y-6 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold">Ready for Zero-Downtime APIs?</h2>
            <p className="text-brand-100 text-sm sm:text-base">
              Start monitoring your APIs with Apex Pulse in under 5 minutes.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/dashboard" className="w-full sm:w-auto">
                <Button size="lg" className="w-full bg-white text-slate-900 hover:bg-slate-100 border-none font-bold">
                  Start Monitoring Free
                </Button>
              </Link>
              <Link to="/contact" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full text-white border-white/40 hover:bg-white/10">
                  Talk to Observability Team
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
