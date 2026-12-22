# Test Cases - TT-3 / ISS-03 - `PATCH /issues/:issueKey` (file 001)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-03_001

- **Test Case ID:** TC_TT3_ISS-03_001
- **Test Case Title:** Update all editable fields
- **Preconditions:** Issue exists with status To Do; caller is Member; `<ADMIN_USER_ID>` is a member.
- **Steps to reproduce:**
  1. Note `updatedAt` of the issue.
  2. Send `PATCH /issues/<ISSUE_KEY>` with body below.
  3. Verify response.
  4. GET the issue and compare.
- **Test Data:** Body: {"title":"Updated title","description":"New desc","type":"Bug","priority":"High","assigneeId":"<ADMIN_USER_ID>","labels":["x"],"storyPoints":5,"dueDate":"2030-02-01T00:00:00Z"}
- **Expected Result:** 200; all fields updated; `updatedAt` changed; key, number, status, reporterId unchanged.
- **Actual Result:** Not executed
- **Source Rule / AC:** R19 / AC9
- **Technique:** Positive

## TC_TT3_ISS-03_002

- **Test Case ID:** TC_TT3_ISS-03_002
- **Test Case Title:** Partial update changes only the sent field
- **Preconditions:** Issue exists with known field values.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` with only title.
  2. Compare all other fields with values before.
- **Test Data:** Body: {"title":"Only title"}
- **Expected Result:** 200; title updated, other fields unchanged, `updatedAt` changed.
- **Actual Result:** Not executed
- **Source Rule / AC:** R19 / AC9
- **Technique:** Positive

## TC_TT3_ISS-03_003

- **Test Case ID:** TC_TT3_ISS-03_003
- **Test Case Title:** Body containing key is rejected
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` with `key` in body.
  2. GET the issue to verify the key is unchanged.
- **Test Data:** Body: {"key":"<PROJECT_KEY>-99"}
- **Expected Result:** 400; key unchanged.
- **Actual Result:** Not executed
- **Source Rule / AC:** R3,R19 / AC10
- **Technique:** Negative

## TC_TT3_ISS-03_004

- **Test Case ID:** TC_TT3_ISS-03_004
- **Test Case Title:** Body containing unknown field is rejected
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` with unknown field `foo`.
- **Test Data:** Body: {"foo":"bar"}
- **Expected Result:** 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R19 / AC10
- **Technique:** Negative

## TC_TT3_ISS-03_005

- **Test Case ID:** TC_TT3_ISS-03_005
- **Test Case Title:** Body containing status is rejected
- **Preconditions:** Issue exists with status To Do.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` with `status` = "In Progress".
  2. GET the issue and verify status.
- **Test Data:** Body: {"status":"In Progress"}
- **Expected Result:** 400; status remains To Do (changes only via transitions).
- **Actual Result:** Not executed
- **Source Rule / AC:** R7,R19 / AC10
- **Technique:** Negative

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-03_001 | R19 | AC9 |
| TC_TT3_ISS-03_002 | R19 | AC9 |
| TC_TT3_ISS-03_003 | R3,R19 | AC10 |
| TC_TT3_ISS-03_004 | R19 | AC10 |
| TC_TT3_ISS-03_005 | R7,R19 | AC10 |
