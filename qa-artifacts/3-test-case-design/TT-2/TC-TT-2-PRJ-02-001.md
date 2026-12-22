# Test Cases - TT-2 - PRJ-02 - File 001

## TC_TT2_PRJ-02_001 - List returns only projects the caller is a member of

- **Test Case ID:** TC_TT2_PRJ-02_001
- **Title:** List returns only projects the caller is a member of
- **Source Rule / AC:** R10 / AC6
- **Technique:** Positive
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <MEMBER_USER_ID> is a member of exactly N = 2 projects (<KEY_A>, <KEY_B>); a third project <KEY_C> exists without <MEMBER_USER_ID>.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <MEMBER_USER_ID>`; send `GET <BASE_URL>/projects`.
  2. Verify the HTTP status and response body.
  3. Compare returned keys with the expected set.
  4. Confirm <KEY_C> is not present.
- **Test Data:** Caller `<MEMBER_USER_ID>`
- **Expected Result:** Status `200`; array has exactly 2 items (`<KEY_A>`, `<KEY_B>`); `<KEY_C>` is absent.
- **Actual Result:** Not executed

## TC_TT2_PRJ-02_002 - List returns an empty array when the caller has no projects

- **Test Case ID:** TC_TT2_PRJ-02_002
- **Title:** List returns an empty array when the caller has no projects
- **Source Rule / AC:** R10 / AC7
- **Technique:** EP (empty result)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <NO_PROJECT_USER_ID> is an active user that is member of no project.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <NO_PROJECT_USER_ID>`; send `GET <BASE_URL>/projects`.
  2. Verify the HTTP status and response body.
- **Test Data:** Caller `<NO_PROJECT_USER_ID>`
- **Expected Result:** Status `200`; body is `[]`.
- **Actual Result:** Not executed

## TC_TT2_PRJ-02_003 - List reflects membership changes (add then remove)

- **Test Case ID:** TC_TT2_PRJ-02_003
- **Title:** List reflects membership changes (add then remove)
- **Source Rule / AC:** R10, R12, R14 / AC6
- **Technique:** State transition
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <OUTSIDER_USER_ID>`; send `GET <BASE_URL>/projects`. Verify `<KEY>` is absent.
  2. As <ADMIN_USER_ID> add <OUTSIDER_USER_ID> via `POST /projects/<KEY>/members` (role `Viewer`); expect `201`.
  3. Repeat the list as <OUTSIDER_USER_ID>; verify `<KEY>` is present.
  4. As <ADMIN_USER_ID> remove the user via `DELETE /projects/<KEY>/members/<OUTSIDER_USER_ID>`; expect `204`.
  5. Repeat the list as <OUTSIDER_USER_ID>; verify `<KEY>` is absent.
- **Test Data:** Caller `<OUTSIDER_USER_ID>`; role `Viewer`
- **Expected Result:** List excludes `<KEY>` before add, includes it after add, excludes it again after removal; each list call returns `200`.
- **Actual Result:** Not executed

## TC_TT2_PRJ-02_004 - Missing X-User-Id returns 401

- **Test Case ID:** TC_TT2_PRJ-02_004
- **Title:** Missing X-User-Id returns 401
- **Source Rule / AC:** R10, R16 / AC8
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). No header sent.
- **Steps to reproduce:**
  1. Do not send `X-User-Id`.
  2. Send `GET <BASE_URL>/projects`.
  3. Verify the HTTP status and response body.
- **Test Data:** No header
- **Expected Result:** Status `401`; no project data in the body.
- **Actual Result:** Not executed

## TC_TT2_PRJ-02_005 - Inactive user returns 401

- **Test Case ID:** TC_TT2_PRJ-02_005
- **Title:** Inactive user returns 401
- **Source Rule / AC:** R10, R16 / AC8
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <INACTIVE_USER_ID> is an existing user with isActive = false.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <INACTIVE_USER_ID>`; send `GET <BASE_URL>/projects`.
  2. Verify the HTTP status and response body.
- **Test Data:** Caller `<INACTIVE_USER_ID>`
- **Expected Result:** Status `401`; no project data in the body.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-02_001 | R10 | AC6 |
| TC_TT2_PRJ-02_002 | R10 | AC7 |
| TC_TT2_PRJ-02_003 | R10, R12, R14 | AC6 |
| TC_TT2_PRJ-02_004 | R10, R16 | AC8 |
| TC_TT2_PRJ-02_005 | R10, R16 | AC8 |
