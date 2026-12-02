import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CheckIcon, HeartIcon, PackageIcon, RulerIcon, ShieldCheckIcon } from 'lucide-react';
import { useShop } from '../contexts/ShopContext';
import { IMG } from '../data/images';
import { products } from '../data/products';
import { needs } from '../data/categories';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ColorSwatches } from '../components/ColorSwatches';
import { GalleryItem, ProductGallery } from '../components/ProductGallery';
import { ProductGrid } from '../components/ProductGrid';
import { QuantityStepper } from '../components/QuantityStepper';
import { ReviewSection } from '../components/ReviewSection';
import { StarRating } from '../components/StarRating';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import type { ColorName } from '../types/product';
import { discountPercent, effectivePrice, formatDimensions, formatRupiah } from '../utils/format';
import { firstAvailableColor, getCategoryName, getProductBySlug, getVariant } from '../utils/products';
import { productInquiry } from '../utils/whatsapp';
import { NotFound } from './NotFound';

export function ProductDetail() {
  const { slug = '' } = useParams();
  const product = getProductBySlug(slug);
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted, selectAll } = useShop();
  const [color, setColor] = useState<ColorName>(product ? firstAvailableColor(product) : 'Black');
  const [qty, setQty] = useState(1);
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    if (product) {
      setColor(firstAvailableColor(product));
      setQty(1);
      setImgIndex(0);
    }
  }, [product]);

  const gallery = useMemo<GalleryItem[]>(() => {
    if (!product) return [];
    const others = product.colors.filter((c) => c.name !== color);
    return [
    { src: getVariant(product, color).image, label: `Tampak depan · ${color}` },
    ...others.map((c) => ({ src: c.image, label: `Tampak samping · ${c.name}` })),
    ...(product.extraGallery ?? [
    { src: IMG.interior, label: 'Bagian dalam (lining & saku)' },
    { src: IMG.detail, label: 'Detail bahan & aksesori' },
    { src: IMG.model, label: 'Saat dipakai (contoh ukuran)', fit: 'cover' as const }])];

  }, [product, color]);

  if (!product) return <NotFound />;

  const variant = getVariant(product, color);
  const wished = isWishlisted(product.id);
  const discount = discountPercent(product);
  const related = products.
  filter((p) => p.id !== product.id && (p.category === product.category || p.collections.some((c) => product.collections.includes(c)))).
  slice(0, 4);

  const chooseColor = (c: ColorName) => {
    setColor(c);
    setQty(1);
    setImgIndex(0);
  };

  const buyNow = () => {
    selectAll(false);
    if (addToCart(product.id, color, qty)) navigate('/checkout');
  };

  const specs: [string, string][] = [
  ['Dimensi (P × T × L)', formatDimensions(product)],
  ['Material', product.material],
  ['Berat', `±${product.weight} gram`],
  ['Kapasitas', product.capacity],
  ['Panjang tali', product.strapLength],
  ['Ukuran', product.size.charAt(0).toUpperCase() + product.size.slice(1)]];


  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <Breadcrumbs
        items={[
        { label: 'Home', to: '/' },
        { label: 'Katalog', to: '/katalog' },
        { label: getCategoryName(product.category), to: `/katalog/${product.category}` },
        { label: product.name }]
        } />
      

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ProductGallery items={gallery} index={imgIndex} onIndexChange={setImgIndex} alt={product.name} />
          <div className="mt-4 rounded-3xl bg-white p-4">
            <p className="text-xs font-semibold text-cocoa">Pilihan warna tersedia</p>
            <ul className="mt-3 flex gap-3">
              {product.colors.map((c) =>
              <li key={c.name}>
                  <button
                  type="button"
                  onClick={() => chooseColor(c.name)}
                  className={`block overflow-hidden rounded-2xl border-2 bg-cream ${c.name === color ? 'border-terracotta' : 'border-transparent hover:border-cocoa/20'}`}
                  aria-label={`Pilih warna ${c.name}`}>
                  
                    <img src={c.image} alt={`${product.name} ${c.name}`} className="h-20 w-20 object-contain sm:h-24 sm:w-24" />
                    <span className="block py-1 text-center text-xs">{c.name}</span>
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div>
          <Link to={`/katalog/${product.category}`} className="text-sm font-medium text-coral hover:text-terracotta">
            {getCategoryName(product.category)}
          </Link>
          <h1 className="mt-1 font-display text-4xl font-bold leading-tight text-cocoa sm:text-5xl">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
            <StarRating rating={product.rating} showValue />
            <a href="#ulasan" className="text-muted underline-offset-2 hover:text-terracotta hover:underline">
              {product.reviewCount} ulasan
            </a>
            <span className="text-muted">· {product.sold}+ terjual</span>
            {product.bestSeller && <span className="rounded-full bg-terracotta px-2.5 py-0.5 text-xs font-semibold text-white">Best Seller</span>}
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-bold text-terracotta">{formatRupiah(effectivePrice(product))}</span>
            {product.promoPrice &&
            <>
                <span className="text-lg text-muted line-through">{formatRupiah(product.price)}</span>
                <span className="rounded-full bg-coral px-2.5 py-1 text-xs font-bold text-cocoa">Hemat {discount}%</span>
              </>
            }
          </div>
          {product.promoPrice && <p className="mt-1 text-xs text-muted">Harga promo demo, periode 1–30 November 2026.</p>}

          <p className="mt-5 text-base leading-relaxed text-cocoa/85">{product.description}</p>

          <div className="mt-6 border-t border-cocoa/10 pt-6">
            <p className="text-sm font-semibold">
              Warna: <span className="font-normal text-cocoa/80">{color}</span>
            </p>
            <div className="mt-3">
              <ColorSwatches colors={product.colors} selected={color} onSelect={chooseColor} size="md" />
            </div>
            <p className={`mt-3 text-sm ${variant.stock === 0 ? 'font-semibold text-terracotta' : variant.stock <= 5 ? 'text-terracotta' : 'text-muted'}`}>
              {variant.stock === 0 ? 'Stok warna ini habis — pilih warna lain atau tanya admin.' : variant.stock <= 5 ? `Hampir habis! Sisa ${variant.stock} pcs` : `Stok tersedia: ${variant.stock} pcs`}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantityStepper value={qty} onChange={setQty} max={Math.max(variant.stock, 1)} size="md" />
            <button type="button" onClick={() => addToCart(product.id, color, qty)} disabled={variant.stock === 0} className="btn-outline flex-1 py-3.5">
              Tambah Keranjang
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={wished}
              aria-label={wished ? 'Hapus dari wishlist' : 'Tambah ke wishlist'}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-cocoa/15 bg-white text-terracotta hover:border-terracotta">
              
              <HeartIcon className={`h-5 w-5 ${wished ? 'fill-terracotta' : ''}`} />
            </button>
          </div>
          <button type="button" onClick={buyNow} disabled={variant.stock === 0} className="btn-primary mt-3 w-full py-4 text-base">
            Beli Sekarang
          </button>
          <a
            href={productInquiry(product, color)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#1F8A4C] py-3.5 text-sm font-semibold text-white hover:bg-[#18713D]">
            
            <WhatsAppIcon className="h-4 w-4" /> Tanya via WhatsApp
          </a>

          <ul className="mt-6 grid grid-cols-3 gap-2 text-center text-xs text-muted">
            <li className="flex flex-col items-center gap-1.5 rounded-2xl bg-white p-3"><ShieldCheckIcon className="h-5 w-5 text-terracotta" />Cek kualitas sebelum kirim</li>
            <li className="flex flex-col items-center gap-1.5 rounded-2xl bg-white p-3"><PackageIcon className="h-5 w-5 text-terracotta" />Packing aman + bubble wrap</li>
            <li className="flex flex-col items-center gap-1.5 rounded-2xl bg-white p-3"><RulerIcon className="h-5 w-5 text-terracotta" />Detail ukuran lengkap</li>
          </ul>

          <section className="mt-8" aria-labelledby="spec-title">
            <h2 id="spec-title" className="font-display text-2xl font-bold text-cocoa">Spesifikasi</h2>
            <dl className="mt-3 divide-y divide-cocoa/10 rounded-3xl bg-white px-5">
              {specs.map(([k, v]) =>
              <div key={k} className="grid grid-cols-[130px_1fr] gap-4 py-3 text-sm sm:grid-cols-[160px_1fr]">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-cocoa">{v}</dd>
                </div>
              )}
            </dl>
          </section>

          <section className="mt-8" aria-labelledby="fits-title">
            <h2 id="fits-title" className="font-display text-2xl font-bold text-cocoa">Contoh barang yang muat</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {product.fits.map((f) =>
              <li key={f} className="flex items-center gap-2 text-sm text-cocoa">
                  <CheckIcon className="h-4 w-4 shrink-0 text-terracotta" /> {f}
                </li>
              )}
            </ul>
            <p className="mt-4 text-sm text-muted">
              Cocok untuk:{' '}
              {product.needs.map((n, i) =>
              <React.Fragment key={n}>
                  {i > 0 && ', '}
                  <Link to={`/katalog?kebutuhan=${n}`} className="text-terracotta hover:underline">
                    {needs.find((x) => x.id === n)?.name}
                  </Link>
                </React.Fragment>
              )}
            </p>
          </section>
        </div>
      </div>

      <div className="mt-20">
        <ReviewSection product={product} />
      </div>

      {related.length > 0 &&
      <section className="mt-20" aria-labelledby="related-title">
          <h2 id="related-title" className="font-display text-4xl font-bold text-terracotta">Kamu mungkin juga suka</h2>
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </section>
      }
    </div>);

}