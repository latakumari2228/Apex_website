import { useEffect, useRef, useState } from 'react';
import { cx, smooth } from '../../lib/fx.js';

const STOPS = [
  ['top', 2, 'Day 0. Same ads as everyone.'],
  ['behind', 2.2, 'Reading the fine print.'],
  ['portfolio', 2.6, "Checking who's winning."],
  ['sharks', 2.75, 'Sharks took a bite.'],
  ['creatives', 2.9, 'Better ads, finally.'],
  ['market', 1.6, 'Agency #3. Still flat.'],
  ['why', 3.5, 'Found a team that cares.'],
  ['results', 12, 'First real scale.'],
  ['phases', 24, 'Phase 2 problems. Good problems.'],
  ['process', 42, 'Systems in place.'],
  ['questions', 58, 'Doubts, handled.'],
  ['fit', 72, 'Fit confirmed.'],
  ['founder', 88, 'Almost there.'],
  ['book-section', 110, 'Your real curve gets built on the call.'],
];
const N = 90;

const fmtR = (v) =>
  v >= 99.5
    ? `₹${(v / 100).toFixed(1).replace('.0', '')} Cr`
    : v < 10
      ? `₹${v.toFixed(1).replace('.0', '')}L`
      : `₹${Math.round(v)}L`;
const yOf = (v) => 50 - (Math.log(v / 1.4) / Math.log(115 / 1.4)) * 44;
const phaseOf = (v) => (v < 10 ? 'Phase 1' : v < 50 ? 'Phase 2' : 'Phase 3');

export default function RevenueTracker() {
  const [s, setS] = useState({ v: 2, i: 0, d: '', on: false, pillOn: false });
  const [bump, setBump] = useState(false);
  const lastPh = useRef('Phase 1');

  useEffect(() => {
    let tops = [];
    let samples = [];
    let raf = 0;

    const valAt = (y) => {
      let i = 0;
      while (i < tops.length - 1 && y >= tops[i + 1]) i++;
      if (i === tops.length - 1) return [STOPS[i][1], i];
      const t = Math.max(0, Math.min(1, (y - tops[i]) / (tops[i + 1] - tops[i])));
      return [STOPS[i][1] + (STOPS[i + 1][1] - STOPS[i][1]) * smooth(t), i];
    };
    const measure = () => {
      tops = STOPS.map(([id]) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      samples = Array.from({ length: N + 1 }, (_, i) => valAt((i / N) * maxS + window.innerHeight * 0.45)[0]);
    };
    const update = () => {
      raf = 0;
      if (!tops.length) measure();
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const [v, i] = valAt(window.scrollY + window.innerHeight * 0.45);
      const k = Math.min(N, Math.max(1, Math.round((window.scrollY / maxS) * N)));
      const pts = samples.slice(0, k + 1).map((sv, j) => [(j / N) * 200, yOf(j === k ? v : sv)]);
      const d = pts.map((q, j) => `${j ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');
      const ph = phaseOf(v);
      if (ph !== lastPh.current) {
        lastPh.current = ph;
        setBump(true);
        setTimeout(() => setBump(false), 700);
      }
      setS({
        v,
        i,
        d,
        endX: pts[pts.length - 1][0],
        on: window.scrollY > window.innerHeight * 0.5,
        pillOn: window.scrollY > window.innerHeight * 0.55,
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const ro = new ResizeObserver(() => {
      measure();
      update();
    });
    ro.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    measure();
    update();
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const f = fmtR(s.v);
  const ph = phaseOf(s.v);

  return (
    <>
      <span
        aria-hidden="true"
        className={cx(
          'pointer-events-none fixed right-3.5 top-3.5 z-[46] inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-lime/30 bg-[rgba(11,13,18,.86)] py-1.5 pl-3.5 pr-2 text-sm text-white backdrop-blur-md transition-[opacity,transform,box-shadow] duration-[400ms] ease-reveal wide:hidden mob:right-2.5 mob:top-2.5 mob:gap-1.5 mob:py-[5px] mob:pl-2.5 mob:pr-1.5 mob:text-[13px]',
          s.pillOn ? 'translate-y-0 opacity-100' : '-translate-y-3.5 opacity-0',
          bump
            ? 'shadow-[0_0_0_3px_rgba(198,255,61,.45),0_12px_30px_-12px_rgba(0,0,0,.55)]'
            : 'shadow-[0_12px_30px_-12px_rgba(0,0,0,.55)]'
        )}
      >
        <span className="text-[13px] text-slate2 mob:hidden">Your brand</span>
        <span className="num min-w-[7.2ch] font-medium text-lime">
          {f}/mo {s.i === 3 ? '↓' : '↑'}
        </span>
        <svg className="h-[22px] w-[70px] mob:hidden" viewBox="0 0 200 54" preserveAspectRatio="none">
          <path
            d={s.d}
            fill="none"
            stroke="#C6FF3D"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
        </svg>
        <span className="rounded-full bg-lime px-[9px] py-[3px] text-[11px] font-bold text-ink mob:px-[7px] mob:py-0.5 mob:text-[10px]">
          {ph}
        </span>
      </span>

      <aside
        aria-hidden="true"
        style={{ left: 'calc((100vw - 1200px) / 2 - 280px)' }}
        className={cx(
          'pointer-events-none fixed bottom-[18px] z-[45] hidden w-60 rounded-[18px] border border-white/[.12] bg-[rgba(11,13,18,.9)] px-3.5 pb-3 pt-3.5 text-white backdrop-blur-md transition-[transform,opacity,box-shadow] duration-500 ease-reveal wide:block',
          s.on ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          bump
            ? 'shadow-[0_0_0_3px_rgba(198,255,61,.55),0_20px_50px_-20px_rgba(0,0,0,.6)]'
            : 'shadow-[0_20px_50px_-20px_rgba(0,0,0,.6)]'
        )}
      >
        <div className="flex items-center justify-between text-xs text-slate2">
          <span>Your brand's revenue</span>
          <em className="rounded-[5px] border border-white/[.16] px-[5px] font-mono text-[10.5px] not-italic">
            illustrative
          </em>
        </div>
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="num text-[28px] tracking-[-.03em]">{f}</span>
          <span className="text-xs text-slate2">/ month</span>
          <span className="ml-auto self-center rounded-full bg-lime px-2 py-0.5 text-[11px] font-bold text-ink">
            {ph}
          </span>
        </div>
        <svg className="mt-1.5 h-[54px] w-full" viewBox="0 0 200 54" preserveAspectRatio="none">
          <defs>
            <linearGradient id="trk-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#C6FF3D" stopOpacity=".28" />
              <stop offset="1" stopColor="#C6FF3D" stopOpacity="0" />
            </linearGradient>
          </defs>
          {s.d && <path d={`${s.d} L${s.endX.toFixed(1)} 54 L0 54 Z`} fill="url(#trk-grad)" />}
          <path
            d={s.d}
            fill="none"
            stroke="#C6FF3D"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="mt-1.5 min-h-[1.3em] text-[12.5px] text-frost">{STOPS[s.i][2]}</div>
      </aside>
    </>
  );
}
