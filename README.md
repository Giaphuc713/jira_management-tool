# mockapi_services

A Jira-like REST API (projects, issues, comments, users) built with Express + MongoDB, used as a **system under test** for API test automation with Playwright. The repo also contains mock servers (WiMock, Mockoon, json-server) and a QA artifact pipeline (stories → analysis → plan → test cases → review → execution → report).

## Tech stack

- Node.js 22, Express 5, Mongoose 9 (MongoDB 7)
- Playwright (`@playwright/test`) + `playwright-ajv-schema-validator` for API tests
- WireMock, Mockoon, json-server for mocked backends
- Docker / Docker Compose, GitHub Actions CI

## Project structure

```
package.json, node_modules, .env   single root package (app + automation)
src/                     APPLICATION
  server.js              Express entry (module-alias "@" -> src)
  routes/ models/ middleware/ error.js
  mock/                  db.json (json-server), mockoon.json, routes.json, wiremock/
  openapi.yaml           API specification
  Dockerfile
automation-test/         AUTOMATION
  playwright.config.js, tsconfig.json
  config/                test-config.js
  env/                   .env.<TARGET_ENV> (smoke, regression, mockoon, wiremock)
  data/                  faker + invalid-values per test case (comments, issues, projects, users)
  tests/                 Playwright specs: comments, issues, projects, users, mocks
  utils/                 constant.js, validation.js (schema validation)
qa-artifacts/            QA deliverables per stage and story key; BDD.md, draft.md
.claude/skills/          QA skills
docker-compose.yml       mongo + app + wiremock (context ., src/Dockerfile)
```

## API overview

Base URL: `http://localhost:3000/api`

**Authentication:** every endpoint except `GET /api/health` requires an `X-User-Id` header with the id of an existing, active user; otherwise `401 UNAUTHORIZED`.

| Area | Endpoints |
|------|-----------|
| Health | `GET /health` |
| Users | `GET /users` |
| Projects | `POST /projects`, `GET /projects`, `GET /projects/:key`, `DELETE /projects/:key`, `POST /projects/:key/members`, `DELETE /projects/:key/members/:userId` |
| Issues | `POST /projects/:key/issues`, `GET /projects/:key/issues`, `GET /issues/:issueKey`, `PATCH /issues/:issueKey`, `DELETE /issues/:issueKey`, `POST /issues/:issueKey/transitions` |
| Comments | `POST /issues/:issueKey/comments`, `GET /issues/:issueKey/comments`, `PATCH /comments/:id`, `DELETE /comments/:id` |

Domain notes (from the models):
- Project member roles: `Admin`, `Member`, `Viewer`; project `key` is unique and upper-cased.
- Issue type: `Story | Task | Bug`; status: `To Do | In Progress | In Review | Done`; priority: `Low | Medium | High`.

See [openapi.yaml](src/openapi.yaml) for the full contract.

## Getting started

### Prerequisites
Node.js 22+, Docker (for MongoDB / mocks), npm.

### Install
```bash
npm ci
npx playwright install
cp .env.example .env     # MONGO_URL, PORT, BASE_URL...
```

### Run the API

With Docker (MongoDB + app on :3000, second instance on :3001, mongo-express on :8081, WireMock on :8080):
```bash
docker compose up -d --build
```

Or locally (needs a running MongoDB at `MONGO_URL`):
```bash
npm start        # or: npm run dev  (watch mode)
```

## Running tests

| Command | Purpose |
|---------|---------|
| `npm test` | All Playwright specs for comments, issues, projects, users |
| `npm run test:smoke` | Run tests (`.env.smoke`) |
| `npm run test:regression` | Run tests (`.env.regression`) |
| `npm run test:wiremock` | Specs against WireMock (`.env.wiremock`, port 8080) |
| `npm run test:mockoon` | Specs against Mockoon (`.env.mockoon`, port 3001) |
| `npm run test:jsonserver` | Specs against json-server (`npm run mock`, port 4000, read-only) |

Run these from the repo root. Reports are written to `automation-test/playwright-report/` (open with `npx playwright show-report`).

## Mock servers

- **WireMock** – mappings in `src/mock/wiremock/mappings/`, organised by resource/test case (e.g. `projects/prj-01/tc-prj-01-01/`).
- **Mockoon** – environment in `src/mock/mockoon.json`.
- **json-server** – `npm run mock` serves `src/mock/db.json` on port 4000.

## CI

[.github/workflows/playwright.yml](.github/workflows/playwright.yml) runs on pushes/PRs to `main`/`master`: starts Docker Compose, waits for `/api/health`, runs `npm run test`, and uploads the Playwright report.

## QA workflow

`qa-artifacts/<stage>/<KEY>/` holds the deliverables for each story (`0-stories` through `5-testing-report`). Rules in [CLAUDE.md](CLAUDE.md): test case IDs are `<KEY>_<NNN>` (e.g. `TT1_001`), never invent business rules (log them as open questions), and never put credentials or personal data in artifacts.
