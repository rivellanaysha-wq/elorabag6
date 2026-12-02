import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ClockIcon, CopyIcon, MapPinIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useShop } from '../contexts/ShopContext';
import { paymentMethods } from '../data/store';
import { OrderStatusBadge } from '../components/OrderStatusBadge';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { formatRupiah } from '../utils/format';
import { buildOrderMessage, waLink } from '../utils/whatsapp';
import { NotFound } from './NotFound';

export function OrderConfirmation() {
  const { id = '' } = useParams();
  const { orders, updateOrderStatus } = useShop();
  const order = orders.find((o) => o.id === id);
  if (!order) return <NotFound />;

  const method = paymentMethods.find((m) => m.id === order.paymentMethod)!;
  const message = buildOrderMessage(order);
  const c = order.customer;

  const confirmPaid = () => {
    updateOrderStatus(order.id, 'Menunggu Verifikasi');
    window.open(
      waLink(`Halo Elora Bag, saya sudah melakukan pembayaran untuk pesanan ${order.id} a.n. ${c.fullName} via ${method.name}. Berikut bukti transfernya:`),
      '_blank',
      'noopener'
    );
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="rounded-[2rem] bg-white p-6 sm:p-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm text-muted">Pesanan berhasil dibuat</p>
            <h1 className="mt-1 font-display text-4xl font-bold text-terracotta sm:text-5xl">Terima kasih, {c.fullName.split(' ')[0]}!</h1>
            <p className="mt-2 flex items-center gap-2 text-sm text-cocoa">
              No. pesanan <span className="font-bold">{order.id}</span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(order.id);
                  toast.success('Nomor pesanan disalin');
                }}
                className="rounded-full p-1 text-muted hover:text-terracotta"
                aria-label="Salin nomor pesanan">
                
                <CopyIcon className="h-4 w-4" />
              </button>
            </p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        <div className="mt-8 rounded-3xl border border-terracotta/20 bg-coral-soft/60 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-semibold text-cocoa">
            <ClockIcon className="h-5 w-5 text-terracotta" /> Langkah selanjutnya
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-cocoa/90">
            <li>Kirim detail pesanan ke admin lewat tombol WhatsApp di bawah.</li>
            <li>
              Admin akan mengonfirmasi <strong>ongkir</strong> dan mengirim{' '}
              {method.accountNumber ?
              <>
                  total akhir. Bayar ke {method.name}: <strong>{method.accountNumber}</strong> a.n. {method.accountName}.
                </> :

              <>nomor rekening / akun {method.name} resmi Elora Bag beserta total akhir.</>
              }
            </li>
            <li>Setelah membayar, kirim bukti transfer. Pesanan diproses setelah pembayaran <strong>diverifikasi admin</strong>.</li>
          </ol>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <a
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1F8A4C] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#18713D]">
              
              <WhatsAppIcon className="h-4 w-4" /> Kirim Pesanan ke WhatsApp
            </a>
            {order.status === 'Menunggu Pembayaran' &&
            <button type="button" onClick={confirmPaid} className="btn-outline flex-1">
                Saya sudah bayar — kirim bukti
              </button>
            }
          </div>
          {order.status === 'Menunggu Verifikasi' &&
          <p className="mt-3 text-sm text-cocoa">Bukti pembayaran menunggu verifikasi admin. Status akan diperbarui setelah dicek.</p>
          }
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <section aria-labelledby="items-title">
            <h2 id="items-title" className="font-display text-2xl font-bold">Rincian Produk</h2>
            <ul className="mt-3 divide-y divide-cocoa/10">
              {order.items.map((i, idx) =>
              <li key={idx} className="flex gap-3 py-3">
                  <img src={i.image} alt="" className="h-16 w-16 rounded-xl bg-cream object-contain" />
                  <div className="flex-1 text-sm">
                    <p className="font-semibold">{i.name}</p>
                    <p className="text-muted">
                      {i.color} · {i.qty} × {formatRupiah(i.unitPrice)}
                    </p>
                    {i.gift && <p className="text-xs text-terracotta">{i.gift.packageName} · untuk {i.gift.recipient}</p>}
                  </div>
                  <p className="text-sm font-semibold">{formatRupiah(i.unitPrice * i.qty)}</p>
                </li>
              )}
            </ul>
            <dl className="mt-3 space-y-1.5 border-t border-cocoa/10 pt-3 text-sm">
              <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{formatRupiah(order.summary.subtotalNormal + order.summary.giftExtras)}</dd></div>
              <div className="flex justify-between text-terracotta"><dt>Diskon</dt><dd>-{formatRupiah(order.summary.promoDiscount + order.summary.voucherDiscount)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Ongkir</dt><dd className="text-muted">Menunggu konfirmasi</dd></div>
              <div className="flex justify-between pt-1 text-base font-bold"><dt>Total</dt><dd className="text-terracotta">{formatRupiah(order.summary.total)}</dd></div>
            </dl>
          </section>
          <section aria-labelledby="ship-title" className="space-y-5 text-sm">
            <div>
              <h2 id="ship-title" className="font-display text-2xl font-bold">Pengiriman</h2>
              <p className="mt-3 flex gap-2 text-cocoa/90">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>
                  <strong>{c.fullName}</strong> ({c.whatsapp})<br />
                  {c.address}, Kel. {c.village}, Kec. {c.district}, {c.city}, {c.province} {c.postalCode}
                </span>
              </p>
              {c.notes && <p className="mt-2 text-muted">Catatan: {c.notes}</p>}
            </div>
            <div>
              <h3 className="font-semibold">Metode pembayaran</h3>
              <p className="mt-1 font-bold" style={{ color: method.brandColor }}>{method.name}</p>
            </div>
          </section>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-cocoa/10 pt-6 sm:flex-row">
          <Link to="/akun" className="btn-outline flex-1">Lihat Riwayat Pesanan</Link>
          <Link to="/katalog" className="btn-primary flex-1">Lanjut Belanja</Link>
        </div>
      </div>
    </div>);

}