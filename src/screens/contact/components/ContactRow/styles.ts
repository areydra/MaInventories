import { Color, FontFamily } from '@/constants/theme';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
    paddingHorizontal: 12,
  },
  deleteBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Color.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
  },
  contactName: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17.5,
    color: Color.ink,
    letterSpacing: -0.3,
  },
  contactMeta: {
    flexDirection: 'column',
    gap: 2,
    marginTop: 3,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Color.ink3,
  },
});

export default styles;
