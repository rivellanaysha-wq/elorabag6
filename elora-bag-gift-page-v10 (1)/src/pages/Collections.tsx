import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { collections, needs } from '../data/categories';
import { products } from '../data/products';
import { collectionHref } from '../components/home/CollectionsSection';
import { PageHeader } from '../components/PageHeader';
import { ProductGrid } from '../components/ProductGrid';

export function Collections() {
  return (
    <div>
      <PageHeader
        title="Koleksi Elora"
        description="Tas yang dikurasi berdasarkan aktivitas. Satu tas bisa hadir di beberapa koleksi — karena satu tas memang bisa menemani banyak cerita."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Koleksi' }]}>
        
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="self-center text-sm text-muted">Belanja berdasarkan kebutuhan:</span>
          {needs.map((n) =>
          <Link
            key={n.id}
            to={`/katalog?kebutuhan=${n.id}`}
            className="rounded-full border border-cocoa/15 bg-white px-4 py-1.5 text-sm text-cocoa hover:border-terracotta hover:text-terracotta">
            
              {n.name}
            </Link>
          )}
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-14 sm:px-6 lg:px-8">
        {collections.map((c) => {
          const items = products.filter((p) => p.collections.includes(c.id));
          return (
            <section key={c.id} id={c.id} aria-labelledby={`col-${c.id}`} className="scroll-mt-24">
              <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:gap-10">
                <div className="flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-white">
                    <img src={c.image} alt="" className={`h-full w-full ${c.id === 'gift' ? 'object-cover' : 'object-contain p-4'}`} />
                  </div>
                  <h2 id={`col-${c.id}`} className="mt-5 font-display text-4xl font-bold text-terracotta">{c.name}</h2>
                  <p className="mt-2 text-sm text-cocoa/75">{c.description}</p>
                  <p className="mt-1 text-xs text-muted">{items.length} tas dalam koleksi ini</p>
                  <Link to={collectionHref(c.id)} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:underline">
                    {c.id === 'gift' ? 'Buka Gift Collection' : 'Lihat semua di katalog'} <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
                <ProductGrid products={items.slice(0, 3)} columns={3} />
              </div>
            </section>);

        })}
      </div>
    </div>);

}