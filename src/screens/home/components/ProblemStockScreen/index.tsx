import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Card } from '@/components/Card';
import { ProductTile } from '@/components/ProductTile';
import { Tag } from '@/components/Tag';
import { groupThousands } from '@/constants/theme';
import type { StockIssue } from '../../hooks/useFirebaseIoT';
import { SubModal } from '../SubModal';
import styles from './styles';

export function ProblemStockScreen({
  issues,
  onBack,
}: {
  issues: StockIssue[];
  onBack: () => void;
}) {
  return (
    <SubModal
      visible
      title="Stok Bermasalah"
      sub={`${issues.length} produk berbeda`}
      onBack={onBack}
    >
      <ScrollView contentContainerStyle={styles.subScroll}>
        {issues.length === 0 && (
          <Text style={styles.emptyText}>Tidak ada selisih stok</Text>
        )}
        {issues.map((it) => (
          <Card
            key={it.productId}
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
                Fisik {it.physicalStock} · Catatan {groupThousands(it.bookStock)}
              </Text>
              <View style={styles.tagWrap}>
                <Tag tone="warn">Selisih {groupThousands(it.discrepancy)}</Tag>
              </View>
            </View>
            <TouchableOpacity
              style={styles.restockBtn}
              activeOpacity={0.8}
            >
              <Text style={styles.restockLabel}>Cek</Text>
            </TouchableOpacity>
          </Card>
        ))}
      </ScrollView>
    </SubModal>
  );
}
