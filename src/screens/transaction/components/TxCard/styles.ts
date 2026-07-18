import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
    padding: 18,
  },
  txHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  txAvatar: {
    width: 44, height: 44, borderRadius: 13, backgroundColor: `${Color.accent}1A`,
    alignItems: 'center', justifyContent: 'center',
  },
  txAvatarText: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
    color: Color.accent,
  },
  txInfo: {
    flex: 1,
  },
  txAmount: {
    alignItems: 'flex-end',
  },
  txName: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17.5,
    color: Color.ink,
    letterSpacing: -0.3,
  },
  txDate: {
    fontFamily: FontFamily.medium,
    fontSize: 13.5,
    color: Color.ink3,
    marginTop: 1,
  },
  txTotal: {
    fontFamily: FontFamily.extraBold,
    fontSize: 18,
    color: Color.ink,
  },
  txMeta: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Color.ink3,
    marginTop: 1,
  },
  profitBanner: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginTop: 13, backgroundColor: Color.goodBg, borderRadius: 12, padding: 9, paddingHorizontal: 13,
  },
  profitLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Color.good,
  },
  profitValue: {
    fontFamily: FontFamily.extraBold,
    fontSize: 15.5,
    color: Color.good,
  },
  divider: {
    height: 1,
    backgroundColor: Color.hair,
    marginVertical: 14,
  },
  txActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1, backgroundColor: `${Color.accent}12`, borderRadius: 13,
    padding: 11, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5,
  },
  actionGood: {
    backgroundColor: Color.goodBg,
  },
  actionDanger: {
    flex: 0,
    paddingHorizontal: 16,
    backgroundColor: '#FEE2E2',
  },
  actionLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
  },
  editLabel: {
    color: Color.accent,
  },
  printLabel: {
    color: Color.good,
  },
});

export default styles;
