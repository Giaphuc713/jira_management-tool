# Test Cases - TT-3 / ISS-04 - `POST /issues/:issueKey/transitions` (file 001)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-04_001

- **Test Case ID:** TC_TT3_ISS-04_001
- **Test Case Title:** To Do to In Progress
- **Preconditions:** Fresh issue in To Do (resolvedAt null).
- **Steps to reproduce:**
  1. Send `POST /issues/<ISSUE_KEY>/transitions` as Member with body below.
  2. Verify response.
- **Test Data:** Body: {"to":"In Progress"}
- **Expected Result:** 200; status = In Progress; resolvedAt = null.
- **Actual Result:** Not executed
- **Source Rule / AC:** R14,R15,R20 / AC14
- **Technique:** State transition (valid)

## TC_TT3_ISS-04_002

- **Test Case ID:** TC_TT3_ISS-04_002
- **Test Case Title:** In Progress to In Review
- **Preconditions:** Fresh issue moved to In Progress.
- **Steps to reproduce:**
  1. Send `POST /issues/<ISSUE_KEY>/transitions` with body below.
  2. Verify response.
- **Test Data:** Body: {"to":"In Review"}
- **Expected Result:** 200; status = In Review; resolvedAt = null.
- **Actual Result:** Not executed
- **Source Rule / AC:** R14,R15,R20 / AC14
- **Technique:** State transition (valid)

## TC_TT3_ISS-04_003

- **Test Case ID:** TC_TT3_ISS-04_003
- **Test Case Title:** In Review to Done sets resolvedAt
- **Preconditions:** Fresh issue moved to In Review.
- **Steps to reproduce:**
  1. Send `POST /issues/<ISSUE_KEY>/transitions` with body below.
  2. Verify status and resolvedAt.
  3. GET the issue and compare.
- **Test Data:** Body: {"to":"Done"}
- **Expected Result:** 200; status = Done; resolvedAt = current time (not null). GET shows same values.
- **Actual Result:** Not executed
- **Source Rule / AC:** R14,R15,R20 / AC15
- **Technique:** State transition (valid)

## TC_TT3_ISS-04_004

- **Test Case ID:** TC_TT3_ISS-04_004
- **Test Case Title:** Done has no outgoing transition
- **Preconditions:** Issue in Done with resolvedAt set.
- **Steps to reproduce:**
  1. Send `POST /issues/<ISSUE_KEY>/transitions` with to = To Do.
  2. Send to = In Progress.
  3. Send to = In Review.
  4. GET the issue.
- **Test Data:** to: "To Do"; "In Progress"; "In Review"
- **Expected Result:** Steps 1-3: 422. GET: status still Done. (resolvedAt reset wording: Q15 open, not asserted.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R14,R15,R20 / AC16,AC18
- **Technique:** State transition (invalid)

## TC_TT3_ISS-04_005

- **Test Case ID:** TC_TT3_ISS-04_005
- **Test Case Title:** Skipping a step is rejected
- **Preconditions:** Three fresh issues: A in To Do, B in To Do, C in In Progress.
- **Steps to reproduce:**
  1. Send to = In Review on A.
  2. Send to = Done on B.
  3. Send to = Done on C.
  4. GET A, B, C and verify status.
- **Test Data:** A: To Do->In Review; B: To Do->Done; C: In Progress->Done
- **Expected Result:** Steps 1-3: 422; statuses unchanged (To Do, To Do, In Progress).
- **Actual Result:** Not executed
- **Source Rule / AC:** R15,R20 / AC18
- **Technique:** Decision Table (from x to)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-04_001 | R14,R15,R20 | AC14 |
| TC_TT3_ISS-04_002 | R14,R15,R20 | AC14 |
| TC_TT3_ISS-04_003 | R14,R15,R20 | AC15 |
| TC_TT3_ISS-04_004 | R14,R15,R20 | AC16,AC18 |
| TC_TT3_ISS-04_005 | R15,R20 | AC18 |
