import { ScrollView, Text, View } from 'react-native';
import { Card } from '@/components/Card';
import { DateChipPicker } from '@/components/DateChipPicker';
import { IconCal } from '@/components/Icons';
import { Color, formatRupiah } from '@/constants/theme';
import { RankRow } from '../RankRow';
import { SubModal } from '../SubModal';
import styles from './styles';

interface ReportItem {
  productId?: number;
  name: string;
  profit?: number;
  totalQty?: number;
}

export function ReportScreen({
  title,
  items,
  isProfit,
  onBack,
  startDate,
  endDate,
  onStartChange,
  onEndChange,
}: {
  title: string;
  items: ReportItem[];
  isProfit: boolean;
  onBack: () => void;
  startDate: string;
  endDate: string;
  onStartChange: (v: string) => void;
  onEndChange: (v: string) => void;
}) {
  return (
    <SubModal
      visible
      title={title}
      onBack={onBack}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Date filter */}
        <Card>
          <View style={styles.reportPeriodRow}>
            <View style={styles.reportPeriodLeft}>
              <IconCal
                size={18}
                color={Color.accent}
                strokeWidth={1.8}
              />
              <Text style={styles.reportPeriodLabel}>Tanggal Awal</Text>
            </View>
            <DateChipPicker
              value={startDate}
              onChange={onStartChange}
              accentColor={Color.accent}
            />
          </View>
          <View style={[styles.reportPeriodRow, styles.reportPeriodRowEnd]}>
            <View style={styles.reportPeriodLeft}>
              <IconCal
                size={18}
                color={Color.red}
                strokeWidth={1.8}
              />
              <Text style={styles.reportPeriodLabel}>Tanggal Akhir</Text>
            </View>
            <DateChipPicker
              value={endDate}
              onChange={onEndChange}
              accentColor={Color.red}
            />
          </View>
        </Card>

        {/* Ranked list */}
        <Card style={styles.listCard}>
          {items.map((it, i) => (
            <RankRow
              key={it.productId ?? i}
              rank={i + 1}
              name={it.name}
              right={
                isProfit
                  ? <Text style={styles.profitText}>{formatRupiah(it.profit ?? 0)}</Text>
                  : (
                    <Text style={styles.salesText}>
                      Terjual <Text style={styles.salesValue}>{it.totalQty} dus</Text>
                    </Text>
                  )
              }
            />
          ))}
          {items.length === 0 && (
            <Text style={styles.emptyText}>Belum ada data</Text>
          )}
        </Card>
      </ScrollView>
    </SubModal>
  );
}
