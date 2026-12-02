import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { LockIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useShop } from '../contexts/ShopContext';
import { CheckoutForm } from '../components/CheckoutForm';
import { OrderSummary } from '../components/OrderSummary';
import { PageHeader } from '../components/PageHeader';
import { PaymentMethods } from '../components/PaymentMethods';
import { VoucherInput } from '../components/VoucherInput';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import type { CheckoutData, PaymentMethodId } from '../types/shop';
import { getProductById, getVariant } from '../utils/products';
import { CheckoutErrors, validateCheckout } from '../utils/validation';
import { waLink } from '../utils/whatsapp';

export function Checkout() {
  const { selectedItems, summary, placeOrder } = useShop();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState<CheckoutData>({
    fullName: user?.name ?? '',
    whatsapp: user?.phone ?? '',
    email: user?.email ?? '',
    address: '',
    province: '',
    city: '',
    district: '',
    village: '',
    postalCode: '',
    notes: ''
  });
  const [payment, setPayment] = useState<PaymentMethodId | null>(null);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const patch = (p: Partial<CheckoutData>) => {
    setData((d) => ({ ...d, ...p }));
    const keys = Object.keys(p) as (keyof CheckoutData)[];
    if (keys.some((k) => errors[k])) setErrors((e) => ({ ...e, ...Object.fromEntries(keys.map((k) => [k, undefined])) }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateCheckout(data);
    if (!payment) errs.payment = 'Pilih metode pembayaran.';
    const stockIssue = selectedItems.find((i) => {
      const p = getProductById(i.productId);
      return !p || getVariant(p, i.color).stock < i.qty;
    });
    if (stockIssue) {
      toast.error('Ada produk yang stoknya tidak mencukupi. Periksa kembali keranjangmu.');
      return;
    }
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast.error('Lengkapi data yang wajib diisi.');
      const first = Object.keys(errs)[0];
      document.getElementById(first === 'payment' ? 'payment-title' : `co-${first}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setSubmitting(true);
    const order = placeOrder(data, payment!, user?.email ?? null);
    if (order) navigate(`/pesanan/${order.id}`);else
    setSubmitting(false);
  };

  if (selectedItems.length === 0) {
    return (
      <div data-no-reveal>
        <PageHeader title="Checkout" crumbs={[{ label: 'Home', to: '/' }, { label: 'Keranjang', to: '/keranjang' }, { label: 'Checkout' }]} />
        <div className="mx-auto max-w-md px-4 py-16 text-center">
          <p className="font-display text-3xl font-semibold">Belum ada produk yang dipilih</p>
          <p className="mt-2 text-sm text-muted">Pilih produk di keranjang untuk melanjutkan checkout.</p>
          <Link to="/keranjang" className="btn-primary mt-6">Ke Keranjang</Link>
        </div>
      </div>);

  }

  return (
    <div data-no-reveal>
      <PageHeader title="Checkout" crumbs={[{ label: 'Home', to: '/' }, { label: 'Keranjang', to: '/keranjang' }, { label: 'Checkout' }]} />
      <form onSubmit={submit} noValidate className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_400px] lg:px-8">
        <div className="space-y-8 rounded-3xl bg-white p-5 sm:p-8">
          <CheckoutForm data={data} errors={errors} onChange={patch} />
          <section aria-labelledby="payment-title">
            <h2 id="payment-title" className="scroll-mt-28 font-display text-2xl font-bold text-cocoa">Metode Pembayaran</h2>
            <div className="mt-4">
              <PaymentMethods
                value={payment}
                onChange={(id) => {
                  setPayment(id);
                  setErrors((e) => ({ ...e, payment: undefined }));
                }}
                error={errors.payment} />
              
            </div>
          </section>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <OrderSummary summary={summary} items={selectedItems}>
            <VoucherInput />
            <button type="submit" disabled={submitting} className="btn-primary w-full py-4 text-base">
              <LockIcon className="h-4 w-4" /> Buat Pesanan
            </button>
            <p className="text-center text-xs text-muted">
              Dengan membuat pesanan kamu menyetujui{' '}
              <Link to="/kebijakan/syarat" className="underline hover:text-terracotta">syarat & ketentuan</Link>.
            </p>
            <a
              href={waLink('Halo Elora Bag, saya butuh bantuan saat checkout.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-[#1F8A4C] hover:underline">
              
              <WhatsAppIcon className="h-4 w-4" /> Bantuan checkout via WhatsApp
            </a>
          </OrderSummary>
        </div>
      </form>
    </div>);

}