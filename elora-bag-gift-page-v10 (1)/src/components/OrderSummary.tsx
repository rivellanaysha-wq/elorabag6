import React from 'react';
import type { CartItem, CartSummary } from '../types/shop';
import { itemUnitPrice } from '../utils/cart';
import { formatRupiah } from '../utils/format';
import { getProductById, getVariant } from '../utils/products';

interface OrderSummaryProps {
  summary: CartSummary;
  items?: CartItem[];
  children?: React.ReactNode;
}

export function OrderSummary({ summary, items, children }: OrderSummaryProps) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-soft sm:p-6">
      <h2 className="font-display text-2xl font-bold text-cocoa">Ringkasan Pesanan</h2>
      {items && items.length > 0 &&
      <ul className="mt-4 max-h-72 space-y-3 overflow-y-auto border-b border-cocoa/10 pb-4">
          {items.map((i) => {
          const p = getProductById(i.productId);
          if (!p) return null;
          return (
            <li key={i.key} className="flex gap-3">
                <img src={getVariant(p, i.color).image} alt="" className="h-14 w-14 shrink-0 rounded-xl bg-cream object-contain" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-cocoa">{p.name}</p>
                  <p className="text-xs text-muted">
                    {i.color} · {i.qty} × {formatRupiah(itemUnitPrice(i))}
                  </p>
                  {i.gift && <p className="text-xs text-terracotta">{i.gift.packageName}</p>}
                </div>
                <p className="text-sm font-semibold">{formatRupiah(itemUnitPrice(i) * i.qty)}</p>
              </li>);

        })}
        </ul>
      }
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal ({summary.itemCount} item)</dt>
          <dd>{formatRupiah(summary.subtotalNormal)}</dd>
        </div>
        {summary.giftExtras > 0 &&
        <div className="flex justify-between">
            <dt className="text-muted">Kemasan hadiah</dt>
            <dd>{formatRupiah(summary.giftExtras)}</dd>
          </div>
        }
        <div className="flex justify-between text-terracotta">
          <dt>Diskon promo</dt>
          <dd>-{formatRupiah(summary.promoDiscount)}</dd>
        </div>
        <div className="flex justify-between text-terracotta">
          <dt>Diskon voucher</dt>
          <dd>-{formatRupiah(summary.voucherDiscount)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Ongkir</dt>
          <dd className="text-right text-xs text-muted">Dikonfirmasi admin</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-cocoa/10 pt-3">
          <dt className="font-semibold">Total</dt>
          <dd className="text-xl font-bold text-terracotta">{formatRupiah(summary.total)}</dd>
        </div>
      </dl>
      <p className="mt-1 text-xs text-muted">Total belum termasuk ongkir. Admin akan menginfokan ongkir sesuai alamat & kurir.</p>
      {children && <div className="mt-5 space-y-3">{children}</div>}
    </div>);

}