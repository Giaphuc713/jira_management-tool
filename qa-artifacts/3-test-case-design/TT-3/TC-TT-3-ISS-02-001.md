# Test Cases - TT-3 / ISS-02 - `GET /issues/:issueKey` (file 001)

Common setup: project `<PROJECT_KEY>` exists; `<ADMIN_USER_ID>` (Admin), `<MEMBER_USER_ID>` (Member), `<VIEWER_USER_ID>` (Viewer) are members; `<NON_MEMBER_USER_ID>` is an active user who is not a member; `<INACTIVE_USER_ID>` is an inactive user. Header `X-User-Id` carries the caller. No credentials/tokens are stored here.

## TC_TT3_ISS-02_001

- **Test Case ID:** TC_TT3_ISS-02_001
- **Test Case Title:** Member gets an issue by exact key
- **Preconditions:** Issue `<PROJECT_KEY>-1` exists; caller is Member.
- **Steps to reproduce:**
  1. Send `GET /issues/<ISSUE_KEY>` as Member with exact key.
  2. Verify status and body fields.
- **Test Data:** Key: <PROJECT_KEY>-1
- **Expected Result:** 200; body is the issue (key, number, title, type, status, priority, reporterId, etc.).
- **Actual Result:** Not executed
- **Source Rule / AC:** R3,R18 / AC7
- **Technique:** Positive

## TC_TT3_ISS-02_002

- **Test Case ID:** TC_TT3_ISS-02_002
- **Test Case Title:** Key is case-insensitive and trimmed
- **Preconditions:** Issue `<PROJECT_KEY>-1` exists.
- **Steps to reproduce:**
  1. Send GET with lowercase key.
  2. Send GET with mixed-case key.
  3. Send GET with key padded by spaces (URL-encoded).
  4. Compare the three bodies with exact-key body.
- **Test Data:** Keys: "<project_key_lowercase>-1"; mixed case; "%20<PROJECT_KEY>-1%20"
- **Expected Result:** All return 200 with the same issue as the exact key.
- **Actual Result:** Not executed
- **Source Rule / AC:** R3,R18 / AC7
- **Technique:** EP (case/padded-trim)

## TC_TT3_ISS-02_003

- **Test Case ID:** TC_TT3_ISS-02_003
- **Test Case Title:** Unknown key returns 404
- **Preconditions:** Key `<PROJECT_KEY>-9999` does not exist.
- **Steps to reproduce:**
  1. Send GET with the unknown key as Member.
- **Test Data:** Key: <PROJECT_KEY>-9999
- **Expected Result:** 404.
- **Actual Result:** Not executed
- **Source Rule / AC:** R18 / AC8
- **Technique:** Negative

## TC_TT3_ISS-02_004

- **Test Case ID:** TC_TT3_ISS-02_004
- **Test Case Title:** Access by role/membership
- **Preconditions:** Issue exists in `<PROJECT_KEY>`.
- **Steps to reproduce:**
  1. Send GET as `<MEMBER_USER_ID>`.
  2. Send GET as `<VIEWER_USER_ID>`.
  3. Send GET as `<NON_MEMBER_USER_ID>`.
  4. Send GET unknown key as `<NON_MEMBER_USER_ID>`.
- **Test Data:** Decision table: member/non-member x key exists/unknown
- **Expected Result:** Steps 1-2: 200. Steps 3-4: 404 (same response, no existence leak).
- **Actual Result:** Not executed
- **Source Rule / AC:** R18 / AC7,AC8
- **Technique:** Decision Table (membership x existence)

## TC_TT3_ISS-02_005

- **Test Case ID:** TC_TT3_ISS-02_005
- **Test Case Title:** Missing, unknown or inactive X-User-Id returns 401
- **Preconditions:** Issue exists.
- **Steps to reproduce:**
  1. Send GET without `X-User-Id`.
  2. Send GET with `<UNKNOWN_USER_ID>`.
  3. Send GET with `<INACTIVE_USER_ID>`.
- **Test Data:** Key: <PROJECT_KEY>-1
- **Expected Result:** All return 401.
- **Actual Result:** Not executed
- **Source Rule / AC:** R16 / AC29
- **Technique:** EP (negative)

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT3_ISS-02_001 | R3,R18 | AC7 |
| TC_TT3_ISS-02_002 | R3,R18 | AC7 |
| TC_TT3_ISS-02_003 | R18 | AC8 |
| TC_TT3_ISS-02_004 | R18 | AC7,AC8 |
| TC_TT3_ISS-02_005 | R16 | AC29 |
