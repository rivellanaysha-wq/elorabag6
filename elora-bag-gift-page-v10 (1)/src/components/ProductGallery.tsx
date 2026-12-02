import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, XIcon, ZoomInIcon } from 'lucide-react';

export interface GalleryItem {
  src: string;
  label: string;
  fit?: 'contain' | 'cover';
}

interface ProductGalleryProps {
  items: GalleryItem[];
  index: number;
  onIndexChange: (i: number) => void;
  alt: string;
}

export function ProductGallery({ items, index, onIndexChange, alt }: ProductGalleryProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const current = items[index];

  const go = (dir: number) => onIndexChange((index + dir + items.length) % items.length);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);else
    if (info.offset.x > 60) go(-1);
  };

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row">
      <ul className="no-scrollbar flex gap-2 overflow-x-auto md:max-h-[560px] md:w-20 md:flex-col md:overflow-y-auto" aria-label="Thumbnail galeri">
        {items.map((it, i) =>
        <li key={it.src + i} className="shrink-0">
            <button
            type="button"
            onClick={() => onIndexChange(i)}
            aria-label={`Lihat foto: ${it.label}`}
            aria-current={i === index}
            className={`block h-16 w-16 overflow-hidden rounded-xl border-2 bg-white md:h-20 md:w-20 ${i === index ? 'border-terracotta' : 'border-transparent opacity-70 hover:opacity-100'}`}
            style={{ transition: 'opacity 150ms ease-out, border-color 150ms ease-out' }}>
            
              <img src={it.src} alt="" className={`h-full w-full ${it.fit === 'cover' ? 'object-cover' : 'object-contain'}`} />
            </button>
          </li>
        )}
      </ul>

      <div className="relative flex-1">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-white">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={current.src + index}
              src={current.src}
              alt={`${alt} — ${current.label}`}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={onDragEnd}
              onClick={() => setZoomOpen(true)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={`absolute inset-0 h-full w-full cursor-zoom-in select-none ${current.fit === 'cover' ? 'object-cover' : 'object-contain p-4'}`}
              draggable={false} />
            
          </AnimatePresence>
          <button type="button" onClick={() => go(-1)} className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-cocoa shadow-sm hover:text-terracotta" aria-label="Foto sebelumnya">
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(1)} className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-cocoa shadow-sm hover:text-terracotta" aria-label="Foto berikutnya">
            <ChevronRightIcon className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => setZoomOpen(true)} className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-cocoa shadow-sm hover:text-terracotta">
            <ZoomInIcon className="h-3.5 w-3.5" /> Perbesar
          </button>
          <span className="absolute bottom-3 left-3 rounded-full bg-cocoa/80 px-3 py-1.5 text-xs text-white">
            {current.label} · {index + 1}/{items.length}
          </span>
        </div>
      </div>

      <AnimatePresence>
        {zoomOpen &&
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Foto diperbesar"
          className="fixed inset-0 z-[60] flex flex-col bg-cocoa/95"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}>
          
            <div className="flex items-center justify-between p-4 text-cream">
              <p className="text-sm">
                {current.label} · {index + 1}/{items.length}
              </p>
              <button type="button" onClick={() => {setZoomOpen(false);setZoomed(false);}} className="rounded-full p-2 hover:bg-white/10" aria-label="Tutup">
                <XIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-6">
              <img
              src={current.src}
              alt={`${alt} — ${current.label}`}
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setOrigin(`${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`);
                setZoomed((z) => !z);
              }}
              className={`max-h-full max-w-full rounded-2xl bg-white object-contain ${zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
              style={{ transform: zoomed ? 'scale(2)' : 'scale(1)', transformOrigin: origin, transition: 'transform 250ms cubic-bezier(0.23, 1, 0.32, 1)' }} />
            
              <button type="button" onClick={() => {setZoomed(false);go(-1);}} className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25" aria-label="Foto sebelumnya">
                <ChevronLeftIcon className="h-6 w-6" />
              </button>
              <button type="button" onClick={() => {setZoomed(false);go(1);}} className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25" aria-label="Foto berikutnya">
                <ChevronRightIcon className="h-6 w-6" />
              </button>
            </div>
            <p className="pb-4 text-center text-xs text-cream/60">Klik foto untuk zoom 2×</p>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}