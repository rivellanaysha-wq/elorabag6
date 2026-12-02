import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcwIcon, SparklesIcon } from 'lucide-react';
import { products } from '../data/products';
import type { BagSize } from '../types/product';
import { effectivePrice, formatRupiah } from '../utils/format';
import { BodyOption, HeightOption, ModelOption, recommend } from '../utils/recommend';

interface Option<T extends string> {
  id: T;
  label: string;
}

const heightOptions: Option<HeightOption>[] = [
{ id: 'u150', label: 'Di bawah 150 cm' },
{ id: '150-159', label: '150–159 cm' },
{ id: '160-169', label: '160–169 cm' },
{ id: '170+', label: '170 cm ke atas' }];

const bodyOptions: Option<BodyOption>[] = [
{ id: 'petite', label: 'Petite' },
{ id: 'medium', label: 'Medium' },
{ id: 'curvy', label: 'Curvy' },
{ id: 'lainnya', label: 'Preferensi lainnya' }];

const sizeOptions: Option<BagSize>[] = [
{ id: 'kecil', label: 'Kecil' },
{ id: 'sedang', label: 'Sedang' },
{ id: 'besar', label: 'Besar' }];

const modelOptions: Option<ModelOption>[] = [
{ id: 'tali-pendek', label: 'Tali pendek' },
{ id: 'tali-panjang', label: 'Tali panjang' },
{ id: 'minimalis', label: 'Minimalis' },
{ id: 'statement', label: 'Statement' }];


function OptionGroup<T extends string>({
  title,
  options,
  value,
  onChange





}: {title: string;options: Option<T>[];value: T | null;onChange: (v: T) => void;}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-cocoa">{title}</legend>
      <div className="mt-2 flex flex-wrap gap-2" role="radiogroup">
        {options.map((o) =>
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm ${
          value === o.id ? 'border-terracotta bg-terracotta text-white' : 'border-cocoa/15 bg-white text-cocoa hover:border-terracotta'}`
          }
          style={{ transition: 'background-color 150ms ease-out, border-color 150ms ease-out, color 150ms ease-out' }}>
          
            {o.label}
          </button>
        )}
      </div>
    </fieldset>);

}

export function RecommendationSection() {
  const [height, setHeight] = useState<HeightOption | null>(null);
  const [body, setBody] = useState<BodyOption | null>(null);
  const [size, setSize] = useState<BagSize | null>(null);
  const [model, setModel] = useState<ModelOption | null>(null);

  const complete = height && body && size && model;
  const results = useMemo(
    () => complete ? recommend(products, { height: height!, body: body!, size: size!, model: model! }) : [],
    [complete, height, body, size, model]
  );

  const reset = () => {
    setHeight(null);
    setBody(null);
    setSize(null);
    setModel(null);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[400px_1fr]">
      <div className="space-y-6 rounded-3xl bg-white p-6 lg:sticky lg:top-24 lg:self-start">
        <OptionGroup title="Tinggi badan" options={heightOptions} value={height} onChange={setHeight} />
        <OptionGroup title="Preferensi ukuran tubuh" options={bodyOptions} value={body} onChange={setBody} />
        <OptionGroup title="Ukuran tas" options={sizeOptions} value={size} onChange={setSize} />
        <OptionGroup title="Preferensi model" options={modelOptions} value={model} onChange={setModel} />
        <div className="flex items-center justify-between border-t border-cocoa/10 pt-4">
          <p className="text-xs text-muted">Semua pilihan bersifat opsional & hanya saran gaya.</p>
          <button type="button" onClick={reset} className="inline-flex items-center gap-1 text-sm font-medium text-terracotta hover:underline">
            <RotateCcwIcon className="h-3.5 w-3.5" /> Ulang
          </button>
        </div>
      </div>

      <div aria-live="polite">
        {!complete ?
        <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-cocoa/15 px-6 text-center">
            <SparklesIcon className="h-8 w-8 text-coral" />
            <p className="mt-3 font-display text-3xl font-semibold text-cocoa">Rekomendasimu akan muncul di sini</p>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Lengkapi empat pilihan di samping. Kami mencocokkan dimensi, panjang tali, ukuran, dan gaya tas.
            </p>
          </div> :

        <ul className="grid gap-5 sm:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {results.map((r, i) =>
            <motion.li
              key={r.product.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, delay: i * 0.04, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft">
              
                  <div className="relative">
                    <img src={r.product.colors[0].image} alt={r.product.name} className="aspect-square w-full object-contain p-4" />
                    {i === 0 && <span className="absolute left-3 top-3 rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-white">Paling cocok</span>}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-semibold text-cocoa">{r.product.name}</h3>
                    <p className="mt-1 text-lg font-bold text-terracotta">{formatRupiah(effectivePrice(r.product))}</p>
                    <ul className="mt-3 space-y-1.5">
                      {r.reasons.map((reason) =>
                  <li key={reason} className="flex gap-2 text-xs text-cocoa/80">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" /> {reason}
                        </li>
                  )}
                    </ul>
                    <div className="mt-auto pt-4">
                      <Link to={`/produk/${r.product.slug}`} className="btn-outline w-full">
                        Lihat Detail
                      </Link>
                    </div>
                  </div>
                </motion.li>
            )}
            </AnimatePresence>
          </ul>
        }
      </div>
    </div>);

}