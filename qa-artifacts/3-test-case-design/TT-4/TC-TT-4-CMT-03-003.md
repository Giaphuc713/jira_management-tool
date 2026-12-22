# TC-TT-4-CMT-03-003: PATCH /comments/:id (404, invalid id, 401)

---

### TC_TT4_CMT-03_011 - Non-existent comment returns 404
- **Technique:** EP (well-formed but non-existent id) / Negative
- **Source Rule / AC:** R8 / AC12
- **Preconditions:** Active user `<AUTHOR_USER_ID>`; `<NONEXISTENT_COMMENT_ID>` is a well-formed id (24-hex assumed, A2) that matches no comment (e.g. id of a previously deleted comment).
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<NONEXISTENT_COMMENT_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and error body.
- **Test Data:** `{ "body": "Update missing" }`
- **Expected Result:** Status `404` with an error body.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-03_012 - Malformed comment id does not cause a server error
- **Technique:** EP (invalid id format) / Negative
- **Source Rule / AC:** R8 / AC12 (open question Q1, ambiguity A2)
- **Preconditions:** Active user `<AUTHOR_USER_ID>`.
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<MALFORMED_ID>` with `X-User-Id: <AUTHOR_USER_ID>`.
  2. Send JSON body from Test Data.
  3. Check status code and error body.
- **Test Data:** `<MALFORMED_ID>` = `not-a-valid-id`; body `{ "body": "Update malformed" }`
- **Expected Result:** Story states `404` / `400` without choosing (Q1): no single pass/fail status is asserted. Pass criteria limited to: status is `400` or `404` (not `500`) and an error body is returned. Record the actual status for BA triage.
- **Actual Result:** Not executed

---

### TC_TT4_CMT-03_013 - Missing, unknown or inactive X-User-Id returns 401
- **Technique:** Decision Table (caller identity) / Negative
- **Source Rule / AC:** R10 (applies to R8)
- **Preconditions:** Comment `<COMMENT_ID>` exists, body "Original"; inactive user `<INACTIVE_USER_ID>`; `<UNKNOWN_USER_ID>` does not exist.
- **Steps to reproduce:**
  1. Send `PATCH <BASE_URL>/comments/<COMMENT_ID>` with valid body and no `X-User-Id`; check status.
  2. Repeat with `X-User-Id: <UNKNOWN_USER_ID>`; check status.
  3. Repeat with `X-User-Id: <INACTIVE_USER_ID>`; check status.
  4. Read the comment as the author; check body is still "Original".
- **Test Data:** `{ "body": "Unauthenticated edit" }`
- **Expected Result:** All three requests return `401` with an error body; comment unchanged.
- **Actual Result:** Not executed

---

## Requirement Traceability Matrix

| TC ID | Rule | AC | Technique |
| ----- | ---- | -- | --------- |
| TC_TT4_CMT-03_011 | R8 | AC12 | EP, Negative |
| TC_TT4_CMT-03_012 | R8 | AC12 (Q1 open) | EP, Negative (observation) |
| TC_TT4_CMT-03_013 | R10 | R10 (no dedicated AC; story-wide `401`) | Decision Table, Negative |
