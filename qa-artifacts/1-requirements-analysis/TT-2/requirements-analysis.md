# Requirements Analysis — TT-2: Projects & Membership

Sources: `qa-artifacts/0-stories/TT-2.md`, `openapi.yaml`

## 1. Rules

| ID  | Rule |
| --- | ---- |
| R1  | Project `key`: required, 2–10 uppercase letters (A–Z) only. |
| R2  | `key` is unique case-insensitively; input trimmed and upper-cased (`web` → `WEB`). |
| R3  | `name`: required, 3–100 characters, trimmed. |
| R4  | `description`: optional, max 1,000 characters, trimmed. |
| R5  | `members[]`: `userId` required and a valid user ID; `role` ∈ `Admin`/`Member`/`Viewer`, default `Member`. |
| R6  | `nextIssueNumber`: number, min 1, starts at 1. |
| R7  | Path param `:key` is trimmed and case-insensitive. |
| R8  | PRJ-01 `POST /projects` valid → `201`; caller becomes the only member with role Admin. |
| R9  | PRJ-01 invalid/missing `key` or `name`, too-long `description`, malformed JSON → `400`; duplicate key → `409`; missing/inactive caller → `401`. |
| R10 | PRJ-02 `GET /projects` returns only projects the caller is a member of → `200` (empty array if none); `401` for missing/inactive caller. |
| R11 | PRJ-03 `GET /projects/:key` → `200` with members (`displayName`, `email` populated); project not found OR caller not a member → `404`; `401`. |
| R12 | PRJ-04 `POST /projects/:key/members` by Admin with `userId`, `role` → `201 { userId, role }`. |
| R13 | PRJ-04 errors: invalid `userId` or invalid `role` → `400`; already a member → `409`; caller Member/Viewer → `403`; project not found / caller not member → `404`; `401`. |
| R14 | PRJ-05 `DELETE /projects/:key/members/:userId` by Admin → `204`; target not a member → `404`; caller Member/Viewer → `403`; project not found / caller not member → `404`; `401`. |
| R15 | PRJ-06 `DELETE /projects/:key` by Admin → `204`; Member/Viewer → `403`; project not found / caller not member → `404`; `401`. |
| R16 | Missing, unknown or inactive `X-User-Id` → `401` on all endpoints (TT-1 R7). |

## 2. Acceptance Criteria

| AC   | ID     | Rule    | Given | When | Then |
| ---- | ------ | ------- | ----- | ---- | ---- |
| AC1  | PRJ-01 | R1–R4, R8 | Active caller, valid `key`, `name`, optional `description` | `POST /projects` | `201`; `members` = [caller as Admin]; `key` upper-cased; `nextIssueNumber` = 1 |
| AC2  | PRJ-01 | R1, R3, R4, R9 | Active caller | `POST /projects` with invalid/missing `key`, invalid/missing `name`, or `description` > 1000 | `400` |
| AC3  | PRJ-01 | R9      | Active caller | `POST /projects` with malformed JSON | `400` |
| AC4  | PRJ-01 | R2, R9  | Project `WEB` exists | `POST /projects` with key `web`/`Web`/` WEB ` | `409` |
| AC5  | PRJ-01 | R16     | Missing/unknown/inactive caller | `POST /projects` | `401` |
| AC6  | PRJ-02 | R10     | Caller is member of N projects | `GET /projects` | `200`, only those N projects |
| AC7  | PRJ-02 | R10     | Caller member of no project | `GET /projects` | `200 []` |
| AC8  | PRJ-02 | R16     | Missing/inactive caller | `GET /projects` | `401` |
| AC9  | PRJ-03 | R7, R11 | Caller is a member | `GET /projects/:key` (any case/with spaces) | `200`; members have `displayName` and `email` populated |
| AC10 | PRJ-03 | R11     | Project missing or caller not a member | `GET /projects/:key` | `404` |
| AC11 | PRJ-04 | R5, R12 | Caller is Admin, user not yet member | `POST /projects/:key/members` `{userId, role}` | `201 { userId, role }`; role defaults to `Member` if omitted (per R5) |
| AC12 | PRJ-04 | R5, R13 | Caller is Admin | Body has invalid `userId` or `role` outside enum | `400` |
| AC13 | PRJ-04 | R13     | User already a member | Add again | `409` |
| AC14 | PRJ-04 | R13     | Caller is Member/Viewer, or not a member / project missing | Add member | `403` / `404` |
| AC15 | PRJ-05 | R14     | Caller Admin, target is a member | `DELETE …/members/:userId` | `204`; target no longer in members |
| AC16 | PRJ-05 | R14     | Target not a member / caller Member-Viewer / project missing or caller not member | `DELETE …/members/:userId` | `404` / `403` / `404` |
| AC17 | PRJ-06 | R15     | Caller Admin → `204`; Member/Viewer → `403`; project missing or caller not member → `404` | `DELETE /projects/:key` | As stated; project no longer retrievable |

