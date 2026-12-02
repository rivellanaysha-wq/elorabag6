import React from 'react';
import { Link } from 'react-router-dom';
import { sampleReviews } from '../../data/reviews';
import { formatDate } from '../../utils/format';
import { getProductById } from '../../utils/products';
import { SectionHeading } from '../SectionHeading';
import { StarRating } from '../StarRating';

export function ReviewsHighlight() {
  const featured = sampleReviews.filter((r) => r.photo).slice(0, 4);
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading title="Customer Reviews" description="Cerita dari mereka yang sudah membawa Elora setiap hari." />
      <p className="mt-3 inline-block rounded-full bg-coral-soft px-3 py-1 text-xs font-medium text-terracotta">
        Contoh ulasan — ulasan asli pelanggan akan tampil di sini
      </p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((r) => {
          const p = getProductById(r.productId);
          return (
            <li key={r.id} className="flex flex-col rounded-3xl bg-white p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <StarRating rating={r.rating} />
                <span className="text-xs text-muted">{formatDate(r.date)}</span>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-cocoa">“{r.comment}”</p>
              <div className="mt-5 flex items-center gap-3 border-t border-cocoa/10 pt-4">
                <img src={r.photo} alt={p?.name ?? ''} className="h-12 w-12 rounded-xl bg-cream object-contain" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-cocoa">{r.name}</p>
                  {p &&
                  <Link to={`/produk/${p.slug}`} className="block truncate text-xs text-muted hover:text-terracotta">
                      {p.name} · {r.color}
                    </Link>
                  }
                </div>
              </div>
            </li>);

        })}
      </ul>
    </section>);

}