# Apex Consulting website (3 pages)

One Vite project, three pages, one `npm run build`:

| Page | Address | Entry file | Code |
|---|---|---|---|
| Annual Report Vol. 07 (home) | `/` | `index.html` | `src/` (React + Tailwind) |
| Pages That Sell landing page | `/pages-that-sell/` | `pages-that-sell/index.html` | `src/pts/` (React + its own CSS) |
| Client onboarding brief | `/onboarding/` | `onboarding/index.html` | `onboarding/onboarding.css`, `onboarding/onboarding.js` |

The top menu on every page links to the other two (on phones it is the ☰ button). The page list is in
`src/config/navigation.js` → `PAGES`; the onboarding page has the same links written into `onboarding/onboarding.js`
(search for `site-nav`).

Each page keeps its own styles, so nothing on one page can change the look of another.
Pages That Sell reuses the home page's brand logos (`src/assets/images/brands/`) and Apex logo.

## New on the home page

- **02 Shark Tank India** (`src/components/SharkTank.jsx`, `#sharks`): Burger Bay and Sneakare.
  Burger Bay shows the real deal photo (`src/assets/images/shark-tank/market-img1.webp`); Sneakare shows its logo until you add photos.
  Fill `season` and `deal` in the `SHARKS` list to show them; empty ones stay hidden. Add pitch/handshake photos by file name in `photos`.
- **03 Creative archive** (`src/components/CreativeArchive.jsx`, `#creatives`): the 10 reels play as Stories in a phone frame
  (tap left/right, sound button, pauses on hover or hold and when scrolled away), and the 9 statics drift in a feed wall
  (hover or tap stops it, tap a post to open it full size). Videos are in `src/assets/video/reels/`, statics in `src/assets/images/ads/`.
  `brand: null` shows "Brand name needed" until you fill it in.
- Chapter numbers and the revenue tracker now include the two new sections. Styles for both are in `src/styles/report-sections.css`.
- The old ad gallery under the logos and the Shark Tank photo under the stats were removed, because the new sections show them.

## Hosting

Upload the `dist/` folder after `npm run build`. Each page is a real folder with its own `index.html`, so it works on any static host
(Netlify, Vercel, Hostinger, cPanel, S3). Keep the trailing slash in links: `/pages-that-sell/`, `/onboarding/`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

Node 18 or newer.

### Windows with Smart App Control

This project uses the WebAssembly builds of Rollup and esbuild (see `overrides` in `package.json`), so no `.node` or `.exe` build binaries get installed. That is what stops the "An Application Control policy has blocked this file" error. If you installed an older copy before, start clean:

```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json -ErrorAction SilentlyContinue
npm install
npm run dev
```

## Where things are

```
index.html                     home page: title, fonts, favicon
pages-that-sell/index.html     Pages That Sell page (code in src/pts/)
onboarding/                    Client onboarding page: index.html, onboarding.css, onboarding.js
vite.config.js                 lists the three pages for the build
public/favicon.svg             tab icon
src/
  assets/                      ALL images, logos and video live here
    index.js                   the one file that imports them (LOGOS, FOUNDER_PHOTO, HERO_BRANDS, BRANDS, VIDEO_FILE)
    images/brands/             client logos, 16:9 .webp, loaded automatically in name order
    images/founder/            founder photo
    logo/                      Apex logo (dark, white) + mark
    video/                     drop your VSL .mp4 here, it loads automatically
  config/navigation.js         every section id, chapter number + label, and the footer links
  config/site.js               site URL, CALENDAR_URL (booking), VIDEO (VSL link + poster), HOOK_HOUSE_URL
  App.jsx                      page order
  index.css                    Tailwind + the keyword system (.k .m .x .c …) and a few effects
  context/SiteContext.jsx      shared state: booking popup, tab-away title, analytics
  hooks/useInView.js           "has this scrolled into view yet?" (drives every reveal)
  lib/fx.js                    track(), cx(), reduceMotion, smooth()
  lib/links.js                 linkProps() (new tab + rel for external, disables '#'), video + calendar embed URLs
  components/
    Header.jsx                 logo, links to the other pages (☰ menu on phones), "Book a call"
    SharkTank.jsx              02 Shark Tank India deals
    CreativeArchive.jsx        03 stories player + feed wall + lightbox
    Hero.jsx                   cover: headline, punchline, VSL, first CTA
    ProofStrip.jsx             "the team behind…" + 4 count-up stats
    Portfolio.jsx              01 hero brands + logo wall + "how to read this report"
    MarketOverview.jsx         04 agency matrix + the 4 "other agencies"
    BusinessModel.jsx          05 typical agency vs Apex orbits + 4 pillars
    Results.jsx                06 case-study tabs, before/after, growth chart
    Phases.jsx                 07 revenue slider → phase 1/2/3 plan
    Process.jsx                08 6 steps that light up as you scroll
    Questions.jsx              09 searchable Q&A ("/" to search) + quick chips
    RiskFactors.jsx            10 not-a-fit list + fit-check switches
    FounderLetter.jsx          11 founder card + signed letter
    FinalCta.jsx               12 final CTA + calendar preview
    Footer.jsx                 footer
    overlays/                  RevenueTracker, StickyCta (phones), IdleToast, BookingModal
    ui/                        Band, Reveal, ChapterLabel, Button, Text (keyword system), CountUp, ApexLogo, Icons
```

