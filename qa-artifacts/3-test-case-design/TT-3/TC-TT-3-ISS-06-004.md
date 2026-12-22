# Test Cases - TT-3 / ISS-06 - `GET /projects/:key/issues` (file 004)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-06_016

- **Test Case ID:** TC_TT3_ISS-06_016
- **Test Case Title:** Invalid status, priority and type filter values are rejected
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?status=Blocked`.
  2. Send `GET /projects/<PROJECT_KEY>/issues?priority=Urgent`.
  3. Send `GET /projects/<PROJECT_KEY>/issues?type=Epic`.
- **Test Data:** status=Blocked; priority=Urgent; type=Epic
- **Expected Result:** All return 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R23 / AC27
- **Technique:** EP (negative)

## TC_TT3_ISS-06_017

- **Test Case ID:** TC_TT3_ISS-06_017
- **Test Case Title:** Invalid page/pageSize values (observation)
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?pageSize=0`.
  2. Send `GET /projects/<PROJECT_KEY>/issues?pageSize=-1`.
  3. Send `GET /projects/<PROJECT_KEY>/issues?pageSize=abc`.
  4. Send `GET /projects/<PROJECT_KEY>/issues?page=0`.
  5. Send `GET /projects/<PROJECT_KEY>/issues?page=999`.
- **Test Data:** pageSize 0, -1, abc; page 0, 999
- **Expected Result:** Behaviour undefined (Q4/M4): record status and body; no pass/fail. Any 500 is a defect.
- **Actual Result:** Not executed
- **Source Rule / AC:** R23 / AC26,AC27
- **Technique:** BVA / error guessing (open question)

## TC_TT3_ISS-06_018

- **Test Case ID:** TC_TT3_ISS-06_018
- **Test Case Title:** Unknown project returns 404
- **Preconditions:** Project `<UNKNOWN_PROJECT_KEY>` does not exist.
- **Steps to reproduce:**
  1. Send `GET /projects/<UNKNOWN_PROJECT_KEY>/issues` as Member.
- **Test Data:** Unknown project key
- **Expected Result:** 404.
- **Actual Result:** Not executed
- **Source Rule / AC:** R23 / AC28
- **Technique:** Negative

## TC_TT3_ISS-06_019

- **Test Case ID:** TC_TT3_ISS-06_019
- **Test Case Title:** Non-member caller gets 404
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues` as `<NON_MEMBER_USER_ID>`.
- **Test Data:** Caller is not a member
- **Expected Result:** 404.
- **Actual Result:** Not executed
- **Source Rule / AC:** R23 / AC28
- **Technique:** Negative

## TC_TT3_ISS-06_020

- **Test Case ID:** TC_TT3_ISS-06_020
- **Test Case Title:** Missing, unknown or inactive X-User-Id returns 401
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues` without `X-User-Id`.
  2. Send with `<UNKNOWN_USER_ID>`.
  3. Send with `<INACTIVE_USER_ID>`.
- **Test Data:** No valid caller
- **Expected Result:** All return 401.
- **Actual Result:** Not executed
- **Source Rule / AC:** R16 / AC29
- **Technique:** EP (negative)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-06_016 | R23 | AC27 |
| TC_TT3_ISS-06_017 | R23 | AC26,AC27 |
| TC_TT3_ISS-06_018 | R23 | AC28 |
| TC_TT3_ISS-06_019 | R23 | AC28 |
| TC_TT3_ISS-06_020 | R16 | AC29 |
