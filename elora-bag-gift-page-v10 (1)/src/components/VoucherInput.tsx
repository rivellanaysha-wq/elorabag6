import React, { useState } from 'react';
import { TicketIcon, XIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useShop } from '../contexts/ShopContext';
import { vouchers } from '../data/vouchers';
import { checkVoucher, TODAY } from '../utils/cart';

export function VoucherInput() {
  const { voucherCode, applyVoucher, removeVoucher, summary, selectedItems } = useShop();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const applyCode = (raw: string) => {
    if (!raw.trim()) return setError('Masukkan kode voucher.');
    if (!selectedItems.length) return setError('Pilih produk terlebih dahulu.');
    const res = applyVoucher(raw);
    if (res.valid) {
      setError('');
      setCode('');
      toast.success(res.message);
    } else setError(res.message);
  };

  const hasGift = selectedItems.some((i) => !!i.gift);
  const availableVouchers = vouchers.filter((v) => TODAY <= v.validUntil);

  if (voucherCode) {
    return (
      <div data-no-reveal className={`rounded-2xl border px-4 py-3 text-sm ${summary.voucherValid ? 'border-terracotta/30 bg-coral-soft' : 'border-cocoa/15 bg-cream'}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-semibold text-terracotta">
            <TicketIcon className="h-4 w-4" /> {voucherCode}
          </span>
          <button type="button" onClick={removeVoucher} className="rounded-full p-1 text-muted hover:text-terracotta" aria-label="Hapus voucher">
            <XIcon className="h-4 w-4" />
          </button>
        </div>
        <p className={`mt-1 text-xs ${summary.voucherValid ? 'text-cocoa' : 'text-terracotta'}`}>{summary.voucherMessage}</p>
      </div>);

  }

  return (
    <div data-no-reveal>
      <label htmlFor="voucher" className="text-sm font-semibold text-cocoa">
        Kode voucher
      </label>
      <div className="mt-1.5 flex gap-2">
        <input
          id="voucher"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              applyCode(code);
            }
          }}
          placeholder="Contoh: ELORA10"
          className="input-field py-2.5 uppercase"
          aria-invalid={!!error} />
        
        <button
          type="button"
          onClick={() => applyCode(code)}
          className="shrink-0 rounded-xl bg-cocoa px-4 text-sm font-semibold text-white hover:bg-cocoa/90">
          Pakai
        </button>
      </div>
      {error && <p className="mt-1.5 text-xs text-terracotta">{error}</p>}

      <p className="mt-3 text-xs font-semibold text-cocoa">Voucher tersedia — klik untuk memakai</p>
      <ul className="mt-1.5 space-y-2">
        {availableVouchers.map((v) => {
          const check = checkVoucher(v.code, summary.subtotal, hasGift);
          const usable = check.valid && selectedItems.length > 0;
          return (
            <li key={v.code}>
              <button
                type="button"
                onClick={() => applyCode(v.code)}
                disabled={!selectedItems.length}
                className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs disabled:cursor-not-allowed ${
                usable ? 'border-terracotta/40 bg-coral-soft hover:border-terracotta' : 'border-cocoa/15 bg-cream opacity-80 hover:border-cocoa/30'}`}
                style={{ transition: 'border-color 150ms ease-out' }}>
                <TicketIcon className={`mt-0.5 h-4 w-4 shrink-0 ${usable ? 'text-terracotta' : 'text-muted'}`} />
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-sm font-bold text-terracotta">{v.code}</span>
                  <span className="block text-cocoa/80">{v.label}</span>
                  {!check.valid && selectedItems.length > 0 && <span className="mt-0.5 block text-muted">{check.message}</span>}
                </span>
              </button>
            </li>);

        })}
      </ul>
    </div>);

}
