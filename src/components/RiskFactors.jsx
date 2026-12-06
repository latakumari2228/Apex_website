import { useState } from 'react';
import Band from './ui/Band.jsx';
import Reveal from './ui/Reveal.jsx';
import ChapterLabel from './ui/ChapterLabel.jsx';
import Button from './ui/Button.jsx';
import CountUp from './ui/CountUp.jsx';
import { Cross } from './ui/Icons.jsx';
import { C, Hn, K, Pl2 } from './ui/Text.jsx';

const NOT_A_FIT = [
  <>
    Want the cheapest agency in India <Hn>they exist, and Google will find them</Hn>
  </>,
  'Want 10x growth by next Friday',
  'Want to "try us out" for a month',
  'Want someone to "just run the ads" without touching the product, website or retention',
  'Change agencies every 3 months to see what happens',
];

const GOOD_FIT = [
  'Have a product people already like, and want to scale it properly',
  <>Already have steady monthly sales, or are ready to invest seriously in growth</>,
  "Want a partner who will tell you the truth, even when it's not what you hoped to hear",
  'Think long term: years, not campaigns',
];

const MESSAGES = [
  "Tick what's true. We'll wait.",
  'Promising. Keep going.',
  "Promising. Let's talk anyway.",
  'Very likely a fit.',
  "You're exactly who we built this for.",
];

export default function RiskFactors() {
  const [ticks, setTicks] = useState(() => GOOD_FIT.map(() => false));
  const n = ticks.filter(Boolean).length;

  return (
    <Band id="fit" tone="mist">
      <ChapterLabel section="fit" />
      <Reveal as="h2">
        We're not for everyone. <K>That's on purpose.</K>
      </Reveal>
      <Reveal className="mt-[26px] flex max-w-[900px] flex-wrap items-baseline gap-x-3.5 gap-y-1.5 text-[clamp(19px,2vw,24px)] font-medium tracking-[-.015em] mob:text-[19px]">
        <span>
          <CountUp as="b" to={46} className="mr-1 text-[1.5em] font-medium text-blue" /> brands have worked with us.
        </span>
        <span>
          <CountUp as="b" to={25} className="mr-1 text-[1.5em] font-medium text-blue" /> still do.
        </span>
        <span>
          Most of the other 21 have <Pl2>vanished from the map.</Pl2>
        </span>
        <C className="mt-1 basis-full text-[15px]">We're not saying it's related. We're just saying.</C>
      </Reveal>

      <div className="mt-[52px] grid grid-cols-2 gap-5 mob:grid-cols-1">
        <Reveal className="rounded-3xl border border-line bg-white p-[30px] mob:p-[22px]">
          <h3 className="mb-4 text-xl mob:text-lg">We're probably not a fit if you:</h3>
          <ul className="m-0 grid list-none gap-1 p-0">
            {NOT_A_FIT.map((t, i) => (
              <li
                key={i}
                className="grid grid-cols-[26px_minmax(0,1fr)] gap-2.5 border-b border-line py-2.5 text-base text-slate"
              >
                <Cross className="mt-[3px] text-red" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal d={2} className="rounded-3xl border border-line bg-white p-[30px] mob:p-[22px]">
          <h3 className="mb-4 text-xl mob:text-lg">
            We're probably a great fit if you:
            <C className="!font-normal mob:!mt-1 mob:!text-[13px]">Tick what's true.</C>
          </h3>
          {GOOD_FIT.map((t, i) => (
            <label
              key={i}
              className="grid cursor-pointer grid-cols-[minmax(0,1fr)_48px] items-center gap-3.5 border-b border-line py-3 text-base"
            >
              <span>{t}</span>
              <input
                type="checkbox"
                className="peer sr-only"
                checked={ticks[i]}
                onChange={() => setTicks((all) => all.map((v, j) => (j === i ? !v : v)))}
              />
              <span className="relative h-7 w-[46px] rounded-full bg-[#DCE1EE] transition-colors duration-[250ms] after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-[0_2px_6px_rgba(0,0,0,.2)] after:transition-transform after:duration-[250ms] after:content-[''] peer-checked:bg-blue peer-checked:after:translate-x-[18px] peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime" />
            </label>
          ))}
          <div className="mt-[22px] h-2.5 overflow-hidden rounded-[10px] bg-mist">
            <i
              className="block h-full bg-gradient-to-r from-sky to-blue transition-[width] duration-500 ease-reveal"
              style={{ width: `${(n / 4) * 100}%` }}
            />
          </div>
          <p className="mt-3.5 min-h-[1.6em] text-[17px] font-semibold">{MESSAGES[n]}</p>
          {n >= 3 && (
            <Button book where="fit-check" className="mt-3 animate-fade-fast">
              You're exactly who we built this for. Book a call
            </Button>
          )}
        </Reveal>
      </div>

      <Reveal as="p" className="mt-10 font-serif text-[clamp(24px,2.6vw,34px)] italic text-blue mob:leading-[1.25]">
        Still here? Good sign. Fit brands usually are.
      </Reveal>
    </Band>
  );
}
