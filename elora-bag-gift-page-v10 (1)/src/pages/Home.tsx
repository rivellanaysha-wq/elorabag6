import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { BenefitsSection } from '../components/home/BenefitsSection';
import { BestSellerSection } from '../components/home/BestSellerSection';
import { PromoSection } from '../components/home/PromoSection';
import { CollectionsSection } from '../components/home/CollectionsSection';
import { SizeGuideSection } from '../components/home/SizeGuideSection';
import { ReviewsHighlight } from '../components/home/ReviewsHighlight';
import { NewsletterSection } from '../components/home/NewsletterSection';
import { FaqSection } from '../components/home/FaqSection';

export function Home() {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <BestSellerSection />
      <PromoSection />
      <CollectionsSection />
      <SizeGuideSection />
      <ReviewsHighlight />
      <NewsletterSection />
      <FaqSection />
    </>);

}