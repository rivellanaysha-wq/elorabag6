import React from 'react';
import { provinces } from '../data/provinces';
import type { CheckoutData } from '../types/shop';
import type { CheckoutErrors } from '../utils/validation';

interface CheckoutFormProps {
  data: CheckoutData;
  errors: CheckoutErrors;
  onChange: (patch: Partial<CheckoutData>) => void;
}

interface FieldProps {
  id: keyof CheckoutData;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

function Field({ id, label, required, error, className = '', children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={`co-${id}`} className="text-sm font-medium text-cocoa">
        {label} {required && <span className="text-terracotta">*</span>}
      </label>
      <div className="mt-1.5">{children}</div>
      {error &&
      <p id={`co-${id}-error`} className="mt-1 text-xs text-terracotta">
          {error}
        </p>
      }
    </div>);

}

export function CheckoutForm({ data, errors, onChange }: CheckoutFormProps) {
  const input = (id: keyof CheckoutData, props: React.InputHTMLAttributes<HTMLInputElement> = {}) =>
  <input
    id={`co-${id}`}
    name={id}
    value={data[id]}
    onChange={(e) => onChange({ [id]: e.target.value })}
    aria-invalid={!!errors[id]}
    aria-describedby={errors[id] ? `co-${id}-error` : undefined}
    className={`input-field ${errors[id] ? 'border-terracotta' : ''}`}
    {...props} />;



  return (
    <div className="space-y-8">
      <section aria-labelledby="buyer-title">
        <h2 id="buyer-title" className="font-display text-2xl font-bold text-cocoa">Data Pembeli</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field id="fullName" label="Nama lengkap" required error={errors.fullName} className="sm:col-span-2">
            {input('fullName', { autoComplete: 'name', placeholder: 'Nama sesuai penerima paket' })}
          </Field>
          <Field id="whatsapp" label="Nomor WhatsApp" required error={errors.whatsapp}>
            {input('whatsapp', { inputMode: 'tel', autoComplete: 'tel', placeholder: '0812xxxxxxxx' })}
          </Field>
          <Field id="email" label="Email" required error={errors.email}>
            {input('email', { type: 'email', autoComplete: 'email', placeholder: 'nama@email.com' })}
          </Field>
        </div>
      </section>

      <section aria-labelledby="address-title">
        <h2 id="address-title" className="font-display text-2xl font-bold text-cocoa">Alamat Pengiriman</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field id="address" label="Alamat lengkap" required error={errors.address} className="sm:col-span-2">
            <textarea
              id="co-address"
              rows={2}
              value={data.address}
              onChange={(e) => onChange({ address: e.target.value })}
              aria-invalid={!!errors.address}
              placeholder="Nama jalan, nomor rumah, RT/RW, patokan"
              className={`input-field resize-none ${errors.address ? 'border-terracotta' : ''}`} />
            
          </Field>
          <Field id="province" label="Provinsi" required error={errors.province}>
            <select
              id="co-province"
              value={data.province}
              onChange={(e) => onChange({ province: e.target.value })}
              aria-invalid={!!errors.province}
              className={`input-field ${errors.province ? 'border-terracotta' : ''}`}>
              
              <option value="">Pilih provinsi</option>
              {provinces.map((p) =>
              <option key={p}>{p}</option>
              )}
            </select>
          </Field>
          <Field id="city" label="Kota/Kabupaten" required error={errors.city}>
            {input('city', { placeholder: 'Contoh: Kota Madiun' })}
          </Field>
          <Field id="district" label="Kecamatan" required error={errors.district}>
            {input('district')}
          </Field>
          <Field id="village" label="Kelurahan/Desa" required error={errors.village}>
            {input('village')}
          </Field>
          <Field id="postalCode" label="Kode pos" required error={errors.postalCode}>
            {input('postalCode', { inputMode: 'numeric', maxLength: 5, autoComplete: 'postal-code' })}
          </Field>
          <Field id="notes" label="Catatan (opsional)" className="sm:col-span-2">
            {input('notes', { placeholder: 'Contoh: titip di pos satpam' })}
          </Field>
        </div>
      </section>
    </div>);

}