import { applyPurchaseCOGS, reversePurchaseCOGS } from './products';
import { getDB } from './index';
import { bumpProductsRevision } from '@/store/refreshBus';

export interface PurchaseItem {
  id: number;
  purchaseItemID: string;
  transactionPurchaseId: number;
  productId: number;
  quantity: number;
  costPrice: number;
  minimumSalePrice: number;
  productName?: string; // joined from products in getPurchases()
}

export interface TransactionPurchase {
  id: number;
  transactionID: string;
  date: string;
  note: string;
  supplierId: number;
  supplierName?: string;
  items?: PurchaseItem[];
}

export async function getPurchases(): Promise<TransactionPurchase[]> {
  const db = getDB();
  const rows = await db.getAllAsync<TransactionPurchase & { supplierName: string }>(
    `SELECT tp.*, s.name AS supplierName
     FROM transaction_purchases tp
     LEFT JOIN suppliers s ON s.id = tp.supplierId
     ORDER BY tp.date DESC, tp.id DESC`
  );
  for (const row of rows) {
    row.items = await db.getAllAsync<PurchaseItem>(
      `SELECT pi.*, p.name AS productName FROM purchase_items pi
       LEFT JOIN products p ON p.id = pi.productId
       WHERE pi.transactionPurchaseId = ?`, [row.id]
    );
  }
  return rows;
}

export interface NewPurchaseItem {
  productId: number;
  quantity: number;
  costPrice: number;
  minimumSalePrice: number;
}

export async function createPurchase(
  data: { date: string; note: string; supplierId: number },
  items: NewPurchaseItem[]
): Promise<void> {
  const db = getDB();
  await db.withTransactionAsync(async () => {
    const res = await db.runAsync(
      'INSERT INTO transaction_purchases (transactionID, date, note, supplierId) VALUES (?, ?, ?, ?)',
      ['', data.date, data.note, data.supplierId]
    );
    const txId = res.lastInsertRowId;
    for (const it of items) {
      await db.runAsync(
        'INSERT INTO purchase_items (purchaseItemID, transactionPurchaseId, productId, quantity, costPrice, minimumSalePrice) VALUES (?,?,?,?,?,?)',
        ['', txId, it.productId, it.quantity, it.costPrice, it.minimumSalePrice]
      );
      await applyPurchaseCOGS(it.productId, it.quantity, it.costPrice, it.minimumSalePrice);
    }
  });
  bumpProductsRevision();
}

export async function updatePurchase(
  txId: number,
  data: { date: string; note: string; supplierId: number },
  items: NewPurchaseItem[]
): Promise<void> {
  const db = getDB();
  await db.withTransactionAsync(async () => {
    // Reverse old items
    const oldItems = await db.getAllAsync<PurchaseItem>(
      'SELECT * FROM purchase_items WHERE transactionPurchaseId = ?', [txId]
    );
    for (const old of oldItems) {
      await reversePurchaseCOGS(old.productId, old.quantity, old.costPrice);
    }
    await db.runAsync('DELETE FROM purchase_items WHERE transactionPurchaseId = ?', [txId]);
    await db.runAsync(
      'UPDATE transaction_purchases SET date=?, note=?, supplierId=? WHERE id=?',
      [data.date, data.note, data.supplierId, txId]
    );
    // Apply new items
    for (const it of items) {
      await db.runAsync(
        'INSERT INTO purchase_items (purchaseItemID, transactionPurchaseId, productId, quantity, costPrice, minimumSalePrice) VALUES (?,?,?,?,?,?)',
        ['', txId, it.productId, it.quantity, it.costPrice, it.minimumSalePrice]
      );
      await applyPurchaseCOGS(it.productId, it.quantity, it.costPrice, it.minimumSalePrice);
    }
  });
  bumpProductsRevision();
}

export async function deletePurchase(txId: number): Promise<void> {
  const db = getDB();
  await db.withTransactionAsync(async () => {
    const items = await db.getAllAsync<PurchaseItem>(
      'SELECT * FROM purchase_items WHERE transactionPurchaseId = ?', [txId]
    );
    for (const it of items) {
      await reversePurchaseCOGS(it.productId, it.quantity, it.costPrice);
    }
    await db.runAsync('DELETE FROM purchase_items WHERE transactionPurchaseId = ?', [txId]);
    await db.runAsync('DELETE FROM transaction_purchases WHERE id = ?', [txId]);
  });
  bumpProductsRevision();
}
