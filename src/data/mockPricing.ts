export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  priceMonthly: string;
  priceAnnual: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
  ctaVariant: 'primary' | 'secondary' | 'outline';
}

export const MOCK_PRICING_TIERS: PricingTier[] = [
  {
    id: 'tier-starter',
    name: 'Starter',
    tagline: 'Ideal for independent developers, micro-SaaS, and side projects.',
    priceMonthly: '₹999',
    priceAnnual: '₹799',
    features: [
      'Up to 10 Monitored Service Endpoints',
      '1-Minute Synthetic Heartbeats',
      '30-Day Data Retention',
      'Email & Slack Notifications',
      'Standard Latency & Uptime Charts',
      'Single User Workspace',
      'Community Support',
    ],
    ctaText: 'Start 14-Day Free Trial',
    ctaVariant: 'secondary',
  },
  {
    id: 'tier-pro',
    name: 'Professional',
    badge: 'Most Popular',
    popular: true,
    tagline: 'Built for scaling startups and engineering teams with high reliability standards.',
    priceMonthly: '₹2,999',
    priceAnnual: '₹2,399',
    features: [
      'Up to 50 Monitored Service Endpoints',
      '10-Second High-Precision Probes',
      '90-Day High-Res Telemetry Retention',
      'PagerDuty, Webhooks & SMS Alerting',
      'Advanced P95/P99 Heatmaps & Logs',
      'Up to 10 Team Members & RBAC',
      'OpenTelemetry Distributed Tracing',
      'Priority 24/7 Support SLA',
    ],
    ctaText: 'Get Started with Pro',
    ctaVariant: 'primary',
  },
  {
    id: 'tier-enterprise',
    name: 'Enterprise',
    tagline: 'Custom high-throughput telemetry, dedicated infrastructure, and enterprise SLAs.',
    priceMonthly: 'Custom',
    priceAnnual: 'Custom',
    features: [
      'Unlimited Monitored Service Endpoints',
      '1-Second Sub-second Heartbeats',
      '365-Day Extended Retention',
      'Custom Alert Escalation Pipelines',
      'Dedicated Regional Ingestion Clusters',
      'Unlimited Seats & SSO / SAML 2.0',
      'Dedicated Customer Success Manager',
      '99.99% Uptime Guarantee SLA',
    ],
    ctaText: 'Contact Enterprise Sales',
    ctaVariant: 'outline',
  },
];
