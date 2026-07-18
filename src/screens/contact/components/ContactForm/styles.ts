import { Color, FontFamily } from '@/constants/theme';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    backgroundColor: Color.bg
  },
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
  },
  formTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
    color: Color.ink,
    letterSpacing: -0.3,
  },
  headerBtn: {
    backgroundColor: '#fff',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 9,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  headerBtnLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: Color.ink2,
  },
  headerBtnAccent: {
    backgroundColor: Color.accent,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 9,
    shadowColor: Color.accent,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 2,
  },
  headerBtnDisabled: {
    backgroundColor: '#C9C9CF',
    shadowOpacity: 0,
  },
  headerBtnAccentLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: '#fff',
  },
  formBody: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    gap: 16,
  },
  errorText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Color.red,
    textAlign: 'center',
  },
  inputRow: {
    paddingHorizontal: 18,
    paddingVertical: 0,
  },
  borderTop: {
    borderTopWidth: 1,
    borderTopColor: Color.hair,
  },
  inlineInput: {
    fontFamily: FontFamily.semiBold,
    fontSize: 17,
    color: Color.ink,
    paddingVertical: 17,
  },
  card: {
    padding: 0,
  },
});

export default styles;
