import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Color.bg,
  },
  scroll: {
    paddingHorizontal: 16,
    gap: 16,
  },
  header: {
    paddingTop: 8,
    paddingBottom: 2,
  },
  dateLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Color.ink3,
  },
  screenTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 34,
    color: Color.ink,
    letterSpacing: -0.8,
    marginTop: 2,
  },
  statRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 16,
  },
  flex1: {
    flex: 1,
  },
  salesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 12,
    rowGap: 18,
  },
  salesCell: {
    width: '48%',
  },
  divider: {
    height: 1,
    backgroundColor: Color.hair,
    marginVertical: 16,
  },
  iotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 11,
  },
  iotBorder: {
    borderTopWidth: 1,
    borderTopColor: Color.hair,
  },
  iotName: {
    fontFamily: FontFamily.bold,
    fontSize: 16.5,
    color: Color.ink,
    letterSpacing: -0.3,
  },
  iotMetaText: {
    fontFamily: FontFamily.medium,
    fontSize: 13.5,
    color: Color.ink3,
    marginTop: 2,
  },
  emptyText: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Color.ink3,
    textAlign: 'center',
    padding: 16,
  },
  profitText: {
    fontFamily: FontFamily.extraBold,
    fontSize: 16,
    color: Color.good,
  },
  topSalesText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15.5,
    color: Color.ink2,
  },
  topSalesValue: {
    fontFamily: FontFamily.extraBold,
    color: Color.ink,
  },
  bottomCard: {
    marginBottom: 100,
  },
});

export default styles;
