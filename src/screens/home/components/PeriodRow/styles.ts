import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  root: {
    gap: 14,
  },
  periodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  periodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  periodLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15.5,
    color: Color.ink2,
    marginLeft: 8,
  },
});

export default styles;
