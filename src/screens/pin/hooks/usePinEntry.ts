import { useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Animated } from 'react-native';
import { CORRECT_PIN, PIN_LEN } from '../config';
import { validatePin } from '../utils/validatePin';

/** Owns PIN keypad state: digit entry, wrong-PIN shake, and navigation on success. */
export function usePinEntry() {
  const router = useRouter();
  const [digits, setDigits] = useState<number[]>([]);
  const shakeAnim = useMemo(() => new Animated.Value(0), []);

  const shake = useCallback(() => {
    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: 8,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -8,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 8,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -8,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 0,
        duration: 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, [shakeAnim]);

  const press = useCallback((d: number) => {
    setDigits((prev) => {
      if (prev.length >= PIN_LEN) return prev;
      const next = [...prev, d];
      if (next.length === PIN_LEN) {
        if (validatePin(next.join(''), CORRECT_PIN)) {
          setTimeout(() => router.replace('/(tabs)/home'), 260);
        } else {
          setTimeout(() => {
            shake();
            setDigits([]);
          }, 200);
        }
      }
      return next;
    });
  }, [router, shake]);

  const del = useCallback(() => {
    setDigits((p) => p.slice(0, -1));
  }, []);

  return { digits, shakeAnim, press, del };
}
