# Apex Pulse

**Tagline:** *Monitor. Analyze. Optimize.*

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-2.15-22D3EE?style=for-the-badge&logo=chart.js&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.18-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

Modern API monitoring, uptime tracking, observability, and service health analytics platform engineered for modern SaaS engineering teams. Inspired by Linear, Stripe, Vercel, Datadog, PostHog, and Grafana Cloud.

---

## 📌 Project Overview

**Apex Pulse** was built to demonstrate a production-grade, commercial SaaS frontend architecture. It solves critical engineering observability challenges by providing real-time visibility into API response latencies (P50/P95/P99), microservice uptime SLAs, sub-second threshold incident alerting, and OpenTelemetry log traces.

### Purpose & Goals
- **Portfolio Demonstration**: Showcase a comprehensive, enterprise-ready React 18 + TypeScript frontend architecture with dual Light/Dark theme support, state management, and interactive charts.
- **Microservice Observability**: Provide SREs, DevOps engineers, and full-stack developers with synthetic health probes and SLA tracking.
- **Realistic SaaS UX**: Simulate real-time metric jitter, incident escalation timelines, terminal log streaming, and role-based access control (RBAC).

---

## ✨ Key Features

- ⚡ **Real-Time Monitoring Dashboard**: Live telemetry metrics displaying Total Request Volume, P95 Latency, 5xx Error Rates, and Global Uptime guarantees.
- 🟢 **Service Health Tracking**: Visual 90-day SLA status progress bars, environment tags (`Production`, `Staging`, `Development`), and endpoint health detail drawers.
- 🚨 **Incident Alert Management**: Severity classification (`Critical`, `Warning`, `Info`), automated escalation routes (Slack, PagerDuty, SMS), Root Cause Analysis, and timeline tracking.
- 📊 **Observability Analytics**: Recharts-powered P50/P95/P99 latency percentile curves, HTTP status code breakdown, regional traffic maps, and response time heatmap grid (Hours vs Days).
- 📜 **Developer Log Stream**: Terminal-inspired log viewer with level filtering (`ERROR`, `WARN`, `INFO`, `DEBUG`), live tail pause/resume, expandable JSON inspector, and log export.
- 👥 **Team Management & RBAC**: Member avatars, role permission matrix (Owner, Admin, Engineer, Viewer), security audit trail, and invite member modal.
- 🔑 **Workspace Configuration**: Profile settings, API Key generator with secret masking, notification channel webhooks, subscription usage meters, and security sessions.
- 💳 **Transparent SaaS Pricing**: Pricing cards in INR (₹) with Monthly / Annual billing switch (20% discount badge) and interactive checkout simulation.
- 📚 **Developer Documentation Portal**: Topic navigation sidebar with cURL, Node.js, Python, Go, and YAML code integration snippets.
- 🌓 **Dual Theme Engine**: Seamless switching between Light Mode (default) and Dark Mode across all components, charts, and layouts.

---

## 📸 Screenshots

<!-- 
INSTRUCTIONS FOR ADDING SCREENSHOTS:
1. Create a directory named `docs/screenshots/` in the root of the repository.
2. Capture screenshots of each page and save them with the exact filenames listed below.
3. Commit and push the images to GitHub to automatically render them in this section.
-->

### Landing Page
![Landing Page Screenshot](docs/screenshots/landing.png)
*Modern SaaS landing page featuring Hero live dashboard preview, 6 capability cards, and 4-step workflow.*

### Overview Dashboard Console
![Dashboard Screenshot](docs/screenshots/dashboard.png)
*Executive dashboard with 6 top KPI cards, P95 latency percentiles chart, request volume, and live alert feed.*

### Monitored Services
![Services Screenshot](docs/screenshots/services.png)
*Microservices monitoring grid with 90-day SLA health progress bars and synthetic probe simulator.*

### Alert Management & Root Cause
![Alerts Screenshot](docs/screenshots/alerts.png)
*Incident alert management table and slide-out drawer detailing Root Cause Analysis and escalation timelines.*

### Advanced Observability Analytics
![Analytics Screenshot](docs/screenshots/analytics.png)
*Deep analytics suite featuring response time heatmap grid, status code breakdown, and edge traffic map.*

### Team & RBAC Management
![Team Screenshot](docs/screenshots/team.png)
*Team member access management with permission matrix table and security audit log.*

---

## 🛠️ Tech Stack

### Frontend Core
- **React 18**: UI component library with hooks & strict mode architecture.
- **TypeScript 5**: Strict type safety, interfaces, and generic utility types.
- **Vite 6**: Next-generation lightning-fast frontend tooling & HMR bundler.
- **Tailwind CSS 3**: Utility-first CSS framework extended with custom SaaS brand color tokens and glassmorphism.
- **Framer Motion 11**: Declarative animations for smooth modal transitions, page routes, and toast banners.

