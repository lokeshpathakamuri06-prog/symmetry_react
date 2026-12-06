import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { m, AnimatePresence, useInView } from 'framer-motion';
import { useTestimonials } from '../../context/PublicContentContext';
import SmartImage from '../SmartImage';

export const TestimonialCarousel = () => {
  const { items: testimonials } = useTestimonials();
  if (testimonials.length === 0) return null;
  return <TestimonialCarouselView testimonials={testimonials} />;
};

const TestimonialCarouselView = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const rootRef = useRef(null);
  const inView = useInView(rootRef, { margin: '100px 0px' });

  useEffect(() => {
    if (isHovered || !inView) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isHovered, inView]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <div
      ref={rootRef}
      className="relative mx-auto max-w-6xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-[24px] border border-[#D7E0DF] bg-white px-6 py-7 shadow-[0_24px_70px_rgba(25,49,51,0.07)] dark:border-[#263B45] dark:bg-[#101F28] sm:rounded-[30px] sm:px-10 sm:py-10 lg:px-14 lg:py-12">
        <Quote className="pointer-events-none absolute right-6 top-6 h-14 w-14 text-[#36656B]/[0.08] dark:text-[#BCA575]/[0.08] sm:right-10 sm:top-8 sm:h-20 sm:w-20" strokeWidth={1.2} />

        <AnimatePresence mode="wait">
          <m.div
            key={current.id || currentIndex}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pr-12 sm:mb-8">
              <div className="flex items-center gap-1.5 text-[#36656B] dark:text-[#BCA575]" aria-label={`${current.rating || 5} out of 5 stars`}>
              {[...Array(current.rating || 5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
              ))}
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#597074] dark:text-[#BCA575]">Client story&nbsp; · &nbsp;{String(currentIndex + 1).padStart(2, '0')}</span>
            </div>

            <blockquote className="max-w-5xl">
              <p className="font-serif text-[22px] font-normal italic leading-[1.35] tracking-[-0.025em] text-[#172326] dark:text-[#F5F1E8] sm:text-3xl md:text-4xl lg:text-[42px]">“{current.quote}”</p>
            </blockquote>

            <div className="mt-8 flex flex-col gap-5 border-t border-[#D7E0DF] pt-5 dark:border-[#263B45] sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
              <div className="flex min-w-0 items-center gap-4">
                {current.avatar ? (
                  <SmartImage sizes="96px" src={current.avatar} alt={current.author} className="h-12 w-12 shrink-0 rounded-full border border-[#D7E0DF] object-cover dark:border-[#263B45] sm:h-14 sm:w-14" />
                ) : (
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#E8EFED] text-sm font-semibold text-[#36656B] dark:bg-[#243941] dark:text-[#BCA575]" aria-hidden="true">{(current.author || 'S').split(/\s+/).slice(0, 2).map((part) => part[0]).join('')}</div>
                )}
                <div className="min-w-0">
                  <h4 className="truncate text-lg font-semibold tracking-tight text-[#172326] dark:text-[#F5F1E8] sm:text-xl">{current.author}</h4>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#36656B] dark:text-[#BCA575] sm:text-xs">{[current.role, current.project].filter(Boolean).join(' · ')}</p>
                  {current.location && <p className="mt-1 text-xs text-[#597074] dark:text-[#AEB7BE] sm:text-sm">{current.location}</p>}
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="flex items-center gap-1.5" aria-label={`Testimonial ${currentIndex + 1} of ${testimonials.length}`}>
                  {testimonials.map((_, i) => (
                    <button key={i} onClick={() => setCurrentIndex(i)} aria-label={`Go to testimonial ${i + 1}`} aria-current={currentIndex === i ? 'true' : undefined} className={`h-1.5 rounded-full transition-all duration-300 ${currentIndex === i ? 'w-8 bg-[#36656B] dark:bg-[#BCA575]' : 'w-1.5 bg-[#CDD8D8] dark:bg-[#31454D]'}`} />
                  ))}
                </div>
                <span className="hidden text-xs tabular-nums text-[#597074] dark:text-[#AEB7BE] sm:block">{String(currentIndex + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}</span>
                <div className="flex items-center gap-2">
                  <button onClick={prevSlide} aria-label="Previous testimonial" className="grid h-10 w-10 place-items-center rounded-full border border-[#D1DCDE] text-[#172326] transition-colors hover:border-[#36656B] hover:text-[#36656B] dark:border-[#31454D] dark:text-[#F5F1E8] dark:hover:border-[#BCA575] dark:hover:text-[#BCA575]">
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button onClick={nextSlide} aria-label="Next testimonial" className="grid h-10 w-10 place-items-center rounded-full border border-[#D1DCDE] text-[#172326] transition-colors hover:border-[#36656B] hover:text-[#36656B] dark:border-[#31454D] dark:text-[#F5F1E8] dark:hover:border-[#BCA575] dark:hover:text-[#BCA575]">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TestimonialCarousel;
