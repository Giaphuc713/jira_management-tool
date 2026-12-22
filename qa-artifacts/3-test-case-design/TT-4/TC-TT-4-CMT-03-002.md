# TC-TT-4-CMT-03-002: PATCH /comments/:id (invalid body partitions)

Common notes: caller is the author `<AUTHOR_USER_ID>` of comment `<COMMENT_ID>` (body "Original"). Out of scope / open: extra fields such as `authorId`, `issueId` (Q8), unchanged body and `updatedAt` (Q6), check order 403 vs 400 (A4).

---

### TC_TT4_CMT-03_006 - Body field missing is rejected
- **Technique:** EP (missing field) / Negative
- **Source Rule / AC:** R3, R8 / AC11
- **Preconditions:** Comment `<COMMENT_ID>` authored by `<AUTHOR_USER_ID>`.
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<COMMENT_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data (no `body` key).
  3. Check status code and error body.
  4. Verify comment body is still "Original".
- **Test Data:** `{}`
- **Expected Result:** Status `400` with an error body; comment unchanged.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-03_007 - Non-string body is rejected
- **Technique:** EP (wrong types: number, null, array) / Negative
- **Source Rule / AC:** R8 / AC11
- **Preconditions:** Comment `<COMMENT_ID>` authored by `<AUTHOR_USER_ID>`.
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<COMMENT_ID>` with `X-User-Id: <AUTHOR_USER_ID>` and `{ "body": 12345 }`; check status.
  2. Repeat with `{ "body": null }`; check status.
  3. Repeat with `{ "body": ["text"] }`; check status.
  4. Verify comment body is still "Original".
- **Test Data:** `12345`, `null`, `["text"]` as `body` values.
- **Expected Result:** Each request returns `400` with an error body; comment unchanged.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-03_008 - Empty body (0 characters, min-1) is rejected
- **Technique:** BVA (min-1) / EP (empty)
- **Source Rule / AC:** R3, R8 / AC11
- **Preconditions:** Comment `<COMMENT_ID>` authored by `<AUTHOR_USER_ID>`.
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<COMMENT_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and error body.
- **Test Data:** `{ "body": "" }`
- **Expected Result:** Status `400` with an error body; comment unchanged.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-03_009 - Whitespace-only body is rejected
- **Technique:** EP (whitespace-only) / Negative
- **Source Rule / AC:** R3, R8 / AC11
- **Preconditions:** Comment `<COMMENT_ID>` authored by `<AUTHOR_USER_ID>`.
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<COMMENT_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and error body.
- **Test Data:** `{ "body": "     " }` (5 spaces)
- **Expected Result:** Status `400` with an error body (whitespace-only rejected per R3); comment unchanged.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-03_010 - Padded body is stored trimmed
- **Technique:** EP (padded / trim)
- **Source Rule / AC:** R3, R8 / AC9
- **Preconditions:** Comment `<COMMENT_ID>` authored by `<AUTHOR_USER_ID>`.
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<COMMENT_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and returned `body`.
  4. Read the comment via list and check stored `body`.
- **Test Data:** `{ "body": "   edited padded   " }`
- **Expected Result:** Status `200`; `body` = "edited padded" (trimmed) in response and in the list.
- **Actual Result:** Not executed

---

## Requirement Traceability Matrix

| TC ID | Rule | AC | Technique |
| ----- | ---- | -- | --------- |
| TC_TT4_CMT-03_006 | R3, R8 | AC11 | EP, Negative |
| TC_TT4_CMT-03_007 | R8 | AC11 | EP (wrong type), Negative |
| TC_TT4_CMT-03_008 | R3, R8 | AC11 | BVA (min-1), EP |
| TC_TT4_CMT-03_009 | R3, R8 | AC11 | EP, Negative |
| TC_TT4_CMT-03_010 | R3, R8 | AC9 | EP (padded/trim) |
