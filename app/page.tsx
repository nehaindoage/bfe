'use client';

import React from 'react';
import { useSite } from '../components/SiteProvider';
import { HeroSection } from '../components/HeroSection';
import { TravelInspirationSection } from '../components/TravelInspirationSection';
import { PackagesSection } from '../components/PackagesSection';
import { ExpertPicksSection } from '../components/ExpertPicksSection';
import { DestinationStoriesSection } from '../components/DestinationStoriesSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FavoritesSection } from '../components/FavoritesSection';
import { FaqSection } from '../components/FaqSection';
import { JourneyInspirationSection } from '../components/JourneyInspirationSection';
import { CuratedBannerSection } from '../components/CuratedBannerSection';
import { scrollTo } from '../lib/lenis';
import { HeroSection2 } from '@/components/HeroSection2';
import { TestimonialsSection2 } from '@/components/TestimonialsSection2';
import { FavoritesSection2 } from '@/components/FavoritesSection2';
import { TravelInspirationSection2 } from '@/components/TravelInspirationSection2';
import { PackagesSection2 } from '@/components/PackagesSection2';
import { ExpertPicksSection2 } from '@/components/ExpertPicksSection2';
import { DestinationStoriesSection2 } from '@/components/DestinationStoriesSection2';
import { FaqSection2 } from '@/components/FaqSection2';
import { JourneyInspirationSection2 } from '@/components/JourneyInspirationSection2';
import { CuratedBannerSection2 } from '@/components/CuratedBannerSection2';

export default function HomePage() {
  const { goPlan, openPackage } = useSite();

  const handleScrollToNext = () => {
    const target = document.getElementById('inspiration');
    if (target) scrollTo(target, { offset: -80 });
  };

  return (
    <>
      {/* 1. Hero Section */}
      {/* <HeroSection onScrollToNext={handleScrollToNext} /> */}

      <HeroSection2 onScrollToNext={handleScrollToNext} />

      {/* 2. More Travel Inspiration — travel experiences */}
      {/* <TravelInspirationSection onDiscover={goPlan} /> */}
      <TravelInspirationSection2 onDiscover={goPlan} />

      {/* 3. Continue Exploring — sample journeys */}
      {/* <PackagesSection onSelectPackage={openPackage} /> */}
      <PackagesSection2 onSelectPackage={openPackage} />

      {/* 4. Expert Picks to Inspire You — destination tiles */}
      {/* <ExpertPicksSection onExplore={goPlan} /> */}
      <ExpertPicksSection2 onExplore={goPlan} />

      {/* 5. More Travel Inspiration — editor's notebook */}
      {/* <DestinationStoriesSection onRead={goPlan} /> */}
      <DestinationStoriesSection2 onRead={goPlan} />

      {/* 6. What Our Guests Say */}
      {/* <TestimonialsSection /> */}

      <TestimonialsSection2 /> 

      {/* 7. Some of Our Favorites */}
      {/* <FavoritesSection onSelectPackage={openPackage} /> */}

      <FavoritesSection2 onSelectPackage={openPackage} /> 

      {/* 8. Travel Planning FAQs with category tabs */}
      <div id="faqs">
        {/* <FaqSection /> */}
        <FaqSection2 />
      </div>

      {/* 9. Your Journey Inspiration — image gallery */}
      {/* <JourneyInspirationSection onViewMore={goPlan} /> */}
      <JourneyInspirationSection2 onViewMore={goPlan} />

      {/* 10. Final Consultation CTA */}
      {/* <CuratedBannerSection onStartPlanning={goPlan} /> */}
      <CuratedBannerSection2 onStartPlanning={goPlan} />
    </>
  );
}
export const instant = false;