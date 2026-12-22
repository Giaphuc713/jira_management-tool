# Test Cases - TT-3 / ISS-03 - `PATCH /issues/:issueKey` (file 002)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-03_006

- **Test Case ID:** TC_TT3_ISS-03_006
- **Test Case Title:** Empty body is rejected
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` with `{}`.
- **Test Data:** Body: {}
- **Expected Result:** 400. (`{}` vs unchanged valid fields: A3 open, not asserted.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R19 / AC11
- **Technique:** Negative

## TC_TT3_ISS-03_007

- **Test Case ID:** TC_TT3_ISS-03_007
- **Test Case Title:** Non-object body is rejected
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` with JSON array.
  2. Send `PATCH /issues/<ISSUE_KEY>` with JSON string.
  3. Send `PATCH /issues/<ISSUE_KEY>` with JSON null.
- **Test Data:** Bodies: [] ; "text" ; null
- **Expected Result:** All return 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R19 / AC11
- **Technique:** EP (wrong type)

## TC_TT3_ISS-03_008

- **Test Case ID:** TC_TT3_ISS-03_008
- **Test Case Title:** Title boundaries on update
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` title of 2 chars.
  2. Send title of 3 chars.
  3. Send title of 200 chars.
  4. Send title of 201 chars.
- **Test Data:** titles: "ab"; "abc"; 200 x "a"; 201 x "a"
- **Expected Result:** Step 1: 400. Step 2: 200. Step 3: 200. Step 4: 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R5,R19 / AC12
- **Technique:** BVA (min-1, min, max, max+1)

## TC_TT3_ISS-03_009

- **Test Case ID:** TC_TT3_ISS-03_009
- **Test Case Title:** Invalid title values on update
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` with title = 3 spaces.
  2. Send title = null.
  3. Send title = 123.
- **Test Data:** titles: "   " ; null ; 123
- **Expected Result:** All return 400; title unchanged.
- **Actual Result:** Not executed
- **Source Rule / AC:** R5,R19 / AC12
- **Technique:** EP (empty/whitespace/null/wrong type)

## TC_TT3_ISS-03_010

- **Test Case ID:** TC_TT3_ISS-03_010
- **Test Case Title:** Description boundary on update
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send `PATCH /issues/<ISSUE_KEY>` description of 5000 chars.
  2. Send description of 5001 chars.
- **Test Data:** description: 5000 x "d" ; 5001 x "d"
- **Expected Result:** Step 1: 200. Step 2: 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R6,R19 / AC12
- **Technique:** BVA (max, max+1)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-03_006 | R19 | AC11 |
| TC_TT3_ISS-03_007 | R19 | AC11 |
| TC_TT3_ISS-03_008 | R5,R19 | AC12 |
| TC_TT3_ISS-03_009 | R5,R19 | AC12 |
| TC_TT3_ISS-03_010 | R6,R19 | AC12 |
