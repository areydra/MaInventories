import { Text, TouchableOpacity, View } from 'react-native';
import { Card } from '@/components/Card';
import { IconMinus, IconPencil, IconPrint } from '@/components/Icons';
import { Color, formatDateDisplay, formatRupiah } from '@/constants/theme';
import type { TransactionPurchase } from '@/db/purchases';
import type { TransactionSale } from '@/db/sales';
import { calcProfit } from '../../utils/tx';
import type { TxSeg } from '../../types';
import styles from './styles';

export function TxCard({
  tx,
  seg,
  onEdit,
  onDelete,
  onPrint,
}: {
  tx: TransactionPurchase | TransactionSale;
  seg: TxSeg;
  onEdit: () => void;
  onDelete: () => void;
  onPrint: () => void;
}) {
  const isPurchase = seg === 'purchase';
  const items = tx.items ?? [];
  const total = items.reduce((s, it: any) => s + (isPurchase ? it.costPrice : it.customSalePrice) * it.quantity, 0);
  const qty = items.reduce((s, it: any) => s + it.quantity, 0);
  const name = isPurchase ? (tx as TransactionPurchase).supplierName : (tx as TransactionSale).customerName;
  const profit = !isPurchase ? calcProfit(items as any) : 0;

  return (
    <Card style={styles.card}>
      <View style={styles.txHeader}>
        <View style={styles.txAvatar}>
          <Text style={styles.txAvatarText}>{(name ?? '?')[0].toUpperCase()}</Text>
        </View>
        <View style={styles.txInfo}>
          <Text style={styles.txName}>{name ?? '—'}</Text>
          <Text style={styles.txDate}>{formatDateDisplay(tx.date)}</Text>
        </View>
        <View style={styles.txAmount}>
          <Text style={styles.txTotal}>{formatRupiah(total)}</Text>
          <Text style={styles.txMeta}>{items.length} item · {qty} qty</Text>
        </View>
      </View>

      {!isPurchase && (
        <View style={styles.profitBanner}>
          <Text style={styles.profitLabel}>Keuntungan</Text>
          <Text style={styles.profitValue}>{formatRupiah(profit)}</Text>
        </View>
      )}

      <View style={styles.divider} />

      <View style={styles.txActions}>
        <TouchableOpacity
          onPress={onEdit}
          style={styles.actionBtn}
          activeOpacity={0.8}
        >
          <IconPencil
            size={15}
            color={Color.accent}
            strokeWidth={1.8}
          />
          <Text style={[styles.actionLabel, styles.editLabel]}>Ubah</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onPrint}
          style={[styles.actionBtn, styles.actionGood]}
          activeOpacity={0.8}
        >
          <IconPrint
            size={15}
            color={Color.good}
            strokeWidth={1.8}
          />
          <Text style={[styles.actionLabel, styles.printLabel]}>Cetak</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onDelete}
          style={[styles.actionBtn, styles.actionDanger]}
          activeOpacity={0.8}
        >
          <IconMinus
            size={15}
            color={Color.red}
            strokeWidth={2.2}
          />
        </TouchableOpacity>
      </View>
    </Card>
  );
}
