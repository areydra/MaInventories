import * as DocumentPicker from 'expo-document-picker';
import { Directory, File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as SQLite from 'expo-sqlite';
import { useState } from 'react';
import { Alert } from 'react-native';
import { formatDateISO } from '@/constants/theme';
import { closeDB, DB_NAME, getDB, initDB } from '@/db';
import { isValidSqliteHeader } from '../utils/validateSqliteFile';

// Plain (non-hook) I/O orchestration — kept out of the hook so React Compiler
// doesn't have to reason about branching inside the action handlers.
async function createBackupFile(): Promise<File> {
  const backupName = `mainven-backup-${formatDateISO(new Date())}.db`;
  const destFile = new File(Paths.cache, backupName);
  if (destFile.exists) destFile.delete();
  const destDb = await SQLite.openDatabaseAsync(backupName, {}, Paths.cache.uri);
  await SQLite.backupDatabaseAsync({ sourceDatabase: getDB(), destDatabase: destDb });
  await destDb.closeAsync();
  return destFile;
}

function deleteIfExists(file: File): void {
  if (file.exists) file.delete();
}

async function replaceDatabaseFile(pickedUri: string): Promise<void> {
  const pickedFile = new File(pickedUri);
  const header = pickedFile.bytesSync().slice(0, 16);
  if (!isValidSqliteHeader(header)) {
    throw new Error('File yang dipilih bukan file database SQLite yang valid.');
  }
  await closeDB();
  await SQLite.deleteDatabaseAsync(DB_NAME);
  // `defaultDatabaseDirectory` is a bare filesystem path, not a `file://` URI — expo-file-system's
  // File/Directory classes require the scheme, so it must be prefixed before use.
  const databaseDirectory = new Directory(`file://${SQLite.defaultDatabaseDirectory}`);
  // deleteDatabaseAsync only removes the main db file — a leftover -wal/-shm sidecar from the
  // replaced database would otherwise get replayed against the restored file's unrelated pages.
  deleteIfExists(new File(databaseDirectory, `${DB_NAME}-wal`));
  deleteIfExists(new File(databaseDirectory, `${DB_NAME}-shm`));
  await pickedFile.copy(new File(databaseDirectory, DB_NAME));
  await initDB();
}

/** Owns the Settings screen's backup (export) and import (restore) flows. */
export function useDatabaseBackup() {
  const [backingUp, setBackingUp] = useState(false);
  const [importing, setImporting] = useState(false);

  const backup = async () => {
    if (backingUp) return;
    setBackingUp(true);
    try {
      const file = await createBackupFile();
      await Sharing.shareAsync(file.uri, { mimeType: 'application/octet-stream', dialogTitle: file.name });
      setBackingUp(false);
    } catch (e) {
      setBackingUp(false);
      Alert.alert('Gagal', 'Tidak bisa membuat backup.');
      throw e;
    }
  };

  const importBackup = async (pickedUri: string) => {
    setImporting(true);
    try {
      await replaceDatabaseFile(pickedUri);
      setImporting(false);
      Alert.alert('Berhasil', 'Data berhasil dipulihkan. Mulai ulang aplikasi untuk melihat perubahan.');
    } catch (e) {
      setImporting(false);
      Alert.alert('Gagal', 'File tidak valid atau gagal memulihkan data.');
      throw e;
    }
  };

  const pickAndConfirmImport = async () => {
    if (importing) return;
    const result = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true });
    const picked = result.canceled ? null : result.assets?.[0];
    if (!picked) return;

    Alert.alert(
      'Impor Data',
      'Tindakan ini akan mengganti semua data saat ini dengan data dari file backup. Lanjutkan?',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Lanjutkan', style: 'destructive', onPress: () => importBackup(picked.uri) },
      ]
    );
  };

  return { backingUp, importing, backup, pickAndConfirmImport };
}
