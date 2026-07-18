import { Text, TouchableOpacity, View } from 'react-native';
import { Card } from '@/components/Card';
import { ProductTile } from '@/components/ProductTile';
import { Tag } from '@/components/Tag';
import { Color, formatRupiah, groupThousands } from '@/constants/theme';
import type { Product } from '@/db/products';
import { stockStatus } from '../../utils/stockStatus';
import styles from './styles';

export function ProductCard({
  p,
  onEdit,
  onDelete,
}: {
  p: Product;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const status = stockStatus(p);
  const value = p.stockValue;
  const neg = p.stockQuantity < 0;

  return (
    <TouchableOpacity
      onPress={onEdit}
      onLongPress={onDelete}
      activeOpacity={0.85}
      style={styles.cardBtn}
    >
      <Card>
        <View style={styles.cardHeader}>
          <ProductTile
            name={p.name}
            imageUri={p.imageUri}
            size={48}
          />
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{p.name}</Text>
            <Text style={styles.productCode}>{p.code}</Text>
          </View>
          <Tag tone={status.tone}>{status.label}</Tag>
        </View>

        <View style={styles.divider} />

        <View style={styles.grid}>
          <View style={styles.gridRow}>
            <View style={styles.cell}>
              <Text style={styles.cellLabel}>Harga Beli</Text>
              <Text style={styles.cellValue}>{formatRupiah(p.costPrice)}</Text>
            </View>
            <View style={[styles.cell, styles.cellRight]}>
              <Text style={[styles.cellLabel, styles.textRight]}>Harga Jual</Text>
              <Text style={[styles.cellValue, styles.textRight]}>
                {formatRupiah(p.minimumSalePrice)}
              </Text>
            </View>
          </View>
          <View style={styles.gridRow}>
            <View style={styles.cell}>
              <Text style={styles.cellLabel}>Stok</Text>
              <Text style={[styles.cellValue, neg && { color: Color.warn }]}>
                {groupThousands(p.stockQuantity)}{' '}
                <Text style={styles.cellUnit}>· min {p.stockMinimumQuantity}</Text>
              </Text>
            </View>
            <View style={[styles.cell, styles.cellRight]}>
              <Text style={[styles.cellLabel, styles.textRight]}>Nilai Stok</Text>
              <Text style={[styles.cellValue, styles.textRight, neg && { color: Color.warn }]}>
                {formatRupiah(value)}
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}
