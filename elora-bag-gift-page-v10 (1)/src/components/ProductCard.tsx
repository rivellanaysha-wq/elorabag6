import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon, ShoppingBagIcon } from 'lucide-react';
import { useShop } from '../contexts/ShopContext';
import type { Product } from '../types/product';
import { discountPercent, effectivePrice, formatRupiah } from '../utils/format';
import { firstAvailableColor, getCategoryName, getVariant } from '../utils/products';
import { ColorSwatches } from './ColorSwatches';
import { StarRating } from './StarRating';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [color, setColor] = useState(firstAvailableColor(product));
  const variant = getVariant(product, color);
  const wished = isWishlisted(product.id);
  const discount = discountPercent(product);
  const href = `/produk/${product.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft">
      <div className="relative">
        <Link to={href} className="block aspect-square overflow-hidden bg-white" aria-label={`Lihat detail ${product.name}`}>
          <img
            src={variant.image}
            alt={`${product.name} warna ${color}`}
            loading="lazy"
            className="h-full w-full object-contain p-3 group-hover:scale-[1.04]"
            style={{ transition: 'transform 300ms cubic-bezier(0.23, 1, 0.32, 1)' }} />
          
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.bestSeller &&
          <span className="rounded-full bg-terracotta px-2.5 py-1 text-[11px] font-semibold text-white">Best Seller</span>
          }
          {discount > 0 &&
          <span className="rounded-full bg-coral px-2.5 py-1 text-[11px] font-bold text-cocoa">-{discount}%</span>
          }
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? `Hapus ${product.name} dari wishlist` : `Simpan ${product.name} ke wishlist`}
          aria-pressed={wished}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-terracotta shadow-sm hover:bg-coral-soft active:scale-95"
          style={{ transition: 'background-color 150ms ease-out, transform 120ms ease-out' }}>
          
          <HeartIcon className={`h-[18px] w-[18px] ${wished ? 'fill-terracotta' : ''}`} />
        </button>
        {variant.stock === 0 &&
        <span className="absolute bottom-3 left-3 rounded-full bg-cocoa px-2.5 py-1 text-[11px] font-semibold text-white">
            Warna ini habis
          </span>
        }
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs text-muted">{getCategoryName(product.category)}</p>
        <Link to={href} className="line-clamp-2 min-h-[2.5rem] text-[15px] font-semibold leading-snug text-cocoa hover:text-terracotta">
          {product.name}
        </Link>
        <StarRating rating={product.rating} showValue count={product.reviewCount} />
        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold text-terracotta">{formatRupiah(effectivePrice(product))}</span>
          {product.promoPrice && <span className="text-xs text-muted line-through">{formatRupiah(product.price)}</span>}
        </div>
        <div className="flex items-center justify-between gap-2">
          <ColorSwatches colors={product.colors} selected={color} onSelect={setColor} />
          <span className="truncate text-xs text-muted">{color}</span>
        </div>
        <div className="mt-auto flex gap-2 pt-2">
          <Link
            to={href}
            className="flex-1 rounded-full border border-cocoa/15 py-2.5 text-center text-sm font-semibold text-cocoa hover:border-terracotta hover:text-terracotta"
            style={{ transition: 'border-color 150ms ease-out, color 150ms ease-out' }}>
            
            Detail
          </Link>
          <button
            type="button"
            onClick={() => addToCart(product.id, color)}
            disabled={variant.stock === 0}
            aria-label={`Tambah ${product.name} warna ${color} ke keranjang`}
            className="flex h-[42px] w-12 items-center justify-center rounded-full bg-terracotta text-white hover:bg-terracotta-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            style={{ transition: 'background-color 150ms ease-out, transform 120ms ease-out' }}>
            
            <ShoppingBagIcon className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </article>);

}