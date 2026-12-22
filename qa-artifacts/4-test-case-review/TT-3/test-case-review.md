# Test Case Review — TT-3: Issues & Workflow

Sources: `0-stories/TT-3.md`, `1-requirements-analysis/TT-3/requirements-analysis.md`, `3-test-case-design/TT-3/*` (92 existing test cases).

## 1. Traceability: Acceptance Criteria / Rule → Test Cases

| AC | Rule | Existing Test Cases | Verdict |
| -- | ---- | ------------------- | ------- |
| AC1 | R1–R3, R7, R10, R17 | ISS-01_001 (defaults, server-set fields), _023 | Covered |
| AC2 | R4, R5, R17 | ISS-01_003–_007, _024 | Covered |
| AC3 | R6, R8, R11–R13, R17 | ISS-01_008–_017 | Covered; **gap:** wrong data types for `description`, `labels`, `storyPoints` |
| AC4 | R9, R17 | ISS-01_018, _019 | Covered |
| AC5 | R17 | ISS-01_020 (404), _021 (403) | Covered |
| AC6 | R2 | ISS-01_002 | Covered |
| AC7 | R3, R18 | ISS-02_001, _002 | Covered |
| AC8 | R18 | ISS-02_003, _004, _006 | Covered |
| AC9 | R19 | ISS-03_001, _002, _019 | Covered |
| AC10 | R19 | ISS-03_003, _004, _005 | Covered (single offending field only) — **gap:** valid + forbidden field combined |
| AC11 | R19 | ISS-03_006, _007 | Covered |
| AC12 | R4–R13, R19 | ISS-03_008–_015 | Covered; **gap:** wrong data types on update |
| AC13 | R19 | ISS-03_016, _017 | Covered |
| AC14 | R15, R20 | ISS-04_001, _002 | Covered |
| AC15 | R14, R20 | ISS-04_003 | Covered |
| AC16 | R14 | ISS-04_004 | Covered (reset-to-null not reachable; Done has no exit) |
| AC17 | R20 | ISS-04_009–_012 | Covered |
| AC18 | R15, R20 | ISS-04_005–_008 | Covered |
| AC19 | R20 | — | Not testable deterministically with a single client (needs concurrency); noted, no test proposed |
| AC20 | R20 | ISS-04_013, _014 | Covered |
| AC21 | R21 | ISS-05_001, _002 | Covered |
| AC22 | R21 | ISS-05_003–_007 | Covered |
| AC23 | R22, R23 | ISS-06_001 | Covered |
| AC24 | R22 | ISS-06_002–_008 | Covered |
| AC25 | R22 | ISS-06_009–_011 | Covered |
| AC26 | R23 | ISS-06_012, _013 | Covered |
| AC27 | R23 | ISS-06_014–_017 | Covered |
| AC28 | R23 | ISS-06_018, _019 | Covered |
| AC29 / R16 | R16 | ISS-01_022, ISS-02_005, ISS-03_018, ISS-04_015, ISS-05_008, ISS-06_020 | Covered on all six endpoints |

(Exact ID↔AC mapping was checked at title / expected-result level for each file; no conflicting expected result was found.)

## 2. Correctness / Conflict Check

- IDs map to the right rules (`ISS-04` → R15/R20, etc.). No expected result contradicts the documented status codes.
- `ISS-04_008` expects `422` for an invalid target status — matches R20 ("invalid target status … → 422").
- `ISS-01_021` (non-member → 403) vs `ISS-02/03/04/05` (non-member → 404) matches the story (ISS-01 differs by design).
- `ISS-01_023` does not assert Viewer behaviour (open question Q11) — correct, not specified.
- No conflicts found.

## 3. Re-applied Techniques → Missing Test Cases

| Technique | Finding |
| --------- | ------- |
| Per Rule | All rules traced (see table). |
| EP | Invalid **types** for `description`, `labels` (non-array / non-string items), `storyPoints` (numeric string) are not covered on POST or PATCH. |
| BVA | All documented boundaries (title 3/200, description 5000, labels 10/20, storyPoints 0/100, pageSize 1/100) covered for POST and PATCH. |
| Decision Table | PATCH with *valid + forbidden/unknown field* in the same body (conditions combine) is not covered. Role × operation, transition matrix are complete. |
| Positive / Negative | Balanced. |

Additional test cases required: **3**.

---

