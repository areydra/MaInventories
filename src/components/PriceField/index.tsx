import { IconPencil } from '@/components/Icons';
import { Color, groupThousands, parseRupiah } from '@/constants/theme';
import { useCallback } from 'react';
import { Text, TextInput, View } from 'react-native';
import styles from './styles';

interface PriceFieldProps {
  value: number;
  onChange: (n: number) => void;
  disabled?: boolean;
}

export function PriceField({ value, onChange, disabled }: PriceFieldProps) {
  const displayed = groupThousands(value);

  const handleChangeText = useCallback((t: string) => {
    onChange(parseRupiah(t));
  }, [onChange]);

  return (
    <View style={[styles.pill, disabled && styles.disabled]}>
      <Text style={styles.prefix}>Rp</Text>
      <TextInput
        value={displayed}
        editable={!disabled}
        keyboardType="numeric"
        onChangeText={handleChangeText}
        style={styles.input}
        selectTextOnFocus
      />
      {!disabled && (
        <IconPencil
          size={13}
          color={Color.accent}
          strokeWidth={1.8}
        />
      )}
    </View>
  );
}
