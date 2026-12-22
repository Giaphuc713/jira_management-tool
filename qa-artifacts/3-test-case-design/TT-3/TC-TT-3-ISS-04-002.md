# Test Cases - TT-3 / ISS-04 - `POST /issues/:issueKey/transitions` (file 002)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-04_006

- **Test Case ID:** TC_TT3_ISS-04_006
- **Test Case Title:** Backward transitions are rejected
- **Preconditions:** Fresh issues: A in In Progress, B in In Review, C in In Review.
- **Steps to reproduce:**
  1. Send to = To Do on A.
  2. Send to = In Progress on B.
  3. Send to = To Do on C.
  4. GET A, B, C and verify status.
- **Test Data:** A: In Progress->To Do; B: In Review->In Progress; C: In Review->To Do
- **Expected Result:** Steps 1-3: 422; statuses unchanged.
- **Actual Result:** Not executed
- **Source Rule / AC:** R15,R20 / AC18
- **Technique:** Decision Table (from x to)

## TC_TT3_ISS-04_007

- **Test Case ID:** TC_TT3_ISS-04_007
- **Test Case Title:** Transition to the same status is rejected
- **Preconditions:** Fresh issues: A in To Do, B in In Progress.
- **Steps to reproduce:**
  1. Send to = To Do on A.
  2. Send to = In Progress on B.
- **Test Data:** A: To Do->To Do; B: In Progress->In Progress
- **Expected Result:** Both return 422; statuses unchanged.
- **Actual Result:** Not executed
- **Source Rule / AC:** R15,R20 / AC18
- **Technique:** Decision Table (from x to)

## TC_TT3_ISS-04_008

- **Test Case ID:** TC_TT3_ISS-04_008
- **Test Case Title:** Invalid target status value is rejected with 422
- **Preconditions:** Fresh issue in To Do.
- **Steps to reproduce:**
  1. Send to = "Closed".
  2. Send to = "" (empty string).
- **Test Data:** to: "Closed" ; ""
- **Expected Result:** Both return 422 (invalid `to` value per AC18); status unchanged. (Casing/whitespace of valid names: Q14 open, not asserted.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R20 / AC18
- **Technique:** EP (negative)

## TC_TT3_ISS-04_009

- **Test Case ID:** TC_TT3_ISS-04_009
- **Test Case Title:** Body without to is rejected
- **Preconditions:** Fresh issue in To Do.
- **Steps to reproduce:**
  1. Send `POST /issues/<ISSUE_KEY>/transitions` with `{}`.
  2. Send body with only another field `status`.
- **Test Data:** Bodies: {} ; {"status":"In Progress"}
- **Expected Result:** Both return 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R20 / AC17
- **Technique:** EP (negative)

## TC_TT3_ISS-04_010

- **Test Case ID:** TC_TT3_ISS-04_010
- **Test Case Title:** Body with extra field is rejected
- **Preconditions:** Fresh issue in To Do.
- **Steps to reproduce:**
  1. Send `POST /issues/<ISSUE_KEY>/transitions` with to plus an extra field.
- **Test Data:** Body: {"to":"In Progress","foo":"bar"}
- **Expected Result:** 400; status unchanged.
- **Actual Result:** Not executed
- **Source Rule / AC:** R20 / AC17
- **Technique:** Negative

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-04_006 | R15,R20 | AC18 |
| TC_TT3_ISS-04_007 | R15,R20 | AC18 |
| TC_TT3_ISS-04_008 | R20 | AC18 |
| TC_TT3_ISS-04_009 | R20 | AC17 |
| TC_TT3_ISS-04_010 | R20 | AC17 |
