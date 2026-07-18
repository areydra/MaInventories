import { Color, formatDateDisplay, formatDateISO } from '@/constants/theme';
import DateTimePicker, {
  type DateTimePickerChangeEvent,
} from '@react-native-community/datetimepicker';
import { useCallback, useState } from 'react';
import { Modal, Platform, Text, TouchableOpacity, View } from 'react-native';
import styles from './styles';

interface DateChipPickerProps {
  value: string; // ISO date string YYYY-MM-DD
  onChange: (v: string) => void;
  accentColor?: string;
}

export function DateChipPicker({ value, onChange, accentColor = Color.accent }: DateChipPickerProps) {
  const [show, setShow] = useState(false);
  const date = new Date(value + 'T00:00:00');

  const handleOpen = useCallback(() => setShow(true), []);

  const handleClose = useCallback(() => setShow(false), []);

  const handleAndroidChange = useCallback((_event: DateTimePickerChangeEvent, selected: Date) => {
    setShow(false);

    if (selected) {
      onChange(formatDateISO(selected));
    }
  }, [onChange]);

  const handleIosChange = useCallback((_event: DateTimePickerChangeEvent, selected: Date) => {
    if (selected) {
      onChange(formatDateISO(selected));
    }
  }, [onChange]);

  return (
    <>
      <TouchableOpacity
        style={[styles.chip, show && { borderColor: accentColor, borderWidth: 1.5 }]}
        onPress={handleOpen}
        activeOpacity={0.7}
      >
        <Text style={styles.chipText}>{formatDateDisplay(value)}</Text>
      </TouchableOpacity>

      {show && Platform.OS === 'android' && (
        <DateTimePicker
          value={date}
          mode="date"
          display="calendar"
          onValueChange={handleAndroidChange}
          onDismiss={handleClose}
        />
      )}

      {show && Platform.OS === 'ios' && (
        <Modal
          transparent
          animationType="fade"
          onRequestClose={handleClose}
        >
          <TouchableOpacity
            style={styles.backdrop}
            activeOpacity={1}
            onPress={handleClose}
          />
          <View style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Pilih Tanggal</Text>
              <TouchableOpacity onPress={handleClose}>
                <Text style={[styles.sheetDone, { color: accentColor }]}>Selesai</Text>
              </TouchableOpacity>
            </View>
            <DateTimePicker
              value={date}
              mode="date"
              display="inline"
              onValueChange={handleIosChange}
              onDismiss={handleClose}
              themeVariant="light"
              accentColor={accentColor}
              style={styles.picker}
            />
          </View>
        </Modal>
      )}
    </>
  );
}
