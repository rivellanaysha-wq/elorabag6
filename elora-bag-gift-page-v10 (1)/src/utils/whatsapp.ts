import { paymentMethods, store } from '../data/store';
import type { Order } from '../types/shop';
import type { ColorName, Product } from '../types/product';
import { effectivePrice, formatRupiah } from './format';

export function waLink(message?: string): string {
  return message ? `${store.whatsappLink}?text=${encodeURIComponent(message)}` : store.whatsappLink;
}

export function productInquiry(p: Product, color: ColorName): string {
  return waLink(
    `Halo Elora Bag, saya tertarik dengan ${p.name} warna ${color} (${formatRupiah(effectivePrice(p))}). Apakah masih tersedia?`
  );
}

export function buildOrderMessage(order: Order): string {
  const c = order.customer;
  const pay = paymentMethods.find((m) => m.id === order.paymentMethod)?.name ?? order.paymentMethod;
  const lines = [
  'Halo Elora Bag, saya ingin konfirmasi pesanan berikut:',
  '',
  `Nomor Pesanan: ${order.id}`,
  `Nama: ${c.fullName}`,
  `WhatsApp: ${c.whatsapp}`,
  '',
  'Produk:',
  ...order.items.map((i, idx) => {
    const gift = i.gift ? ` [Hadiah: ${i.gift.packageName}, untuk ${i.gift.recipient}]` : '';
    return `${idx + 1}. ${i.name} — Warna ${i.color} — ${i.qty} pcs × ${formatRupiah(i.unitPrice)}${gift}`;
  }),
  '',
  `Subtotal: ${formatRupiah(order.summary.subtotalNormal + order.summary.giftExtras)}`,
  `Diskon: -${formatRupiah(order.summary.promoDiscount + order.summary.voucherDiscount)}${order.voucherCode && order.summary.voucherValid ? ` (voucher ${order.voucherCode})` : ''}`,
  'Ongkir: menunggu konfirmasi admin',
  `Total (belum termasuk ongkir): ${formatRupiah(order.summary.total)}`,
  `Metode pembayaran: ${pay}`,
  '',
  'Alamat pengiriman:',
  `${c.address}, Kel. ${c.village}, Kec. ${c.district}, ${c.city}, ${c.province} ${c.postalCode}`,
  c.notes ? `Catatan: ${c.notes}` : '',
  '',
  'Mohon info ongkir dan instruksi pembayarannya. Terima kasih!'];

  return lines.filter((l, i, arr) => !(l === '' && arr[i - 1] === '')).join('\n');
}