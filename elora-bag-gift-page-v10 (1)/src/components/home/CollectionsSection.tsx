import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { collections } from '../../data/categories';
import { SectionHeading } from '../SectionHeading';

export function collectionHref(id: string) {
  return id === 'gift' ? '/gift' : `/katalog?koleksi=${id}`;
}

export function CollectionsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        title="Koleksi Berdasarkan Aktivitas"
        description="Mulai dari kegiatanmu hari ini — kami kurasi tas yang paling pas untuk setiap momen."
        linkTo="/koleksi" />
      
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {collections.map((c) =>
        <li key={c.id}>
            <Link to={collectionHref(c.id)} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white">
                <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                className="h-full w-full object-contain p-4 group-hover:scale-[1.04]"
                style={{ transition: 'transform 300ms cubic-bezier(0.23, 1, 0.32, 1)' }} />
              
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream text-terracotta group-hover:bg-terracotta group-hover:text-white" style={{ transition: 'background-color 150ms ease-out, color 150ms ease-out' }}>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-cocoa group-hover:text-terracotta">{c.name}</h3>
              <p className="mt-1 hidden text-sm text-muted sm:block">{c.description}</p>
            </Link>
          </li>
        )}
      </ul>
    </section>);

}