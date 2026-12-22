# Test Summary Report — TT-3: Issues & Workflow

**Project:** Mock API Services (REST API, Node/Express + MongoDB) — TT-3 Issues & Workflow (ISS-01..ISS-06) **Build/Version:** git `a054cf2` (main)
**Environment:** http://localhost:3000/api, Docker (app + mongo:7), data from `npm run seed` **Test period:** 2026-12-11
**Prepared by:** QA (qaadmin) **Date:** 2026-12-11

Sources: requirements analysis, test plan, 92 test cases, 92 execution logs, 7 bug reports for TT-3.

## 1. Counts per Status

| Status  | Count | Percentage |
| ------- | ----- | ---------- |
| Passed  | 84    | 91.3%      |
| Failed  | 8     | 8.7%       |
| Blocked | 0     | 0%         |
| Not Run | 0     | 0%         |
| Total   | 92    | 100%       |

Per feature:

| Feature | Total | Passed | Failed | Failed test cases |
| ------- | ----- | ------ | ------ | ----------------- |
| ISS-01 Create | 24 | 21 | 3 | ISS-01_004, _017, _019 |
| ISS-02 Get | 6 | 6 | 0 | — |
| ISS-03 Update | 19 | 16 | 3 | ISS-03_005, _009, _015 |
| ISS-04 Transitions | 15 | 15 | 0 | — |
| ISS-05 Delete | 8 | 7 | 1 | ISS-05_002 |
| ISS-06 List | 20 | 19 | 1 | ISS-06_006 |

## 2. AC Coverage & Pass Rate

| AC ID | Test Cases ID | Bug ID | Result |
| ----- | ------------- | ------ | ------ |
| AC1 | ISS-01_001, _023 | — | Pass |
| AC2 | ISS-01_003–_007, _024 | Bug_TT-3_ISS_002 (ISS-01_004) | **Fail** |
| AC3 | ISS-01_008–_017 | Bug_TT-3_ISS_003 (ISS-01_017) | **Fail** |
| AC4 | ISS-01_018, _019 | Bug_TT-3_ISS_004 (ISS-01_019) | **Fail** |
| AC5 | ISS-01_020, _021 | — | Pass |
| AC6 | ISS-01_002 | — | Pass |
| AC7 | ISS-02_001, _002 | — | Pass |
| AC8 | ISS-02_003, _004, _006 | — | Pass |
| AC9 | ISS-03_001, _002, _019 | — | Pass |
| AC10 | ISS-03_003, _004, _005 | Bug_TT-3_ISS_005 (ISS-03_005) | **Fail** |
| AC11 | ISS-03_006, _007 | — | Pass |
| AC12 | ISS-03_008–_015 | Bug_TT-3_ISS_006 (03_009), Bug_TT-3_ISS_007 (03_015) | **Fail** |
| AC13 | ISS-03_016, _017 | — | Pass |
| AC14 | ISS-04_001, _002 | — | Pass |
| AC15 | ISS-04_003 | — | Pass |
| AC16 | ISS-04_004 | — | Pass |
| AC17 | ISS-04_009–_012 | — | Pass |
| AC18 | ISS-04_005–_008 | — | Pass |
| AC19 | — (concurrency; not deterministically testable, A4/M7) | — | Not covered |
| AC20 | ISS-04_013, _014 | — | Pass |
| AC21 | ISS-05_001, _002 | **No bug filed** (ISS-05_002) | **Fail** |
| AC22 | ISS-05_003–_007 | — | Pass |
| AC23 | ISS-06_001 | — | Pass |
| AC24 | ISS-06_002–_008 | Bug_TT-3_ISS_001 (ISS-06_006) | **Fail** |
| AC25 | ISS-06_009–_011 | — | Pass |
| AC26 | ISS-06_012, _013 | — | Pass |
| AC27 | ISS-06_014–_017 | — | Pass |
| AC28 | ISS-06_018, _019 | — | Pass |
| AC29 | ISS-01_022, ISS-02_005, ISS-03_018, ISS-04_015, ISS-05_008, ISS-06_020 | — | Pass |

Result by AC: 20 Pass, 8 Fail, 1 Not covered.

- AC coverage = ACs with test cases / Total ACs = 28 / 29 = **96.6%** (AC19 excluded by agreement in the test plan).
- Pass rate = Passed / (Passed + Failed) = 84 / (84 + 8) = **91.3%**

## 3. Open Bugs by Severity

All 7 filed bugs are open (no fix/retest recorded). The bug reports use Major/Minor; mapped here as Major → High, Minor → Low. No bug was rated Critical or Medium.

