import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  subScroll: {
    padding: 16,
    gap: 12,
  },
  stockCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
  },
  stockInfo: {
    flex: 1,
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
  tagWrap: {
    marginTop: 6,
  },
  restockBtn: {
    backgroundColor: Color.accent, borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 10,
    alignItems: 'center', justifyContent: 'center',
  },
  restockLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: '#fff',
  },
  emptyText: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Color.ink3,
    textAlign: 'center',
    padding: 16,
  },
});

export default styles;
