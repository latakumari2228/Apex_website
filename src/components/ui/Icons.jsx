export const Check = ({ className }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    aria-hidden="true"
  >
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const Cross = ({ className }) => (
  <svg
    className={className}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.6"
    aria-hidden="true"
  >
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const Search = ({ className }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);

export const Play = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5.5v13l11-6.5z" />
  </svg>
);

const PriceTag = () => (
  <>
    <path d="M3.5 12.5 12 4h8v8l-8.5 8.5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="16" cy="8" r="1.6" fill="currentColor" />
    <path d="M8.5 13.5l3 3M10.5 11.5l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </>
);
const Screenshot = () => (
  <>
    <path
      d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M8 15l3-3 2 2 3-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
);
const Guru = () => (
  <>
    <path d="M2 9.5h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M3.5 9.5h6.5v2.5a3.25 3.25 0 0 1-6.5 0zM14 9.5h6.5v2.5a3.25 3.25 0 0 1-6.5 0z" fill="currentColor" />
    <path d="M9 18c2 1.3 4 1.3 6 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </>
);
const Rocket = () => (
  <g transform="rotate(135 12 12)">
    <path
      d="M12 2.5c2.6 1.8 4 5 4 8.5l-1.5 3h-5L8 11c0-3.5 1.4-6.7 4-8.5z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="8.5" r="1.4" fill="currentColor" />
    <path
      d="M8.2 11.5 6 14.5h3M15.8 11.5 18 14.5h-3M10.5 17l1.5 3 1.5-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </g>
);

const AGENCY_ICONS = { tag: PriceTag, screenshot: Screenshot, guru: Guru, rocket: Rocket };

export function AgencyIcon({ name, size = 22 }) {
  const Shape = AGENCY_ICONS[name];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <Shape />
    </svg>
  );
}
