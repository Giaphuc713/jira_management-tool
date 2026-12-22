# Test Plan — TT-4: Comments

## 1. Introduction

### 1.1 Purpose
Define how CMT-01..CMT-04 (create, list, edit, delete comments) are tested.

### 1.2 Project Overview
REST API (Node/Express + MongoDB). Comments belong to an issue; the author is the caller; only the author may edit or delete. TT-4 sits at the end of the dependency chain user → project → issue → comment.

### 1.3 References
- `qa-artifacts/0-stories/TT-4.md`
- `qa-artifacts/1-requirements-analysis/TT-4/requirements-analysis.md`
- `openapi.yaml` (known gaps: wrong `CommentId` pattern, numbering mismatch, missing `400`/`403` — K1–K4)

### 1.4 Testing Objectives
- Verify AC1–AC14 and rules R1–R10.
- Verify `body` validation (1–2000, trimmed, whitespace-only rejected).
- Verify oldest-first listing and author-only edit/delete.
- Verify no `500` for invalid ids/keys.

## 2. Scope

### 2.1 In Scope
| ID | Feature | ACs |
| -- | ------- | --- |
| CMT-01 | `POST /issues/:issueKey/comments` | AC1–AC5 |
| CMT-02 | `GET /issues/:issueKey/comments` | AC6–AC8 |
| CMT-03 | `PATCH /comments/:id` | AC9–AC12 |
| CMT-04 | `DELETE /comments/:id` | AC13–AC14 |
| All | `401` | R10 |

### 2.2 Out of Scope
- Non-member and Viewer permissions on create/list (Q2, Q3, M1, M2) — no rule; observation only.
- Admin override of author-only rule (Q4), edit history, rate limiting, sanitisation (M4–M6).
- Pagination (Q9), tie-breaker ordering (Q10).
- Cascade on project delete (verified only through TT-2/TT-3 plans if team agrees).

## 3. Test Approach

### 3.1 Functional Testing
| Aspect | Detail |
| ------ | ------ |
| Objective | Verify business rules and acceptance criteria. |
| Scope | Create (author/issue/timestamps), list order and empty list, author edit updates `body` and `updatedAt`, author delete removes comment, `:issueKey` case/space-insensitivity, comments removed with their issue (ISS-05). |
| Techniques | BVA on `body` (0/1/2000/2001 chars, whitespace-only); EP on caller (author / other user); state verification via list. |
| Test data | Users: author, other member, inactive; project, issue, ≥2 comments created via API with distinct creation times. |
| Deliverables | `TC-TT-4-CMT-*` cases, results. |

### 3.2 Negative Testing
| Aspect | Detail |
| ------ | ------ |
| Objective | Verify rejection paths. |
| Scope | `400` (missing/empty/whitespace/oversize/non-string body, missing or malformed request body, invalid id on DELETE), `401`, `403` (non-author PATCH/DELETE), `404` (unknown issue key / comment). |
| Techniques | Error guessing (null body, array, number, tabs/newlines as whitespace, extra fields on PATCH — observation); decision table caller × operation. |
| Test data | As above. |
| Deliverables | Negative cases mapped to R6–R10. |

### 3.3 Contract Testing
| Aspect | Detail |
| ------ | ------ |
| Objective | Verify schema and status codes. |
| Scope | `Comment` fields (`issueId`, `authorId`, `body`, timestamps), list array, `204` empty body, `Error` schema. |
| Techniques | Schema validation; spec-vs-story comparison. |
| Test data | Created comments. |
| Deliverables | Contract-gap list (K1 `CommentId` pattern, K2 numbering, K3/K4 missing codes, Q1 `400` vs `404` for invalid id). Story is the reference. |

### 3.4 Data Testing
| Aspect | Detail |
| ------ | ------ |
| Objective | Verify persistence and relationships. |
| Scope | `authorId` = caller, `issueId` = issue; `body` trimmed; `updatedAt` after edit; deleted comment absent from list; comments of a deleted issue gone (K7). |
| Techniques | Create → read-back; before/after comparison; cross-endpoint verification. |
| Test data | Fresh issue per scenario. |
| Deliverables | Data verification evidence. |

## 4. Test Environment
| Item | Detail |
| ---- | ------ |
| System under test | API (`npm start` / `docker-compose.yml`), MongoDB via `MONGO_URL`. |
| Tool | Playwright API tests in `tests/comments/`. |
| Data setup | `npm run seed` plus project/issue/comment creation via API; cleanup via delete endpoints. |
| Secrets | None stored in artifacts. |

## 5. Entry Criteria
- TT-1, TT-2, TT-3 gates passed (auth, project, issue create/delete).
- Requirements analysis reviewed; Q1 (`400` vs `404`) triaged.
- Seed users for author, second user and inactive user available.
- Build deployed and identified.

## 6. Exit Criteria
- 100% planned TT-4 cases executed; results documented.
- All Critical/High cases (CMT-01, author-only enforcement, 401) executed.
- No open Critical defects (e.g., non-author can edit/delete, `500` on invalid id).
- AC1–AC14 traced to executed cases.
- Test data cleaned up or documented.

## 7. Risk Analysis
| ID | Description | Prob. | Impact | Level | Mitigation |
| -- | ----------- | ----- | ------ | ----- | ---------- |
| TR-1 | Undefined permission model for non-members/Viewers/Admin (Q2–Q4, M1) | High | Medium | High | Log as open questions; report observed behaviour only. |
| TR-2 | Story ambiguity `404`/`400` for invalid `:id` (Q1, A2) | High | Medium | High | Execute and report actual status; request decision from BA. |
| TR-3 | OpenAPI inconsistent (K1–K4) | High | Medium | High | Story is source of truth; raise spec fixes. |
| TR-4 | Invalid `:id` yields `500` (K5) | Medium | High | High | Malformed-id cases; any `500` is a defect. |
| TR-5 | Authorization bypass on edit/delete (K6) | Low | High | Medium | Non-author cases for both PATCH and DELETE. |
| TR-6 | Ordering test flaky if comments share `createdAt` (Q10) | Medium | Low | Low | Insert with delay between comments. |
| TR-7 | Deep setup chain: upstream failure blocks TT-4 (K8) | Medium | High | High | Run upstream gates first; reuse fixtures. |
