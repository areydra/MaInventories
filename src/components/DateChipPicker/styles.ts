import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  chip: {
    backgroundColor: '#F1F0ED',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipText: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: Color.ink,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  sheet: {
    backgroundColor: Color.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 32,
    paddingHorizontal: 16,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  sheetTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 18,
    color: Color.ink,
    letterSpacing: -0.3,
  },
  sheetDone: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
  },
  picker: {
    width: '100%',
  },
});

export default styles;
