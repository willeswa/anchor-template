import type { Person } from "@anchor/shared-types";

let counter = 0;

export function makePerson(overrides: Partial<Person> = {}): Person {
  counter += 1;
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    displayName: `Test Person ${counter}`,
    primaryEmail: `person${counter}@example.com`,
    notes: null,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}
