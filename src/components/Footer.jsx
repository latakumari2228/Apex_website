import { LEGAL_LINKS, SOCIAL_LINKS, sectionHref } from '../config/navigation.js';
import { HOOK_HOUSE_URL, SITE } from '../config/site.js';
import { linkProps } from '../lib/links.js';
import { ApexLogo } from './ui/ApexLogo.jsx';
import { C } from './ui/Text.jsx';

export default function Footer() {
  return (
    <footer className="bg-ink-foot px-[max(5vw,18px)] pb-[110px] pt-14 text-[15px] text-haze mob:pb-24">
      <div className="mx-auto flex max-w-wrap flex-wrap justify-between gap-x-10 gap-y-5">
        <div>
          <a href={sectionHref('top')} aria-label="Apex Consulting" className="flex text-white no-underline">
            <ApexLogo className="h-9 w-[86px]" />
          </a>
          <p className="mt-2.5">
            Performance marketing for D2C brands since {SITE.since} · {SITE.city}
          </p>
          <p className="mt-1.5">
            Also from Apex:{' '}
            {HOOK_HOUSE_URL ? (
              <a {...linkProps(HOOK_HOUSE_URL)} className="font-bold text-white underline-offset-4 hover:underline">
                Hook House
              </a>
            ) : (
              <b className="text-white">Hook House</b>
            )}{' '}
            (UGC + influencer marketing)
          </p>
          <C className="mt-[22px] text-slate2">
            Still scrolling? That's the kind of attention we get for our clients' ads.
          </C>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {[...SOCIAL_LINKS, ...LEGAL_LINKS].map((l) => (
            <a key={l.label} {...linkProps(l.href)} className="text-frost no-underline hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
