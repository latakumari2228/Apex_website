import { useId } from 'react';
import { SITE } from '../config/site.js';
import { FOUNDER_PHOTO } from '../assets/index.js';
import Band from './ui/Band.jsx';
import Reveal from './ui/Reveal.jsx';
import ChapterLabel from './ui/ChapterLabel.jsx';
import Button from './ui/Button.jsx';
import { ApexLogo } from './ui/ApexLogo.jsx';
import { K, M } from './ui/Text.jsx';

const STATS = [
  ['7', 'years running Apex'],
  ['35+', 'people on the team'],
  ['₹1 Cr+', 'a month, own store'],
];

const P = ({ children }) => (
  <p className="mt-[18px] font-serif text-[clamp(19px,1.8vw,22px)] leading-[1.55] text-[#262B38] mob:text-lg">
    {children}
  </p>
);

function Stamp() {
  const id = `sc${useId().replace(/:/g, '')}`;
  return (
    <svg
      className="stamp absolute right-[30px] top-[150px] h-28 w-28 text-blue"
      viewBox="0 0 120 120"
      aria-hidden="true"
    >
      <defs>
        <path id={id} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="1" />
      <text
        fontFamily="Inter Tight, sans-serif"
        fontSize="10.2"
        fontWeight="700"
        letterSpacing="1.5"
        fill="currentColor"
      >
        <textPath href={`#${id}`}>SEVEN YEARS · STILL HERE · APEX ·</textPath>
      </text>
      <text
        x="60"
        y="68"
        textAnchor="middle"
        fontFamily="Instrument Serif, serif"
        fontStyle="italic"
        fontSize="26"
        fill="currentColor"
      >
        7 yrs
      </text>
    </svg>
  );
}

export default function FounderLetter() {
  return (
    <Band id="founder" tone="blue">
      <ChapterLabel section="founder" />
      <div className="grid grid-cols-[minmax(0,.62fr)_minmax(0,1.38fr)] items-start gap-7 tab:grid-cols-1">
        <Reveal
          as="aside"
          className="sticky top-24 rounded-[26px] border border-white/20 bg-white/[.08] p-5 text-white tab:static mob:p-4"
        >
          <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[18px] bg-[radial-gradient(120%_80%_at_30%_10%,#4C83EA,#163E8F_55%,#0B0D12)] tab:aspect-[16/10]">
            <img
              src={FOUNDER_PHOTO}
              alt={`${SITE.founder}, founder of Apex Consulting`}
              width="720"
              height="900"
              className="absolute inset-0 h-full w-full object-cover object-[40%_30%] mob:object-[50%_18%]"
            />
          </div>
          <p className="mt-4 text-2xl font-semibold tracking-[-.02em]">{SITE.founder}</p>
          <p className="text-[15px] text-ice">Founder, Apex Consulting</p>
          <ul className="mb-5 mt-4 list-none border-t border-white/20 p-0">
            {STATS.map(([n, l]) => (
              <li
                key={l}
                className="flex items-baseline justify-between gap-2.5 border-b border-white/20 py-2.5 text-sm text-ice mob:justify-start mob:gap-3"
              >
                <b className="text-lg text-white !font-sans font-semibold tracking-[-.035em] tabular-nums mob:min-w-[58px] mob:text-[17px]">
                  {n}
                </b>
                <span>{l}</span>
              </li>
            ))}
          </ul>
          <Button
            book
            where="founder-card"
            variant="inv"
            className="w-full justify-center !px-[18px] !py-3.5 !text-[15px]"
          >
            Book a call with {SITE.founder}
          </Button>
        </Reveal>

        <Reveal
          as="article"
          d={2}
          className="letter relative overflow-hidden rounded-[28px] border-t-[6px] border-lime bg-white p-[clamp(28px,5vw,64px)] text-ink shadow-[0_50px_100px_-40px_rgba(0,0,0,.5)] mob:rounded-[22px] mob:px-5 mob:py-6"
        >
          <div className="mb-[30px] flex items-center justify-between gap-4 border-b border-line pb-5 mob:pr-[70px]">
            <ApexLogo color="#1C5DC9" x="#000" className="h-[47px] w-28" />
            <span className="text-right text-[13px] leading-[1.45] text-slate mob:hidden">
              From the desk of {SITE.founder}
              <br />
              Ahmedabad · {SITE.volume}
            </span>
          </div>
          <Stamp />
          <h2 className="max-w-none pr-[130px] text-[clamp(30px,3.6vw,46px)] mob:pr-0">From one founder to another.</h2>
          <p className="mt-[22px] font-hand text-[32px] leading-[1.55] text-blue">Dear founder,</p>
          <P>
            Seven years ago, Apex was a laptop and a lot of confidence. Today it's{' '}
            <b className="font-semibold">35+ people</b>, <b className="font-semibold">₹78 Cr+ in ad spend</b> and a
            client list I'm proud of.
          </P>
          <P>
            We've had plenty of chances to grow faster by signing every brand that asked. We didn't. I've seen what
            happens when an agency has 80 clients and 8 people, and{' '}
            <M>I'd rather have fewer brands and grow every one of them properly.</M> That's why 25 of the 46 brands
            we've worked with are still with us.
          </P>
          <P>
            We also run our own store at ₹1 Cr+/month, so when I tell you something works,{' '}
            <K>it's because we've already paid to find out.</K>
          </P>
          <P>If you're building something real and want a team that treats it like their own, book a call.</P>
          <span className="sig mt-[26px] block w-max font-hand text-[54px] leading-none text-blue">{SITE.founder}</span>
          <p className="ps mt-5 inline-block -rotate-[1.5deg] px-[.1em] font-hand text-[31px] leading-[1.55] text-ink">
            <b className="font-semibold text-blue">P.S.</b> I'll probably reply right after leg day.
          </p>
        </Reveal>
      </div>
    </Band>
  );
}
