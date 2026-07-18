import { StyleSheet } from 'react-native';
import { Color, FontFamily, Shadow } from '@/constants/theme';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 4,
    backgroundColor: '#E5E4E1',
    borderRadius: 16,
    padding: 4,
  },
  option: {
    flex: 1,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeOption: {
    backgroundColor: '#fff',
    ...Shadow.sm,
  },
  label: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
  },
  activeLabel: {
    color: Color.accent,
  },
  inactiveLabel: {
    color: Color.ink2,
  },
});

export default styles;
