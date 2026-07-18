/** A product form is valid with a name, a code, and a positive minimum stock. Pure. */
export function validateProduct(input: { name: string; code: string; minStock: string }): boolean {
  return input.name.trim().length > 0 && input.code.trim().length > 0 && Number(input.minStock) > 0;
}
