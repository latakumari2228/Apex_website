import { useInView } from '../../hooks/useInView.js';
import { cx } from '../../lib/fx.js';

const DELAYS = ['', '', 'delay-100', 'delay-200', 'delay-300'];

export const revealClass = (inView, d = 1, tx) =>
  cx(
    tx || 'transition-[opacity,transform] duration-700 ease-reveal',
    DELAYS[d],
    inView ? 'in' : 'translate-y-[18px] opacity-0'
  );

export default function Reveal({ as: Tag = 'div', d = 1, tx, className, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={cx(revealClass(inView, d, tx), className)} {...rest}>
      {children}
    </Tag>
  );
}
