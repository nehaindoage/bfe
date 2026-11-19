import React from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { scrollTo } from '../lib/lenis';

interface HeroSectionProps {
  onScrollToNext?: () => void;
  onOpenPlanner?: () => void;
}

export const HeroSection2: React.FC<HeroSectionProps> = ({
  onScrollToNext,
  onOpenPlanner,
}) => {
  const handleScrollDown = () => {
    if (onScrollToNext) {
      onScrollToNext();
      return;
    }
    const nextSection =
      document.getElementById('inspiration') || document.getElementById('destinations');
    if (nextSection) {
      scrollTo(nextSection, { offset: -80 });
    }
  };

  const ctaClassName =
    'group inline-flex items-center gap-2.5  bg-[#081726] px-6 py-3.5 sm:px-7 sm:py-4 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#f3e2c0] shadow-[0_14px_30px_-16px_rgba(8,23,38,0.7)] transition-all duration-300 hover:bg-[#0d2436] hover:shadow-[0_18px_34px_-14px_rgba(8,23,38,0.8)]';

  const ctaContent = (
    <>
      <span>Start Planning</span>
      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#ededed]"
    >
      <style>{`
        @keyframes hero2-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes hero2-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes hero2-kenburns {
          0% { transform: scale(1.04); }
          100% { transform: scale(1.13); }
        }
        .hero2-orbit {
          animation: hero2-orbit 44s linear infinite;
          transform-origin: 50% 50%;
        }
        .hero2-float {
          animation: hero2-float 7s ease-in-out infinite;
        }
        .hero2-image {
          animation: hero2-kenburns 22s ease-in-out infinite alternate;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero2-orbit,
          .hero2-float,
          .hero2-image {
            animation: none;
          }
        }
      `}</style>

      {/* Quiet, tonal background detail */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-32 top-10 h-[380px] w-[380px] rounded-full border border-[#081726]/[0.07]" />
        <div className="absolute -left-12 top-40 h-[180px] w-[180px] rounded-full border border-[#8a6a35]/15" />
        <div className="absolute bottom-[-24%] left-[18%] h-[560px] w-[560px] rounded-full border border-[#081726]/[0.05]" />
        <div className="absolute right-[-14%] top-1/2 h-[780px] w-[780px] -translate-y-1/2 rounded-full bg-[#c8c8c8]/70 blur-[100px]" />
        <div className="absolute left-[-8%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-white/10 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#c8c8c8]/40 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[640px] w-full max-w-7xl items-center px-5 pb-10 pt-24 sm:min-h-[760px] sm:px-8 sm:pb-16 sm:pt-32 lg:min-h-screen lg:px-14 lg:pb-20 lg:pt-36">
        <div className="grid w-full grid-cols-1 items-center gap-6 sm:gap-14 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-8 xl:gap-12">
          {/* Editorial copy */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-3.5">
              <span className="h-px w-9 bg-[#081726]/35" aria-hidden="true" />
              <span style={{ fontWeight: 800 }} className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.32em] text-[#081726]/60">
                Private &amp; tailor-made travel
              </span>
            </div>

            <h1 className="mt-6 font-serif text-[2.2rem] font-normal leading-[1.3] tracking-[-0.035em] text-[#081726] sm:text-6xl lg:text-7xl xl:text-[3.2rem]">
              <span className="block text-balance">Bespoke Journeys.</span>
              <span className="mt-1 block text-balance italic font-light text-[#fba500]">
                Beyond Expectations.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-sm font-light leading-[1.85] text-[#36404a] sm:text-[15px]">
              We design private journeys around the way you love to travel — the pace, the
              places and the small details that make a trip feel entirely yours.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5">
              {onOpenPlanner ? (
                <button type="button" onClick={onOpenPlanner} className={ctaClassName}>
                  {ctaContent}
                </button>
              ) : (
                <Link href="/enquiry" className={ctaClassName}>
                  {ctaContent}
                </Link>
              )}

              <button
                type="button"
                onClick={handleScrollDown}
                className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#081726]/60 transition-colors hover:text-[#081726] cursor-pointer"
              >
                {/* <span className="flex h-9 w-9 items-center justify-center  border border-[#081726]/20 bg-white/20 backdrop-blur-sm transition-colors duration-300 group-hover:border-[#081726]/50 group-hover:bg-white/45">
                  <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                </span> */}
                <span>Explore Below</span>
              </button>
            </div>

            <div className="mt-10 hidden flex-wrap items-center gap-x-5 gap-y-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#081726]/50 sm:flex">
              <span>Tailor-made</span>
              <span className="h-1 w-1 rounded-full bg-[#8a6a35]/60" aria-hidden="true" />
              <span>Privately guided</span>
              <span className="h-1 w-1 rounded-full bg-[#8a6a35]/60" aria-hidden="true" />
              <span>Worldwide</span>
            </div>
          </div>

          {/* Circular media */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative aspect-square w-[224px] sm:w-[370px] lg:w-[430px] xl:w-[500px]">
              <div
                className="absolute -inset-6 rounded-full bg-[#081726]/[0.07] blur-2xl sm:-inset-8"
                aria-hidden="true"
              />

              <svg
                className="hero2-orbit absolute inset-0 h-full w-full"
                viewBox="0 0 200 200"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="hero2-ring"
                    d="M 100,100 m -94,0 a 94,94 0 1,1 188,0 a 94,94 0 1,1 -188,0"
                  />
                </defs>
                <text
                  className="fill-[#081726]/55"
                  style={{ fontSize: '5.2px', letterSpacing: '2.8px', fontWeight: 600 }}
                >
                  <textPath href="#hero2-ring">
                    BESPOKE JOURNEYS · MADE AROUND YOU · BEYOND FOREVER EARTH ·
                  </textPath>
                </text>
              </svg>

              <div
                className="absolute inset-[4.5%] rounded-full border border-[#8a6a35]/40"
                aria-hidden="true"
              />

              <div className="absolute inset-[7%] overflow-hidden rounded-full bg-[#081726] shadow-[0_50px_90px_-45px_rgba(8,23,38,0.75)] ring-1 ring-[#081726]/10">
                <img
                  src="/frames/ezgif-frame-001.jpg"
                  alt="A private plane flying over a turquoise island"
                  className="hero2-image h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04101b]/60 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-[26%] px-6 text-center sm:bottom-[20%] sm:px-10">
                  <p className="hidden text-[8px] uppercase tracking-[0.3em] text-white/65 sm:block">
                    The world, made personal
                  </p>
                  <p className="font-serif text-base leading-snug text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:mt-1.5 sm:text-xl lg:text-2xl">
                    Begin somewhere extraordinary.
                  </p>
                </div>
              </div>

              <div className="hero2-float absolute -left-3 top-[10%] flex items-center gap-2.5 rounded-full border border-white/60 bg-[#f8f6f1]/95 px-3.5 py-2.5 shadow-[0_20px_40px_-20px_rgba(8,23,38,0.5)] backdrop-blur-sm sm:-left-6 sm:px-5 sm:py-3">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fba500] opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#fba500]" />
                </span>
                <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#081726] sm:text-[10px]">
                  Tailor-made, always
                </span>
              </div>

              <span
                className="absolute right-[3%] top-[12%] h-3 w-3 rounded-full border border-[#8a6a35]/60 bg-[#d3d3d3]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
