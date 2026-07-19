import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '@/components/Card';
import { useDatabaseBackup } from './hooks/useDatabaseBackup';
import styles from './styles';

export default function SettingsScreen() {
  const { backingUp, importing, backup, pickAndConfirmImport } = useDatabaseBackup();

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.titleRow}>
          <Text style={styles.screenTitle}>Pengaturan</Text>
        </View>

        <Card>
          <Text style={styles.cardTitle}>Cadangkan Data</Text>
          <Text style={styles.cardSub}>
            Simpan salinan seluruh data (produk, transaksi, kontak) sebagai file backup.
          </Text>
          <TouchableOpacity
            onPress={backup}
            disabled={backingUp}
            style={[styles.button, backingUp && styles.buttonDisabled]}
            activeOpacity={0.8}
          >
            {backingUp ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonLabel}>Cadangkan Data</Text>
            )}
          </TouchableOpacity>
        </Card>

        <Card>
          <Text style={styles.cardTitle}>Impor Data</Text>
          <Text style={styles.cardSub}>
            Pulihkan data dari file backup. Data saat ini akan diganti sepenuhnya.
          </Text>
          <TouchableOpacity
            onPress={pickAndConfirmImport}
            disabled={importing}
            style={[styles.buttonOutline, importing && styles.buttonDisabled]}
            activeOpacity={0.8}
          >
            {importing ? (
              <ActivityIndicator />
            ) : (
              <Text style={styles.buttonOutlineLabel}>Impor Data</Text>
            )}
          </TouchableOpacity>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
