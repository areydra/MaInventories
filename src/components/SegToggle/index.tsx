import { Text, TouchableOpacity, View } from 'react-native';
import styles from './styles';

interface Option {
  id: string;
  label: string;
}

interface SegToggleProps {
  value: string;
  options: Option[];
  onChange: (id: string) => void;
}

export function SegToggle({ value, options, onChange }: SegToggleProps) {
  return (
    <View style={styles.container}>
      {options.map(({ id, label }) => {
        const active = value === id;
        return (
          <TouchableOpacity
            key={id}
            onPress={() => onChange(id)}
            style={[styles.option, active && styles.activeOption]}
            activeOpacity={0.8}
          >
            <Text style={[styles.label, active ? styles.activeLabel : styles.inactiveLabel]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
