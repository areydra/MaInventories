import { Color, FontFamily } from '@/constants/theme';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Color.bg
  },
  segWrap: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
  },
  scroll: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  screenTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 34,
    color: Color.ink,
    letterSpacing: -1,
  },
  titleActions: {
    flexDirection: 'row',
    gap: 9,
    alignItems: 'center',
  },
  fab: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Color.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Color.accent,
    shadowOffset: {
      width: 0, height: 3
    },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
  },
  editBtn: {
    height: 44, paddingHorizontal: 18, borderRadius: 999,
    backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0, height: 1
    },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  editBtnActive: {
    backgroundColor: Color.accent,
  },
  editBtnLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 15.5,
    color: Color.accent,
  },
  editBtnLabelActive: {
    color: '#fff',
  },
  rowDivider: {
    height: 1,
    backgroundColor: Color.hair,
    marginHorizontal: 12,
  },
  empty: {
    textAlign: 'center',
    padding: 36,
    fontFamily: FontFamily.semiBold,
    fontSize: 15.5,
    color: Color.ink3,
  },
  containerSearch: {
    marginBottom: 16,
  },
  card: {
    padding: 6,
  },
  footer: {
    height: 100,
  },
});

export default styles;
