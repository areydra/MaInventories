import { Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Color } from '@/constants/theme';
import type { Product } from '@/db/products';
import { useQuickAddProduct } from '../../hooks/useQuickAddProduct';
import styles from './styles';

export function QuickAddProductModal({
  onClose,
  onAdded,
}: {
  onClose: () => void;
  onAdded: (p: Product) => void;
}) {
  const {
    name,
    setName,
    code,
    setCode,
    costPrice,
    setCostPrice,
    minSale,
    setMinSale,
    minStock,
    setMinStock,
    saving,
    valid,
    save,
  } = useQuickAddProduct(onAdded);

  return (
    <Modal
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.pickerRoot}>
        <View style={styles.pickerHeader}>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.pickerClose}>Batal</Text>
          </TouchableOpacity>
          <Text style={styles.pickerTitle}>Tambah Produk</Text>
          <TouchableOpacity
            onPress={save}
            disabled={!valid || saving}
          >
            <Text style={[styles.pickerClose, (!valid || saving) && styles.pickerCloseDisabled]}>
              Simpan
            </Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          contentContainerStyle={styles.formBody}
          keyboardShouldPersistTaps="handled"
        >
          {[
            { label: 'Nama Produk *', value: name, set: setName },
            { label: 'Kode Produk *', value: code, set: setCode },
            { label: 'Harga Beli', value: costPrice, set: setCostPrice, numeric: true },
            { label: 'Harga Jual Min.', value: minSale, set: setMinSale, numeric: true },
            { label: 'Stok Min.', value: minStock, set: setMinStock, numeric: true },
          ].map(({ label, value, set, numeric }) => (
            <View key={label}>
              <Text style={styles.quickLabel}>{label}</Text>
              <TextInput
                value={value}
                onChangeText={set}
                keyboardType={numeric ? 'numeric' : 'default'}
                style={styles.quickInput}
                placeholderTextColor={Color.ink3}
              />
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
