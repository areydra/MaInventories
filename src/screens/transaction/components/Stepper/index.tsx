import { useCallback } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { IconMinus, IconPlus } from '@/components/Icons';
import { Color } from '@/constants/theme';
import styles from './styles';

export function Stepper({
  qty,
  onChange,
}: {
  qty: number;
  onChange: (n: number) => void;
}) {
  const handleDecrement = useCallback(() => onChange(Math.max(1, qty - 1)), [onChange, qty]);
  const handleIncrement = useCallback(() => onChange(qty + 1), [onChange, qty]);

  return (
    <View style={styles.stepper}>
      <TouchableOpacity
        onPress={handleDecrement}
        style={[styles.stepBtn, { backgroundColor: qty <= 1 ? '#E3A8A0' : Color.red }]}
        activeOpacity={0.8}
      >
        <IconMinus
          size={18}
          color="#fff"
          strokeWidth={2.5}
        />
      </TouchableOpacity>
      <Text style={styles.stepQty}>{qty}</Text>
      <TouchableOpacity
        onPress={handleIncrement}
        style={[styles.stepBtn, { backgroundColor: Color.accent }]}
        activeOpacity={0.8}
      >
        <IconPlus
          size={18}
          color="#fff"
          strokeWidth={2.5}
        />
      </TouchableOpacity>
    </View>
  );
}
