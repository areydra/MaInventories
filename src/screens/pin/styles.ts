import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Color.card,
    alignItems: 'center',
    paddingTop: 110,
    paddingBottom: 40,
    gap: 0,
  },
  shield: {
    marginBottom: 22,
  },
  appName: {
    fontFamily: FontFamily.extraBold,
    fontSize: 32,
    color: Color.ink,
    letterSpacing: -0.6,
  },
  prompt: {
    fontFamily: FontFamily.medium,
    fontSize: 17,
    color: Color.ink3,
    marginTop: 6,
    marginBottom: 46,
  },
  dots: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 48,
  },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
  },
  dotFilled: {
    backgroundColor: Color.accent,
    borderColor: Color.accent,
  },
  dotEmpty: {
    backgroundColor: 'transparent',
    borderColor: '#CFCFD4',
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 78 * 3 + 22 * 2,
    gap: 22,
    justifyContent: 'center',
  },
  key: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#F1F0ED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyDel: {
    backgroundColor: '#ECECEF',
  },
  keyEmpty: {
    width: 78,
    height: 78,
  },
  keyLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 32,
    color: Color.ink,
  },
});

export default styles;
