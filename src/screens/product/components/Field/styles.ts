import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  fieldWrap: {
    gap: 8,
  },
  fieldLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Color.ink3,
    marginLeft: 4,
  },
  fieldInput: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 15,
    shadowColor: '#14141E',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  fieldDisabled: {
    backgroundColor: '#F1F0ED',
  },
  fieldText: {
    fontFamily: FontFamily.bold,
    fontSize: 17,
    color: Color.ink,
    letterSpacing: -0.2,
    padding: 0,
  },
});

export default styles;
