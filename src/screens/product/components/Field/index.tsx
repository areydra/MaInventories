import { Text, TextInput, View } from 'react-native';
import { Color } from '@/constants/theme';
import styles from './styles';

export function Field({
  label,
  value,
  onChangeText,
  numeric,
  disabled,
}: {
  label: string;
  value: string;
  onChangeText?: (t: string) => void;
  numeric?: boolean;
  disabled?: boolean;
}) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={[styles.fieldInput, disabled && styles.fieldDisabled]}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          editable={!disabled}
          keyboardType={numeric ? 'numeric' : 'default'}
          style={styles.fieldText}
          selectTextOnFocus
          placeholderTextColor={Color.ink3}
        />
      </View>
    </View>
  );
}
