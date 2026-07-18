import { StyleSheet } from 'react-native';
import { FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  pill: {
    fontFamily: FontFamily.bold,
    fontSize: 12.5,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    overflow: 'hidden',
    alignSelf: 'flex-start',
  },
});

export default styles;
