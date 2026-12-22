# Test Case Review — TT-1: Users & Authentication

Sources: `0-stories/TT-1.md`, `1-requirements-analysis/TT-1/requirements-analysis.md`, `3-test-case-design/TT-1/*` (20 existing test cases).

## 1. Traceability: Acceptance Criteria / Rule → Test Cases

| AC | Rule | Existing Test Cases | Verdict |
| -- | ---- | ------------------- | ------- |
| AC1 | R5 | TC_TT1_SYS-01_001 | Covered |
| AC2 | R5 | TC_TT1_SYS-01_002, _003, _004 | Covered (active / unknown / inactive) |
| AC3 | R7 | TC_TT1_USR-01_002, _007 | Covered (2 endpoints) |
| AC4 | R7 | TC_TT1_USR-01_003, _008 | Covered |
| AC5 | R7 | TC_TT1_USR-01_004, _009 | Covered |
| AC6 | R6 | TC_TT1_USR-01_001, _006 | Covered |
| AC7 | R8 | TC_TT1_USR-02_001 | Covered |
| AC8 | R1–R4 | TC_TT1_USR-02_002, _003, _004 | Covered (data checks on seeded data) |
| AC9 | R9 | TC_TT1_USR-02_005, _006, _007 | Covered |
| AC10 | R7, R9 | TC_TT1_USR-01_005 | Covered |

## 2. Correctness / Conflict Check

- Test case IDs map to the correct requirement (`SYS-01` → R5, `USR-01` → R6/R7, `USR-02` → R8/R9). No test case conflicts with a documented rule.
- Expected results for 401 do not assert `error.code`/`message` text (Q6) — consistent with the rules.
- Note: `TC_TT1_USR-02_001` deliberately does not assert whether inactive users are listed (Q7) — correct, the story does not say.
- Observation (not a defect): file `TC-TT-1-USR-02-001.md` holds _001–_005 and `-002.md` _006–_007; all within the 5-case limit.

## 3. Re-applied Techniques → Missing Test Cases

| Technique | Result |
| --------- | ------ |
| Per Rule / Positive–Negative | R5–R9 fully covered. |
| EP on `X-User-Id` (absent / valid / unknown / inactive) | Covered. **Not covered:** empty-string and malformed (non-ObjectId) values — partitions of "unknown" caller. |
| BVA | No numeric/length boundary on an input in this story (only seeded data, covered by USR-02_003). |
| Decision Table (header state × endpoint) | Covered by USR-01_001–_009. |

Additional test cases required: **1** (below).

---

## TC_TT1_USR-01_010

- **Test Case ID:** TC_TT1_USR-01_010
- **Test Case Title:** Malformed or empty `X-User-Id` is rejected with 401 (not 500)
- **Preconditions:** API running; seed data loaded.
- **Step to reproduces:**
  1. Send `GET <BASE_URL>/users` with header `X-User-Id: not-an-object-id`.
  2. Record the status code and body.
  3. Send `GET <BASE_URL>/users` with header `X-User-Id:` (empty value).
  4. Record the status code and body.
- **Test Data:** `X-User-Id` = `not-an-object-id`; `X-User-Id` = `` (empty).
- **Expected Result:** Both responses are `401` with an `Error`-schema body; never `500` and no user list returned (R7: a caller that is not a valid active user → 401; see Q4/Q5 for confirmation).
- **Actual Result:** Not executed.
- **Technical applied:** EP (invalid-format and empty partitions of `X-User-Id`), Negative.
- **Reason for missing test cases:** Existing cases cover only *absent*, *well-formed unknown* and *inactive*. A non-ObjectId value is a different input partition that may raise a cast error (risk K3) rather than the specified 401.
- **Source Rule:** R7 / AC3, AC4

---

## Requirement Traceability Matrix (RTM)

| Test Case ID (additional) | Rule | AC | Technique |
| ------------------------- | ---- | -- | --------- |
| TC_TT1_USR-01_010 | R7 | AC3, AC4 | EP, Negative |

| Rule | Existing TCs | Additional TCs |
| ---- | ------------ | -------------- |
| R1–R4 | USR-02_002–_004 | — |
| R5 | SYS-01_001–_004 | — |
| R6 | USR-01_001, _006 | — |
| R7 | USR-01_002–_005, _007–_009 | USR-01_010 |
| R8 | USR-02_001 | — |
| R9 | USR-02_005–_007 | — |
