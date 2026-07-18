import { Text, View } from 'react-native';
import { DateChipPicker } from '@/components/DateChipPicker';
import { IconCal } from '@/components/Icons';
import { Color } from '@/constants/theme';
import styles from './styles';

export function PeriodRow({
  start,
  end,
  onStartChange,
  onEndChange,
}: {
  start: string;
  end: string;
  onStartChange: (v: string) => void;
  onEndChange: (v: string) => void;
}) {
  return (
    <View style={styles.root}>
      <View style={styles.periodRow}>
        <View style={styles.periodLeft}>
          <IconCal
            size={18}
            color={Color.accent}
            strokeWidth={1.8}
          />
          <Text style={styles.periodLabel}>Tanggal Awal</Text>
        </View>
        <DateChipPicker
          value={start}
          onChange={onStartChange}
          accentColor={Color.accent}
        />
      </View>
      <View style={styles.periodRow}>
        <View style={styles.periodLeft}>
          <IconCal
            size={18}
            color={Color.red}
            strokeWidth={1.8}
          />
          <Text style={styles.periodLabel}>Tanggal Akhir</Text>
        </View>
        <DateChipPicker
          value={end}
          onChange={onEndChange}
          accentColor={Color.red}
        />
      </View>
    </View>
  );
}
