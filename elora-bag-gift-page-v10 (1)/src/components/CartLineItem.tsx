import React from 'react';
import { Link } from 'react-router-dom';
import { GiftIcon, Trash2Icon } from 'lucide-react';
import { useShop } from '../contexts/ShopContext';
import type { CartItem } from '../types/shop';
import { itemUnitPrice } from '../utils/cart';
import { formatRupiah } from '../utils/format';
import { getProductById, getVariant } from '../utils/products';
import { QuantityStepper } from './QuantityStepper';

export function CartLineItem({ item, compact = false }: {item: CartItem;compact?: boolean;}) {
  const { updateQty, removeFromCart, toggleSelect } = useShop();
  const product = getProductById(item.productId);
  if (!product) return null;
  const variant = getVariant(product, item.color);
  const unit = itemUnitPrice(item);

  return (
    <div className="flex gap-3 py-4">
      <input
        type="checkbox"
        checked={item.selected}
        onChange={() => toggleSelect(item.key)}
        className="mt-8 h-4 w-4 shrink-0 accent-terracotta"
        aria-label={`Pilih ${product.name} untuk checkout`} />
      
      <Link to={`/produk/${product.slug}`} className="shrink-0">
        <img
          src={variant.image}
          alt={`${product.name} ${item.color}`}
          className={`${compact ? 'h-20 w-20' : 'h-24 w-24 sm:h-28 sm:w-28'} rounded-2xl bg-white object-contain p-1`} />
        
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link to={`/produk/${product.slug}`} className="line-clamp-2 text-sm font-semibold text-cocoa hover:text-terracotta">
              {product.name}
            </Link>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
              <span className="h-2.5 w-2.5 rounded-full border border-cocoa/20" style={{ backgroundColor: variant.hex }} />
              {item.color} · {formatRupiah(unit)}
              {product.promoPrice && <span className="line-through">{formatRupiah(product.price)}</span>}
            </p>
            {item.gift &&
            <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-coral-soft px-2 py-0.5 text-[11px] font-medium text-terracotta">
                <GiftIcon className="h-3 w-3" /> {item.gift.packageName} · untuk {item.gift.recipient}
              </p>
            }
          </div>
          <button
            type="button"
            onClick={() => removeFromCart(item.key)}
            className="rounded-full p-1.5 text-muted hover:bg-coral-soft hover:text-terracotta"
            aria-label={`Hapus ${product.name}`}>
            
            <Trash2Icon className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <QuantityStepper value={item.qty} onChange={(v) => updateQty(item.key, v)} max={variant.stock} />
          <span className="text-sm font-bold text-cocoa">{formatRupiah(unit * item.qty)}</span>
        </div>
        {variant.stock <= 5 && <p className="mt-1 text-[11px] text-terracotta">Stok tersisa {variant.stock}</p>}
      </div>
    </div>);

}