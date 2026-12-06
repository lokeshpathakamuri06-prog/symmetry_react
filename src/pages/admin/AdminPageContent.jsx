import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Loader2, Plus, Trash2 } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { FormField } from '../../components/admin/form/fields';
import api from '../../lib/api';
import { CONTENT_CHANGED_EVENT } from '../../services/adminApi';
import { SEO_DEFAULTS } from '../../lib/seoDefaults';
import { timelineMilestones as DEFAULT_TIMELINE } from '../../data/aboutData';
import { sourcingCountries } from '../../data/sourcing';

const HOME_IMAGE_GROUPS = [
  {
    title: 'Story & navigation',
    images: [
      ['aboutImage', 'Our story', '/images/home/home-about.jpeg'],
      ['pageCardImage01', 'Explore · Home', '/images/home/home-about.jpeg'],
      ['pageCardImage02', 'Explore · About', '/images/hero/hero-about.jpeg'],
      ['pageCardImage03', 'Explore · Services', '/images/hero/hero-services.jpeg'],
      ['pageCardImage04', 'Explore · Shop', '/images/hero/hero-shop.jpeg'],
      ['pageCardImage05', 'Explore · Projects', '/images/hero/hero-projects.jpeg'],
      ['pageCardImage06', 'Explore · Sourcing', '/images/hero/hero-sourcing.jpeg'],
      ['pageCardImage07', 'Explore · Journal', '/images/hero/hero-journal.jpeg'],
      ['pageCardImage08', 'Explore · Careers', '/images/hero/stock-careers.jpeg'],
      ['pageCardImage09', 'Explore · Contact', '/images/hero/hero-contact.jpeg'],
    ],
  },
  {
    title: 'Inside Our Work',
    images: [
      ['showcaseImage01', '01 · Portals', '/images/projects/azure1.webp'],
      ['showcaseImage02', '02 · Monoliths', '/images/projects/azure2.webp'],
      ['showcaseImage03', '03 · Ergonomics', '/images/projects/azure3.webp'],
      ['showcaseImage04', '04 · Quarries', '/images/projects/azure4.webp'],
      ['showcaseImage05', '05 · Luminaires', '/images/projects/bali2.png'],
      ['showcaseImage06', '06 · Landscape', '/images/projects/bali1.webp'],
    ],
  },
  {
    title: 'Global Procurement Network',
    images: [
      ['sourcingImage01', '01 · Italy', 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1200&q=80'],
      ['sourcingImage02', '02 · China', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'],
      ['sourcingImage03', '03 · Malaysia', 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80'],
      ['sourcingImage04', '04 · Vietnam', 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80'],
      ['sourcingImage05', '05 · Bali', 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80'],
    ],
  },
];

const SOURCING_IMAGE_GROUPS = [
  {
    title: 'Sourcing page hero',
    images: [['heroImage', 'Sourcing banner', '/images/hero/stock-sourcing.jpeg']],
  },
  ...sourcingCountries.map((country, countryIndex) => ({
    title: `${country.name} gallery`,
    images: country.galleryImages.map((image, imageIndex) => [
      `country${String(countryIndex + 1).padStart(2, '0')}Image${String(imageIndex + 1).padStart(2, '0')}`,
      `${country.name} · Image ${imageIndex + 1}`,
      image.url,
    ]),
  })),
];

const ImageOverview = ({ values, groups, title, description }) => (
  <div className="adm-card p-5 space-y-5">
    <div>
      <h2 className="text-base font-semibold text-adm-fg">{title}</h2>
      <p className="text-[12px] text-adm-muted mt-1">{description}</p>
    </div>
    {groups.map((group) => (
      <section key={group.title} className="space-y-2">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-adm-muted">{group.title}</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {group.images.map(([key, label, fallback]) => {
            const image = values[key] || fallback;
            const isDefault = !values[key];
            return (
              <div key={key} className="min-w-0">
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-adm-surface2 border border-adm-border relative">
                  <img src={image} alt="" className="w-full h-full object-cover" loading="lazy" />
                  <span className={`absolute left-1.5 bottom-1.5 px-1.5 py-0.5 rounded-md text-[9px] ${isDefault ? 'bg-black/60 text-white' : 'bg-emerald-600/90 text-white'}`}>
                    {isDefault ? 'Default' : 'Admin image'}
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-adm-fg truncate" title={label}>{label}</p>
              </div>
            );
          })}
        </div>
      </section>
    ))}
  </div>
);

const HomeImageOverview = ({ values }) => (
  <ImageOverview
    values={values}
    groups={HOME_IMAGE_GROUPS}
    title="Home image overview"
    description="These are the images currently shown on the Home page. “Default” means the site is using its built-in image until you choose a replacement below."
  />
);

const SourcingImageOverview = ({ values }) => (
  <ImageOverview
    values={values}
    groups={SOURCING_IMAGE_GROUPS}
    title="Sourcing page image overview"
    description="These are the images currently shown on the Sourcing page. Choose a replacement below, then Save and Publish to update the live page."
  />
);

// Exactly the texts the website shows. Saving updates the database; Publish puts it live.
const PAGES = [
  {
    id: 'company', label: 'Company & Contact', link: '/contact',
    help: 'Used everywhere: header, mobile menu, footer, Contact page and WhatsApp buttons.',
    groups: [
      { title: 'Company', fields: [
        ['companyName', 'Legal name'], ['shortName', 'Short name (copyright line)'], ['cin', 'CIN', 'half'],
        ['hours', 'Opening hours', 'half'],
        ['gstin', 'GSTIN', 'half', 'printed on invoices'], ['gstState', 'GST state', 'half', 'e.g. Telangana; same-state orders get CGST + SGST'],
      ] },
      { title: 'Phone & email', fields: [
        ['phonePrimary', 'Main phone', 'half'], ['phoneSecondary', 'Second phone', 'half'],
        ['whatsappNumber', 'WhatsApp number', 'half', 'used by all WhatsApp buttons'], ['email', 'Main email', 'half'],
        ['emailProjects', 'Projects email', 'half'],
      ] },
      { title: 'Careers page', fields: [
        ['careersEmail', 'Careers email', 'half', 'shown on Careers only once filled in'],
        ['hrPhone', 'HR phone', 'half', 'shown on Careers only once filled in'],
      ] },
      { title: 'Addresses & map', fields: [
        ['officeAddress', 'Office address', 'full', null, 'textarea'], ['registeredOffice', 'Registered office', 'full', null, 'textarea'],
        ['mapQuery', 'Map search text', 'full', 'what Google Maps should find'],
      ] },
      { title: 'Social links', fields: [['instagram', 'Instagram URL'], ['linkedin', 'LinkedIn URL'], ['pinterest', 'Pinterest URL']] },
    ],
  },
  {
    id: 'home', label: 'Home', link: '/',
    groups: [
      { title: 'Hero', fields: [
        ['heroTitle', 'Headline', 'half'], ['heroTitleHighlight', 'Headline (gold part)', 'half'],
        ['heroSubtitle', 'Subtitle', 'full', null, 'textarea'],
        ['heroPrimaryCta', 'First button', 'half'], ['heroSecondaryCta', 'Second button', 'half'],
      ] },
      { title: 'Our story', fields: [
        ['storyKicker', 'Small heading'], ['storyTitle', 'Title'],
        ['storyParagraph1', 'Paragraph 1', 'full', null, 'textarea'], ['storyParagraph2', 'Paragraph 2', 'full', null, 'textarea'],
        ['storyBadgeTitle', 'Badge title', 'half'], ['storyBadgeText', 'Badge text', 'half'],
        ['aboutImage', 'Story image', 'half', 'Choose the image beside the story text.', 'image'],
        ['aboutBadgeKicker', 'Story badge eyebrow', 'half'], ['aboutCtaLabel', 'Story button label', 'half'],
      ] },
      { title: 'Explore Symmetry page images', fields: [
        ...['Home', 'About', 'Services', 'Shop', 'Projects', 'Sourcing', 'Journal', 'Careers', 'Contact']
          .map((label, index) => [`pageCardImage${String(index + 1).padStart(2, '0')}`, label, 'half', 'Choose the image shown in the Explore Symmetry card.', 'image']),
      ] },
      { title: 'Inside Our Work images', fields: [
        ['showcaseImage01', '01 · Portals', 'half', 'Roman Travertine card'],
        ['showcaseImage02', '02 · Monoliths', 'half', 'Fluted Cavern Stone card'],
        ['showcaseImage03', '03 · Ergonomics', 'half', 'Cognac Saddle Leather card'],
        ['showcaseImage04', '04 · Quarries', 'half', 'Verona Bookmatch card'],
        ['showcaseImage05', '05 · Luminaires', 'half', 'Mouth-Blown Murano card'],
        ['showcaseImage06', '06 · Landscape', 'half', 'Kiln-Dried Hardwood card'],
      ].map(([key, label, span, help]) => [key, label, span, `${help}. Choose an image from the Media Library or upload a new one.`, 'image']) },
      { title: 'Inside Our Work content', fields: [
        ['showcaseKicker', 'Eyebrow', 'half'], ['showcaseTitle', 'Title', 'half'],
        ['showcaseSubtitle', 'Subtitle', 'full', null, 'textarea'],
        ['showcaseFeaturedKicker', 'Featured project eyebrow', 'half'],
        ['showcaseFeaturedTitle', 'Featured project title', 'half'],
        ['showcaseFeaturedCta', 'Featured project button', 'half'],
      ] },
      { title: 'Global Procurement Network images', fields: [
        ['sourcingImage01', '01 · Italy', 'half', 'Carrara Marble & Haute Ateliers card'],
        ['sourcingImage02', '02 · China', 'half', 'Precision 5-Axis CNC Joinery card'],
        ['sourcingImage03', '03 · Malaysia', 'half', 'FSC Plantation Teak & Hardwoods card'],
        ['sourcingImage04', '04 · Vietnam', 'half', 'Handcrafted Cane & Ceramic Stoneware card'],
        ['sourcingImage05', '05 · Bali', 'half', 'Volcanic Basalt & Root Sculptures card'],
      ].map(([key, label, span, help]) => [key, label, span, `${help}. Choose an image from the Media Library or upload a new one.`, 'image']) },
      { title: 'Global Procurement Network content', fields: [
        ['sourcingKicker', 'Eyebrow', 'half'], ['sourcingTitle', 'Title', 'half'],
        ['sourcingSubtitle', 'Subtitle', 'full', null, 'textarea'],
      ] },
      { title: 'Why Symmetry cards', fields: [
        ...Array.from({ length: 6 }, (_, index) => [
          [`why${index + 1}Kicker`, `0${index + 1} · Kicker`, 'half'],
          [`why${index + 1}Title`, `0${index + 1} · Title`, 'half'],
          [`why${index + 1}Desc`, `0${index + 1} · Description`, 'full', null, 'textarea'],
          [`why${index + 1}Highlight`, `0${index + 1} · Highlight`, 'half'],
          [`why${index + 1}Benchmark`, `0${index + 1} · Benchmark`, 'half'],
        ]).flat(),
      ] },
      { title: 'Calls to action', fields: [
        ['projectsCta', 'Projects button', 'half'], ['journalCta', 'Journal button', 'half'],
        ['finalCtaEyebrow', 'Final CTA eyebrow', 'full', null, 'textarea'],
        ['finalCtaTitle', 'Final CTA title', 'half'], ['finalCtaDescription', 'Final CTA description', 'full', null, 'textarea'],
        ['finalCtaPrimary', 'Final CTA primary button', 'half'], ['finalCtaSecondary', 'Final CTA secondary button', 'half'],
        ['finalCtaNote', 'Final CTA note', 'full'],
      ] },
      { title: 'Section headings', fields: [
        ['categoriesTitle', 'Categories title', 'half'], ['categoriesSubtitle', 'Categories subtitle', 'half'],
        ['productsTitle', 'Products title', 'half'], ['productsSubtitle', 'Products subtitle', 'half'],
        ['projectsTitle', 'Projects title', 'half'], ['projectsSubtitle', 'Projects subtitle', 'half'],
        ['whyTitle', 'Why choose us title', 'half'], ['whySubtitle', 'Why choose us subtitle', 'half'],
        ['testimonialsTitle', 'Testimonials title', 'half'], ['testimonialsSubtitle', 'Testimonials subtitle', 'half'],
        ['journalTitle', 'Journal title', 'half'], ['journalSubtitle', 'Journal subtitle', 'half'],
      ] },
    ],
  },
  {
    id: 'about', label: 'About', link: '/about',
    groups: [
      { title: 'Hero', fields: [['heroTitle', 'Headline', 'half'], ['heroTitleHighlight', 'Headline (gold part)', 'half']] },
      { title: 'Our story', fields: [
        ['storyTitle', 'Title'], ['storyParagraph1', 'Paragraph 1', 'full', null, 'textarea'],
        ['storyParagraph2', 'Paragraph 2', 'full', null, 'textarea'], ['storyParagraph3', 'Paragraph 3', 'full', null, 'textarea'],
        ['storyImage1', 'Story image 1', 'half', 'Media Library', 'image'],
        ['storyImage2', 'Story image 2', 'half', 'Media Library', 'image'],
      ] },
      { title: 'Company history timeline', custom: 'aboutTimeline' },
    ],
  },
  {
    id: 'sourcing', label: 'Sourcing', link: '/sourcing',
    help: 'Choose the page banner and the images shown in each origin gallery. Save this page, then Publish to make updates live.',
    groups: [
      { title: 'Page banner', fields: [['heroImage', 'Sourcing page hero image', 'full', 'Choose from the Media Library or upload', 'image']] },
      ...sourcingCountries.map((country, countryIndex) => ({
        title: `${country.name} gallery`,
        fields: country.galleryImages.map((image, imageIndex) => [
          `country${String(countryIndex + 1).padStart(2, '0')}Image${String(imageIndex + 1).padStart(2, '0')}`,
          `${String(imageIndex + 1).padStart(2, '0')} · ${image.caption}`,
          'half',
          'Choose from the Media Library or upload',
          'image',
        ]),
      })),
    ],
  },
  {
    id: 'contact', label: 'Contact page', link: '/contact',
    groups: [{ title: 'Hero', fields: [
      ['heroTitle', 'Headline', 'half'], ['heroTitleHighlight', 'Headline (gold part)', 'half'],
      ['heroSubtitle', 'Subtitle', 'full', null, 'textarea'],
    ] }],
  },
  {
    id: 'footer', label: 'Footer', link: '/',
    groups: [{ title: 'Footer', fields: [
      ['tagline', 'Tagline'], ['subTagline', 'Line under the tagline'], ['description', 'Description', 'full', null, 'textarea'],
    ] }],
  },
];

// Page Content → SEO: search-result title and description of each fixed page (products, projects and
// journal posts have their own SEO fields). Empty = the default shown greyed out.
PAGES.push({
  id: 'seo', label: 'SEO', link: '/sitemap.xml', linkLabel: 'Open sitemap',
  help: 'How each page appears in Google and in WhatsApp / Facebook link previews. Leave a field empty to keep the text shown in grey. Products, projects and journal posts have their own SEO fields in their editors.',
  groups: [
    { title: 'Link preview photo', fields: [
      ['shareImage', 'Default share photo', 'full', 'shown when a page link is shared and the page has no photo of its own; 1200 × 630 px works best. Paste a Media Library URL', 'text', 'https://…'],
    ] },
    ...Object.entries(SEO_DEFAULTS).map(([key, d]) => ({
      title: `${d.label} page (${d.path})`, seoPreview: key,
      fields: [
        [`${key}Title`, 'Title', 'full', 'up to about 60 characters; the brand is added if missing', 'text', d.title],
        [`${key}Description`, 'Description', 'full', 'up to about 155 characters', 'textarea', d.description],
      ],
    })),
  ],
});

const toField = ([key, label, span = 'full', help = null, type = 'text', placeholder], optional) => ({
  key, label, help, type, placeholder, rows: 3, span: span === 'half' ? 'half' : undefined, required: !optional.includes(key),
});

const TIMELINE_FIELDS = [
  ['year', 'Year', 'half'], ['phase', 'Milestone label', 'half'], ['title', 'Title'], ['subtitle', 'Subtitle'],
  ['desc', 'Description', 'full', 'Shown on the About page', 'textarea'],
  ['image', 'Milestone image', 'full', 'Choose from the Media Library or upload', 'image'],
  ['metric', 'Highlight', 'half'], ['location', 'Location', 'half'],
];

const AboutTimelineEditor = ({ value, onChange, error }) => {
  const milestones = Array.isArray(value) && value.length ? value : DEFAULT_TIMELINE;
  const update = (index, key, nextValue) => onChange(milestones.map((item, i) => i === index ? { ...item, [key]: nextValue } : item));
  const move = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= milestones.length) return;
    const next = [...milestones];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };
  return (
    <div className="space-y-4">
      <p className="text-[12px] text-adm-muted">Edit the copy and image for each timeline card. Save this page, then use Publish to show updates on the website.</p>
      {error && <p role="alert" className="text-[12px] text-red-600">{error}</p>}
      {milestones.map((item, index) => (
        <article key={`${item.year}-${index}`} className="rounded-2xl border border-adm-border p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h4 className="text-[13px] font-semibold text-adm-fg">{item.year || `Milestone ${index + 1}`} · {item.phase || 'Untitled'}</h4>
            <div className="flex items-center gap-1">
              <button type="button" title="Move up" disabled={index === 0} onClick={() => move(index, -1)} className="p-1.5 rounded-lg text-adm-muted hover:bg-adm-fg/5 disabled:opacity-30"><ChevronUp className="w-4 h-4" /></button>
              <button type="button" title="Move down" disabled={index === milestones.length - 1} onClick={() => move(index, 1)} className="p-1.5 rounded-lg text-adm-muted hover:bg-adm-fg/5 disabled:opacity-30"><ChevronDown className="w-4 h-4" /></button>
              <button type="button" title="Remove milestone" disabled={milestones.length === 1} onClick={() => onChange(milestones.filter((_, i) => i !== index))} className="p-1.5 rounded-lg text-adm-muted hover:text-red-600 disabled:opacity-30"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
            {TIMELINE_FIELDS.map((spec) => {
              const [key] = spec;
              return <FormField key={`${index}-${key}`} field={toField(spec, [])} value={item[key]} onChange={(v) => update(index, key, v)} />;
            })}
          </div>
        </article>
      ))}
      <button type="button" onClick={() => onChange([...milestones, { year: '', phase: '', title: '', subtitle: '', desc: '', image: '', metric: '', location: '' }])} className="inline-flex items-center gap-1.5 text-[12px] font-medium text-adm-accent hover:underline">
        <Plus className="w-3.5 h-3.5" /> Add milestone
      </button>
    </div>
  );
};

