import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBagIcon, XIcon } from 'lucide-react';
import { useShop } from '../contexts/ShopContext';
import { formatRupiah } from '../utils/format';
import { waLink } from '../utils/whatsapp';
import { CartLineItem } from './CartLineItem';
import { WhatsAppIcon } from './WhatsAppIcon';

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, summary, selectAll, clearCart, cartCount } = useShop();
  const allSelected = cart.length > 0 && cart.every((i) => i.selected);

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setCartOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [cartOpen, setCartOpen]);

  return (
    <AnimatePresence>
      {cartOpen &&
      <>
          <motion.div
          className="fixed inset-0 z-50 bg-cocoa/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setCartOpen(false)} />
        
          <motion.aside
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang belanja"
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cream shadow-2xl"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}>
          
            <div className="flex items-center justify-between border-b border-cocoa/10 px-5 py-4">
              <h2 className="font-display text-2xl font-bold text-terracotta">Keranjang ({cartCount})</h2>
              <button
              type="button"
              onClick={() => setCartOpen(false)}
              className="rounded-full p-2 text-cocoa hover:bg-coral-soft hover:text-terracotta"
              aria-label="Tutup keranjang">
              
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            {cart.length === 0 ?
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-coral-soft text-terracotta">
                  <ShoppingBagIcon className="h-7 w-7" />
                </div>
                <p className="font-display text-2xl font-semibold">Keranjangmu masih kosong</p>
                <p className="text-sm text-muted">Temukan tas favoritmu dan mulai cerita barumu.</p>
                <Link to="/katalog" onClick={() => setCartOpen(false)} className="btn-primary mt-2">
                  Belanja Sekarang
                </Link>
              </div> :

          <>
                <div className="flex items-center justify-between px-5 pt-3 text-sm">
                  <label className="flex items-center gap-2 text-cocoa">
                    <input type="checkbox" checked={allSelected} onChange={(e) => selectAll(e.target.checked)} className="h-4 w-4 accent-terracotta" />
                    Pilih semua
                  </label>
                  <button type="button" onClick={clearCart} className="text-muted underline-offset-2 hover:text-terracotta hover:underline">
                    Kosongkan
                  </button>
                </div>
                <div className="flex-1 divide-y divide-cocoa/10 overflow-y-auto px-5">
                  {cart.map((item) =>
              <CartLineItem key={item.key} item={item} compact />
              )}
                </div>
                <div className="border-t border-cocoa/10 bg-white px-5 py-4">
                  <dl className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-muted">
                      <dt>Subtotal ({summary.itemCount} item)</dt>
                      <dd>{formatRupiah(summary.subtotalNormal + summary.giftExtras)}</dd>
                    </div>
                    {summary.promoDiscount > 0 &&
                <div className="flex justify-between text-terracotta">
                        <dt>Diskon promo</dt>
                        <dd>-{formatRupiah(summary.promoDiscount)}</dd>
                      </div>
                }
                    {summary.voucherDiscount > 0 &&
                <div className="flex justify-between text-terracotta">
                        <dt>Voucher</dt>
                        <dd>-{formatRupiah(summary.voucherDiscount)}</dd>
                      </div>
                }
                    <div className="flex justify-between pt-1 text-base font-bold text-cocoa">
                      <dt>Total</dt>
                      <dd>{formatRupiah(summary.total)}</dd>
                    </div>
                  </dl>
                  <p className="mt-1 text-xs text-muted">Ongkir dikonfirmasi admin setelah pesanan dibuat.</p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <Link to="/keranjang" onClick={() => setCartOpen(false)} className="btn-outline px-3">
                      Lihat Keranjang
                    </Link>
                    {summary.itemCount > 0 ?
                <Link to="/checkout" onClick={() => setCartOpen(false)} className="btn-primary px-3">
                        Checkout
                      </Link> :

                <button type="button" disabled className="btn-primary px-3">
                        Checkout
                      </button>
                }
                  </div>
                  <a
                href={waLink('Halo Elora Bag, saya ingin bertanya tentang produk di keranjang saya.')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 py-2 text-sm font-semibold text-[#1F8A4C] hover:underline">
                
                    <WhatsAppIcon className="h-4 w-4" /> Tanya admin via WhatsApp
                  </a>
                </div>
              </>
          }
          </motion.aside>
        </>
      }
    </AnimatePresence>);

}