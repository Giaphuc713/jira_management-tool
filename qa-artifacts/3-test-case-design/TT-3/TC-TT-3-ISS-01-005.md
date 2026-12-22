# Test Cases - TT-3 / ISS-01 - `POST /projects/:key/issues` (file 005)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-01_021

- **Test Case ID:** TC_TT3_ISS-01_021
- **Test Case Title:** Non-member caller gets 403
- **Preconditions:** `<NON_MEMBER_USER_ID>` is not a member of `<PROJECT_KEY>`.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` as `<NON_MEMBER_USER_ID>` with a valid body.
  2. Verify the project issue list (as Member) is unchanged.
- **Test Data:** Body: {"type":"Task","title":"Valid title"}
- **Expected Result:** 403; no issue is created.
- **Actual Result:** Not executed
- **Source Rule / AC:** R17 / AC5
- **Technique:** Negative

## TC_TT3_ISS-01_022

- **Test Case ID:** TC_TT3_ISS-01_022
- **Test Case Title:** Missing, unknown or inactive X-User-Id returns 401
- **Preconditions:** Valid body prepared.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` without `X-User-Id`.
  2. Send `POST /projects/<PROJECT_KEY>/issues` with `X-User-Id` = `<UNKNOWN_USER_ID>`.
  3. Send `POST /projects/<PROJECT_KEY>/issues` with `X-User-Id` = `<INACTIVE_USER_ID>`.
- **Test Data:** Body: {"type":"Task","title":"Valid title"}
- **Expected Result:** All three return 401; no issue is created.
- **Actual Result:** Not executed
- **Source Rule / AC:** R16,R17 / AC29
- **Technique:** EP (negative)

## TC_TT3_ISS-01_023

- **Test Case ID:** TC_TT3_ISS-01_023
- **Test Case Title:** Admin and Member creators are both recorded as reporter
- **Preconditions:** Both users are project members.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` as Admin.
  2. Send `POST /projects/<PROJECT_KEY>/issues` as Member.
  3. Compare `reporterId` in both responses.
- **Test Data:** Body: {"type":"Story","title":"Role check"}
- **Expected Result:** Both 201; reporterId equals the calling user in each case. (Viewer: Q11/M1 open, not asserted.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R10,R17 / AC1
- **Technique:** Decision Table (role x create)

## TC_TT3_ISS-01_024

- **Test Case ID:** TC_TT3_ISS-01_024
- **Test Case Title:** All allowed type and priority values are accepted
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with type Story, priority High.
  2. Send `POST /projects/<PROJECT_KEY>/issues` with type Bug, priority Low.
  3. Send `POST /projects/<PROJECT_KEY>/issues` with type Task, priority Medium.
- **Test Data:** type in {Story,Bug,Task}; priority in {High,Low,Medium}
- **Expected Result:** All 201 and the returned type/priority equal the sent values.
- **Actual Result:** Not executed
- **Source Rule / AC:** R4,R8,R17 / AC1
- **Technique:** EP (valid partitions)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-01_021 | R17 | AC5 |
| TC_TT3_ISS-01_022 | R16,R17 | AC29 |
| TC_TT3_ISS-01_023 | R10,R17 | AC1 |
| TC_TT3_ISS-01_024 | R4,R8,R17 | AC1 |
