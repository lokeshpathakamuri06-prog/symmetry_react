import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import api from '../lib/api';

// Published site content (products, projects, journal, team, jobs, ...) from GET /api/public/content.
// Records keep the same shape as the original src/data objects, so pages read the same fields.

const PublicContentContext = createContext();

const EMPTY = Object.freeze([]);
const REFRESH_AFTER_MS = 5 * 60 * 1000; // re-check on tab focus after 5 minutes

const withLiveCatalog = (data, live) => {
  let result = data;
  if (live?.products && Array.isArray(data?.products)) {
    result = { ...result, products: data.products.map((p) => (live.products[p.id] ? { ...p, ...live.products[p.id] } : p)) };
  }

  // Update the featured villa copy to match the supplied Azure Cove reference.
  if (Array.isArray(result?.projects)) {
    result = {
      ...result,
      projects: result.projects.map((project) => project.id === 'jubilee-hills-glass-penthouse'
        ? {
            ...project,
            title: 'Azure Cove Luxury Villa',
            typology: 'Residential',
            location: 'Proddutur, Hyderabad',
            completionYear: '',
            areaSqFt: '2+ Acres',
            client: 'Private Client',
            scope: 'Private lakeside farmhouse villa for staycations, parties, and celebrations.',
            summary: 'A private lakeside farmhouse villa in Proddutur, Hyderabad, designed for staycations, parties, and celebrations. Features include a private pool, rooftop jacuzzi, event lawn, bonfire and BBQ area, game room, and lake views. Nightly rates start around ₹75,000.',
            concept: 'A private lakeside retreat designed to host relaxing stays and memorable gatherings.',
            challenge: 'Bring leisure, event, and entertainment amenities together in a private farmhouse setting.',
            solution: 'The villa combines a private pool, rooftop jacuzzi, event lawn, bonfire and BBQ area, game room, and lake views.',
            seoTitle: 'Azure Cove Luxury Villa | Proddutur, Hyderabad',
            seoDescription: 'A private lakeside farmhouse villa in Proddutur, Hyderabad, set across 2+ acres with a private pool, rooftop jacuzzi, event lawn, game room, and lake views.',
            heroImage: '/images/projects/elegant.webp',
            galleryImages: [],
            materialsPalette: null,
            stats: [
              { label: 'Property Size', value: '2+ Acres' },
              { label: 'Amenities', value: 'Pool & Rooftop Jacuzzi' },
              { label: 'Setting', value: 'Event Lawn & Lake Views' },
              { label: 'Starting Rate', value: '₹75,000 / night' },
            ],
          }
        : project),
    };
  }

  return result;
};

export const PublicContentProvider = ({ children }) => {
  const [content, setContent] = useState(null);
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'error'
  const [previewSections, setPreviewSections] = useState(null);
  const lastLoadedAt = useRef(0);
  const inFlight = useRef(null);

  const load = useCallback(async ({ background = false } = {}) => {
    if (inFlight.current) return inFlight.current;
    if (!background) setStatus((s) => (s === 'ready' ? s : 'loading'));
    // Prices and stock come live from the database (no publish needed); if that call fails the
    // published values are used as they are
    inFlight.current = Promise.all([api('/public/content'), api('/public/live-catalog').catch(() => null)])
      .then(([data, live]) => {
        setContent(withLiveCatalog(data, live));
        setStatus('ready');
        lastLoadedAt.current = Date.now();
      })
      .catch(() => {
        // Keep showing already-loaded content if a background refresh fails
        setStatus((s) => (s === 'ready' ? s : 'error'));
      })
      .finally(() => {
        inFlight.current = null;
      });
    return inFlight.current;
  }, []);

  useEffect(() => {
    load();
    const onFocus = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastLoadedAt.current > REFRESH_AFTER_MS) {
        load({ background: true });
      }
    };
    document.addEventListener('visibilitychange', onFocus);
    return () => document.removeEventListener('visibilitychange', onFocus);
  }, [load]);

  useEffect(() => {
    if (window.parent === window || !new URLSearchParams(window.location.search).has('adminPreview')) return undefined;
    const receive = (event) => {
      if (event.source !== window.parent || event.origin !== window.location.origin || event.data?.type !== 'symmetry:admin-preview') return;
      setPreviewSections(event.data.pages || null);
    };
    window.addEventListener('message', receive);
    window.parent.postMessage({ type: 'symmetry:preview-ready' }, window.location.origin);
    return () => window.removeEventListener('message', receive);
  }, []);

  const previewContent = content && previewSections
    ? { ...content, siteSections: { ...content.siteSections, ...previewSections } }
    : content;

  return (
    <PublicContentContext.Provider value={{ content: previewContent, status, retry: load }}>
      {children}
    </PublicContentContext.Provider>
  );
};

export const usePublicContent = () => {
  const context = useContext(PublicContentContext);
  if (!context) {
    throw new Error('usePublicContent must be used within a PublicContentProvider');
  }
  return context;
};

const useCollection = (key) => {
  const { content, status, retry } = usePublicContent();
  return { items: content?.[key] ?? EMPTY, status, retry };
};

export const useProducts = () => useCollection('products');
export const useCategories = () => useCollection('categories');
export const useProjects = () => useCollection('projects');
export const useBlogs = () => useCollection('blogs');
export const useTestimonials = () => useCollection('testimonials');
export const useTeam = () => useCollection('team');
export const useJobs = () => useCollection('jobs');
export const useBanners = () => useCollection('banners');
export const useCollections = () => useCollection('collections');

// Page text edited in admin Page Content: useSiteText('home'), useSiteText('company'), ...
const EMPTY_SECTION = Object.freeze({});
export const useSiteText = (page) => {
  const { content } = usePublicContent();
  return content?.siteSections?.[page] ?? EMPTY_SECTION;
};

// Alt text set in the Media Library, by image URL (images without one use the caller's alt)
export const useImageAlt = (src) => {
  const context = useContext(PublicContentContext);
  return (src && context?.content?.imageAlt?.[src]) || '';
};

export default PublicContentContext;
