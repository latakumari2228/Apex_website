import { cx } from '../lib/fx.js';
import { BRANDS, HERO_BRANDS } from '../assets/index.js';
import Band from './ui/Band.jsx';
import Reveal from './ui/Reveal.jsx';
import ChapterLabel from './ui/ChapterLabel.jsx';
import { C, Hn, K, Lede, M, Tag, X } from './ui/Text.jsx';

const EMPTY = 'slot-empty border-[1.5px] border-dashed border-rule';
const AddText = ({ children }) => (
  <span className="text-[13px] font-semibold text-[#8A91A5] mob:text-center mob:text-[11.5px]">{children}</span>
);

export default function Portfolio() {
  return (
    <Band id="portfolio">
      <ChapterLabel section="portfolio" />
      <Reveal as="h2">
        Brands that stopped "testing agencies" and <K>started scaling.</K>
      </Reveal>

      <Reveal d={2} className="mt-11 grid grid-cols-3 gap-3.5 mob:mt-[30px] mob:grid-cols-1 mob:gap-2.5">
        {HERO_BRANDS.map((b, i) => (
          <div
            key={i}
            className={cx(
              'lgf relative grid h-[190px] place-items-center rounded-[22px] px-6 pb-3 pt-8 transition-[transform,box-shadow,border-color] duration-[350ms] hover:-translate-y-1 tab:h-[150px] tab:px-4 tab:pb-2 tab:pt-7 mob:h-[120px] mob:px-6 mob:pb-1.5 mob:pt-6',
              b.src
                ? 'border border-line bg-white shadow-[0_24px_50px_-34px_rgba(37,93,200,.55)] hover:shadow-[0_30px_60px_-30px_rgba(37,93,200,.7)]'
                : EMPTY,
            )}
          >
            <span className="absolute left-4 top-3.5 rounded-full bg-lime px-2.5 py-[3px] text-[11.5px] font-bold text-ink">
              Hero brand
            </span>
            {b.src ? (
              <span className="absolute inset-x-6 bottom-3 top-10 tab:inset-x-4 tab:bottom-2 tab:top-9 mob:inset-x-6 mob:bottom-1.5 mob:top-8">
                <img src={b.src} alt={b.name} className="h-full w-full object-contain" />
              </span>
            ) : (
              <AddText>+ Hero brand logo</AddText>
            )}
          </div>
        ))}
      </Reveal>

      <Reveal d={2} className="mt-3.5 grid grid-cols-5 gap-3 mob:grid-cols-3 mob:gap-2">
        {BRANDS.map((b, i) => (
          <div
            key={i}
            className={cx(
              'group grid h-28 place-items-center rounded-[18px] px-2 py-1 transition-[transform,background,box-shadow] duration-300 hover:-translate-y-[3px] mob:h-20 mob:rounded-[14px] mob:p-1',
              b.src
                ? 'border border-line bg-white hover:shadow-[0_16px_34px_-20px_rgba(11,13,18,.35)]'
                : cx(EMPTY, 'mob:hidden'),
            )}
          >
            {b.src ? (
              <img src={b.src} alt={b.name} loading="lazy" className="h-full w-full object-contain" />
            ) : (
              <AddText>Your logo here</AddText>
            )}
          </div>
        ))}
      </Reveal>

      <Reveal as={Lede}>
        Your logo would look great here.<C>just saying.</C>
      </Reveal>

      <Reveal className="guide mt-14 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-7 text-[15px] text-slate mob:gap-x-[18px] mob:gap-y-2.5 mob:text-sm">
        <strong className="mr-1 font-semibold text-ink">How to read this report:</strong>
        <Key>
          <K>Serif italic</K> the point
        </Key>
        <Key>
          <M>Highlighted</M> the promise
        </Key>
        <Key>
          <Tag>₹78 Cr+</Tag> a real number
        </Key>
        <Key>
          <Hn>Handwritten</Hn> us, being humble
        </Key>
        <Key>
          <X>Struck out</X> what other agencies do
        </Key>
      </Reveal>
    </Band>
  );
}

const Key = ({ children }) => <span className="g inline-flex items-center gap-2">{children}</span>;
