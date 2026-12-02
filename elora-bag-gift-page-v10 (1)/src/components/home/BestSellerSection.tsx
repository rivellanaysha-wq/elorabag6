import React from 'react';
import { products } from '../../data/products';
import { ProductGrid } from '../ProductGrid';
import { SectionHeading } from '../SectionHeading';

export function BestSellerSection() {
  const bestSellers = products.filter((p) => p.bestSeller && p.id !== 'p1').slice(0, 6);
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        title="Best Seller"
        description="Enam tas yang paling sering dipilih pelanggan Elora — sudah teruji untuk dipakai setiap hari."
        linkTo="/katalog?terlaris=1" />
      
      <div className="mt-10">
        <ProductGrid products={bestSellers} columns={3} />
      </div>
    </section>);

}