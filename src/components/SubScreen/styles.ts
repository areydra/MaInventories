import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Color.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: Color.bg,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  titleBlock: {
    marginLeft: 4,
  },
  title: {
    fontFamily: FontFamily.extraBold,
    fontSize: 22,
    color: Color.ink,
    letterSpacing: -0.5,
  },
  sub: {
    fontFamily: FontFamily.medium,
    fontSize: 13.5,
    color: Color.ink3,
    marginTop: 1,
  },
  body: {
    flex: 1,
  },
});

export default styles;
