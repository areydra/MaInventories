import { useCallback, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconPlus } from '@/components/Icons';
import { SegToggle } from '@/components/SegToggle';
import { deletePurchase, type TransactionPurchase } from '@/db/purchases';
import { deleteSale, type TransactionSale } from '@/db/sales';
import { generatePurchasePDF, generateSalePDF } from '@/services/pdf';
import { TxCard } from './components/TxCard';
import { TxFormModal } from './components/TxFormModal';
import { usePurchases } from './hooks/usePurchases';
import { useSales } from './hooks/useSales';
import styles from './styles';
import type { TxSeg } from './types';

export default function TransactionScreen() {
  const [seg, setSeg] = useState<TxSeg>('sale');
  const [formTx, setFormTx] = useState<
    { tx: TransactionPurchase | TransactionSale | null } | undefined
  >(undefined);

  const { purchases, refresh: refreshPurchases } = usePurchases();
  const { sales, refresh: refreshSales } = useSales();

  const data = seg === 'purchase' ? purchases : sales;
  const refresh = useCallback(() => {
    refreshPurchases();
    refreshSales();
  }, [refreshPurchases, refreshSales]);

  const confirmDelete = (tx: TransactionPurchase | TransactionSale) => {
    Alert.alert('Hapus Transaksi', 'Hapus transaksi ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus', style: 'destructive',
        onPress: async () => {
          if (seg === 'purchase') await deletePurchase(tx.id);
          else await deleteSale(tx.id);
          refresh();
        },
      },
    ]);
  };

  const handlePrint = async (tx: TransactionPurchase | TransactionSale) => {
    try {
      if (seg === 'purchase') await generatePurchasePDF(tx as TransactionPurchase);
      else await generateSalePDF(tx as TransactionSale);
    } catch {
      Alert.alert('Gagal', 'Tidak bisa membuat PDF.');
    }
  };

  const handleAddNew = useCallback(() => setFormTx({ tx: null }), []);
  const handleSegChange = useCallback((v: string) => setSeg(v as TxSeg), []);
  const handleClose = useCallback(() => setFormTx(undefined), []);
  const handleSaved = useCallback(() => {
    setFormTx(undefined);
    refresh();
  }, [refresh]);

  return (
    <SafeAreaView
      style={styles.root}
      edges={['top']}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleRow}>
          <Text style={styles.screenTitle}>Transaksi</Text>
          <TouchableOpacity
            onPress={handleAddNew}
            style={styles.fab}
            activeOpacity={0.8}
          >
            <IconPlus
              size={22}
              color="#fff"
              strokeWidth={2.5}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.segWrap}>
          <SegToggle
            value={seg}
            options={[{ id: 'sale', label: 'Penjualan' }, { id: 'purchase', label: 'Pembelian' }]}
            onChange={handleSegChange}
          />
        </View>

        <Text style={styles.countLabel}>
          {seg === 'sale' ? 'Penjualan' : 'Pembelian'} · {data.length} transaksi
        </Text>

        {data.map((tx) => (
          <TxCard
            key={tx.id}
            tx={tx}
            seg={seg}
            onEdit={() => setFormTx({ tx })}
            onDelete={() => confirmDelete(tx)}
            onPrint={() => handlePrint(tx)}
          />
        ))}

        {data.length === 0 && (
          <Text style={styles.empty}>Belum ada transaksi</Text>
        )}

        <View style={styles.footer} />
      </ScrollView>

      {formTx !== undefined && (
        <TxFormModal
          seg={seg}
          tx={formTx.tx}
          onClose={handleClose}
          onSaved={handleSaved}
        />
      )}
    </SafeAreaView>
  );
}
