import type { Product } from '@/db/products';
import type { FormItem } from '../types';

/** Sum of a form's line items (quantity × unit price). Pure. */
export function txTotal(items: { qty: number; costPrice: number }[]): number {
  return items.reduce((s, it) => s + it.qty * it.costPrice, 0);
}

/**
 * Default unit price when adding a product to a transaction:
 * purchase → its cost price; sale → its minimum sale price (falling back to cost).
 */
export function pickDefaultPrice(product: Product, isPurchase: boolean): number {
  return isPurchase
    ? product.costPrice
    : (product.minimumSalePrice > 0 ? product.minimumSalePrice : product.costPrice);
}

/**
 * Adds a product to the line items — incrementing quantity if already present,
 * otherwise appending a new row with its default price. Returns a new array.
 */
export function mergeLineItem(items: FormItem[], product: Product, isPurchase: boolean): FormItem[] {
  const existing = items.find((it) => it.product.id === product.id);
  if (existing) {
    return items.map((it) => (it.product.id === product.id ? { ...it, qty: it.qty + 1 } : it));
  }
  return [
    ...items,
    {
      key: String(Date.now()),
      product,
      qty: 1,
      costPrice: pickDefaultPrice(product, isPurchase),
      minSalePrice: product.minimumSalePrice,
    },
  ];
}

/** A transaction is valid with a contact, at least one item, and sane per-item prices. Pure. */
export function validateTransaction(contactId: number | null, items: FormItem[], isPurchase: boolean): boolean {
  return (
    contactId !== null &&
    items.length > 0 &&
    items.every((it) => it.qty > 0 && it.costPrice > 0 && (!isPurchase || it.minSalePrice > 0))
  );
}

interface ProfitItem {
  customSalePrice: number;
  quantity: number;
  productCostPrice?: number;
}

/** Profit of a set of sale items: revenue − cost of goods. Pure. */
export function calcProfit(items: ProfitItem[]): number {
  return items.reduce(
    (sum, it) => sum + it.customSalePrice * it.quantity - (it.productCostPrice ?? 0) * it.quantity,
    0
  );
}
