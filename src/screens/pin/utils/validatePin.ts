/** Pure PIN check — trivially unit-testable. */
export function validatePin(entered: string, correct: string): boolean {
  return entered === correct;
}
