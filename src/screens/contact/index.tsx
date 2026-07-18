import { Card } from '@/components/Card';
import { IconPlus } from '@/components/Icons';
import { SearchBar } from '@/components/SearchBar';
import { SegToggle } from '@/components/SegToggle';
import { deleteCustomer } from '@/db/customers';
import { deleteSupplier } from '@/db/suppliers';
import { useCallback, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ContactForm } from './components/ContactForm';
import { ContactRow } from './components/ContactRow';
import { useCustomers, useSuppliers } from './hooks/useContacts';
import styles from './styles';
import type { Contact, ContactSeg } from './types';

export default function ContactScreen() {
  const [seg, setSeg] = useState<ContactSeg>('supplier');
  const [query, setQuery] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [formContact, setFormContact] = useState<Contact | null | undefined>(undefined);

  const { suppliers, refresh: refreshSuppliers } = useSuppliers();
  const { customers, refresh: refreshCustomers } = useCustomers();

  const contacts: Contact[] = seg === 'supplier' ? suppliers : customers;
  const title = seg === 'supplier' ? 'Pemasok' : 'Pelanggan';
  const filtered = query.trim()
    ? contacts.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
    : contacts;

  const refresh = useCallback(() => {
    refreshSuppliers();
    refreshCustomers();
  }, [refreshSuppliers, refreshCustomers]);

  const confirmDelete = (c: Contact) => {
    Alert.alert(`Hapus ${title}`, `Hapus "${c.name}"?`, [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus', style: 'destructive',
        onPress: async () => {
          if (seg === 'supplier') await deleteSupplier(c.id);
          else await deleteCustomer(c.id);
          refresh();
        },
      },
    ]);
  };

  const handleSegChange = useCallback((v: string) => {
    setSeg(v as ContactSeg);
    setEditMode(false);
    setQuery('');
  }, []);

  const handleAddPress = useCallback(() => {
    setFormContact(null);
  }, []);

  const handleToggleEdit = useCallback(() => {
    setEditMode((e) => !e);
  }, []);

  const handleClose = useCallback(() => {
    setFormContact(undefined);
  }, []);

  const handleSaved = useCallback(() => {
    setFormContact(undefined);
    refresh();
  }, [refresh]);

  return (
    <SafeAreaView
      style={styles.root}
      edges={['top']}
    >
      {/* SegToggle pinned above scroll */}
      <View style={styles.segWrap}>
        <SegToggle
          value={seg}
          options={[{ id: 'supplier', label: 'Pemasok' }, { id: 'customer', label: 'Pelanggan' }]}
          onChange={handleSegChange}
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleRow}>
          <Text style={styles.screenTitle}>
            {title}
          </Text>
          <View style={styles.titleActions}>
            <TouchableOpacity
              onPress={handleAddPress}
              style={styles.fab}
              activeOpacity={0.8}
            >
              <IconPlus
                size={20}
                color="#fff"
                strokeWidth={2.5}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleToggleEdit}
              style={[styles.editBtn, editMode && styles.editBtnActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.editBtnLabel, editMode && styles.editBtnLabelActive]}>
                {editMode ? 'Selesai' : 'Edit'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.containerSearch}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder={`Cari ${title.toLowerCase()}`}
          />
        </View>

        <Card style={styles.card}>
          {filtered.map((c, i) => (
            <View key={c.id}>
              {i > 0 && <View style={styles.rowDivider} />}
              <ContactRow
                contact={c}
                editMode={editMode}
                onEdit={() => setFormContact(c)}
                onDelete={() => confirmDelete(c)}
              />
            </View>
          ))}
          {filtered.length === 0 && (
            <Text style={styles.empty}>Tidak ada {title.toLowerCase()} ditemukan</Text>
          )}
        </Card>

        <View style={styles.footer} />
      </ScrollView>

      {formContact !== undefined && (
        <ContactForm
          seg={seg}
          contact={formContact}
          onClose={handleClose}
          onSaved={handleSaved}
        />
      )}
    </SafeAreaView>
  );
}
