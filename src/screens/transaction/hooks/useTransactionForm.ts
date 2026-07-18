import { useCallback, useState } from 'react';
import { formatDateISO } from '@/constants/theme';
import { getCustomers, type Customer } from '@/db/customers';
import { getProducts, type Product } from '@/db/products';
import { createPurchase, updatePurchase, type TransactionPurchase } from '@/db/purchases';
import { createSale, updateSale, type TransactionSale } from '@/db/sales';
import { getSuppliers, type Supplier } from '@/db/suppliers';
import { mergeLineItem, txTotal, validateTransaction } from '../utils/tx';
import type { FormItem, TxSeg } from '../types';

interface TxFormData {
  contactId: number;
  date: string;
  note: string;
  items: FormItem[];
}

// Plain (non-hook) I/O orchestration — the purchase/sale branching and item
// mapping live here so React Compiler doesn't process them inside the hook.
async function persistTransaction(
  seg: TxSeg,
  tx: TransactionPurchase | TransactionSale | null,
  data: TxFormData,
): Promise<void> {
  const isNew = tx === null;
  if (seg === 'purchase') {
    const txData = { date: data.date, note: data.note, supplierId: data.contactId };
    const txItems = data.items.map((it) => ({ productId: it.product.id, quantity: it.qty, costPrice: it.costPrice, minimumSalePrice: it.minSalePrice }));
    if (isNew) await createPurchase(txData, txItems);
    else await updatePurchase(tx!.id, txData, txItems);
  } else {
    const txData = { date: data.date, note: data.note, customerId: data.contactId };
    const txItems = data.items.map((it) => ({ productId: it.product.id, quantity: it.qty, minimumSalePrice: it.minSalePrice, customSalePrice: it.costPrice }));
    if (isNew) await createSale(txData, txItems);
    else await updateSale(tx!.id, txData, txItems);
  }
}

/** Owns the whole add/edit transaction form: contact, date, note, line items, and persistence. */
export function useTransactionForm(
  seg: TxSeg,
  tx: TransactionPurchase | TransactionSale | null,
  onSaved: () => void,
) {
  const isPurchase = seg === 'purchase';
  const isNew = tx === null;

  const [contactId, setContactId] = useState<number | null>(
    tx ? (isPurchase ? (tx as TransactionPurchase).supplierId : (tx as TransactionSale).customerId) : null
  );
  const [contactName, setContactName] = useState<string>(
    tx ? (isPurchase ? (tx as TransactionPurchase).supplierName ?? '' : (tx as TransactionSale).customerName ?? '') : ''
  );
  const [date, setDate] = useState(tx?.date ?? formatDateISO(new Date()));
  const [note, setNote] = useState(tx?.note ?? '');
  const [items, setItems] = useState<FormItem[]>(() => {
    if (!tx?.items) return [];
    return tx.items.map((it: any, i: number) => ({
      key: String(i),
      product: { id: it.productId, name: it.productName ?? '', costPrice: it.costPrice ?? 0, minimumSalePrice: it.minimumSalePrice ?? 0 } as Product,
      qty: it.quantity,
      costPrice: isPurchase ? it.costPrice : it.customSalePrice,
      minSalePrice: it.minimumSalePrice ?? 0,
    }));
  });

  const [showContactPicker, setShowContactPicker] = useState(false);
  const [showProductPicker, setShowProductPicker] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [contacts, setContacts] = useState<(Supplier | Customer)[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [saving, setSaving] = useState(false);

  const loadContacts = useCallback(async () => {
    setContacts(isPurchase ? await getSuppliers() : await getCustomers());
  }, [isPurchase]);

  const loadProducts = useCallback(async () => {
    setProducts(await getProducts());
  }, []);

  const valid = validateTransaction(contactId, items, isPurchase);

  const addItem = (product: Product) => {
    setItems((prev) => mergeLineItem(prev, product, isPurchase));
  };

  const updateItem = (key: string, updates: Partial<FormItem>) => {
    setItems((prev) => prev.map((x) => (x.key === key ? { ...x, ...updates } : x)));
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((x) => x.key !== key));
  };

  const save = async () => {
    if (!valid || saving) return;
    setSaving(true);
    try {
      await persistTransaction(seg, tx, { contactId: contactId!, date, note, items });
      onSaved();
      setSaving(false);
    } catch (e) {
      setSaving(false);
      throw e;
    }
  };

  const totalValue = txTotal(items);

  return {
    isPurchase, isNew,
    contactId, setContactId, contactName, setContactName,
    date, setDate, note, setNote,
    items, totalValue, valid, saving,
    showContactPicker, setShowContactPicker,
    showProductPicker, setShowProductPicker,
    showAddProduct, setShowAddProduct,
    contacts, products,
    loadContacts, loadProducts,
    addItem, updateItem, removeItem, save,
  };
}
