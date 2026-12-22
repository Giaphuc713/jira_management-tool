# Test Cases - TT-3 / ISS-03 - `PATCH /issues/:issueKey` (file 004)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-03_016

- **Test Case ID:** TC_TT3_ISS-03_016
- **Test Case Title:** Unknown key returns 404
- **Preconditions:** Key `<PROJECT_KEY>-9999` does not exist.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<PROJECT_KEY>-9999` as Member with a valid body.
- **Test Data:** Body: {"title":"Valid title"}
- **Expected Result:** 404.
- **Actual Result:** Not executed
- **Source Rule / AC:** R19 / AC13
- **Technique:** Negative

## TC_TT3_ISS-03_017

- **Test Case ID:** TC_TT3_ISS-03_017
- **Test Case Title:** Non-member caller gets 404
- **Preconditions:** Issue exists; caller is `<NON_MEMBER_USER_ID>`.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` as `<NON_MEMBER_USER_ID>` with a valid body.
  2. GET issue as Member to verify it is unchanged.
- **Test Data:** Body: {"title":"Hacked"}
- **Expected Result:** 404; issue unchanged.
- **Actual Result:** Not executed
- **Source Rule / AC:** R19 / AC13
- **Technique:** Negative

## TC_TT3_ISS-03_018

- **Test Case ID:** TC_TT3_ISS-03_018
- **Test Case Title:** Missing, unknown or inactive X-User-Id returns 401
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` without `X-User-Id`.
  2. Send with `<UNKNOWN_USER_ID>`.
  3. Send with `<INACTIVE_USER_ID>`.
- **Test Data:** Body: {"title":"Valid title"}
- **Expected Result:** All return 401; issue unchanged.
- **Actual Result:** Not executed
- **Source Rule / AC:** R16 / AC29
- **Technique:** EP (negative)

## TC_TT3_ISS-03_019

- **Test Case ID:** TC_TT3_ISS-03_019
- **Test Case Title:** Case-insensitive, padded key accepted on update
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/%20<lowercase key>%20` with a valid body.
- **Test Data:** Body: {"title":"Via lowercase"}
- **Expected Result:** 200; the issue is updated.
- **Actual Result:** Not executed
- **Source Rule / AC:** R3,R19 / AC7,AC9
- **Technique:** EP (case/padded-trim)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-03_016 | R19 | AC13 |
| TC_TT3_ISS-03_017 | R19 | AC13 |
| TC_TT3_ISS-03_018 | R16 | AC29 |
| TC_TT3_ISS-03_019 | R3,R19 | AC7,AC9 |
