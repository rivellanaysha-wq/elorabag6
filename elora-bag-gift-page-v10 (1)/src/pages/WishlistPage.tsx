import React from 'react';
import { useShop } from '../contexts/ShopContext';
import { PageHeader } from '../components/PageHeader';
import { Wishlist } from '../components/Wishlist';

export function WishlistPage() {
  const { wishlist } = useShop();
  return (
    <div data-no-reveal>
      <PageHeader
        title="Wishlist"
        description={`${wishlist.length} tas favorit tersimpan. Temukan Favoritmu, Kembali untuk Cerita Berikutnya.`}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />
      
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Wishlist />
      </div>
    </div>);

}