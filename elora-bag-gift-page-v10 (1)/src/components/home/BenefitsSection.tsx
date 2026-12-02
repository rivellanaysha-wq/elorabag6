import React from 'react';
import { LayersIcon, PaletteIcon, ShoppingCartIcon, TagIcon } from 'lucide-react';

const benefits = [
{ icon: LayersIcon, title: 'Model Beragam', text: '11 jenis tas, dari mini bag hingga tote.' },
{ icon: TagIcon, title: 'Harga Bersahabat', text: 'Rp50.000 – Rp300.000 untuk setiap gaya.' },
{ icon: PaletteIcon, title: 'Pilihan Warna Menarik', text: 'Palet hangat hingga netral klasik.' },
{ icon: ShoppingCartIcon, title: 'Belanja Praktis', text: 'Checkout cepat, konfirmasi via WhatsApp.' }];


export function BenefitsSection() {
  return (
    <section aria-label="Keunggulan Elora Bag" className="border-y border-cocoa/10 bg-white/60">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {benefits.map(({ icon: Icon, title, text }, i) =>
        <li
          key={title}
          className={`flex flex-col gap-3 py-7 sm:flex-row sm:items-start sm:gap-4 ${i % 2 === 1 ? 'pl-4 sm:pl-6' : 'pr-4 sm:pr-6'} lg:px-6 ${
          i > 0 ? 'lg:border-l lg:border-cocoa/10' : 'lg:pl-0'} ${
          i < 2 ? 'border-b border-cocoa/10 lg:border-b-0' : ''}`}>
          
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coral-soft text-terracotta">
              <Icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-cocoa sm:text-base">{title}</span>
              <span className="mt-1 block text-xs text-muted sm:text-sm">{text}</span>
            </span>
          </li>
        )}
      </ul>
    </section>);

}