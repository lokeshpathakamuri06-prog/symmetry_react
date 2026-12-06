import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { m } from 'framer-motion';
import { useSiteText } from '../../context/PublicContentContext';
import SmartImage from '../SmartImage';

const InstagramIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const InstagramMosaic = () => {
  const { instagram } = useSiteText('company');
  const posts = [
    {
      image: '/images/instagram/interior-shelving.jpg',
      caption: 'Warm wood, soft textures and thoughtful design',
      url: 'https://www.instagram.com/symmetryinteriors.ltd/p/De_XOSRqfHF/',
    },
    {
      image: '/images/instagram/leather-chair.jpg',
      caption: 'Rich leather and sculptural lines',
      objectPosition: '50% 55%',
      url: 'https://www.instagram.com/symmetryinteriors.ltd/p/Dd8_sf1EnNx/',
    },
    {
      image: '/images/instagram/upcycled-textile.jpg',
      caption: 'Upcycled textiles made into a sustainable statement',
      url: 'https://www.instagram.com/symmetryinteriors.ltd/p/Dds_1v2kpO5/',
    },
    {
      image: '/images/instagram/sculptural-chair.jpg',
      caption: 'A sculptural chair in tactile bouclé',
      objectPosition: '50% 58%',
      url: 'https://www.instagram.com/symmetryinteriors.ltd/reel/De9UyoLqYzZ/',
    },
    {
      image: '/images/instagram/statement-sofa.jpg',
      caption: 'Bold curves and rich textures',
      objectPosition: '50% 69%',
      url: 'https://www.instagram.com/symmetryinteriors.ltd/reel/DfOkqStqisL/',
    },
    {
      image: '/images/instagram/outdoor-living.jpg',
      caption: 'Outdoor furniture for slow mornings',
      objectPosition: '50% 75%',
      url: 'https://www.instagram.com/symmetryinteriors.ltd/reel/DewRe6gqWh7/',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.15em] text-[#36656B] dark:text-[#BCA575] font-semibold mb-2 hover:opacity-80 transition-opacity group"
          >
            <InstagramIcon className="w-4 h-4 transition-transform group-hover:scale-110" />
            <span>@symmetryinteriors.ltd</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
          <h3 className="text-2xl sm:text-3xl font-serif text-[#131E20] dark:text-[#F5F1E8]">
            Follow Our Work on Instagram
          </h3>
        </div>

        <a
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.15em] font-medium text-[#131E20] dark:text-[#F5F1E8] hover:text-[#36656B] dark:hover:text-[#BCA575] transition-colors px-4 py-2 rounded-full border border-[#D1DCDE] dark:border-[#1E3447] hover:border-[#36656B] dark:hover:border-[#BCA575]"
        >
          <span>Follow On Instagram</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Instagram post mosaic */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
        {posts.map((post, idx) => (
          <m.a
            key={post.url}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View Instagram post: ${post.caption}`}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="group relative block aspect-square isolate overflow-hidden rounded-[24px] border border-black/5 bg-[#E5ECEC] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#132838]"
          >
            <SmartImage
              src={post.image}
              alt={post.caption}
              sizes="(min-width: 1280px) 16vw, (min-width: 640px) 33vw, 50vw"
              loading="lazy"
              style={{ objectPosition: post.objectPosition || 'center' }}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#07121C]/95 via-[#07121C]/35 to-transparent p-4 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <div className="flex justify-end">
                <span className="rounded-full bg-black/30 p-2 backdrop-blur-sm">
                  <InstagramIcon className="h-4 w-4 text-[#F5F1E8]" />
                </span>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-light leading-snug line-clamp-3 text-[#F5F1E8]">
                  {post.caption}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#D9C59A] sm:text-[11px]">
                  View post <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          </m.a>
        ))}
      </div>
    </div>
  );
};

export default InstagramMosaic;
