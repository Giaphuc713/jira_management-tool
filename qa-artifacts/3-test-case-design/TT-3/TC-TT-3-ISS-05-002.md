# Test Cases - TT-3 / ISS-05 - `DELETE /issues/:issueKey` (file 002)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-05_006

- **Test Case ID:** TC_TT3_ISS-05_006
- **Test Case Title:** Non-member caller gets 404
- **Preconditions:** Issue exists; caller is `<NON_MEMBER_USER_ID>`.
- **Steps to reproduce:**
  1. Send `DELETE /issues/<ISSUE_KEY>` as non-member.
  2. GET issue as Member to verify it still exists.
- **Test Data:** Key: <PROJECT_KEY>-1
- **Expected Result:** 404; issue still exists.
- **Actual Result:** Not executed
- **Source Rule / AC:** R21 / AC22
- **Technique:** Negative

## TC_TT3_ISS-05_007

- **Test Case ID:** TC_TT3_ISS-05_007
- **Test Case Title:** Deleting the same issue twice
- **Preconditions:** Issue exists; caller is Admin.
- **Steps to reproduce:**
  1. Send `DELETE /issues/<ISSUE_KEY>` as Admin.
  2. Send `DELETE /issues/<ISSUE_KEY>` again as Admin.
- **Test Data:** Key: <PROJECT_KEY>-1
- **Expected Result:** First 204; second 404 (key unknown).
- **Actual Result:** Not executed
- **Source Rule / AC:** R21 / AC21,AC22
- **Technique:** Positive / Negative

## TC_TT3_ISS-05_008

- **Test Case ID:** TC_TT3_ISS-05_008
- **Test Case Title:** Missing, unknown or inactive X-User-Id returns 401
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `DELETE /issues/<ISSUE_KEY>` without `X-User-Id`.
  2. Send with `<UNKNOWN_USER_ID>`.
  3. Send with `<INACTIVE_USER_ID>`.
  4. GET issue as Member to verify it exists.
- **Test Data:** Key: <PROJECT_KEY>-1
- **Expected Result:** Steps 1-3: 401; issue still exists.
- **Actual Result:** Not executed
- **Source Rule / AC:** R16 / AC29
- **Technique:** EP (negative)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-05_006 | R21 | AC22 |
| TC_TT3_ISS-05_007 | R21 | AC21,AC22 |
| TC_TT3_ISS-05_008 | R16 | AC29 |
