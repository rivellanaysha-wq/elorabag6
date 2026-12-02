import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarIcon } from 'lucide-react';
import { products } from '../../data/products';
import { discountPercent, formatRupiah } from '../../utils/format';

export const PROMO_PERIOD = '1 – 30 November 2026';

export function PromoSection() {
  const promoProducts = products.filter((p) => p.promoPrice);
  return (
    <section className="bg-terracotta">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.6fr] lg:items-center lg:px-8 lg:py-20">
        <div className="text-cream">
          <h2 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl">Little Treats, Better Prices!</h2>
          <p className="mt-4 text-base text-cream/85">
            Temukan tas favoritmu dengan harga spesial dan lengkapi gayamu dengan koleksi pilihan Elora Bag.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-sm">
            <CalendarIcon className="h-4 w-4 text-coral" /> Periode promo: {PROMO_PERIOD}
          </p>
          <p className="mt-2 text-xs text-cream/60">Data promo demo — hanya berlaku untuk {promoProducts.length} produk pilihan.</p>
          <Link to="/promo" className="mt-8 inline-flex items-center justify-center rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-terracotta hover:bg-white">
            Belanja Sekarang
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4">
          {promoProducts.map((p) =>
          <li key={p.id}>
              <Link
              to={`/produk/${p.slug}`}
              className="group flex h-full items-center gap-3 rounded-3xl bg-white p-3 sm:gap-4 sm:p-4">
              
                <div className="relative shrink-0">
                  <img
                  src={p.colors[0].image}
                  alt={p.name}
                  className="h-20 w-20 rounded-2xl bg-cream object-contain sm:h-28 sm:w-28" />
                
                  <span className="absolute -left-1 -top-1 rounded-full bg-coral px-2 py-0.5 text-[11px] font-bold text-cocoa">
                    -{discountPercent(p)}%
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="line-clamp-2 text-sm font-semibold text-cocoa group-hover:text-terracotta">{p.name}</p>
                  <p className="mt-1 text-xs text-muted line-through">{formatRupiah(p.price)}</p>
                  <p className="text-base font-bold text-terracotta sm:text-lg">{formatRupiah(p.promoPrice!)}</p>
                </div>
              </Link>
            </li>
          )}
        </ul>
      </div>
    </section>);

}