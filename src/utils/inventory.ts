// Pure inventory arithmetic — no I/O, no React. Unit-testable in isolation.
// The db layer (src/db/products.ts) holds the rows and side effects; the math lives here.

/** Value of stock on hand: cost per unit × quantity. */
export function computeStockValue(costPrice: number, quantity: number): number {
  return costPrice * quantity;
}

/**
 * Weighted-average cost after adding `addedQty` units bought at `purchaseCost`.
 * With no existing stock, the new cost is simply the purchase price.
 */
export function computeWeightedAvgCost(
  currentQty: number,
  currentCost: number,
  addedQty: number,
  purchaseCost: number,
): number {
  if (currentQty === 0) return purchaseCost;
  return (currentQty * currentCost + addedQty * purchaseCost) / (currentQty + addedQty);
}

/**
 * Cost price restored after removing a prior purchase of `removedQty` units at
 * `removedCost` — the inverse of {@link computeWeightedAvgCost}. Returns 0 when
 * no stock remains after the removal (nothing left to carry a cost).
 */
export function reverseWeightedAvgCost(
  currentQty: number,
  currentCost: number,
  removedQty: number,
  removedCost: number,
): number {
  const qtyBefore = currentQty - removedQty;
  if (qtyBefore === 0) return 0;
  const currentTotalValue = currentCost * currentQty;
  const removedValue = removedCost * removedQty;
  return (currentTotalValue - removedValue) / qtyBefore;
}
