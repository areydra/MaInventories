import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    backgroundColor: Color.bg,
  },
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
  },
  formTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 18,
    color: Color.ink,
    letterSpacing: -0.3,
  },
  headerBtn: {
    backgroundColor: '#fff',
    borderRadius: 999,
    paddingHorizontal: 18,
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
    fontSize: 16,
    color: Color.ink2,
  },
  headerBtnAccent: {
    backgroundColor: Color.accent,
    borderRadius: 999,
    paddingHorizontal: 20,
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
    fontSize: 16,
    color: '#fff',
  },
  formBody: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    gap: 20,
  },
  imageSection: {
    gap: 8,
  },
  imageLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Color.ink3,
    marginLeft: 4,
  },
  imageCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    gap: 12,
    shadowColor: '#14141E',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  changeImgBtn: {
    backgroundColor: `${Color.accent}1A`,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  changeImgLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 14.5,
    color: Color.accent,
  },
});

export default styles;
