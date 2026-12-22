# Requirements Analysis — TT-4: Comments

Sources: `qa-artifacts/0-stories/TT-4.md`, `openapi.yaml`

## 1. Rules

| ID  | Rule |
| --- | ---- |
| R1  | `issueId` is set by the API. |
| R2  | `authorId` is the caller, set by the API. |
| R3  | `body`: required, 1–2000 characters, trimmed; whitespace-only is rejected. |
| R4  | `createdAt`, `updatedAt` are set by the API. |
| R5  | Path param `:issueKey` is trimmed and case-insensitive. |
| R6  | CMT-01 `POST /issues/:issueKey/comments` → `201` (author = caller); `body` missing / empty / whitespace-only / >2000 / request body missing → `400`; issue not found → `404`. |
| R7  | CMT-02 `GET /issues/:issueKey/comments` → `200` oldest first (empty array if none); issue not found → `404`. |
| R8  | CMT-03 `PATCH /comments/:id` only the author may update `body` → `200`; non-author → `403`; `body` missing / not a string / empty / >2000 → `400`; comment (or its issue) not found or invalid `:id` → `404` / `400`. |
| R9  | CMT-04 `DELETE /comments/:id` only the author → `204`; non-author → `403`; comment (or its issue) not found → `404`; invalid `:id` format → `400`. |
| R10 | Missing, unknown or inactive `X-User-Id` → `401` on all endpoints. |

## 2. Acceptance Criteria

| AC   | ID     | Rule    | Given | When | Then |
| ---- | ------ | ------- | ----- | ---- | ---- |
| AC1  | CMT-01 | R1–R4, R6 | Active caller, existing issue | `POST` with valid `body` (1–2000 chars) | `201`; `authorId` = caller, `issueId` = issue, timestamps set |
| AC2  | CMT-01 | R3, R6  | Existing issue | `body` missing, `""`, whitespace-only | `400` |
| AC3  | CMT-01 | R3, R6  | Existing issue | `body` of 2001 chars | `400` (2000 chars → `201`) |
| AC4  | CMT-01 | R6      | Existing issue | Request body missing/malformed | `400` |
| AC5  | CMT-01 | R5, R6  | Issue key unknown | `POST` comment | `404` |
| AC6  | CMT-02 | R7      | Issue with ≥2 comments | `GET` comments | `200`, ordered oldest first |
| AC7  | CMT-02 | R7      | Issue with no comments | `GET` comments | `200 []` |
| AC8  | CMT-02 | R5, R7  | Unknown issue key | `GET` comments | `404` |
| AC9  | CMT-03 | R8      | Caller is the author | `PATCH /comments/:id` valid `body` | `200`; `body` and `updatedAt` updated |
| AC10 | CMT-03 | R8      | Caller is not the author | `PATCH` | `403` |
| AC11 | CMT-03 | R3, R8  | Caller is the author | `body` missing / non-string / empty / >2000 | `400` |
| AC12 | CMT-03 | R8      | Comment does not exist or invalid `:id` | `PATCH` | `404` / `400` |
| AC13 | CMT-04 | R9      | Caller is the author | `DELETE /comments/:id` | `204`; comment no longer listed |
| AC14 | CMT-04 | R9, R10 | Non-author → `403`; missing comment → `404`; invalid id → `400`; bad `X-User-Id` → `401` | `DELETE` | As stated |

## 3. Open Questions

| ID  | Question | To |
| --- | -------- | -- |
| Q1  | CMT-03 says "`404` / `400`" for invalid `:id` — which one? Same inconsistency vs CMT-04 (`400`). | BA |
| Q2  | Must the caller be a member of the issue's project to create/list comments (as for issues in TT-3)? Story only defines `404` for "issue not found". Does a non-member get `404` or `403`? | BA |
| Q3  | Can a Viewer add comments? | PO |
| Q4  | Can a project Admin delete/edit others' comments? Story says author only. | PO |
| Q5  | Is the `body` trim applied before length checks (2000 chars + spaces)? | Dev |
| Q6  | Does `PATCH` with unchanged `body` update `updatedAt`? | Dev |
| Q7  | Is a comment on a `Done` issue allowed? | PO |
| Q8  | Does `PATCH` accept other fields (`authorId`, `issueId`) → ignored or `400`? | BA |
| Q9  | Pagination / maximum number of comments for list? | PO |
| Q10 | Order for comments with identical `createdAt` (tie-breaker)? | Dev |
| Q11 | If the author becomes inactive or is removed from the project, can they still edit/delete their comments? | PO |

## 4. Ambiguities

| ID | Ambiguity |
| -- | --------- |
| A1 | "comment (or its issue) not found" — which check runs first, and does non-membership count as "issue not found"? |
| A2 | "invalid `:id`" for `/comments/:id` — format rule is not defined (24-hex ObjectId assumed). |
| A3 | "request body missing" (CMT-01) vs `body` field missing — both `400`, but body missing in CMT-03 not listed explicitly. |
| A4 | Check order for `PATCH`/`DELETE`: authorisation (`403`) vs validation (`400`) when both apply. |
| A5 | "oldest first" — by `createdAt` only? |
| A6 | Whitespace-only rejection: which characters count as whitespace (tabs, newlines, NBSP)? |

## 5. Missing Rules

| ID | Missing rule |
| -- | ------------ |
| M1 | Permission model for comments across project roles (Admin/Member/Viewer) and non-members. |
| M2 | Permission of CMT-02 (list) for non-members. |
| M3 | Cascade: comments deleted with issue (ISS-05) and project (PRJ-06) — verified via `GET` after deletion. |
| M4 | Edit history / "edited" flag; maximum edits. |
| M5 | Rate limiting / duplicate comment handling. |
| M6 | Content sanitisation (HTML/script, Unicode, emoji counting in 2000 limit). |

## 6. Risks

| ID | Risk |
| -- | ---- |
| K1 | OpenAPI `CommentId` pattern `^[A-Za-z]{2,10}$` is wrong for a 24-hex ObjectId → schema validation of `:id` would fail valid ids. |
| K2 | OpenAPI numbering differs from story: PATCH/DELETE comments labelled CMT-02, list labelled CMT-01 → traceability mismatch. |
| K3 | OpenAPI `CommentBody` has no `pattern`/trim rule for whitespace-only; no `403` on `POST`/`GET` while story/contract may differ for non-members. |
| K4 | `/issues/{issueKey}/comments` and `/comments/{id}` lack `400` for POST/GET invalid issue key (pattern in `IssueKey` param). |
| K5 | Invalid `:id` could cause `500` (Mongo cast error) instead of `400`/`404`. |
| K6 | Authorisation bypass: any active user editing/deleting others' comments if author check is missing. |
| K7 | Orphan comments after issue/project delete. |
| K8 | Test setup is deep (user → project → issue → comment); a failure in TT-1..TT-3 blocks TT-4. |
