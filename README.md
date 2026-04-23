# Playwright AI Testing Showcase

> End-to-end test automation suite for [SauceDemo](https://www.saucedemo.com) built with **Playwright + TypeScript**, demonstrating production-grade QA practices including Page Object Model architecture, AI-powered test data generation, and CI/CD integration via GitHub Actions.

---

## Why this project?

Modern QA Automation Engineering demands more than writing scripts — it requires clean architecture, maintainability at scale, and smart data strategies. This showcase demonstrates:

| Skill | Implementation |
|---|---|
| **Page Object Model** | `src/pages/` — one class per page, zero test logic leaking into page objects |
| **AI-Assisted Testing** | `src/utils/testDataGenerator.ts` — seeded synthetic data generator (LLM-integration ready) |
| **Type Safety** | Strict TypeScript throughout; no `any` in production paths |
| **Custom Fixtures** | `src/fixtures/baseFixtures.ts` — DRY authenticated session setup |
| **CI/CD** | GitHub Actions matrix across Chromium + Firefox with artifact upload |
| **HTML Reporting** | Built-in Playwright HTML reporter with screenshot/video on failure |
| **Secret Management** | `.env` locally, GitHub Secrets in CI — no credentials in source |

---

## Test Coverage

```
tests/
├── login.spec.ts       — valid login, locked user, AI-generated invalid credential matrix
├── inventory.spec.ts   — product count, all 4 sort modes, add/remove cart badge
├── cart.spec.ts        — empty cart, add/remove items, navigation
└── checkout.spec.ts    — step one validation, overview, full happy-path, AI customer data
```

**Total: ~25 test cases** across 4 domains.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Setup

```bash
# 1. Clone
git clone https://github.com/<your-username>/playwright-ai-testing-showcase.git
cd playwright-ai-testing-showcase

# 2. Install
npm install
npx playwright install

# 3. Configure credentials
cp .env.example .env
# .env is pre-filled with the public SauceDemo test credentials
```

### Run Tests

```bash
# All tests (headless)
npx playwright test

# Specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox

# Headed mode (watch the browser)
npx playwright test --headed

# Interactive UI mode
npx playwright test --ui

# Debug a single file
npx playwright test tests/login.spec.ts --debug

# Open HTML report after a run
npx playwright show-report
```

---

## Project Structure

```
playwright-ai-testing-showcase/
├── .github/workflows/playwright.yml   # CI/CD pipeline
├── src/
│   ├── pages/
│   │   ├── LoginPage.ts               # Login page POM
│   │   ├── InventoryPage.ts           # Product listing POM
│   │   ├── CartPage.ts                # Shopping cart POM
│   │   └── CheckoutPage.ts            # Checkout steps POM
│   ├── utils/
│   │   ├── envConfig.ts               # Typed env variable loader
│   │   └── testDataGenerator.ts       # AI-powered data generation utility
│   └── fixtures/
│       └── baseFixtures.ts            # Playwright custom fixtures
├── tests/
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
├── playwright.config.ts               # Reporter, browsers, retries
├── tsconfig.json
├── .env.example
└── package.json
```

---

## AI-Powered Test Data Generation

`src/utils/testDataGenerator.ts` demonstrates how AI integrates into test automation:

```typescript
// Generates a reproducible customer persona from a seed
const customer = generateCustomer(42);
// { firstName: 'Alice', lastName: 'Smith', postalCode: '35609' }

// Generates a full negative-test matrix — mirrors LLM output
const invalidCreds = generateInvalidCredentials();
// [{ username: 'wrong_user', password: 'secret_sauce', expectedError: '...' }, ...]
```

In production this module would call a Claude or OpenAI API to generate domain-specific edge cases (e.g., international postal codes, unicode names, XSS payloads for security testing). The seeded generator here ensures **CI stability** while preserving the integration contract.

---

## CI/CD Pipeline

The GitHub Actions workflow (`.github/workflows/playwright.yml`) runs on every push and pull request:

- **Matrix strategy** — Chromium and Firefox in parallel
- **Artifact upload** — HTML report retained 30 days, failure traces retained 7 days
- **Secrets** — credentials injected via GitHub repository secrets; falls back to public demo credentials when unset

---

## Conventional Commits

This project follows the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
feat: add checkout flow test suite
test: extend login spec with AI-generated credential matrix
fix: correct cart badge assertion for empty state
chore: update playwright to v1.44
ci: add firefox to test matrix
```

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [Playwright](https://playwright.dev) | ^1.44 | Browser automation framework |
| TypeScript | ^5.4 | Type-safe test authoring |
| dotenv | ^16.4 | Environment variable management |
| GitHub Actions | — | CI/CD orchestration |

---

## Author

Built as a QA Automation + AI Testing portfolio piece.

- Demonstrates **POM architecture** scalable to hundreds of tests
- Demonstrates **AI integration pattern** for intelligent test data
- Demonstrates **CI/CD readiness** with artifact management and secret handling
