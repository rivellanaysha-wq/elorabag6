import type { ColorName } from './product';

export type GiftWrap = 'none' | 'wrap' | 'box';

export interface GiftOptions {
  packageName: string;
  recipient: string;
  sender: string;
  message: string;
  cardDesign: string;
  wrap: GiftWrap;
  extraPrice: number;
}

export interface CartItem {
  key: string;
  productId: string;
  color: ColorName;
  qty: number;
  selected: boolean;
  gift?: GiftOptions;
}

export interface Voucher {
  code: string;
  label: string;
  type: 'percent' | 'fixed';
  value: number;
  minPurchase: number;
  maxDiscount?: number;
  validFrom: string;
  validUntil: string;
  requiresGift?: boolean;
}

export interface CartSummary {
  itemCount: number;
  subtotalNormal: number;
  promoDiscount: number;
  giftExtras: number;
  subtotal: number;
  voucherDiscount: number;
  voucherMessage: string | null;
  voucherValid: boolean;
  total: number;
}

export interface CheckoutData {
  fullName: string;
  whatsapp: string;
  email: string;
  address: string;
  province: string;
  city: string;
  district: string;
  village: string;
  postalCode: string;
  notes: string;
}

export type PaymentMethodId =
'bca' |
'bri' |
'bni' |
'mandiri' |
'dana' |
'ovo' |
'gopay' |
'shopeepay';

export type OrderStatus =
'Menunggu Pembayaran' |
'Menunggu Verifikasi' |
'Diproses' |
'Dikirim' |
'Selesai';

export interface OrderItem {
  productId: string;
  name: string;
  color: ColorName;
  qty: number;
  unitPrice: number;
  image: string;
  gift?: GiftOptions;
}

export interface Order {
  id: string;
  createdAt: string;
  customer: CheckoutData;
  items: OrderItem[];
  summary: CartSummary;
  voucherCode: string | null;
  paymentMethod: PaymentMethodId;
  status: OrderStatus;
  userEmail: string | null;
}