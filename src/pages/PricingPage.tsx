import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { MOCK_PRICING_TIERS, PricingTier } from '../data/mockPricing';
import { useNotifications } from '../contexts/NotificationContext';

export const PricingPage: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [selectedPlanModal, setSelectedPlanModal] = useState<PricingTier | null>(null);
  const { addNotification } = useNotifications();

  const handleSimulateCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const planName = selectedPlanModal?.name;
    setSelectedPlanModal(null);
    addNotification('success', 'Plan Activated!', `Simulated checkout completed for ${planName} Plan.`);
  };

  return (
    <div className="space-y-16 pb-16">
      {/* PAGE HEADER */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-6">
        <Badge variant="brand">Flexible SaaS Plans</Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Simple, Predictable Pricing in INR (₹)
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400">
          Start monitoring in under 5 minutes. Upgrade or downgrade anytime with zero lock-in.
        </p>

        {/* BILLING TOGGLE */}
        <div className="pt-4 inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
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

      {/* PRICING CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
        {MOCK_PRICING_TIERS.map((tier) => (
          <Card
            key={tier.id}
            hoverable
            className={`p-8 space-y-6 relative flex flex-col justify-between ${
              tier.popular
                ? 'border-2 border-brand-500 shadow-2xl dark:border-brand-500'
                : ''
            }`}
          >
            {tier.badge && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-brand-600 text-white text-3xs font-bold uppercase tracking-wider shadow-md">
                {tier.badge}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{tier.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{tier.tagline}</p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white font-mono">
                  {billingCycle === 'annual' ? tier.priceAnnual : tier.priceMonthly}
                </span>
                {tier.priceMonthly !== 'Custom' && <span className="text-xs text-slate-400 font-medium">/ month</span>}
              </div>

              <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-300 pt-4 border-t border-slate-100 dark:border-slate-800">
                {tier.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              variant={tier.ctaVariant}
              onClick={() => setSelectedPlanModal(tier)}
              className="w-full mt-6"
            >
              {tier.ctaText}
            </Button>
          </Card>
        ))}
      </div>

      {/* FEATURE COMPARISON MATRIX */}
      <div className="max-w-5xl mx-auto px-4 space-y-6 pt-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center">
          Compare Plan Features
        </h2>

        <Card className="p-6">
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            <div className="grid grid-cols-4 font-bold py-3 text-slate-900 dark:text-white">
              <div>Capability</div>
              <div>Starter</div>
              <div>Professional</div>
              <div>Enterprise</div>
            </div>

            <div className="grid grid-cols-4 py-3 text-slate-600 dark:text-slate-300">
              <div>Monitored Services</div>
              <div>10 Endpoints</div>
              <div>50 Endpoints</div>
              <div>Unlimited</div>
            </div>

            <div className="grid grid-cols-4 py-3 text-slate-600 dark:text-slate-300">
              <div>Heartbeat Frequency</div>
              <div>60 Seconds</div>
              <div>10 Seconds</div>
              <div>1 Second</div>
            </div>

            <div className="grid grid-cols-4 py-3 text-slate-600 dark:text-slate-300">
              <div>Telemetry Retention</div>
              <div>30 Days</div>
              <div>90 Days</div>
              <div>365 Days</div>
            </div>

            <div className="grid grid-cols-4 py-3 text-slate-600 dark:text-slate-300">
              <div>Support SLA</div>
              <div>Community</div>
              <div>24/7 Priority</div>
              <div>Dedicated CSM</div>
            </div>
          </div>
        </Card>
      </div>

      {/* SIMULATED CHECKOUT MODAL */}
      <Modal
        isOpen={!!selectedPlanModal}
        onClose={() => setSelectedPlanModal(null)}
        title={`Activate ${selectedPlanModal?.name} Plan`}
        description="Simulated SaaS Checkout process."
      >
        <form onSubmit={handleSimulateCheckout} className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <div>
              <div className="font-bold text-sm text-slate-900 dark:text-white">{selectedPlanModal?.name} Plan</div>
              <div className="text-2xs text-slate-400">{billingCycle === 'annual' ? 'Billed Annually (20% Off)' : 'Billed Monthly'}</div>
            </div>
            <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">
              {billingCycle === 'annual' ? selectedPlanModal?.priceAnnual : selectedPlanModal?.priceMonthly}/mo
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button variant="ghost" type="button" onClick={() => setSelectedPlanModal(null)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Complete Simulated Purchase
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
