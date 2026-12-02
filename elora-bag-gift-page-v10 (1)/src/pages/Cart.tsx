import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBagIcon } from 'lucide-react';
import { useShop } from '../contexts/ShopContext';
import { CartLineItem } from '../components/CartLineItem';
import { OrderSummary } from '../components/OrderSummary';
import { PageHeader } from '../components/PageHeader';
import { VoucherInput } from '../components/VoucherInput';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { waLink } from '../utils/whatsapp';

export function Cart() {
  const { cart, summary, selectAll, clearCart } = useShop();
  const allSelected = cart.length > 0 && cart.every((i) => i.selected);

  return (
    <div>
      <PageHeader title="Keranjang Belanja" crumbs={[{ label: 'Home', to: '/' }, { label: 'Keranjang' }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {cart.length === 0 ?
        <div className="mx-auto max-w-md rounded-3xl bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-coral-soft text-terracotta">
              <ShoppingBagIcon className="h-7 w-7" />
            </div>
            <p className="mt-4 font-display text-3xl font-semibold">Keranjangmu masih kosong</p>
            <p className="mt-2 text-sm text-muted">Yuk, temukan tas yang cocok untuk ceritamu.</p>
            <Link to="/katalog" className="btn-primary mt-6">Mulai Belanja</Link>
          </div> :

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <div className="rounded-3xl bg-white px-5 sm:px-6">
              <div className="flex items-center justify-between border-b border-cocoa/10 py-4 text-sm">
                <label className="flex items-center gap-2 font-medium">
                  <input type="checkbox" checked={allSelected} onChange={(e) => selectAll(e.target.checked)} className="h-4 w-4 accent-terracotta" />
                  Pilih semua ({cart.length})
                </label>
                <button type="button" onClick={clearCart} className="font-medium text-terracotta hover:underline">
                  Kosongkan keranjang
                </button>
              </div>
              <div className="divide-y divide-cocoa/10">
                {cart.map((item) =>
              <CartLineItem key={item.key} item={item} />
              )}
              </div>
            </div>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <OrderSummary summary={summary}>
                <VoucherInput />
                {summary.itemCount > 0 ?
              <Link to="/checkout" className="btn-primary w-full py-3.5">
                    Checkout ({summary.itemCount})
                  </Link> :

              <button type="button" disabled className="btn-primary w-full py-3.5">
                    Pilih produk untuk checkout
                  </button>
              }
                <a
                href={waLink('Halo Elora Bag, saya butuh bantuan untuk pesanan di keranjang saya.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-[#1F8A4C] hover:underline">
                
                  <WhatsAppIcon className="h-4 w-4" /> Butuh bantuan? Chat WhatsApp
                </a>
              </OrderSummary>
            </div>
          </div>
        }
      </div>
    </div>);

}