import React from 'react';
import { Text } from 'react-native';
import { Color } from '@/constants/theme';
import styles from './styles';

type Tone = 'warn' | 'good' | 'mute';

interface TagProps {
  children: React.ReactNode;
  tone?: Tone;
}

const COLORS: Record<Tone, [string, string]> = {
  warn: [Color.warn, Color.warnBg],
  good: [Color.good, Color.goodBg],
  mute: ['#6B6B73', '#EDECEA'],
};

export function Tag({ children, tone = 'warn' }: TagProps) {
  const [fg, bg] = COLORS[tone];
  return (
    <Text style={[styles.pill, { color: fg, backgroundColor: bg }]}>
      {children}
    </Text>
  );
}
