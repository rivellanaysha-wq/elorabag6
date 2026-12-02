import type { Product } from '../types/product';

export function formatRupiah(n: number): string {
  return 'Rp' + Math.round(n).toLocaleString('id-ID');
}

export function effectivePrice(p: Product): number {
  return p.promoPrice ?? p.price;
}

export function discountPercent(p: Product): number {
  if (!p.promoPrice) return 0;
  return Math.round((1 - p.promoPrice / p.price) * 100);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

export function formatDimensions(p: Product): string {
  const { width, height, depth } = p.dimensions;
  return `${width} × ${height} × ${depth} cm`;
}