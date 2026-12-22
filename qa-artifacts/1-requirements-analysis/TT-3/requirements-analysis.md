# Requirements Analysis — TT-3: Issues & Workflow

Sources: `qa-artifacts/0-stories/TT-3.md`, `openapi.yaml`

## 1. Rules

| ID  | Rule |
| --- | ---- |
| R1  | `projectId` is the project ID, set by the API. |
| R2  | `number` is set by the API (highest number in project + 1). |
| R3  | `key` (e.g. `WEB-12`) is unique and set by the API; path param `:issueKey` is trimmed and case-insensitive. |
| R4  | `type`: required; `Story`, `Task` or `Bug`. |
| R5  | `title`: required, 3–200 characters, trimmed. |
| R6  | `description`: optional, max 5,000 characters. |
| R7  | `status`: `To Do` (default), `In Progress`, `In Review`, `Done`; changed only via the transitions endpoint. |
| R8  | `priority`: `Low`, `Medium` (default), `High`. |
| R9  | `assigneeId`: must be a project member; nullable (default `null`). |
| R10 | `reporterId` is the caller, set by the API. |
| R11 | `labels`: max 10 labels, each 1–20 characters (trimmed). |
| R12 | `storyPoints`: integer 0–100; nullable (default `null`). |
| R13 | `dueDate`: date; nullable (default `null`). |
| R14 | `resolvedAt`: set to current time when moved to `Done`; reset to `null` on other transitions. |
| R15 | Workflow: `To Do`→`In Progress`→`In Review`→`Done`; `Done` has no outgoing transition. |
| R16 | Missing, unknown or inactive `X-User-Id` → `401` on all endpoints. |
| R17 | ISS-01 `POST /projects/:key/issues` → `201`; API sets `key`, `number`, `status`=To Do, `reporterId`; invalid/missing `type`/`title` or invalid `priority`/`description`/`labels`/`storyPoints`/`dueDate`/`assigneeId` → `400`; project not found → `404`; caller not a member → `403`. |
| R18 | ISS-02 `GET /issues/:issueKey` → `200`; unknown key or caller not a member of its project → `404`. |
| R19 | ISS-03 `PATCH /issues/:issueKey` updates `title`, `description`, `type`, `priority`, `assigneeId`, `labels`, `storyPoints`, `dueDate` → `200`; `key`/unknown field, empty body, non-object body → `400`; `status` → `400`; invalid values → `400`; unknown key or non-member → `404`. |
| R20 | ISS-04 `POST /issues/:issueKey/transitions` body `{ "to": … }` allowed → `200` (sets `resolvedAt` on `Done`); body not exactly one string field `to` → `400`; not allowed (invalid target, skip, backward, from `Done`) or concurrent status change → `422`; unknown key / non-member → `404`. |
| R21 | ISS-05 `DELETE /issues/:issueKey` Admin only → `204` and deletes its comments; Member/Viewer → `403`; unknown key / non-member → `404`. |
| R22 | ISS-06 `GET /projects/:key/issues` filters: `status`, `priority`, `type`, `assigneeId`, `label`; sort by `createdAt`/`priority`/`dueDate` via `sort`, newest first by default. |
| R23 | ISS-06 pagination `page` (default 1), `pageSize` (default 20, max 100) → `200 { items, total, page, pageSize }`; `pageSize`>100, invalid `sort`, invalid `status`/`priority`/`type` → `400`; project not found / non-member → `404`. |

## 2. Acceptance Criteria

