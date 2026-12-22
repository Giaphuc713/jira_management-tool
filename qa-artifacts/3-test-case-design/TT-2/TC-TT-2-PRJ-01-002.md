# Test Cases - TT-2 - PRJ-01 - File 002

## TC_TT2_PRJ-01_006 - Lower-case key is normalised to upper case

- **Test Case ID:** TC_TT2_PRJ-01_006
- **Title:** Lower-case key is normalised to upper case
- **Source Rule / AC:** R2, R8 / AC1
- **Technique:** EP (lower-case partition)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
  4. Send `GET <BASE_URL>/projects/<KEY_UPPER>` as `<ADMIN_USER_ID>` and verify the stored project.
- **Test Data:** `{"key": "webqa", "name": "Lower Key"}`
- **Expected Result:** Status `201`; response `key` = `WEBQA`; `GET /projects/WEBQA` returns the project.
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_007 - Key padded with spaces is trimmed

- **Test Case ID:** TC_TT2_PRJ-01_007
- **Title:** Key padded with spaces is trimmed
- **Source Rule / AC:** R2 / AC1
- **Technique:** EP (padded-trim)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
  4. Send `GET <BASE_URL>/projects/<KEY_UPPER>` as `<ADMIN_USER_ID>` and verify the stored project.
- **Test Data:** `{"key": "  PADKEY  ", "name": "Padded Key"}`
- **Expected Result:** Status `201`; response `key` = `PADKEY` (no spaces).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_008 - Key containing digits/hyphen is rejected

- **Test Case ID:** TC_TT2_PRJ-01_008
- **Title:** Key containing digits/hyphen is rejected
- **Source Rule / AC:** R1, R9 / AC2
- **Technique:** EP (invalid characters)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"key": "AB12", "name": "Digits"}` and then `{"key": "AB-C", "name": "Hyphen"}` (send both, step 2 twice)
- **Expected Result:** Status `400`; no project is created (a later `GET /projects/<KEY>` returns `404`). Both requests are rejected. (Open question Q10 on other invalid characters is not asserted.)
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_009 - Empty-string key is rejected

- **Test Case ID:** TC_TT2_PRJ-01_009
- **Title:** Empty-string key is rejected
- **Source Rule / AC:** R1, R9 / AC2
- **Technique:** EP (empty)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"key": "", "name": "Empty Key"}`
- **Expected Result:** Status `400`; no project is created (a later `GET /projects/<KEY>` returns `404`).
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_010 - Whitespace-only key is rejected

- **Test Case ID:** TC_TT2_PRJ-01_010
- **Title:** Whitespace-only key is rejected
- **Source Rule / AC:** R1, R2, R9 / AC2
- **Technique:** EP (whitespace)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <ADMIN_USER_ID> is an active user. No project with the test key exists.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <ADMIN_USER_ID>` and `Content-Type: application/json`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify the HTTP status and response body.
- **Test Data:** `{"key": "     ", "name": "Blank Key"}`
- **Expected Result:** Status `400`; no project is created (a later `GET /projects/<KEY>` returns `404`).
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-01_006 | R2, R8 | AC1 |
| TC_TT2_PRJ-01_007 | R2 | AC1 |
| TC_TT2_PRJ-01_008 | R1, R9 | AC2 |
| TC_TT2_PRJ-01_009 | R1, R9 | AC2 |
| TC_TT2_PRJ-01_010 | R1, R2, R9 | AC2 |
