# Apex Pulse

**Tagline:** Monitor. Analyze. Optimize.

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.1-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=flat)

Apex Pulse is a modern API monitoring, uptime tracking, observability, and service health analytics platform engineered for microservices and SaaS infrastructure.

---

## Project Overview

Apex Pulse was developed as a production-grade frontend architecture for API monitoring and service observability. It provides real-time visibility into response latencies (P50/P95/P99), microservice uptime SLAs, sub-second threshold incident alerting, and OpenTelemetry trace logs.

### Primary Objectives
- **Observability Architecture**: Provide software engineers and DevOps teams with synthetic health probes and SLA tracking.
- **Frontend Systems Engineering**: Demonstrate scalable React 18, TypeScript, and state management patterns for SaaS platforms.
- **Telemetry Simulation**: Deliver real-time telemetry metrics, terminal log streaming, and role-based access control (RBAC).

---

## Key Features

- **Real-Time Monitoring Dashboard**: Live telemetry metrics displaying total request volume, P95 latency, 5xx error rates, and global uptime guarantees.
- **Service Health Tracking**: 90-day SLA status progress bars, environment tags (Production, Staging, Development), and endpoint health details.
- **Incident Alert Management**: Severity classification (Critical, Warning, Info), automated escalation routes (Slack, PagerDuty, SMS), Root Cause Analysis, and timeline tracking.
- **Observability Analytics**: P50/P95/P99 latency percentile curves, HTTP status code breakdown, regional traffic maps, and response time heatmaps.
- **Developer Log Stream**: Monospaced log viewer with level filtering (ERROR, WARN, INFO, DEBUG), live tail control, expandable JSON inspector, and log export.
- **Team Management & RBAC**: Member access controls, role permission matrix (Owner, Admin, Engineer, Viewer), security audit trail, and invitation workflows.
- **Workspace Configuration**: Profile settings, API Key generator with secret masking, notification webhooks, subscription usage meters, and security sessions.
- **Pricing Management**: Tiered pricing models in INR (₹) with Monthly and Annual billing cycles.
- **Developer Documentation Portal**: Integration hub with cURL, Node.js, Python, Go, and YAML code snippets.
- **Dual Theme Support**: System-wide support for Light Mode (default) and Dark Mode.

---

## Tech Stack

### Frontend Core
- **React 18**: UI component architecture with hooks and strict state patterns.
- **TypeScript**: Strict type definitions and interfaces across all application domains.
- **Vite**: Modern frontend build tool and module bundler.
- **Tailwind CSS**: Utility-first CSS framework for structural styling and design tokens.
- **Framer Motion**: Declarative animations for page transitions and modal overlays.

### Data Visualization & Icons
- **Recharts**: Theme-aware responsive data charts (Area, Bar, Line, Pie/Donut).
- **Lucide React**: Vector iconography set.

### Routing & Tooling
- **React Router v6**: Single-page application routing with nested layout shells.
- **PostCSS**: CSS processing and vendor prefixing.

---

## Architecture

```
                        +----------------------------+
                        |       User Browser         |
                        +----------------------------+
                                      |
                                      v
                        +----------------------------+
                        |      React Router v6       |
                        +----------------------------+
                               /              \
                              /                \
                             v                  v
                 +-------------------+  +-------------------+
                 |   LandingLayout   |  |     AppLayout     |
                 | (Public Marketing)|  | (SaaS Web Console)|
                 +-------------------+  +-------------------+
                           |                      |
                           v                      v
                 +-------------------+  +-------------------+
                 | Landing, Pricing, |  | Dashboard, Logs,  |
                 | Docs, Contact     |  | Services, Alerts, |
                 +-------------------+  | Analytics, Team   |
                                        +-------------------+
                                                  |
                                                  v
                                        +-------------------+
                                        | Visualization &   |
                                        | UI Components     |
                                        +-------------------+
                                                  |
                                                  v
                                        +-------------------+
                                        | Centralized Mock  |
                                        | Data & Contexts   |
                                        +-------------------+
```

### Layer Responsibilities
- **Landing Layer**: Header, hero preview, features grid, pricing tables, and public footer.
- **Application Shell**: Collapsible sidebar, command palette modal (Ctrl+K), notification bar, theme switcher, and profile menu.
- **Dashboard Modules**: Feature pages providing specialized observability data views.
- **Visualization Components**: Recharts wrappers styled dynamically via CSS variables.
- **Centralized Data Engine**: Reactive TypeScript mock datasets for telemetry metrics, services, logs, and alerts.
- **Utility Layer**: Class merging (clsx + tailwind-merge) and metric formatters.

---

## Project Structure

```
apexpulse/
├── public/
│   └── logo.svg                # Application SVG logo
├── src/
│   ├── app/
│   │   ├── App.tsx             # Root component with Theme & Notification providers
│   │   └── router.tsx          # React Router v6 configuration
│   ├── components/
│   │   ├── charts/             # Latency, Volume, Error, Donut & Heatmap charts
│   │   ├── navigation/         # Navbar, Sidebar, and Footer
│   │   ├── shared/             # CommandPalette, ThemeToggle, StatusIndicator, CodeSnippet
│   │   └── ui/                 # Button, Card, Badge, Table, Input, Modal, Tabs, Toast
│   ├── contexts/               # ThemeContext and NotificationContext
│   ├── data/                   # Mock datasets (services, alerts, logs, metrics, team)
│   ├── hooks/                  # Custom React hooks
│   ├── layouts/                # AppLayout and LandingLayout
│   ├── pages/                  # Page view components
│   ├── types/                  # TypeScript domain type definitions
│   └── utils/                  # Tailwind class merge and metric formatters
├── index.html                  # HTML entry point with meta tags
├── package.json                # Project dependencies and scripts
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript compiler config
└── vite.config.ts              # Vite build configuration
```

---

## Installation Guide

Follow these steps to set up Apex Pulse locally:

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### 1. Clone the Repository
```bash
git clone https://github.com/guna5045/Apex-Pulse.git
cd Apex-Pulse
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open `http://localhost:3000/` in your browser.

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

---

## Live Demo

- **Deployment URL**: [https://apexpulse.vercel.app](https://apexpulse.vercel.app) *(Deploy URL Placeholder)*
- **GitHub Repository**: [https://github.com/guna5045/Apex-Pulse](https://github.com/guna5045/Apex-Pulse)

---

## Future Roadmap

### Completed Phases
- **Phase 1: Architecture**: Vite, React 18, TypeScript, Tailwind CSS, and React Router v6 setup.
- **Phase 2: Complete UI/UX**: Design system, component library, theme switcher, and core routes.
- **Phase 3: Product Realism**: Simulated metric telemetry, INR pricing, and SEO metadata.

### Planned Enhancements
- Backend ingestion REST and gRPC API integration.
- PostgreSQL and TimescaleDB time-series storage.
- Native OpenTelemetry collector integration.
- WebSocket support for real-time log streaming.
- Authentication with OAuth2 and SAML 2.0 SSO.

---

## Author

**Gunashekhar Ammajigari**  
Full-Stack Engineer & SaaS Architect

- **LinkedIn**: [linkedin.com/in/gunashekhar-ammajigari](https://www.linkedin.com/in/gunashekhar-ammajigari)
- **GitHub**: [github.com/guna5045](https://github.com/guna5045)
- **Email**: [iamgunashekhar555@gmail.com](mailto:iamgunashekhar555@gmail.com)

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.