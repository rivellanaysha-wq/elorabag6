import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon, ShoppingBagIcon, Trash2Icon } from 'lucide-react';
import { useShop } from '../contexts/ShopContext';
import type { Product } from '../types/product';
import { effectivePrice, formatRupiah } from '../utils/format';
import { firstAvailableColor, getCategoryName, getProductById, getVariant } from '../utils/products';
import { ColorSwatches } from './ColorSwatches';

function WishlistRow({ product }: {product: Product;}) {
  const { addToCart, toggleWishlist } = useShop();
  const [color, setColor] = useState(firstAvailableColor(product));
  const variant = getVariant(product, color);
  return (
    <li className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center">
      <Link to={`/produk/${product.slug}`} className="shrink-0">
        <img src={variant.image} alt={`${product.name} ${color}`} className="h-28 w-28 rounded-2xl bg-white object-contain p-1" />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted">{getCategoryName(product.category)}</p>
        <Link to={`/produk/${product.slug}`} className="font-semibold text-cocoa hover:text-terracotta">{product.name}</Link>
        <p className="mt-1 font-bold text-terracotta">
          {formatRupiah(effectivePrice(product))}
          {product.promoPrice && <span className="ml-2 text-xs font-normal text-muted line-through">{formatRupiah(product.price)}</span>}
        </p>
        <div className="mt-2 flex items-center gap-3">
          <ColorSwatches colors={product.colors} selected={color} onSelect={setColor} />
          <span className="text-xs text-muted">{color}{variant.stock === 0 && ' · habis'}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <Link to={`/produk/${product.slug}`} className="rounded-full border border-cocoa/15 px-4 py-2.5 text-sm font-semibold hover:border-terracotta hover:text-terracotta">
          Lihat Detail
        </Link>
        <button type="button" onClick={() => addToCart(product.id, color)} disabled={variant.stock === 0} className="btn-primary px-4 py-2.5">
          <ShoppingBagIcon className="h-4 w-4" /> Tambah Keranjang
        </button>
        <button type="button" onClick={() => toggleWishlist(product.id)} className="rounded-full p-2.5 text-muted hover:bg-coral-soft hover:text-terracotta" aria-label={`Hapus ${product.name} dari wishlist`}>
          <Trash2Icon className="h-4 w-4" />
        </button>
      </div>
    </li>);

}

export function Wishlist() {
  const { wishlist } = useShop();
  const items = wishlist.map(getProductById).filter((p): p is Product => !!p);

  if (!items.length) {
    return (
      <div className="mx-auto max-w-md rounded-3xl bg-white px-6 py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-coral-soft text-terracotta">
          <HeartIcon className="h-7 w-7" />
        </div>
        <p className="mt-4 font-display text-3xl font-semibold">Wishlist masih kosong</p>
        <p className="mt-2 text-sm text-muted">Ketuk ikon hati pada produk untuk menyimpannya di sini.</p>
        <Link to="/katalog" className="btn-primary mt-6">Jelajahi Katalog</Link>
      </div>);

  }

  return (
    <ul className="divide-y divide-cocoa/10 rounded-3xl bg-white/60 px-5 sm:px-6">
      {items.map((p) =>
      <WishlistRow key={p.id} product={p} />
      )}
    </ul>);

}