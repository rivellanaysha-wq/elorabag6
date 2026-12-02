import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { AccountDashboard } from '../components/account/AccountDashboard';
import { AuthForms } from '../components/account/AuthForms';
import { PageHeader } from '../components/PageHeader';

export function Account() {
  const { user } = useAuth();
  return (
    <div data-no-reveal>
      <PageHeader
        title={user ? `Halo, ${user.name.split(' ')[0]}` : 'Akun Saya'}
        description={user ? 'Kelola profil, pantau pesanan, dan lihat tas favoritmu.' : 'Masuk atau daftar untuk menyimpan riwayat pesanan dan wishlist.'}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Akun' }]} />
      
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">{user ? <AccountDashboard /> : <AuthForms />}</div>
    </div>);

}