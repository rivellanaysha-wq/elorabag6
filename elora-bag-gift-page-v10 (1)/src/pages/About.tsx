import React from 'react';
import { Link } from 'react-router-dom';
import { IMG } from '../data/images';
import { store } from '../data/store';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { InstagramButton } from '../components/InstagramButton';

const values = [
{ title: 'Desain untuk keseharian', text: 'Setiap model kami pilih karena nyaman dipakai, mudah dipadukan, dan tahan dibawa ke mana saja.' },
{ title: 'Warna yang bercerita', text: 'Dari terracotta yang hangat hingga sage yang kalem — pilihan warna untuk setiap suasana hati.' },
{ title: 'Harga yang bersahabat', text: 'Rp50.000 hingga Rp300.000, agar setiap wanita bisa menemukan tas favoritnya.' }];


export function About() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Tentang Kami' }]} />
        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-end">
          <h1 className="font-display text-5xl font-bold leading-[1.05] text-terracotta sm:text-6xl">One Bag, Endless Stories.</h1>
          <p className="text-base leading-relaxed text-cocoa/80">
            Elora Bag merupakan toko tas wanita yang menyediakan berbagai pilihan model tas untuk melengkapi aktivitas sehari-hari. Dengan desain menarik, pilihan warna beragam, dan harga terjangkau, Elora Bag membantu setiap wanita menemukan tas yang sesuai dengan gaya dan kebutuhannya.
          </p>
        </div>
        <img src={IMG.boutique} alt="Interior butik Elora Bag dengan rak berisi koleksi tas" className="mt-10 aspect-[16/9] w-full rounded-[2rem] object-cover sm:aspect-[21/9]" />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {values.map((v) =>
          <div key={v.title} className="border-t-2 border-terracotta pt-5">
              <h2 className="font-display text-2xl font-bold text-cocoa">{v.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/75">{v.text}</p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-cocoa text-cream">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="font-display text-3xl font-semibold sm:text-4xl">{store.returnTagline}</p>
            <p className="mt-2 text-sm text-cream/70">Kunjungi kami di {store.address}.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/katalog" className="inline-flex items-center justify-center rounded-full bg-coral px-6 py-3 text-sm font-semibold text-cocoa hover:bg-coral/90">
              Lihat Katalog
            </Link>
            <InstagramButton variant="light" />
          </div>
        </div>
      </section>
    </div>);

}