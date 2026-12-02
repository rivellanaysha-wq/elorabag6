import React from 'react';
import { CheckCircle2Icon, LandmarkIcon, WalletIcon } from 'lucide-react';
import { paymentMethods } from '../data/store';
import type { PaymentMethodId } from '../types/shop';

interface PaymentMethodsProps {
  value: PaymentMethodId | null;
  onChange: (id: PaymentMethodId) => void;
  error?: string;
}

export function PaymentMethods({ value, onChange, error }: PaymentMethodsProps) {
  const groups = [
  { type: 'bank' as const, title: 'Transfer Bank', icon: LandmarkIcon },
  { type: 'ewallet' as const, title: 'E-Wallet', icon: WalletIcon }];

  return (
    <div>
      {groups.map(({ type, title, icon: Icon }) =>
      <div key={type} className="mt-4 first:mt-0">
          <p className="flex items-center gap-2 text-sm font-semibold text-cocoa">
            <Icon className="h-4 w-4 text-terracotta" /> {title}
          </p>
          <div role="radiogroup" aria-label={title} className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {paymentMethods.
          filter((m) => m.type === type).
          map((m) => {
            const active = value === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onChange(m.id)}
                className={`relative flex h-20 flex-col items-center justify-center gap-1 rounded-2xl border-2 bg-white px-2 ${
                active ? 'border-terracotta' : 'border-cocoa/10 hover:border-cocoa/30'}`
                }
                style={{ transition: 'border-color 150ms ease-out' }}>
                
                    <span className="text-lg font-extrabold tracking-tight" style={{ color: m.brandColor }}>
                      {m.short}
                    </span>
                    <span className="text-[11px] text-muted">{m.name}</span>
                    {active && <CheckCircle2Icon className="absolute right-2 top-2 h-4 w-4 text-terracotta" />}
                  </button>);

          })}
          </div>
        </div>
      )}
      {error && <p className="mt-2 text-sm text-terracotta">{error}</p>}
      <p className="mt-3 rounded-2xl bg-cream px-4 py-3 text-xs leading-relaxed text-cocoa/80">
        Belum ada payment gateway. Setelah pesanan dibuat, admin Elora akan mengirim nomor rekening / e-wallet resmi beserta total + ongkir via WhatsApp. Pesanan diproses setelah pembayaran diverifikasi.
      </p>
    </div>);

}