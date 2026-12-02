import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon, LogOutIcon, PackageIcon, UserIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../contexts/AuthContext';
import { useShop } from '../../contexts/ShopContext';
import { formatDate, formatRupiah } from '../../utils/format';
import { isPhone } from '../../utils/validation';
import { OrderStatusBadge } from '../OrderStatusBadge';
import { Wishlist } from '../Wishlist';

type Tab = 'orders' | 'profile' | 'wishlist';

const statusSteps = ['Menunggu Pembayaran', 'Menunggu Verifikasi', 'Diproses', 'Dikirim', 'Selesai'] as const;

export function AccountDashboard() {
  const { user, logout, updateProfile } = useAuth();
  const { orders, wishlist } = useShop();
  const [tab, setTab] = useState<Tab>('orders');
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [error, setError] = useState('');

  if (!user) return null;
  const myOrders = orders.filter((o) => o.userEmail === user.email || o.customer.email.toLowerCase() === user.email);

  const saveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3) return setError('Nama minimal 3 karakter.');
    if (!isPhone(phone)) return setError('Nomor WhatsApp tidak valid.');
    setError('');
    updateProfile({ name: name.trim(), phone: phone.trim() });
    toast.success('Profil diperbarui');
  };

  const tabs: {id: Tab;label: string;icon: typeof UserIcon;count?: number;}[] = [
  { id: 'orders', label: 'Riwayat Pesanan', icon: PackageIcon, count: myOrders.length },
  { id: 'profile', label: 'Profil', icon: UserIcon },
  { id: 'wishlist', label: 'Wishlist', icon: HeartIcon, count: wishlist.length }];


  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside className="space-y-4">
        <div className="rounded-3xl bg-white p-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-terracotta font-display text-2xl font-bold text-white">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <p className="mt-3 font-semibold">{user.name}</p>
          <p className="truncate text-sm text-muted">{user.email}</p>
          <p className="mt-1 text-xs text-muted">Bergabung {formatDate(user.createdAt)}</p>
        </div>
        <nav className="flex gap-2 overflow-x-auto rounded-3xl bg-white p-2 lg:flex-col" aria-label="Menu akun">
          {tabs.map(({ id, label, icon: Icon, count }) =>
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            aria-current={tab === id}
            className={`flex shrink-0 items-center gap-3 whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-medium ${tab === id ? 'bg-coral-soft text-terracotta' : 'text-cocoa hover:bg-cream'}`}>
            
              <Icon className="h-4 w-4" /> {label}
              {count !== undefined && <span className="ml-auto text-xs text-muted">{count}</span>}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              logout();
              toast('Kamu telah keluar');
            }}
            className="flex shrink-0 items-center gap-3 whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-medium text-cocoa hover:bg-cream">
            
            <LogOutIcon className="h-4 w-4" /> Logout
          </button>
        </nav>
      </aside>

      <div>
        {tab === 'orders' &&
        <section aria-labelledby="orders-title">
            <h2 id="orders-title" className="font-display text-3xl font-bold text-cocoa">Riwayat & Status Pesanan</h2>
            {myOrders.length === 0 ?
          <div className="mt-6 rounded-3xl bg-white px-6 py-12 text-center">
                <p className="text-sm text-muted">Belum ada pesanan dengan email ini.</p>
                <Link to="/katalog" className="btn-primary mt-4">Mulai Belanja</Link>
              </div> :

          <ul className="mt-6 space-y-4">
                {myOrders.map((o) => {
              const step = statusSteps.indexOf(o.status);
              return (
                <li key={o.id} className="rounded-3xl bg-white p-5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold">{o.id}</p>
                          <p className="text-xs text-muted">{formatDate(o.createdAt)} · {o.items.reduce((s, i) => s + i.qty, 0)} item</p>
                        </div>
                        <OrderStatusBadge status={o.status} />
                      </div>
                      <div className="mt-4 flex gap-2 overflow-x-auto">
                        {o.items.map((i, idx) =>
                    <img key={idx} src={i.image} alt={i.name} title={`${i.name} (${i.color})`} className="h-14 w-14 shrink-0 rounded-xl bg-cream object-contain" />
                    )}
                      </div>
                      <ol className="mt-4 grid grid-cols-5 gap-1" aria-label="Progres pesanan">
                        {statusSteps.map((s, i) =>
                    <li key={s} className="text-center">
                            <span className={`block h-1.5 rounded-full ${i <= step ? 'bg-terracotta' : 'bg-cocoa/10'}`} />
                            <span className={`mt-1 hidden text-[10px] sm:block ${i <= step ? 'text-cocoa' : 'text-muted'}`}>{s}</span>
                          </li>
                    )}
                      </ol>
                      <div className="mt-4 flex items-center justify-between border-t border-cocoa/10 pt-3">
                        <p className="text-sm">Total <span className="font-bold text-terracotta">{formatRupiah(o.summary.total)}</span> <span className="text-xs text-muted">+ ongkir</span></p>
                        <Link to={`/pesanan/${o.id}`} className="text-sm font-semibold text-terracotta hover:underline">Detail</Link>
                      </div>
                    </li>);

            })}
              </ul>
          }
          </section>
        }

        {tab === 'profile' &&
        <form onSubmit={saveProfile} noValidate className="rounded-3xl bg-white p-6 sm:p-8">
            <h2 className="font-display text-3xl font-bold text-cocoa">Profil</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pf-name" className="text-sm font-medium">Nama</label>
                <input id="pf-name" value={name} onChange={(e) => setName(e.target.value)} className="input-field mt-1" />
              </div>
              <div>
                <label htmlFor="pf-phone" className="text-sm font-medium">Nomor WhatsApp</label>
                <input id="pf-phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-field mt-1" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="pf-email" className="text-sm font-medium">Email</label>
                <input id="pf-email" value={user.email} disabled className="input-field mt-1 opacity-60" />
              </div>
            </div>
            {error && <p className="mt-3 text-sm text-terracotta">{error}</p>}
            <button type="submit" className="btn-primary mt-6">Simpan Perubahan</button>
          </form>
        }

        {tab === 'wishlist' &&
        <section>
            <h2 className="mb-6 font-display text-3xl font-bold text-cocoa">Wishlist</h2>
            <Wishlist />
          </section>
        }
      </div>
    </div>);

}