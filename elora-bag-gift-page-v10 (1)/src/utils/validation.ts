import type { CheckoutData } from '../types/shop';

export type CheckoutErrors = Partial<Record<keyof CheckoutData | 'payment', string>>;

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export const isPhone = (v: string) => /^(\+62|62|0)8\d{7,12}$/.test(v.replace(/[\s-]/g, ''));

export function validateCheckout(d: CheckoutData): CheckoutErrors {
  const e: CheckoutErrors = {};
  if (d.fullName.trim().length < 3) e.fullName = 'Nama lengkap minimal 3 karakter.';
  if (!isPhone(d.whatsapp)) e.whatsapp = 'Nomor WhatsApp tidak valid (contoh: 0812xxxxxxx).';
  if (!isEmail(d.email)) e.email = 'Email tidak valid.';
  if (d.address.trim().length < 10) e.address = 'Tulis alamat lengkap (nama jalan, nomor, RT/RW).';
  if (!d.province) e.province = 'Pilih provinsi.';
  if (!d.city.trim()) e.city = 'Kota/kabupaten wajib diisi.';
  if (!d.district.trim()) e.district = 'Kecamatan wajib diisi.';
  if (!d.village.trim()) e.village = 'Kelurahan/desa wajib diisi.';
  if (!/^\d{5}$/.test(d.postalCode.trim())) e.postalCode = 'Kode pos harus 5 digit angka.';
  return e;
}