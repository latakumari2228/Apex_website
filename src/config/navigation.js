export const SECTIONS = [
  { id: 'top', chapter: null, label: 'Cover' },
  { id: 'behind', chapter: null, label: 'Key figures' },
  { id: 'portfolio', chapter: '01', label: 'Portfolio' },
  { id: 'sharks', chapter: '02', label: 'Shark Tank India' },
  { id: 'creatives', chapter: '03', label: 'Creative archive' },
  { id: 'market', chapter: '04', label: 'Market overview' },
  { id: 'why', chapter: '05', label: 'Business model' },
  { id: 'results', chapter: '06', label: 'Selected results' },
  { id: 'phases', chapter: '07', label: 'Guidance by stage' },
  { id: 'process', chapter: '08', label: 'Operating model' },
  { id: 'questions', chapter: '09', label: 'Questions from founders' },
  { id: 'fit', chapter: '10', label: 'Risk factors' },
  { id: 'founder', chapter: '11', label: 'Letter from the founder' },
  { id: 'book-section', chapter: '12', label: 'Guidance for next quarter' },
];

export const getSection = (id) => SECTIONS.find((s) => s.id === id);
export const sectionHref = (id) => `#${id}`;

export const BOOK_HREF = '#book';

export const HEADER = {
  logoHref: sectionHref('top'),
  cta: 'Book a call',
};

// The other pages of the site. They show in the top menu on every page (desktop and phone).
// Each page lives in its own folder: /pages-that-sell/index.html and /onboarding/index.html.
export const PAGES = [
  { label: 'Annual report', href: '/', key: 'home' },
  { label: 'Pages That Sell', href: '/pages-that-sell/', key: 'pages-that-sell' },
  { label: 'Client onboarding', href: '/onboarding/', key: 'onboarding' },
];

// TODO: replace each '#' with the real URL. Links left as '#' do nothing when clicked.
export const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'LinkedIn', href: '#' },
];

export const LEGAL_LINKS = [
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Refunds', href: '#' },
];
