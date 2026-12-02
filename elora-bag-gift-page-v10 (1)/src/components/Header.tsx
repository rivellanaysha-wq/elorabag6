import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HeartIcon, MenuIcon, SearchIcon, ShoppingBagIcon, UserIcon, XIcon } from 'lucide-react';
import { useShop } from '../contexts/ShopContext';
import { useAuth } from '../contexts/AuthContext';
import { navItems } from '../data/navigation';
import { store } from '../data/store';
import { Logo } from './Logo';
import { SearchBar } from './SearchBar';
import { WhatsAppIcon } from './WhatsAppIcon';

const faqLinkTo = '/#faq';

function scrollToFaq() {
  document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const iconBtn =
'relative flex h-10 w-10 items-center justify-center rounded-full text-cocoa hover:bg-coral-soft hover:text-terracotta';
const iconStyle = { transition: 'background-color 150ms ease-out, color 150ms ease-out' };

function Badge({ count }: {count: number;}) {
  if (!count) return null;
  return (
    <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-terracotta px-1 text-[10px] font-bold text-white">
      {count > 99 ? '99+' : count}
    </span>);

}

export function Header() {
  const { cartCount, wishlist, setCartOpen } = useShop();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const faqActive = location.pathname === '/' && location.hash === '#faq';

  // Jika sudah berada di /#faq, klik ulang menu FAQ tetap menggulir ke bagian FAQ.
  const handleFaqClick = (e: React.MouseEvent) => {
    if (faqActive) {
      e.preventDefault();
      scrollToFaq();
    }
  };

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  return (
    <>
      <div className="bg-terracotta text-cream">
        <p className="mx-auto max-w-7xl truncate px-4 py-2 text-center text-xs sm:px-6 lg:px-8">
          {store.supportingTagline}
        </p>
      </div>
      <header className="sticky top-0 z-40 border-b border-cocoa/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className={`${iconBtn} lg:hidden`}
              style={iconStyle}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}>
              
              {menuOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
            <Logo />
          </div>

          <nav aria-label="Navigasi utama" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-8">
              {navItems.map((item) =>
              <li key={item.to}>
                  <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                  `relative whitespace-nowrap py-2 text-sm font-medium ${isActive && !(item.end && faqActive) ? 'text-terracotta' : 'text-cocoa hover:text-terracotta'}`
                  }
                  style={{ transition: 'color 150ms ease-out' }}>
                  
                    {({ isActive: routeActive }) => {
                    const isActive = routeActive && !(item.end && faqActive);
                    return (
                  <>
                        {item.label}
                        {isActive &&
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-terracotta"
                      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }} />

                    }
                      </>);
                  }}
                  </NavLink>
                </li>
              )}
              <li>
                <Link
                  to={faqLinkTo}
                  onClick={handleFaqClick}
                  className={`relative whitespace-nowrap py-2 text-sm font-medium ${faqActive ? 'text-terracotta' : 'text-cocoa hover:text-terracotta'}`}
                  style={{ transition: 'color 150ms ease-out' }}>
                  FAQ
                  {faqActive &&
                  <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-terracotta" />
                  }
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <button type="button" className={iconBtn} style={iconStyle} onClick={() => setSearchOpen(true)} aria-label="Cari produk">
              <SearchIcon className="h-5 w-5" />
            </button>
            <Link to="/akun" className={`${iconBtn} hidden sm:flex`} style={iconStyle} aria-label={user ? `Akun ${user.name}` : 'Masuk atau daftar akun'}>
              <UserIcon className="h-5 w-5" />
              {user && <span className="absolute bottom-1.5 right-1.5 h-2 w-2 rounded-full bg-coral ring-2 ring-cream" />}
            </Link>
            <Link to="/wishlist" className={iconBtn} style={iconStyle} aria-label={`Wishlist, ${wishlist.length} produk`}>
              <HeartIcon className="h-5 w-5" />
              <Badge count={wishlist.length} />
            </Link>
            <button type="button" className={iconBtn} style={iconStyle} onClick={() => setCartOpen(true)} aria-label={`Keranjang, ${cartCount} produk`}>
              <ShoppingBagIcon className="h-5 w-5" />
              <Badge count={cartCount} />
            </button>
            <a
              href={store.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`${iconBtn} hidden text-[#1F8A4C] sm:flex xl:hidden`}
              style={iconStyle}
              aria-label="Chat admin via WhatsApp">
              
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a
              href={store.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 hidden items-center gap-2 whitespace-nowrap rounded-full bg-[#1F8A4C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#18713D] xl:inline-flex"
              style={{ transition: 'background-color 150ms ease-out' }}>
              
              <WhatsAppIcon className="h-4 w-4" />
              Chat Admin
            </a>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen &&
          <motion.nav
            aria-label="Navigasi mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="absolute inset-x-0 top-full border-b border-cocoa/10 bg-cream shadow-soft lg:hidden">
            
              <ul className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
                {navItems.map((item) =>
              <li key={item.to}>
                    <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium ${
                  isActive && !(item.end && faqActive) ? 'bg-coral-soft text-terracotta' : 'text-cocoa'}`

                  }>
                  
                      {item.label}
                    </NavLink>
                  </li>
              )}
                <li>
                  <Link
                  to={faqLinkTo}
                  onClick={(e) => {
                    handleFaqClick(e);
                    if (faqActive) setMenuOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium ${
                  faqActive ? 'bg-coral-soft text-terracotta' : 'text-cocoa'}`}>
                    FAQ
                  </Link>
                </li>
                <li className="mt-2 grid grid-cols-2 gap-2 border-t border-cocoa/10 pt-3">
                  <Link to="/akun" className="flex items-center justify-center gap-2 rounded-full border border-cocoa/15 py-3 text-sm font-semibold">
                    <UserIcon className="h-4 w-4" /> {user ? 'Akun Saya' : 'Masuk'}
                  </Link>
                  <a
                  href={store.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#1F8A4C] py-3 text-sm font-semibold text-white">
                  
                    <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                  </a>
                </li>
              </ul>
            </motion.nav>
          }
        </AnimatePresence>
      </header>
      <SearchBar open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>);

}