import type { Voucher } from '../types/shop';

/** Voucher DEMO — untuk simulasi perhitungan, bukan penawaran resmi. */
export const vouchers: Voucher[] = [
{
  code: 'ELORA10',
  label: 'Diskon 10% (maks. Rp30.000)',
  type: 'percent',
  value: 10,
  minPurchase: 0,
  maxDiscount: 30000,
  validFrom: '2026-11-01',
  validUntil: '2026-12-31'
},
{
  code: 'ELORA15',
  label: 'Diskon 15% min. belanja Rp200.000 (maks. Rp60.000)',
  type: 'percent',
  value: 15,
  minPurchase: 200000,
  maxDiscount: 60000,
  validFrom: '2026-11-01',
  validUntil: '2026-12-31'
},
{
  code: 'GIFTSET',
  label: 'Potongan Rp25.000 untuk pesanan gift set, min. Rp150.000',
  type: 'fixed',
  value: 25000,
  minPurchase: 150000,
  validFrom: '2026-11-01',
  validUntil: '2026-12-31',
  requiresGift: true
},
{
  code: 'HEMAT25',
  label: 'Potongan Rp25.000 min. belanja Rp250.000',
  type: 'fixed',
  value: 25000,
  minPurchase: 250000,
  validFrom: '2026-11-01',
  validUntil: '2026-11-30'
},
{
  code: 'OKTOBER20',
  label: 'Diskon 20% (sudah berakhir)',
  type: 'percent',
  value: 20,
  minPurchase: 0,
  validFrom: '2026-10-01',
  validUntil: '2026-10-31'
}];