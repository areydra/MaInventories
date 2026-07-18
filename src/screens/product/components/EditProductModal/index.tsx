import { Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ProductTile } from '@/components/ProductTile';
import type { Product } from '@/db/products';
import { useProductForm } from '../../hooks/useProductForm';
import { Field } from '../Field';
import styles from './styles';

export function EditProductModal({
  product,
  onClose,
  onSaved,
}: {
  product: Product | null; // null = add new
  onClose: () => void;
  onSaved: () => void;
}) {
  const {
    isNew,
    name,
    setName,
    code,
    setCode,
    costPrice,
    setCostPrice,
    minSalePrice,
    setMinSalePrice,
    stock,
    setStock,
    minStock,
    setMinStock,
    imageUri,
    saving,
    valid,
    pickImage,
    save,
  } = useProductForm(product, onSaved);

  return (
    <Modal
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.modalRoot}>
        {/* Header */}
        <View style={styles.formHeader}>
          <TouchableOpacity
            onPress={onClose}
            style={styles.headerBtn}
          >
            <Text style={styles.headerBtnLabel}>Batal</Text>
          </TouchableOpacity>
          <Text style={styles.formTitle}>{isNew ? 'Tambah Produk' : 'Ubah Produk'}</Text>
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
          {/* Image */}
          <View style={styles.imageSection}>
            <Text style={styles.imageLabel}>Gambar Produk</Text>
            <View style={styles.imageCard}>
              <ProductTile
                name={name || 'P'}
                imageUri={imageUri}
                size={92}
              />
              <TouchableOpacity
                onPress={pickImage}
                style={styles.changeImgBtn}
              >
                <Text style={styles.changeImgLabel}>Ganti gambar</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Field
            label="Nama Produk"
            value={name}
            onChangeText={setName}
            disabled={!isNew}
          />
          <Field
            label="Kode Produk"
            value={code}
            onChangeText={setCode}
          />
          <Field
            label="Harga Beli"
            value={costPrice}
            onChangeText={setCostPrice}
            numeric
            disabled={!isNew}
          />
          <Field
            label="Harga Jual Minimum"
            value={minSalePrice}
            onChangeText={setMinSalePrice}
            numeric
          />
          <Field
            label="Stok"
            value={stock}
            onChangeText={setStock}
            numeric
          />
          <Field
            label="Stok Minimum"
            value={minStock}
            onChangeText={setMinStock}
            numeric
          />
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
