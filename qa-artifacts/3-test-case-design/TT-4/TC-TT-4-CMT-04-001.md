# TC-TT-4-CMT-04-001: DELETE /comments/:id

Common notes: `<COMMENT_ID>` = comment authored by `<AUTHOR_USER_ID>`; `<OTHER_USER_ID>` = another active user. Out of scope / open: Admin override (Q4), inactive/removed author (Q11), cascade on issue/project delete (M3).

---

### TC_TT4_CMT-04_001 - Author deletes comment: 204 and comment no longer listed
- **Technique:** Decision Table (caller = author x DELETE) / Positive
- **Source Rule / AC:** R9 / AC13
- **Preconditions:** Issue `<ISSUE_KEY>` with comment `<COMMENT_ID>` authored by `<AUTHOR_USER_ID>`.
- **Steps to reproduce:**
  1. Send `DELETE <BASE_URL>/comments/<COMMENT_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Check status code and that the response body is empty.
  3. Send `GET <BASE_URL>/issues/<ISSUE_KEY>/comments` with the same header.
  4. Check that `<COMMENT_ID>` is not in the list.
- **Test Data:** None.
- **Expected Result:** Status `204` with empty body; the comment is absent from the list.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-04_002 - Non-author cannot delete the comment
- **Technique:** Decision Table (caller = non-author x DELETE) / Negative
- **Source Rule / AC:** R9 / AC14
- **Preconditions:** Comment `<COMMENT_ID>` authored by `<AUTHOR_USER_ID>`; active user `<OTHER_USER_ID>`.
- **Steps to reproduce:**
  1. Send `DELETE <BASE_URL>/comments/<COMMENT_ID>` with `X-User-Id: <OTHER_USER_ID>`.
  2. Check status code and error body.
  3. Send `GET <BASE_URL>/issues/<ISSUE_KEY>/comments` as the author.
  4. Check the comment is still listed.
- **Test Data:** None.
- **Expected Result:** Status `403` with an error body; the comment still exists.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-04_003 - Non-existent comment returns 404
- **Technique:** EP (well-formed but non-existent id) / Negative
- **Source Rule / AC:** R9 / AC14
- **Preconditions:** Active user `<AUTHOR_USER_ID>`; `<NONEXISTENT_COMMENT_ID>` is a well-formed id (24-hex assumed, A2) matching no comment, e.g. the id of a comment deleted in TC_TT4_CMT-04_001.
- **Steps to reproduce:**
  1. Send `DELETE <BASE_URL>/comments/<NONEXISTENT_COMMENT_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Check status code and error body.
- **Test Data:** None.
- **Expected Result:** Status `404` with an error body.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-04_004 - Invalid comment id format returns 400
- **Technique:** EP (invalid id format) / Negative
- **Source Rule / AC:** R9 / AC14
- **Preconditions:** Active user `<AUTHOR_USER_ID>`.
- **Steps to reproduce:**
  1. Send `DELETE <BASE_URL>/comments/<MALFORMED_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Check status code and error body.
- **Test Data:** `<MALFORMED_ID>` = `not-a-valid-id` (format rule itself is open, A2).
- **Expected Result:** Status `400` with an error body (not `500`).
- **Actual Result:** Not executed

---

### TC_TT4_CMT-04_005 - Missing, unknown or inactive X-User-Id returns 401
- **Technique:** Decision Table (caller identity) / Negative
- **Source Rule / AC:** R9, R10 / AC14
- **Preconditions:** Comment `<COMMENT_ID>` exists; inactive user `<INACTIVE_USER_ID>`; `<UNKNOWN_USER_ID>` does not exist.
- **Steps to reproduce:**
  1. Send `DELETE <BASE_URL>/comments/<COMMENT_ID>` without `X-User-Id`; check status.
  2. Repeat with `X-User-Id: <UNKNOWN_USER_ID>`; check status.
  3. Repeat with `X-User-Id: <INACTIVE_USER_ID>`; check status.
  4. Send `GET` for the issue's comments as the author; check the comment still exists.
- **Test Data:** None.
- **Expected Result:** All three requests return `401` with an error body; the comment is not deleted.
- **Actual Result:** Not executed

---

## Requirement Traceability Matrix

| TC ID | Rule | AC | Technique |
| ----- | ---- | -- | --------- |
| TC_TT4_CMT-04_001 | R9 | AC13 | Decision Table, Positive |
| TC_TT4_CMT-04_002 | R9 | AC14 | Decision Table, Negative |
| TC_TT4_CMT-04_003 | R9 | AC14 | EP, Negative |
| TC_TT4_CMT-04_004 | R9 | AC14 | EP, Negative |
| TC_TT4_CMT-04_005 | R9, R10 | AC14 | Decision Table, Negative |
