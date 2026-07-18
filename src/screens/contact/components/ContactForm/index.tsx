import { Card } from '@/components/Card';
import { Color } from '@/constants/theme';
import { Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useContactForm } from '../../hooks/useContactForm';
import type { Contact, ContactSeg } from '../../types';
import styles from './styles';

export function ContactForm({
  seg,
  contact,
  onClose,
  onSaved,
}: {
  seg: ContactSeg;
  contact: Contact | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const label = seg === 'supplier' ? 'Pemasok' : 'Pelanggan';
  const {
    isNew,
    name,
    setName,
    location,
    setLocation,
    phone,
    setPhone,
    error,
    saving,
    valid,
    save,
  } = useContactForm(seg, contact, onSaved);

  return (
    <Modal
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.modalRoot}>
        <View style={styles.formHeader}>
          <TouchableOpacity
            onPress={onClose}
            style={styles.headerBtn}
          >
            <Text style={styles.headerBtnLabel}>Batal</Text>
          </TouchableOpacity>
          <Text style={styles.formTitle}>{isNew ? 'Tambah' : 'Ubah'} {label}</Text>
          <TouchableOpacity
            onPress={save}
            disabled={!valid || saving}
            style={[styles.headerBtnAccent, (!valid || saving) && styles.headerBtnDisabled]}
          >
            <Text style={styles.headerBtnAccentLabel}>Simpan</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          contentContainerStyle={styles.formBody}
          keyboardShouldPersistTaps="handled"
        >
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
          <Card style={styles.card}>
            <View style={styles.inputRow}>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Nama"
                placeholderTextColor={Color.ink3}
                style={styles.inlineInput}
              />
            </View>
            <View style={[styles.inputRow, styles.borderTop]}>
              <TextInput
                value={location}
                onChangeText={setLocation}
                placeholder="Lokasi"
                placeholderTextColor={Color.ink3}
                style={styles.inlineInput}
              />
            </View>
            <View style={[styles.inputRow, styles.borderTop]}>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="Nomor Telepon"
                placeholderTextColor={Color.ink3}
                keyboardType="phone-pad"
                style={styles.inlineInput}
              />
            </View>
          </Card>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
