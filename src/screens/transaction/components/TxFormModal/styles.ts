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
    backgroundColor: Color.accent, borderRadius: 999, paddingHorizontal: 20, paddingVertical: 9,
    shadowColor: Color.accent, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.35, shadowRadius: 8, elevation: 2,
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
    gap: 10,
  },
  sectionLabel: {
    marginTop: 6,
  },
  sectionLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionLabelText: {
    fontFamily: FontFamily.bold,
    fontSize: 12,
    color: Color.ink3,
    letterSpacing: 0.6,
  },
  pickerTrigger: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#fff', borderRadius: 16, padding: 15, paddingHorizontal: 18,
    shadowColor: '#14141E', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 3, elevation: 1,
  },
  pickerTriggerLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Color.ink,
  },
  pickerTriggerInput: {
    flex: 1,
  },
  addItemLink: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: Color.accent,
  },
  pickerExtra: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Color.accent,
  },
  emptyItems: {
    backgroundColor: '#fff', borderRadius: 16, padding: 32, alignItems: 'center', gap: 6,
    shadowColor: '#14141E', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 3, elevation: 1,
  },
  emptyItemsText: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Color.ink2,
  },
  emptyItemsSub: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Color.ink3,
  },
  summaryTitle: {
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
    color: Color.ink,
    marginBottom: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryTotalRow: {
    borderTopWidth: 1,
    borderTopColor: Color.hair,
    paddingTop: 8,
  },
  summaryLabel: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Color.ink2,
  },
  summaryTotalLabel: {
    color: Color.ink,
    fontFamily: FontFamily.bold,
  },
  summaryValue: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Color.ink,
  },
  summaryTotalValue: {
    color: Color.ink,
    fontFamily: FontFamily.extraBold,
    fontSize: 17,
  },
  summaryCard: {
    gap: 8,
  },
  footer: {
    height: 40,
  },
});

export default styles;
