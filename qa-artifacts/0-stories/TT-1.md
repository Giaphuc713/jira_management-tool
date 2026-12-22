# Field and Rules

## 1. Users

- `email`: Required, unique, lowercase (auto-lowercased), trimmed.
- `displayName`: Required, 1–50 characters, trimmed.
- `isActive`: Boolean, default `true`.
- `createdAt`, `updatedAt`: Set by the API (timestamps).

# API Requirements

| ID     | Endpoint             | Requirement                                                                                             |
| ------ | -------------------- | ------------------------------------------------------------------------------------------------------- |
| SYS-01 | `GET /health`        | `200 { "status": "ok" }`; needs no header                                                               |
| USR-01 | Every other endpoint | Caller named in `X-User-Id`; valid active user → request proceeds; missing, unknown or inactive → `401` |
| USR-02 | `GET /users`         | List all users → `200` (array of users); missing/unknown/inactive `X-User-Id` → `401`                   |
