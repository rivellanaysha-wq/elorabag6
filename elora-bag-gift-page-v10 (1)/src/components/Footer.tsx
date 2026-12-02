import React from 'react';
import { Link } from 'react-router-dom';
import { MapPinIcon, ClockIcon } from 'lucide-react';
import { bagCategories } from '../data/categories';
import { navItems, policyLinks } from '../data/navigation';
import { paymentMethods, store } from '../data/store';
import { InstagramButton } from './InstagramButton';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { InstagramIcon } from './InstagramIcon';

export function Footer() {
  return (
    <footer className="bg-cocoa text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:px-8">
        <div>
          <Logo variant="light" />
          <p className="mt-5 font-display text-2xl font-semibold leading-snug">{store.tagline}</p>
          <p className="mt-2 text-sm text-cream/70">{store.returnTagline}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={store.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#1F8A4C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#18713D]">
              
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
            <InstagramButton variant="light" label="Instagram" />
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-coral">Navigasi</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navItems.map((n) =>
            <li key={n.to}>
                <Link to={n.to} className="text-cream/80 hover:text-white">
                  {n.label}
                </Link>
              </li>
            )}
            <li>
              <Link to="/rekomendasi" className="text-cream/80 hover:text-white">
                Find Your Perfect Match
              </Link>
            </li>
            <li>
              <a href="/#faq" className="text-cream/80 hover:text-white">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-coral">Kategori</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {bagCategories.slice(0, 8).map((c) =>
            <li key={c.id}>
                <Link to={`/katalog/${c.id}`} className="text-cream/80 hover:text-white">
                  {c.name}
                </Link>
              </li>
            )}
            <li>
              <Link to="/katalog" className="font-semibold text-white hover:underline">
                Semua kategori
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-coral">Kunjungi & Hubungi</h2>
          <ul className="mt-4 space-y-3 text-sm text-cream/80">
            <li className="flex gap-2.5">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
              <a
                href={store.addressMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Buka alamat ${store.address} di Google Maps`}
                className="hover:text-white hover:underline">
                {store.address}
              </a>
            </li>
            <li className="flex gap-2.5">
              <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
              <a href={store.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {store.whatsappDisplay}
              </a>
            </li>
            <li className="flex gap-2.5">
              <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
              <a
                href={store.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Buka Instagram ${store.instagramName} ${store.instagramUsername}`}
                className="hover:text-white hover:underline">
                {store.instagramName} ({store.instagramUsername})
              </a>
            </li>
            <li className="flex gap-2.5">
              <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-coral" /> {store.hours}
            </li>
          </ul>
          <h2 className="mt-6 text-sm font-semibold text-coral">Metode Pembayaran</h2>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {paymentMethods.map((m) =>
            <li key={m.id} className="rounded-md bg-white px-2 py-1 text-[11px] font-bold" style={{ color: m.brandColor }}>
                {m.short}
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-cream/60 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 Elora Bag · Kota Madiun. Website demo — harga & stok dapat berubah.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {policyLinks.map((l) =>
            <li key={l.to}>
                <Link to={l.to} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </footer>);

}