import { faker } from "@faker-js/faker";

export const BODY_LEN = { min: 1, max: 2000 };

export const textOfLength = (length: number) => faker.string.alpha({ length });

/** Body comment hợp lệ thông thường. */
export const buildBody = () => faker.lorem.sentence();

// ---- Boundary (valid side) ----
export const buildBodyMin = () => textOfLength(BODY_LEN.min); // 1
export const buildBodyMax = () => textOfLength(BODY_LEN.max); // 2000
