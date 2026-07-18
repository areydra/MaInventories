import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#EAE9E6',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  input: {
    flex: 1,
    fontFamily: FontFamily.semiBold,
    fontSize: 16.5,
    color: Color.ink,
    padding: 0,
  },
  clear: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#CFCEC9',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default styles;