| AC   | ID     | Rule      | Given | When | Then |
| ---- | ------ | --------- | ----- | ---- | ---- |
| AC1  | ISS-01 | R1–R3, R7, R10, R17 | Caller is a project member | `POST` with valid `type`, `title` | `201`; `key`=`<KEY>-<number>`, `number`=max+1, `status`=To Do, `reporterId`=caller, defaults priority Medium, assignee/storyPoints/dueDate null |
| AC2  | ISS-01 | R4, R5, R17 | Member | `type` missing/invalid; `title` missing, <3, >200 chars | `400` (boundaries 3 and 200 accepted) |
| AC3  | ISS-01 | R6, R8, R11–R13, R17 | Member | Invalid `priority`, `description`>5000, >10 labels or label length 0/>20, `storyPoints` non-integer/<0/>100, invalid `dueDate` | `400` |
| AC4  | ISS-01 | R9, R17 | Member | `assigneeId` malformed or not a project member | `400` |
| AC5  | ISS-01 | R17     | Project key unknown → `404`; caller not a member → `403` | `POST` | As stated |
| AC6  | ISS-01 | R2      | Project has issues | Create another | `number` = highest + 1, `key` unique |
| AC7  | ISS-02 | R3, R18 | Member | `GET /issues/:issueKey` (mixed case, spaces) | `200` issue |
| AC8  | ISS-02 | R18     | Key unknown or caller not member | `GET` | `404` |
| AC9  | ISS-03 | R19     | Member | `PATCH` valid editable fields | `200` updated issue; `updatedAt` changed |
| AC10 | ISS-03 | R19     | Member | Body with `key` / unknown field / `status` | `400` |
| AC11 | ISS-03 | R19     | Member | Empty body `{}` or non-object body (array, string, null) | `400` |
| AC12 | ISS-03 | R4–R13, R19 | Member | Invalid field values | `400` |
| AC13 | ISS-03 | R19     | Unknown key / non-member | `PATCH` | `404` |
| AC14 | ISS-04 | R15, R20 | Issue `To Do` / `In Progress` / `In Review` | `to` = next status | `200`; status updated |
| AC15 | ISS-04 | R14, R20 | Issue `In Review` | `to`=`Done` | `200`; `resolvedAt` = now |
| AC16 | ISS-04 | R14     | Issue `Done` with `resolvedAt` | Any other transition | `422` (`Done` has none); `resolvedAt` reset on non-Done states per R14 |
| AC17 | ISS-04 | R20     | Any issue | Body missing `to`, extra field, `to` not a string | `400` |
| AC18 | ISS-04 | R15, R20 | Any issue | Invalid `to` value, skip (To Do→Done), backward, from `Done`, same status | `422` |
| AC19 | ISS-04 | R20     | Two concurrent transitions | Second applied on stale status | `422` |
| AC20 | ISS-04 | R20     | Unknown key / non-member | `POST` transition | `404` |
| AC21 | ISS-05 | R21     | Caller Admin | `DELETE` | `204`; issue gone; its comments deleted |
| AC22 | ISS-05 | R21     | Member/Viewer → `403`; unknown / non-member → `404` | `DELETE` | As stated |
| AC23 | ISS-06 | R22, R23 | Project with issues | `GET` without params | `200 { items, total, page=1, pageSize=20 }`; newest first |
| AC24 | ISS-06 | R22     | Issues of varied attributes | Filter by `status`/`priority`/`type`/`assigneeId`/`label` (and combinations) | Only matching items; `total` reflects filter |
| AC25 | ISS-06 | R22     | Issues exist | `sort` = `createdAt`/`priority`/`dueDate` | Ordered accordingly |
| AC26 | ISS-06 | R23     | >20 issues | `page`, `pageSize` (1…100) | Correct slice; `total` unchanged |
| AC27 | ISS-06 | R23     | Any | `pageSize`>100, invalid `sort`, invalid `status`/`priority`/`type` | `400` |
| AC28 | ISS-06 | R23     | Project unknown / non-member | `GET` | `404` |
| AC29 | All    | R16     | Missing/unknown/inactive `X-User-Id` | Any ISS endpoint | `401` |

## 3. Open Questions

| ID  | Question | To |
| --- | -------- | -- |
| Q1  | Priority ordering for `sort=priority`: High>Medium>Low or alphabetical? Direction param (asc/desc) — is there an `order` param? | BA |
| Q2  | `sort=dueDate`: where do `null` due dates go? | BA |
| Q3  | `dueDate` format: story says "Date", OpenAPI says `date-time`. Is date-only (`2026-01-31`) valid? Past dates allowed? | BA |
| Q4  | `page`/`pageSize` invalid values (0, negative, non-numeric, `page` beyond last) → `400` or defaults/empty items? Story only lists `pageSize`>100. | BA |
| Q5  | `assigneeId` invalid: not a member vs malformed vs non-existent user → all `400`? Inactive user as assignee? | BA |
| Q6  | `assigneeId` filter value `null`/"unassigned" supported? | PO |
| Q7  | `label` filter: single label only? Case-sensitive? Multiple labels (AND/OR)? | BA |
| Q8  | Are labels case-sensitive; duplicates allowed (e.g. `["a","a"]`)? | BA |
| Q9  | PATCH when `assigneeId` removed from the project later — remains? What if assignee is removed (PRJ-05)? | PO |
| Q10 | Does `PATCH` to `type` or `priority` have restrictions for `Done` issues? Can `Done` issues be edited? | PO |
| Q11 | Can Viewers create/edit/transition issues? Story only restricts delete (Admin) — Viewer permissions for ISS-01/03/04 are undefined. | PO |
| Q12 | ISS-02/03/04 non-member returns `404` while ISS-01 returns `403` for non-member. Intentional? | BA |
| Q13 | `description` min length / empty string allowed? Null? Is it trimmed (title is, description not)? | BA |
| Q14 | Transition to the same status (e.g. `To Do`→`To Do`) → `422`? Is `to` with different casing/whitespace accepted? | BA |
| Q15 | Is `resolvedAt` also reset to `null` when `Done` can't transition anywhere (i.e. never)? Clarify R14 reset rule given `Done` is terminal. | BA |
| Q16 | Behaviour for key suffix (`WEB-0`, `WEB-007`, huge number) and invalid `:issueKey` format (`400` vs `404`)? | Dev |
| Q17 | Is `number` reused after an issue is deleted (highest+1 vs counter `nextIssueNumber` in Project)? | Dev |

