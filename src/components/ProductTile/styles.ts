import { StyleSheet } from 'react-native';
import { FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  tile: {
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: FontFamily.extraBold,
    letterSpacing: -0.5,
  },
});

export default styles;
