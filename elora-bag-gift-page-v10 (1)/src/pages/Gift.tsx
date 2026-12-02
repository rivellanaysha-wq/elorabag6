import React, { useRef, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { GiftBuilder, GiftPreset } from '../components/gift/GiftBuilder';
import { GiftCollection } from '../components/gift/GiftCollection';
import { IMG } from '../data/images';

export function Gift() {
  const [preset, setPreset] = useState<GiftPreset | null>(null);
  const builderRef = useRef<HTMLDivElement>(null);

  const choose = (p: Omit<GiftPreset, 'nonce'>) => {
    setPreset({ ...p, nonce: Date.now() });
    builderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-14">
        <div>
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Gift' }]} />
          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] text-terracotta sm:text-6xl">Elora Gift Collection.</h1>
          <p className="mt-4 max-w-lg text-base text-cocoa/80">
            Tas pilihan, gift box cantik, kartu ucapan, dan catatan personal — semua dalam satu paket yang siap membuatnya tersenyum.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => builderRef.current?.scrollIntoView({ behavior: 'smooth' })} className="btn-primary">
              Buat Paket Hadiah
            </button>
          </div>
        </div>
        <div className="grid grid-cols-[1.4fr_1fr] gap-3">
          <img src={IMG.giftHeroSet} alt="Gift set Elora: mini bag blush pink dalam gift box dengan pita terracotta" className="row-span-2 h-full w-full rounded-3xl object-cover" />
          <img src={IMG.giftHeroWrap} alt="Contoh gift wrapping Elora dengan pita terracotta" className="aspect-square w-full rounded-3xl object-cover" />
          <img src={IMG.giftHeroCards} alt="Pilihan kartu ucapan Elora" className="aspect-square w-full rounded-3xl object-cover" />
        </div>
      </section>

      <GiftCollection onChooseSet={choose} />

      <section ref={builderRef} aria-labelledby="builder-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
        <h2 id="builder-title" className="font-display text-4xl font-bold text-terracotta sm:text-5xl">Rancang Hadiahmu</h2>
        <p className="mt-2 mb-8 text-base text-cocoa/75">Pilih tas, kemasan, dan desain kartu. Harga dan isi paket langsung terlihat.</p>
        <GiftBuilder preset={preset} />
      </section>
    </div>);

}