# Test Cases - TT-3 / ISS-01 - `POST /projects/:key/issues` (file 004)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-01_016

- **Test Case ID:** TC_TT3_ISS-01_016
- **Test Case Title:** Valid dueDate is accepted and stored
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with dueDate as ISO date-time.
  2. Check returned `dueDate`.
- **Test Data:** dueDate: "2030-01-31T00:00:00Z"
- **Expected Result:** 201; dueDate returned for the same instant. (Date-only value and past dates: Q3 open, not asserted.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R13,R17 / AC3
- **Technique:** EP (valid)

## TC_TT3_ISS-01_017

- **Test Case ID:** TC_TT3_ISS-01_017
- **Test Case Title:** Invalid dueDate is rejected
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with dueDate = "not-a-date".
  2. Send `POST /projects/<PROJECT_KEY>/issues` with dueDate = 12345.
- **Test Data:** dueDate: "not-a-date" ; 12345
- **Expected Result:** Both return 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R13,R17 / AC3
- **Technique:** EP (negative)

## TC_TT3_ISS-01_018

- **Test Case ID:** TC_TT3_ISS-01_018
- **Test Case Title:** Valid project member as assignee is accepted
- **Preconditions:** `<MEMBER_USER_ID>` is a project member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` as Admin with assigneeId = `<MEMBER_USER_ID>`.
  2. Check returned `assigneeId`.
- **Test Data:** assigneeId: "<MEMBER_USER_ID>"
- **Expected Result:** 201; assigneeId = `<MEMBER_USER_ID>`.
- **Actual Result:** Not executed
- **Source Rule / AC:** R9,R17 / AC1,AC4
- **Technique:** EP (valid)

## TC_TT3_ISS-01_019

- **Test Case ID:** TC_TT3_ISS-01_019
- **Test Case Title:** Malformed or non-member assigneeId is rejected
- **Preconditions:** `<NON_MEMBER_USER_ID>` is not a project member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with assigneeId = "not-an-id" (malformed).
  2. Send `POST /projects/<PROJECT_KEY>/issues` with assigneeId = `<NON_MEMBER_USER_ID>`.
- **Test Data:** assigneeId: "not-an-id" ; "<NON_MEMBER_USER_ID>"
- **Expected Result:** Both return 400. (Inactive/non-existent user: Q5 open, not asserted.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R9,R17 / AC4
- **Technique:** EP (negative)

## TC_TT3_ISS-01_020

- **Test Case ID:** TC_TT3_ISS-01_020
- **Test Case Title:** Unknown project returns 404
- **Preconditions:** Project key `<UNKNOWN_PROJECT_KEY>` does not exist.
- **Steps to reproduce:**
  1. Send `POST /projects/<UNKNOWN_PROJECT_KEY>/issues` as Member with a valid body.
- **Test Data:** Body: {"type":"Task","title":"Valid title"}
- **Expected Result:** 404; no issue is created.
- **Actual Result:** Not executed
- **Source Rule / AC:** R17 / AC5
- **Technique:** Negative

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-01_016 | R13,R17 | AC3 |
| TC_TT3_ISS-01_017 | R13,R17 | AC3 |
| TC_TT3_ISS-01_018 | R9,R17 | AC1,AC4 |
| TC_TT3_ISS-01_019 | R9,R17 | AC4 |
| TC_TT3_ISS-01_020 | R17 | AC5 |
