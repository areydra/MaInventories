import { useCallback } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Card } from '@/components/Card';
import { IconMinus, IconPencil } from '@/components/Icons';
import { ProductTile } from '@/components/ProductTile';
import { Color, formatRupiah, groupThousands } from '@/constants/theme';
import { Stepper } from '../Stepper';
import type { FormItem, TxSeg } from '../../types';
import styles from './styles';

export function ItemCard({
  item,
  seg,
  onChange,
  onRemove,
}: {
  item: FormItem;
  seg: TxSeg;
  onChange: (updates: Partial<FormItem>) => void;
  onRemove: () => void;
}) {
  const isPurchase = seg === 'purchase';
  const total = item.qty * item.costPrice;

  const handleChangeCostPrice = useCallback(
    (t: string) => onChange({ costPrice: parseInt(t.replace(/\./g, ''), 10) || 0 }),
    [onChange],
  );
  const handleChangeMinSalePrice = useCallback(
    (t: string) => onChange({ minSalePrice: parseInt(t.replace(/\./g, ''), 10) || 0 }),
    [onChange],
  );
  const handleChangeQty = useCallback((q: number) => onChange({ qty: q }), [onChange]);

  return (
    <Card style={styles.card}>
      <View style={styles.itemHeader}>
        {isPurchase ? null : (
          <ProductTile
            name={item.product.name}
            size={44}
          />
        )}
        <View style={styles.itemInfo}>
          <Text style={styles.itemName}>{item.product.name}</Text>
          {!isPurchase && (
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Rp</Text>
              <TextInput
                value={groupThousands(item.costPrice)}
                keyboardType="numeric"
                onChangeText={handleChangeCostPrice}
                style={styles.priceInput}
              />
              <IconPencil
                size={14}
                color={Color.ink3}
                strokeWidth={1.8}
              />
            </View>
          )}
        </View>
        <Stepper
          qty={item.qty}
          onChange={handleChangeQty}
        />
        <TouchableOpacity
          onPress={onRemove}
          style={styles.removeBtn}
        >
          <IconMinus
            size={18}
            color={Color.red}
            strokeWidth={2.2}
          />
        </TouchableOpacity>
      </View>

      {isPurchase && (
        <>
          <View style={styles.divider} />
          <View style={styles.purchasePrices}>
            <ProductTile
              name={item.product.name}
              size={52}
            />
            <View style={styles.itemInfo}>
              <Text style={styles.priceLabel}>Harga Beli</Text>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Rp</Text>
                <TextInput
                  value={groupThousands(item.costPrice)}
                  keyboardType="numeric"
                  onChangeText={handleChangeCostPrice}
                  style={styles.priceInput}
                />
                <IconPencil
                  size={14}
                  color={Color.ink3}
                  strokeWidth={1.8}
                />
              </View>
            </View>
            <View style={styles.vertDivider} />
            <View style={styles.itemInfo}>
              <Text style={styles.priceLabel}>Harga Jual Min.</Text>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Rp</Text>
                <TextInput
                  value={groupThousands(item.minSalePrice)}
                  keyboardType="numeric"
                  onChangeText={handleChangeMinSalePrice}
                  style={styles.priceInput}
                />
                <IconPencil
                  size={14}
                  color={Color.ink3}
                  strokeWidth={1.8}
                />
              </View>
            </View>
          </View>
        </>
      )}

      <View style={styles.divider} />
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{formatRupiah(total)}</Text>
      </View>
    </Card>
  );
}
