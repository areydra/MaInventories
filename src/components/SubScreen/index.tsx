import { IconBack } from '@/components/Icons';
import { Color } from '@/constants/theme';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './styles';

interface SubScreenProps {
  title: string;
  sub?: string;
  onBack: () => void;
  children: React.ReactNode;
}

export function SubScreen({ title, sub, onBack, children }: SubScreenProps) {
  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={onBack}
          style={styles.backBtn}
          activeOpacity={0.7}
        >
          <IconBack
            size={22}
            color={Color.ink}
            strokeWidth={2.2}
          />
        </TouchableOpacity>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{title}</Text>
          {sub ? <Text style={styles.sub}>{sub}</Text> : null}
        </View>
      </View>
      <View style={styles.body}>{children}</View>
    </SafeAreaView>
  );
}
