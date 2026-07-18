import { formatDateISO, startOfMonth } from '@/constants/theme';
import {
  getSalesRows,
  getTopProfitRows,
  getTopSalesRows,
  type TopProfitRow,
  type TopSalesRow,
} from '@/db/dashboard';
import { getProducts } from '@/db/products';
import { getProductsRevision } from '@/store/refreshBus';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  aggregateInventory,
  aggregateSales,
  computeLowStock,
  type DashboardInventory,
  type DashboardSales,
  type LowStockProduct,
} from '../utils/aggregate';

export interface DashboardData {
  inventory: DashboardInventory;
  sales: DashboardSales;
  lowStock: LowStockProduct[];
  topProfit: TopProfitRow[];
  topSales: TopSalesRow[];
  startDate: string;
  endDate: string;
}

/** Owns the dashboard's date range and orchestrates db reads + pure aggregation. */
export function useDashboard() {
  const today = new Date();
  const [startDate, setStartDate] = useState(formatDateISO(startOfMonth(today)));
  const [endDate, setEndDate] = useState(formatDateISO(today));
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const lastRev = useRef(getProductsRevision());

  const refresh = useCallback(() => {
    // End of range is exclusive: include the whole of `endDate` by querying < the next day.
    const endExclusive = formatDateISO(new Date(new Date(endDate).getTime() + 86400000));

    return Promise.resolve()
      .then(() => setLoading(true))
      .then(() => Promise.all([
        getProducts(),
        getSalesRows(startDate, endExclusive),
        getTopProfitRows(startDate, endExclusive),
        getTopSalesRows(startDate, endExclusive),
      ]))
      .then(([products, saleRows, profitRows, salesRows]) => {
        setData({
          inventory: aggregateInventory(products),
          sales: aggregateSales(saleRows),
          lowStock: computeLowStock(products),
          topProfit: profitRows,
          topSales: salesRows,
          startDate,
          endDate,
        });
        setLoading(false);
      })
      .catch((e) => {
        setLoading(false);
        throw e;
      });
  }, [startDate, endDate]);

  useEffect(function loadDashboardOnMount() {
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

  return { data, loading, refresh, startDate, setStartDate, endDate, setEndDate };
}
