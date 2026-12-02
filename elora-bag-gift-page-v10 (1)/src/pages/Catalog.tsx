import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SearchIcon, SlidersHorizontalIcon, XIcon } from 'lucide-react';
import { products } from '../data/products';
import { bagCategories, collections, needs } from '../data/categories';
import { CategoryFilter } from '../components/CategoryFilter';
import { PageHeader } from '../components/PageHeader';
import { ProductGrid } from '../components/ProductGrid';
import type { BagCategory, CollectionId, Need } from '../types/product';
import {
  activeFilterCount,
  CatalogFilters,
  emptyFilters,
  filterProducts,
  priceRanges,
  SortKey,
  sortOptions,
  sortProducts } from
'../utils/catalog';
import { getCategoryName } from '../utils/products';

function filtersFromUrl(category: string | undefined, params: URLSearchParams): CatalogFilters {
  const isCategory = bagCategories.some((c) => c.id === category);
  const koleksi = params.get('koleksi');
  const kebutuhan = params.get('kebutuhan');
  return {
    ...emptyFilters,
    query: params.get('q') ?? '',
    categories: isCategory ? [category as BagCategory] : [],
    collection: collections.some((c) => c.id === koleksi) ? koleksi as CollectionId : null,
    needs: needs.some((n) => n.id === kebutuhan) ? [kebutuhan as Need] : [],
    bestSellerOnly: params.get('terlaris') === '1',
    promoOnly: params.get('promo') === '1'
  };
}

