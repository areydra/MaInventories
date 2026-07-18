import { useCallback } from 'react';
import { Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '@/components/Card';
import { IconChevRight } from '@/components/Icons';
import { Color, formatRupiah } from '@/constants/theme';
import type { Product } from '@/db/products';
import type { TransactionPurchase } from '@/db/purchases';
import type { TransactionSale } from '@/db/sales';
import { useTransactionForm } from '../../hooks/useTransactionForm';
import type { TxSeg } from '../../types';
import { ItemCard } from '../ItemCard';
import { PickerModal } from '../PickerModal';
import { QuickAddProductModal } from '../QuickAddProductModal';
import styles from './styles';

export function TxFormModal({
  seg,
  tx,
  onClose,
  onSaved,
}: {
  seg: TxSeg;
  tx: TransactionPurchase | TransactionSale | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const f = useTransactionForm(seg, tx, onSaved);
  const {
    isPurchase,
    isNew,
    loadContacts,
    setShowContactPicker,
    loadProducts,
    setShowProductPicker,
    setContactId,
    setContactName,
    addItem,
    setShowAddProduct,
  } = f;

  const handleOpenContactPicker = useCallback(() => {
    loadContacts();
    setShowContactPicker(true);
  }, [loadContacts, setShowContactPicker]);

  const handleOpenProductPicker = useCallback(() => {
    loadProducts();
    setShowProductPicker(true);
  }, [loadProducts, setShowProductPicker]);

  const handlePickContact = useCallback((c: { id: number; name: string }) => {
    setContactId(c.id);
    setContactName(c.name);
  }, [setContactId, setContactName]);

  const handleCloseContactPicker = useCallback(() => {
    setShowContactPicker(false);
  }, [setShowContactPicker]);

  const handlePickProduct = useCallback((p: Product) => addItem(p), [addItem]);

  const handleCloseProductPicker = useCallback(() => {
    setShowProductPicker(false);
  }, [setShowProductPicker]);

  const handleOpenAddProduct = useCallback(() => {
    setShowProductPicker(false);
    setShowAddProduct(true);
  }, [setShowProductPicker, setShowAddProduct]);

  const handleCloseAddProduct = useCallback(() => {
    setShowAddProduct(false);
    loadProducts();
    setShowProductPicker(true);
  }, [setShowAddProduct, loadProducts, setShowProductPicker]);

  const handleProductAdded = useCallback((p: Product) => {
    addItem(p);
    setShowAddProduct(false);
    loadProducts();
  }, [addItem, setShowAddProduct, loadProducts]);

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
          <Text style={styles.formTitle}>
            {isNew ? 'Tambah' : 'Ubah'} {isPurchase ? 'Pembelian' : 'Penjualan'}
          </Text>
          <TouchableOpacity
            onPress={f.save}
            disabled={!f.valid || f.saving}
            style={[styles.headerBtnAccent, (!f.valid || f.saving) && styles.headerBtnDisabled]}
          >
            <Text style={styles.headerBtnAccentLabel}>Simpan</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.formBody}
          keyboardShouldPersistTaps="handled"
        >
          {/* Contact picker */}
          <View style={styles.sectionLabel}>
            <Text style={styles.sectionLabelText}>{isPurchase ? 'PEMASOK' : 'PELANGGAN'}</Text>
          </View>
          <TouchableOpacity
            onPress={handleOpenContactPicker}
            style={styles.pickerTrigger}
            activeOpacity={0.8}
          >
            <Text style={[styles.pickerTriggerLabel, !f.contactName && { color: Color.ink3 }]}>
              {f.contactName || (isPurchase ? 'Pilih Pemasok' : 'Pilih Pelanggan')}
            </Text>
            <IconChevRight
              size={20}
              color={Color.ink3}
              strokeWidth={1.8}
            />
          </TouchableOpacity>

          {/* Date */}
          <View style={styles.sectionLabel}>
            <Text style={styles.sectionLabelText}>TANGGAL</Text>
          </View>
          <View style={styles.pickerTrigger}>
            <TextInput
              value={f.date}
              onChangeText={f.setDate}
              style={[styles.pickerTriggerLabel, styles.pickerTriggerInput]}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={Color.ink3}
            />
          </View>

          {/* Note */}
          <View style={styles.sectionLabel}>
            <Text style={styles.sectionLabelText}>CATATAN</Text>
          </View>
          <View style={styles.pickerTrigger}>
            <TextInput
              value={f.note}
              onChangeText={f.setNote}
              placeholder="Opsional"
              placeholderTextColor={Color.ink3}
              style={[styles.pickerTriggerLabel, styles.pickerTriggerInput]}
            />
          </View>

          {/* Items */}
          <View style={[styles.sectionLabel, styles.sectionLabelRow]}>
            <Text style={styles.sectionLabelText}>BARANG</Text>
            <TouchableOpacity onPress={handleOpenProductPicker}>
              <Text style={styles.addItemLink}>＋ Tambah Barang</Text>
            </TouchableOpacity>
          </View>

          {f.items.length === 0 && (
            <View style={styles.emptyItems}>
              <Text style={styles.emptyItemsText}>Belum Ada Barang</Text>
              <Text style={styles.emptyItemsSub}>Tap ＋ Tambah Barang di atas</Text>
            </View>
          )}

          {f.items.map((it) => (
            <ItemCard
              key={it.key}
              item={it}
              seg={seg}
              onChange={(updates) => f.updateItem(it.key, updates)}
              onRemove={() => f.removeItem(it.key)}
            />
          ))}

          {/* Summary */}
          {f.items.length > 0 && (
            <Card style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Ringkasan</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Jumlah item</Text>
                <Text style={styles.summaryValue}>
                  {f.items.length} item · {f.items.reduce((s, i) => s + i.qty, 0)} qty
                </Text>
              </View>
              <View style={[styles.summaryRow, styles.summaryTotalRow]}>
                <Text style={[styles.summaryLabel, styles.summaryTotalLabel]}>Total Nilai</Text>
                <Text style={[styles.summaryValue, styles.summaryTotalValue]}>
                  {formatRupiah(f.totalValue)}
                </Text>
              </View>
            </Card>
          )}

          <View style={styles.footer} />
        </ScrollView>
      </SafeAreaView>

      {f.showContactPicker && (
        <PickerModal
          title={isPurchase ? 'Pilih Pemasok' : 'Pilih Pelanggan'}
          items={f.contacts}
          selected={f.contactId ?? undefined}
          onPick={handlePickContact}
          onClose={handleCloseContactPicker}
        />
      )}

      {f.showProductPicker && (
        <PickerModal
          title="Pilih Produk"
          items={f.products}
          onPick={handlePickProduct}
          onClose={handleCloseProductPicker}
          extra={
            <TouchableOpacity onPress={handleOpenAddProduct}>
              <Text style={styles.pickerExtra}>Tambah</Text>
            </TouchableOpacity>
          }
        />
      )}

      {f.showAddProduct && (
        <QuickAddProductModal
          onClose={handleCloseAddProduct}
          onAdded={handleProductAdded}
        />
      )}
    </Modal>
  );
}
