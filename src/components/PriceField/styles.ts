import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: `${Color.accent}18`,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  disabled: {
    backgroundColor: '#F1F0ED',
  },
  prefix: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: Color.ink3,
  },
  input: {
    fontFamily: FontFamily.extraBold,
    fontSize: 15,
    color: Color.accent,
    padding: 0,
    minWidth: 40,
  },
});

export default styles;
