# Test Cases - TT-2 - PRJ-05 - File 001

## TC_TT2_PRJ-05_001 - Admin removes a member

- **Test Case ID:** TC_TT2_PRJ-05_001
- **Title:** Admin removes a member
- **Source Rule / AC:** R14 / AC15
- **Technique:** Positive
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>/members/<MEMBER_USER_ID>`.
  2. Verify status and that the body is empty.
  3. Send `GET /projects/<KEY>` as <ADMIN_USER_ID>.
  4. Verify <MEMBER_USER_ID> is not in `members`.
- **Test Data:** Target `<MEMBER_USER_ID>`
- **Expected Result:** Status `204` with empty body; `members` no longer contains <MEMBER_USER_ID>.
- **Actual Result:** Not executed

## TC_TT2_PRJ-05_002 - Removed member loses access to the project

- **Test Case ID:** TC_TT2_PRJ-05_002
- **Title:** Removed member loses access to the project
- **Source Rule / AC:** R10, R11, R14 / AC15
- **Technique:** State transition
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>/members/<VIEWER_USER_ID>`. Expect `204`.
  2. As <VIEWER_USER_ID> send `GET /projects/<KEY>`.
  3. Verify the status.
  4. As <VIEWER_USER_ID> send `GET /projects` and verify `<KEY>` is absent.
- **Test Data:** Target `<VIEWER_USER_ID>`
- **Expected Result:** `DELETE` returns `204`; `GET /projects/<KEY>` as the removed user returns `404`; the list does not contain `<KEY>`.
- **Actual Result:** Not executed

## TC_TT2_PRJ-05_003 - Removing a user who is not a member returns 404

- **Test Case ID:** TC_TT2_PRJ-05_003
- **Title:** Removing a user who is not a member returns 404
- **Source Rule / AC:** R14 / AC16
- **Technique:** EP / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>/members/<OUTSIDER_USER_ID>`.
  2. Verify the HTTP status and response body.
  3. Verify the member list is unchanged.
- **Test Data:** Target `<OUTSIDER_USER_ID>` (not a member)
- **Expected Result:** Status `404`; members unchanged.
- **Actual Result:** Not executed

## TC_TT2_PRJ-05_004 - Member caller cannot remove members (403)

- **Test Case ID:** TC_TT2_PRJ-05_004
- **Title:** Member caller cannot remove members (403)
- **Source Rule / AC:** R14 / AC16
- **Technique:** Decision Table (role x operation)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <MEMBER_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>/members/<VIEWER_USER_ID>`.
  2. Verify the HTTP status and response body.
  3. Verify <VIEWER_USER_ID> is still a member.
- **Test Data:** Caller `<MEMBER_USER_ID>`, target `<VIEWER_USER_ID>`
- **Expected Result:** Status `403`; target remains a member.
- **Actual Result:** Not executed

## TC_TT2_PRJ-05_005 - Viewer caller cannot remove members (403)

- **Test Case ID:** TC_TT2_PRJ-05_005
- **Title:** Viewer caller cannot remove members (403)
- **Source Rule / AC:** R14 / AC16
- **Technique:** Decision Table (role x operation)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <VIEWER_USER_ID>`; send `DELETE <BASE_URL>/projects/<KEY>/members/<MEMBER_USER_ID>`.
  2. Verify the HTTP status and response body.
  3. Verify <MEMBER_USER_ID> is still a member.
- **Test Data:** Caller `<VIEWER_USER_ID>`, target `<MEMBER_USER_ID>`
- **Expected Result:** Status `403`; target remains a member.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-05_001 | R14 | AC15 |
| TC_TT2_PRJ-05_002 | R10, R11, R14 | AC15 |
| TC_TT2_PRJ-05_003 | R14 | AC16 |
| TC_TT2_PRJ-05_004 | R14 | AC16 |
| TC_TT2_PRJ-05_005 | R14 | AC16 |
