# Test Cases - TT-3 / ISS-01 - `POST /projects/:key/issues` (file 002)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-01_006

- **Test Case ID:** TC_TT3_ISS-01_006
- **Test Case Title:** Title boundaries 3 and 200 characters are accepted; padded title is trimmed
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with title of 3 chars.
  2. Send `POST /projects/<PROJECT_KEY>/issues` with title of 200 chars.
  3. Send `POST /projects/<PROJECT_KEY>/issues` with title `  abc  `.
  4. Check the returned `title` values.
- **Test Data:** titles: "abc"; 200 x "a"; "  abc  "
- **Expected Result:** All 201. Third response has title `abc` (trimmed). 200-char title returned unchanged.
- **Actual Result:** Not executed
- **Source Rule / AC:** R5,R17 / AC1,AC2
- **Technique:** BVA (min, max), padded-trim

## TC_TT3_ISS-01_007

- **Test Case ID:** TC_TT3_ISS-01_007
- **Test Case Title:** Title boundaries 2 and 201 characters are rejected
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with title of 2 chars.
  2. Send `POST /projects/<PROJECT_KEY>/issues` with title of 201 chars.
- **Test Data:** titles: "ab"; 201 x "a"
- **Expected Result:** Both return 400 (min-1 and max+1).
- **Actual Result:** Not executed
- **Source Rule / AC:** R5,R17 / AC2
- **Technique:** BVA (min-1, max+1)

## TC_TT3_ISS-01_008

- **Test Case ID:** TC_TT3_ISS-01_008
- **Test Case Title:** Invalid priority values are rejected
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with `priority` = "Urgent".
  2. Send with `priority` = "" (empty).
  3. Send with `priority` = 5 (wrong type).
- **Test Data:** Body: {"type":"Task","title":"Valid title","priority":<value>}
- **Expected Result:** Each returns 400.
- **Actual Result:** Not executed
- **Source Rule / AC:** R8,R17 / AC3
- **Technique:** EP (negative)

## TC_TT3_ISS-01_009

- **Test Case ID:** TC_TT3_ISS-01_009
- **Test Case Title:** Description boundary 5000 accepted, 5001 rejected
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with description of 5000 chars.
  2. Send `POST /projects/<PROJECT_KEY>/issues` with description of 5001 chars.
- **Test Data:** description: 5000 x "d" ; 5001 x "d"
- **Expected Result:** First returns 201 with description stored; second returns 400. (Non-string / empty description: Q13/A2 open, not asserted.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R6,R17 / AC3
- **Technique:** BVA (max, max+1)

## TC_TT3_ISS-01_010

- **Test Case ID:** TC_TT3_ISS-01_010
- **Test Case Title:** Labels count boundary 10 accepted, 11 rejected
- **Preconditions:** Caller is Member.
- **Steps to reproduce:**
  1. Send `POST /projects/<PROJECT_KEY>/issues` with 10 distinct labels.
  2. Send `POST /projects/<PROJECT_KEY>/issues` with 11 distinct labels.
- **Test Data:** labels: ["l1".."l10"] ; ["l1".."l11"]
- **Expected Result:** First 201 with 10 labels; second 400. (Duplicates/case: Q8 open, not asserted.)
- **Actual Result:** Not executed
- **Source Rule / AC:** R11,R17 / AC3
- **Technique:** BVA (max, max+1)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-01_006 | R5,R17 | AC1,AC2 |
| TC_TT3_ISS-01_007 | R5,R17 | AC2 |
| TC_TT3_ISS-01_008 | R8,R17 | AC3 |
| TC_TT3_ISS-01_009 | R6,R17 | AC3 |
| TC_TT3_ISS-01_010 | R11,R17 | AC3 |
