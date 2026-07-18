import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  pickerRoot: {
    flex: 1,
    backgroundColor: Color.bg,
  },
  pickerHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
  },
  pickerClose: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Color.accent,
  },
  pickerTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 18,
    color: Color.ink,
  },
  headerSpacer: {
    width: 50,
  },
  searchWrap: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  listContent: {
    paddingHorizontal: 16,
  },
  pickerRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 15, paddingHorizontal: 4,
  },
  pickerRowActive: {
    backgroundColor: `${Color.accent}08`,
  },
  pickerRowLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 17,
    color: Color.ink,
  },
  pickerRowLabelActive: {
    color: Color.accent,
  },
  checkMark: {
    color: Color.accent,
    fontSize: 18,
  },
  separator: {
    height: 1,
    backgroundColor: Color.hair,
  },
});

export default styles;
