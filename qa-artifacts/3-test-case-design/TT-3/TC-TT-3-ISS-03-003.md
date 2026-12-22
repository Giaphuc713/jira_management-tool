# Test Cases - TT-3 / ISS-03 - `PATCH /issues/:issueKey` (file 003)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-03_011

- **Test Case ID:** TC_TT3_ISS-03_011
- **Test Case Title:** Labels limits on update
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` with 10 labels.
  2. Send 11 labels.
  3. Send a label of length 0.
  4. Send a label of length 21.
- **Test Data:** labels: 10 items; 11 items; [""]; [21 x "x"]
- **Expected Result:** Step 1: 200. Steps 2-4: 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R11,R19 / AC12
- **Technique:** BVA

## TC_TT3_ISS-03_012

- **Test Case ID:** TC_TT3_ISS-03_012
- **Test Case Title:** storyPoints boundaries on update
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` storyPoints = -1.
  2. Send 0.
  3. Send 100.
  4. Send 101.
  5. Send 10.5.
- **Test Data:** storyPoints: -1; 0; 100; 101; 10.5
- **Expected Result:** -1: 400; 0: 200; 100: 200; 101: 400; 10.5: 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R12,R19 / AC12
- **Technique:** BVA (min-1, min, max, max+1), EP

## TC_TT3_ISS-03_013

- **Test Case ID:** TC_TT3_ISS-03_013
- **Test Case Title:** Invalid type and priority on update
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` with type = "Epic".
  2. Send priority = "Urgent".
- **Test Data:** type: "Epic" ; priority: "Urgent"
- **Expected Result:** Both return 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R4,R8,R19 / AC12
- **Technique:** EP (negative)

## TC_TT3_ISS-03_014

- **Test Case ID:** TC_TT3_ISS-03_014
- **Test Case Title:** dueDate on update: valid, null and invalid
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` dueDate = valid ISO date-time.
  2. Send dueDate = null.
  3. Send dueDate = "not-a-date".
- **Test Data:** dueDate: "2030-01-31T00:00:00Z" ; null ; "not-a-date"
- **Expected Result:** Step 1: 200; step 2: 200 with dueDate null; step 3: 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R13,R19 / AC9,AC12
- **Technique:** EP

## TC_TT3_ISS-03_015

- **Test Case ID:** TC_TT3_ISS-03_015
- **Test Case Title:** assigneeId on update
- **Preconditions:** `<MEMBER_USER_ID>` is a member; `<NON_MEMBER_USER_ID>` is not.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` assigneeId = `<MEMBER_USER_ID>`.
  2. Send assigneeId = null.
  3. Send assigneeId = `<NON_MEMBER_USER_ID>`.
  4. Send assigneeId = "not-an-id".
- **Test Data:** assigneeId values as listed
- **Expected Result:** Step 1: 200; step 2: 200 (null); steps 3-4: 400. (Later removal of assignee: Q9 open.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R9,R19 / AC9,AC12
- **Technique:** EP

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-03_011 | R11,R19 | AC12 |
| TC_TT3_ISS-03_012 | R12,R19 | AC12 |
| TC_TT3_ISS-03_013 | R4,R8,R19 | AC12 |
| TC_TT3_ISS-03_014 | R13,R19 | AC9,AC12 |
| TC_TT3_ISS-03_015 | R9,R19 | AC9,AC12 |
