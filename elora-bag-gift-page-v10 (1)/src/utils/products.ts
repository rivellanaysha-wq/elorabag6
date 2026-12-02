import { products } from '../data/products';
import { bagCategories } from '../data/categories';
import type { BagCategory, ColorName, Product } from '../types/product';

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategoryName(id: BagCategory): string {
  return bagCategories.find((c) => c.id === id)?.name ?? id;
}

export function getVariant(p: Product, color: ColorName) {
  return p.colors.find((c) => c.name === color) ?? p.colors[0];
}

export function firstAvailableColor(p: Product): ColorName {
  return (p.colors.find((c) => c.stock > 0) ?? p.colors[0]).name;
}

export function totalStock(p: Product): number {
  return p.colors.reduce((s, c) => s + c.stock, 0);
}