// What Google will show, from the current (unsaved) text or the default
const SearchPreview = ({ pageKey, values }) => {
  const d = SEO_DEFAULTS[pageKey];
  const rawTitle = (values[`${pageKey}Title`] || d.title).trim();
  const title = /symmetry/i.test(rawTitle) ? rawTitle : `${rawTitle} | Symmetry Interiors`;
  const description = (values[`${pageKey}Description`] || d.description).trim();
  const long = (text, max) => text.length > max;
  return (
    <div className="rounded-xl border border-adm-border p-3 bg-adm-surface">
      <p className="text-[11px] text-adm-muted">Google preview · {window.location.host}{d.path === '/' ? '' : d.path}</p>
      <p className="text-[16px] leading-snug text-[#1a0dab] dark:text-[#8ab4f8] truncate">{title}</p>
      <p className="text-[12.5px] text-adm-fg/80 line-clamp-2">{description}</p>
      <p className={`mt-1 text-[11px] ${long(title, 60) || long(description, 160) ? 'text-amber-600 dark:text-amber-400' : 'text-adm-muted'}`}>
        Title {title.length} characters{long(title, 60) ? ' (Google may cut it short)' : ''} · description {description.length}{long(description, 160) ? ' (may be cut short)' : ''}
      </p>
    </div>
  );
};

