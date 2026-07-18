import { getDB } from './index';
import { bumpProductsRevision } from '@/store/refreshBus';
import { computeStockValue, computeWeightedAvgCost, reverseWeightedAvgCost } from '@/utils/inventory';

export interface Product {
  id: number;
  productID: string;
  code: string;
  name: string;
  imageUri: string | null;
  costPrice: number;
  minimumSalePrice: number;
  stockQuantity: number;
  stockMinimumQuantity: number;
  stockValue: number;
}

export async function getProducts(): Promise<Product[]> {
  const db = getDB();
  return db.getAllAsync<Product>('SELECT * FROM products ORDER BY name COLLATE NOCASE ASC');
}

export async function getProductById(id: number): Promise<Product | null> {
  const db = getDB();
  return db.getFirstAsync<Product>('SELECT * FROM products WHERE id = ?', [id]);
}

export async function getProductByCode(code: string): Promise<Product | null> {
  const db = getDB();
  return db.getFirstAsync<Product>('SELECT * FROM products WHERE code = ?', [code]);
}

export async function createProduct(p: Omit<Product, 'id' | 'stockValue'>): Promise<number> {
  const db = getDB();
  const stockValue = computeStockValue(p.costPrice, p.stockQuantity);
  const result = await db.runAsync(
    `INSERT INTO products (productID, code, name, imageUri, costPrice, minimumSalePrice, stockQuantity, stockMinimumQuantity, stockValue)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [p.productID, p.code, p.name, p.imageUri ?? null, p.costPrice, p.minimumSalePrice, p.stockQuantity, p.stockMinimumQuantity, stockValue]
  );
  bumpProductsRevision();
  return result.lastInsertRowId;
}

export async function updateProduct(id: number, p: Partial<Omit<Product, 'id'>>): Promise<void> {
  const db = getDB();
  const current = await getProductById(id);
  if (!current) return;
  const merged = { ...current, ...p };
  merged.stockValue = computeStockValue(merged.costPrice, merged.stockQuantity);
  await db.runAsync(
    `UPDATE products SET productID=?, code=?, name=?, imageUri=?, costPrice=?, minimumSalePrice=?, stockQuantity=?, stockMinimumQuantity=?, stockValue=? WHERE id=?`,
    [merged.productID, merged.code, merged.name, merged.imageUri, merged.costPrice, merged.minimumSalePrice, merged.stockQuantity, merged.stockMinimumQuantity, merged.stockValue, id]
  );
  bumpProductsRevision();
}

export async function deleteProduct(id: number): Promise<void> {
  const db = getDB();
  await db.runAsync('DELETE FROM products WHERE id = ?', [id]);
  bumpProductsRevision();
}

// Called inside a transaction during purchase operations
export async function applyPurchaseCOGS(
  productId: number,
  addedQty: number,
  purchaseCostPrice: number,
  minimumSalePrice: number
): Promise<void> {
  const db = getDB();
  const product = await getProductById(productId);
  if (!product) return;

  const newCostPrice = computeWeightedAvgCost(
    product.stockQuantity,
    product.costPrice,
    addedQty,
    purchaseCostPrice,
  );
  const newQty = product.stockQuantity + addedQty;
  const newStockValue = computeStockValue(newCostPrice, newQty);

  await db.runAsync(
    `UPDATE products SET costPrice=?, minimumSalePrice=?, stockQuantity=?, stockValue=? WHERE id=?`,
    [newCostPrice, minimumSalePrice, newQty, newStockValue, productId]
  );
}

export async function reversePurchaseCOGS(
  productId: number,
  oldQty: number,
  oldCostPrice: number
): Promise<void> {
  const db = getDB();
  const product = await getProductById(productId);
  if (!product) return;

  const qtyBefore = product.stockQuantity - oldQty;
  const restoredCostPrice = reverseWeightedAvgCost(
    product.stockQuantity,
    product.costPrice,
    oldQty,
    oldCostPrice,
  );
  const restoredStockValue = computeStockValue(restoredCostPrice, qtyBefore);

  await db.runAsync(
    `UPDATE products SET costPrice=?, stockQuantity=?, stockValue=? WHERE id=?`,
    [restoredCostPrice, qtyBefore, restoredStockValue, productId]
  );
}

export async function applySaleStock(productId: number, qty: number): Promise<void> {
  const db = getDB();
  const product = await getProductById(productId);
  if (!product) return;
  const newQty = product.stockQuantity - qty;
  const newStockValue = computeStockValue(product.costPrice, newQty);
  await db.runAsync(
    `UPDATE products SET stockQuantity=?, stockValue=? WHERE id=?`,
    [newQty, newStockValue, productId]
  );
}

export async function reverseSaleStock(productId: number, qty: number): Promise<void> {
  const db = getDB();
  const product = await getProductById(productId);
  if (!product) return;
  const newQty = product.stockQuantity + qty;
  const newStockValue = computeStockValue(product.costPrice, newQty);
  await db.runAsync(
    `UPDATE products SET stockQuantity=?, stockValue=? WHERE id=?`,
    [newQty, newStockValue, productId]
  );
}
