import { useRef } from 'react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../../lib/motion';

/**
 * Splits text into masked lines and slides the words (or chars) up into view.
 * `ready=false` holds the text hidden until a parent says go (e.g. after the preloader).
 * `scroll=false` plays immediately once ready instead of waiting for the viewport.
 */
export default function RevealText({
  as: Tag = 'div',
  children,
  className = '',
  by = 'words',
  delay = 0,
  stagger,
  ready = true,
  scroll = true,
  start = 'top 88%',
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: 1 });
        return;
      }
      if (!ready) {
        gsap.set(el, { autoAlpha: 0 });
        return;
      }
      gsap.set(el, { autoAlpha: 1 });

      const split = SplitText.create(el, {
        type: by === 'chars' ? 'lines,words,chars' : 'lines,words',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit(self) {
          const targets = by === 'chars' ? self.chars : self.words;
          return gsap.from(targets, {
            yPercent: 115,
            rotate: by === 'chars' ? 0 : 4,
            duration: 1.3,
            stagger: stagger ?? (by === 'chars' ? 0.025 : 0.06),
            delay,
            scrollTrigger: scroll ? { trigger: el, start, once: true } : undefined,
          });
        },
      });
      return () => split.revert();
    },
    { scope: ref, dependencies: [ready], revertOnUpdate: true }
  );

  return (
    <Tag ref={ref} className={className} style={{ visibility: 'hidden' }}>
      {children}
    </Tag>
  );
}
