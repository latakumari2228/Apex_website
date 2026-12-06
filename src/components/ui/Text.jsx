import { forwardRef } from 'react';
import { useInView } from '../../hooks/useInView.js';
import { cx } from '../../lib/fx.js';

export const K = ({ className, children }) => <span className={cx('k', className)}>{children}</span>;

export function M({ className, children }) {
  const [ref, inView] = useInView();
  return (
    <span ref={ref} className={cx('m', inView && 'in', className)}>
      {children}
    </span>
  );
}

export function X({ className, children }) {
  const [ref, inView] = useInView();
  return (
    <span ref={ref} className={cx('x', inView && 'in', className)}>
      {children}
    </span>
  );
}

export const C = ({ className, children }) => <span className={cx('c', className)}>{children}</span>;
export const Hn = ({ className, children }) => <span className={cx('hn', className)}>{children}</span>;
export const Ci = ({ className, children }) => <span className={cx('ci', className)}>{children}</span>;
export const Ph = ({ className, children }) => <span className={cx('ph', className)}>{children}</span>;
export const Tag = ({ className, children }) => <span className={cx('tag', className)}>{children}</span>;
export const Num = ({ className, children }) => <span className={cx('num', className)}>{children}</span>;

export const Pl = ({ children }) => <span className="pl">{children}</span>;
export const Pl2 = ({ children }) => <span className="pl2">{children}</span>;

export const Lede = forwardRef(function Lede({ className, children, ...rest }, ref) {
  return (
    <p
      ref={ref}
      className={cx(
        'mt-5 max-w-[60ch] text-[clamp(18px,1.6vw,21px)] leading-[1.55] text-slate ink:text-haze onblue:text-haze mob:text-[17px]',
        className
      )}
      {...rest}
    >
      {children}
    </p>
  );
});
