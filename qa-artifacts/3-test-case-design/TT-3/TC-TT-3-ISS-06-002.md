# Test Cases - TT-3 / ISS-06 - `GET /projects/:key/issues` (file 002)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-06_006

- **Test Case ID:** TC_TT3_ISS-06_006
- **Test Case Title:** Filter by label
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?label=backend` where some issues carry that label.
  2. Check all items and total.
- **Test Data:** label = backend
- **Expected Result:** 200; every item contains label `backend`; total reflects filter. (Case/multiple labels: Q7 open.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R22 / AC24
- **Technique:** EP (valid)

## TC_TT3_ISS-06_007

- **Test Case ID:** TC_TT3_ISS-06_007
- **Test Case Title:** Combined filters
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?status=To Do&priority=Medium`.
  2. Send `GET /projects/<PROJECT_KEY>/issues?type=Task&assigneeId=<MEMBER_USER_ID>&priority=High`.
  3. Verify items against the data set.
- **Test Data:** Two filter combinations
- **Expected Result:** 200 each; every item satisfies all given filters; total matches the number of such issues.
- **Actual Result:** Not executed
- **Source Rule / AC:** R22 / AC24
- **Technique:** Decision Table (filter combinations)

## TC_TT3_ISS-06_008

- **Test Case ID:** TC_TT3_ISS-06_008
- **Test Case Title:** Filter matching nothing returns empty page
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?label=<LABEL_NOT_USED>`.
- **Test Data:** label = <LABEL_NOT_USED>
- **Expected Result:** 200; items = []; total = 0.
- **Actual Result:** Not executed
- **Source Rule / AC:** R22,R23 / AC24
- **Technique:** EP (empty result)

## TC_TT3_ISS-06_009

- **Test Case ID:** TC_TT3_ISS-06_009
- **Test Case Title:** Sort by createdAt
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?sort=createdAt`.
  2. Check order of items.
- **Test Data:** sort = createdAt
- **Expected Result:** 200; items ordered by createdAt consistently (record direction; direction/order param is Q1/A5 open, not asserted).
- **Actual Result:** Not executed
- **Source Rule / AC:** R22 / AC25
- **Technique:** EP (valid)

## TC_TT3_ISS-06_010

- **Test Case ID:** TC_TT3_ISS-06_010
- **Test Case Title:** Sort by priority
- **Preconditions:** Project has 25 issues with varied type/priority/status/assignee/labels/dueDate (created via ISS-01 and transitions).
- **Steps to reproduce:**
  1. Send `GET /projects/<PROJECT_KEY>/issues?sort=priority`.
  2. Check order of items.
- **Test Data:** sort = priority
- **Expected Result:** 200; items grouped by priority consistently. Priority rank (High>Medium>Low vs alphabetical) is Q1 open: record, not asserted.
- **Actual Result:** Not executed
- **Source Rule / AC:** R22 / AC25
- **Technique:** EP (valid)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-06_006 | R22 | AC24 |
| TC_TT3_ISS-06_007 | R22 | AC24 |
| TC_TT3_ISS-06_008 | R22,R23 | AC24 |
| TC_TT3_ISS-06_009 | R22 | AC25 |
| TC_TT3_ISS-06_010 | R22 | AC25 |
