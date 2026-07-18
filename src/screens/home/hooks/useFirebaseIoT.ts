import { useEffect, useState } from 'react';
import { getProducts } from '@/db/products';
import { subscribeToIoT, type IoTSnapshot } from '@/services/firebase';
import { reconcileStock } from '../utils/reconcile';

export interface StockIssue {
  productId: number;
  name: string;
  imageUri: string | null;
  physicalStock: number;
  bookStock: number;
  discrepancy: number;
}

/** Subscribes to IoT weight readings and surfaces products whose physical stock differs from the books. */
export function useFirebaseIoT() {
  const [issues, setIssues] = useState<StockIssue[]>([]);

  useEffect(function subscribeIoT() {
    const unsubscribe = subscribeToIoT(async (snapshot: IoTSnapshot) => {
      const products = await getProducts();
      const results: StockIssue[] = [];

      for (const product of products) {
        const record = snapshot[product.code];
        if (!record) continue;
        const { iot_total_weight_item, weight_per_item } = record;
        if (!iot_total_weight_item || !weight_per_item) continue;

        const bookStock = product.stockQuantity;
        const { physicalStock, discrepancy } = reconcileStock(bookStock, iot_total_weight_item, weight_per_item);

        if (physicalStock === bookStock) continue;

        results.push({
          productId: product.id,
          name: product.name,
          imageUri: product.imageUri,
          physicalStock,
          bookStock,
          discrepancy,
        });
      }

      results.sort((a, b) => Math.abs(b.discrepancy) - Math.abs(a.discrepancy));
      setIssues(results);
    });

    return unsubscribe;
  }, []);

  return { issues };
}
