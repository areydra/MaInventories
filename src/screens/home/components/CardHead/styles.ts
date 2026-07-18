import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  cardHead: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 14,
  },
  titleWrap: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 21,
    color: Color.ink,
    letterSpacing: -0.4,
  },
  cardSub: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Color.ink3,
    marginTop: 4,
  },
  seeAll: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: Color.accent,
  },
});

export default styles;
