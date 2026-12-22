# Test Plan — TT-1: Users & Authentication

## 1. Introduction

### 1.1 Purpose

Define how SYS-01 (`GET /health`), USR-01 (`X-User-Id` caller identification) and USR-02 (`GET /users`) are tested.

### 1.2 Project Overview

REST API (Node/Express + MongoDB) for a Jira-like tracker. TT-1 is the foundation: every other endpoint depends on USR-01, so a regression here invalidates TT-2/TT-3/TT-4 results (K8).

### 1.3 References

- `qa-artifacts/0-stories/TT-1.md`
- `qa-artifacts/1-requirements-analysis/TT-1/requirements-analysis.md`
- `openapi.yaml` (note: `/health` and `/users` are absent — Q2/K1)

### 1.4 Testing Objectives

- Verify all 10 acceptance criteria (AC1–AC10) and rules R1–R9.
- Verify `401` is returned for missing, unknown and inactive callers, with an `Error`-schema body.
- Verify `GET /users` returns the documented `User` fields.
- Surface open questions (Q1–Q11) as defects/clarifications, not as assumed rules.

## 2. Scope

### 2.1 In Scope

| Item                                                                            | Coverage      |
| ------------------------------------------------------------------------------- | ------------- |
| SYS-01 `GET /health`                                                            | AC1, AC2      |
| USR-01 caller check (exercised through a protected endpoint, e.g. `GET /users`) | AC3–AC6, AC10 |
| USR-02 `GET /users`                                                             | AC7–AC9       |
| User data fields (R1–R4) as returned by `GET /users`                            | AC8           |

### 2.2 Out of Scope

- Create/update/deactivate user APIs (none exist — Q8).
- Real authentication/hardening against spoofing (K4 documented only).
- Performance/load of unbounded `GET /users` (K6), pagination (no rule defined).
- Behaviours with no rule in the story: malformed/empty/duplicate `X-User-Id`, `405` on other methods — logged as open questions; if executed, results are reported as "observation", not pass/fail.
- Per-endpoint 401 re-verification for TT-2..TT-4 (covered in their plans).

## 3. Test Approach

### 3.1 Functional Testing

| Aspect       | Detail                                                                                                                            |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Objective    | Confirm business rules and acceptance criteria.                                                                                   |
| Scope        | AC1–AC9.                                                                                                                          |
| Techniques   | Equivalence partitioning on `X-User-Id` (valid active / unknown / inactive / absent); decision table of (header state × endpoint) |
| Test data    | 1 seeded active user, 1 seeded inactive user, 1 well-formed non-existent id.                                                      |
| Deliverables | Test cases `TC-TT-1-*`, execution results.                                                                                        |

### 3.2 Negative Testing

| Aspect       | Detail                                                                                                      |
| ------------ | ----------------------------------------------------------------------------------------------------------- |
| Objective    | Confirm rejection of invalid callers.                                                                       |
| Scope        | AC3, AC4, AC5, AC9, AC10; `/health` ignoring a bad header (AC2).                                            |
| Techniques   | Error guessing (header absent, unknown id, inactive id); state-based testing (user deactivated → rejected). |
| Test data    | As above.                                                                                                   |
| Deliverables | Negative test cases; evidence that no `500` is returned.                                                    |

### 3.3 Contract Testing

| Aspect       | Detail                                                                                                                                         |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Objective    | Verify methods, paths, status codes and body shape.                                                                                            |
| Scope        | `GET /health` body `{status:"ok"}`; `GET /users` array of `User`; `401` body `{error:{code,message,details?}}`.                                |
| Techniques   | Schema validation of responses; field presence/type checks.                                                                                    |
| Test data    | Seeded users.                                                                                                                                  |
| Deliverables | Schema check results; list of contract gaps (Q1, Q2, Q3, K1, K2) raised to PO/Dev. The contract is incomplete, so story text is the reference. |

### 3.4 Data Testing

| Aspect       | Detail                                                                                                               |
| ------------ | -------------------------------------------------------------------------------------------------------------------- |
| Objective    | Verify user data rules as exposed by the API.                                                                        |
| Scope        | R1–R4 via AC8: `email` lowercase/trimmed/unique, `displayName` 1–50, boolean `isActive`, timestamps present.         |
| Techniques   | Property checks over all returned items; uniqueness check across the list.                                           |
| Test data    | Seed data including mixed-case/space-padded source emails if the seed supports them; both active and inactive users. |
| Deliverables | Data-consistency check results.                                                                                      |

## 4. Test Environment

| Item              | Detail                                                                     |
| ----------------- | -------------------------------------------------------------------------- |
| System under test | API from `src/server.js`, started via `npm start` or `docker-compose.yml`. |
| Database          | MongoDB (`MONGO_URL` from `.env`).                                         |
| Test tool         | Playwright API tests (`tests/users/`), base URL from `BASE_URL`.           |
| Data setup        | `npm run seed` (writes only via `src/script/`).                            |
| Secrets           | None written to artifacts.                                                 |

## 5. Entry Criteria

- Requirements analysis TT-1 reviewed; open questions logged.
- API reachable and `/health` responds.
- Seed data loaded with at least one active and one inactive user, ids known to testers.
- Build under test identified.

## 6. Exit Criteria

- 100% of planned TT-1 test cases executed.
- All Critical/High-priority cases (USR-01, AC1, AC7) executed; results (pass/fail) documented.
- No open Critical defects; no open High defects without an agreed decision.
- Every AC1–AC10 traced to at least one executed test case.
- Open questions Q1–Q11 have a recorded status.

## 7. Risk Analysis

| ID   | Description                                                                                                      | Prob.  | Impact | Level  | Mitigation                                                 |
| ---- | ---------------------------------------------------------------------------------------------------------------- | ------ | ------ | ------ | ---------------------------------------------------------- |
| TR-1 | `/health` and `/users` missing from `openapi.yaml`; contract conflicts with story on `/health` security (K1, K2) | High   | Medium | High   | Use story as source of truth; raise to PO (Q2, Q3).        |
| TR-2 | Malformed `X-User-Id` may cause `500` (K3)                                                                       | Medium | High   | High   | Add error-guessing cases; report any `500` as defect.      |
| TR-3 | No API to create/deactivate users; tests depend on seed data (K7)                                                | Medium | High   | High   | Fix seed ids; verify seed before each run.                 |
| TR-4 | Response shape of `User` undefined (Q1/M1)                                                                       | High   | Medium | High   | Validate required fields only; log extras as observations. |
| TR-5 | Undefined 401 `error.code` values (Q6/M3)                                                                        | Medium | Low    | Low    | Assert on shape, not on code text.                         |
| TR-6 | All emails exposed to any active user (K5)                                                                       | Medium | Medium | Medium | Report to PO as a privacy question (M5).                   |
| TR-7 | Regression in TT-1 blocks all other suites (K8)                                                                  | Low    | High   | Medium | Run TT-1 first as a smoke gate.                            |