### Data Visualization & Icons
- **Recharts 2**: Theme-aware responsive charts (Area, Bar, Line, Pie/Donut).
- **Lucide React**: Modern iconography for SaaS interfaces.

### Routing & Tooling
- **React Router v6**: Declarative routing with nested shell layouts (`LandingLayout` & `AppLayout`).
- **PostCSS & Autoprefixer**: CSS parsing and vendor prefixing.

---

## 🏗️ Architecture Overview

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

### Architecture Breakdown
1. **Landing Layer**: Glassmorphic header, hero preview, features grid, pricing tables, and public footer.
2. **Application Shell (`AppLayout`)**: Collapsible sidebar, command palette modal (`⌘K`), notifications bell, theme switcher, and profile dropdown.
3. **Dashboard Modules**: Feature pages providing specialized data views (Services, Alerts, Logs, Analytics).
4. **Visualization Components**: Recharts wrappers styled dynamically with CSS variables for light/dark theme compatibility.
5. **Centralized Data Engine**: Reactive TypeScript mock datasets for telemetry metrics, services, logs, alerts, team, and docs.
6. **Utility Layer**: Class merging (`clsx` + `tailwind-merge`), date formatters, latency formatters, and compact number helpers.

---

## 📂 Project Structure

```
apexpulse/
├── docs/                       # Screenshots and repository media documentation
│   └── screenshots/
├── public/
│   └── logo.svg                # Apex Pulse SVG brand logo
├── src/
│   ├── app/
│   │   ├── App.tsx             # Root component with Theme & Notification providers
│   │   └── router.tsx          # React Router v6 route configuration
│   ├── components/
│   │   ├── charts/             # Latency, Request Volume, Error Rate, Donut & Heatmap charts
│   │   ├── navigation/         # Navbar, Sidebar, and Footer
│   │   ├── shared/             # CommandPalette (⌘K), ThemeToggle, StatusIndicator, CodeSnippet
│   │   └── ui/                 # Button, Card, Badge, Table, Input, Modal, Tabs, Toast, Skeleton
│   ├── contexts/               # ThemeContext (Light default) & NotificationContext
│   ├── data/                   # Realistic SaaS mock datasets (services, alerts, logs, metrics, team)
│   ├── hooks/                  # Custom React hooks
│   ├── layouts/                # AppLayout (Console) & LandingLayout (Public)
│   ├── pages/                  # 11 Page view components
│   ├── types/                  # TypeScript domain type definitions
│   └── utils/                  # Tailwind class merge & number/latency formatters
├── index.html                  # HTML entry point with SEO & Open Graph meta tags
├── package.json                # Project dependencies and scripts
├── tailwind.config.js          # Tailwind CSS theme extension
├── tsconfig.json               # TypeScript compiler config
└── vite.config.ts              # Vite server & path aliases config
```

---

## ⚡ Installation & Local Setup

Follow these steps to run Apex Pulse locally on your machine:

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### 1. Clone the Repository
```bash
git clone https://github.com/guna5045/Apex-Pulse.git
cd Apex-Pulse
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000/`.

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

---

## 🌐 Live Demo

- **Deployment URL**: [https://apexpulse.vercel.app](https://apexpulse.vercel.app) *(Deploy URL Placeholder)*
- **GitHub Repository**: [https://github.com/guna5045/Apex-Pulse](https://github.com/guna5045/Apex-Pulse)

---

## 🗺️ Roadmap & Development Phases

- [x] **Phase 1: Architecture & Foundation**
  - Setup Vite + React 18 + TypeScript + Tailwind CSS project structure.
  - Configured 11 production routes and shell layouts.
- [x] **Phase 2: Complete UI/UX Implementation**
  - Designed SaaS landing page, overview dashboard, services grid, alert management, and log viewer.
  - Implemented dual Light/Dark theme switcher and atomic component library.
- [x] **Phase 3: Product Realism & Portfolio Polish**
  - Added simulated live metric jitter, incident root cause timelines, and INR pricing (₹).
  - Configured complete SEO Open Graph metadata and responsive layout audits.
- [ ] **Future Enhancements (Phase 4 & Beyond)**
  - [ ] Node.js / Express backend telemetry ingestion API.
  - [ ] PostgreSQL / TimescaleDB database integration for time-series metrics.
  - [ ] Real OpenTelemetry collector SDK integration.
  - [ ] Live WebSocket stream for real-time log ingestion.
  - [ ] User authentication with OAuth2 and SSO / SAML.

---

## 👤 Author

**Gunashekhar Ammajigari**  
*Full-Stack Engineer & SaaS Architect*

- **LinkedIn**: [linkedin.com/in/gunashekhar-ammajigari](https://www.linkedin.com/in/gunashekhar-ammajigari)
- **GitHub**: [github.com/guna5045](https://github.com/guna5045)
- **Email**: [iamgunashekhar555@gmail.com](mailto:iamgunashekhar555@gmail.com)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.