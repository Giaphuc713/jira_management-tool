# Test Cases - TT-3 / ISS-05 - `DELETE /issues/:issueKey` (file 001)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-05_001

- **Test Case ID:** TC_TT3_ISS-05_001
- **Test Case Title:** Admin deletes an issue
- **Preconditions:** Issue exists; caller is Admin.
- **Steps to reproduce:**
  1. Send `DELETE /issues/<ISSUE_KEY>` as `<ADMIN_USER_ID>`.
  2. Send `GET /issues/<ISSUE_KEY>` as Member.
  3. Send `GET /projects/<PROJECT_KEY>/issues` and look for the key.
- **Test Data:** Key: <PROJECT_KEY>-1
- **Expected Result:** Delete returns 204 (no body). GET returns 404. List does not contain the issue.
- **Actual Result:** Not executed
- **Source Rule / AC:** R21 / AC21
- **Technique:** Positive

## TC_TT3_ISS-05_002

- **Test Case ID:** TC_TT3_ISS-05_002
- **Test Case Title:** Deleting an issue deletes its comments
- **Preconditions:** Issue has 2 comments (created via TT-4 comment endpoint).
- **Steps to reproduce:**
  1. List the issue comments as Member (2 expected).
  2. Send `DELETE /issues/<ISSUE_KEY>` as Admin.
  3. List the issue comments again via the TT-4 comments endpoint.
- **Test Data:** Issue with 2 comments
- **Expected Result:** Delete returns 204. Comment list no longer returns the comments (issue not found or empty; no orphan comments remain).
- **Actual Result:** Not executed
- **Source Rule / AC:** R21 / AC21
- **Technique:** Positive / Data

## TC_TT3_ISS-05_003

- **Test Case ID:** TC_TT3_ISS-05_003
- **Test Case Title:** Member cannot delete
- **Preconditions:** Issue exists; caller is Member.
- **Steps to reproduce:**
  1. Send `DELETE /issues/<ISSUE_KEY>` as `<MEMBER_USER_ID>`.
  2. GET the issue to verify it still exists.
- **Test Data:** Key: <PROJECT_KEY>-1
- **Expected Result:** 403; issue still exists.
- **Actual Result:** Not executed
- **Source Rule / AC:** R21 / AC22
- **Technique:** Decision Table (role x delete)

## TC_TT3_ISS-05_004

- **Test Case ID:** TC_TT3_ISS-05_004
- **Test Case Title:** Viewer cannot delete
- **Preconditions:** Issue exists; caller is Viewer.
- **Steps to reproduce:**
  1. Send `DELETE /issues/<ISSUE_KEY>` as `<VIEWER_USER_ID>`.
  2. GET the issue to verify it still exists.
- **Test Data:** Key: <PROJECT_KEY>-1
- **Expected Result:** 403; issue still exists.
- **Actual Result:** Not executed
- **Source Rule / AC:** R21 / AC22
- **Technique:** Decision Table (role x delete)

## TC_TT3_ISS-05_005

- **Test Case ID:** TC_TT3_ISS-05_005
- **Test Case Title:** Unknown key returns 404
- **Preconditions:** Key `<PROJECT_KEY>-9999` does not exist.
- **Steps to reproduce:**
  1. Send `DELETE /issues/<PROJECT_KEY>-9999` as Admin.
- **Test Data:** Key: <PROJECT_KEY>-9999
- **Expected Result:** 404.
- **Actual Result:** Not executed
- **Source Rule / AC:** R21 / AC22
- **Technique:** Negative

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-05_001 | R21 | AC21 |
| TC_TT3_ISS-05_002 | R21 | AC21 |
| TC_TT3_ISS-05_003 | R21 | AC22 |
| TC_TT3_ISS-05_004 | R21 | AC22 |
| TC_TT3_ISS-05_005 | R21 | AC22 |
