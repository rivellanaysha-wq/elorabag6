import React from 'react';
import { CalendarIcon, CopyIcon, TicketIcon } from 'lucide-react';
import { toast } from 'sonner';
import { products } from '../data/products';
import { vouchers } from '../data/vouchers';
import { PROMO_PERIOD } from '../components/home/PromoSection';
import { PageHeader } from '../components/PageHeader';
import { ProductGrid } from '../components/ProductGrid';
import { TODAY } from '../utils/cart';
import { formatDate, formatRupiah } from '../utils/format';

export function Promo() {
  const promoProducts = products.filter((p) => p.promoPrice);

  const copy = (code: string) => {
    navigator.clipboard?.writeText(code);
    toast.success(`Kode ${code} disalin`);
  };

  return (
    <div>
      <PageHeader
        title="Little Treats, Better Prices!"
        description="Temukan tas favoritmu dengan harga spesial dan lengkapi gayamu dengan koleksi pilihan Elora Bag."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Promo' }]}>
        
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-cocoa">
          <CalendarIcon className="h-4 w-4 text-terracotta" /> Periode promo: {PROMO_PERIOD}
          <span className="rounded-full bg-cream-deep px-2 py-0.5 text-[11px] text-muted">Data demo</span>
        </p>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-4xl font-bold text-terracotta">Produk Promo</h2>
        <p className="mt-2 text-sm text-muted">Diskon hanya berlaku untuk {promoProducts.length} produk berikut, selama persediaan ada.</p>
        <div className="mt-8">
          <ProductGrid products={promoProducts} />
        </div>

        <section className="mt-20" aria-labelledby="voucher-title" data-no-reveal>
          <h2 id="voucher-title" className="font-display text-4xl font-bold text-terracotta">Voucher</h2>
          <p className="mt-2 text-sm text-muted">
            Voucher demo untuk simulasi — masukkan kodenya di keranjang atau checkout. Satu voucher per pesanan.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {vouchers.map((v) => {
              const expired = TODAY > v.validUntil;
              return (
                <li key={v.code} className={`flex overflow-hidden rounded-3xl bg-white ${expired ? 'opacity-60' : ''}`}>
                  <div className="flex w-24 shrink-0 flex-col items-center justify-center gap-1 bg-terracotta text-cream sm:w-28">
                    <TicketIcon className="h-6 w-6" />
                    <span className="text-lg font-bold">{v.type === 'percent' ? `${v.value}%` : `${v.value / 1000}rb`}</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-1 border-l-2 border-dashed border-cream p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-mono text-base font-bold tracking-wide text-cocoa">{v.code}</p>
                      {expired ?
                      <span className="rounded-full bg-cocoa/10 px-2 py-0.5 text-[11px] font-medium text-muted">Berakhir</span> :

                      <button type="button" onClick={() => copy(v.code)} className="inline-flex items-center gap-1 rounded-full bg-coral-soft px-3 py-1 text-xs font-semibold text-terracotta hover:bg-coral/40">
                          <CopyIcon className="h-3 w-3" /> Salin
                        </button>
                      }
                    </div>
                    <p className="text-sm text-cocoa/85">{v.label}</p>
                    <p className="text-xs text-muted">
                      Min. belanja {v.minPurchase ? formatRupiah(v.minPurchase) : 'tanpa minimum'} · Berlaku s.d. {formatDate(v.validUntil)}
                    </p>
                  </div>
                </li>);

            })}
          </ul>
        </section>
      </div>
    </div>);

}