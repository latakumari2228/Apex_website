import founderPhoto from './images/founder/aditya.webp';
import salesDashboard from './images/results/sales-dashboard.webp';
import apexLogo from './logo/apex-logo.svg';
import apexLogoWhite from './logo/apex-logo-white.svg';
import apexMark from './logo/apex-mark.svg';

export const LOGOS = { apex: apexLogo, apexWhite: apexLogoWhite, mark: apexMark };

export const FOUNDER_PHOTO = founderPhoto;

export const RESULT_SHOTS = { salesDashboard };

const BRAND_NAMES = {
  burger: 'Burger Bay',
  wobi: 'Woi Woi',
  odd: "OD'D",
  '9figr': '9FIGR',
  'aashi-co': 'Aashi.Co',
  'code-61': 'Code 61',
};

const titleCase = (slug) => slug.replace(/-/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase());

const brandFiles = import.meta.glob(['./images/brands/*.{webp,png,jpg,jpeg,svg}', '!**/market-img*'], {
  eager: true,
  import: 'default',
});

// Only numbered logo files (01-natty-garb.webp, 02-…) count as brand logos.
// Ad creatives or photos sitting in the same folder are ignored here.
const ALL_BRANDS = Object.keys(brandFiles)
  .filter((path) => /^\d{1,3}-/.test(path.split('/').pop()))
  .sort()
  .map((path) => {
    const slug = path
      .split('/')
      .pop()
      .replace(/\.\w+$/, '')
      .replace(/^\d+-/, '');
    return { name: BRAND_NAMES[slug] || titleCase(slug), src: brandFiles[path] };
  });

export const HERO_COUNT = 3;
export const HERO_BRANDS = ALL_BRANDS.slice(0, HERO_COUNT);
export const BRANDS = [...ALL_BRANDS.slice(HERO_COUNT), { name: null, src: null }];

const videoFiles = import.meta.glob('./video/*.{mp4,MP4,webm,mov}', { eager: true, import: 'default' });

export const VIDEO_FILE = Object.values(videoFiles)[0] || null;

// Shark Tank India photos. Any file named market-img*.{webp,png,jpg,jpeg} anywhere in src/assets is picked up,
// sorted by name. If the same name sits in two folders, it is used once.
const sharkFiles = import.meta.glob('./**/market-img*.{webp,png,jpg,jpeg,WEBP,PNG,JPG,JPEG}', {
  eager: true,
  import: 'default',
});

const sharkSeen = new Set();
export const SHARK_TANK_PHOTOS = Object.keys(sharkFiles)
  .sort((a, b) => a.split('/').pop().localeCompare(b.split('/').pop(), undefined, { numeric: true }))
  .filter((path) => {
    const key = path
      .split('/')
      .pop()
      .toLowerCase()
      .replace(/\.\w+$/, '')
      .replace(/[-_\s]/g, '');
    if (sharkSeen.has(key)) return false;
    sharkSeen.add(key);
    return true;
  })
  .map((path) => sharkFiles[path]);

// Ad creatives for the "Ads behind the numbers" gallery. Any image anywhere under src/assets/images can be used.
// Look one up by file name with creative('irish') or creative('01-burger-bay-irish-track-pants').
// Case, spaces, dashes, underscores and brackets in the name don't matter.
const creativeFiles = import.meta.glob('./images/**/*.{webp,png,jpg,jpeg,WEBP,PNG,JPG,JPEG}', {
  eager: true,
  import: 'default',
});

const normalize = (name) =>
  name
    .split('/')
    .pop()
    .toLowerCase()
    .replace(/\.\w+$/, '')
    .replace(/[^a-z0-9]/g, '');

const CREATIVES = {};
for (const path of Object.keys(creativeFiles).sort()) {
  const key = normalize(path);
  if (!CREATIVES[key]) CREATIVES[key] = creativeFiles[path];
}

export const creative = (...names) => {
  for (const n of names) {
    const hit = CREATIVES[normalize(n)];
    if (hit) return hit;
  }
  return null;
};

// Creative archive story videos (9:16). Put them in src/assets/video/reels/.
// Look one up by file name with reel('aureva-jewels-3') or reel('Aureva Jewels 3'); case, spaces and dashes
// don't matter, and a leading number like "01-" or "Copy of " is ignored. A .jpg/.webp with the same name is
// used as the poster frame.
const reelFiles = import.meta.glob('./video/reels/**/*.{mp4,MP4,webm,mov,MOV}', { eager: true, import: 'default' });
const reelPosters = import.meta.glob('./video/reels/**/*.{jpg,jpeg,webp,png}', { eager: true, import: 'default' });

const reelKey = (name) =>
  name
    .split('/')
    .pop()
    .toLowerCase()
    .replace(/\.\w+$/, '')
    .replace(/^copy of /, '')
    .replace(/^\d{1,3}-(?=\D|\d+\D)/, '')
    .replace(/[^a-z0-9]/g, '');

const indexBy = (files) => {
  const out = {};
  for (const path of Object.keys(files).sort()) {
    const key = reelKey(path);
    if (!out[key]) out[key] = files[path];
  }
  return out;
};

const REEL_INDEX = indexBy(reelFiles);
const POSTER_INDEX = indexBy(reelPosters);

export const reel = (...names) => {
  for (const n of names) {
    const key = reelKey(n);
    if (REEL_INDEX[key]) return { video: REEL_INDEX[key], poster: POSTER_INDEX[key] || null };
  }
  return { video: null, poster: null };
};


// Brand logo by name, e.g. brandLogo('Burger Bay') or brandLogo('sneakare'). Returns null if there is no logo.
export const brandLogo = (name) => {
  if (!name) return null;
  const key = normalize(name);
  const hit = [...HERO_BRANDS, ...BRANDS].find((b) => b.src && normalize(b.name) === key);
  return hit ? hit.src : null;
};
