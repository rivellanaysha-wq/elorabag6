import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider } from './contexts/AuthContext';
import { ShopProvider } from './contexts/ShopContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { Collections } from './pages/Collections';
import { Gift } from './pages/Gift';
import { Promo } from './pages/Promo';
import { FindMatch } from './pages/FindMatch';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { WishlistPage } from './pages/WishlistPage';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { OrderConfirmation } from './pages/OrderConfirmation';
import { Account } from './pages/Account';
import { Policy } from './pages/Policy';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ShopProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/katalog" element={<Catalog />} />
              <Route path="/katalog/:category" element={<Catalog />} />
              <Route path="/produk/:slug" element={<ProductDetail />} />
              <Route path="/koleksi" element={<Collections />} />
              <Route path="/gift" element={<Gift />} />
              <Route path="/promo" element={<Promo />} />
              <Route path="/rekomendasi" element={<FindMatch />} />
              <Route path="/tentang" element={<About />} />
              <Route path="/kontak" element={<Contact />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/keranjang" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/pesanan/:id" element={<OrderConfirmation />} />
              <Route path="/akun" element={<Account />} />
              <Route path="/kebijakan/:topic" element={<Policy />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
          <Toaster
            position="bottom-center"
            toastOptions={{
              style: { background: '#3B241C', color: '#FCF4E9', border: 'none', borderRadius: '16px' }
            }} />
          
        </ShopProvider>
      </AuthProvider>
    </BrowserRouter>);

}