import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  pickerRoot: {
    flex: 1,
    backgroundColor: Color.bg,
  },
  pickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  pickerClose: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Color.accent,
  },
  pickerCloseDisabled: {
    color: Color.ink3,
  },
  pickerTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 18,
    color: Color.ink,
  },
  formBody: {
    padding: 16,
    gap: 14,
  },
  quickLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13.5,
    color: Color.ink2,
    marginBottom: 6,
  },
  quickInput: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Color.ink,
    backgroundColor: Color.card,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: Color.hair,
  },
});

export default styles;
