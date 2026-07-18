import { Color } from '@/constants/theme';
import { useCallback } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { Circle, Path, Svg } from 'react-native-svg';
import styles from './styles';

interface SearchBarProps {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChangeText, placeholder = 'Cari...' }: SearchBarProps) {
  const handleClear = useCallback(() => onChangeText(''), [onChangeText]);

  return (
    <View style={styles.container}>
      <Svg
        width={18}
        height={18}
        viewBox="0 0 24 24"
        fill="none"
      >
        <Circle
          cx={10.5}
          cy={10.5}
          r={6.5}
          stroke={Color.ink3}
          strokeWidth={2}
        />
        <Path
          d="M15.5 15.5 20 20"
          stroke={Color.ink3}
          strokeWidth={2}
          strokeLinecap="round"
        />
      </Svg>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Color.ink3}
        style={styles.input}
        returnKeyType="search"
        clearButtonMode="never"
      />
      {value.length > 0 && (
        <TouchableOpacity
          onPress={handleClear}
          style={styles.clear}
          activeOpacity={0.7}
        >
          <Svg
            width={10}
            height={10}
            viewBox="0 0 24 24"
            fill="none"
          >
            <Path
              d="M6 6l12 12M18 6 6 18"
              stroke={Color.ink3}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          </Svg>
        </TouchableOpacity>
      )}
    </View>
  );
}
