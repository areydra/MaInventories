import { getCustomers, type Customer } from '@/db/customers';
import { getSuppliers, type Supplier } from '@/db/suppliers';
import { useCallback, useEffect, useState } from 'react';

export function useSuppliers() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);

  const refresh = useCallback(() => {
    return getSuppliers().then(setSuppliers);
  }, []);

  useEffect(function refreshOnMount() {
    refresh();
  }, [refresh]);

  return { suppliers, refresh };
}

export function useCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  const refresh = useCallback(() => {
    return getCustomers().then(setCustomers);
  }, []);

  useEffect(function refreshOnMount() {
    refresh();
  }, [refresh]);

  return { customers, refresh };
}
