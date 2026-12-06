// Image URLs sized for the screen. Three kinds of image can be resized on request:
//   Cloudinary  https://res.cloudinary.com/<cloud>/image/upload/<transformations>/v<version>/<public_id>
//   Unsplash    https://images.unsplash.com/photo-…?auto=format&w=…   (placeholder photos until the client's own)
//   Our design photos /images/…/name.jpeg, which ship with WebP copies (scripts/optimize-images.mjs)
// Both CDNs send AVIF/WebP to browsers that support it. Any other URL passes through untouched.
//
// The API builds the same URLs to preload each page's main photo (symmetry_backend app/seo_images.py):
// change both together, or the browser downloads the photo twice.

const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?:([^/]*_[^/]*)\/)?(v\d+\/.+)$/;
const UNSPLASH = /^https:\/\/images\.unsplash\.com\//;
const ROOT = import.meta.env.BASE_URL.replace(/\/$/, '');
const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'pft7pzaf';
const LOCAL_CLOUDINARY_FOLDERS = [
  ['/images/hero/', 'banners'],
  ['/images/home/', 'banners'],
  ['/images/projects/', 'projects'],
  ['/images/instagram/', 'misc'],
  ['/drive_products/', 'products'],
];

export const isCloudinary = (url) => typeof url === 'string' && CLOUDINARY.test(url);
export const isUnsplash = (url) => typeof url === 'string' && UNSPLASH.test(url);
export const localCloudinaryAsset = (url) => {
  if (typeof url !== 'string') return null;
  const match = LOCAL_CLOUDINARY_FOLDERS.find(([prefix]) => url.startsWith(prefix));
  if (!match) return null;
  const filename = url.slice(match[0].length).split('/').pop();
  const publicId = filename?.replace(/\.[^.]+$/, '');
  return publicId ? `symmetry/${match[1]}/${publicId}` : null;
};

export const isLocalCloudinary = (url) => Boolean(localCloudinaryAsset(url));
const isResizable = (url) => isCloudinary(url) || isUnsplash(url) || isLocalCloudinary(url);

const localCloudinaryUrl = (url, { width, quality = 'auto' } = {}) => {
  const publicId = localCloudinaryAsset(url);
  if (!publicId) return url;
  const transformations = [`f_auto`, `q_${quality}`, 'c_limit'];
  if (width) transformations.push(`w_${width}`);
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformations.join(',')}/${publicId}`;
};

export const cloudinaryUrl = (url, { width, quality = 'auto', blur = false } = {}) => {
  const match = isCloudinary(url) && url.match(CLOUDINARY);
  if (!match) return url;
  const parts = ['f_auto', `q_${quality}`, 'c_limit'];
  if (width) parts.push(`w_${width}`);
  if (blur) parts.push('e_blur:1000');
  return `${match[1]}${parts.join(',')}/${match[3]}`;
};

// Unsplash (imgix): keep the photo's crop settings, set format, width and quality; drop a fixed
// height so a wider version keeps its proportions
const unsplashUrl = (url, { width, quality = 70, blur = false } = {}) => {
  const u = new URL(url);
  u.searchParams.set('auto', 'format');
  u.searchParams.delete('h');
  if (width) u.searchParams.set('w', String(width));
  u.searchParams.set('q', String(quality));
  if (blur) u.searchParams.set('blur', '200');
  return u.toString();
};

// One URL at a given width, whichever CDN the image is on
export const sizedUrl = (url, options = {}) => {
  if (isCloudinary(url)) return cloudinaryUrl(url, options);
  if (isUnsplash(url)) return unsplashUrl(url, { ...options, quality: options.quality === 1 ? 10 : undefined });
  if (isLocalCloudinary(url)) return localCloudinaryUrl(url, options);
  return url;
};

export const DEFAULT_WIDTHS = [400, 800, 1200, 1600, 2400];
export const HERO_WIDTHS = [800, 1280, 1600, 2048, 2560];
const DESIGN_WIDTHS = [828, 1280, 2048];

export const srcSet = (url, widths = DEFAULT_WIDTHS) =>
  isResizable(url) ? widths.map((w) => `${sizedUrl(url, { width: w })} ${w}w`).join(', ') : undefined;

// ~300-byte blurred preview shown while the real image loads
export const placeholderUrl = (url) => (isResizable(url) ? sizedUrl(url, { width: 32, quality: 1, blur: true }) : undefined);

// Our design photos: the JPEG stays as fallback, browsers pick the smallest WebP copy that fits
export const designImage = (jpegPath, sizes = '100vw') => {
  if (isLocalCloudinary(jpegPath)) {
    return {
      src: sizedUrl(jpegPath, { width: 1600 }),
      srcSet: srcSet(jpegPath, DESIGN_WIDTHS),
      sizes,
    };
  }
  const base = ROOT + jpegPath.replace(/\.jpe?g$/i, '');
  return {
    src: ROOT + jpegPath,
    srcSet: DESIGN_WIDTHS.map((w) => `${base}-${w}.webp ${w}w`).join(', '),
    sizes,
  };
};

// <img> props for a full-width photo (slideshow, page banner) from any source
export const heroImageProps = (src, sizes = '100vw') => {
  if (!src) return null;
  if (isResizable(src)) return { src: sizedUrl(src, { width: 1600 }), srcSet: srcSet(src, HERO_WIDTHS), sizes };
  if (src.startsWith('/images/') && /\.jpe?g$/i.test(src)) return designImage(src, sizes);
  return { src };
};
