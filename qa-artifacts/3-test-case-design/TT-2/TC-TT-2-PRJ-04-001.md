# Test Cases - TT-2 - PRJ-04 - File 001

## TC_TT2_PRJ-04_001 - Admin adds a new member with role Viewer

- **Test Case ID:** TC_TT2_PRJ-04_001
- **Title:** Admin adds a new member with role Viewer
- **Source Rule / AC:** R5, R12 / AC11
- **Technique:** Positive / EP (role enum)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": "<NEW_USER_ID>", "role": "Viewer"}`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` as <ADMIN_USER_ID>.
  4. Verify the user is listed with the role.
- **Test Data:** `{"userId": "<NEW_USER_ID>", "role": "Viewer"}`
- **Expected Result:** Status `201`; body = `{ "userId": "<NEW_USER_ID>", "role": "Viewer" }`; project `members` now includes the user with that role.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_002 - Admin adds a new member with role Member

- **Test Case ID:** TC_TT2_PRJ-04_002
- **Title:** Admin adds a new member with role Member
- **Source Rule / AC:** R5, R12 / AC11
- **Technique:** Positive / EP (role enum)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": "<NEW_USER_ID>", "role": "Member"}`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` as <ADMIN_USER_ID>.
  4. Verify the user is listed with the role.
- **Test Data:** `{"userId": "<NEW_USER_ID>", "role": "Member"}`
- **Expected Result:** Status `201`; body = `{ "userId": "<NEW_USER_ID>", "role": "Member" }`; project `members` now includes the user with that role.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_003 - Admin adds a new member with role Admin

- **Test Case ID:** TC_TT2_PRJ-04_003
- **Title:** Admin adds a new member with role Admin
- **Source Rule / AC:** R5, R12 / AC11
- **Technique:** Positive / EP (role enum)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": "<NEW_USER_ID>", "role": "Admin"}`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` as <ADMIN_USER_ID>.
  4. Verify the user is listed with the role.
- **Test Data:** `{"userId": "<NEW_USER_ID>", "role": "Admin"}`
- **Expected Result:** Status `201`; body = `{ "userId": "<NEW_USER_ID>", "role": "Admin" }`; project `members` now includes the user with that role.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_004 - Role outside the enum is rejected

- **Test Case ID:** TC_TT2_PRJ-04_004
- **Title:** Role outside the enum is rejected
- **Source Rule / AC:** R5, R13 / AC12
- **Technique:** EP / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": "<NEW_USER_ID>", "role": "Owner"}`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` and verify the member list is unchanged.
- **Test Data:** `{"userId": "<NEW_USER_ID>", "role": "Owner"}`
- **Expected Result:** Status `400`; no member is added.
- **Actual Result:** Not executed

## TC_TT2_PRJ-04_005 - Empty-string role is rejected

- **Test Case ID:** TC_TT2_PRJ-04_005
- **Title:** Empty-string role is rejected
- **Source Rule / AC:** R5, R13 / AC12
- **Technique:** EP / Negative
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). Project `<KEY>` exists; <ADMIN_USER_ID> is Admin, <MEMBER_USER_ID> is Member, <VIEWER_USER_ID> is Viewer; <OUTSIDER_USER_ID> is an active user that is not a member. <NEW_USER_ID> is an active user that is not a member.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>`; send `POST <BASE_URL>/projects/<KEY>/members` with body `{"userId": "<NEW_USER_ID>", "role": ""}`.
  2. Verify the HTTP status and response body.
  3. Send `GET /projects/<KEY>` and verify the member list is unchanged.
- **Test Data:** `{"userId": "<NEW_USER_ID>", "role": ""}`
- **Expected Result:** Status `400`; no member is added.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-04_001 | R5, R12 | AC11 |
| TC_TT2_PRJ-04_002 | R5, R12 | AC11 |
| TC_TT2_PRJ-04_003 | R5, R12 | AC11 |
| TC_TT2_PRJ-04_004 | R5, R13 | AC12 |
| TC_TT2_PRJ-04_005 | R5, R13 | AC12 |
