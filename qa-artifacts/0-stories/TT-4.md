# Field and Rules

## Comment

- `issueId`: Issue ID, set by the API.
- `authorId`: The caller, set by the API.
- `body`: Required, 1–2000 characters, trimmed (whitespace-only is rejected).
- `createdAt`, `updatedAt`: Set by the API.
- Path param `:issueKey` is trimmed and case-insensitive.

# API Requirements

All endpoints: missing, unknown or inactive `X-User-Id` → `401`.

| ID     | Endpoint                          | Requirement                                                                                                                                                         |
| ------ | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CMT-01 | `POST /issues/:issueKey/comments` | Add a comment → `201` (author is the caller); `body` missing, empty/whitespace-only, over 2000 characters or request body missing → `400`; issue not found → `404` |
| CMT-02 | `GET /issues/:issueKey/comments`  | List comments oldest first → `200` (empty array if none); issue not found → `404`                                                                                    |
| CMT-03 | `PATCH /comments/:id`             | Only the author may update `body` → `200` (updated comment); caller is not the author → `403`; `body` missing, not a string, empty or over 2000 characters → `400`; comment (or its issue) not found, or invalid `:id` → `404` / `400` |
| CMT-04 | `DELETE /comments/:id`            | Only the author may delete → `204`; caller is not the author → `403`; comment (or its issue) not found → `404`; invalid `:id` format → `400`                         |
