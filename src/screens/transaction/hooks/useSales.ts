import { useCallback, useEffect, useState } from 'react';
import { getSales, type TransactionSale } from '@/db/sales';

export function useSales() {
  const [sales, setSales] = useState<TransactionSale[]>([]);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(() => {
    return Promise.resolve()
      .then(() => setLoading(true))
      .then(getSales)
      .then((nextSales) => {
        setSales(nextSales);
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

  return { sales, loading, refresh };
}
