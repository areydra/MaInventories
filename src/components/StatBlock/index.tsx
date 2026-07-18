import { Color } from '@/constants/theme';
import { Text, View } from 'react-native';
import styles from './styles';

type Tone = 'neutral' | 'accent' | 'good' | 'warn';

interface StatBlockProps {
  label: string;
  value: string;
  unit?: string;
  tone?: Tone;
  big?: boolean;
}

const BAR_COLOR: Record<Tone, string> = {
  neutral: '#C9C9D0',
  accent: Color.accent,
  good: Color.good,
  warn: Color.warn,
};

const VAL_COLOR: Record<Tone, string> = {
  neutral: Color.ink,
  accent: Color.ink,
  good: Color.good,
  warn: Color.warn,
};

export function StatBlock({ label, value, unit, tone = 'neutral', big }: StatBlockProps) {
  return (
    <View style={styles.row}>
      <View style={[styles.bar, { backgroundColor: BAR_COLOR[tone] }]} />
      <View style={styles.content}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.valueRow}>
          <Text style={[styles.value, { fontSize: big ? 23 : 19, color: VAL_COLOR[tone] }]}>
            {value}
          </Text>
          {unit ? <Text style={styles.unit}>{unit}</Text> : null}
        </View>
      </View>
    </View>
  );
}
