import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getProducts, type Product } from '@/db/products';
import { getProductsRevision } from '@/store/refreshBus';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const lastRev = useRef(getProductsRevision());

  const refresh = useCallback(() => {
    return Promise.resolve()
      .then(() => setLoading(true))
      .then(getProducts)
      .then((nextProducts) => {
        setProducts(nextProducts);
        setLoading(false);
      })
      .catch((e) => {
        setLoading(false);
        throw e;
      });
  }, []);

  useEffect(function refreshOnMount() {
    refresh();
  }, [refresh]);

  // Re-fetch when returning to this screen if product data changed elsewhere.
  useFocusEffect(
    useCallback(function refetchOnProductChange() {
      if (getProductsRevision() !== lastRev.current) {
        lastRev.current = getProductsRevision();
        refresh();
      }
    }, [refresh]),
  );

  return { products, loading, refresh };
}
