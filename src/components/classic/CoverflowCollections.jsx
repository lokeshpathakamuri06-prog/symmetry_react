import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { m, useInView } from 'framer-motion';
import { useCollections } from '../../context/PublicContentContext';
import SmartImage from '../SmartImage';

// Cards are the admin "Collections" marked Featured that have a cover image, in admin order
const toCard = (c, i) => ({
  id: c.id,
  number: String(i + 1).padStart(2, '0'),
  categoryNumber: [String(i + 1).padStart(2, '0'), c.label?.toUpperCase()].filter(Boolean).join(' — '),
  title: c.title,
  subtitle: c.subtitle,
  image: c.image,
  link: c.link || '/shop',
});

export const CoverflowCollections = () => {
  const items = useCollections().items.filter((c) => c.featured && c.image).map(toCard);

  const [selected, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const resumeTimer = useRef(null);
  const sectionRef = useRef(null);
  // Off screen the carousel stops, so it never animates five 3D cards while you scroll another section
  const inView = useInView(sectionRef, { margin: '100px 0px' });
  const total = items.length;
  const activeIndex = total ? selected % total : 0;

  // Auto-scroll / Auto-advance interval
  useEffect(() => {
    if (isPaused || !inView || total < 2) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);

    return () => clearInterval(timer);
  }, [isPaused, inView, total]);

  useEffect(() => () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);

  if (!total) return null;

  const pauseForInteraction = () => {
    setIsPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setIsPaused(false), 7000);
  };

  const handlePrev = () => {
    pauseForInteraction();
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    pauseForInteraction();
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-4 sm:py-6 px-4 sm:px-6 lg:px-8 overflow-hidden"
      onMouseEnter={() => {
        if (resumeTimer.current) clearTimeout(resumeTimer.current);
        setIsPaused(true);
      }}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Clean Center Heading & Short Headline Above Cards */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="text-xs sm:text-sm uppercase tracking-[0.15em] text-[#36656B] dark:text-[#BCA575] font-semibold block mb-2.5">
            Our Featured Collection
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#131E20] dark:text-[#F5F1E8] tracking-tight leading-tight">
            Designs That Inspire Living
          </h2>
          <p className="mt-3 text-base sm:text-lg md:text-xl text-[#4F6467] dark:text-[#AEB7BE] font-light leading-relaxed max-w-xl mx-auto">
            Curated furniture pieces for modern spaces, crafted to last.
          </p>
        </div>

        {/* 3D Coverflow Perspective Stage */}
        <div className="relative h-[480px] sm:h-[540px] md:h-[600px] flex items-center justify-center [perspective:1400px]">
          {/* Circular Left Navigation Arrow */}
          <button
            onClick={handlePrev}
            aria-label="Previous card"
            className="absolute left-2 sm:left-6 md:left-10 z-40 w-12 h-12 rounded-full bg-white/95 dark:bg-[#0D1C29]/95 text-[#131E20] dark:text-[#F5F1E8] shadow-xl border border-[#D1DCDE]/70 dark:border-[#1E3447] flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Circular Right Navigation Arrow */}
          <button
            onClick={handleNext}
            aria-label="Next card"
            className="absolute right-2 sm:right-6 md:right-10 z-40 w-12 h-12 rounded-full bg-white/95 dark:bg-[#0D1C29]/95 text-[#131E20] dark:text-[#F5F1E8] shadow-xl border border-[#D1DCDE]/70 dark:border-[#1E3447] flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Cards Container */}
          <div className="relative w-full h-full flex items-center justify-center">
            {items.map((item, index) => {
              // Calculate circular offset relative to activeIndex
              let offset = index - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 2;

              if (!isVisible) return null;

              // 3D perspective positioning
              const xTranslate = offset * 230; // horizontal separation
              const zTranslate = -Math.abs(offset) * 110; // depth pushback
              const yRotate = offset > 0 ? -22 : offset < 0 ? 22 : 0; // 3D perspective angle
              const scale = 1 - Math.abs(offset) * 0.12; // perspective scale
              const zIndex = 30 - Math.abs(offset) * 5; // stacking order
              const opacity = isCenter ? 1 : 0.88;

              return (
                <m.div
                  key={item.id}
                  onClick={() => {
                    pauseForInteraction();
                    setActiveIndex(index);
                  }}
                  animate={{
                    x: xTranslate,
                    z: zTranslate,
                    rotateY: yRotate,
                    scale: scale,
                    opacity: opacity,
                  }}
                  transition={{
                    duration: 1.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    zIndex: zIndex,
                    transformStyle: 'preserve-3d',
                  }}
                  className={`absolute w-[290px] sm:w-[350px] md:w-[400px] h-[440px] sm:h-[500px] md:h-[560px] rounded-[32px] overflow-hidden cursor-pointer select-none ${
                    isCenter
                      ? 'shadow-[0_3px_10px_rgba(19,30,32,0.06),0_18px_42px_rgba(19,30,32,0.18),0_2px_4px_rgba(19,30,32,0.05)] dark:shadow-[0_5px_18px_rgba(0,0,0,0.32),0_24px_54px_rgba(0,0,0,0.3)] ring-1 ring-black/5 border border-white/25'
                      : 'shadow-[0_2px_8px_rgba(19,30,32,0.035),0_14px_34px_rgba(19,30,32,0.1)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.22),0_18px_38px_rgba(0,0,0,0.2)] border border-white/45'
                  }`}
                >
                  {/* Card Image */}
                  <SmartImage
                    src={item.image}
                    sizes="(min-width: 768px) 400px, (min-width: 640px) 350px, 290px"
                    alt={item.title}
                    className={`w-full h-full object-cover pointer-events-none transition-[filter] duration-700 ${isCenter ? '' : 'brightness-[0.92] saturate-[0.78]'}`}
                  />

                  {/* Fade side cards while keeping their full image visible. */}
                  {!isCenter ? (
                    <div
                      className="absolute inset-0 z-10 pointer-events-none rounded-[32px] border border-white/30 shadow-inner bg-gradient-to-b from-white/25 via-white/10 to-black/15"
                    />
                  ) : (
                    /* Active Center Card Gradient Overlay */
                    <div className="absolute inset-0 z-10 transition-opacity duration-500 bg-gradient-to-t from-black/80 via-black/25 to-black/30 pointer-events-none" />
                  )}

                  {/* Card Content Top: Category Number, Title, Subtitle */}
                  <div className="absolute top-7 inset-x-7 text-white pointer-events-none z-20">
                    <span className="text-xs sm:text-sm uppercase tracking-[0.15em] text-[#A7C3C6] font-semibold block mb-2">
                      {item.categoryNumber}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-white/90 mt-1.5 font-light leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Card Bottom: Centered "VIEW PRODUCT →" Pill Button */}
                  <div className="absolute bottom-7 inset-x-0 flex items-center justify-center px-6 z-20">
                    <Link
                      to={item.link}
                      onClick={(e) => {
                        if (!isCenter) {
                          e.preventDefault();
                          pauseForInteraction();
                          setActiveIndex(index);
                        }
                      }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/95 dark:bg-[#07121C]/95 text-[#131E20] dark:text-[#F5F1E8] text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] shadow-lg hover:bg-[#36656B] hover:text-white dark:hover:bg-[#BCA575] dark:hover:text-[#07121C] transition-colors"
                    >
                      <span>View Product</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>

        {/* Clean Center Pagination Numbers with Active Indicator */}
        <div className="mt-8 sm:mt-12 pt-6 border-t border-[#D1DCDE]/50 dark:border-[#1E3447] flex items-center justify-center gap-6 sm:gap-8 font-mono text-sm sm:text-base">
          {items.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={item.id}
              onClick={() => {
                pauseForInteraction();
                setActiveIndex(idx);
              }}
                className={`relative py-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#131E20] dark:text-[#F5F1E8] font-bold'
                    : 'text-[#4F6467]/60 dark:text-[#AEB7BE]/60 hover:text-[#131E20]'
                }`}
              >
                <span>{item.number}</span>
                {isActive && (
                  <m.span
                    layoutId="activeCoverflowDot"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#131E20] dark:bg-[#BCA575] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoverflowCollections;
