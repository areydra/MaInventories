import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { createProduct, updateProduct, type Product } from '@/db/products';
import { validateProduct } from '../utils/validateProduct';

interface ProductFormValues {
  name: string;
  code: string;
  costPrice: string;
  minSalePrice: string;
  stock: string;
  minStock: string;
  imageUri: string | null;
}

// Plain (non-hook) I/O orchestration — the numeric coercions and create/update
// branching live here so React Compiler doesn't process them inside the hook.
async function persistProduct(product: Product | null, form: ProductFormValues): Promise<void> {
  const data = {
    productID: product?.productID ?? '',
    code: form.code.trim(),
    name: form.name.trim(),
    imageUri: form.imageUri,
    costPrice: Number(form.costPrice) || 0,
    minimumSalePrice: Number(form.minSalePrice) || 0,
    stockQuantity: Number(form.stock) || 0,
    stockMinimumQuantity: Number(form.minStock) || 0,
  };
  if (product === null) {
    await createProduct(data);
  } else {
    await updateProduct(product.id, {
      code: data.code,
      name: data.name,
      imageUri: data.imageUri,
      minimumSalePrice: data.minimumSalePrice,
      stockQuantity: data.stockQuantity,
      stockMinimumQuantity: data.stockMinimumQuantity,
    });
  }
}

/** Owns the add/edit product form: field state, image pick, validation, persistence. */
export function useProductForm(product: Product | null, onSaved: () => void) {
  const isNew = product === null;
  const [name, setName] = useState(product?.name ?? '');
  const [code, setCode] = useState(product?.code ?? '');
  const [costPrice, setCostPrice] = useState(String(product?.costPrice ?? ''));
  const [minSalePrice, setMinSalePrice] = useState(String(product?.minimumSalePrice ?? ''));
  const [stock, setStock] = useState(String(product?.stockQuantity ?? ''));
  const [minStock, setMinStock] = useState(String(product?.stockMinimumQuantity ?? ''));
  const [imageUri, setImageUri] = useState<string | null>(product?.imageUri ?? null);
  const [saving, setSaving] = useState(false);

  const valid = validateProduct({ name, code, minStock });

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const save = async () => {
    if (!valid || saving) return;
    setSaving(true);
    try {
      await persistProduct(product, { name, code, costPrice, minSalePrice, stock, minStock, imageUri });
      onSaved();
      setSaving(false);
    } catch (e) {
      setSaving(false);
      throw e;
    }
  };

  return {
    isNew, name, setName, code, setCode, costPrice, setCostPrice,
    minSalePrice, setMinSalePrice, stock, setStock, minStock, setMinStock,
    imageUri, saving, valid, pickImage, save,
  };
}
