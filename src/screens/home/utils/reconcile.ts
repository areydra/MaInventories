/**
 * Reconciles a product's book stock against an IoT physical-weight reading.
 * Pure — no I/O. Returns the physical count and the discrepancy vs. the books.
 */
export function reconcileStock(
  bookStock: number,
  iotWeight: number,
  weightPerItem: number,
): { physicalStock: number; discrepancy: number } {
  const physicalStock = Math.round(iotWeight / weightPerItem);
  const discrepancy =
    bookStock < 0
      ? Math.abs(bookStock) - physicalStock
      : Math.abs(physicalStock - bookStock);
  return { physicalStock, discrepancy };
}
