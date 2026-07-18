import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    padding: 16,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontFamily: FontFamily.extraBold,
    fontSize: 16.5,
    color: Color.ink,
    letterSpacing: -0.3,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  priceLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Color.ink3,
  },
  priceInput: {
    fontFamily: FontFamily.extraBold, fontSize: 15, color: Color.accent,
    padding: 0, minWidth: 40, backgroundColor: `${Color.accent}18`, borderRadius: 6, paddingHorizontal: 6,
  },
  purchasePrices: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  vertDivider: {
    width: 1,
    backgroundColor: Color.hair,
    alignSelf: 'stretch',
  },
  removeBtn: {
    padding: 4,
  },
  divider: {
    height: 1,
    backgroundColor: Color.hair,
    marginVertical: 14,
  },
  totalLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Color.ink3,
  },
  totalValue: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
    color: Color.ink,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'baseline',
    gap: 8,
  },
});

export default styles;
