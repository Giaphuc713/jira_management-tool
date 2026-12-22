# Test Cases - TT-3 / ISS-01 - `POST /projects/:key/issues` (file 001)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-01_001

- **Test Case ID:** TC_TT3_ISS-01_001
- **Test Case Title:** Create issue with only required fields applies defaults
- **Preconditions:** Caller is `<MEMBER_USER_ID>`; project has no issues.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with body below as Member.
  2. Verify response status and body.
  3. Send `GET /issues/<returned key>` and compare.
- **Test Data:** Body: {"type":"Task","title":"Valid title"}
- **Expected Result:** 201. key = `<PROJECT_KEY>-1`, number = 1, status = To Do, priority = Medium, reporterId = `<MEMBER_USER_ID>`, projectId = project id, assigneeId/storyPoints/dueDate = null. GET returns same data.
- **Actual Result:** Not executed
- **Source Rule / AC:** R1,R2,R3,R7,R8,R9,R10,R12,R13,R17 / AC1
- **Technique:** Positive

## TC_TT3_ISS-01_002

- **Test Case ID:** TC_TT3_ISS-01_002
- **Test Case Title:** Number is highest + 1 and key is unique for consecutive creates
- **Preconditions:** Project already has issues numbered 1 and 2.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` as Member with the body below.
  2. Record `number` and `key`.
  3. Send `POST /projects/<PROJECT_KEY>/issues` again with same body.
  4. Compare both responses.
- **Test Data:** Body: {"type":"Bug","title":"Second issue"}
- **Expected Result:** Both 201. First number = 3, second = 4; keys `<PROJECT_KEY>-3` and `<PROJECT_KEY>-4` are different. (Behaviour after deletion: open question Q17/A1, not asserted.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R2,R3,R17 / AC6
- **Technique:** Positive

## TC_TT3_ISS-01_003

- **Test Case ID:** TC_TT3_ISS-01_003
- **Test Case Title:** Type missing, null or not in allowed list is rejected
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` without `type`.
  2. Send with `type` = null.
  3. Send with `type` = "Epic".
  4. Send with `type` = 123 (wrong type).
- **Test Data:** Body: {"title":"Valid title"} plus variants of type: (absent), null, "Epic", 123
- **Expected Result:** Each step returns 400; no issue is created.
- **Actual Result:** Not executed
- **Source Rule / AC:** R4,R17 / AC2
- **Technique:** EP (negative)

## TC_TT3_ISS-01_004

- **Test Case ID:** TC_TT3_ISS-01_004
- **Test Case Title:** Title missing, null or non-string is rejected
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` without `title`.
  2. Send with `title` = null.
  3. Send with `title` = 12345.
  4. Send with `title` = "" (empty).
- **Test Data:** Body: {"type":"Task"} plus title variants: (absent), null, 12345, ""
- **Expected Result:** Each step returns 400; no issue is created.
- **Actual Result:** Not executed
- **Source Rule / AC:** R5,R17 / AC2
- **Technique:** EP (negative)

## TC_TT3_ISS-01_005

- **Test Case ID:** TC_TT3_ISS-01_005
- **Test Case Title:** Whitespace-only title and title that is too short after trim are rejected
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with `title` = 3 spaces.
  2. Send `POST /projects/<PROJECT_KEY>/issues` with `title` = `  ab  ` (2 chars padded by spaces).
- **Test Data:** Body: {"type":"Task","title":"   "} ; {"type":"Task","title":"  ab  "}
- **Expected Result:** Both return 400 (title is trimmed before length check, R5).
- **Actual Result:** Not executed
- **Source Rule / AC:** R5,R17 / AC2
- **Technique:** EP / BVA (padded-trim)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-01_001 | R1,R2,R3,R7,R8,R9,R10,R12,R13,R17 | AC1 |
| TC_TT3_ISS-01_002 | R2,R3,R17 | AC6 |
| TC_TT3_ISS-01_003 | R4,R17 | AC2 |
| TC_TT3_ISS-01_004 | R5,R17 | AC2 |
| TC_TT3_ISS-01_005 | R5,R17 | AC2 |
