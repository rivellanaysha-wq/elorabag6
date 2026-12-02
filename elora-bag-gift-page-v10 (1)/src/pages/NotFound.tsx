import React from 'react';
import { Link } from 'react-router-dom';
import { IMG } from '../data/images';

export function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <img src={IMG.p12Blush} alt="" className="h-40 w-40 rounded-3xl bg-white object-contain p-2" />
      <h1 className="mt-6 font-display text-5xl font-bold text-terracotta">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-sm text-muted">Sepertinya tas yang kamu cari sudah pindah rak. Yuk kembali ke katalog.</p>
      <div className="mt-6 flex gap-3">
        <Link to="/" className="btn-outline">Ke Beranda</Link>
        <Link to="/katalog" className="btn-primary">Lihat Katalog</Link>
      </div>
    </div>);

}