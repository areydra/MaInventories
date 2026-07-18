import type { Product } from '@/db/products';

export interface StockStatus {
  label: string;
  tone: 'warn' | 'good' | 'mute';
}

/** Derives the stock badge label + tone from a product's quantity. Pure. */
export function stockStatus(p: Product): StockStatus {
  if (p.stockQuantity < 0) return { label: 'Stok minus', tone: 'warn' };
  if (p.stockQuantity === 0) return { label: 'Habis', tone: 'mute' };
  if (p.stockQuantity < p.stockMinimumQuantity) return { label: 'Menipis', tone: 'warn' };
  return { label: 'Aman', tone: 'good' };
}
