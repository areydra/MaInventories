import { normalizeContact } from '@/constants/theme';
import { getDB } from './index';

export interface Supplier {
  id: number;
  supplierID: string;
  name: string;
  location: string;
  phoneNumber: string;
}

export async function getSuppliers(): Promise<Supplier[]> {
  return getDB().getAllAsync<Supplier>('SELECT * FROM suppliers ORDER BY name COLLATE NOCASE ASC');
}

export async function getSupplierById(id: number): Promise<Supplier | null> {
  return getDB().getFirstAsync<Supplier>('SELECT * FROM suppliers WHERE id = ?', [id]);
}

async function isDuplicate(name: string, location: string, excludeId?: number): Promise<boolean> {
  const db = getDB();
  const n = normalizeContact(name);
  const l = normalizeContact(location);
  const all = await db.getAllAsync<Supplier>('SELECT * FROM suppliers');
  return all.some(
    (s) =>
      s.id !== excludeId &&
      normalizeContact(s.name) === n &&
      normalizeContact(s.location) === l
  );
}

export async function createSupplier(s: Omit<Supplier, 'id'>): Promise<{ id?: number; error?: string }> {
  if (await isDuplicate(s.name, s.location)) return { error: 'Pemasok sudah ada.' };
  const result = await getDB().runAsync(
    'INSERT INTO suppliers (supplierID, name, location, phoneNumber) VALUES (?, ?, ?, ?)',
    [s.supplierID, s.name, s.location, s.phoneNumber]
  );
  return { id: result.lastInsertRowId };
}

export async function updateSupplier(id: number, s: Partial<Omit<Supplier, 'id'>>): Promise<{ error?: string }> {
  const current = await getSupplierById(id);
  if (!current) return {};
  const merged = { ...current, ...s };
  if (await isDuplicate(merged.name, merged.location, id)) return { error: 'Pemasok sudah ada.' };
  await getDB().runAsync(
    'UPDATE suppliers SET name=?, location=?, phoneNumber=? WHERE id=?',
    [merged.name, merged.location, merged.phoneNumber, id]
  );
  return {};
}

export async function deleteSupplier(id: number): Promise<void> {
  await getDB().runAsync('DELETE FROM suppliers WHERE id = ?', [id]);
}
