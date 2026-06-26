# CNC Precision — QA Automation Suite

[![Playwright Tests](https://github.com/PabloSolano-hub/cnc-precision-qa/actions/workflows/playwright.yml/badge.svg)](https://github.com/PabloSolano-hub/cnc-precision-qa/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088FF?logo=githubactions&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

## About This Project

**CNC Precision Hub** is a full-stack manufacturing management dashboard for CNC machining operations. It manages the complete production lifecycle: quotes, work orders, machines, inventory, tools, suppliers, services, and real-time production tracking.

This repository contains the **E2E and API test automation suite**, built with **Playwright** and **TypeScript**, following industry best practices for QA engineering.

### System Under Test

| Layer | Stack |
|-------|-------|
| Frontend | React 18 + TypeScript + Vite + MUI + TailwindCSS |
| Backend | Node.js + Express + TypeScript |
| Database | MongoDB |
| Deploy | Netlify (client) + Render (server) |

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [Playwright](https://playwright.dev/) | E2E and API test automation |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe test code |
| [GitHub Actions](https://github.com/features/actions) | CI/CD pipeline with smoke + full suite |
| Page Object Model | Maintainable, reusable page abstractions |
| BDD Comments | Gherkin-style documentation per test case |

## Project Structure

```
cnc-precision-qa/
├── .github/workflows/
│   └── playwright.yml          # CI/CD: smoke tests on PR, full suite on push
├── e2e/
│   ├── fixtures/
│   │   └── test-data.ts        # Centralized test data
│   ├── pages/                  # Page Objects (one per module)
│   │   ├── LoginPage.ts
│   │   ├── DashboardPage.ts
│   │   ├── QuotesPage.ts
│   │   ├── WorkOrdersPage.ts
│   │   └── MachinesPage.ts
│   ├── specs/                  # Test specs by module
│   │   ├── auth/
│   │   │   └── login.spec.ts
│   │   ├── dashboard/
│   │   │   └── dashboard.spec.ts
│   │   ├── quotes/
│   │   │   └── quotes.spec.ts
│   │   ├── work-orders/
│   │   │   └── work-orders.spec.ts
│   │   ├── machines/
│   │   │   └── machines.spec.ts
│   │   └── smoke/
│   │       └── smoke.spec.ts   # Critical path smoke suite
│   └── support/
│       └── helpers.ts          # Reusable utility functions
├── api-tests/
│   ├── health.api.spec.ts      # Health check endpoint
│   └── auth.api.spec.ts        # Authentication API tests
├── .env.example                # Environment variables template
├── playwright.config.ts        # Dual-mode config (standard + evidence)
└── package.json
```

## Test Coverage

| Module | Scenarios | Types | Tag |
|--------|-----------|-------|-----|
| **Auth** | 5 | Login, validations, rate limit | `@smoke` |
| **Dashboard** | 5 | Load, widgets, navigation | `@smoke` |
| **Quotes** | 4 | List, create dialog, validation, cards | `@smoke` |
| **Work Orders** | 4 | List, create, validation, status badges | `@smoke` |
| **Machines** | 4 | List, create dialog, validation, cards | `@smoke` |
| **Smoke Suite** | 7 | Critical path + logout | `@smoke` |
| **API - Health** | 1 | Health check endpoint | `@smoke` |
| **API - Auth** | 3 | Login, invalid credentials, empty body | — |
| **Total** | **33** | | |

## Getting Started

### Prerequisites

- Node.js 20+
- npm 9+

### Installation

```bash
git clone https://github.com/PabloSolano-hub/cnc-precision-qa.git
cd cnc-precision-qa
npm install
npx playwright install --with-deps chromium
```

### Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

| Variable | Description |
|----------|-------------|
| `BASE_URL` | Frontend URL (default: `https://cnc-precision.netlify.app`) |
| `API_URL` | Backend API URL |
| `TEST_USER_EMAIL` | Test account email |
| `TEST_USER_PASSWORD` | Test account password |
| `EVIDENCE_MODE` | `true` to capture screenshots/video/trace on all tests |

### Running Tests

```bash
# Run all tests
npm test

# Run smoke tests only (fast feedback)
npm run test:smoke

# Run API tests only
npm run test:api

# Run with full evidence capture (screenshots + video + trace)
npm run test:evidence

# Run smoke tests with evidence capture
npm run test:evidence:smoke

# View HTML report
npm run report
```

## Evidence Modes

This project supports **two evidence collection modes**, controlled by the `EVIDENCE_MODE` environment variable:

### Standard Mode (default)

Captures evidence **only on failure** — fast pipeline, minimal storage:

```
screenshot: 'only-on-failure'
video: 'retain-on-failure'
trace: 'retain-on-failure'
```

**When to use:** CI/CD pipelines, daily development, pull request checks.

### Evidence Mode (`EVIDENCE_MODE=true`)

Captures **everything** — full visual report for formal approval:

```
screenshot: 'on'
video: 'on'
trace: 'on'
```

**When to use:** Recruiter demos, formal acceptance with clients, release validation.

```bash
# Generate full evidence report
npm run test:evidence

# Then view the report with all screenshots and videos
npm run report
```

## CI/CD Pipeline

The GitHub Actions workflow runs automatically:

| Trigger | Job | Scope |
|---------|-----|-------|
| Pull Request | **Smoke Tests** | `@smoke` tagged tests only — fast PR feedback |
| Push to `main`/`develop` | **Full E2E Suite** | All tests — complete regression |

Both jobs upload the Playwright HTML report as a downloadable artifact.

Secrets required in GitHub repository settings:
- `BASE_URL`
- `API_URL`
- `TEST_USER_EMAIL`
- `TEST_USER_PASSWORD`

## Test Design Patterns

### Page Object Model (POM)

Each application module has a dedicated Page Object class encapsulating selectors and interactions:

```typescript
const machinesPage = new MachinesPage(page);
await machinesPage.goto();
await machinesPage.openCreateDialog();
await machinesPage.fillBasicTab(TEST_MACHINE);
await machinesPage.submitDialog();
```

### BDD Documentation

Every test case includes Gherkin-style comments and traceability metadata:

```typescript
test('deve criar nova máquina com dados válidos', async ({ page }) => {
  // TC-042 | Módulo: Máquinas | Tipo: Happy Path | Prioridade: Alta
  // Scenario: Criação de máquina com dados válidos
  // Given o diálogo de criação está aberto na tab "Básico"
  // When preenche os campos obrigatórios e confirma
  // Then a máquina é criada e aparece na listagem
});
```

### Selector Strategy

All selectors follow Playwright best practices — **no XPath or CSS classes**:

- `getByRole()` — semantic HTML roles
- `getByLabel()` — form field labels
- `getByText()` — visible text content
- `getByTestId()` — `data-testid` attributes

## About the Author

**Pablo Solano** — QA Engineer with 4+ years of experience in test automation, API testing, and CI/CD pipelines. Specializing in Playwright, TypeScript, and modern QA engineering practices.

EU citizen, available for remote and on-site opportunities in Portugal and Spain.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Pablo_Solano-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/pablosolano)

---

*Built with [Playwright](https://playwright.dev/) and [TypeScript](https://www.typescriptlang.org/).*
