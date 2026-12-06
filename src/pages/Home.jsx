import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { m, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Globe,
  Compass,
  Sparkles,
  Award,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import SeoMeta from '../components/SeoMeta';
import { SEO_DEFAULTS } from '../lib/seoDefaults';
import ScrollAnimation from '../components/ScrollAnimation';
import SectionHeading from '../components/classic/SectionHeading';
import Button from '../components/classic/Button';
import ProductCard from '../components/classic/ProductCard';
import BlogCard from '../components/classic/BlogCard';
import QuickViewModal from '../components/QuickViewModal';
import TestimonialCarousel from '../components/classic/TestimonialCarousel';
import InstagramMosaic from '../components/classic/InstagramMosaic';
import FinalCta from '../components/classic/FinalCta';
import CoverflowCollections from '../components/classic/CoverflowCollections';
import CoverflowSourcing from '../components/classic/CoverflowSourcing';
import ShopByCategory from '../components/ShopByCategory';
import DynamicScrollShowcase from '../components/classic/DynamicScrollShowcase';
import AppleCardWrapper from '../components/classic/AppleCardWrapper';
import PageCards from '../components/PageCards';
import ContentState from '../components/ContentState';
import { usePublicContent, useSiteText } from '../context/PublicContentContext';
import SmartImage from '../components/SmartImage';

// The six "Why Symmetry" points
const WHY_ITEMS = [
  {
    icon: Globe,
    kicker: 'PROCUREMENT',
    title: '25+ Years of Global Sourcing',
    desc: 'Long-standing partnerships with stone quarries in Carrara and Verona and furniture makers across Europe and Asia, with no middleman markups.',
    highlight: 'Direct Quarry & Foundry Access',
    benchmark: 'Benchmark 01',
  },
  {
    icon: Compass,
    kicker: 'BESPOKE',
    title: 'Designed Around You',
    desc: 'No templates. Every layout, cabinet and piece of furniture is designed from scratch for your space, its proportions and its light.',
    highlight: '100% Bespoke Dimensions',
    benchmark: 'Benchmark 02',
  },
  {
    icon: Award,
    kicker: 'PRECISION',
    title: 'International Craftsmanship',
    desc: 'European techniques and our own 25,000 sq.ft. CNC workshop in Hyderabad, for joinery that is precise to the millimetre.',
    highlight: '25,000 Sq.Ft. CNC Joinery',
    benchmark: 'Benchmark 03',
  },
  {
    icon: Layers,
    kicker: 'TURNKEY',
    title: 'End-to-End Solutions',
    desc: 'One team responsible for everything: civil work, planning, electrical and plumbing, installation and final handover.',
    highlight: 'Single-Point Accountability',
    benchmark: 'Benchmark 04',
  },
  {
    icon: Sparkles,
    kicker: 'PURITY',
    title: 'Real, Honest Materials',
    desc: 'Natural materials only: honed Roman travertine, Nero Marquina marble, smoked French oak and Belgian linen.',
    highlight: '100% Authentic Origins',
    benchmark: 'Benchmark 05',
  },
  {
    icon: ShieldCheck,
    kicker: 'ASSURANCE',
    title: 'Personal Service & 10-Year Warranty',
    desc: 'Careful installation, complete confidentiality, after-care once you move in, and a 10-year structural warranty.',
    highlight: '10-Year Structural Coverage',
    benchmark: 'Benchmark 06',
  },
];

const PROJECT_FILTERS = ['All', 'Residential', 'Commercial', 'Hospitality'];

// Loads published content, then renders the page
export const Home = () => {
  const { content, status, retry } = usePublicContent();
  if (status !== 'ready') return <ContentState status={status} retry={retry} variant="grid" />;
  return <HomeView products={content.products} projects={content.projects} blogs={content.blogs} />;
};

const HomeView = ({ products, projects, blogs }) => {
  const text = useSiteText('home');
  const whyItems = WHY_ITEMS.map((item, index) => {
    const number = index + 1;
    return {
      ...item,
      kicker: text[`why${number}Kicker`] || item.kicker,
      title: text[`why${number}Title`] || item.title,
      desc: text[`why${number}Desc`] || item.desc,
      highlight: text[`why${number}Highlight`] || item.highlight,
      benchmark: text[`why${number}Benchmark`] || item.benchmark,
    };
  });
  // Quick View State
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Projects Typology Filter State
  const [projectFilter, setProjectFilter] = useState('All');

  // Filtered Projects for Section 6 (Guarantees exactly 4 curated projects per category)
  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') {
      const feat = projects.filter((p) => p.featured);
      if (feat.length >= 4) return feat.slice(0, 4);
      return projects.slice(0, 4);
    }
    return projects.filter((p) => p.typology === projectFilter).slice(0, 4);
  }, [projectFilter, projects]);


  return (
    <div className="space-y-8 sm:space-y-12 overflow-x-clip">
      <SeoMeta page="home" title={SEO_DEFAULTS.home.title} description={SEO_DEFAULTS.home.description} />

      <ScrollAnimation />

      {/* =========================================================================
          SECTION 1: PAGE CARDS (BELOW HERO)
          Compact text-first card grid — one card per site page.
          4-column desktop / 2-column tablet / 1-column mobile.
      ========================================================================= */}
      <PageCards />

      {/* =========================================================================
          SECTION 2: ABOUT
          Editorial two-column section: Image + text
          Heading: "Where Architecture Meets Artistry"
          CTA: "Discover Our Story"
      ========================================================================= */}
      <section id="about-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with Subtle Reveal */}
          <m.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="aspect-[16/10] rounded-3xl overflow-hidden bg-[#E5ECEC] dark:bg-[#132838] shadow-luxury">
              <SmartImage
                src={text.aboutImage || '/images/home/home-about.jpeg'}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt="Architectural space planning and interior design"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Architectural Badge */}
            <div className="absolute -bottom-6 -right-6 p-6 rounded-2xl bg-white dark:bg-[#0D1C29] shadow-apple dark:shadow-apple-dark hidden sm:block max-w-[240px]">
              <span className="text-xs uppercase tracking-[0.15em] text-[#36656B] dark:text-[#BCA575] font-semibold block mb-1.5">
                {text.aboutBadgeKicker || 'Heritage • Excellence'}
              </span>
              <p className="text-xl text-[#131E20] dark:text-[#F5F1E8] font-medium leading-tight">
                25,000 sq.ft. Own Workshop
              </p>
            </div>
          </m.div>

          {/* Right Column: Text & Editorial Narrative */}
          <m.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs sm:text-sm uppercase tracking-[0.15em] text-[#36656B] dark:text-[#BCA575] font-semibold">
              {text.storyKicker}
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-medium text-[#131E20] dark:text-[#F5F1E8] leading-[1.12] tracking-tight">
              {text.storyTitle}
            </h2>

            <p className="text-lg sm:text-xl text-[#4F6467] dark:text-[#AEB7BE] font-light leading-relaxed">
              {text.storyParagraph1}
            </p>

            <p className="text-base sm:text-lg text-[#4F6467] dark:text-[#AEB7BE] font-light leading-relaxed">
              {text.storyParagraph2}
            </p>

            <div className="pt-4 flex items-center gap-6">
              <Button to="/about" variant="primary" size="lg" showArrow>
                {text.aboutCtaLabel || 'Discover Our Story'}
              </Button>
              <div className="hidden sm:block pl-6 text-sm text-[#4F6467] dark:text-[#AEB7BE]">
                <strong className="text-[#131E20] dark:text-[#F5F1E8] block text-base font-medium">
                  {text.storyBadgeTitle}
                </strong>
                <span>{text.storyBadgeText}</span>
              </div>
            </div>
          </m.div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: FEATURED COLLECTIONS (3D COVERFLOW PERSPECTIVE CAROUSEL)
          Designs That Inspire Living — Luna Sofa, Aurelia Table, Elysian Chair, etc.
      ========================================================================= */}
      <CoverflowCollections />


      <ShopByCategory />

      {/* =========================================================================
          SECTION 5: FEATURED PRODUCTS
          Reusable ProductCard with image, name, category, price, wishlist, quick view
      ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-4">
          <SectionHeading
            eyebrow="Collector Pieces"
            title={text.productsTitle}
            subtitle={text.productsSubtitle}
          />
          <Button to="/shop" variant="secondary" size="md" showArrow className="self-start sm:self-auto">
            {text.productsCta || `Explore All ${products.length} Pieces`}
          </Button>
        </div>

        {/* Responsive 3-column desktop / 2-column mobile Flipkart-inspired luxury grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
          {products.slice(0, 6).map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: FEATURED PROJECTS (ASYMMETRIC EDITORIAL GALLERY)
          Categories: Residential, Commercial, Hospitality
      ========================================================================= */}
      <section id="projects-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-6 sm:mb-8 gap-4 lg:gap-6">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Spaces we have brought to Life"
            titleClassName="text-3xl sm:text-4xl lg:text-[2.1rem] xl:text-[2.65rem] 2xl:text-5xl font-bold tracking-tight leading-[1.15] text-[#131E20] dark:text-[#F5F1E8] whitespace-normal lg:whitespace-nowrap"
            subtitle={text.projectsSubtitle}
          />

          {/* Typology Filter Tabs */}
          <div className="flex items-center justify-between gap-1 sm:gap-2 p-1.5 rounded-full bg-white dark:bg-[#0D1C29] shadow-apple dark:shadow-apple-dark shrink-0 flex-nowrap w-full sm:w-auto overflow-x-auto no-scrollbar">
            {PROJECT_FILTERS.map((type) => (
              <button
                key={type}
                onClick={() => setProjectFilter(type)}
                className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm uppercase tracking-[0.15em] font-medium transition-all whitespace-nowrap text-center flex-1 sm:flex-initial ${
                  projectFilter === type
                    ? 'bg-[#131E20] dark:bg-[#F5F1E8] text-[#F4F7F6] dark:text-[#07121C] font-semibold'
                    : 'text-[#4F6467] dark:text-[#AEB7BE] hover:text-[#131E20] dark:hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Equal Size Architectural Showcase Grid (Balanced 2x2 Layout) */}
        <AnimatePresence mode="wait">
          <m.div
            key={projectFilter}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch"
          >
            {filteredProjects.map((proj, idx) => (
              <m.div
                key={proj.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group flex flex-col h-full"
              >
                <Link
                  to={`/projects/${proj.id}`}
                  className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-[#E5ECEC] dark:bg-[#132838] mb-4 block shadow-sm group-hover:shadow-luxury-hover transition-all duration-500"
                >
                  <SmartImage sizes="(min-width: 1024px) 50vw, 100vw"
                    src={proj.heroImage}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle Luxury Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-40 group-hover:opacity-60 transition-opacity duration-500" />

                  {/* Top Floating Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm uppercase tracking-[0.15em] font-medium bg-[#131E20]/85 dark:bg-[#07121C]/85 text-[#F4F7F6] border border-white/15 shadow-sm flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#36656B]" />
                      {proj.typology}
                    </span>
                    {proj.featured && (
                      <span className="hidden sm:inline-block px-3 py-1 rounded-full text-xs uppercase tracking-[0.15em] font-medium bg-white/20 backdrop-blur-md text-white border border-white/20">
                        Case Study
                      </span>
                    )}
                  </div>

                  {/* Bottom Left Footprint Badge */}
                  {proj.areaSqFt && (
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs uppercase tracking-[0.15em] font-medium bg-[#131E20]/80 dark:bg-[#07121C]/80 text-[#E5ECEC] border border-white/10">
                        {proj.areaSqFt}
                      </span>
                    </div>
                  )}

                  {/* Bottom Right Circular Action Trigger */}
                  <div className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-white dark:bg-[#07121C] text-[#131E20] dark:text-[#F5F1E8] flex items-center justify-center shadow-lg group-hover:bg-[#36656B] group-hover:text-white transition-all duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </Link>

                {/* Metadata: Location & Year */}
                <div className="flex items-center justify-between text-xs sm:text-sm text-[#36656B] dark:text-[#BCA575] uppercase tracking-[0.15em] font-semibold mb-1.5">
                  <span>{proj.location}</span>
                  <span className="text-[#4F6467] dark:text-[#AEB7BE] font-normal">{proj.completionYear}</span>
                </div>

                {/* Title */}
                <Link to={`/projects/${proj.id}`} className="hover:text-[#36656B] dark:hover:text-[#BCA575] transition-colors">
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#131E20] dark:text-[#F5F1E8] leading-snug">
                    {proj.title}
                  </h3>
                </Link>

                {/* Summary */}
                <p className="text-base sm:text-lg text-[#4F6467] dark:text-[#AEB7BE] font-light leading-relaxed mt-2.5 line-clamp-2">
                  {proj.summary}
                </p>

                {/* Materials Tag Strip */}
                {proj.materialsPalette && (
                  <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-[#D1DCDE]/50 dark:border-[#1E3447]/60">
                    <span className="text-xs uppercase tracking-[0.15em] text-[#4F6467] dark:text-[#AEB7BE] mr-1">
                      Palette:
                    </span>
                    {proj.materialsPalette.slice(0, 3).map((mat, mIdx) => (
                      <span
                        key={mIdx}
                        className="text-xs sm:text-sm px-3 py-0.5 rounded-full bg-[#E5ECEC]/60 dark:bg-[#132838] text-[#131E20] dark:text-[#F5F1E8] font-light"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                )}
              </m.div>
            ))}
          </m.div>
        </AnimatePresence>

        <div className="text-center mt-8">
          <Button to="/projects" variant="outline" size="md" showArrow>
            {text.projectsCta || 'View Complete Architectural Portfolio'}
          </Button>
        </div>
      </section>

      {/* =========================================================================
          21OAKS-INSPIRED SCROLL-PINNED DYNAMIC PARALLAX GALLERY
          Central architectural pavilion with 6 dispersing 3D floating perspectives
      ========================================================================= */}
      <DynamicScrollShowcase />

      {/* =========================================================================
          SECTION 7: GLOBAL SOURCING (3D COVERFLOW PERSPECTIVE CAROUSEL)
          Show: Italy, China, Malaysia, Vietnam, Bali
          Same 3D perspective coverflow as Featured Collections
      ========================================================================= */}
      <CoverflowSourcing />

      {/* =========================================================================
          SECTION 8: WHY CHOOSE SYMMETRY (6 APPLE-INSPIRED ROUNDED CARDS)
          1. 25+ Years of Global Sourcing
          2. Architectural Tailoring
          3. International Craftsmanship
          4. End-to-End Solutions
          5. Curated Material Authenticity
          6. Private Concierge & 10-Yr Warranty
      ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <SectionHeading
            eyebrow={text.whyEyebrow || 'The Symmetry Distinction'}
            title={text.whyTitle}
            subtitle={text.whySubtitle}
            align="center"
          />
        </div>

        {/* Apple-style Bento 6-Card Grid (3 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {whyItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <m.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <AppleCardWrapper
                  shadowVariant="elevated"
                  className="group relative p-7 sm:p-8 rounded-[30px] bg-white dark:bg-[#0D1C29] flex flex-col h-full border border-white/80 dark:border-white/[0.06]"
                >
                  <div className="flex flex-1 flex-col">
                    {/* Top Header Row: Apple-like Squircle Icon & Kicker Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-[#F4F7F6] dark:bg-[#132838] flex items-center justify-center text-[#36656B] dark:text-[#BCA575] shadow-sm group-hover:scale-105 transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>

                      <span className="px-3 py-1 rounded-full text-xs uppercase tracking-[0.15em] font-mono font-medium bg-[#F4F7F6] dark:bg-[#07121C] text-[#36656B] dark:text-[#BCA575]">
                        0{idx + 1} &bull; {item.kicker}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="min-h-[3.5rem] text-xl sm:text-2xl font-medium text-[#131E20] dark:text-[#F5F1E8] leading-snug group-hover:text-[#36656B] dark:group-hover:text-[#BCA575] transition-colors">
                      {item.title}
                    </h3>

                    {/* Narrative Body */}
                    <p className="text-base text-[#4F6467] dark:text-[#AEB7BE] leading-relaxed font-light mt-3.5">
                      {item.desc}
                    </p>
                  </div>

                  {/* Bottom Apple-style Stat */}
                  <div className="pt-5 mt-6 border-t border-[#D1DCDE]/60 dark:border-[#1E3447] grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
                    <span className="text-xs sm:text-sm font-medium text-[#131E20] dark:text-[#F5F1E8] flex items-start gap-2 leading-snug">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#36656B]" />
                      {item.highlight}
                    </span>

                    <span className="text-[10px] uppercase tracking-[0.13em] text-[#4F6467] dark:text-[#AEB7BE] font-medium whitespace-nowrap">
                      {item.benchmark}
                    </span>
                  </div>
                </AppleCardWrapper>
              </m.div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 9: TESTIMONIALS
          Animated testimonial carousel
      ========================================================================= */}
      <section className="relative -mx-4 overflow-hidden bg-[#F1F4F3] px-4 py-14 dark:bg-[#0A1720] sm:-mx-6 sm:px-6 sm:py-20 lg:-mx-8 lg:px-8 lg:py-24">
        <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full border border-[#36656B]/10 dark:border-[#BCA575]/10" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Client Endorsements"
              title={text.testimonialsTitle}
              subtitle={text.testimonialsSubtitle}
              className="max-w-3xl"
            />
            <p className="hidden pb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#597074] dark:text-[#BCA575] lg:block">Considered spaces. Lasting impressions.</p>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* =========================================================================
          SECTION 10: JOURNAL (LATEST 6 ARTICLES)
      ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-4">
          <SectionHeading
            eyebrow="From the Journal"
            title={text.journalTitle}
            subtitle={text.journalSubtitle}
          />
          <Button to="/journal" variant="secondary" size="md" showArrow className="self-start sm:self-auto">
            {text.journalCta || 'View All Articles'}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {blogs.slice(0, 6).map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 11: INSTAGRAM IMAGE MOSAIC
      ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InstagramMosaic />
      </section>

      <FinalCta
        eyebrow={text.finalCtaEyebrow}
        title={text.finalCtaTitle}
        description={text.finalCtaDescription}
        primaryLabel={text.finalCtaPrimary}
        secondaryLabel={text.finalCtaSecondary}
        note={text.finalCtaNote}
      />

      {/* Quick View Modal Overlay (Activated when Eye icon clicked in ProductCard) */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default Home;
