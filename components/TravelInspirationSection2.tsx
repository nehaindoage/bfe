import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { findTravelItinerary } from '../lib/travel';
import type { TravelItinerary } from '../lib/travel';

// Slugs of the journeys to show here, in display order — pick from TRAVEL_ITINERARIES in lib/travel.ts.
const TRAVEL_SLUGS = [
  'new-zealand',
  'classic-japan-tokyo-to-hiroshima',
  'egypt', 
];

const FEATURED_TRAVEL = TRAVEL_SLUGS.map((slug) => findTravelItinerary(slug)).filter(
  (itinerary): itinerary is TravelItinerary => itinerary !== null
);

export const TravelInspirationSection2: React.FC = () => {
  return (
    <section
      id="inspiration"
      className="py-24 sm:py-28 lg:py-32 bg-[#686868] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching PackagesSection header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3.5">
              <span className="w-8 h-[1px] bg-[#ffd166]" />
              <span className="text-[10px] sm:text-[11px] tracking-[0.28em] font-semibold text-[#ffd166] uppercase font-sans">
                Signature Experiences
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.08]">
              Moments{' '}
              <span className="italic font-normal text-[#ffd166]">Worth the Journey</span>
            </h2>
          </div>

          <div className="max-w-sm md:text-right">
            <p className="text-xs sm:text-[13px] font-sans text-white/90 font-light leading-relaxed">
              Signature experiences our specialists craft between the milestones — moments that become the story of the trip.
            </p>
          </div>
        </div>

        {/* Tall full-image experience cards with overlay text */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {FEATURED_TRAVEL.map((trip) => (
            <Link
              key={trip.slug}
              href={`/luxury-travel/${trip.slug}`}
              className="group relative block text-left overflow-hidden h-[440px] sm:h-[480px] bg-stone-900 border border-white/15 hover:border-[#ffd166]/60 cursor-pointer transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd166] focus-visible:border-[#ffd166]"
              aria-label={`Discover: ${trip.title}`}
            >
              <img
                src={trip.heroImage}
                alt={trip.heroAlt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5" />

              {/* Top tag */}
              <span className="absolute top-5 left-5 px-3.5 py-1.5  bg-black/35 backdrop-blur-md border border-white/25 text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-white font-semibold font-sans">
                {trip.eyebrow}
              </span>

              {/* Bottom overlay copy */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <h3 className="font-serif text-2xl sm:text-[28px] text-white tracking-tight leading-snug mb-3">
                  {trip.title}
                </h3>
                <p className="text-sm text-stone-200/90 font-light leading-relaxed mb-5 max-w-xs line-clamp-3">
                  {trip.overview[0]}
                </p>
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-[#ffd166] font-sans">
                  Discover
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
