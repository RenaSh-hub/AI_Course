import { faker } from '@faker-js/faker';

export type UserRole = 'ADMIN' | 'EDITOR' | 'VIEWER';

export type UserInput = {
  name: string;
  email: string;
  password: string;
  role: UserRole;
};

/**
 * Happy-path user payload for Settings → Add User.
 * Emails are prefixed `qa-ds214-` so runs are identifiable; password length ≥ 8.
 */
export function buildUser(overrides: Partial<UserInput> = {}): UserInput {
  const suffix = faker.string.alphanumeric(8).toLowerCase();
  return {
    name: `QA ${faker.person.fullName()} ${suffix}`,
    email: `qa-ds214-${suffix}@college.edu`,
    password: faker.internet.password({ length: 12 }),
    role: 'EDITOR',
    ...overrides,
  };
}

/**
 * Builds a password of an exact length (for boundary tests).
 */
export function buildPasswordOfLength(length: number): string {
  return faker.string.alphanumeric({ length });
}
