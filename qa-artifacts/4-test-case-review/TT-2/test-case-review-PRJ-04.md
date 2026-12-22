# Test Case Review — TT-2 / PRJ-04: Additional test cases (part 2)

Continuation of `test-case-review.md` (same folder). Rules: R5, R12, R13; ACs: AC11, AC12.
All cases use seeded users only (`<ADMIN_USER_ID>` as project Admin, `<NEW_USER_ID>` an active seeded user who is not yet a member).

---

## TC_TT2_PRJ-04_018

- **Test Case ID:** TC_TT2_PRJ-04_018
- **Test Case Title:** Omitted `role` defaults to `Member`
- **Preconditions:** A project `<KEY>` exists with `<ADMIN_USER_ID>` as Admin; `<NEW_USER_ID>` is not a member.
- **Step to reproduces:**
  1. Send `POST <BASE_URL>/projects/<KEY>/members` as `<ADMIN_USER_ID>` with body from Test Data.
  2. Check status and response body.
  3. Send `GET <BASE_URL>/projects/<KEY>` and find `<NEW_USER_ID>` in `members`.
- **Test Data:** `{"userId": "<NEW_USER_ID>"}`
- **Expected Result:** `201 { userId: <NEW_USER_ID>, role: "Member" }`; the member is listed with role `Member`.
- **Actual Result:** Not executed.
- **Technical applied:** Per Rule (R5 default), EP (omitted optional field), Positive.
- **Reason for missing test cases:** Existing cases send an explicit role (_001–_003) or an invalid one (_004, _005); the documented default is not verified.
- **Source Rule:** R5, R12 / AC11

## TC_TT2_PRJ-04_019

- **Test Case ID:** TC_TT2_PRJ-04_019
- **Test Case Title:** Well-formed `userId` of a non-existent user is rejected
- **Preconditions:** A project `<KEY>` exists with `<ADMIN_USER_ID>` as Admin; `<UNKNOWN_USER_ID>` is a well-formed id that does not exist in the DB.
- **Step to reproduces:**
  1. Send `POST <BASE_URL>/projects/<KEY>/members` as `<ADMIN_USER_ID>` with body from Test Data.
  2. Check status and error body.
  3. Send `GET <BASE_URL>/projects/<KEY>` and check `members` is unchanged.
- **Test Data:** `{"userId": "<UNKNOWN_USER_ID>", "role": "Member"}`
- **Expected Result:** `400` (R5: `userId` must be a *valid user ID*); no member added.
- **Actual Result:** Not executed.
- **Technical applied:** EP (well-formed but non-existent partition), Negative.
- **Reason for missing test cases:** `_007` uses a malformed id and `_008` null; a syntactically valid id that references no user is a separate partition (may wrongly return `201`).
- **Source Rule:** R5, R13 / AC12

## TC_TT2_PRJ-04_020

- **Test Case ID:** TC_TT2_PRJ-04_020
- **Test Case Title:** Non-string `userId` and `role` are rejected
- **Preconditions:** A project `<KEY>` exists with `<ADMIN_USER_ID>` as Admin; `<NEW_USER_ID>` is not a member.
- **Step to reproduces:**
  1. Send `POST <BASE_URL>/projects/<KEY>/members` as `<ADMIN_USER_ID>` with `{"userId": 12345, "role": "Member"}`; check status.
  2. Send `{"userId": "<NEW_USER_ID>", "role": 123}`; check status.
  3. Send `{"userId": "<NEW_USER_ID>", "role": null}`; check status.
  4. Check via `GET <BASE_URL>/projects/<KEY>` that `members` is unchanged.
- **Test Data:** `userId` = 12345; `role` = 123; `role` = null.
- **Expected Result:** All three return `400`; no member added.
- **Actual Result:** Not executed.
- **Technical applied:** EP (invalid data type, null), Negative.
- **Reason for missing test cases:** Existing negatives use wrong *values* of the right type (`"Owner"`, `""`, `"not-an-id"`) and `userId` null, but no wrong-type `role`/`userId`.
- **Source Rule:** R5, R13 / AC12

---

## Requirement Traceability Matrix (RTM)

| Test Case ID | Rule | AC | Technique |
| ------------ | ---- | -- | --------- |
| TC_TT2_PRJ-04_018 | R5, R12 | AC11 | Per Rule, EP, Positive |
| TC_TT2_PRJ-04_019 | R5, R13 | AC12 | EP, Negative |
| TC_TT2_PRJ-04_020 | R5, R13 | AC12 | EP (type), Negative |
