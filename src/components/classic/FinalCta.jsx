import React from 'react';
import { m } from 'framer-motion';
import Button from './Button';

const DEFAULTS = {
  title: "Let's Create Something Extraordinary",
  description: 'Transform your spaces with timeless design and exceptional craftsmanship.',
  primaryLabel: 'Get in Touch',
  secondaryLabel: 'Explore Our Projects',
};

const contentOrDefault = (value, fallback) =>
  typeof value === 'string' && value.trim() ? value.trim() : fallback;
const optionalContent = (value) => (typeof value === 'string' ? value.trim() : '');

export const FinalCta = ({
  className = '',
  eyebrow,
  title,
  description,
  primaryLabel,
  secondaryLabel,
  note,
}) => {
  const ctaEyebrow = optionalContent(eyebrow);
  const ctaTitle = contentOrDefault(title, DEFAULTS.title);
  const ctaDescription = contentOrDefault(description, DEFAULTS.description);
  const ctaPrimary = contentOrDefault(primaryLabel, DEFAULTS.primaryLabel);
  const ctaSecondary = contentOrDefault(secondaryLabel, DEFAULTS.secondaryLabel);
  const ctaNote = optionalContent(note);

  return (
    <section aria-labelledby="home-final-cta-title" className={`mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 ${className}`}>
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-[#D1DCDE]/80 bg-[#F5F7F7] px-5 py-8 text-center dark:border-[#263B45] dark:bg-[#101F28] sm:px-10 sm:py-10 lg:py-12"
      >
        <div className="mx-auto max-w-3xl space-y-4 sm:space-y-5">
          {ctaEyebrow && <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#36656B] dark:text-[#BCA575]">{ctaEyebrow}</p>}
          {ctaTitle && (
            <h2
              id="home-final-cta-title"
              className="text-balance text-3xl font-normal leading-tight tracking-[-0.025em] text-[#172326] dark:text-[#F5F1E8] sm:text-4xl lg:text-[42px]"
              style={{ fontFamily: 'Georgia, "Iowan Old Style", "Times New Roman", serif' }}
            >
              {ctaTitle}
            </h2>
          )}
          {ctaDescription && (
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#4F6467] dark:text-[#AEB7BE] sm:text-base">
              {ctaDescription}
            </p>
          )}
          {(ctaPrimary || ctaSecondary) && (
            <div className="flex flex-col items-stretch justify-center gap-3 pt-2 sm:flex-row sm:items-center">
              {ctaPrimary && <Button to="/contact" variant="primary" size="md" showArrow className="w-full normal-case tracking-[0.02em] sm:w-auto">{ctaPrimary}</Button>}
              {ctaSecondary && <Button to="/projects" variant="secondary" size="md" className="w-full normal-case tracking-[0.02em] sm:w-auto">{ctaSecondary}</Button>}
            </div>
          )}
          {ctaNote && <p className="text-xs leading-relaxed text-[#6B8083] dark:text-[#AEB7BE]">{ctaNote}</p>}
        </div>
      </m.div>
    </section>
  );
};

export default FinalCta;
