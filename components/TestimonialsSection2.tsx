import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { TESTIMONIALS_DATA, type TestimonialItem } from '../lib/testimonials';

const AUTHOR_IMAGES: Record<string, string> = {
  rohit: 'https://images.pexels.com/photos/7580966/pexels-photo-7580966.jpeg?auto=compress&cs=tinysrgb&w=900',
  rahul: 'https://images.pexels.com/photos/7580912/pexels-photo-7580912.jpeg?auto=compress&cs=tinysrgb&w=900',
  priya: 'https://images.pexels.com/photos/7581115/pexels-photo-7581115.jpeg?auto=compress&cs=tinysrgb&w=900',
};

export const TestimonialsSection2: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [paused, setPaused] = useState(false);
  const transitionTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const changeTestimonial = (nextIdx: number, forcedDir?: 'next' | 'prev') => {
    if (nextIdx === activeIndex || isExiting) return;

    // Determine slide direction
    const calculatedDir =
      forcedDir ||
      (nextIdx > activeIndex
        ? activeIndex === 0 && nextIdx === TESTIMONIALS_DATA.length - 1
          ? 'prev'
          : 'next'
        : activeIndex === TESTIMONIALS_DATA.length - 1 && nextIdx === 0
        ? 'next'
        : 'prev');

    setDirection(calculatedDir);
    setActiveIndex(nextIdx);
    setIsExiting(true);

    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
    }

    // Smooth exit phase -> mount new content with smooth entrance keyframe
    transitionTimerRef.current = setTimeout(() => {
      setDisplayIndex(nextIdx);
      setIsExiting(false);
    }, 220);
  };

  const handlePrev = () => {
    const prevIdx = activeIndex === 0 ? TESTIMONIALS_DATA.length - 1 : activeIndex - 1;
    changeTestimonial(prevIdx, 'prev');
  };

  const handleNext = () => {
    const nextIdx = activeIndex === TESTIMONIALS_DATA.length - 1 ? 0 : activeIndex + 1;
    changeTestimonial(nextIdx, 'next');
  };

  // Auto-advance every 6s; paused on hover/focus, and the timer restarts
  // whenever the slide changes (including manual navigation).
  const handleNextRef = useRef(handleNext);
  useEffect(() => {
    handleNextRef.current = handleNext;
  });

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => handleNextRef.current(), 6000);
    return () => window.clearInterval(id);
  }, [paused, activeIndex]);

  const current = TESTIMONIALS_DATA[displayIndex];

  return (
    <section id="journal" className="py-24 sm:py-32 lg:py-36 bg-[#808080] relative overflow-hidden" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {/* Subtle ambient luxury glows */}

       <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-32 top-10 h-[380px] w-[380px] rounded-full border border-[#081726]/[0.2]" />
        <div className="absolute -left-12 top-40 h-[180px] w-[180px] rounded-full border border-[#8a6a35]/15" />
        <div className="absolute bottom-[-24%] left-[18%] h-[560px] w-[560px] rounded-full border border-[#081726]/[0.12]" />
        <div className="absolute right-[-14%] top-1/2 h-[780px] w-[780px] -translate-y-1/2 rounded-full bg-[#c8c8c8]/70 blur-[100px]" />
        <div className="absolute left-[-8%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-white/10 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#c8c8c8]/40 to-transparent" />
      </div>
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#fba500]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[450px] h-[450px] bg-white/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header styled identically to PackagesSection header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            {/* Gold Kicker */}
            <div className="flex items-center gap-3 mb-3.5">
              <span className="w-8 h-[1px] bg-[#fba500]" />
              <span className="text-[10px] sm:text-[11px] tracking-[0.28em] font-semibold text-[#fba500] uppercase font-sans">
                Client Voices
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.08]">
              What Our <span className="italic font-normal text-[#fba500]">Guests Say</span>
            </h2>
          </div>

          {/* Right Description matching PackagesSection */}
          <div className="max-w-sm md:text-right">
            <p className="text-xs sm:text-[13px] font-sans text-white/80 font-light leading-relaxed">
              Stories of transcendence, seamless choreography, and lifelong memories from our private clients.
            </p>
          </div>
        </div>

        {/* Editorial Testimonials Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Large Editorial Quote & Author Kicker with smooth transition */}
          <div className="lg:col-span-7 flex flex-col justify-between min-h-[220px] sm:min-h-[200px] lg:min-h-[240px]">
            <div
              className={`transition-all duration-200 ease-in-out ${
                isExiting
                  ? direction === 'next'
                    ? 'opacity-0 -translate-y-3 blur-[2px]'
                    : 'opacity-0 translate-y-3 blur-[2px]'
                  : direction === 'next'
                  ? 'animate-testimonial-next'
                  : 'animate-testimonial-prev'
              }`}
              key={`${displayIndex}-${isExiting ? 'exit' : 'enter'}`}
            >
              {/* Large Serif Italic Quote */}
              <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] leading-[1.38] text-white tracking-tight font-normal">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              {/* Author & Role Kicker */}
              <div className="flex items-center flex-wrap gap-3 sm:gap-4 mt-8 sm:mt-12">
                <span className="text-xs sm:text-[13px] tracking-[0.26em] font-bold text-white uppercase font-sans">
                  {current.author}
                </span>
                <span className="w-8 sm:w-10 h-[1px] bg-white/35" />
                <span className="text-[10px] sm:text-[11px] tracking-[0.22em] text-white/75 font-sans font-medium uppercase">
                  {current.role}
                </span>
                {current.destination && (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#fba500]/70 hidden sm:inline-block" />
                    <span className="text-[10px] sm:text-[11px] tracking-[0.16em] text-white/60 font-sans hidden sm:inline-block">
                      {current.destination}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Author Portrait, Interactive Client Names & Arrows */}
          <div className="lg:col-span-5 flex flex-col gap-7 sm:gap-8">
            {/* Active author portrait */}
            <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:ml-auto lg:mr-0 lg:max-w-[360px] xl:max-w-[400px]">
              <div
                className="absolute -inset-3 rounded-t-full rounded-b-3xl border border-[#fba500]/30"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl bg-white/10 shadow-[0_35px_70px_-35px_rgba(0,0,0,0.55)]">
                {TESTIMONIALS_DATA.map((item, index) => (
                  <img
                    key={item.id}
                    src={AUTHOR_IMAGES[item.id]}
                    alt={`Portrait of ${item.name}`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                      index === displayIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.04]'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#fba500]">
                    {current.author}
                  </p>
                  {current.destination && (
                    <p className="mt-1 font-serif text-base text-white/95 sm:text-lg">
                      {current.destination}
                    </p>
                  )}
                </div>
              </div>
              {/* <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#fba500] text-[10px] font-bold text-[#081726] shadow-lg">
                0{displayIndex + 1}
              </span> */}
            </div>

            {/* Interactive Names Row matching the screenshot design */}
            <div className="flex items-center justify-between sm:justify-start lg:justify-end gap-6 sm:gap-8 lg:gap-10 overflow-x-auto pb-2 scrollbar-none">
              {TESTIMONIALS_DATA.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => changeTestimonial(index)}
                    className={`font-serif italic transition-all duration-300 relative py-1 cursor-pointer select-none text-left group ${
                      isActive
                        ? 'text-2xl sm:text-3xl text-white font-semibold scale-105'
                        : 'text-xl sm:text-2xl text-white/60 hover:text-white/90 font-normal hover:scale-100'
                    }`}
                    aria-label={`View testimonial by ${item.name}`}
                  >
                    <span className="transition-colors duration-300">{item.name}</span>
                    <span
                      className={`block h-[1.5px] bg-[#fba500] mt-1 transition-all duration-300 ease-out origin-left ${
                        isActive ? 'w-full opacity-100 scale-x-100' : 'w-full opacity-0 scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Subtle Prev/Next Navigation Controls */}
            {/* <div className="flex items-center gap-2 pt-2 border-t border-white/25 lg:border-t-0">
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-8 h-8 rounded-full border border-white/35 hover:border-[#fba500] text-white/80 hover:text-white flex items-center justify-center transition-all cursor-pointer hover:bg-white/15 active:scale-90"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-sans text-white/70 tracking-widest px-2 select-none tabular-nums">
                0{activeIndex + 1} / 0{TESTIMONIALS_DATA.length}
              </span>
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-8 h-8 rounded-full border border-white/35 hover:border-[#fba500] text-white/80 hover:text-white flex items-center justify-center transition-all cursor-pointer hover:bg-white/15 active:scale-90"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

