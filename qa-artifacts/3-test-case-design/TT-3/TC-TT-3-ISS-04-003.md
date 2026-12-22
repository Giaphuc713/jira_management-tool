# Test Cases - TT-3 / ISS-04 - `POST /issues/:issueKey/transitions` (file 003)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-04_011

- **Test Case ID:** TC_TT3_ISS-04_011
- **Test Case Title:** to that is not a string is rejected
- **Preconditions:** Fresh issue in To Do.
- **Steps to reproduce:**
  1. Send to = 123.
  2. Send to = null.
  3. Send to = ["In Progress"].
- **Test Data:** to: 123 ; null ; ["In Progress"]
- **Expected Result:** All return 400; status unchanged.
- **Actual Result:** Not executed
- **Source Rule / AC:** R20 / AC17
- **Technique:** EP (wrong type)

## TC_TT3_ISS-04_012

- **Test Case ID:** TC_TT3_ISS-04_012
- **Test Case Title:** Non-object body is rejected
- **Preconditions:** Fresh issue in To Do.
- **Steps to reproduce:**
  1. Send JSON array body.
  2. Send JSON null body.
- **Test Data:** Bodies: [] ; null
- **Expected Result:** Both return 400 (body is not exactly one string field `to`).
- **Actual Result:** Not executed
- **Source Rule / AC:** R20 / AC17
- **Technique:** EP (wrong type)

## TC_TT3_ISS-04_013

- **Test Case ID:** TC_TT3_ISS-04_013
- **Test Case Title:** Unknown key returns 404
- **Preconditions:** Key `<PROJECT_KEY>-9999` does not exist.
- **Steps to reproduce:**
  1. Send `POST /issues/<PROJECT_KEY>-9999/transitions` as Member.
- **Test Data:** Body: {"to":"In Progress"}
- **Expected Result:** 404.
- **Actual Result:** Not executed
- **Source Rule / AC:** R20 / AC20
- **Technique:** Negative

## TC_TT3_ISS-04_014

- **Test Case ID:** TC_TT3_ISS-04_014
- **Test Case Title:** Non-member caller gets 404
- **Preconditions:** Fresh issue in To Do; caller is `<NON_MEMBER_USER_ID>`.
- **Steps to reproduce:**
  1. Send `POST /issues/<ISSUE_KEY>/transitions` as non-member.
  2. GET issue as Member and verify status.
- **Test Data:** Body: {"to":"In Progress"}
- **Expected Result:** 404; status unchanged.
- **Actual Result:** Not executed
- **Source Rule / AC:** R20 / AC20
- **Technique:** Negative

## TC_TT3_ISS-04_015

- **Test Case ID:** TC_TT3_ISS-04_015
- **Test Case Title:** Missing, unknown or inactive X-User-Id returns 401
- **Preconditions:** Fresh issue in To Do.
- **Steps to reproduce:**
  1. Send `POST /issues/<ISSUE_KEY>/transitions` without `X-User-Id`.
  2. Send with `<UNKNOWN_USER_ID>`.
  3. Send with `<INACTIVE_USER_ID>`.
- **Test Data:** Body: {"to":"In Progress"}
- **Expected Result:** All return 401; status unchanged.
- **Actual Result:** Not executed
- **Source Rule / AC:** R16 / AC29
- **Technique:** EP (negative)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-04_011 | R20 | AC17 |
| TC_TT3_ISS-04_012 | R20 | AC17 |
| TC_TT3_ISS-04_013 | R20 | AC20 |
| TC_TT3_ISS-04_014 | R20 | AC20 |
| TC_TT3_ISS-04_015 | R16 | AC29 |
