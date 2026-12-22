# Test Plan — TT-3: Issues & Workflow

## 1. Introduction

### 1.1 Purpose
Define how ISS-01..ISS-06 (create, get, update, transition, delete, list/filter/sort/paginate issues) are tested.

### 1.2 Project Overview
REST API (Node/Express + MongoDB). Issues belong to a project, get an API-generated `key` (`<PROJECT>-<n>`), and move through a fixed workflow `To Do → In Progress → In Review → Done`. TT-3 depends on TT-1 and TT-2 and is a prerequisite for TT-4.

### 1.3 References
- `qa-artifacts/0-stories/TT-3.md`
- `qa-artifacts/1-requirements-analysis/TT-3/requirements-analysis.md`
- `openapi.yaml` (known gaps: `:key` path, missing `403`/`422` details, `dueDate` format — K1–K4)

### 1.4 Testing Objectives
- Verify AC1–AC29 and rules R1–R23.
- Verify field validation boundaries (title, description, labels, storyPoints, dueDate, assignee).
- Verify the workflow (only the 3 forward transitions; `Done` terminal; `resolvedAt`).
- Verify filtering, sorting and pagination of the list endpoint.
- Verify authorization (Admin-only delete; membership → `403`/`404`).

## 2. Scope

### 2.1 In Scope
| ID | Feature | ACs |
| -- | ------- | --- |
| ISS-01 | `POST /projects/:key/issues` | AC1–AC6 |
| ISS-02 | `GET /issues/:issueKey` | AC7–AC8 |
| ISS-03 | `PATCH /issues/:issueKey` | AC9–AC13 |
| ISS-04 | `POST /issues/:issueKey/transitions` | AC14–AC20 |
| ISS-05 | `DELETE /issues/:issueKey` (incl. comments cascade) | AC21–AC22 |
| ISS-06 | `GET /projects/:key/issues` | AC23–AC28 |
| All | `401` | AC29 |

### 2.2 Out of Scope
- Viewer permissions for create/edit/transition (Q11/M1) — no rule; observation only.
- Editing `Done` issues (Q10/M3), assignee cleanup on member removal (Q9/M6).
- Deterministic concurrency testing of transitions/creates (A4, M7) unless a method is agreed.
- Performance with large data sets (`seed:large` is not part of this plan).
- Comment behaviour other than cascade on delete (covered in TT-4).

## 3. Test Approach

### 3.1 Functional Testing
| Aspect | Detail |
| ------ | ------ |
| Objective | Verify business rules, workflow and acceptance criteria. |
| Scope | Defaults (status To Do, priority Medium, nulls), `number`=highest+1, unique `key`, case/space-insensitive `:issueKey`, valid PATCH, forward transitions, `resolvedAt` set on Done, list filters/sort/pagination, cascade of comments on delete. |
| Techniques | EP + BVA (`title` 2/3/200/201, `description` 5000/5001, labels 10/11 and length 0/1/20/21, `storyPoints` −1/0/100/101, `pageSize` 1/100/101); state-transition testing for workflow (valid + invalid transition matrix); pairwise combination for ISS-06 filters; decision table role × operation. |
| Test data | Users: Admin, Member, Viewer, non-member, inactive; one project per scenario; issues of varied type/priority/status/assignee/labels/dueDate; >20 issues for paging. Fresh issue per workflow test (K12). |
| Deliverables | `TC-TT-3-ISS-*` cases, results. |

### 3.2 Negative Testing
| Aspect | Detail |
| ------ | ------ |
| Objective | Verify rejection of invalid input/state/access. |
| Scope | `400` (invalid fields, unknown field/`key`/`status` in PATCH, empty/non-object body, bad `to`, bad `pageSize`/`sort`/filter enums), `401`, `403` (non-member create, non-Admin delete), `404`, `422` (skip, backward, from Done, same status, invalid target). |
| Techniques | Error guessing (wrong types, `10.5`, `"10"`, whitespace-only label, malformed ids/keys expecting no `500`); transition matrix of all (from, to) pairs. |
| Test data | As above. |
| Deliverables | Negative cases mapped to R17–R23. |

### 3.3 Contract Testing
| Aspect | Detail |
| ------ | ------ |
| Objective | Verify schema/status code conformance. |
| Scope | `Issue` fields/types/enums; list envelope `{items,total,page,pageSize}`; `Error` schema; status codes `200/201/204/400/401/403/404/422`. |
| Techniques | Schema validation; spec-vs-story comparison. |
| Test data | Created issues. |
| Deliverables | Contract-gap list (K1–K4: path style, missing `403`/`422`, `dueDate` date vs date-time, optional `description`) for Dev/PO. |

### 3.4 Data Testing
| Aspect | Detail |
| ------ | ------ |
| Objective | Verify persistence, generated values, relationships. |
| Scope | `number` sequence and `key` uniqueness; `reporterId`=caller; `assigneeId` must be a member; `updatedAt` change on PATCH; `resolvedAt` lifecycle; `total` vs filters; deleted issue absent and its comments removed; number behaviour after delete (Q17/A1 — observation). |
| Techniques | Create → read-back; cross-endpoint verification (list vs get); before/after comparison. |
| Test data | Fresh project; comments created for cascade check. |
| Deliverables | Data verification evidence. |

## 4. Test Environment
| Item | Detail |
| ---- | ------ |
| System under test | API (`npm start` / `docker-compose.yml`), MongoDB via `MONGO_URL`. |
| Tool | Playwright API tests in `tests/issues/`. |
| Data setup | `npm run seed` plus per-test projects/issues created through the API (TT-2 endpoints); cleanup via ISS-05/PRJ-06. |
| Secrets | None stored in artifacts. |

## 5. Entry Criteria
- TT-1 and TT-2 smoke checks passed (auth, project create, add member).
- Requirements analysis reviewed; Q1–Q5, Q14 triaged (sorting, dueDate format, paging bounds).
- Seed users for each role/state available.
- Build deployed and identified.

## 6. Exit Criteria
- 100% planned TT-3 cases executed; results documented.
- All Critical/High cases (ISS-01, ISS-04 workflow, ISS-05 authorization, 401) executed.
- No open Critical defects (e.g., invalid transition accepted, `500` on bad id, duplicate `key`).
- AC1–AC29 traced to executed cases.
- Test data cleaned up or documented.

## 7. Risk Analysis
| ID | Description | Prob. | Impact | Level | Mitigation |
| -- | ----------- | ----- | ------ | ----- | ---------- |
| TR-1 | Undefined behaviours: sort direction/priority order, null `dueDate`, invalid `page`, Viewer permissions (Q1–Q4, Q11) | High | High | High | Log as open questions; report as observations; do not invent expected results. |
| TR-2 | OpenAPI inconsistent with story (K1–K4) | High | Medium | High | Story is the source of truth; raise spec fixes. |
| TR-3 | Large combination space for ISS-06 (K9) | High | Medium | High | Pairwise selection plus single-filter cases. |
| TR-4 | Irreversible workflow changes pollute data (K12) | High | Medium | High | Fresh issue per test. |
| TR-5 | Concurrency (`number`, transition `422`) hard to reproduce (K5, A4) | Medium | Medium | Medium | Defer or agree on parallel-request method. |
| TR-6 | Invalid ids/keys cause `500` (K10) | Medium | High | High | Add malformed-id cases; any `500` is a defect. |
| TR-7 | Orphan comments after issue delete (K11) | Medium | High | High | Verify cascade through TT-4 list endpoint. |
| TR-8 | Upstream TT-1/TT-2 defects block execution | Medium | High | High | Run gate checks first. |
