import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { ColorName, Review } from '../types/product';
import type {
  CartItem,
  CartSummary,
  CheckoutData,
  GiftOptions,
  Order,
  OrderStatus,
  PaymentMethodId } from
'../types/shop';
import { checkVoucher, computeSummary, itemUnitPrice, VoucherCheck } from '../utils/cart';
import { getProductById, getVariant } from '../utils/products';

interface ShopContextValue {
  cart: CartItem[];
  cartCount: number;
  selectedItems: CartItem[];
  summary: CartSummary;
  addToCart: (productId: string, color: ColorName, qty?: number, gift?: GiftOptions) => boolean;
  updateQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
  toggleSelect: (key: string) => void;
  selectAll: (value: boolean) => void;
  clearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  voucherCode: string | null;
  applyVoucher: (code: string) => VoucherCheck;
  removeVoucher: () => void;
  orders: Order[];
  placeOrder: (customer: CheckoutData, payment: PaymentMethodId, userEmail: string | null) => Order | null;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  userReviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'isSample' | 'date'>) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: {children: React.ReactNode;}) {
  const [cart, setCart] = useLocalStorage<CartItem[]>('elora-cart', []);
  const [wishlist, setWishlist] = useLocalStorage<string[]>('elora-wishlist', []);
  const [voucherCode, setVoucherCode] = useLocalStorage<string | null>('elora-voucher', null);
  const [orders, setOrders] = useLocalStorage<Order[]>('elora-orders', []);
  const [userReviews, setUserReviews] = useLocalStorage<Review[]>('elora-reviews', []);
  const [cartOpen, setCartOpen] = useState(false);

  const qtyInCart = useCallback(
    (productId: string, color: ColorName, excludeKey?: string) =>
    cart.
    filter((i) => i.productId === productId && i.color === color && i.key !== excludeKey).
    reduce((s, i) => s + i.qty, 0),
    [cart]
  );

  const addToCart = useCallback(
    (productId: string, color: ColorName, qty = 1, gift?: GiftOptions) => {
      const p = getProductById(productId);
      if (!p) return false;
      const variant = p.colors.find((c) => c.name === color);
      if (!variant) {
        toast.error('Silakan pilih warna terlebih dahulu.');
        return false;
      }
      if (variant.stock === 0) {
        toast.error(`${p.name} warna ${color} sedang habis.`);
        return false;
      }
      const existing = qtyInCart(productId, color);
      if (existing + qty > variant.stock) {
        toast.error(`Stok ${color} tersisa ${variant.stock} pcs${existing ? `, ${existing} sudah di keranjang` : ''}.`);
        return false;
      }
      const key = gift ? `${productId}-${color}-gift-${Date.now()}` : `${productId}-${color}`;
      setCart((prev) => {
        const found = prev.find((i) => i.key === key);
        if (found) return prev.map((i) => i.key === key ? { ...i, qty: i.qty + qty, selected: true } : i);
        return [...prev, { key, productId, color, qty, selected: true, gift }];
      });
      toast.success(`${p.name} (${color}) masuk keranjang`, {
        action: { label: 'Lihat', onClick: () => setCartOpen(true) }
      });
      return true;
    },
    [qtyInCart, setCart]
  );

  const updateQty = useCallback(
    (key: string, qty: number) => {
      const item = cart.find((i) => i.key === key);
      if (!item) return;
      const p = getProductById(item.productId);
      if (!p) return;
      const stock = getVariant(p, item.color).stock;
      const others = qtyInCart(item.productId, item.color, key);
      if (qty < 1) return;
      if (qty + others > stock) {
        toast.error(`Maksimal ${stock - others} pcs untuk warna ${item.color}.`);
        return;
      }
      setCart((prev) => prev.map((i) => i.key === key ? { ...i, qty } : i));
    },
    [cart, qtyInCart, setCart]
  );

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((i) => i.key !== key));
      toast('Produk dihapus dari keranjang');
    },
    [setCart]
  );

  const toggleSelect = useCallback(
    (key: string) => setCart((prev) => prev.map((i) => i.key === key ? { ...i, selected: !i.selected } : i)),
    [setCart]
  );

  const selectAll = useCallback(
    (value: boolean) => setCart((prev) => prev.map((i) => ({ ...i, selected: value }))),
    [setCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setVoucherCode(null);
    toast('Keranjang dikosongkan');
  }, [setCart, setVoucherCode]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const p = getProductById(productId);
      setWishlist((prev) => {
        if (prev.includes(productId)) {
          toast(`${p?.name ?? 'Produk'} dihapus dari wishlist`);
          return prev.filter((id) => id !== productId);
        }
        toast.success(`${p?.name ?? 'Produk'} disimpan ke wishlist`);
        return [...prev, productId];
      });
    },
    [setWishlist]
  );

  const isWishlisted = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const selectedItems = useMemo(() => cart.filter((i) => i.selected), [cart]);
  const summary = useMemo(() => computeSummary(selectedItems, voucherCode), [selectedItems, voucherCode]);

  const applyVoucher = useCallback(
    (code: string) => {
      const base = computeSummary(selectedItems, null);
      const result = checkVoucher(code, base.subtotal, selectedItems.some((i) => !!i.gift));
      if (result.valid && result.voucher) setVoucherCode(result.voucher.code);
      return result;
    },
    [selectedItems, setVoucherCode]
  );

  const placeOrder = useCallback(
    (customer: CheckoutData, payment: PaymentMethodId, userEmail: string | null) => {
      if (!selectedItems.length) return null;
      const now = new Date();
      const ymd = now.toISOString().slice(2, 10).replace(/-/g, '');
      const order: Order = {
        id: `ELR-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: now.toISOString(),
        customer,
        items: selectedItems.map((i) => {
          const p = getProductById(i.productId)!;
          return {
            productId: i.productId,
            name: p.name,
            color: i.color,
            qty: i.qty,
            unitPrice: itemUnitPrice(i),
            image: getVariant(p, i.color).image,
            gift: i.gift
          };
        }),
        summary,
        voucherCode: summary.voucherValid ? voucherCode : null,
        paymentMethod: payment,
        status: 'Menunggu Pembayaran',
        userEmail
      };
      setOrders((prev) => [order, ...prev]);
      setCart((prev) => prev.filter((i) => !i.selected));
      setVoucherCode(null);
      return order;
    },
    [selectedItems, summary, voucherCode, setOrders, setCart, setVoucherCode]
  );

  const updateOrderStatus = useCallback(
    (id: string, status: OrderStatus) => setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status } : o)),
    [setOrders]
  );

  const addReview = useCallback(
    (review: Omit<Review, 'id' | 'isSample' | 'date'>) => {
      setUserReviews((prev) => [
      { ...review, id: `u-${Date.now()}`, isSample: false, date: new Date().toISOString().slice(0, 10) },
      ...prev]
      );
      toast.success('Terima kasih! Ulasanmu sudah ditambahkan.');
    },
    [setUserReviews]
  );

  const value: ShopContextValue = {
    cart,
    cartCount: cart.reduce((s, i) => s + i.qty, 0),
    selectedItems,
    summary,
    addToCart,
    updateQty,
    removeFromCart,
    toggleSelect,
    selectAll,
    clearCart,
    cartOpen,
    setCartOpen,
    wishlist,
    toggleWishlist,
    isWishlisted,
    voucherCode,
    applyVoucher,
    removeVoucher: () => setVoucherCode(null),
    orders,
    placeOrder,
    updateOrderStatus,
    userReviews,
    addReview
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
}