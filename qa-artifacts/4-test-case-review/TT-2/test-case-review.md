# Test Case Review — TT-2: Projects & Membership (part 1: PRJ-01 gaps, plus review)

Sources: `0-stories/TT-2.md`, `1-requirements-analysis/TT-2/requirements-analysis.md`, `3-test-case-design/TT-2/*` (82 existing test cases).
Additional test cases for PRJ-04 are in `test-case-review-PRJ-04.md` (split to respect the 5-case-per-file limit).

## 1. Traceability: Acceptance Criteria / Rule → Test Cases

| AC | Rule | Existing Test Cases | Verdict |
| -- | ---- | ------------------- | ------- |
| AC1 | R1–R4, R6, R8 | PRJ-01_001–_003, _006, _007, _015, _016, _019, _020, _022 | Covered; **gap:** `description` trimming (R4) |
| AC2 | R1, R3, R4, R9 | PRJ-01_004, _005, _008–_014, _017, _018, _021 | Covered; **gap:** wrong data types, trim-then-length boundary for `name` |
| AC3 | R9 | PRJ-01_023 | Covered |
| AC4 | R2, R9 | PRJ-01_024, _025 | Covered |
| AC5 / R16 | R16 | PRJ-01_026–_028, PRJ-02_004–_006, PRJ-03_007–_009, PRJ-04_015–_017, PRJ-05_009–_011, PRJ-06_009–_011 | Covered on every endpoint |
| AC6 | R10 | PRJ-02_001, _003 | Covered |
| AC7 | R10 | PRJ-02_002 | Covered |
| AC8 | R10, R16 | PRJ-02_004–_006 | Covered |
| AC9 | R7, R11 | PRJ-03_001–_004 | Covered |
| AC10 | R11 | PRJ-03_005, _006 | Covered |
| AC11 | R5, R12 | PRJ-04_001–_003, _014 | Covered; **gap:** `role` omitted → default `Member` (R5) |
| AC12 | R5, R13 | PRJ-04_004–_008 | Covered; **gap:** well-formed but non-existent `userId`, wrong data types |
| AC13 | R13 | PRJ-04_009 | Covered |
| AC14 | R13 | PRJ-04_010–_013 | Covered (role × operation decision table complete) |
| AC15 | R14 | PRJ-05_001, _002, _008 | Covered |
| AC16 | R14 | PRJ-05_003–_007 | Covered |
| AC17 | R15 | PRJ-06_001–_008 | Covered |

## 2. Correctness / Conflict Check

- IDs map to the right rule (e.g. `PRJ-04` → R12/R13). No test case contradicts a documented rule.
- `TC_TT2_PRJ-01_018` (whitespace-only name → 400) is derived from "trimmed, 3–100" (assumption A7 documented) — consistent with R3.
- `TC_TT2_PRJ-04_012` notes Q1 but asserts `404`, which matches R13 (caller not a member → 404).
- No conflicts found.

## 3. Re-applied Techniques → Missing Test Cases

| Technique | Finding |
| --------- | ------- |
| Per Rule | R4 (description *trimmed*) and R5 (role *default Member*) have no test. |
| EP | Invalid **data types** (number/array instead of string) for `key`, `name`, `description`, `userId`, `role` are not covered; well-formed-but-non-existent `userId` not covered. |
| BVA | `name` boundary 3 is tested on raw length only; padded `"  ab  "` (2 after trim) is not tested. |
| Decision Table | Role × operation and header × endpoint are complete. |
| Positive / Negative | Balanced. |

Additional test cases required: **6** → 3 here (PRJ-01), 3 in `test-case-review-PRJ-04.md`.
All use seeded data only; project keys are random letters and are deleted afterwards via PRJ-06 (same convention as existing cases).

---

## TC_TT2_PRJ-01_029

- **Test Case ID:** TC_TT2_PRJ-01_029
- **Test Case Title:** Non-string `key`, `name` and `description` are rejected
- **Preconditions:** `<ADMIN_USER_ID>` is an active seeded user; `<KEY_5>` is a free random 5-letter key.
- **Step to reproduces:**
  1. Send `POST <BASE_URL>/projects` as `<ADMIN_USER_ID>` with `{"key": 12345, "name": "Type Key"}`; check status.
  2. Send `{"key": "<KEY_5>", "name": 12345}`; check status.
  3. Send `{"key": "<KEY_5>", "name": "Type Desc", "description": 12345}`; check status.
  4. Send `GET <BASE_URL>/projects` as `<ADMIN_USER_ID>` and check no project `<KEY_5>` exists.
- **Test Data:** `key` = 12345; `name` = 12345; `description` = 12345.
- **Expected Result:** Steps 1–3 return `400`; no project is created.
- **Actual Result:** Not executed.
- **Technical applied:** EP (invalid data type partition), Negative.
- **Reason for missing test cases:** Existing cases cover empty, whitespace, null and missing values, but never a wrong type; the type partition may be handled differently (e.g. coerced or `500`).
- **Source Rule:** R1, R3, R4, R9 / AC2

## TC_TT2_PRJ-01_030

- **Test Case ID:** TC_TT2_PRJ-01_030
- **Test Case Title:** Name that is 2 characters after trimming is rejected
- **Preconditions:** `<ADMIN_USER_ID>` active; `<KEY_5>` free.
- **Step to reproduces:**
  1. Send `POST <BASE_URL>/projects` as `<ADMIN_USER_ID>` with body from Test Data.
  2. Check status and error body.
- **Test Data:** `{"key": "<KEY_5>", "name": "  ab  "}` (6 raw characters, 2 after trim).
- **Expected Result:** `400`; the length rule 3–100 is applied after trimming (R3).
- **Actual Result:** Not executed.
- **Technical applied:** BVA (min−1 combined with trimming), Negative.
- **Reason for missing test cases:** `_014` tests `"ab"` and `_019` tests a padded *valid* name, but nothing proves the length is measured after trim (a raw-length check would wrongly accept this).
- **Source Rule:** R3 / AC2

## TC_TT2_PRJ-01_031

- **Test Case ID:** TC_TT2_PRJ-01_031
- **Test Case Title:** Description padded with spaces is stored trimmed
- **Preconditions:** `<ADMIN_USER_ID>` active; `<KEY_5>` free.
- **Step to reproduces:**
  1. Send `POST <BASE_URL>/projects` as `<ADMIN_USER_ID>` with body from Test Data.
  2. Check status and `description` in the response.
  3. Send `GET <BASE_URL>/projects/<KEY_5>` as `<ADMIN_USER_ID>` and check the stored `description`.
- **Test Data:** `{"key": "<KEY_5>", "name": "Desc Trim", "description": "   some text   "}`
- **Expected Result:** `201`; `description` is `"some text"` in both responses.
- **Actual Result:** Not executed.
- **Technical applied:** Per Rule (R4 "trimmed"), EP (padded partition), Positive.
- **Reason for missing test cases:** Trimming is tested for `key` (_007) and `name` (_019) but not for `description`.
- **Source Rule:** R4 / AC1

---

## Requirement Traceability Matrix (RTM)

| Test Case ID | Rule | AC | Technique |
| ------------ | ---- | -- | --------- |
| TC_TT2_PRJ-01_029 | R1, R3, R4, R9 | AC2 | EP (type), Negative |
| TC_TT2_PRJ-01_030 | R3 | AC2 | BVA, Negative |
| TC_TT2_PRJ-01_031 | R4 | AC1 | Per Rule, EP, Positive |
