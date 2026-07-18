import { bumpProductsRevision } from '@/store/refreshBus';
import { getDB } from './index';
import { applySaleStock, reverseSaleStock } from './products';

export interface SaleItem {
  id: number;
  saleItemID: string;
  transactionSaleId: number;
  productId: number;
  quantity: number;
  minimumSalePrice: number;
  customSalePrice: number;
  productName?: string;
  productCostPrice?: number;
}

export interface TransactionSale {
  id: number;
  transactionID: string;
  date: string;
  note: string;
  customerId: number;
  customerName?: string;
  items?: SaleItem[];
}

export async function getSales(): Promise<TransactionSale[]> {
  const db = getDB();
  const rows = await db.getAllAsync<TransactionSale & { customerName: string }>(
    `SELECT ts.*, c.name AS customerName
     FROM transaction_sales ts
     LEFT JOIN customers c ON c.id = ts.customerId
     ORDER BY ts.date DESC, ts.id DESC`
  );
  for (const row of rows) {
    const items = await db.getAllAsync<SaleItem & { productName: string; productCostPrice: number }>(
      `SELECT si.*, p.name AS productName, p.costPrice AS productCostPrice
       FROM sale_items si
       LEFT JOIN products p ON p.id = si.productId
       WHERE si.transactionSaleId = ?`, [row.id]
    );
    row.items = items;
  }
  return rows;
}

export interface NewSaleItem {
  productId: number;
  quantity: number;
  minimumSalePrice: number;
  customSalePrice: number;
}

export async function createSale(
  data: { date: string; note: string; customerId: number },
  items: NewSaleItem[]
): Promise<void> {
  const db = getDB();
  await db.withTransactionAsync(async () => {
    const res = await db.runAsync(
      'INSERT INTO transaction_sales (transactionID, date, note, customerId) VALUES (?,?,?,?)',
      ['', data.date, data.note, data.customerId]
    );
    const txId = res.lastInsertRowId;
    for (const it of items) {
      await db.runAsync(
        'INSERT INTO sale_items (saleItemID, transactionSaleId, productId, quantity, minimumSalePrice, customSalePrice) VALUES (?,?,?,?,?,?)',
        ['', txId, it.productId, it.quantity, it.minimumSalePrice, it.customSalePrice]
      );
      await applySaleStock(it.productId, it.quantity);
    }
  });
  bumpProductsRevision();
}

export async function updateSale(
  txId: number,
  data: { date: string; note: string; customerId: number },
  items: NewSaleItem[]
): Promise<void> {
  const db = getDB();
  await db.withTransactionAsync(async () => {
    const oldItems = await db.getAllAsync<SaleItem>(
      'SELECT * FROM sale_items WHERE transactionSaleId = ?', [txId]
    );
    for (const old of oldItems) {
      await reverseSaleStock(old.productId, old.quantity);
    }
    await db.runAsync('DELETE FROM sale_items WHERE transactionSaleId = ?', [txId]);
    await db.runAsync(
      'UPDATE transaction_sales SET date=?, note=?, customerId=? WHERE id=?',
      [data.date, data.note, data.customerId, txId]
    );
    for (const it of items) {
      await db.runAsync(
        'INSERT INTO sale_items (saleItemID, transactionSaleId, productId, quantity, minimumSalePrice, customSalePrice) VALUES (?,?,?,?,?,?)',
        ['', txId, it.productId, it.quantity, it.minimumSalePrice, it.customSalePrice]
      );
      await applySaleStock(it.productId, it.quantity);
    }
  });
  bumpProductsRevision();
}

export async function deleteSale(txId: number): Promise<void> {
  const db = getDB();
  await db.withTransactionAsync(async () => {
    const items = await db.getAllAsync<SaleItem>(
      'SELECT * FROM sale_items WHERE transactionSaleId = ?', [txId]
    );
    for (const it of items) {
      await reverseSaleStock(it.productId, it.quantity);
    }
    await db.runAsync('DELETE FROM sale_items WHERE transactionSaleId = ?', [txId]);
    await db.runAsync('DELETE FROM transaction_sales WHERE id = ?', [txId]);
  });
  bumpProductsRevision();
}
