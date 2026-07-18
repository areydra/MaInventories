import { useCallback, useEffect, useState } from 'react';
import { getPurchases, type TransactionPurchase } from '@/db/purchases';

export function usePurchases() {
  const [purchases, setPurchases] = useState<TransactionPurchase[]>([]);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(() => {
    return Promise.resolve()
      .then(() => setLoading(true))
      .then(getPurchases)
      .then((nextPurchases) => {
        setPurchases(nextPurchases);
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

  return { purchases, loading, refresh };
}
