# Field and Rules

## Issue

- `projectId`: Project ID, set by the API.
- `number`: Issue number, set by the API (highest number in project + 1).
- `key`: Issue key (e.g., `WEB-12`), unique, set by the API. Path param `:issueKey` is trimmed and case-insensitive.
- `type`: Required; `Story`, `Task`, or `Bug`.
- `title`: Required, 3–200 characters, trimmed.
- `description`: Optional, maximum 5,000 characters.
- `status`: `To Do` (default), `In Progress`, `In Review`, or `Done`. Changed only through the transitions endpoint.
- `priority`: `Low`, `Medium` (default), or `High`.
- `assigneeId`: Must be a project member; nullable (default `null`).
- `reporterId`: The caller, set by the API.
- `labels`: Maximum 10 labels, each 1–20 characters (trimmed).
- `storyPoints`: Integer from 0–100; nullable (default `null`).
- `dueDate`: Date; nullable (default `null`).
- `resolvedAt`: Set by the API to the current time when moved to `Done`, reset to `null` on other transitions.

## Workflow (transitions)

| From          | Allowed to    |
| ------------- | ------------- |
| `To Do`       | `In Progress` |
| `In Progress` | `In Review`   |
| `In Review`   | `Done`        |
| `Done`        | none          |

# API Requirements

All endpoints: missing, unknown or inactive `X-User-Id` → `401`.

| ID     | Endpoint                             | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------ | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ISS-01 | `POST /projects/:key/issues`         | Create an issue; the API sets `key`, `number`, `status` To Do and `reporterId` → `201`; invalid/missing `type`, `title`, or invalid `priority`, `description`, `labels`, `storyPoints`, `dueDate`, `assigneeId` → `400`; project not found → `404`; caller not a project member → `403`                                                                                                                                                                                  |
| ISS-02 | `GET /issues/:issueKey`              | One issue → `200`; unknown key or caller not a member of the issue's project → `404`                                                                                                                                                                                                                                                                                                                                                                                    |
| ISS-03 | `PATCH /issues/:issueKey`            | Update `title`, `description`, `type`, `priority`, `assigneeId`, `labels`, `storyPoints`, `dueDate` → `200` (updated issue); sending `key` or any unknown field, empty body/no fields, or non-object body → `400`; sending `status` → `400` (use transitions); invalid field values → `400`; unknown key or caller not a project member → `404`                                                                                                                            |
| ISS-04 | `POST /issues/:issueKey/transitions` | Body `{ "to": "In Review" }`; allowed per the workflow → `200` (sets `resolvedAt` when `Done`); body not exactly one string field `to` → `400`; transition not allowed (invalid target status, skipping/backward step, from `Done`) or status changed concurrently → `422`; unknown key or caller not a project member → `404`                                                                                                                                              |
| ISS-05 | `DELETE /issues/:issueKey`           | Admin only → `204`; deletes its comments too; Member/Viewer → `403`; unknown key or caller not a project member → `404`                                                                                                                                                                                                                                                                                                                                                 |
| ISS-06 | `GET /projects/:key/issues`          | Filter by `status`, `priority`, `type`, `assigneeId`, `label`; sort by `createdAt`, `priority` or `dueDate` (`sort` param), newest first by default; `page` (default 1) and `pageSize` (default 20, max 100); returns `200 { items, total, page, pageSize }`; `pageSize` > 100, invalid `sort`, invalid `status`/`priority`/`type` value → `400`; project not found or caller not a member → `404`                                                                         |