## 4. Ambiguities

| ID | Ambiguity |
| -- | --------- |
| A1 | "highest number in project + 1" vs `Project.nextIssueNumber` counter — which defines `number`? Differs after deletions. |
| A2 | "invalid … `description`" — only length >5000 or also non-string types? |
| A3 | "empty body/no fields" vs OpenAPI `minProperties: 1`; what about `{}` with valid but unchanged fields? |
| A4 | "status changed concurrently → `422`" — how to reproduce/verify deterministically? |
| A5 | "newest first by default" — by `createdAt` desc; and when `sort` given, is order ascending or descending? |
| A6 | "labels … each 1–20 characters (trimmed)" — are whitespace-only labels rejected (trim to 0)? |
| A7 | `storyPoints` "integer 0–100": `10.0`, `"10"` (string) accepted? |
| A8 | ISS-01 "invalid `assigneeId`" — includes non-member (story field rule: must be a project member). |
| A9 | `resolvedAt` "reset to null on other transitions" — only reachable transitions are forward; likely only relevant if backward ones existed. |

## 5. Missing Rules

| ID | Missing rule |
| -- | ------------ |
| M1 | Permissions by role (Admin/Member/Viewer) for ISS-01, ISS-03, ISS-04. |
| M2 | Behaviour of status filter with multiple values / comma-separated. |
| M3 | Rules for editing issue fields when status is `Done`. |
| M4 | Validation of `page` and `pageSize` lower bounds and non-numeric input. |
| M5 | Duplicate-label policy and label case handling. |
| M6 | Response of `PATCH` for assignee that left the project; assignee cleanup on member removal. |
| M7 | Concurrency rules: simultaneous creates (unique `number`/`key`), simultaneous transitions. |
| M8 | Behaviour of `X-User-Id` check order vs path/body validation (401 → 404 → 403 → 400 precedence). |
| M9 | Error `code` catalogue for 400/403/404/422. |
| M10 | Timezone/format rules for `dueDate` and `resolvedAt`. |

## 6. Risks

| ID  | Risk |
| --- | ---- |
| K1  | OpenAPI path `/projects/:key/issues` uses `:key` rather than `{key}`; `ProjectKey` param not bound → generated clients/contract tests fail. |
| K2  | OpenAPI lacks `403` on ISS-01 and ISS-03 and lacks `422`-related details; `ISS-04` summary says "6 allowed transitions" whereas the story defines 3 forward transitions. |
| K3  | `IssueCreate` doesn't forbid extra fields (comment says server ignores them) while PATCH rejects them → inconsistent handling must be tested. |
| K4  | `Issue.description` is not in `required`; response shape may omit it. `dueDate` `date-time` format vs story "Date". |
| K5  | Race conditions: duplicate `number`/`key` under concurrent creates; lost update in concurrent transitions (`422` vs `200`). |
| K6  | `number` generated as highest+1 can reuse numbers after deletion → key collision with stale references/comments. |
| K7  | Non-member `403` (ISS-01) vs `404` (others) is inconsistent → information leak or test mismatch. |
| K8  | Business rule overlap: `PATCH` `status` rejection and `Done` immutability; `resolvedAt` correctness only observable after `In Review`→`Done`. |
| K9  | Large combinatorial space for ISS-06 filters/sort/pagination; high risk of untested combinations. |
| K10 | Invalid ids/keys could cause `500` (cast errors) rather than `400`/`404`. |
| K11 | Deleting an issue must cascade comments; orphan comments would break TT-4. |
| K12 | Test data: workflow tests mutate issue status irreversibly (no backward transition) → need fresh issue per test. |
