import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 12,
  },
  rankRowBorder: {
    borderTopWidth: 1,
    borderTopColor: Color.hair,
  },
  rankNum: {
    fontFamily: FontFamily.extraBold,
    fontSize: 15,
    color: Color.ink3,
    width: 26,
    textAlign: 'center',
  },
  rankNumTop: {
    color: Color.accent,
  },
  rankName: {
    flex: 1,
    fontFamily: FontFamily.bold,
    fontSize: 16.5,
    color: Color.ink,
    letterSpacing: -0.3,
  },
  right: {
    marginLeft: 'auto',
  },
});

export default styles;
