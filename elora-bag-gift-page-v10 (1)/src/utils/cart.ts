import { vouchers } from '../data/vouchers';
import type { CartItem, CartSummary, Voucher } from '../types/shop';
import { effectivePrice, formatRupiah } from './format';
import { getProductById } from './products';

function localToday(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export const TODAY = localToday();

export interface VoucherCheck {
  valid: boolean;
  voucher: Voucher | null;
  discount: number;
  message: string;
}

export function checkVoucher(code: string, subtotal: number, hasGift: boolean, today = TODAY): VoucherCheck {
  const v = vouchers.find((x) => x.code === code.trim().toUpperCase());
  if (!v) return { valid: false, voucher: null, discount: 0, message: 'Kode voucher tidak ditemukan.' };
  if (today < v.validFrom) return { valid: false, voucher: v, discount: 0, message: 'Voucher belum berlaku.' };
  if (today > v.validUntil) return { valid: false, voucher: v, discount: 0, message: 'Masa berlaku voucher sudah berakhir.' };
  if (v.requiresGift && !hasGift)
  return { valid: false, voucher: v, discount: 0, message: 'Voucher ini khusus untuk pesanan dengan paket hadiah.' };
  if (subtotal < v.minPurchase)
  return {
    valid: false,
    voucher: v,
    discount: 0,
    message: `Minimum belanja ${formatRupiah(v.minPurchase)}. Tambah ${formatRupiah(v.minPurchase - subtotal)} lagi.`
  };
  let discount = v.type === 'percent' ? subtotal * v.value / 100 : v.value;
  if (v.maxDiscount) discount = Math.min(discount, v.maxDiscount);
  discount = Math.min(Math.round(discount), subtotal);
  return { valid: true, voucher: v, discount, message: `${v.label} diterapkan.` };
}

export function itemUnitPrice(item: CartItem): number {
  const p = getProductById(item.productId);
  if (!p) return 0;
  return effectivePrice(p) + (item.gift?.extraPrice ?? 0);
}

export function computeSummary(items: CartItem[], voucherCode: string | null): CartSummary {
  let subtotalNormal = 0;
  let promoDiscount = 0;
  let giftExtras = 0;
  let itemCount = 0;
  items.forEach((item) => {
    const p = getProductById(item.productId);
    if (!p) return;
    itemCount += item.qty;
    subtotalNormal += p.price * item.qty;
    promoDiscount += (p.price - effectivePrice(p)) * item.qty;
    giftExtras += (item.gift?.extraPrice ?? 0) * item.qty;
  });
  const subtotal = subtotalNormal - promoDiscount + giftExtras;
  let voucherDiscount = 0;
  let voucherMessage: string | null = null;
  let voucherValid = false;
  if (voucherCode && items.length) {
    const check = checkVoucher(voucherCode, subtotal, items.some((i) => !!i.gift));
    voucherValid = check.valid;
    voucherDiscount = check.discount;
    voucherMessage = check.message;
  }
  return {
    itemCount,
    subtotalNormal,
    promoDiscount,
    giftExtras,
    subtotal,
    voucherDiscount,
    voucherMessage,
    voucherValid,
    total: subtotal - voucherDiscount
  };
}