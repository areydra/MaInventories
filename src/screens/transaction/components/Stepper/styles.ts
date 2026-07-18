import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepQty: {
    fontFamily: FontFamily.extraBold,
    fontSize: 18,
    color: Color.ink,
    minWidth: 22,
    textAlign: 'center',
  },
});

export default styles;
