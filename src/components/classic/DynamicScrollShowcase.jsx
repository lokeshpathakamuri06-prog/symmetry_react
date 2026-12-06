import React, { useEffect, useRef } from 'react';
import { m, useMotionValue, useReducedMotion } from 'framer-motion';
import { useScrollRange } from '../../lib/motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import SmartImage from '../SmartImage';
import { useSiteText } from '../../context/PublicContentContext';

const DEFAULT_SHOWCASE_IMAGES = [
  '/images/projects/azure1.webp',
  '/images/projects/azure2.webp',
  '/images/projects/azure3.webp',
  '/images/projects/azure4.webp',
  '/images/projects/bali2.png',
  '/images/projects/bali1.webp',
];

export const DynamicScrollShowcase = () => {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const homeText = useSiteText('home');
  const showcaseImages = DEFAULT_SHOWCASE_IMAGES.map((fallback, index) => homeText[`showcaseImage${String(index + 1).padStart(2, '0')}`] || fallback);
  const scrollYProgress = useMotionValue(0);

  // Track both native and Lenis scrolling so the flythrough stays synced with the site scroller.
  useEffect(() => {
    const section = containerRef.current;
    if (!section) return undefined;

    const updateProgress = (lenisEvent) => {
      const scrollPosition = Number.isFinite(lenisEvent?.scroll) ? lenisEvent.scroll : window.scrollY;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const scrollDistance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (scrollPosition - sectionTop) / scrollDistance));
      scrollYProgress.set(progress);
    };

    const lenis = window.lenis;
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    lenis?.on('scroll', updateProgress);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      lenis?.off('scroll', updateProgress);
    };
  }, [scrollYProgress]);

  // No spring here: Lenis already smooths the wheel, and a spring on top makes the cards trail the scroll
  const smoothProgress = scrollYProgress;

  // Central Card Animations (Desktop)
  const centerScale = useScrollRange(smoothProgress, [0, 0.45, 0.9], [0.82, 1, 1.08]);
  const centerOpacity = useScrollRange(smoothProgress, [0, 0.15], [0.85, 1]);

  // Satellite Floating Cards - Fade in early, then drift outward in parallax (Desktop)
  const satelliteOpacity = useScrollRange(smoothProgress, [0, 0.15, 0.7, 0.95], [0.5, 1, 1, 0.2]);
  const satelliteScale = useScrollRange(smoothProgress, [0, 0.25], [0.8, 1]);

  // Left Cards Horizontal & Rotation Parallax Drift (Desktop)
  const leftX = useScrollRange(smoothProgress, [0.35, 0.85], [0, -220]);
  const leftYTop = useScrollRange(smoothProgress, [0, 0.85], [30, -50]);
  const leftYMid = useScrollRange(smoothProgress, [0, 0.85], [10, -10]);
  const leftYBottom = useScrollRange(smoothProgress, [0, 0.85], [-20, 60]);
  const leftRotate = useScrollRange(smoothProgress, [0.35, 0.85], [-2, -8]);

  // Right Cards Horizontal & Rotation Parallax Drift (Desktop)
  const rightX = useScrollRange(smoothProgress, [0.35, 0.85], [0, 220]);
  const rightYTop = useScrollRange(smoothProgress, [0, 0.85], [30, -50]);
  const rightYMid = useScrollRange(smoothProgress, [0, 0.85], [10, -10]);
  const rightYBottom = useScrollRange(smoothProgress, [0, 0.85], [-20, 60]);
  const rightRotate = useScrollRange(smoothProgress, [0.35, 0.85], [2, 8]);

  // Title fade & slide (Desktop)
  const titleY = useScrollRange(smoothProgress, [0, 0.3], [0, -25]);
  const titleOpacity = useScrollRange(smoothProgress, [0.65, 0.85], [1, 0.4]);

  // Bottom action bar reveal (Desktop)
  const actionOpacity = useScrollRange(smoothProgress, [0.45, 0.75], [0, 1]);
  const actionY = useScrollRange(smoothProgress, [0.45, 0.75], [25, 0]);

  // Satellite card data for Mobile View
  const mobileSatellites = [
    {
      id: '01',
      category: '01 • Portals',
      title: 'Roman Travertine',
      image: showcaseImages[0],
      side: 'left',
    },
    {
      id: '04',
      category: '04 • Quarries',
      title: 'Verona Bookmatch',
      image: showcaseImages[3],
      side: 'right',
    },
    {
      id: '02',
      category: '02 • Monoliths',
      title: 'Fluted Cavern Stone',
      image: showcaseImages[1],
      side: 'left',
    },
    {
      id: '05',
      category: '05 • Luminaires',
      title: 'Mouth-Blown Murano',
      image: showcaseImages[4],
      side: 'right',
    },
    {
      id: '03',
      category: '03 • Ergonomics',
      title: 'Cognac Saddle Leather',
      image: showcaseImages[2],
      side: 'left',
    },
    {
      id: '06',
      category: '06 • Landscape',
      title: 'Kiln-Dried Hardwood',
      image: showcaseImages[5],
      side: 'right',
    },
  ];

  return (
    <>
      {/* =========================================================================
          DESKTOP VERSION (Pinned Parallax Flythrough - md and up)
      ========================================================================= */}
      <section ref={containerRef} className="hidden md:block relative h-[240vh] sm:h-[260vh]">
        {/* Pinned Sticky Viewport Frame */}
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-6 sm:py-10 px-4 sm:px-6 lg:px-8 bg-[#0C1622] text-[#F5F1E8] border-y border-[#1E3447]/60">
          {/* Ambient Dark Luxury Glows */}
          {/* A soft radial gradient, not blur(140px): a huge blur inside the pinned frame repainted on every scroll frame */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-[radial-gradient(closest-side,rgba(54,101,107,0.1),transparent)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(54,101,107,0.08)_1px,transparent_1px)] [background-size:28px_28px] opacity-30 pointer-events-none" />

          {/* Section Header */}
          <m.div
            style={shouldReduceMotion ? {} : { y: titleY, opacity: titleOpacity }}
            className="relative z-20 text-center max-w-3xl mx-auto pt-4 shrink-0"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm uppercase tracking-[0.15em] text-[#BCA575] font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#36656B]" />
              <span>{homeText.showcaseKicker || 'Interactive Space Flythrough'}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal tracking-tight text-white leading-tight">
              {homeText.showcaseTitle || 'Curated Living, Expanded.'}
            </h2>

            <p className="mt-2 text-sm sm:text-base text-[#AEB7BE] font-light leading-relaxed max-w-lg mx-auto">
              {homeText.showcaseSubtitle || 'Keep scrolling to step inside one of our homes.'}
            </p>
          </m.div>

          {/* Interactive Kinetic Multi-Layer Gallery Stage */}
          <div className="relative flex-1 w-full max-w-7xl mx-auto flex items-center justify-center my-auto">
            {/* LEFT 3 SATELLITE CARDS */}
            <m.div
              style={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : {
                      x: leftX,
                      opacity: satelliteOpacity,
                      scale: satelliteScale,
                    }
              }
              className="absolute left-0 sm:left-4 md:left-8 lg:left-14 z-10 flex flex-col gap-5 pointer-events-auto"
            >
              {/* Top Left Card */}
              <m.div
                style={shouldReduceMotion ? {} : { y: leftYTop, rotate: leftRotate }}
                className="w-44 lg:w-56 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#132838] relative group"
              >
                <SmartImage src={showcaseImages[0]} alt="Roman Travertine" sizes="224px" className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 p-3 flex flex-col justify-between text-white">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#BCA575] font-medium">01 &bull; Portals</span>
                  <span className="text-xs font-serif leading-tight">Roman Travertine</span>
                </div>
              </m.div>

              {/* Mid Left Card */}
              <m.div
                style={shouldReduceMotion ? {} : { y: leftYMid }}
                className="w-48 lg:w-60 aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#132838] relative ml-6 group"
              >
                <SmartImage src={showcaseImages[1]} alt="Fluted Cavern Stone" sizes="240px" className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 p-3 flex flex-col justify-between text-white">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#BCA575] font-medium">02 &bull; Monoliths</span>
                  <span className="text-xs font-serif leading-tight">Fluted Cavern Stone</span>
                </div>
              </m.div>

              {/* Bottom Left Card */}
              <m.div
                style={shouldReduceMotion ? {} : { y: leftYBottom, rotate: leftRotate }}
                className="w-44 lg:w-56 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#132838] relative group"
              >
                <SmartImage src={showcaseImages[2]} alt="Cognac Saddle Leather" sizes="224px" className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 p-3 flex flex-col justify-between text-white">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#BCA575] font-medium">03 &bull; Ergonomics</span>
                  <span className="text-xs font-serif leading-tight">Cognac Saddle Leather</span>
                </div>
              </m.div>
            </m.div>

            {/* CENTER HERO FOCAL PAVILION */}
            <m.div
              style={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : {
                      scale: centerScale,
                      opacity: centerOpacity,
                    }
              }
              className="relative z-20 w-[90%] sm:w-[480px] md:w-[560px] lg:w-[640px] aspect-[16/10] rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.8)] border border-white/20 bg-[#07121C] group"
            >
              <SmartImage
                src="/images/projects/elegant.webp"
                alt="Modern villa with warm evening lighting and landscaped gardens"
                sizes="(min-width: 1024px) 640px, 90vw"
                className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#07121C]/90 via-transparent to-[#07121C]/30" />

              <div className="absolute top-5 left-5 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs uppercase tracking-[0.15em] font-medium bg-[#131E20]/85 text-[#F4F7F6] border border-white/15 shadow-md flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#36656B] animate-pulse" />
                  Featured Project
                </span>
              </div>

              <div className="absolute bottom-6 inset-x-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-xs sm:text-sm uppercase tracking-[0.15em] text-[#BCA575] font-semibold block mb-1">
                    {homeText.showcaseFeaturedKicker || 'Proddutur, Hyderabad • 2+ Acres'}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal leading-tight">
                    {homeText.showcaseFeaturedTitle || 'Azure Cove Luxury Villa'}
                  </h3>
                </div>

                <Link
                  to="/projects/jubilee-hills-glass-penthouse"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#36656B] text-[#07121C] text-xs uppercase tracking-[0.15em] font-semibold hover:bg-white transition-colors shrink-0 shadow-md"
                >
                  <span>{homeText.showcaseFeaturedCta || 'Explore Details'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </m.div>

            {/* RIGHT 3 SATELLITE CARDS */}
            <m.div
              style={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : {
                      x: rightX,
                      opacity: satelliteOpacity,
                      scale: satelliteScale,
                    }
              }
              className="absolute right-0 sm:right-4 md:right-8 lg:right-14 z-10 flex flex-col gap-5 pointer-events-auto"
            >
              {/* Top Right Card */}
              <m.div
                style={shouldReduceMotion ? {} : { y: rightYTop, rotate: rightRotate }}
                className="w-44 lg:w-56 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#132838] relative group"
              >
                <SmartImage src={showcaseImages[3]} alt="Verona Bookmatch" sizes="224px" className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 p-3 flex flex-col justify-between text-white">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#BCA575] font-medium">04 &bull; Quarries</span>
                  <span className="text-xs font-serif leading-tight">Verona Bookmatch</span>
                </div>
              </m.div>

              {/* Mid Right Card */}
              <m.div
                style={shouldReduceMotion ? {} : { y: rightYMid }}
                className="w-48 lg:w-60 aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#132838] relative mr-6 group"
              >
                <SmartImage src={showcaseImages[4]} alt="Mouth-Blown Murano" sizes="240px" className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 p-3 flex flex-col justify-between text-white">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#BCA575] font-medium">05 &bull; Luminaires</span>
                  <span className="text-xs font-serif leading-tight">Mouth-Blown Murano</span>
                </div>
              </m.div>

              {/* Bottom Right Card */}
              <m.div
                style={shouldReduceMotion ? {} : { y: rightYBottom, rotate: rightRotate }}
                className="w-44 lg:w-56 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#132838] relative group"
              >
                <SmartImage src={showcaseImages[5]} alt="Kiln-Dried Hardwood" sizes="224px" className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 p-3 flex flex-col justify-between text-white">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#BCA575] font-medium">06 &bull; Landscape</span>
                  <span className="text-xs font-serif leading-tight">Kiln-Dried Hardwood</span>
                </div>
              </m.div>
            </m.div>
          </div>

          {/* Bottom Navigation Strip */}
          <m.div
            style={shouldReduceMotion ? {} : { opacity: actionOpacity, y: actionY }}
            className="relative z-20 max-w-4xl mx-auto w-full pt-2 flex items-center justify-between text-xs sm:text-sm text-[#AEB7BE] border-t border-white/10"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-[#BCA575]">01 &mdash; 06</span>
              <span>Spatial Perspectives in Synchronized Parallax</span>
            </div>

            <div className="flex items-center gap-4 font-light">
              <span className="hidden sm:inline">Keep Scrolling To Unveil</span>
              <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                <m.div
                  style={{ scaleX: smoothProgress, transformOrigin: 'left' }}
                  className="w-full h-full bg-[#36656B]"
                />
              </div>
            </div>
          </m.div>
        </div>
      </section>

      {/* =========================================================================
          MOBILE VERSION (Scroll-triggered alternating left/right slide reveal - under md)
      ========================================================================= */}
      <section className="block md:hidden bg-[#0C1622] text-[#F5F1E8] py-12 px-4 border-y border-[#1E3447]/60 overflow-hidden">
        <div className="max-w-xl mx-auto space-y-8">
          {/* Mobile Header */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs uppercase tracking-[0.15em] text-[#BCA575] font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#36656B]" />
              <span>{homeText.showcaseKicker || 'Interactive Space Flythrough'}</span>
            </div>

            <h2 className="text-3xl font-serif font-normal tracking-tight text-white leading-tight">
              {homeText.showcaseTitle || 'Curated Living, Expanded.'}
            </h2>

            <p className="mt-2 text-xs text-[#AEB7BE] font-light leading-relaxed">
              {homeText.showcaseSubtitle || 'Keep scrolling to step inside one of our homes.'}
            </p>
          </div>

          {/* Central Main Project Card */}
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-[#07121C]">
            <SmartImage
              src="/images/projects/elegant.webp"
              alt="Modern villa with warm evening lighting and landscaped gardens"
              sizes="(min-width: 1024px) 640px, 90vw"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07121C]/90 via-transparent to-[#07121C]/30" />

            <div className="absolute top-3 left-3">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-[0.15em] font-medium bg-[#131E20]/85 text-[#F4F7F6] border border-white/15 shadow-sm flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#36656B] animate-pulse" />
                Featured Project
              </span>
            </div>

            <div className="absolute bottom-4 inset-x-4 flex items-end justify-between gap-2">
              <div>
                <span className="text-[10px] uppercase tracking-[0.15em] text-[#BCA575] font-semibold block">
                  {homeText.showcaseFeaturedKicker || 'Proddutur, Hyderabad • 2+ Acres'}
                </span>
                <h3 className="font-serif text-lg text-white font-normal leading-tight mt-0.5">
                  {homeText.showcaseFeaturedTitle || 'Azure Cove Luxury Villa'}
                </h3>
              </div>

              <Link
                to="/projects/jubilee-hills-glass-penthouse"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#36656B] text-[#07121C] text-[10px] uppercase tracking-[0.15em] font-semibold shadow-md"
              >
                <span>{homeText.showcaseFeaturedCta || 'Details'}</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* 6 Mobile Satellite Cards Grid with Alternating Scroll Reveal */}
          <div className="space-y-3 pt-2">
            <span className="text-xs uppercase tracking-[0.15em] text-[#BCA575] font-semibold block text-center mb-2">
              Spatial Perspectives
            </span>

            <div className="grid grid-cols-2 gap-3">
              {mobileSatellites.map((card, idx) => {
                const isLeft = card.side === 'left';
                return (
                  <m.div
                    key={card.id}
                    initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.55,
                      delay: shouldReduceMotion ? 0 : (idx % 2) * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-white/15 bg-[#132838] relative group"
                  >
                    <SmartImage src={card.image} alt="" sizes="224px" className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-2.5 flex flex-col justify-between text-white">
                      <span className="text-[9px] uppercase tracking-[0.15em] text-[#BCA575] font-medium">
                        {card.category}
                      </span>
                      <span className="text-[11px] font-serif leading-tight">
                        {card.title}
                      </span>
                    </div>
                  </m.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DynamicScrollShowcase;
