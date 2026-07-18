import type { Product } from '@/db/products';

export type TxSeg = 'sale' | 'purchase';

export interface FormItem {
  key: string;
  product: Product;
  qty: number;
  costPrice: number;
  minSalePrice: number;
}
