import type { BagCategory, BagSize, CollectionId, ColorName, Need, Product } from '../types/product';
import { effectivePrice } from './format';
import { getCategoryName, totalStock } from './products';

export type PriceRange = 'all' | 'u100' | '100-150' | '150-200' | 'o200';
export type SortKey = 'populer' | 'termurah' | 'termahal' | 'terbaru' | 'rating';

export interface CatalogFilters {
  query: string;
  categories: BagCategory[];
  needs: Need[];
  colors: ColorName[];
  sizes: BagSize[];
  price: PriceRange;
  promoOnly: boolean;
  bestSellerOnly: boolean;
  inStockOnly: boolean;
  collection: CollectionId | null;
}

export const emptyFilters: CatalogFilters = {
  query: '',
  categories: [],
  needs: [],
  colors: [],
  sizes: [],
  price: 'all',
  promoOnly: false,
  bestSellerOnly: false,
  inStockOnly: false,
  collection: null
};

export const priceRanges: {id: PriceRange;label: string;}[] = [
{ id: 'all', label: 'Semua harga' },
{ id: 'u100', label: 'Di bawah Rp100.000' },
{ id: '100-150', label: 'Rp100.000 – Rp150.000' },
{ id: '150-200', label: 'Rp150.000 – Rp200.000' },
{ id: 'o200', label: 'Di atas Rp200.000' }];


export const sortOptions: {id: SortKey;label: string;}[] = [
{ id: 'populer', label: 'Terpopuler' },
{ id: 'termurah', label: 'Harga termurah' },
{ id: 'termahal', label: 'Harga termahal' },
{ id: 'terbaru', label: 'Terbaru' },
{ id: 'rating', label: 'Rating tertinggi' }];


function inPriceRange(price: number, range: PriceRange): boolean {
  switch (range) {
    case 'u100':
      return price < 100000;
    case '100-150':
      return price >= 100000 && price <= 150000;
    case '150-200':
      return price > 150000 && price <= 200000;
    case 'o200':
      return price > 200000;
    default:
      return true;
  }
}

export function matchesQuery(p: Product, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [p.name, getCategoryName(p.category), p.material, ...p.colors.map((c) => c.name), ...p.needs].
  join(' ').
  toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export function filterProducts(list: Product[], f: CatalogFilters): Product[] {
  return list.filter((p) => {
    if (!matchesQuery(p, f.query)) return false;
    if (f.categories.length && !f.categories.includes(p.category)) return false;
    if (f.needs.length && !f.needs.some((n) => p.needs.includes(n))) return false;
    if (f.colors.length && !p.colors.some((c) => f.colors.includes(c.name))) return false;
    if (f.sizes.length && !f.sizes.includes(p.size)) return false;
    if (!inPriceRange(effectivePrice(p), f.price)) return false;
    if (f.promoOnly && !p.promoPrice) return false;
    if (f.bestSellerOnly && !p.bestSeller) return false;
    if (f.inStockOnly && totalStock(p) === 0) return false;
    if (f.collection && !p.collections.includes(f.collection)) return false;
    return true;
  });
}

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const copy = [...list];
  switch (sort) {
    case 'termurah':
      return copy.sort((a, b) => effectivePrice(a) - effectivePrice(b));
    case 'termahal':
      return copy.sort((a, b) => effectivePrice(b) - effectivePrice(a));
    case 'terbaru':
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    default:
      return copy.sort((a, b) => b.sold - a.sold);
  }
}

export function activeFilterCount(f: CatalogFilters): number {
  return (
    f.categories.length +
    f.needs.length +
    f.colors.length +
    f.sizes.length + (
    f.price !== 'all' ? 1 : 0) + (
    f.promoOnly ? 1 : 0) + (
    f.bestSellerOnly ? 1 : 0) + (
    f.inStockOnly ? 1 : 0) + (
    f.collection ? 1 : 0));

}