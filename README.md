# Playwright API Testing Framework

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)

A comprehensive API test automation framework built with **Playwright**, **TypeScript**, and **Zod** schema validation, targeting the [Restful-Booker](https://restful-booker.herokuapp.com) API.

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Test Suites                       │
│  Auth | CRUD | Filters | Negative | Schema | Perf   │
├─────────────────────────────────────────────────────┤
│                    Fixtures                          │
│         api.fixture.ts  |  auth.fixture.ts           │
├─────────────────────────────────────────────────────┤
│                   API Layer                          │
│      BaseApi  →  AuthApi  |  BookingApi              │
├──────────────────┬──────────────────────────────────┤
│   Zod Schemas    │        Test Data                  │
│  booking | auth  │  credentials | payloads | msgs    │
├──────────────────┴──────────────────────────────────┤
│              Playwright Test Runner                   │
└─────────────────────────────────────────────────────┘
```

## Tech Stack

| Technology | Purpose |
|---|---|
| [Playwright Test](https://playwright.dev/) | Test runner + API request context |
| [Zod](https://zod.dev/) | Runtime schema validation + type inference |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [GitHub Actions](https://github.com/features/actions) | CI/CD pipeline |

## Quick Start

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
git clone https://github.com/your-username/playwright-api-testing-framework.git
cd playwright-api-testing-framework
npm install
```

### Run Tests

```bash
# Run all tests
npm test

# Run smoke tests only
npm run test:smoke

# Run regression tests
npm run test:regression

# Run specific suite
npm run test:auth
npm run test:bookings
npm run test:schema
npm run test:performance

# View HTML report
npm run report
```

## Test Coverage

| Suite | Tests | Tags | Description |
|---|---|---|---|
| Auth Positive | 3 | `@smoke` | Token generation with valid credentials |
| Auth Negative | 5 | `@regression` | Invalid/empty credentials handling |
| Booking CRUD | 10 | `@smoke` | Full create, read, update, patch, delete lifecycle |
| Booking Filters | 6 | `@regression` | Query params: firstname, lastname, checkin, checkout |
| Booking Negative | 8 | `@regression` | Auth failures, invalid IDs, deleted bookings |
| Data Variants | 6 | `@regression` | Special chars, edge cases, boundary values |
| Schema Validation | 5 | `@regression` | Zod schema validation for all response types |
| Performance | 4 | `@regression` | Response time thresholds |
| **Total** | **~47** | | |

## Key Features

- **No browser required** — Pure API testing using Playwright's `APIRequestContext`
- **Schema validation** — Runtime response validation with Zod + inferred TypeScript types
- **Fixture-based DI** — API clients injected via Playwright fixtures
- **Pre-authenticated tests** — Token fixture handles auth automatically
- **Cookie-based auth** — Demonstrates `Cookie: token=...` pattern (not Bearer)
- **Tagged execution** — `@smoke` and `@regression` tags for selective runs
- **CI/CD ready** — GitHub Actions workflow with HTML report artifacts

## Project Structure

```
├── src/
│   ├── api/           # API client classes (BaseApi, AuthApi, BookingApi)
│   ├── schemas/       # Zod schemas with inferred types
│   ├── fixtures/      # Playwright test fixtures (DI)
│   ├── data/          # Test data (credentials, payloads, messages)
│   └── utils/         # Schema validation helpers
├── tests/
│   ├── auth/          # Authentication tests
│   ├── bookings/      # Booking CRUD, filters, negative, data variants
│   ├── schema/        # Schema validation tests
│   └── performance/   # Response time tests
├── playwright.config.ts
└── .github/workflows/ # CI/CD
```

## API Under Test

[Restful-Booker](https://restful-booker.herokuapp.com) — A free API for practicing test automation.

| Endpoint | Method | Auth Required |
|---|---|---|
| `/auth` | POST | No |
| `/booking` | GET | No |
| `/booking/:id` | GET | No |
| `/booking` | POST | No |
| `/booking/:id` | PUT | Yes (Cookie) |
| `/booking/:id` | PATCH | Yes (Cookie) |
| `/booking/:id` | DELETE | Yes (Cookie) |

## Author

**Paola Quiroz** — [GitHub](https://github.com/paoquiroz)

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
