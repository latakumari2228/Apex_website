import plugin from 'tailwindcss/plugin';

export default {
  // Tailwind is used on the home page only. Pages That Sell (src/pts) and onboarding have their own CSS.
  content: ['./index.html', './src/**/*.{js,jsx}', '!./src/pts/**'],
  theme: {
    extend: {
      colors: {
        blue: { DEFAULT: '#255DC8', dark: '#1B4AA6', hover: '#2A68DC' },
        sky: '#8FB0FF',
        ink: { DEFAULT: '#0B0D12', 2: '#131824', 3: '#1B2130', foot: '#07080C' },
        mist: '#F8F9FF',
        line: '#E2E6F2',
        line2: 'rgba(255,255,255,.1)',
        slate: { DEFAULT: '#5B6275' },
        slate2: '#98A1B8',
        lime: '#C6FF3D',
        red: { DEFAULT: '#E5484D' },
        haze: '#C9D1E4',
        frost: '#DDE3F0',
        ice: '#DCE6FF',
        steel: '#2A3142',
        rule: '#C9CFDF',
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Menlo', 'monospace'],
        hand: ['Caveat', 'cursive'],
      },
      maxWidth: { wrap: '1200px' },
      transitionTimingFunction: {
        reveal: 'cubic-bezier(.2,.7,.2,1)',
        bounce: 'cubic-bezier(.3,1.6,.5,1)',
        pop: 'cubic-bezier(.3,1.5,.5,1)',
      },
      keyframes: {
        fade: { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'none' } },
        nudge: {
          '0%': { boxShadow: '0 0 0 0 rgba(198,255,61,.6)' },
          '100%': { boxShadow: '0 0 0 18px rgba(198,255,61,0)' },
        },
        glow: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(37,93,200,.45)' },
          '50%': { boxShadow: '0 0 0 14px rgba(37,93,200,0)' },
        },
        orbit: { to: { transform: 'rotate(360deg)' } },
        youp: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(229,72,77,.55),0 0 22px rgba(229,72,77,.5)' },
          '50%': { boxShadow: '0 0 0 10px rgba(229,72,77,0),0 0 22px rgba(229,72,77,.5)' },
        },
        slidein: { from: { opacity: '0', transform: 'translateX(-8px)' }, to: { opacity: '1', transform: 'none' } },
        rise: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        fade: 'fade .6s ease',
        'fade-fast': 'fade .5s ease',
        'fade-modal': 'fade .3s ease',
        nudge: 'nudge 1.2s ease 2',
        glow: 'glow 2.4s ease-in-out infinite',
        orbit: 'orbit 48s linear infinite',
        'orbit-rev': 'orbit 48s linear infinite reverse',
        'orbit-you': 'orbit 48s linear infinite reverse, youp 1.8s ease-in-out infinite',
        slidein: 'slidein .5s ease both',
        rise: 'rise .45s ease both',
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      addVariant('ink', '.dark &');
      addVariant('onblue', '.blueband &');

      addVariant('wide', '@media (min-width: 1720px)');
      addVariant('tab', '@media (max-width: 980px)');
      addVariant('mob', '@media (max-width: 700px)');
      addVariant('sm6', '@media (max-width: 600px)');
      addVariant('xs', '@media (max-width: 420px)');
      addVariant('xxs', '@media (max-width: 380px)');
    }),
  ],
};
