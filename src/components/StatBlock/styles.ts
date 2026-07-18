import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 11,
    alignItems: 'stretch',
  },
  bar: {
    width: 5,
    borderRadius: 3,
    flexShrink: 0,
  },
  content: {
    minWidth: 0,
    flex: 1,
  },
  label: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Color.ink2,
    marginBottom: 4,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  value: {
    fontFamily: FontFamily.extraBold,
    letterSpacing: -0.6,
    lineHeight: undefined,
  },
  unit: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Color.ink3,
  },
});

export default styles;
