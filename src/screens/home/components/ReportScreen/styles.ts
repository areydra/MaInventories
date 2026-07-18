import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  scroll: {
    padding: 16,
    gap: 12,
  },
  reportPeriodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reportPeriodRowEnd: {
    marginTop: 14,
  },
  reportPeriodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  reportPeriodLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15.5,
    color: Color.ink2,
  },
  listCard: {
    padding: 6,
  },
  profitText: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
    color: Color.good,
  },
  salesText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15.5,
    color: Color.ink2,
  },
  salesValue: {
    fontFamily: FontFamily.extraBold,
    color: Color.ink,
  },
  emptyText: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Color.ink3,
    textAlign: 'center',
    padding: 16,
  },
});

export default styles;
