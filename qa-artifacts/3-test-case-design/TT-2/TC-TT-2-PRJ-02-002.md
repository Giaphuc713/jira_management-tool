# Test Cases - TT-2 - PRJ-02 - File 002

## TC_TT2_PRJ-02_006 - Unknown X-User-Id returns 401

- **Test Case ID:** TC_TT2_PRJ-02_006
- **Title:** Unknown X-User-Id returns 401
- **Source Rule / AC:** R10, R16 / AC8
- **Technique:** Negative / Decision Table (caller state)
- **Preconditions:** API is running at <BASE_URL>; seed data loaded (npm run seed); test project keys use random letters only (<UNIQUE_KEY>) and are deleted after the test (PRJ-06). <UNKNOWN_USER_ID> matches no user.
- **Steps to reproduce:**
  1. Set header `X-User-Id: <UNKNOWN_USER_ID>`; send `GET <BASE_URL>/projects`.
  2. Verify the HTTP status and response body.
- **Test Data:** Caller `<UNKNOWN_USER_ID>`
- **Expected Result:** Status `401`; no project data in the body.
- **Actual Result:** Not executed

## Requirement Traceability Matrix

| TC ID | Rule | AC |
| ----- | ---- | -- |
| TC_TT2_PRJ-02_006 | R10, R16 | AC8 |
