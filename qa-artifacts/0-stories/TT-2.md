# Field and Rules

## 2. Projects

- `key`: Required, 2–10 uppercase letters (A–Z) only, unique (case-insensitive; input is trimmed and upper-cased, so `web` → `WEB`).
- `name`: Required, 3–100 characters, trimmed.
- `description`: Optional, maximum 1,000 characters, trimmed.
- `members`: Array of objects containing:
  - `userId`: Required, valid user ID.
  - `role`: `Admin`, `Member` (default), or `Viewer`.
- `nextIssueNumber`: Number, minimum 1, starts at 1.
- Path param `:key` is trimmed and case-insensitive.

# API Requirements

| ID     | Endpoint                                  | Requirement                                                                                                                                                                                                                                                                                       |
| ------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PRJ-01 | `POST /projects`                          | Create with `key`, `name`, `description`; caller becomes the only member with role Admin → `201`; invalid/missing `key`, `name` or too-long `description`, malformed JSON → `400`; duplicate key (case-insensitive) → `409`; missing/inactive caller → `401`                                      |
| PRJ-02 | `GET /projects`                           | List only the projects the caller is a member of → `200` (empty array if none); missing/inactive caller → `401`                                                                                                                                                                                   |
| PRJ-03 | `GET /projects/:key`                      | One project with its members (`displayName`, `email` populated) → `200`; project not found or caller not a member → `404`; missing/inactive caller → `401`                                                                                                                                       |
| PRJ-04 | `POST /projects/:key/members`             | Admin adds a user with `userId` and `role` → `201 { userId, role }`; invalid `userId` or `role` not in Admin/Member/Viewer → `400`; user already a member → `409`; caller is Member/Viewer → `403`; project not found or caller not a member → `404`; missing/inactive caller → `401`            |
| PRJ-05 | `DELETE /projects/:key/members/:userId`   | Admin removes a member → `204`; target is not a member → `404`; caller is Member/Viewer → `403`; project not found or caller not a member → `404`; missing/inactive caller → `401`                                                                                                                |
| PRJ-06 | `DELETE /projects/:key`                   | Admin deletes the project → `204`; caller is Member/Viewer → `403`; project not found or caller not a member → `404`; missing/inactive caller → `401`                                                                                                                                             |
