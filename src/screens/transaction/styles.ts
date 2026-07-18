import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Color.bg,
  },
  scroll: {
    paddingHorizontal: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    paddingBottom: 14,
  },
  screenTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 30,
    color: Color.ink,
    letterSpacing: -0.8,
  },
  fab: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Color.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Color.accent,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
  },
  segWrap: {
    marginBottom: 18,
  },
  countLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 14.5,
    color: Color.ink3,
    marginBottom: 12,
  },
  empty: {
    textAlign: 'center',
    padding: 50,
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Color.ink3,
  },
  footer: {
    height: 100,
  },
});

export default styles;
