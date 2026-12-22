# Test Case Review — TT-4: Comments

Sources: `0-stories/TT-4.md`, `1-requirements-analysis/TT-4/requirements-analysis.md`, `3-test-case-design/TT-4/*` (35 existing test cases).

## 1. Traceability: Acceptance Criteria / Rule → Test Cases

| AC | Rule | Existing Test Cases | Verdict |
| -- | ---- | ------------------- | ------- |
| AC1 | R1–R4, R6 | CMT-01_001, _002, _003 | Covered |
| AC2 | R3, R6 | CMT-01_006, _007, _008 | Covered; **gap:** non-string `body` on POST |
| AC3 | R3, R6 | CMT-01_003, _004, _010 | Covered; **gap:** length boundary measured after trim |
| AC4 | R6 | CMT-01_009 | Covered |
| AC5 | R5, R6 | CMT-01_005, _011 | Covered |
| AC6 | R7 | CMT-02_001 | Covered |
| AC7 | R7 | CMT-02_002 | Covered |
| AC8 | R5, R7 | CMT-02_003, _004 | Covered |
| AC9 | R8 | CMT-03_001, _003, _004, _010 | Covered |
| AC10 | R8 | CMT-03_002 | Covered |
| AC11 | R3, R8 | CMT-03_005–_009 | Covered |
| AC12 | R8 | CMT-03_011, _012 | Covered |
| AC13 | R9 | CMT-04_001 | Covered |
| AC14 | R9, R10 | CMT-04_002–_005; R10: CMT-01_012, CMT-02_005, CMT-03_013 | Covered; **gap:** repeated delete |
| R10 (401) | R10 | CMT-01_012, CMT-02_005, CMT-03_013, CMT-04_005 | Covered on all four endpoints |

## 2. Correctness / Conflict Check

- IDs map to the right rules; no expected result contradicts the stories.
- `CMT-03_012` (malformed id) accepts `400` or `404` consistent with R8 ("`404` / `400`"); `CMT-04_004` expects `400` consistent with R9.
- No conflicts found.

## 3. Re-applied Techniques → Missing Test Cases

| Technique | Finding |
| --------- | ------- |
| Per Rule | R1–R10 traced. |
| EP | `body` wrong type (number / null / array) is tested only for PATCH (CMT-03_007), not for POST. |
| BVA | 1 / 2000 / 2001 / 0 tested on raw length. Boundary after trimming (2000 chars + padding, 2001 chars + padding) not tested. |
| Decision Table | Author × operation (PATCH/DELETE) complete; 401 on all endpoints. |
| Positive / Negative | Balanced; deleting a comment twice is not tested. |

Additional test cases required: **3**.

---

## TC_TT4_CMT-01_013

- **Test Case ID:** TC_TT4_CMT-01_013
- **Test Case Title:** Non-string `body` is rejected on create
- **Preconditions:** Active user `<AUTHOR_USER_ID>`; issue `<ISSUE_KEY>` exists.
- **Step to reproduces:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY>/comments` as `<AUTHOR_USER_ID>` with `{ "body": 12345 }`; check status.
  2. Repeat with `{ "body": null }`; check status.
  3. Repeat with `{ "body": ["text"] }`; check status.
  4. `GET <BASE_URL>/issues/<ISSUE_KEY>/comments` and compare the comment count with the count before.
- **Test Data:** `body` = 12345; null; ["text"].
- **Expected Result:** All three return `400`; no comment created.
- **Actual Result:** Not executed.
- **Technical applied:** EP (invalid data type, null), Negative.
- **Reason for missing test cases:** `_006`–`_008` cover missing, empty and whitespace; wrong type on POST is only covered for PATCH (CMT-03_007).
- **Source Rule:** R3, R6 / AC2

## TC_TT4_CMT-01_014

- **Test Case ID:** TC_TT4_CMT-01_014
- **Test Case Title:** Body length boundary is measured after trimming
- **Preconditions:** Active user `<AUTHOR_USER_ID>`; issue `<ISSUE_KEY>` exists.
- **Step to reproduces:**
  1. Send `POST <BASE_URL>/issues/<ISSUE_KEY>/comments` with body = 5 spaces + 2000 x "a" + 5 spaces; check status and returned `body` length.
  2. Send the same request with body = 5 spaces + 2001 x "a" + 5 spaces; check status.
- **Test Data:** `{ "body": "     <2000 x 'a'>     " }` and `{ "body": "     <2001 x 'a'>     " }`.
- **Expected Result:** Step 1: `201`, stored `body` has 2000 characters. Step 2: `400`.
- **Actual Result:** Not executed.
- **Technical applied:** BVA (max / max+1 combined with trim).
- **Reason for missing test cases:** `_003`/`_004` test raw 2000/2001, `_010` tests a short padded body; nothing proves the max is applied to the trimmed value (R3 "1–2000 characters, trimmed").
- **Source Rule:** R3 / AC3

## TC_TT4_CMT-04_006

- **Test Case ID:** TC_TT4_CMT-04_006
- **Test Case Title:** Deleting an already deleted comment returns 404
- **Preconditions:** Comment `<COMMENT_ID>` exists, authored by `<AUTHOR_USER_ID>`.
- **Step to reproduces:**
  1. Send `DELETE <BASE_URL>/comments/<COMMENT_ID>` as `<AUTHOR_USER_ID>`; check `204`.
  2. Send the same `DELETE` again; check status and error body.
- **Test Data:** None.
- **Expected Result:** Step 1: `204`. Step 2: `404` (comment not found).
- **Actual Result:** Not executed.
- **Technical applied:** Positive/Negative sequence (state transition), Per Rule (R9 not-found).
- **Reason for missing test cases:** `_003` deletes a never-existing id; the "existed, then removed" state is not covered (same scenario exists for issues in ISS-05_007).
- **Source Rule:** R9 / AC14

---

## Requirement Traceability Matrix (RTM)

| Test Case ID | Rule | AC | Technique |
| ------------ | ---- | -- | --------- |
| TC_TT4_CMT-01_013 | R3, R6 | AC2 | EP (type), Negative |
| TC_TT4_CMT-01_014 | R3 | AC3 | BVA |
| TC_TT4_CMT-04_006 | R9 | AC14 | State/Negative |
