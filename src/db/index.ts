import * as SQLite from 'expo-sqlite';
import {
  CREATE_CUSTOMERS,
  CREATE_PRODUCTS,
  CREATE_PURCHASE_ITEMS,
  CREATE_SALE_ITEMS,
  CREATE_SUPPLIERS,
  CREATE_TRANSACTION_PURCHASES,
  CREATE_TRANSACTION_SALES,
} from './schema';

export const DB_NAME = 'mainven.db';

let _db: SQLite.SQLiteDatabase | null = null;

export function getDB(): SQLite.SQLiteDatabase {
  if (!_db) throw new Error('DB not initialized. Call initDB() first.');
  return _db;
}

export async function closeDB(): Promise<void> {
  if (!_db) return;
  // Flush WAL frames into the main db file and remove the -wal/-shm sidecar files so a
  // subsequent raw copy of the db file (e.g. database restore) can't leave a stale WAL
  // behind that gets replayed against unrelated page contents on next open.
  await _db.execAsync('PRAGMA wal_checkpoint(TRUNCATE);');
  await _db.closeAsync();
  _db = null;
}

export async function initDB(): Promise<void> {
  if (_db) return;
  _db = await SQLite.openDatabaseAsync(DB_NAME);
  await _db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    ${CREATE_PRODUCTS}
    ${CREATE_SUPPLIERS}
    ${CREATE_CUSTOMERS}
    ${CREATE_TRANSACTION_PURCHASES}
    ${CREATE_PURCHASE_ITEMS}
    ${CREATE_TRANSACTION_SALES}
    ${CREATE_SALE_ITEMS}
  `);
}
