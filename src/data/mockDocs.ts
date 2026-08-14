export interface DocSection {
  id: string;
  title: string;
  category: 'Getting Started' | 'Monitoring APIs' | 'Creating Alerts' | 'Reading Logs' | 'Analytics' | 'Integrations';
  content: string;
  codeSnippets?: {
    language: string;
    label: string;
    code: string;
  }[];
}

export const MOCK_DOCS: DocSection[] = [
  {
    id: 'quickstart',
    title: 'Quickstart & API Integration',
    category: 'Getting Started',
    content: 'Apex Pulse provides instant observability for any REST, GraphQL, or gRPC endpoint. You can send synthetic heartbeats or ingest passive microservice logs using our high-throughput collector.',
    codeSnippets: [
      {
        label: 'cURL',
        language: 'bash',
        code: `curl -X POST https://ingest.apexpulse.io/v1/telemetry \\
  -H "Authorization: Bearer pk_live_apex_89327192" \\
  -H "Content-Type: application/json" \\
  -d '{
    "service_id": "auth-api",
    "status_code": 200,
    "latency_ms": 28,
    "timestamp": "'$(date -u +"%Y-%m-%dT%H:%M:%SZ")'"
  }'`,
      },
      {
        label: 'Node.js / Express',
        language: 'typescript',
        code: `import { ApexPulse } from '@apexpulse/sdk';

const pulse = new ApexPulse({
  apiKey: process.env.APEXPULSE_API_KEY,
  serviceId: 'payment-service',
});

// Middleware auto-tracking latency & 5xx error rates
app.use(pulse.expressMiddleware());`,
      },
      {
        label: 'Python / FastAPI',
        language: 'python',
        code: `from apexpulse import ApexMiddleware, ApexClient

client = ApexClient(api_key="pk_live_apex_89327192")
app.add_middleware(ApexMiddleware, service_name="analytics-ingest")`,
      },
    ],
  },
  {
    id: 'monitoring-apis',
    title: 'Configuring API Health Checks',
    category: 'Monitoring APIs',
    content: 'Define global monitoring regions, custom HTTP headers, payload assertions, and expected status code ranges (e.g. 200-299). Global checkers test your API every 5 to 60 seconds.',
    codeSnippets: [
      {
        label: 'YAML Config',
        language: 'yaml',
        code: `version: "1.0"
monitors:
  - name: "Authentication API Health"
    url: "https://auth.api.apexpulse.io/health"
    method: GET
    interval: 10s
    expected_status: [200, 204]
    regions:
      - us-east-1
      - eu-central-1
      - ap-northeast-1`,
      },
    ],
  },
  {
    id: 'alerting-rules',
    title: 'Alerting Rules & Escalation Policies',
    category: 'Creating Alerts',
    content: 'Set threshold conditions based on P95/P99 latency, error rates, or status code spikes. Link alert triggers to PagerDuty, Opsgenie, Slack webhooks, Discord, or automated cloud recovery scripts.',
  },
  {
    id: 'reading-logs',
    title: 'Structured Log Parsing & Tracing',
    category: 'Reading Logs',
    content: 'Apex Pulse automatically indexes OpenTelemetry trace identifiers. Click any log entry in the Console to trace the complete parent-child span across microservices.',
  },
];
