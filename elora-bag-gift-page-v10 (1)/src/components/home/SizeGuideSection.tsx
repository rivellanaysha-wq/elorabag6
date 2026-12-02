import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, RulerIcon } from 'lucide-react';
import { sizeGuide } from '../../data/categories';

export function SizeGuideSection() {
  return (
    <section className="bg-white/70">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold text-terracotta sm:text-5xl">Your Perfect Fit.</h2>
          <p className="mt-3 text-base text-cocoa/75">Pilih ukuran berdasarkan barang yang biasa kamu bawa setiap hari.</p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-cocoa/10">
          {sizeGuide.map((s) =>
          <article key={s.id} className="flex flex-col md:px-8 md:first:pl-0 md:last:pr-0">
              <div className="flex aspect-[4/3] items-center justify-center rounded-3xl bg-cream">
                <img src={s.image} alt={`Contoh tas ${s.name}`} loading="lazy" className="h-full w-full object-contain p-6" />
              </div>
              <h3 className="mt-5 font-display text-3xl font-semibold text-cocoa">{s.name}</h3>
              <p className="mt-1 flex items-center gap-2 text-sm text-muted">
                <RulerIcon className="h-4 w-4 text-coral" /> {s.range} · {s.capacity}
              </p>
              <p className="mt-4 text-xs font-semibold text-cocoa">Muat untuk:</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {s.items.map((it) =>
              <li key={it} className="rounded-full bg-cream px-3 py-1 text-xs text-cocoa">
                    {it}
                  </li>
              )}
              </ul>
              <p className="mt-auto pt-4 text-sm text-muted">Contoh: {s.example}</p>
            </article>
          )}
        </div>
        <Link
          to="/rekomendasi"
          className="mt-12 flex flex-col gap-4 rounded-3xl bg-cocoa p-6 text-cream sm:flex-row sm:items-center sm:justify-between sm:p-8">
          
          <span>
            <span className="block font-display text-3xl font-semibold">Find Your Perfect Match.</span>
            <span className="mt-1 block text-sm text-cream/75">
              Dapatkan saran tas berdasarkan tinggi badan, ukuran, dan gaya favoritmu — opsional, tanpa penilaian.
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-coral px-6 py-3 text-sm font-semibold text-cocoa">
            Coba Sekarang <ArrowRightIcon className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </section>);

}