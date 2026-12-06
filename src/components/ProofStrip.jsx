import Band from './ui/Band.jsx';
import Reveal from './ui/Reveal.jsx';
import CountUp from './ui/CountUp.jsx';
import { C } from './ui/Text.jsx';


const STATS = [
  { to: 46, label: 'D2C brands worked with' },
  { to: 78, pre: '₹', suf: ' Cr+', label: 'in ad spend, managed' },
  { to: 35, suf: '+', label: 'people on the team' },
  { to: 1, pre: '₹', suf: ' Cr+', label: 'a month, from our own store' },
];

export default function ProofStrip() {
  return (
    <Band id="behind" tone="dark" className="border-t border-line2 pt-6">
      <Reveal as="p" className="text-center font-serif text-[clamp(24px,2.6vw,34px)] italic text-haze mob:text-[22px]">
        Apex is the performance marketing team behind…
      </Reveal>
      <div className="mt-7 grid grid-cols-4 gap-px overflow-hidden rounded-3xl mob:mt-[22px] mob:rounded-[20px] border border-line2 bg-line2 tab:grid-cols-2">
        {STATS.map((s, i) => (
          <Reveal
            key={s.label}
            d={i + 1}
            className="flex flex-col gap-2 bg-ink px-[26px] py-[30px] mob:gap-1.5 mob:px-4 mob:py-5"
          >
            <CountUp
              to={s.to}
              pre={s.pre}
              suf={s.suf}
              className="text-[clamp(34px,3.6vw,52px)] leading-none text-white !font-sans font-semibold tracking-[-.035em] tabular-nums mob:whitespace-nowrap mob:text-[32px]"
            />
            <span className="text-[15px] text-slate2 mob:text-[13.5px] mob:leading-[1.35]">{s.label}</span>
          </Reveal>
        ))}
      </div>
      <Reveal as="p" className="pb-n mt-[26px] text-center text-lg text-haze mob:text-base">
        …and a few <a href="#sharks" className="text-inherit underline decoration-lime decoration-2 underline-offset-4">Shark Tank India deals.</a><C>We don't bring it up much. (We just did.)</C>
      </Reveal>
    </Band>
  );
}
