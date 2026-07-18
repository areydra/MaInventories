/** A contact is valid once it has a non-empty name. Pure — unit-testable. */
export function validateContact(name: string): boolean {
  return name.trim().length > 0;
}
