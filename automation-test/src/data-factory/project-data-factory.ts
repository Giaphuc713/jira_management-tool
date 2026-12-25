import { faker } from "@faker-js/faker";

/**
 * Project data factory - gom toàn bộ builder faker của PRJ-01, PRJ-02, PRJ-03, PRJ-04.
 * Source model: src/models/project.js
 *
 * key         : /^[A-Z]{2,10}$/ (API upper-case + trim)
 * name        : 3..100 chars sau trim (required)
 * description : optional, <= 1000 chars
 * role        : Admin | Member | Viewer
 *
 * Giá trị invalid (negative case) nằm cuối file - giữ cố định (không random)
 * để kết quả luôn xác định.
 */

// ---- Constraints ----
export const KEY_LEN = { min: 2, max: 10 };
export const NAME_LEN = { min: 3, max: 100 };
export const DESC_MAX = 1000;
export const ROLE = {
  ADMIN: "Admin",
  MEMBER: "Member",
  VIEWER: "Viewer",
} as const;

export type Role = (typeof ROLE)[keyof typeof ROLE];

type Length = number | { min: number; max: number };

// ---- Primitive field builders ----
export const keyOfLength = (length: Length) =>
  faker.string.alpha({ length, casing: "upper" });
export const textOfLength = (length: Length) => faker.string.alpha({ length });

export const buildKey = () => keyOfLength(KEY_LEN);
export const buildName = () => faker.string.alpha({ length: NAME_LEN });
export const buildDescription = () =>
  faker.string.alpha({ length: { min: 1, max: DESC_MAX } });

// ---- Boundary (valid side) ----
export const buildKeyMin = () => keyOfLength(KEY_LEN.min); // 2
export const buildKeyMax = () => keyOfLength(KEY_LEN.max); // 10
export const buildNameMin = () => textOfLength(NAME_LEN.min); // 3
export const buildNameMax = () => textOfLength(NAME_LEN.max); // 100
export const buildDescriptionMax = () => textOfLength(DESC_MAX); // 1000

/* ------------------------------------------------------------------ */
/* POST /projects (PRJ-01, seed PRJ-02/03/04) - caller thành Admin     */
/* ------------------------------------------------------------------ */
/** Body hợp lệ đủ mọi field. */
export const buildProject = () => ({
  key: buildKey(),
  name: buildName(),
  description: buildDescription(),
});

/** Body không có description (optional). */
export const buildProjectRequiredOnly = () => ({
  key: buildKey(),
  name: buildName(),
});

/* ------------------------------------------------------------------ */
/* POST /projects/:key/members (PRJ-02, PRJ-04)                        */
/* ------------------------------------------------------------------ */
export const buildMemberRole = () =>
  faker.helpers.arrayElement(Object.values(ROLE));
export const buildMember = (userId: string, role: Role) => ({ userId, role });

/* ------------------------------------------------------------------ */
/* Biến thể key - phải trỏ về cùng một project                         */
/* ------------------------------------------------------------------ */
export const keyAsLower = (key: string) => key.toLowerCase();
export const keyMixedCase = (key: string) =>
  [...key]
    .map((c, i) => (i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()))
    .join("");
/** Khoảng trắng thô - dùng trong request body (PRJ-01). */
export const keyPadded = (key: string) => `  ${key}  `;
/** Khoảng trắng URL-encoded - dùng trên path (PRJ-03, PRJ-04). */
export const keyPaddedUrl = (key: string) => `%20${key}%20`;

/** Key của project chưa từng được tạo. */
export const buildMissingKey = () => keyOfLength(KEY_LEN.max);

/* ------------------------------------------------------------------ */
/* Giá trị invalid - POST /projects (PRJ-01)                           */
/* ------------------------------------------------------------------ */
export const INVALID_KEY = {
  TOO_SHORT: "A", //            TC_TT2_PRJ-01_004
  TOO_LONG: "ABCDEFGHIJK", //   TC_TT2_PRJ-01_005
  WITH_DIGITS: "AB12", //       TC_TT2_PRJ-01_008
  WITH_HYPHEN: "AB-C", //       TC_TT2_PRJ-01_008
  EMPTY: "", //                 TC_TT2_PRJ-01_009
  WHITESPACE: "     ", //       TC_TT2_PRJ-01_010
  NULL: null, //                TC_TT2_PRJ-01_012
} as const;

export const INVALID_NAME = {
  TOO_SHORT: "ab", //                        TC_TT2_PRJ-01_014
  TOO_LONG: "N".repeat(NAME_LEN.max + 1), // TC_TT2_PRJ-01_017
  WHITESPACE: "     ", //                    TC_TT2_PRJ-01_018
} as const;

export const INVALID_DESCRIPTION = {
  TOO_LONG: "D".repeat(DESC_MAX + 1), // TC_TT2_PRJ-01_021
} as const;

/** TC_TT2_PRJ-01_023 - raw body, thiếu dấu đóng ngoặc. */
export const MALFORMED_JSON_BODY = '{"key": "ABC", "name": "Bad JSON"';

/* ------------------------------------------------------------------ */
/* Giá trị invalid - POST /projects/:key/members (PRJ-04)              */
/* ------------------------------------------------------------------ */
export const INVALID_ROLE = {
  OUTSIDE_ENUM: "Owner", // TC_TT2_PRJ-04_004
  EMPTY: "", //             TC_TT2_PRJ-04_005
} as const;

export const INVALID_USER_ID = {
  MALFORMED: "not-an-id", // TC_TT2_PRJ-04_007
  NULL: null, //             TC_TT2_PRJ-04_008
} as const;
