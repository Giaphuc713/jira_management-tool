# Test Cases - TT-3 / ISS-06 - `GET /projects/:key/issues` (file 003)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-06_011

- **Test Case ID:** TC_TT3_ISS-06_011
- **Test Case Title:** Sort by dueDate
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?sort=dueDate`.
  2. Check order of items with non-null dueDate.
- **Test Data:** sort = dueDate
- **Expected Result:** 200; items with dueDate are ordered consistently. Placement of null dueDate is Q2 open: record, not asserted.
- **Actual Result:** Not executed
- **Source Rule / AC:** R22 / AC25
- **Technique:** EP (valid)

## TC_TT3_ISS-06_012

- **Test Case ID:** TC_TT3_ISS-06_012
- **Test Case Title:** Pagination slices and total stays constant
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?page=2&pageSize=10`.
  2. Send `GET /projects/<PROJECT_KEY>/issues?page=3&pageSize=10`.
  3. Compare items between pages.
- **Test Data:** page 2 and 3, pageSize 10
- **Expected Result:** 200 each; page 2 has 10 items, page 3 has 5 items; no overlap; total = 25; page/pageSize echoed.
- **Actual Result:** Not executed
- **Source Rule / AC:** R23 / AC26
- **Technique:** EP / BVA

## TC_TT3_ISS-06_013

- **Test Case ID:** TC_TT3_ISS-06_013
- **Test Case Title:** pageSize boundaries 1 and 100 accepted
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?pageSize=1`.
  2. Send `GET /projects/<PROJECT_KEY>/issues?pageSize=100`.
- **Test Data:** pageSize = 1 ; 100
- **Expected Result:** Both 200; first has 1 item; second has 25 items (all); pageSize echoed.
- **Actual Result:** Not executed
- **Source Rule / AC:** R23 / AC26
- **Technique:** BVA (min valid, max)

## TC_TT3_ISS-06_014

- **Test Case ID:** TC_TT3_ISS-06_014
- **Test Case Title:** pageSize above 100 is rejected
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?pageSize=101`.
- **Test Data:** pageSize = 101
- **Expected Result:** 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R23 / AC27
- **Technique:** BVA (max+1)

## TC_TT3_ISS-06_015

- **Test Case ID:** TC_TT3_ISS-06_015
- **Test Case Title:** Invalid sort value is rejected
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?sort=title`.
- **Test Data:** sort = title
- **Expected Result:** 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R22,R23 / AC27
- **Technique:** EP (negative)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-06_011 | R22 | AC25 |
| TC_TT3_ISS-06_012 | R23 | AC26 |
| TC_TT3_ISS-06_013 | R23 | AC26 |
| TC_TT3_ISS-06_014 | R23 | AC27 |
| TC_TT3_ISS-06_015 | R22,R23 | AC27 |
