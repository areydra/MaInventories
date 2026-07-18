import { getDB } from './index';

export interface SaleAggRow {
  qty: number;
  revenue: number;
  costPrice: number;
}

export interface TopProfitRow {
  productId: number;
  name: string;
  profit: number;
}

export interface TopSalesRow {
  productId: number;
  name: string;
  totalQty: number;
}

/** Per-line sale rows in a date range [start, end) — raw data for sales aggregation. */
export async function getSalesRows(start: string, end: string): Promise<SaleAggRow[]> {
  return getDB().getAllAsync<SaleAggRow>(
    `SELECT si.quantity AS qty, si.customSalePrice AS revenue, p.costPrice AS costPrice
     FROM sale_items si
     JOIN transaction_sales ts ON ts.id = si.transactionSaleId
     JOIN products p ON p.id = si.productId
     WHERE ts.date >= ? AND ts.date < ?`,
    [start, end]
  );
}

/** Top products by profit in a date range [start, end). */
export async function getTopProfitRows(start: string, end: string): Promise<TopProfitRow[]> {
  return getDB().getAllAsync<TopProfitRow>(
    `SELECT si.productId, p.name, SUM((si.customSalePrice - p.costPrice) * si.quantity) AS profit
     FROM sale_items si
     JOIN transaction_sales ts ON ts.id = si.transactionSaleId
     JOIN products p ON p.id = si.productId
     WHERE ts.date >= ? AND ts.date < ?
     GROUP BY si.productId
     ORDER BY profit DESC
     LIMIT 10`,
    [start, end]
  );
}

/** Top products by quantity sold in a date range [start, end). */
export async function getTopSalesRows(start: string, end: string): Promise<TopSalesRow[]> {
  return getDB().getAllAsync<TopSalesRow>(
    `SELECT si.productId, p.name, SUM(si.quantity) AS totalQty
     FROM sale_items si
     JOIN transaction_sales ts ON ts.id = si.transactionSaleId
     JOIN products p ON p.id = si.productId
     WHERE ts.date >= ? AND ts.date < ?
     GROUP BY si.productId
     ORDER BY totalQty DESC
     LIMIT 10`,
    [start, end]
  );
}
