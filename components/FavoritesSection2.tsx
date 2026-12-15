import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { findTravelItinerary } from '../lib/travel';
import type { TravelItinerary } from '../lib/travel';

// Slugs of the journeys to feature here, in display order — pick from TRAVEL_ITINERARIES in lib/travel.ts.
// The image alternates sides: first item image-left, second image-right, and so on.
const FAVORITES_SLUGS = [
  'the-best-of-the-five-stan-tour',
  'bali',
];

const FAVORITE_JOURNEYS = FAVORITES_SLUGS.map((slug) => findTravelItinerary(slug)).filter(
  (itinerary): itinerary is TravelItinerary => itinerary !== null
);

export const FavoritesSection2: React.FC = () => {
  return (
    <section
      id="favorites"
      className="py-24 sm:py-28 lg:py-32 bg-[#686868] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching PackagesSection header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-24">
          <div>
            <div className="flex items-center gap-3 mb-3.5">
              <span className="w-8 h-[1px] bg-[#ffd166]" />
              <span className="text-[10px] sm:text-[11px] tracking-[0.28em] font-semibold text-[#ffd166] uppercase font-sans">
                Guest Favorites
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.08]">
              Some of Our <span className="italic font-normal text-[#ffd166]">Favorites</span>
            </h2>
          </div>

          <div className="max-w-sm md:text-right">
            <p className="text-xs sm:text-[13px] font-sans text-white/90 font-light leading-relaxed">
              The journeys our guests ask for again and again — each one a starting point you can reshape entirely.
            </p>
          </div>
        </div>

        {/* Overlapping editorial collage features */}
        <div className="space-y-24 sm:space-y-32">
          {FAVORITE_JOURNEYS.map((trip, index) => {
            const imageFirst = index % 2 === 0;

            const imageBlock = (
              <div className={`relative md:w-[62%] ${imageFirst ? '' : 'md:order-2'}`}>
                <div className="relative h-[280px] sm:h-[400px] lg:h-[480px] overflow-hidden bg-stone-900 border border-white/15 shadow-xl shadow-black/30">
                  <img
                    src={trip.heroImage}
                    alt={trip.heroAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              </div>
            );

            const textCard = (
              <div
                className={`relative z-20 bg-[#fba500] border border-black/10 shadow-2xl shadow-black/30 p-6 sm:p-9 -mt-10 sm:-mt-12 md:mt-0 md:mx-0 md:w-[45%] ${
                  imageFirst ? 'md:-ml-24 lg:-ml-32' : 'md:-mr-24 lg:-mr-32 md:order-1'
                }`}
              >
                <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] tracking-[0.24em] uppercase font-semibold text-[#081726] font-sans mb-4">
                  <span className="w-5 h-[1px] bg-[#081726]" />
                  {trip.eyebrow}
                </span>

                <h3 className="font-serif text-2xl sm:text-3xl lg:text-[34px] text-[#081726] tracking-tight leading-[1.2] mb-4">
                  {trip.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#081726]/75 font-light leading-relaxed mb-7 line-clamp-4">
                  {trip.overview[0]}
                </p>

                <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-[#081726] font-sans">
                  Find Out More
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            );

            return (
              <Link
                key={trip.slug}
                href={`/luxury-travel/${trip.slug}`}
                className="group block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd166]"
                aria-label={`Find out more about ${trip.title}`}
              >
                <div className="relative px-4 sm:px-6 md:px-0 md:flex md:items-center">
                  {imageFirst ? (
                    <>
                      {imageBlock}
                      {textCard}
                    </>
                  ) : (
                    <>
                      {textCard}
                      {imageBlock}
                    </>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
