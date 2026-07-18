import type { SaleAggRow } from '@/db/dashboard';
import type { Product } from '@/db/products';

export interface DashboardInventory {
  totalProducts: number;
  totalStock: number;
  totalStockValue: number;
}

export interface DashboardSales {
  totalSold: number;
  revenue: number;
  cost: number;
  profit: number;
}
export interface LowStockProduct {
  id: number;
  name: string;
  imageUri: string | null;
  stockQuantity: number;
  stockMinimumQuantity: number;
}

/** Inventory totals across all products. Pure. */
export function aggregateInventory(products: Product[]): DashboardInventory {
  return {
    totalProducts: products.length,
    totalStock: products.reduce((s, p) => s + p.stockQuantity, 0),
    totalStockValue: products.reduce((s, p) => s + p.stockValue, 0),
  };
}

/** Products below their minimum, worst-first. Pure. */
export function computeLowStock(products: Product[]): LowStockProduct[] {
  return products
    .filter((p) => p.stockQuantity < p.stockMinimumQuantity)
    .sort((a, b) => a.stockQuantity - b.stockQuantity)
    .map((p) => ({
      id: p.id,
      name: p.name,
      imageUri: p.imageUri,
      stockQuantity: p.stockQuantity,
      stockMinimumQuantity: p.stockMinimumQuantity,
    }));
}

/** Rolls per-line sale rows up into totals: units, revenue, cost, profit. Pure. */
export function aggregateSales(rows: SaleAggRow[]): DashboardSales {
  return rows.reduce(
    (acc, r) => ({
      totalSold: acc.totalSold + r.qty,
      revenue: acc.revenue + r.revenue * r.qty,
      cost: acc.cost + r.costPrice * r.qty,
      profit: acc.profit + (r.revenue - r.costPrice) * r.qty,
    }),
    { totalSold: 0, revenue: 0, cost: 0, profit: 0 }
  );
}
