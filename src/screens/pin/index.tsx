import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { IconBackspace, IconShield } from '@/components/Icons';
import { Color } from '@/constants/theme';
import { PIN_LEN } from './config';
import { usePinEntry } from './hooks/usePinEntry';
import styles from './styles';

const keys: (number | 'del' | '')[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'];

export default function PinScreen() {
  const { digits, shakeAnim, press, del } = usePinEntry();

  return (
    <View style={styles.root}>
      {/* Shield icon */}
      <View style={styles.shield}>
        <IconShield
          size={72}
          color={Color.accent}
        />
      </View>

      <Text style={styles.appName}>MaInven</Text>
      <Text style={styles.prompt}>Masukkan PIN</Text>

      {/* Dots */}
      <Animated.View style={[styles.dots, { transform: [{ translateX: shakeAnim }] }]}>
        {Array.from({ length: PIN_LEN }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i < digits.length ? styles.dotFilled : styles.dotEmpty,
            ]}
          />
        ))}
      </Animated.View>

      {/* Keypad */}
      <View style={styles.keypad}>
        {keys.map((k, i) => {
          if (k === '') {
            return (
              <View
                key={i}
                style={styles.keyEmpty}
              />
            );
          }

          return (
            <TouchableOpacity
              key={i}
              onPress={() => (k === 'del' ? del() : press(k as number))}
              style={[styles.key, k === 'del' && styles.keyDel]}
              activeOpacity={0.7}
            >
              {k === 'del'
                ? (
                  <IconBackspace
                    size={26}
                    color={Color.ink2}
                    strokeWidth={1.8}
                  />
                )
                : <Text style={styles.keyLabel}>{String(k)}</Text>
              }
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
