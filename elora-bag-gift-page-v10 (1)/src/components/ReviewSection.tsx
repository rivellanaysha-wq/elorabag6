import React, { useMemo, useState } from 'react';
import { CameraIcon, StarIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useShop } from '../contexts/ShopContext';
import { sampleReviews } from '../data/reviews';
import type { ColorName, Product } from '../types/product';
import { formatDate } from '../utils/format';
import { StarRating } from './StarRating';

type ReviewFilter = 'all' | 'photo' | 1 | 2 | 3 | 4 | 5;
type ReviewSort = 'terbaru' | 'tertinggi' | 'terendah';

export function ReviewSection({ product }: {product: Product;}) {
  const { userReviews, addReview } = useShop();
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [sort, setSort] = useState<ReviewSort>('terbaru');
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [color, setColor] = useState<ColorName>(product.colors[0].name);
  const [photo, setPhoto] = useState<string | undefined>();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const all = useMemo(
    () => [...userReviews.filter((r) => r.productId === product.id), ...sampleReviews.filter((r) => r.productId === product.id)],
    [userReviews, product.id]
  );

  const shown = useMemo(() => {
    let list = all.filter((r) => filter === 'all' ? true : filter === 'photo' ? !!r.photo : r.rating === filter);
    list = [...list].sort((a, b) =>
    sort === 'terbaru' ? b.date.localeCompare(a.date) : sort === 'tertinggi' ? b.rating - a.rating : a.rating - b.rating
    );
    return list;
  }, [all, filter, sort]);

  const dist = [5, 4, 3, 2, 1].map((s) => ({ star: s, count: all.filter((r) => r.rating === s).length }));
  const avg = all.length ? all.reduce((s, r) => s + r.rating, 0) / all.length : 0;

  const onPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast.error('File harus berupa gambar.');
    if (file.size > 1.5 * 1024 * 1024) return toast.error('Ukuran foto maksimal 1,5 MB.');
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(file);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Nama wajib diisi.';
    if (!rating) errs.rating = 'Pilih rating 1–5 bintang.';
    if (comment.trim().length < 10) errs.comment = 'Komentar minimal 10 karakter.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    addReview({ productId: product.id, name: name.trim(), rating, comment: comment.trim(), color, photo });
    setName('');
    setRating(0);
    setComment('');
    setPhoto(undefined);
    setFormOpen(false);
  };

  const filters: {id: ReviewFilter;label: string;}[] = [
  { id: 'all', label: 'Semua' },
  { id: 'photo', label: 'Dengan foto' },
  ...[5, 4, 3, 2, 1].map((s) => ({ id: s as ReviewFilter, label: `${s} ★` }))];


  return (
    <section id="ulasan" aria-labelledby="ulasan-title" className="scroll-mt-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="ulasan-title" className="font-display text-4xl font-bold text-terracotta">Ulasan & Rating</h2>
          <p className="mt-1 text-sm text-muted">
            Rating keseluruhan {product.rating.toFixed(1)} dari {product.reviewCount} penilaian (data demo).
          </p>
        </div>
        <button type="button" onClick={() => setFormOpen((v) => !v)} className="btn-outline">
          {formOpen ? 'Batal' : 'Tulis Ulasan'}
        </button>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[280px_1fr]">
        <div>
          <p className="font-display text-6xl font-bold text-cocoa">{avg ? avg.toFixed(1) : '–'}</p>
          <StarRating rating={avg} size={18} />
          <p className="mt-1 text-sm text-muted">{all.length} ulasan ditampilkan</p>
          <ul className="mt-5 space-y-1.5">
            {dist.map((d) =>
            <li key={d.star}>
                <button
                type="button"
                onClick={() => setFilter(filter === d.star ? 'all' : d.star as ReviewFilter)}
                className="flex w-full items-center gap-2 text-sm text-cocoa hover:text-terracotta">
                
                  <span className="w-3">{d.star}</span>
                  <StarIcon className="h-3.5 w-3.5 fill-[#E9A23B] text-[#E9A23B]" />
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-cocoa/10">
                    <span className="block h-full rounded-full bg-terracotta" style={{ width: `${all.length ? d.count / all.length * 100 : 0}%` }} />
                  </span>
                  <span className="w-5 text-right text-muted">{d.count}</span>
                </button>
              </li>
            )}
          </ul>
        </div>

        <div>
          {formOpen &&
          <form onSubmit={submit} noValidate className="mb-8 rounded-3xl bg-white p-5 sm:p-6">
              <h3 className="font-display text-2xl font-semibold">Bagikan pengalamanmu</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="rv-name" className="text-sm font-medium">Nama</label>
                  <input id="rv-name" value={name} onChange={(e) => setName(e.target.value)} className="input-field mt-1" />
                  {errors.name && <p className="mt-1 text-xs text-terracotta">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="rv-color" className="text-sm font-medium">Warna yang dibeli</label>
                  <select id="rv-color" value={color} onChange={(e) => setColor(e.target.value as ColorName)} className="input-field mt-1">
                    {product.colors.map((c) =>
                  <option key={c.name}>{c.name}</option>
                  )}
                  </select>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium">Rating</p>
                <div className="mt-1 flex gap-1" onMouseLeave={() => setHover(0)} role="radiogroup" aria-label="Rating">
                  {[1, 2, 3, 4, 5].map((s) =>
                <button key={s} type="button" role="radio" aria-checked={rating === s} aria-label={`${s} bintang`} onMouseEnter={() => setHover(s)} onClick={() => setRating(s)}>
                      <StarIcon className={`h-7 w-7 ${(hover || rating) >= s ? 'fill-[#E9A23B] text-[#E9A23B]' : 'text-cocoa/20'}`} />
                    </button>
                )}
                </div>
                {errors.rating && <p className="mt-1 text-xs text-terracotta">{errors.rating}</p>}
              </div>
              <div className="mt-4">
                <label htmlFor="rv-comment" className="text-sm font-medium">Komentar</label>
                <textarea id="rv-comment" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} className="input-field mt-1 resize-none" />
                {errors.comment && <p className="mt-1 text-xs text-terracotta">{errors.comment}</p>}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-cocoa/15 px-4 py-2 text-sm hover:border-terracotta">
                  <CameraIcon className="h-4 w-4" /> {photo ? 'Ganti foto' : 'Tambah foto (opsional)'}
                  <input type="file" accept="image/*" onChange={onPhoto} className="sr-only" />
                </label>
                {photo && <img src={photo} alt="Pratinjau foto ulasan" className="h-14 w-14 rounded-xl object-cover" />}
              </div>
              <button type="submit" className="btn-primary mt-5">Kirim Ulasan</button>
            </form>
          }

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {filters.map((f) =>
              <button
                key={String(f.id)}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm ${filter === f.id ? 'border-terracotta bg-terracotta text-white' : 'border-cocoa/15 bg-white text-cocoa hover:border-terracotta'}`}>
                
                  {f.label}
                </button>
              )}
            </div>
            <select value={sort} onChange={(e) => setSort(e.target.value as ReviewSort)} className="input-field w-full py-2 sm:w-44" aria-label="Urutkan ulasan">
              <option value="terbaru">Terbaru</option>
              <option value="tertinggi">Rating tertinggi</option>
              <option value="terendah">Rating terendah</option>
            </select>
          </div>

          <ul className="mt-4 divide-y divide-cocoa/10">
            {shown.length === 0 && <li className="py-10 text-center text-sm text-muted">Belum ada ulasan untuk filter ini.</li>}
            {shown.map((r) =>
            <li key={r.id} className="py-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-sm font-semibold text-cocoa">{r.name}</span>
                  <StarRating rating={r.rating} />
                  <span className="text-xs text-muted">{formatDate(r.date)}</span>
                  {r.isSample && <span className="rounded-full bg-cream-deep px-2 py-0.5 text-[10px] font-medium text-muted">Contoh ulasan</span>}
                </div>
                {r.color && <p className="mt-1 text-xs text-muted">Warna: {r.color}</p>}
                <p className="mt-2 text-sm leading-relaxed text-cocoa/90">{r.comment}</p>
                {r.photo && <img src={r.photo} alt={`Foto dari ${r.name}`} className="mt-3 h-20 w-20 rounded-xl bg-white object-contain" />}
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>);

}