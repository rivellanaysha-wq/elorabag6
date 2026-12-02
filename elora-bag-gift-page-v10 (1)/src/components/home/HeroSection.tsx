import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { IMG } from '../../data/images';
import { products } from '../../data/products';
import { formatRupiah } from '../../utils/format';

export function HeroSection() {
  const featured = products.find((p) => p.id === 'p15')!;
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:px-8 lg:pb-20 lg:pt-14">
        <div>
          <p className="font-display text-xl italic text-coral">Carry Your Style, Keep Your Story.</p>
          <h1 className="mt-3 font-display text-[44px] font-bold leading-[1.02] text-terracotta sm:text-6xl lg:text-[68px]">
            Temukan Tas yang Cocok untuk Setiap Ceritamu.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-cocoa/80 sm:text-lg">
            Dari aktivitas harian hingga momen spesial, temukan tas wanita dengan desain menarik, pilihan warna beragam, dan harga yang bersahabat.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/katalog" className="btn-primary px-7 py-3.5">
              Belanja Sekarang <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link to="/koleksi" className="btn-outline px-7 py-3.5">
              Jelajahi Koleksi
            </Link>
          </div>
          <p className="mt-8 text-sm text-muted">
            15 model · 11 jenis tas · harga mulai <span className="font-semibold text-cocoa">Rp59.000</span>
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] bg-white">
            <img
              src={IMG.hero}
              alt="Koleksi tas Elora Bag: handbag cream, top handle bag taupe, shoulder bag pink, crossbody navy, dan crossbody sage"
              className="aspect-[4/3] w-full object-cover" />
            
          </div>
          <Link
            to={`/produk/${featured.slug}`}
            className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white p-2.5 pr-5 shadow-soft hover:-translate-y-0.5 sm:left-8"
            style={{ transition: 'transform 200ms cubic-bezier(0.23, 1, 0.32, 1)' }}>
            
            <img src={featured.colors[0].image} alt="" className="h-16 w-16 rounded-xl bg-cream object-contain" />
            <span>
              <span className="block text-xs text-muted">Signature pick</span>
              <span className="block text-sm font-semibold text-cocoa">{featured.name}</span>
              <span className="text-sm font-bold text-terracotta">{formatRupiah(featured.price)}</span>
            </span>
          </Link>
        </div>
      </div>
    </section>);

}