| Severity | Count | Bug IDs |
| -------- | ----- | ------- |
| Critical | 0 | — |
| High (Major) | 4 | Bug_TT-3_ISS_005 (PATCH accepts `status`, bypasses workflow; priority High), Bug_TT-3_ISS_001 (`label` filter returns nothing), Bug_TT-3_ISS_004 (create accepts non-member assignee), Bug_TT-3_ISS_007 (update accepts non-member assignee) |
| Medium | 0 | — |
| Low (Minor) | 3 | Bug_TT-3_ISS_002 (numeric `title` coerced on create), Bug_TT-3_ISS_003 (numeric `dueDate` accepted on create), Bug_TT-3_ISS_006 (numeric `title` coerced on update) |

**Not yet logged:** TC_TT3_ISS-05_002 failed (after deleting an issue with 2 comments, `GET /issues/:key/comments` returned `[]` *before* the delete was verified, so the cascade cannot be judged). The same symptom (comment list empty) appears in TT-4 (TC_TT4_CMT-02_001). It looks like a defect in the comment list endpoint, not in the cascade. It needs a bug report and triage. Severity is not assigned.

Notes for triage:
- Bug_TT-3_ISS_004 and _007: the fixture user (…8418) is a Viewer, so first confirm whether Viewers may be assignees (open question Q11). The reports say this too.
- Bug_TT-3_ISS_002, _003, _006 are the same root cause: Mongoose casts types silently and there is no type validation.

## 4. Exit Criteria

| Criterion | Actual | Met / Not Met |
| --------- | ------ | ------------- |
| 100% planned TT-3 cases executed; results documented | 92 / 92 executed, 0 blocked, logs for all | Met |
| All Critical/High cases (ISS-01, ISS-04 workflow, ISS-05 authorization, 401) executed | All executed; 3 ISS-01 fails, 0 ISS-04 fails, 1 ISS-05 fail (not auth), 401 all pass | Met |
| No open Critical defects (e.g. invalid transition accepted, `500` on bad id, duplicate `key`) | 0 rated Critical; no 500s. But Bug_TT-3_ISS_005 lets `status` change outside the workflow (skip/backward possible via PATCH), which is close to the plan's "invalid transition accepted" example, and is rated Major/High | Met on rating; **at risk** — recommend re-rating to Critical |
| AC1–AC29 traced to executed cases | 28 / 29 traced; AC19 not testable (concurrency) | Not Met (known, accepted in test plan) |
| Test data cleaned up or documented | Fixtures (one project per case) are created via API and recorded in the logs; no cleanup run is recorded | Not Met (documented only) |
| (Quality) All executed cases pass | 84 / 92 (91.3%) | Not Met |

## 5. Release Recommendation

**Decision:** No-Go

**Rationale:** Execution is complete (92/92) and the core workflow (ISS-04, all 15 cases) and the authorization and 401 checks are stable. However, 8 cases fail and 4 High defects remain open. They include a workflow bypass (`status` through PATCH), a broken documented filter (`label`), and a business-rule hole (assignee need not be a project member) on both create and update. The cascade-delete case (AC21) is unresolved and has no bug filed.

**Remaining risks:**
- Status can be changed through PATCH, so workflow rules and `resolvedAt` are not guaranteed (Bug_TT-3_ISS_005).
- Label filtering cannot be used; the cause is a wrong field name, `filter.label` instead of `filter.labels`, in `src/routes/issues.js` (Bug_TT-3_ISS_001).
- Issues can be assigned to non-members; this also depends on the Viewer rule (Q11).
- Comment list empty / cascade delete unverified; possible orphan comments (plan risk TR-7), which also affects TT-4.
- Silent type coercion for `title` and `dueDate` (data quality only).
- AC19 (concurrent transitions) and open questions Q1–Q4, Q11 (sort direction, null `dueDate`, invalid paging, Viewer permissions) are not verified, so behaviour there is unconfirmed.
- Spec gaps K1–K4 (OpenAPI path style, missing 403/422, `dueDate` format) remain open.

**Conditions to be met (to move to Conditional Go / Go):**
1. Fix and retest Bug_TT-3_ISS_005 and Bug_TT-3_ISS_001 (ISS-03_005, ISS-06_006).
2. Confirm the Viewer-as-assignee rule with PO. Then fix Bug_TT-3_ISS_004 and _007, or correct the test case fixtures.
3. Log and triage the ISS-05_002 failure. Fix the comment list endpoint (shared with TT-4 CMT-02_001) and re-run to prove the comments cascade on delete.
4. Minor type-validation bugs (_002, _003, _006) may ship with a documented waiver if PO accepts.
5. Run a regression of all TT-3 cases on the fixed build; target pass rate 100% (AC19 excepted) and zero open High/Critical bugs.
