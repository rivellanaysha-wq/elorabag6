import type { PaymentMethodId } from '../types/shop';

/**
 * Konfigurasi resmi toko. Ubah nilai di sini — seluruh website membaca dari file ini.
 * - instagramUrl mengarah ke akun resmi @elorabag6.
 * - accountNumber dikosongkan sampai pemilik toko mengisi rekening resmi.
 */
export const store = {
  name: 'Elora Bag',
  tagline: 'Carry Your Style, Keep Your Story.',
  supportingTagline: 'One Bag, Endless Stories. Find Your Style at Elora Bag.',
  returnTagline: 'Temukan Favoritmu, Kembali untuk Cerita Berikutnya.',
  address: 'Jl. Pahlawan No.21, Pangongangan, Kec. Manguharjo, Kota Madiun, Jawa Timur 63121',
  addressMapsLink: 'https://www.google.com/maps/search/?api=1&query=Jl.+Pahlawan+No.21,+Pangongangan,+Kec.+Manguharjo,+Kota+Madiun,+Jawa+Timur+63121',
  whatsappDisplay: '0822-3246-6698',
  whatsappLink: 'https://wa.me/6282232466698',
  instagramName: 'Elora Bag',
  instagramUsername: '@elorabag6',
  instagramUrl: 'https://www.instagram.com/elorabag6?utm_source=qr&psln=cXJzZXBydDY2cHdq',
  hours: 'Senin–Sabtu, 09.00–20.00 WIB'
};

export interface PaymentMethod {
  id: PaymentMethodId;
  name: string;
  type: 'bank' | 'ewallet';
  short: string;
  brandColor: string;
  accountNumber: string;
  accountName: string;
}

export const paymentMethods: PaymentMethod[] = [
{ id: 'bca', name: 'Bank BCA', type: 'bank', short: 'BCA', brandColor: '#0060AF', accountNumber: '', accountName: '' },
{ id: 'bri', name: 'Bank BRI', type: 'bank', short: 'BRI', brandColor: '#00529C', accountNumber: '', accountName: '' },
{ id: 'bni', name: 'Bank BNI', type: 'bank', short: 'BNI', brandColor: '#F15A23', accountNumber: '', accountName: '' },
{ id: 'mandiri', name: 'Bank Mandiri', type: 'bank', short: 'mandiri', brandColor: '#003D79', accountNumber: '', accountName: '' },
{ id: 'dana', name: 'DANA', type: 'ewallet', short: 'DANA', brandColor: '#118EEA', accountNumber: '', accountName: '' },
{ id: 'ovo', name: 'OVO', type: 'ewallet', short: 'OVO', brandColor: '#4C3494', accountNumber: '', accountName: '' },
{ id: 'gopay', name: 'GoPay', type: 'ewallet', short: 'gopay', brandColor: '#00AA13', accountNumber: '', accountName: '' },
{ id: 'shopeepay', name: 'ShopeePay', type: 'ewallet', short: 'ShopeePay', brandColor: '#EE4D2D', accountNumber: '', accountName: '' }];