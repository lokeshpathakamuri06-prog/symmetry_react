import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SmartImage from './SmartImage';
import { useSiteText } from '../context/PublicContentContext';

const PAGE_CARDS = [
  { to: '/', label: 'Home', image: '/images/home/home-about.jpeg' },
  { to: '/about', label: 'About', image: '/images/hero/hero-about.jpeg' },
  { to: '/services', label: 'Services', image: '/images/hero/hero-services.jpeg' },
  { to: '/shop', label: 'Shop', image: '/images/hero/hero-shop.jpeg' },
  { to: '/projects', label: 'Projects', image: '/images/hero/hero-projects.jpeg' },
  { to: '/sourcing', label: 'Sourcing', image: '/images/hero/hero-sourcing.jpeg' },
  { to: '/journal', label: 'Journal', image: '/images/hero/hero-journal.jpeg' },
  { to: '/careers', label: 'Careers', image: '/images/hero/stock-careers.jpeg' },
  { to: '/contact', label: 'Contact', image: '/images/hero/hero-contact.jpeg' },
];

const PageCards = () => {
  const homeText = useSiteText('home');
  const cards = PAGE_CARDS.map((card, index) => ({
    ...card,
    image: homeText[`pageCardImage${String(index + 1).padStart(2, '0')}`] || card.image,
  }));
  return (
    <section
      id="pages-overview"
      aria-labelledby="pages-overview-title"
      className="relative overflow-hidden bg-[#F5F7F7] py-16 dark:bg-[#0D1C29] sm:py-20 lg:py-24"
    >
      <div className="site-container">
        <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
          <div>
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.22em] text-[#36656B] dark:text-[#BCA575]">
              Explore Symmetry
            </span>
            <h2 id="pages-overview-title" className="text-3xl font-semibold tracking-tight text-[#131E20] dark:text-[#F5F1E8] sm:text-4xl">
              Every detail, considered.
            </h2>
          </div>
          <span className="hidden text-xs uppercase tracking-[0.18em] text-[#75878A] md:block dark:text-[#AEB7BE]">
            Scroll to explore
          </span>
        </div>

        <nav aria-label="Explore Symmetry pages">
          <div className="page-cards-viewport overflow-hidden pb-4">
            <div className="page-cards-track flex w-max gap-3 md:gap-4">
              {[0, 1].map((group) => (
                <div
                  key={group}
                  aria-hidden={group === 1}
                  className="page-cards-group flex gap-3 md:gap-4"
                >
                  {cards.map((card, index) => (
                    <Link
                      key={`${group}-${card.to}`}
                      to={card.to}
                      tabIndex={group === 1 ? -1 : undefined}
                      className="group relative block h-[min(64svh,430px)] w-[clamp(132px,10.1vw,166px)] shrink-0 overflow-hidden rounded-[22px] border border-white/80 bg-[#DCE4E3] shadow-[0_12px_30px_rgba(15,23,42,0.09)] transition-transform duration-500 hover:-translate-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#36656B] md:h-[min(66svh,450px)] md:w-[clamp(132px,10.1vw,166px)]"
                    >
                      <SmartImage
                        src={card.image}
                        alt=""
                        aria-hidden="true"
                        priority={index < 3}
                        sizes="(min-width: 1024px) 11vw, 42vw"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className={index === 0 ? 'absolute inset-0 bg-gradient-to-t from-[#123A3A]/95 via-[#123A3A]/15 to-transparent' : 'absolute inset-0 bg-gradient-to-t from-[#F5F1E8]/95 via-[#F5F1E8]/10 to-transparent'} />
                      <div className={index === 0 ? 'absolute inset-x-0 bottom-0 p-4 text-white sm:p-5' : 'absolute inset-x-0 bottom-0 p-4 text-[#273638] sm:p-5'}>
                        <span className="mb-2 block text-xs opacity-75">0{index + 1}</span>
                        <h3 className="text-lg font-medium tracking-tight sm:text-xl">{card.label}</h3>
                        <span className="mt-3 inline-flex items-center gap-2 text-sm">
                          <span>Explore</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </section>
  );
};

export default PageCards;
