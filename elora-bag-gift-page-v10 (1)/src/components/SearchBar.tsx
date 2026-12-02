import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SearchIcon, XIcon } from 'lucide-react';
import { products } from '../data/products';
import { matchesQuery } from '../utils/catalog';
import { effectivePrice, formatRupiah } from '../utils/format';
import { getCategoryName } from '../utils/products';

interface SearchBarProps {
  open: boolean;
  onClose: () => void;
}

const suggestions = ['Tote', 'Mini', 'Clutch', 'Terracotta', 'Kerja', 'Sling'];

export function SearchBar({ open, onClose }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => query.trim() ? products.filter((p) => matchesQuery(p, query)).slice(0, 6) : [], [query]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/katalog?q=${encodeURIComponent(query.trim())}`);
    onClose();
  };

  return (
    <AnimatePresence>
      {open &&
      <motion.div
        className="fixed inset-0 z-50 bg-cocoa/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}>
        
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Cari produk"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto mt-4 w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-3xl bg-cream shadow-2xl sm:mt-20"
          onClick={(e) => e.stopPropagation()}>
          
            <form onSubmit={submit} className="flex items-center gap-3 border-b border-cocoa/10 px-5 py-4">
              <SearchIcon className="h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
              <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari tas, warna, atau kebutuhan…"
              className="w-full bg-transparent text-base text-cocoa outline-none placeholder:text-muted"
              aria-label="Kata kunci pencarian" />
            
              <button type="button" onClick={onClose} className="rounded-full p-1.5 text-muted hover:bg-coral-soft hover:text-terracotta" aria-label="Tutup pencarian">
                <XIcon className="h-5 w-5" />
              </button>
            </form>
            <div className="max-h-[60vh] overflow-y-auto p-3">
              {!query.trim() &&
            <div className="p-2">
                  <p className="text-xs font-medium text-muted">Pencarian populer</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {suggestions.map((s) =>
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="rounded-full border border-cocoa/15 bg-white px-3 py-1.5 text-sm text-cocoa hover:border-terracotta hover:text-terracotta">
                  
                        {s}
                      </button>
                )}
                  </div>
                </div>
            }
              {query.trim() && results.length === 0 &&
            <p className="p-4 text-sm text-muted">Tidak ada produk untuk “{query}”. Coba kata kunci lain.</p>
            }
              <ul>
                {results.map((p) =>
              <li key={p.id}>
                    <Link
                  to={`/produk/${p.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-3 rounded-2xl p-2 hover:bg-white">
                  
                      <img src={p.colors[0].image} alt="" className="h-14 w-14 rounded-xl bg-white object-contain" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-cocoa">{p.name}</span>
                        <span className="text-xs text-muted">{getCategoryName(p.category)}</span>
                      </span>
                      <span className="text-sm font-bold text-terracotta">{formatRupiah(effectivePrice(p))}</span>
                    </Link>
                  </li>
              )}
              </ul>
              {results.length > 0 &&
            <button type="submit" onClick={submit} className="mt-2 w-full rounded-2xl py-3 text-sm font-semibold text-terracotta hover:bg-white">
                  Lihat semua hasil di katalog
                </button>
            }
            </div>
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}