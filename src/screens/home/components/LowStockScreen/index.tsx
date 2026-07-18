import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Card } from '@/components/Card';
import { ProductTile } from '@/components/ProductTile';
import { Tag } from '@/components/Tag';
import { groupThousands } from '@/constants/theme';
import type { LowStockProduct } from '../../utils/aggregate';
import { SubModal } from '../SubModal';
import styles from './styles';

export function LowStockScreen({
  items,
  onBack,
}: {
  items: LowStockProduct[];
  onBack: () => void;
}) {
  return (
    <SubModal
      visible
      title="Stok Menipis"
      sub={`${items.length} produk perlu restock`}
      onBack={onBack}
    >
      <ScrollView contentContainerStyle={styles.subScroll}>
        {items.map((it) => (
          <Card
            key={it.id}
            style={styles.stockCard}
          >
            <ProductTile
              name={it.name}
              imageUri={it.imageUri}
              size={56}
            />
            <View style={styles.stockInfo}>
              <Text style={styles.iotName}>{it.name}</Text>
              <Text style={styles.iotMetaText}>
                Stok minimal {groupThousands(it.stockMinimumQuantity)} dus
              </Text>
              <View style={styles.tagWrap}>
                <Tag tone="warn">Kurang {groupThousands(it.stockMinimumQuantity - it.stockQuantity)} dus</Tag>
              </View>
            </View>
            <TouchableOpacity
              style={styles.restockBtn}
              activeOpacity={0.8}
            >
              <Text style={styles.restockLabel}>Restock</Text>
            </TouchableOpacity>
          </Card>
        ))}
      </ScrollView>
    </SubModal>
  );
}
