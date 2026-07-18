import type { Customer } from '@/db/customers';
import type { Supplier } from '@/db/suppliers';

export type ContactSeg = 'supplier' | 'customer';
export type Contact = Supplier | Customer;
