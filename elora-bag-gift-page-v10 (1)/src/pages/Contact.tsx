import React, { useState } from 'react';
import { ClockIcon, MapPinIcon } from 'lucide-react';
import { store } from '../data/store';
import { InstagramButton } from '../components/InstagramButton';
import { InstagramIcon } from '../components/InstagramIcon';
import { PageHeader } from '../components/PageHeader';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { waLink } from '../utils/whatsapp';

export function Contact() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Pertanyaan produk');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Nama wajib diisi.';
    if (message.trim().length < 5) errs.message = 'Tulis pesanmu (minimal 5 karakter).';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    window.open(waLink(`Halo Elora Bag, saya ${name.trim()}.\nTopik: ${topic}\n\n${message.trim()}`), '_blank', 'noopener');
  };

  return (
    <div data-no-reveal>
      <PageHeader
        title="Kontak"
        description="Ada pertanyaan tentang produk, pesanan, atau hadiah? Tim Elora siap membantu."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Kontak' }]} />
      
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
        <div className="space-y-6">
          <a
            href={store.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-3xl bg-[#1F8A4C] p-6 text-white hover:bg-[#18713D]">
            
            <WhatsAppIcon className="h-10 w-10" />
            <span>
              <span className="block text-sm opacity-85">Chat langsung (respon tercepat)</span>
              <span className="block text-2xl font-bold">{store.whatsappDisplay}</span>
            </span>
          </a>
          <ul className="space-y-5 rounded-3xl bg-white p-6 text-sm">
            <li className="flex gap-3">
              <MapPinIcon className="h-5 w-5 shrink-0 text-terracotta" />
              <span><span className="block font-semibold">Alamat toko</span>{store.address}</span>
            </li>
            <li className="flex gap-3">
              <ClockIcon className="h-5 w-5 shrink-0 text-terracotta" />
              <span><span className="block font-semibold">Jam operasional</span>{store.hours}</span>
            </li>
            <li className="flex gap-3">
              <InstagramIcon className="h-5 w-5 shrink-0 text-terracotta" />
              <span className="flex-1">
                <span className="block font-semibold">Instagram</span>
                {store.instagramName} · {store.instagramUsername}
                <span className="mt-3 block"><InstagramButton /></span>
              </span>
            </li>
          </ul>
        </div>

        <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-6 sm:p-8">
          <h2 className="font-display text-3xl font-bold text-cocoa">Kirim pesan</h2>
          <p className="mt-1 text-sm text-muted">Pesanmu akan dibuka di WhatsApp, siap dikirim ke admin.</p>
          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="ct-name" className="text-sm font-medium">Nama</label>
              <input id="ct-name" value={name} onChange={(e) => setName(e.target.value)} className="input-field mt-1" />
              {errors.name && <p className="mt-1 text-xs text-terracotta">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="ct-topic" className="text-sm font-medium">Topik</label>
              <select id="ct-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="input-field mt-1">
                <option>Pertanyaan produk</option>
                <option>Status pesanan</option>
                <option>Gift & kemasan hadiah</option>
                <option>Pengembalian / penukaran</option>
                <option>Lainnya</option>
              </select>
            </div>
            <div>
              <label htmlFor="ct-message" className="text-sm font-medium">Pesan</label>
              <textarea id="ct-message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="input-field mt-1 resize-none" />
              {errors.message && <p className="mt-1 text-xs text-terracotta">{errors.message}</p>}
            </div>
            <button type="submit" className="btn-primary w-full">
              <WhatsAppIcon className="h-4 w-4" /> Kirim via WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>);

}