## TC_TT3_ISS-01_025

- **Test Case ID:** TC_TT3_ISS-01_025
- **Test Case Title:** Wrong data types for `description`, `labels` and `storyPoints` are rejected on create
- **Preconditions:** Project `<PROJECT_KEY>` exists; caller `<MEMBER_USER_ID>` is a member.
- **Step to reproduces:**
  1. Send `POST <BASE_URL>/projects/<PROJECT_KEY>/issues` as `<MEMBER_USER_ID>` with `{"type":"Task","title":"Valid title","description":12345}`; check status.
  2. Repeat with `"labels": "backend"` (string instead of array); check status.
  3. Repeat with `"labels": [123]` (non-string item); check status.
  4. Repeat with `"storyPoints": "5"` (string); check status.
- **Test Data:** description = 12345; labels = "backend"; labels = [123]; storyPoints = "5".
- **Expected Result:** All four return `400`; no issue is created.
- **Actual Result:** Not executed.
- **Technical applied:** EP (invalid data type partition), Negative.
- **Reason for missing test cases:** Existing cases cover value/length boundaries (_009–_015) but only `storyPoints` 10.5, never a wrong type; type errors may be coerced or return `500`.
- **Source Rule:** R6, R11, R12, R17 / AC3

## TC_TT3_ISS-03_020

- **Test Case ID:** TC_TT3_ISS-03_020
- **Test Case Title:** Wrong data types on update are rejected and the issue is unchanged
- **Preconditions:** Issue `<PROJECT_KEY>-1` exists; caller `<MEMBER_USER_ID>` is a member; note current `description`, `labels`, `storyPoints`.
- **Step to reproduces:**
  1. Send `PATCH <BASE_URL>/issues/<ISSUE_KEY>` as `<MEMBER_USER_ID>` with `{"description": 12345}`; check status.
  2. Send `{"labels": "backend"}`; check status.
  3. Send `{"storyPoints": "5"}`; check status.
  4. `GET <BASE_URL>/issues/<ISSUE_KEY>` and compare the three fields with the noted values.
- **Test Data:** description = 12345; labels = "backend"; storyPoints = "5".
- **Expected Result:** Steps 1–3 return `400`; step 4 shows no change.
- **Actual Result:** Not executed.
- **Technical applied:** EP (invalid data type partition), Negative.
- **Reason for missing test cases:** ISS-03_009 covers wrong types for `title` only; other editable fields are tested for limits, not types.
- **Source Rule:** R6, R11, R12, R19 / AC12

## TC_TT3_ISS-03_021

- **Test Case ID:** TC_TT3_ISS-03_021
- **Test Case Title:** Valid field combined with `key`, `status` or an unknown field is rejected as a whole
- **Preconditions:** Issue `<PROJECT_KEY>-1` exists; caller `<MEMBER_USER_ID>` is a member; note the current `title`.
- **Step to reproduces:**
  1. Send `PATCH <BASE_URL>/issues/<ISSUE_KEY>` as `<MEMBER_USER_ID>` with `{"title":"Combo title","key":"<PROJECT_KEY>-99"}`; check status.
  2. Send `{"title":"Combo title","status":"In Progress"}`; check status.
  3. Send `{"title":"Combo title","foo":"bar"}`; check status.
  4. `GET <BASE_URL>/issues/<ISSUE_KEY>` and check `title`, `key` and `status` are unchanged.
- **Test Data:** `title` = "Combo title" combined with `key` / `status` / `foo`.
- **Expected Result:** Steps 1–3 return `400`; step 4 shows nothing was applied (the valid `title` is not saved).
- **Actual Result:** Not executed.
- **Technical applied:** Decision Table (valid-field × forbidden-field), Negative.
- **Reason for missing test cases:** ISS-03_003/_004/_005 send the forbidden field alone; the outcome when it is combined with an editable field (partial update risk) is not verified.
- **Source Rule:** R19 / AC10

---

## Requirement Traceability Matrix (RTM)

| Test Case ID | Rule | AC | Technique |
| ------------ | ---- | -- | --------- |
| TC_TT3_ISS-01_025 | R6, R11, R12, R17 | AC3 | EP (type), Negative |
| TC_TT3_ISS-03_020 | R6, R11, R12, R19 | AC12 | EP (type), Negative |
| TC_TT3_ISS-03_021 | R19 | AC10 | Decision Table, Negative |
