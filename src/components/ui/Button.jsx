import { forwardRef } from 'react';
import { BOOK_HREF } from '../../config/navigation.js';
import { useSite } from '../../context/SiteContext.jsx';
import { cx } from '../../lib/fx.js';
import { isExternal } from '../../lib/links.js';

const BASE =
  'group inline-flex min-h-[56px] cursor-pointer items-center gap-3 rounded-full border-0 bg-blue px-7 py-[18px] text-[17px] font-semibold text-white no-underline shadow-[0_14px_34px_-12px_rgba(37,93,200,.75)] transition-[transform,box-shadow,background] duration-[250ms] hover:-translate-y-0.5 hover:bg-blue-hover hover:shadow-[0_20px_40px_-12px_rgba(37,93,200,.9)] mob:px-[22px] mob:py-4 mob:text-base';

const SIZES = {
  md: '',
  big: '!min-h-[64px] !px-9 !py-[22px] !text-[19px] mob:!min-h-[58px] mob:!px-6 mob:!py-[18px] mob:!text-[17px]',
};

const VARIANTS = {
  primary: '',
  inv: '!bg-white !text-blue !shadow-[0_14px_34px_-12px_rgba(0,0,0,.4)]',
};

export default function Button({
  children,
  book = false,
  where = 'button',
  href,
  size = 'md',
  variant = 'primary',
  block = false,
  nudge = false,
  arrow = true,
  className,
  onClick,
  ...rest
}) {
  const { openBooking } = useSite();
  const handle = (e) => {
    if (book) {
      e.preventDefault();
      openBooking(where);
    }
    if (onClick) onClick(e);
  };
  return (
    <a
      href={href || (book ? BOOK_HREF : '#')}
      data-book={book ? where : undefined}
      onClick={handle}
      {...(!book && isExternal(href) && { target: '_blank', rel: 'noopener noreferrer' })}
      className={cx(
        BASE,
        SIZES[size],
        VARIANTS[variant],
        block && 'mob:w-full mob:justify-center',
        nudge && 'animate-nudge',
        className
      )}
      {...rest}
    >
      {children}
      {arrow && (
        <span
          className="inline-block transition-transform duration-[250ms] group-hover:translate-x-1"
          aria-hidden="true"
        >
          →
        </span>
      )}
    </a>
  );
}

export const Cta = forwardRef(function Cta({ center = false, className, children }, ref) {
  return (
    <div
      ref={ref}
      className={cx(
        'cta mt-11 flex flex-col items-start gap-3.5',
        center && 'center items-center text-center',
        className
      )}
    >
      {children}
    </div>
  );
});

export function Small({ className, children }) {
  return (
    <small className={cx('max-w-[52ch] text-[15px] text-slate ink:text-haze onblue:text-haze', className)}>
      {children}
    </small>
  );
}
