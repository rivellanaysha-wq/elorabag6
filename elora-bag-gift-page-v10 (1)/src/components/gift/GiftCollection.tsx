import React, { useState } from 'react';
import { CheckIcon } from 'lucide-react';
import { giftSets, occasions, OccasionId, wrapOptions } from '../../data/gifts';
import { effectivePrice, formatRupiah } from '../../utils/format';
import { getProductById } from '../../utils/products';
import { ProductCard } from '../ProductCard';
import type { GiftPreset } from './GiftBuilder';

interface GiftCollectionProps {
  onChooseSet: (preset: Omit<GiftPreset, 'nonce'>) => void;
}

export function GiftCollection({ onChooseSet }: GiftCollectionProps) {
  const [occasion, setOccasion] = useState<OccasionId>('birthday');
  const active = occasions.find((o) => o.id === occasion)!;

  return (
    <>
      <section aria-labelledby="sets-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 id="sets-title" className="font-display text-4xl font-bold text-terracotta sm:text-5xl">Gift Set Pilihan</h2>
        <p className="mt-2 text-base text-cocoa/75">Paket siap kirim — tinggal pilih warna dan tulis pesanmu.</p>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {giftSets.map((s) => {
            const p = getProductById(s.productId)!;
            const wrap = wrapOptions.find((w) => w.id === s.wrap)!;
            return (
              <li key={s.id} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft">
                <img src={s.image} alt={`${s.name}: ${p.name} dalam kemasan hadiah`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-coral">{occasions.find((o) => o.id === s.occasion)?.name}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-cocoa">{s.name}</h3>
                  <p className="mt-3 text-xs font-semibold text-cocoa">Isi paket:</p>
                  <ul className="mt-2 space-y-1.5">
                    {s.includes.map((i) =>
                    <li key={i} className="flex gap-2 text-sm text-cocoa/85">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" /> {i}
                      </li>
                    )}
                  </ul>
                  <div className="mt-auto pt-5">
                    <p className="text-xs text-muted">
                      {formatRupiah(effectivePrice(p))} + kemasan {formatRupiah(wrap.price)}
                    </p>
                    <p className="text-2xl font-bold text-terracotta">{formatRupiah(effectivePrice(p) + wrap.price)}</p>
                    <button
                      type="button"
                      onClick={() => onChooseSet({ productId: s.productId, wrap: s.wrap, packageName: s.name })}
                      className="btn-primary mt-4 w-full">
                      
                      Pilih Paket Ini
                    </button>
                  </div>
                </div>
              </li>);

          })}
        </ul>
      </section>

      <section aria-labelledby="occasion-title" className="bg-white/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 id="occasion-title" className="font-display text-4xl font-bold text-terracotta sm:text-5xl">Hadiah untuk Setiap Momen</h2>
          <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Pilih momen">
            {occasions.map((o) =>
            <button
              key={o.id}
              type="button"
              role="tab"
              aria-selected={occasion === o.id}
              onClick={() => setOccasion(o.id)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium ${
              occasion === o.id ? 'border-terracotta bg-terracotta text-white' : 'border-cocoa/15 bg-white text-cocoa hover:border-terracotta'}`
              }>
              
                {o.name}
              </button>
            )}
          </div>
          <p className="mt-4 text-sm text-muted">{active.description}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4" role="tabpanel">
            {active.productIds.map((id) => {
              const p = getProductById(id);
              return p ? <ProductCard key={id} product={p} /> : null;
            })}
          </div>
        </div>
      </section>
    </>);

}