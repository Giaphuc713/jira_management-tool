# Test Plan — TT-2: Projects & Membership

## 1. Introduction

### 1.1 Purpose
Define how PRJ-01..PRJ-06 (create, list, get, add member, remove member, delete project) are tested.

### 1.2 Project Overview
REST API (Node/Express + MongoDB). Projects are keyed by a 2–10 letter uppercase `key`; members carry a role (Admin/Member/Viewer) that drives authorization. TT-2 builds on TT-1 (`X-User-Id`) and is a prerequisite for TT-3/TT-4.

### 1.3 References
- `qa-artifacts/0-stories/TT-2.md`
- `qa-artifacts/1-requirements-analysis/TT-2/requirements-analysis.md`
- `openapi.yaml` (known gaps: no `DELETE /projects/{key}`, wrong numbering, `ProjectKey` pattern — K1–K4)

### 1.4 Testing Objectives
- Verify AC1–AC17 and rules R1–R16.
- Verify key/name/description validation and normalization (trim, upper-case, case-insensitive uniqueness).
- Verify role-based permissions (`403`) and membership-hiding (`404`).
- Verify member add/remove and project delete state changes.

## 2. Scope

### 2.1 In Scope
| ID | Feature | ACs |
| -- | ------- | --- |
| PRJ-01 | `POST /projects` | AC1–AC5 |
| PRJ-02 | `GET /projects` | AC6–AC8 |
| PRJ-03 | `GET /projects/:key` | AC9–AC10 |
| PRJ-04 | `POST /projects/:key/members` | AC11–AC14 |
| PRJ-05 | `DELETE /projects/:key/members/:userId` | AC15–AC16 |
| PRJ-06 | `DELETE /projects/:key` | AC17 |
| All | `401` for missing/unknown/inactive caller | AC5, AC8 and equivalents |

### 2.2 Out of Scope
- Issues/comments behaviour after project deletion (Q2/M1) — only logged as open question.
- Last-Admin protection, role change, limits, pagination (Q3–Q5, M2–M5) — no rule defined.
- Concurrency/race tests (M8) unless the team agrees on a method.
- Project update (no endpoint, Q13).

## 3. Test Approach

### 3.1 Functional Testing
| Aspect | Detail |
| ------ | ------ |
| Objective | Verify business rules and workflows. |
| Scope | Happy paths of PRJ-01..06; normalization (`web`/` WEB ` → `WEB`); path `:key` case/space insensitivity; caller becomes sole Admin; list shows only own projects; deletion makes project unretrievable. |
| Techniques | EP + BVA on `key` (1/2/10/11 letters), `name` (2/3/100/101), `description` (1000/1001); role × operation decision table; state transition (add → remove → gone). |
| Test data | Users: Admin, Member, Viewer, non-member, inactive; unique project keys per test (letters only, ≤10). |
| Deliverables | `TC-TT-2-PRJ-*` cases, execution results. |

### 3.2 Negative Testing
| Aspect | Detail |
| ------ | ------ |
| Objective | Verify rejection paths. |
| Scope | `400` (invalid key/name/description, malformed JSON, invalid `userId`/`role`), `401`, `403` (Member/Viewer), `404` (missing project/non-member/non-member target), `409` (duplicate key in any case, duplicate member). |
| Techniques | Error guessing (digits/hyphen/whitespace in key, non-string types, empty body); decision table on role × status code. |
| Test data | As above; existing project `WEB`-style key for duplicates. |
| Deliverables | Negative cases mapped to R9, R13–R15. |

### 3.3 Contract Testing
| Aspect | Detail |
| ------ | ------ |
| Objective | Verify methods, paths, schemas, status codes against story and `openapi.yaml`. |
| Scope | Response of POST (`Project`, `key` uppercase, `nextIssueNumber`=1), GET (members populated with `displayName`,`email`), member POST `{userId, role}`, `204` bodies empty, `Error` schema. |
| Techniques | Schema validation; field type/enum checks; compare spec vs story. |
| Test data | Created projects. |
| Deliverables | Contract-gap list (K1–K4 incl. missing PRJ-06, `ProjectKey` pattern, conflicting `400` on member delete) to Dev/PO; story is the reference where spec is wrong. |

### 3.4 Data Testing
| Aspect | Detail |
| ------ | ------ |
| Objective | Verify persistence and relationships. |
| Scope | Stored `key` upper-cased/unique; members array reflects add/remove; `GET /projects` reflects membership changes; deleted project absent from list and by key; populated user fields limited to expected ones (K8). |
| Techniques | Create → read-back; state-change verification across endpoints. |
| Test data | Fresh project per scenario. |
| Deliverables | Read-back verification evidence. |

## 4. Test Environment
| Item | Detail |
| ---- | ------ |
| System under test | API (`npm start` / `docker-compose.yml`), MongoDB via `MONGO_URL`. |
| Tool | Playwright API tests in `tests/projects/`. |
| Data setup | `npm run seed` plus per-test project creation through the API; cleanup via PRJ-06. |
| Secrets | None stored in artifacts. |

## 5. Entry Criteria
- TT-1 smoke (health, 401 handling) passed.
- Requirements analysis reviewed; Q1–Q8 triaged.
- Seed users available for each role/state (Admin-capable user, other users, inactive user).
- Build under test identified and deployed.

## 6. Exit Criteria
- 100% planned TT-2 cases executed; results documented.
- All Critical/High cases (PRJ-01, PRJ-04, PRJ-05, PRJ-06 authorization, 401) executed.
- No open Critical defects (e.g., privilege escalation K6, `500` on invalid input).
- AC1–AC17 each traced to an executed case.
- Created test projects cleaned up or documented.

## 7. Risk Analysis
| ID | Description | Prob. | Impact | Level | Mitigation |
| -- | ----------- | ----- | ------ | ----- | ---------- |
| TR-1 | OpenAPI incomplete/inconsistent (no PRJ-06, wrong IDs, unbound params) (K1–K4) | High | Medium | High | Treat story as source of truth; raise spec fixes. |
| TR-2 | Unclear rules: last Admin, cascade on delete, role default, malformed `userId` 400 vs 404 (Q2–Q8) | High | Medium | High | Log as open questions; report behaviour as observations. |
| TR-3 | Privilege escalation if role check is missing (K6) | Low | High | Medium | Role × operation matrix covers all endpoints. |
| TR-4 | Key collisions between tests (letters only, ≤10) (K10) | Medium | Medium | Medium | Random letter keys; delete projects after tests. |
| TR-5 | Duplicate-key race returns `500`/duplicates (K5) | Low | High | Medium | Agree on concurrency method or defer. |
| TR-6 | Info leak via `404` vs `409`/`403` (K7, A4) | Medium | Low | Low | Report to PO. |
| TR-7 | Dependence on TT-1 correctness | Low | High | Medium | Run TT-1 gate first. |