See `COMPONENTS.md` for the full map of which file controls what.

## Filling in your content

The page has no visible placeholders, so nothing unfinished shows on the live site. Links you still need to add are marked `TODO` in `src/config/site.js` and `src/config/navigation.js`. The data lists sit at the top of each section file:

- **Booking link:** set `CALENDAR_URL` in `src/config/site.js`. A personal Calendly or Cal.com booking page (like `https://calendly.com/your-name/30min`) is embedded inline in the popup and in the final section; any other link opens in a new tab. Every "Book …" button uses it.
- **VSL video:** put your video file (.mp4, .webm or .mov) in `src/assets/video/`. It's picked up automatically, any file name works, and the hero shows its first frame and its length in minutes. Or set `VIDEO.url` in `src/config/site.js` to a YouTube, Vimeo or Loom link instead. Optional poster image: `VIDEO.poster`.
- **Client logos:** just drop a file into `src/assets/images/brands/`. Files load automatically in name order, so number them (`28-new-brand.webp`). The first 3 are the big "Hero brand" cards and the rest go on the logo wall, followed by one "+ Your brand" slot. Use a 16:9 canvas (for example 960×540) with the logo centred so every tile lines up. To fix how a name reads to screen readers, edit `BRAND_NAMES` in `src/assets/index.js`.
- **Founder photo / Apex logo:** replace the files in `src/assets/images/founder/` and `src/assets/logo/` (same file names, nothing else to change).
- **Case studies:** `CASES` in `Results.jsx` (one object per tab). Add a founder quote with `quote: { text: '…', by: 'Name, Brand' }`. Add a results screenshot with `proof: { src, caption }`: put the image in `src/assets/images/results/`, import it in `src/assets/index.js` and add it to `RESULT_SHOTS`. Women's Wear already uses `sales-dashboard.webp`. Quotes and screenshots stay hidden until you fill them in, and empty result tiles (`null`) are hidden too.
- **Key figures:** `STATS` in `ProofStrip.jsx`, `PILLARS` in `BusinessModel.jsx`, `STATS` in `FounderLetter.jsx`.
- **Phases, steps, Q&As:** `PHASES` in `Phases.jsx`, `STEPS` in `Process.jsx`, `FAQS` + `CHIPS` in `Questions.jsx`.
- **Chapter names / numbers:** `SECTIONS` in `src/config/navigation.js`.
- **Footer links:** `SOCIAL_LINKS` and `LEGAL_LINKS` in `src/config/navigation.js`. Links left as `'#'` do nothing (no jump to the top); real URLs open in a new tab safely. Set `HOOK_HOUSE_URL` in `site.js` to link the footer credit.
- **Revenue tracker values:** `STOPS` in `overlays/RevenueTracker.jsx`.

## The keyword system

Import from `components/ui/Text.jsx`:

| Component | Looks like | Means |
|---|---|---|
| `<K>` | blue serif italic | the point |
| `<M>` | lime highlighter (draws in on scroll) | the promise |
| `<Num>` / `<Tag>` | mono numbers | a real number |
| `<C>` | `// grey mono` line | us being humble |
| `<Ci>` | `// grey` inline | aside |
| `<X>` | red strike-through | what other agencies do |
| `<Ph>` | yellow dashed box | placeholder to fill in (not used on the page right now) |

## Styling notes

- Colours, fonts and animations live in `tailwind.config.js` (`blue`, `sky`, `ink`, `mist`, `lime`, `red` …).
- The page's own breakpoints are custom variants: `tab:` (≤980px), `mob:` (≤700px), `sm6:` (≤600px), `xs:` (≤420px), `xxs:` (≤380px), `wide:` (≥1720px). `ink:` styles something inside a dark band, `onblue:` inside the blue founder band.
- Visitors who turn on "reduce motion" get every section fully shown, without animation.
- Analytics: `track()` in `src/lib/fx.js` sends `cta_click` (with the button's location) to Meta Pixel / GA4 / GTM if they're on the page.

## Git + VS Code

```bash
cd apex-annual-report-react
git init && git add . && git commit -m "Apex annual report landing page"
git remote add origin https://github.com/<you>/apex-annual-report-react.git
git push -u origin main
```

Open the folder in VS Code with **File → Open Folder…**, then run `npm install` and `npm run dev` in the terminal.

## Shark Tank photos

Put photos anywhere under `src/assets/images/` and name them in the `SHARKS` list at the top of `src/components/SharkTank.jsx`
(`photos: { pitch, handshake, deal }`). One photo shows as a single big polaroid; two or three make the collage.
#   A p e x _ w e b s i t e  
 