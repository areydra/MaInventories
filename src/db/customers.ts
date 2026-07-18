import { normalizeContact } from '@/constants/theme';
import { getDB } from './index';

export interface Customer {
  id: number;
  customerID: string;
  name: string;
  location: string;
  phoneNumber: string;
}

export async function getCustomers(): Promise<Customer[]> {
  return getDB().getAllAsync<Customer>('SELECT * FROM customers ORDER BY name COLLATE NOCASE ASC');
}

export async function getCustomerById(id: number): Promise<Customer | null> {
  return getDB().getFirstAsync<Customer>('SELECT * FROM customers WHERE id = ?', [id]);
}

async function isDuplicate(name: string, location: string, excludeId?: number): Promise<boolean> {
  const all = await getDB().getAllAsync<Customer>('SELECT * FROM customers');
  const n = normalizeContact(name);
  const l = normalizeContact(location);
  return all.some(
    (c) =>
      c.id !== excludeId &&
      normalizeContact(c.name) === n &&
      normalizeContact(c.location) === l
  );
}

export async function createCustomer(c: Omit<Customer, 'id'>): Promise<{ id?: number; error?: string }> {
  if (await isDuplicate(c.name, c.location)) return { error: 'Pelanggan sudah ada.' };
  const result = await getDB().runAsync(
    'INSERT INTO customers (customerID, name, location, phoneNumber) VALUES (?, ?, ?, ?)',
    [c.customerID, c.name, c.location, c.phoneNumber]
  );
  return { id: result.lastInsertRowId };
}

export async function updateCustomer(id: number, c: Partial<Omit<Customer, 'id'>>): Promise<{ error?: string }> {
  const current = await getCustomerById(id);
  if (!current) return {};
  const merged = { ...current, ...c };
  if (await isDuplicate(merged.name, merged.location, id)) return { error: 'Pelanggan sudah ada.' };
  await getDB().runAsync(
    'UPDATE customers SET name=?, location=?, phoneNumber=? WHERE id=?',
    [merged.name, merged.location, merged.phoneNumber, id]
  );
  return {};
}

export async function deleteCustomer(id: number): Promise<void> {
  await getDB().runAsync('DELETE FROM customers WHERE id = ?', [id]);
}
