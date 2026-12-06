import { getSection } from '../../config/navigation.js';
import { useInView } from '../../hooks/useInView.js';
import { cx } from '../../lib/fx.js';
import { revealClass } from './Reveal.jsx';
import { XMark } from './ApexLogo.jsx';

export default function ChapterLabel({ section, reveal = true }) {
  const s = getSection(section);
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={cx(
        'lab mb-[22px] mob:mb-4 flex items-center gap-3 text-sm font-medium text-slate ink:text-slate2 onblue:text-ice',
        reveal ? revealClass(inView) : inView && 'in'
      )}
    >
      <b className="inline-flex items-center gap-2 font-mono text-[13px] font-medium text-blue ink:text-sky onblue:text-white">
        <XMark className="xmk h-[21px] w-[18px] flex-none" />
        {s.chapter}
      </b>
      <i className="h-px flex-[0_0_40px] bg-current opacity-40" />
      {s.label}
    </div>
  );
}
