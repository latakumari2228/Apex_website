# Component map

What you see on the page → the file that controls it.

| On the page | File | Edit here |
|---|---|---|
| Logo + "Book a call" (top) | `src/components/Header.jsx` | button text: `HEADER.cta` in `config/navigation.js` |
| Headline, punchline, VSL, first button | `src/components/Hero.jsx` | `HEADLINE`; video comes from `VIDEO` in `config/site.js` or `VIDEO_FILE` in `assets/index.js` |
| "The team behind…" + 4 stats | `src/components/ProofStrip.jsx` | `STATS` |
| 01 Portfolio (logos + report key) | `src/components/Portfolio.jsx` | logos come from `HERO_BRANDS`, `BRANDS` in `src/assets/index.js` |
| 02 Market overview (matrix + agency cards) | `src/components/MarketOverview.jsx` | `AGENCIES` (text + dot position) |
| 03 Business model (orbits + 4 pillars) | `src/components/BusinessModel.jsx` | `ROLES`, `PILLARS` |
| 04 Selected results (tabs, chart) | `src/components/Results.jsx` | `CASES` |
| 05 Guidance by stage (slider) | `src/components/Phases.jsx` | `PHASES` (+ `MAXL` for the slider range) |
| 06 Operating model (6 steps) | `src/components/Process.jsx` | `STEPS` |
| 07 Questions from founders | `src/components/Questions.jsx` | `FAQS`, `CHIPS` |
| 08 Risk factors (fit check) | `src/components/RiskFactors.jsx` | `NOT_A_FIT`, `GOOD_FIT`, `MESSAGES` |
| 09 Letter from the founder | `src/components/FounderLetter.jsx` | letter text, `STATS`, photo in `src/assets/images/founder/aditya.webp` |
| 10 Final CTA + calendar preview | `src/components/FinalCta.jsx` | `OPEN` (calendar cells); shows the live calendar when `CALENDAR_URL` is Calendly/Cal.com |
| Footer | `src/components/Footer.jsx` | links in `config/navigation.js` |

## Page-wide pieces (`src/components/overlays/`)

| Piece | File | Notes |
|---|---|---|
| "Your brand's revenue" tracker | `RevenueTracker.jsx` | pill top-right; card bottom-left on screens ≥1720px. Values in `STOPS` |
| Phone booking bar | `StickyCta.jsx` | shows after the hero button scrolls away, hides when another booking button is on screen |
| Idle toast | `IdleToast.jsx` | after 12s idle, once |
| Booking popup | `BookingModal.jsx` | link = `CALENDAR_URL` in `config/site.js` |

## Shared building blocks (`src/components/ui/`)

| File | What it is |
|---|---|
| `Band.jsx` | full-width section with padding + the 1200px column (`tone="white" / "mist" / "dark" / "blue"`) |
| `Reveal.jsx` | fades content up on first scroll into view (`d={2}` adds a delay) |
| `ChapterLabel.jsx` | "✕ 01 —— Portfolio", reads from `config/navigation.js` |
| `Button.jsx` | blue pill button (`book` opens the popup, `size="big"`, `variant="inv"`), plus `Cta` and `Small` |
| `Text.jsx` | keyword system: `K`, `M`, `X`, `C`, `Ci`, `Ph`, `Tag`, `Num`, `Pl`, `Lede` |
| `CountUp.jsx` | number that counts up when it scrolls into view |
| `ApexLogo.jsx` | `ApexLogo`, animated `HeroLogo`, `XMark` |
| `Icons.jsx` | check, cross, search, play, agency icons |

## Navigation

`src/config/navigation.js` holds every section id, its chapter number and label, and the footer links.
Chapter labels, anchor links, the revenue tracker and the footer all read from it, so a rename there updates everywhere.
