import { cx, track } from '../lib/fx.js';
import { CALENDAR_URL, SITE } from '../config/site.js';
import { toCalendarEmbed } from '../lib/links.js';
import Band from './ui/Band.jsx';
import Reveal from './ui/Reveal.jsx';
import ChapterLabel from './ui/ChapterLabel.jsx';
import Button, { Cta, Small } from './ui/Button.jsx';
import { C, K, Lede } from './ui/Text.jsx';

const EMBED = toCalendarEmbed(CALENDAR_URL);
const OPEN = [3, 4, 9, 11, 16, 18, 23];

export default function FinalCta() {
  return (
    <Band
      id="book-section"
      tone="dark"
      className="final overflow-hidden"
      wrapClass="flex flex-col items-center text-center"
    >
      <ChapterLabel section="book-section" />
      <Reveal as="h2" className="mx-auto max-w-[18ch]">
        You've read this far. Your competitors <K>stopped at the logos.</K>
      </Reveal>
      <Reveal as={Lede} className="mx-auto">
        Book a free 30-minute growth audit. You'll leave with the 3 things we'd fix first, whether you hire us or not.{' '}
        <C>We'd prefer you hire us. Obviously.</C>
      </Reveal>
      <Reveal as={Cta} center>
        <Button book where="final" size="big" block id="finalBtn" className="mob:w-full mob:justify-center">
          Book my free growth audit
        </Button>
      </Reveal>

      <Reveal className="mt-11 w-full max-w-[760px] rounded-3xl border border-line2 bg-ink-2 p-6 text-left mob:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[15px] text-frost">
          <b className="text-[17px] text-white">Pick a slot with {SITE.founder}</b>
          <span>30 min · video call</span>
        </div>
        {EMBED ? (
          <iframe
            src={EMBED}
            title="Book a call with Apex Consulting"
            className="mt-[18px] h-[640px] w-full rounded-2xl border-0 bg-white mob:h-[560px]"
          />
        ) : CALENDAR_URL ? (
          <div className="mt-[18px] flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#1E2534] p-5">
            <p className="text-[15px] text-frost">Choose a time that suits you on Calendly. It takes about a minute.</p>
            <Button
              href={CALENDAR_URL}
              variant="inv"
              className="mob:w-full mob:justify-center"
              onClick={() => track('calendar_open')}
            >
              Open Calendly
            </Button>
          </div>
        ) : (
          <>
            <div className="mt-[18px] grid grid-cols-7 gap-1.5" aria-hidden="true">
              {Array.from({ length: 28 }, (_, i) => (
                <i
                  key={i}
                  className={cx(
                    'block h-[clamp(26px,4.5vw,44px)] rounded-[10px]',
                    OPEN.includes(i) ? 'border border-sky/45 bg-blue/35' : 'bg-[#1E2534]'
                  )}
                />
              ))}
            </div>
            <p className="mt-4 text-sm text-slate2">Tap the button above to pick a time. It takes about a minute.</p>
          </>
        )}
      </Reveal>
      <Cta center className="!mt-[22px]">
        <Small>We take 4 new brands a quarter, because that's how many we can grow properly.</Small>
      </Cta>
    </Band>
  );
}
