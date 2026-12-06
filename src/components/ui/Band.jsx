import { forwardRef } from 'react';
import { cx } from '../../lib/fx.js';

const TONES = {
  white: 'bg-white',
  mist: 'bg-mist',
  dark: 'dark bg-ink text-white',
  blue: 'blueband bg-blue text-white',
};

const Band = forwardRef(function Band({ id, tone = 'white', className, wrap = true, wrapClass, children }, ref) {
  return (
    <section
      ref={ref}
      id={id}
      className={cx(
        'relative px-[max(5vw,18px)] py-[clamp(72px,9vw,128px)] mob:px-[18px] mob:py-16',
        TONES[tone],
        className
      )}
    >
      {wrap ? <Wrap className={wrapClass}>{children}</Wrap> : children}
    </section>
  );
});

export default Band;

export function Wrap({ className, children }) {
  return <div className={cx('mx-auto max-w-wrap', className)}>{children}</div>;
}
