# Test Cases - TT-3 / ISS-06 - `GET /projects/:key/issues` (file 001)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-06_001

- **Test Case ID:** TC_TT3_ISS-06_001
- **Test Case Title:** List without parameters returns defaults, newest first
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues` as Member.
  2. Check envelope fields.
  3. Check order of items by createdAt.
- **Test Data:** No query parameters
- **Expected Result:** 200 `{items,total,page,pageSize}`; page = 1, pageSize = 20, items length = 20, total = 25; newest issue first.
- **Actual Result:** Not executed
- **Source Rule / AC:** R22,R23 / AC23
- **Technique:** Positive

## TC_TT3_ISS-06_002

- **Test Case ID:** TC_TT3_ISS-06_002
- **Test Case Title:** Filter by status
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?status=In Progress`.
  2. Check all items and total.
- **Test Data:** status = In Progress
- **Expected Result:** 200; every item has status In Progress; total equals the count of such issues.
- **Actual Result:** Not executed
- **Source Rule / AC:** R22 / AC24
- **Technique:** EP (valid)

## TC_TT3_ISS-06_003

- **Test Case ID:** TC_TT3_ISS-06_003
- **Test Case Title:** Filter by priority
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?priority=High`.
  2. Check all items and total.
- **Test Data:** priority = High
- **Expected Result:** 200; every item has priority High; total = number of High issues.
- **Actual Result:** Not executed
- **Source Rule / AC:** R22 / AC24
- **Technique:** EP (valid)

## TC_TT3_ISS-06_004

- **Test Case ID:** TC_TT3_ISS-06_004
- **Test Case Title:** Filter by type
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?type=Bug`.
  2. Check all items and total.
- **Test Data:** type = Bug
- **Expected Result:** 200; every item has type Bug; total = number of Bug issues.
- **Actual Result:** Not executed
- **Source Rule / AC:** R22 / AC24
- **Technique:** EP (valid)

## TC_TT3_ISS-06_005

- **Test Case ID:** TC_TT3_ISS-06_005
- **Test Case Title:** Filter by assigneeId
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?assigneeId=<MEMBER_USER_ID>`.
  2. Check all items and total.
- **Test Data:** assigneeId = <MEMBER_USER_ID>
- **Expected Result:** 200; every item has that assigneeId; total reflects filter. (null/unassigned filter: Q6 open.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R22 / AC24
- **Technique:** EP (valid)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-06_001 | R22,R23 | AC23 |
| TC_TT3_ISS-06_002 | R22 | AC24 |
| TC_TT3_ISS-06_003 | R22 | AC24 |
| TC_TT3_ISS-06_004 | R22 | AC24 |
| TC_TT3_ISS-06_005 | R22 | AC24 |
