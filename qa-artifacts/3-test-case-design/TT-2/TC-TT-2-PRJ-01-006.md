# Test Cases - TT-2 - PRJ-01 - File 006

## TC_TT2_PRJ-01_026 - Missing X-User-Id header returns 401

- **Test Case ID:** TC_TT2_PRJ-01_026
- **Title:** Missing X-User-Id header returns 401
- **Source Rule / AC:** R9, R16 / AC5
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). No header sent.
- **Steps to reproduce:**
  1. Do not send `X-User-Id`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify status and body.
- **Test Data:** `{"key": "<KEY_5>", "name": "No Auth"}`
- **Expected Result:** Status `401`; project is not created.
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_027 - Unknown X-User-Id returns 401

- **Test Case ID:** TC_TT2_PRJ-01_027
- **Title:** Unknown X-User-Id returns 401
- **Source Rule / AC:** R9, R16 / AC5
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <UNKNOWN_USER_ID> is a well-formed ID that matches no user.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <UNKNOWN_USER_ID>`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify status and body.
- **Test Data:** `{"key": "<KEY_5>", "name": "Unknown Caller"}`
- **Expected Result:** Status `401`; project is not created.
- **Actual Result:** Not executed

## TC_TT2_PRJ-01_028 - Inactive user returns 401

- **Test Case ID:** TC_TT2_PRJ-01_028
- **Title:** Inactive user returns 401
- **Source Rule / AC:** R9, R16 / AC5
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <INACTIVE_USER_ID> is an existing user with isActive = false.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <INACTIVE_USER_ID>`.
  2. Send `POST <BASE_URL>/projects` with the body from Test Data.
  3. Verify status and body.
- **Test Data:** `{"key": "<KEY_5>", "name": "Inactive Caller"}`
- **Expected Result:** Status `401`; project is not created.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-01_026 | R9, R16 | AC5 |
| TC_TT2_PRJ-01_027 | R9, R16 | AC5 |
| TC_TT2_PRJ-01_028 | R9, R16 | AC5 |
