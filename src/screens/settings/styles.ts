import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Color.bg },
  scroll: { paddingHorizontal: 16, gap: 16 },
  titleRow: { paddingTop: 8, paddingBottom: 2 },
  screenTitle: { fontFamily: FontFamily.extraBold, fontSize: 34, color: Color.ink, letterSpacing: -0.8 },
  cardTitle: { fontFamily: FontFamily.extraBold, fontSize: 19, color: Color.ink, letterSpacing: -0.3 },
  cardSub: { fontFamily: FontFamily.medium, fontSize: 14.5, color: Color.ink3, marginTop: 6, marginBottom: 16 },
  button: {
    backgroundColor: Color.accent, borderRadius: 14, paddingVertical: 14,
    alignItems: 'center', justifyContent: 'center',
  },
  buttonLabel: { fontFamily: FontFamily.bold, fontSize: 16, color: '#fff' },
  buttonOutline: {
    borderWidth: 1.5, borderColor: Color.red, borderRadius: 14, paddingVertical: 14,
    alignItems: 'center', justifyContent: 'center',
  },
  buttonOutlineLabel: { fontFamily: FontFamily.bold, fontSize: 16, color: Color.red },
  buttonDisabled: { opacity: 0.6 },
});

export default styles;
