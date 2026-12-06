import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SmartImage from './SmartImage';
import { useCategories } from '../context/PublicContentContext';

const FALLBACK = '/images/hero/stock-shop-1280.webp';

const CategoryCard = ({ category, index, onHover }) => (
  <m.li
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.65, delay: Math.min(index % 4, 3) * 0.06 }}
    className="flex w-[150px] shrink-0 snap-center justify-center sm:w-[190px] lg:w-[210px]"
    onMouseEnter={onHover}
  >
    <Link
      to={`/shop/${category.slug}`}
      className="group flex w-full flex-col items-center text-center focus-visible:outline-offset-4"
      aria-label={`Explore ${category.name}`}
    >
      <div className="relative mb-2 h-[150px] w-[150px] shrink-0 rounded-full border border-[#cbdadd] bg-white p-[7px] shadow-sm sm:h-[190px] sm:w-[190px] lg:h-[210px] lg:w-[210px]">
        <div className="h-full w-full overflow-hidden rounded-full bg-[#f3eee9]">
          <SmartImage
            src={category.image || FALLBACK}
            alt={`${category.name} collection`}
            sizes="220px"
            onError={(event) => { event.currentTarget.src = FALLBACK; }}
            className="h-full w-full object-cover"
          />
        </div>
        <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#d3dfe1] bg-white px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-accent shadow-sm sm:text-[11px]">
          {category.productCount > 0 ? `${category.productCount} ${category.productCount === 1 ? 'piece' : 'pieces'}` : 'Explore'}
        </span>
      </div>
      <div className="mt-2.5 px-1">
        <h3 className="text-[13px] font-medium leading-snug tracking-tight text-fg sm:text-base">{category.name}</h3>
        <p className="mt-1 line-clamp-2 min-h-[2.5em] text-xs leading-relaxed text-muted sm:text-sm">{category.description || `Explore ${category.name.toLowerCase()} for your space.`}</p>
        <span className="mt-1 inline-block text-[10px] font-semibold uppercase tracking-[0.16em] text-accent sm:text-[11px]">Explore ↗</span>
      </div>
    </Link>
  </m.li>
);

export const ShopByCategory = () => {
  const { items: allCategories } = useCategories();
  const categories = allCategories.filter((category) => !category.parentId);
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const pauseReasonsRef = useRef({ hover: false, keyboard: false, drag: false, touch: false });
  const dragRef = useRef(null);
  const draggedRef = useRef(false);
  const touchTimerRef = useRef(null);
  const syncPause = () => {
    pausedRef.current = Object.values(pauseReasonsRef.current).some(Boolean);
  };
  useEffect(() => {
    const track = trackRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!track || reducedMotion.matches) return undefined;
    let frame;
    let previousTime = 0;
    let distanceRemainder = 0;
    const animate = (time) => {
      if (previousTime && !pausedRef.current) {
        const firstGroup = track.children[0];
        const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
        const loopAt = firstGroup?.offsetWidth + gap;
        if (loopAt > 0) {
          distanceRemainder += (time - previousTime) * 0.045;
          const wholePixels = Math.floor(distanceRemainder);
          if (wholePixels > 0) {
            track.scrollLeft += wholePixels;
            distanceRemainder -= wholePixels;
          }
          if (track.scrollLeft >= loopAt) track.scrollLeft %= loopAt;
        }
      }
      previousTime = time;
      frame = window.requestAnimationFrame(animate);
    };
    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [categories.length]);
  const scrollTrack = (direction) => {
    const track = trackRef.current;
    if (track) {
      track.scrollBy({ left: direction * Math.max(track.clientWidth * 0.8, 240), behavior: 'smooth' });
    }
  };
  const handlePointerDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startScroll: event.currentTarget.scrollLeft };
    pauseReasonsRef.current.drag = true;
    syncPause();
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const handlePointerMove = (event) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    const delta = event.clientX - dragRef.current.startX;
    if (Math.abs(delta) > 5) {
      draggedRef.current = true;
      event.currentTarget.scrollLeft = dragRef.current.startScroll - delta;
    }
  };
  const handlePointerUp = (event) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    dragRef.current = null;
    pauseReasonsRef.current.drag = false;
    syncPause();
  };
  const handleTouchStart = () => {
    window.clearTimeout(touchTimerRef.current);
    pauseReasonsRef.current.touch = true;
    syncPause();
  };
  const handleTouchEnd = () => {
    window.clearTimeout(touchTimerRef.current);
    touchTimerRef.current = window.setTimeout(() => {
      pauseReasonsRef.current.touch = false;
      syncPause();
    }, 500);
  };

  return (
    <section id="shop-by-category" className="border-y border-line/50 bg-canvas py-12 sm:py-16 lg:py-20" aria-labelledby="shop-by-category-title" onMouseLeave={() => { pauseReasonsRef.current.hover = false; syncPause(); }} onFocusCapture={() => { pauseReasonsRef.current.keyboard = true; syncPause(); }} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) { pauseReasonsRef.current.keyboard = false; syncPause(); } }}>
      <div className="site-container max-w-[1240px]">
        <div className="mx-auto mb-9 max-w-4xl text-center sm:mb-12">
          <p className="mb-2 flex items-center justify-center gap-4 text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
            <span aria-hidden="true" className="h-px w-8 bg-accent/70" />
            Furniture &amp; Objects
            <span aria-hidden="true" className="h-px w-8 bg-accent/70" />
          </p>
          <h2 id="shop-by-category-title" className="text-3xl font-semibold tracking-[-0.045em] text-fg sm:text-5xl lg:text-7xl">Shop by Category</h2>
          <p className="mx-auto mt-3 max-w-4xl text-sm leading-relaxed text-muted sm:text-lg">Browse individual bespoke archetypes engineered for luxury residential fitouts.</p>
        </div>
        <div className="mb-3 flex justify-end gap-2">
          <button type="button" onClick={() => scrollTrack(-1)} aria-label="Scroll categories left" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-canvas text-fg transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => scrollTrack(1)} aria-label="Scroll categories right" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-canvas text-fg transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
        <div ref={trackRef} className="-mx-4 flex w-[calc(100%+2rem)] min-w-0 gap-5 overflow-x-scroll overscroll-x-contain scroll-auto px-4 pb-4 sm:-mx-6 sm:w-[calc(100%+3rem)] sm:gap-7 sm:px-6 lg:mx-0 lg:w-full lg:gap-8 lg:px-0 [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch', touchAction: 'pan-x', cursor: 'grab' }} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={handlePointerUp} onClickCapture={(event) => { if (draggedRef.current) { event.preventDefault(); event.stopPropagation(); draggedRef.current = false; } }} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onTouchCancel={handleTouchEnd} onWheel={(event) => { if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) event.currentTarget.scrollLeft += event.deltaY; }}>
          <ul className="flex w-max shrink-0 flex-nowrap items-start justify-start gap-5 sm:gap-7 lg:gap-8" aria-label="Shop by category; scroll horizontally to browse all categories">
            {categories.map((category, index) => <CategoryCard key={category.slug} category={category} index={index} onHover={() => { pauseReasonsRef.current.hover = true; syncPause(); }} />)}
          </ul>
          <ul className="flex w-max shrink-0 flex-nowrap items-start justify-start gap-5 sm:gap-7 lg:gap-8" aria-hidden="true" inert>
            {categories.map((category, index) => <CategoryCard key={`loop-${category.slug}`} category={category} index={index} onHover={() => { pauseReasonsRef.current.hover = true; syncPause(); }} />)}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;
