# TC-TT-4-CMT-03-001: PATCH /comments/:id (author vs non-author, body length boundaries)

Common notes: `<COMMENT_ID>` = id of a comment authored by `<AUTHOR_USER_ID>`; `<OTHER_USER_ID>` = another active user (not the author). Body of the PATCH request: `{ "body": "<text>" }`.

---

### TC_TT4_CMT-03_001 - Author updates body: 200, body and updatedAt changed
- **Technique:** Decision Table (caller = author x PATCH) / Positive
- **Source Rule / AC:** R4, R8 / AC9
- **Preconditions:**
  1. Comment `<COMMENT_ID>` exists, authored by `<AUTHOR_USER_ID>`, body "Original".
  2. `updatedAt` of the comment recorded before the call (wait at least 1 second before PATCH).
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<COMMENT_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and response.
  4. Compare `updatedAt` with the value recorded before.
  5. Check `authorId` and `createdAt` unchanged.
- **Test Data:** `{ "body": "Edited text" }`
- **Expected Result:** Status `200`; `body` = "Edited text"; `updatedAt` is later than before; `authorId` and `createdAt` unchanged.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-03_002 - Non-author cannot update the comment
- **Technique:** Decision Table (caller = non-author x PATCH) / Negative
- **Source Rule / AC:** R8 / AC10
- **Preconditions:** Comment `<COMMENT_ID>` authored by `<AUTHOR_USER_ID>`, body "Original"; active user `<OTHER_USER_ID>`.
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<COMMENT_ID>` with `X-User-Id: <OTHER_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and error body.
  4. Send `GET` for the issue's comments as the author and check the body is still "Original".
- **Test Data:** `{ "body": "Hijacked text" }`
- **Expected Result:** Status `403` with an error body; comment body unchanged ("Original").
- **Actual Result:** Not executed

---

### TC_TT4_CMT-03_003 - Body of 1 character (min) is accepted
- **Technique:** BVA (min)
- **Source Rule / AC:** R3, R8 / AC9
- **Preconditions:** Comment `<COMMENT_ID>` authored by `<AUTHOR_USER_ID>`.
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<COMMENT_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and returned `body`.
- **Test Data:** `{ "body": "a" }`
- **Expected Result:** Status `200`; `body` = "a".
- **Actual Result:** Not executed

---

### TC_TT4_CMT-03_004 - Body of 2000 characters (max) is accepted
- **Technique:** BVA (max)
- **Source Rule / AC:** R3, R8 / AC9
- **Preconditions:** Comment `<COMMENT_ID>` authored by `<AUTHOR_USER_ID>`.
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<COMMENT_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body with `body` = 2000 x "b".
  3. Check status code and length of returned `body`.
- **Test Data:** `{ "body": "<2000 x 'b'>" }`
- **Expected Result:** Status `200`; returned `body` length = 2000.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-03_005 - Body of 2001 characters (max+1) is rejected
- **Technique:** BVA (max+1) / Negative
- **Source Rule / AC:** R3, R8 / AC11
- **Preconditions:** Comment `<COMMENT_ID>` authored by `<AUTHOR_USER_ID>`, body "Original".
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<COMMENT_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body with `body` = 2001 x "b".
  3. Check status code and error body.
  4. Read the comment via list and check body unchanged.
- **Test Data:** `{ "body": "<2001 x 'b'>" }`
- **Expected Result:** Status `400` with an error body; comment body unchanged.
- **Actual Result:** Not executed

---

## Requirement Traceability Matrix

| TC ID | Rule | AC | Technique |
| ----- | ---- | -- | --------- |
| TC_TT4_CMT-03_001 | R4, R8 | AC9 | Decision Table, Positive |
| TC_TT4_CMT-03_002 | R8 | AC10 | Decision Table, Negative |
| TC_TT4_CMT-03_003 | R3, R8 | AC9 | BVA (min) |
| TC_TT4_CMT-03_004 | R3, R8 | AC9 | BVA (max) |
| TC_TT4_CMT-03_005 | R3, R8 | AC11 | BVA (max+1), Negative |