export function Catalog() {
  const { category } = useParams();
  const [params] = useSearchParams();
  const location = useLocation();
  const [filters, setFilters] = useState<CatalogFilters>(() => filtersFromUrl(category, params));
  const [sort, setSort] = useState<SortKey>('populer');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setFilters(filtersFromUrl(category, params));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search]);

  const results = useMemo(() => sortProducts(filterProducts(products, filters), sort), [filters, sort]);
  const patch = (p: Partial<CatalogFilters>) => setFilters((f) => ({ ...f, ...p }));
  const reset = () => setFilters({ ...emptyFilters });
  const count = activeFilterCount(filters);

  const categoryName = category && bagCategories.some((c) => c.id === category) ? getCategoryName(category as BagCategory) : null;
  const collectionName = filters.collection ? collections.find((c) => c.id === filters.collection)?.name : null;

  const chips: {label: string;remove: () => void;}[] = [
  ...filters.categories.map((c) => ({ label: getCategoryName(c), remove: () => patch({ categories: filters.categories.filter((x) => x !== c) }) })),
  ...filters.needs.map((n) => ({ label: needs.find((x) => x.id === n)!.name, remove: () => patch({ needs: filters.needs.filter((x) => x !== n) }) })),
  ...filters.colors.map((c) => ({ label: c, remove: () => patch({ colors: filters.colors.filter((x) => x !== c) }) })),
  ...filters.sizes.map((s) => ({ label: `Ukuran ${s}`, remove: () => patch({ sizes: filters.sizes.filter((x) => x !== s) }) })),
  ...(filters.price !== 'all' ? [{ label: priceRanges.find((r) => r.id === filters.price)!.label, remove: () => patch({ price: 'all' }) }] : []),
  ...(filters.promoOnly ? [{ label: 'Promo', remove: () => patch({ promoOnly: false }) }] : []),
  ...(filters.bestSellerOnly ? [{ label: 'Terlaris', remove: () => patch({ bestSellerOnly: false }) }] : []),
  ...(filters.inStockOnly ? [{ label: 'Stok tersedia', remove: () => patch({ inStockOnly: false }) }] : []),
  ...(collectionName ? [{ label: collectionName, remove: () => patch({ collection: null }) }] : [])];


  return (
    <div>
      <PageHeader
        title="Find Your Everyday Favorite."
        description="Jelajahi seluruh koleksi Elora Bag. Saring berdasarkan jenis, warna, ukuran, atau kebutuhanmu."
        crumbs={[{ label: 'Home', to: '/' }, ...(categoryName ? [{ label: 'Katalog', to: '/katalog' }, { label: categoryName }] : [{ label: 'Katalog' }])]}>
        
        <nav aria-label="Jenis tas" className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <Link
            to="/katalog"
            className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium ${!category ? 'border-terracotta bg-terracotta text-white' : 'border-cocoa/15 bg-white text-cocoa hover:border-terracotta'}`}>
            
            Semua
          </Link>
          {bagCategories.map((c) =>
          <Link
            key={c.id}
            to={`/katalog/${c.id}`}
            className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border py-1 pl-1 pr-4 text-sm font-medium ${
            category === c.id ? 'border-terracotta bg-terracotta text-white' : 'border-cocoa/15 bg-white text-cocoa hover:border-terracotta'}`
            }>
            
              <img src={c.image} alt="" className="h-7 w-7 rounded-full bg-cream object-contain" />
              {c.name}
            </Link>
          )}
        </nav>
      </PageHeader>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            <CategoryFilter filters={filters} onChange={patch} onReset={reset} />
          </div>
        </aside>

        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                value={filters.query}
                onChange={(e) => patch({ query: e.target.value })}
                placeholder="Cari nama, warna, atau jenis tas…"
                className="input-field pl-11"
                aria-label="Cari di katalog" />
              
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cocoa/15 bg-white px-4 py-3 text-sm font-semibold lg:hidden">
                
                <SlidersHorizontalIcon className="h-4 w-4" /> Filter {count > 0 && `(${count})`}
              </button>
              <label className="sr-only" htmlFor="sort">
                Urutkan
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="input-field flex-1 cursor-pointer sm:w-48 sm:flex-none">
                
                {sortOptions.map((o) =>
                <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                )}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <p className="mr-2 text-sm text-muted">
              <span className="font-semibold text-cocoa">{results.length}</span> produk
            </p>
            {chips.map((c) =>
            <button
              key={c.label}
              type="button"
              onClick={c.remove}
              className="inline-flex items-center gap-1 rounded-full bg-coral-soft px-3 py-1 text-xs font-medium text-terracotta hover:bg-coral/40">
              
                {c.label} <XIcon className="h-3 w-3" />
              </button>
            )}
            {(chips.length > 0 || filters.query) &&
            <button type="button" onClick={reset} className="text-xs font-semibold text-cocoa underline underline-offset-2 hover:text-terracotta">
                Reset semua
              </button>
            }
          </div>

          <div className="mt-6">
            {results.length > 0 ?
            <ProductGrid products={results} columns={3} /> :

            <div className="rounded-3xl bg-white px-6 py-16 text-center">
                <p className="font-display text-3xl font-semibold text-cocoa">Belum ada tas yang cocok</p>
                <p className="mt-2 text-sm text-muted">Coba kurangi filter atau gunakan kata kunci lain.</p>
                <button type="button" onClick={reset} className="btn-primary mt-6">
                  Reset filter
                </button>
              </div>
            }
          </div>
        </div>
      </div>

      <AnimatePresence>
        {drawerOpen &&
        <>
            <motion.div
            className="fixed inset-0 z-50 bg-cocoa/40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDrawerOpen(false)} />
          
            <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Filter produk"
            className="fixed inset-y-0 left-0 z-50 flex w-[88%] max-w-sm flex-col bg-cream lg:hidden"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}>
            
              <div className="flex justify-end p-3">
                <button type="button" onClick={() => setDrawerOpen(false)} className="rounded-full p-2 hover:bg-coral-soft" aria-label="Tutup filter">
                  <XIcon className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5">
                <CategoryFilter filters={filters} onChange={patch} onReset={reset} />
              </div>
              <div className="border-t border-cocoa/10 p-4">
                <button type="button" onClick={() => setDrawerOpen(false)} className="btn-primary w-full">
                  Tampilkan {results.length} produk
                </button>
              </div>
            </motion.div>
          </>
        }
      </AnimatePresence>
    </div>);

}