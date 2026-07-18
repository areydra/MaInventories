import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { type TransactionPurchase } from '@/db/purchases';
import { type TransactionSale } from '@/db/sales';
import { formatDateDisplay, groupThousands, formatRupiah } from '@/constants/theme';

const BUSINESS_HEADER = `
  <div style="text-align:center; margin-bottom:20px; border-bottom:2px solid #1A1A1E; padding-bottom:14px;">
    <div style="font-weight:800; font-size:18px; letter-spacing:-0.3px;">Agen Minuman Azham</div>
    <div style="font-size:13px; color:#52525B; margin-top:4px;">Desa Wanaherang, Kecamatan Gunung Putri, Kabupaten Bogor</div>
    <div style="font-size:13px; color:#52525B; margin-top:2px;">087711180685</div>
  </div>
`;

const BASE_CSS = `
  body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 32px; font-size: 14px; color: #1A1A1E; }
  table { width:100%; border-collapse:collapse; margin-top:16px; }
  th { background:#F4F3F1; padding:10px 12px; text-align:left; font-size:12px; font-weight:700; color:#52525B; letter-spacing:0.3px; }
  td { padding:10px 12px; border-bottom:1px solid rgba(20,20,30,0.07); }
  .total-row td { font-weight:800; border-top:2px solid #1A1A1E; border-bottom:none; }
  .meta { margin-bottom:14px; font-size:13px; color:#52525B; }
  .meta span { font-weight:700; color:#1A1A1E; }
`;

async function sharePDF(html: string, filename: string): Promise<void> {
  const { uri } = await Print.printToFileAsync({ html, base64: false });
  await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: filename });
}

export async function generatePurchasePDF(tx: TransactionPurchase): Promise<void> {
  const items = tx.items ?? [];
  const total = items.reduce((s, it) => s + it.costPrice * it.quantity, 0);

  const rows = items.map((it) => `
    <tr>
      <td>${it.productName ?? 'Produk'}</td>
      <td style="text-align:center">${groupThousands(it.quantity)}</td>
      <td style="text-align:right">${formatRupiah(it.costPrice)}</td>
      <td style="text-align:right">${formatRupiah(it.minimumSalePrice)}</td>
      <td style="text-align:right">${formatRupiah(it.costPrice * it.quantity)}</td>
    </tr>
  `).join('');

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${BASE_CSS}</style></head><body>
    ${BUSINESS_HEADER}
    <h3 style="margin:0 0 12px;">Nota Pembelian</h3>
    <div class="meta">Pemasok: <span>${tx.supplierName ?? '—'}</span></div>
    <div class="meta">Tanggal: <span>${formatDateDisplay(tx.date)}</span></div>
    ${tx.note ? `<div class="meta">Catatan: <span>${tx.note}</span></div>` : ''}
    <table>
      <thead><tr><th>Produk</th><th>Qty</th><th style="text-align:right">Harga Beli</th><th style="text-align:right">Harga Jual Min</th><th style="text-align:right">Total</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr class="total-row"><td colspan="4">Total Pembelian</td><td style="text-align:right">${formatRupiah(total)}</td></tr></tfoot>
    </table>
  </body></html>`;

  await sharePDF(html, `Pembelian-${tx.supplierName ?? tx.id}.pdf`);
}

export async function generateSalePDF(tx: TransactionSale): Promise<void> {
  const items = tx.items ?? [];
  const total = items.reduce((s, it) => s + it.customSalePrice * it.quantity, 0);

  const rows = items.map((it) => `
    <tr>
      <td>${it.productName ?? 'Produk'}</td>
      <td style="text-align:center">${groupThousands(it.quantity)}</td>
      <td style="text-align:right">${formatRupiah(it.customSalePrice)}</td>
      <td style="text-align:right">${formatRupiah(it.customSalePrice * it.quantity)}</td>
    </tr>
  `).join('');

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${BASE_CSS}</style></head><body>
    ${BUSINESS_HEADER}
    <h3 style="margin:0 0 12px;">Nota Penjualan</h3>
    <div class="meta">Pelanggan: <span>${tx.customerName ?? '—'}</span></div>
    <div class="meta">Tanggal: <span>${formatDateDisplay(tx.date)}</span></div>
    ${tx.note ? `<div class="meta">Catatan: <span>${tx.note}</span></div>` : ''}
    <table>
      <thead><tr><th>Produk</th><th>Qty</th><th style="text-align:right">Harga Satuan</th><th style="text-align:right">Total</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr class="total-row"><td colspan="3">Subtotal</td><td style="text-align:right">${formatRupiah(total)}</td></tr></tfoot>
    </table>
  </body></html>`;

  await sharePDF(html, `Penjualan-${tx.customerName ?? tx.id}.pdf`);
}
