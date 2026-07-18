import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  cardBtn: {
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17.5,
    color: Color.ink,
    letterSpacing: -0.3,
  },
  productCode: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13.5,
    color: Color.ink3,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: Color.hair,
    marginVertical: 15,
  },
  grid: {
    gap: 14,
  },
  gridRow: {
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
  },
  cellRight: {
    alignItems: 'flex-end',
  },
  textRight: {
    textAlign: 'right',
  },
  cellLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Color.ink3,
    marginBottom: 3,
  },
  cellValue: {
    fontFamily: FontFamily.extraBold,
    fontSize: 16,
    letterSpacing: -0.3,
    color: Color.ink,
  },
  cellUnit: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Color.ink3,
  },
});

export default styles;
