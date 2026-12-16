import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion';

/**
 * Paragraph whose words light up from dim to full ink as it scrolls past.
 * `segments` is a list of { text, accent } or { node } (an inline element such as an image pill).
 */
export default function ScrubText({ segments, className = '', dimOpacity = 0.14 }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const words = ref.current.querySelectorAll('[data-w]');
      gsap.fromTo(
        words,
        { opacity: dimOpacity },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 82%',
            end: 'bottom 50%',
            scrub: 0.6,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <p ref={ref} className={className}>
      {segments.map((seg, i) =>
        seg.node ? (
          <span key={i} data-w className="inline-block align-middle">
            {seg.node}{' '}
          </span>
        ) : (
          seg.text.split(/\s+/).filter(Boolean).map((word, j) => (
            <span key={`${i}-${j}`} data-w className={seg.accent ? 'text-accent' : undefined}>
              {word}{' '}
            </span>
          ))
        )
      )}
    </p>
  );
}
