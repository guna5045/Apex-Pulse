import React, { useState } from 'react';
import { Mail, Phone, MessageSquare, Send, CheckCircle2, Globe, ShieldCheck, Clock, HelpCircle } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { useNotifications } from '../contexts/NotificationContext';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Enterprise Sales Inquiry');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addNotification } = useNotifications();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setName('');
      setEmail('');
      setMessage('');
      addNotification('success', 'Inquiry Received!', 'Our observability engineering team will respond within 2 hours.');
    }, 600);
  };

  return (
    <div className="space-y-12 pb-16 max-w-6xl mx-auto">
      {/* HEADER */}
      <div className="text-center space-y-3 pt-6">
        <Badge variant="brand" pulse>Live Support Status: 24/7 Active</Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Talk to Our Observability Specialists
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          Need enterprise throughput sizing, dedicated ingestion clusters, or SOC2 compliance documentation? We are ready to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* CONTACT FORM */}
        <Card className="lg:col-span-2 p-6 sm:p-8 space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Send Sales or Support Message</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                placeholder="Elena Rostova"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Work Email"
                type="email"
                placeholder="elena@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Inquiry Type</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-dark-card text-slate-900 dark:text-slate-100 p-2.5 text-sm focus:ring-brand-500 focus:outline-none"
              >
                <option value="Enterprise Sales Inquiry">Enterprise Sales & Custom Quotes</option>
                <option value="Technical Support">Technical Support & Escalation SLA</option>
                <option value="SOC2 / Compliance Request">SOC2 & Compliance Documentation</option>
                <option value="Billing & Subscription">Billing & Plan Upgrades</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Message</label>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Detail your API throughput, microservice architecture, region preferences, or questions..."
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-dark-card text-slate-900 dark:text-slate-100 p-3 text-sm focus:ring-brand-500 focus:outline-none placeholder:text-slate-400"
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              rightIcon={<Send className="w-4 h-4" />}
            >
              Submit Sales Inquiry
            </Button>
          </form>
        </Card>

        {/* SUPPORT & SLA CARDS */}
        <div className="space-y-6">
          <Card className="p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Direct Communication Channels</h3>
            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">Email Response SLA</div>
                  <div className="text-slate-400">enterprise@apexpulse.io</div>
                  <div className="text-2xs text-emerald-600 dark:text-emerald-400 mt-0.5">&lt; 2-hour response time</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">Dedicated Slack Channel</div>
                  <div className="text-slate-400">Available on Professional & Enterprise</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">Emergency On-Call Hotline</div>
                  <div className="text-slate-400">24/7/365 PagerDuty escalation</div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-3 bg-gradient-to-br from-brand-600 via-secondary-600 to-accent-600 text-white border-none shadow-xl">
            <h3 className="font-bold text-base">Enterprise SLA Guarantee</h3>
            <p className="text-xs text-brand-100 leading-relaxed">
              We back all Enterprise plans with a 99.99% ingestion uptime SLA and dedicated Customer Success Engineers.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="w-4 h-4" />
              <span>SOC2 Type II & ISO 27001 Certified</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
