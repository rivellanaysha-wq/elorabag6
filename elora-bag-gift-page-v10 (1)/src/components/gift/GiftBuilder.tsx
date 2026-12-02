import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { GiftIcon } from 'lucide-react';
import { useShop } from '../../contexts/ShopContext';
import { cardDesigns, wrapOptions } from '../../data/gifts';
import { products } from '../../data/products';
import type { ColorName } from '../../types/product';
import type { GiftWrap } from '../../types/shop';
import { effectivePrice, formatRupiah } from '../../utils/format';
import { firstAvailableColor, getProductById, getVariant } from '../../utils/products';
import { ColorSwatches } from '../ColorSwatches';

export interface GiftPreset {
  productId: string;
  wrap: GiftWrap;
  packageName: string;
  nonce: number;
}

const MAX_MESSAGE = 200;

export function GiftBuilder({ preset }: {preset: GiftPreset | null;}) {
  const { addToCart } = useShop();
  const [productId, setProductId] = useState('p12');
  const [color, setColor] = useState<ColorName>(firstAvailableColor(getProductById('p12')!));
  const [wrap, setWrap] = useState<GiftWrap>('box');
  const [packageName, setPackageName] = useState('Custom Gift');
  const [cardDesign, setCardDesign] = useState(cardDesigns[0].id);
  const [recipient, setRecipient] = useState('');
  const [sender, setSender] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!preset) return;
    const p = getProductById(preset.productId);
    if (!p) return;
    setProductId(p.id);
    setColor(firstAvailableColor(p));
    setWrap(preset.wrap);
    setPackageName(preset.packageName);
  }, [preset]);

  const product = getProductById(productId)!;
  const variant = getVariant(product, color);
  const wrapPrice = wrapOptions.find((w) => w.id === wrap)!.price;
  const total = effectivePrice(product) + wrapPrice;
  const design = cardDesigns.find((d) => d.id === cardDesign)!;
  const giftProducts = useMemo(() => products.filter((p) => p.collections.includes('gift') || p.id === productId), [productId]);

  const changeProduct = (id: string) => {
    const p = getProductById(id)!;
    setProductId(id);
    setColor(firstAvailableColor(p));
    setPackageName('Custom Gift');
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!recipient.trim()) errs.recipient = 'Nama penerima wajib diisi.';
    if (!sender.trim()) errs.sender = 'Nama pengirim wajib diisi.';
    if (!message.trim()) errs.message = 'Tulis pesan untuk kartu ucapan.';
    setErrors(errs);
    if (Object.keys(errs).length) return toast.error('Lengkapi kartu ucapan terlebih dahulu.');
    const ok = addToCart(product.id, color, 1, {
      packageName,
      recipient: recipient.trim(),
      sender: sender.trim(),
      message: message.trim(),
      cardDesign: design.name,
      wrap,
      extraPrice: wrapPrice
    });
    if (ok) {
      setRecipient('');
      setSender('');
      setMessage('');
    }
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-8 rounded-[2rem] bg-white p-5 sm:p-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
      <div className="space-y-6">
        <div>
          <label htmlFor="gift-product" className="text-sm font-semibold">1. Tas pilihan</label>
          <select id="gift-product" value={productId} onChange={(e) => changeProduct(e.target.value)} className="input-field mt-2">
            {giftProducts.map((p) =>
            <option key={p.id} value={p.id}>
                {p.name} — {formatRupiah(effectivePrice(p))}
              </option>
            )}
          </select>
          <div className="mt-3 flex items-center gap-4">
            <img src={variant.image} alt={`${product.name} ${color}`} className="h-24 w-24 rounded-2xl bg-cream object-contain" />
            <div>
              <p className="text-sm text-muted">Warna: <span className="text-cocoa">{color}</span></p>
              <div className="mt-2">
                <ColorSwatches colors={product.colors} selected={color} onSelect={setColor} size="md" />
              </div>
            </div>
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold">2. Kemasan hadiah</legend>
          <div className="mt-2 space-y-2">
            {wrapOptions.map((w) =>
            <label
              key={w.id}
              className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 ${wrap === w.id ? 'border-terracotta bg-coral-soft/40' : 'border-cocoa/10'}`}>
              
                <input type="radio" name="wrap" checked={wrap === w.id} onChange={() => setWrap(w.id)} className="accent-terracotta" />
                <span className="flex-1">
                  <span className="block text-sm font-medium">{w.name}</span>
                  <span className="block text-xs text-muted">{w.description}</span>
                </span>
                <span className="text-sm font-semibold">{w.price ? `+${formatRupiah(w.price)}` : 'Gratis'}</span>
              </label>
            )}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold">3. Desain kartu ucapan (gratis)</legend>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {cardDesigns.map((d) =>
            <button
              key={d.id}
              type="button"
              onClick={() => setCardDesign(d.id)}
              aria-pressed={cardDesign === d.id}
              className={`rounded-xl border-2 p-1 ${cardDesign === d.id ? 'border-terracotta' : 'border-transparent'}`}>
              
                <span className="flex aspect-[4/3] items-end rounded-lg p-1.5" style={{ backgroundColor: d.bg }}>
                  <span className="h-1 w-6 rounded-full" style={{ backgroundColor: d.accent }} />
                </span>
                <span className="mt-1 block truncate text-[11px]">{d.name}</span>
              </button>
            )}
          </div>
        </fieldset>
      </div>

      <div className="space-y-5">
        <p className="text-sm font-semibold">4. Kartu ucapan & catatan personal</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="g-recipient" className="text-sm">Nama penerima</label>
            <input id="g-recipient" value={recipient} onChange={(e) => setRecipient(e.target.value)} className="input-field mt-1" />
            {errors.recipient && <p className="mt-1 text-xs text-terracotta">{errors.recipient}</p>}
          </div>
          <div>
            <label htmlFor="g-sender" className="text-sm">Nama pengirim</label>
            <input id="g-sender" value={sender} onChange={(e) => setSender(e.target.value)} className="input-field mt-1" />
            {errors.sender && <p className="mt-1 text-xs text-terracotta">{errors.sender}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="g-message" className="text-sm">Pesan</label>
          <textarea
            id="g-message"
            rows={3}
            maxLength={MAX_MESSAGE}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Selamat ulang tahun! Semoga tas ini menemani setiap ceritamu."
            className="input-field mt-1 resize-none" />
          
          <div className="mt-1 flex justify-between text-xs">
            <span className="text-terracotta">{errors.message}</span>
            <span className="text-muted">{message.length}/{MAX_MESSAGE}</span>
          </div>
        </div>

        <div className="rounded-2xl p-6 shadow-soft" style={{ backgroundColor: design.bg, color: design.fg }} aria-label="Pratinjau kartu ucapan">
          <p className="font-display text-sm italic" style={{ color: design.accent }}>Untuk</p>
          <p className="font-display text-2xl font-bold">{recipient || 'Nama penerima'}</p>
          <p className="mt-3 min-h-[3rem] text-sm leading-relaxed opacity-90">{message || 'Pesan personalmu akan tampil di sini.'}</p>
          <p className="mt-3 text-right font-display text-lg italic">— {sender || 'Nama pengirim'}</p>
        </div>

        <div className="rounded-2xl bg-cream p-4 text-sm">
          <p className="font-semibold">{packageName}</p>
          <dl className="mt-2 space-y-1">
            <div className="flex justify-between"><dt className="text-muted">{product.name} ({color})</dt><dd>{formatRupiah(effectivePrice(product))}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">{wrapOptions.find((w) => w.id === wrap)!.name}</dt><dd>{wrapPrice ? formatRupiah(wrapPrice) : 'Gratis'}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Kartu ucapan</dt><dd>Gratis</dd></div>
            <div className="flex justify-between border-t border-cocoa/10 pt-2 text-base font-bold"><dt>Total paket</dt><dd className="text-terracotta">{formatRupiah(total)}</dd></div>
          </dl>
        </div>
        <button type="submit" disabled={variant.stock === 0} className="btn-primary w-full py-3.5">
          <GiftIcon className="h-4 w-4" /> Tambah Paket Hadiah ke Keranjang
        </button>
        {variant.stock === 0 && <p className="text-center text-xs text-terracotta">Warna ini sedang habis.</p>}
      </div>
    </form>);

}