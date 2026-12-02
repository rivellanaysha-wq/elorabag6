import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { RecommendationSection } from '../components/RecommendationSection';

export function FindMatch() {
  return (
    <div>
      <PageHeader
        title="Find Your Perfect Match."
        description="Saran tas berdasarkan tinggi badan, preferensi ukuran, dan gaya favoritmu. Setiap tubuh indah — rekomendasi ini hanya membantu memilih proporsi yang terasa nyaman untukmu."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Find Your Perfect Match' }]} />
      
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <RecommendationSection />
      </div>
    </div>);

}