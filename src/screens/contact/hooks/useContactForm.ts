import { useState } from 'react';
import { createCustomer, updateCustomer } from '@/db/customers';
import { createSupplier, updateSupplier } from '@/db/suppliers';
import { validateContact } from '../utils/validateContact';
import type { Contact, ContactSeg } from '../types';

interface ContactValues {
  name: string;
  location: string;
  phoneNumber: string;
}

// Plain (non-hook) I/O orchestration — kept out of the hook so React Compiler
// doesn't have to reason about the branching inside the save flow.
async function persistContact(
  seg: ContactSeg,
  contact: Contact | null,
  values: ContactValues,
): Promise<{ error?: string }> {
  if (contact === null) {
    const create = seg === 'supplier' ? createSupplier : createCustomer;
    return create({ supplierID: '', customerID: '', ...values } as any);
  }
  const update = seg === 'supplier' ? updateSupplier : updateCustomer;
  return update(contact.id, values);
}

/** Owns the add/edit contact form: field state, validation, and persistence. */
export function useContactForm(seg: ContactSeg, contact: Contact | null, onSaved: () => void) {
  const isNew = contact === null;
  const [name, setName] = useState(contact?.name ?? '');
  const [location, setLocation] = useState(contact?.location ?? '');
  const [phone, setPhone] = useState(contact?.phoneNumber ?? '');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const valid = validateContact(name);

  const save = async () => {
    if (!valid || saving) return;
    setSaving(true);
    setError('');
    try {
      const result = await persistContact(seg, contact, {
        name: name.trim(),
        location: location.trim(),
        phoneNumber: phone.trim(),
      });
      if (result.error) {
        setError(result.error);
      } else {
        onSaved();
      }
      setSaving(false);
    } catch (e) {
      setSaving(false);
      throw e;
    }
  };

  return { isNew, name, setName, location, setLocation, phone, setPhone, error, saving, valid, save };
}
