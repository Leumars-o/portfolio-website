import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion';

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// Rolls each digit column into place when scrolled into view.
export default function Odometer({ value, prefix = '', suffix = '', className = '' }) {
  const ref = useRef(null);
  const digits = String(value).split('');

  useGSAP(
    () => {
      const cols = ref.current.querySelectorAll('[data-col]');
      cols.forEach((col) => {
        const target = Number(col.dataset.col);
        if (prefersReducedMotion()) {
          gsap.set(col, { yPercent: -target * 5 });
          return;
        }
        gsap.fromTo(
          col,
          { yPercent: 0 },
          {
            yPercent: -(target + 10) * 5,
            duration: 2.2,
            ease: 'expo',
            scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <span ref={ref} className={`inline-flex items-baseline tabular-nums ${className}`}>
      <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
      <span aria-hidden="true">{prefix}</span>
      <span className="inline-flex items-start overflow-hidden" aria-hidden="true" style={{ height: '1em', lineHeight: 1 }}>
        {digits.map((d, i) => (
          <span key={i} data-col={d} className="flex flex-none flex-col">
            {[...DIGITS, ...DIGITS].map((n, k) => (
              <span key={k} className="flex-none" style={{ height: '1em' }}>
                {n}
              </span>
            ))}
          </span>
        ))}
      </span>
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
}
