import { useCallback, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconPlus } from '@/components/Icons';
import { SearchBar } from '@/components/SearchBar';
import { deleteProduct, type Product } from '@/db/products';
import { EditProductModal } from './components/EditProductModal';
import { ProductCard } from './components/ProductCard';
import { useProducts } from './hooks/useProducts';
import styles from './styles';

export default function ProductScreen() {
  const { products, refresh } = useProducts();
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<Product | null | undefined>(undefined); // undefined = closed

  const filtered = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.code.toLowerCase().includes(query.toLowerCase()),
      )
    : products;

  const confirmDelete = useCallback(
    (p: Product) => {
      Alert.alert('Hapus Produk', `Hapus "${p.name}"?`, [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            await deleteProduct(p.id);
            refresh();
          },
        },
      ]);
    },
    [refresh],
  );

  const handleAdd = useCallback(() => setEditing(null), []);

  const handleCloseModal = useCallback(() => setEditing(undefined), []);

  const handleSaved = useCallback(() => {
    setEditing(undefined);
    refresh();
  }, [refresh]);

  return (
    <SafeAreaView
      style={styles.root}
      edges={['top']}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Title row */}
        <View style={styles.titleRow}>
          <Text style={styles.screenTitle}>Produk</Text>
          <TouchableOpacity
            onPress={handleAdd}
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

        <View style={styles.searchWrap}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Cari produk"
          />
        </View>

        <Text style={styles.countLabel}>{filtered.length} produk</Text>

        {filtered.map((p) => (
          <ProductCard
            key={p.id}
            p={p}
            onEdit={() => setEditing(p)}
            onDelete={() => confirmDelete(p)}
          />
        ))}

        {filtered.length === 0 && (
          <Text style={styles.empty}>Tidak ada produk ditemukan</Text>
        )}

        <View style={styles.footer} />
      </ScrollView>

      {editing !== undefined && (
        <EditProductModal
          product={editing}
          onClose={handleCloseModal}
          onSaved={handleSaved}
        />
      )}
    </SafeAreaView>
  );
}
