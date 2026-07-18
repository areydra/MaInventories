import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Color.card,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  msg: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: Color.ink3,
  },
  errTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 22,
    color: Color.ink,
  },
  errSub: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Color.ink3,
  },
  retryBtn: {
    backgroundColor: Color.accent,
    borderRadius: 14,
    paddingHorizontal: 28,
    paddingVertical: 13,
    marginTop: 8,
  },
  retryLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: '#fff',
  },
});

export default styles;
