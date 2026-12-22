# Test Cases - TT-3 / ISS-02 - `GET /issues/:issueKey` (file 002)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-02_006

- **Test Case ID:** TC_TT3_ISS-02_006
- **Test Case Title:** Malformed issue key does not cause a server error (observation)
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send GET with key `WEB-0`.
  2. Send GET with key `abc`.
  3. Send GET with key `WEB-99999999999999999999`.
- **Test Data:** Keys: WEB-0; abc; WEB-99999999999999999999
- **Expected Result:** No expected status is defined (Q16). Record status codes; any 500 is a defect (TR-6). No pass/fail on 400 vs 404.
- **Actual Result:** Not executed
- **Source Rule / AC:** R3 / AC8
- **Technique:** Error guessing

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-02_006 | R3 | AC8 |
