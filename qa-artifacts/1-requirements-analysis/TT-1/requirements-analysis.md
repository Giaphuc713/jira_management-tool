# Requirements Analysis — TT-1: Users & Authentication

Sources: `qa-artifacts/0-stories/TT-1.md`, `openapi.yaml`

## 1. Rules

| ID  | Rule |
| --- | ---- |
| R1  | User `email`: required, unique, auto-lowercased, trimmed. |
| R2  | User `displayName`: required, 1–50 characters, trimmed. |
| R3  | User `isActive`: boolean, default `true`. |
| R4  | `createdAt`, `updatedAt` are set by the API (timestamps). |
| R5  | SYS-01 `GET /health` → `200 { "status": "ok" }`; needs no header. |
| R6  | USR-01 Every other endpoint identifies the caller by `X-User-Id`; valid **active** user → request proceeds. |
| R7  | USR-01 `X-User-Id` missing, unknown, or inactive → `401`. |
| R8  | USR-02 `GET /users` lists all users → `200` (array of users). |
| R9  | USR-02 `GET /users` with missing/unknown/inactive `X-User-Id` → `401`. |

## 2. Acceptance Criteria

| AC   | ID     | Rule   | Given | When | Then |
| ---- | ------ | ------ | ----- | ---- | ---- |
| AC1  | SYS-01 | R5     | No `X-User-Id` header | `GET /health` | `200`, body `{ "status": "ok" }` |
| AC2  | SYS-01 | R5     | Any `X-User-Id` (valid, invalid or inactive) | `GET /health` | `200 { "status": "ok" }` (header is not required, not evaluated) |
| AC3  | USR-01 | R7     | `X-User-Id` header absent | Call any protected endpoint | `401` |
| AC4  | USR-01 | R7     | `X-User-Id` is a user id that does not exist | Call any protected endpoint | `401` |
| AC5  | USR-01 | R7     | `X-User-Id` belongs to a user with `isActive=false` | Call any protected endpoint | `401` |
| AC6  | USR-01 | R6     | `X-User-Id` belongs to an existing active user | Call any protected endpoint | Request proceeds (not `401`) |
| AC7  | USR-02 | R8     | Valid active caller | `GET /users` | `200`, body is an array of all users |
| AC8  | USR-02 | R1–R4  | Users exist in DB | `GET /users` | Each item: lowercase trimmed unique `email`, `displayName` 1–50 chars, boolean `isActive`, `createdAt`/`updatedAt` present |
| AC9  | USR-02 | R9     | Header missing / unknown / inactive | `GET /users` | `401` |
| AC10 | USR-01 | R7, R9 | Any of the 3 rejection conditions | Any `401` response | Body follows the `Error` schema `{ error: { code, message, details? } }` |

## 3. Open Questions

| ID  | Question | To |
| --- | -------- | -- |
| Q1  | What is the exact response shape of a user (`_id`, `email`, `displayName`, `isActive`, `createdAt`, `updatedAt`, `__v`)? Is any field hidden? | BA/Dev |
| Q2  | `/health` and `/users` are absent from `openapi.yaml`. Is the contract to be updated, and is the story the source of truth? | PO |
| Q3  | Global `security: UserIdHeader` applies to `/health` in the contract, but the story says no header is needed. Which one wins? | PO |
| Q4  | What status/behaviour is expected for a malformed `X-User-Id` (not a 24-hex ObjectId, e.g. `abc`)? `401` or `400`? Must not be `500`. | BA |
| Q5  | Is an empty `X-User-Id` header treated as missing (`401`)? | BA |
| Q6  | What are the `error.code` values and `message` texts for 401? | Dev |
| Q7  | Does `GET /users` return inactive users too ("all users")? Any pagination/sort order? | PO |
| Q8  | Are there APIs to create/update/deactivate users, or is seed data the only source? How is `email` uniqueness/lowercase validated if no API exists? | PO |
| Q9  | Is the order of checks defined when both `X-User-Id` is invalid and the resource is missing (401 vs 404)? Assumed 401 first. | BA |
| Q10 | Is `X-User-Id` header name case-insensitive (HTTP standard)? Duplicate headers behaviour? | Dev |
| Q11 | Are non-GET methods on `/health` and `/users` expected → `405` or `404`? | Dev |

## 4. Ambiguities

| ID | Ambiguity |
| -- | --------- |
| A1 | "valid active user" — "valid" could mean well-formed id, existing user, or both. |
| A2 | "Every other endpoint" — does it include unknown routes (should unknown route give `401` or `404`)? |
| A3 | "needs no header" — does `/health` ignore an invalid header, or reject it? |
| A4 | "List all users" — all, including inactive, or only active? |
| A5 | "trimmed"/"auto-lowercased" are stated for storage; unclear if enforced on input comparison (e.g. lookup by email). No endpoint exposes it. |
| A6 | `displayName` 1–50 characters: characters vs bytes/Unicode code points not stated. |

## 5. Missing Rules

| ID | Missing rule |
| -- | ------------ |
| M1 | Response schema for `GET /users` and the `User` object. |
| M2 | Behaviour for malformed, empty, duplicated, or injection-style `X-User-Id` values. |
| M3 | Error code catalogue and message format for `401`. |
| M4 | Allowed HTTP methods / `405` for `/health` and `/users`. |
| M5 | Authorization on `GET /users` (any active user sees every user, including emails?) — privacy/permission rule. |
| M6 | Pagination, sorting, and maximum size for `GET /users`. |
| M7 | Whether deactivating a user (`isActive=false`) takes effect immediately for subsequent requests. |

## 6. Risks

| ID | Risk |
| -- | ---- |
| K1 | Contract gap: `/health` and `/users` missing from OpenAPI → schema-based tests have no reference. |
| K2 | `security` on `/health` contradicts story → false failures in contract tests. |
| K3 | Malformed `X-User-Id` (invalid ObjectId) may trigger `500` (cast error) instead of `401`. |
| K4 | Header is the only auth: anyone can impersonate any user (spoofing); no real authentication — accepted but should be documented. |
| K5 | `GET /users` exposes all emails to every active user (data exposure). |
| K6 | Unbounded `GET /users` could be slow with many users. |
| K7 | Test data dependency: needs seeded active and inactive users; no API to create them. |
| K8 | TT-1 is foundation: a regression in USR-01 invalidates TT-2/TT-3/TT-4 results. |
