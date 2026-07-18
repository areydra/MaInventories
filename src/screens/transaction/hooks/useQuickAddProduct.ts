import { useState } from 'react';
import { createProduct, getProducts, type Product } from '@/db/products';

interface QuickAddValues {
  name: string;
  code: string;
  costPrice: string;
  minSale: string;
  minStock: string;
}

// Plain (non-hook) I/O orchestration — numeric coercions and the lookup live
// here so React Compiler doesn't process them inside the hook's save flow.
async function createQuickProduct(form: QuickAddValues): Promise<Product | null> {
  const id = await createProduct({
    productID: '',
    code: form.code.trim(),
    name: form.name.trim(),
    imageUri: null,
    costPrice: Number(form.costPrice) || 0,
    minimumSalePrice: Number(form.minSale) || 0,
    stockQuantity: 0,
    stockMinimumQuantity: Number(form.minStock) || 0,
  });
  const all = await getProducts();
  return all.find((p) => p.id === id) ?? all[all.length - 1] ?? null;
}

/** Owns the quick-add-product form shown from inside the product picker. */
export function useQuickAddProduct(onAdded: (p: Product) => void) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [minSale, setMinSale] = useState('');
  const [minStock, setMinStock] = useState('');
  const [saving, setSaving] = useState(false);

  const valid = name.trim().length > 0 && code.trim().length > 0;

  const save = async () => {
    if (!valid || saving) return;
    setSaving(true);
    try {
      const newP = await createQuickProduct({ name, code, costPrice, minSale, minStock });
      if (newP) onAdded(newP);
      setSaving(false);
    } catch (e) {
      setSaving(false);
      throw e;
    }
  };

  return { name, setName, code, setCode, costPrice, setCostPrice, minSale, setMinSale, minStock, setMinStock, saving, valid, save };
}