export const AdminPageContent = () => {
  const [active, setActive] = useState('home');
  const [saved, setSaved] = useState(null); // {pages, optional}
  const [draft, setDraft] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [fieldError, setFieldError] = useState({});

  useEffect(() => {
    api('/admin/sections')
      .then((r) => { setSaved(r); setDraft(r.pages); })
      .catch((err) => setMessage({ kind: 'error', text: err.message }));
  }, []);

  const page = PAGES.find((p) => p.id === active);
  const values = draft[active] || {};
  const dirty = saved && JSON.stringify(values) !== JSON.stringify(saved.pages[active]);

  const save = async () => {
    setSaving(true);
    setMessage(null);
    setFieldError({});
    try {
      const r = await api(`/admin/sections/${active}`, { method: 'PUT', body: values });
      setSaved((s) => ({ ...s, pages: { ...s.pages, [active]: r.content } }));
      setDraft((d) => ({ ...d, [active]: r.content }));
      window.dispatchEvent(new Event(CONTENT_CHANGED_EVENT));
      setMessage({ kind: 'ok', text: 'Saved. Click Publish to update the website.' });
    } catch (err) {
      if (err.field) setFieldError({ [err.field]: err.message });
      setMessage({ kind: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title="Page Content" subtitle="Headlines, texts and company details shown on the website">
      <div className="space-y-5">
        <div className="inline-flex p-1 rounded-xl bg-adm-fg/5 overflow-x-auto max-w-full">
          {PAGES.map((p) => (
            <button
              key={p.id}
              onClick={() => { setActive(p.id); setMessage(null); setFieldError({}); }}
              className={`px-3.5 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap transition-all ${active === p.id ? 'bg-adm-surface text-adm-fg shadow-sm' : 'text-adm-muted hover:text-adm-fg'}`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {message && (
          <div role={message.kind === 'error' ? 'alert' : 'status'} className={`p-3 rounded-xl text-[13px] ${message.kind === 'error' ? 'bg-red-500/10 text-red-700 dark:text-red-400' : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'}`}>
            {message.text}
          </div>
        )}

        {saved && active === 'home' && <HomeImageOverview values={draft.home || {}} />}
        {saved && active === 'sourcing' && <SourcingImageOverview values={draft.sourcing || {}} />}

        {!saved ? (
          <p className="text-center text-adm-muted text-[13px] py-12">Loading…</p>
        ) : (
          <div className="adm-card p-6 space-y-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-adm-fg">{page.label}</h2>
                {page.help && <p className="text-[12px] text-adm-muted mt-0.5">{page.help}</p>}
              </div>
              <a href={page.link} target="_blank" rel="noreferrer" className="text-[12px] text-adm-accent inline-flex items-center gap-1 shrink-0">
                {page.linkLabel || 'Open page'} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            {page.groups.map((group) => (
              <section key={group.title} className="space-y-3">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-adm-muted">{group.title}</h3>
                {group.custom === 'aboutTimeline' ? (
                  <AboutTimelineEditor value={values.timelineMilestones} error={fieldError.timelineMilestones} onChange={(v) => {
                    setDraft((d) => ({ ...d, [active]: { ...d[active], timelineMilestones: v } }));
                    setFieldError((e) => ({ ...e, timelineMilestones: undefined }));
                  }} />
                ) : <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                  {group.fields.map((spec) => {
                    const field = toField(spec, saved.optional[active] || []);
                    return (
                      <FormField
                        key={`${active}-${field.key}`}
                        field={field}
                        value={values[field.key]}
                        error={fieldError[field.key]}
                        onChange={(v) => {
                          setDraft((d) => ({ ...d, [active]: { ...d[active], [field.key]: v } }));
                          setFieldError((e) => ({ ...e, [field.key]: undefined }));
                        }}
                      />
                    );
                  })}
                </div>}
                {group.seoPreview && <SearchPreview pageKey={group.seoPreview} values={values} />}
              </section>
            ))}
            <div className="pt-4 border-t border-adm-border flex items-center justify-between gap-3">
              <p className="text-[11px] text-adm-muted">{dirty ? 'You have unsaved changes on this page.' : 'Saved changes go live when you click Publish.'}</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={!dirty}
                  onClick={() => setDraft((d) => ({ ...d, [active]: saved.pages[active] }))}
                  className="px-4 py-2 bg-adm-fg/5 hover:bg-adm-fg/10 rounded-xl text-[13px] text-adm-fg disabled:opacity-40"
                >
                  Undo changes
                </button>
                <button
                  type="button"
                  disabled={!dirty || saving}
                  onClick={save}
                  className="px-5 py-2 bg-adm-accent hover:bg-adm-accent-hover rounded-xl text-[13px] text-adm-on-accent font-medium inline-flex items-center gap-2 disabled:opacity-40"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save {page.label}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminPageContent;