## 3. Open Questions

| ID  | Question | To |
| --- | -------- | -- |
| Q1  | PRJ-04 with caller **non-member** on existing project: `404` (story) — confirmed that `403` is only for Member/Viewer? | BA |
| Q2  | What happens to issues and comments when a project is deleted (PRJ-06)? Cascade or orphan? | PO |
| Q3  | Can the last Admin be removed (PRJ-05) or can an Admin remove themselves? Project would be left with no Admin. | PO |
| Q4  | Can an Admin change the role of an existing member? No endpoint exists; adding an existing member gives `409`. | PO |
| Q5  | Is there a limit on the number of members or projects per user? | PO |
| Q6  | PRJ-05 `:userId` malformed (not an ObjectId): `400` (OpenAPI lists 400) or `404` (story)? | BA |
| Q7  | Does PRJ-04 accept an inactive user or non-existent `userId` (valid format)? `400` or `404`? | BA |
| Q8  | If `role` omitted in PRJ-04, is it `Member` by default (story's field table) or `400` ("with `userId` and `role`")? | BA |
| Q9  | Is `description` returned when omitted (absent vs empty string vs null)? | Dev |
| Q10 | Is the `key` pattern violation (digits, hyphen, underscore, whitespace inside, non-ASCII letters) always `400`? Is `key` of non-string type `400`? | BA |
| Q11 | Can `POST /projects` body include `members`/`nextIssueNumber`? Are they ignored or rejected? | BA |
| Q12 | Response schema of `POST /projects` (full `Project`) and `PRJ-03` for `_id`/`__v` exposure. | Dev |
| Q13 | Is `key` immutable? No update endpoint exists (PATCH /projects) — confirm out of scope. | PO |
| Q14 | Are error `code` values defined for 400/403/404/409? | Dev |

## 4. Ambiguities

| ID | Ambiguity |
| -- | --------- |
| A1 | "2–10 uppercase letters" vs input is accepted in lower case and upper-cased: validation applies before or after normalisation? |
| A2 | "valid user ID" — well-formed ObjectId, or existing (and active) user? |
| A3 | `members` listed as an array on create body in the field table, but PRJ-01 says caller becomes the *only* member — is `members` in the request ignored? |
| A4 | "project not found or caller not a member → `404`" hides existence; but PRJ-01 `409` reveals key existence — accepted? |
| A5 | PRJ-04 order of checks: when caller is Viewer **and** body is invalid → `403` or `400`? Same for duplicate member vs permission. |
| A6 | "too-long `description`" — max 1000 after trimming, or before? |
| A7 | `name` 3–100 after trimming — whitespace-only name is `400`? Implied only. |
| A8 | PRJ-05 deletion: is a deleted member's assigned issues / authored comments affected? Not stated. |

## 5. Missing Rules

| ID | Missing rule |
| -- | ------------ |
| M1 | Cascade behaviour on project deletion (issues, comments, issue counter). |
| M2 | "Last Admin" protection and self-removal rules. |
| M3 | Role change / ownership transfer rules. |
| M4 | Handling of an inactive user who is already a project member (listing, removal). |
| M5 | Pagination/sorting for `GET /projects`. |
| M6 | Behaviour when `userId` in PRJ-04 refers to an inactive user. |
| M7 | Reuse of a deleted project's key (can it be re-created? does `nextIssueNumber` restart?). |
| M8 | Concurrency: two simultaneous `POST /projects` with same key; two simultaneous add-member calls. |

## 6. Risks

| ID  | Risk |
| --- | ---- |
| K1  | OpenAPI missing `DELETE /projects/{key}` (PRJ-06); member delete is labelled PRJ-04 instead of PRJ-05 → contract/traceability mismatch. |
| K2  | OpenAPI `ProjectKey` pattern `^[A-Za-z]{2,10}$` and `ProjectCreate.key` allow lowercase, while `Project.key` requires uppercase — normalisation must be tested, not schema-only. |
| K3  | `/projects/{key}` path params have no `parameters` binding (`ProjectKey` defined but not referenced); `/projects/:key/issues` path uses `:key` instead of `{key}`. |
| K4  | OpenAPI lists `400` on DELETE member but the story does not define it → conflicting expectations. |
| K5  | Race on duplicate key (`409`) could instead produce `500` / duplicate rows if no unique index. |
| K6  | Privilege escalation: non-Admin able to add/remove members or delete project if role check is missing. |
| K7  | Information leakage: `404` vs `403` inconsistency can reveal project existence. |
| K8  | `GET /projects/:key` populate may expose extra user fields (e.g. `isActive`, timestamps) beyond `displayName`/`email`. |
| K9  | Removing the last Admin/deleting a project leaves orphan issues/comments (data integrity). |
| K10 | Test data state: tests that create/delete projects can pollute each other; need unique keys (limited to 10 letters, no digits → collision risk). |
