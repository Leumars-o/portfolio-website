import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../../lib/motion';

/**
 * Infinite marquee. Speeds up with scroll velocity and flips direction
 * with scroll direction, then eases back to its base speed.
 */
export default function Marquee({ children, duration = 30, reverse = false, className = '' }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const track = ref.current.querySelector('.marquee');
      const tween = gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration, ease: 'none', repeat: -1 }
      );
      // Start deep into the timeline so a reversed play never hits time 0.
      tween.totalTime(duration * 100);
      let dir = 1;
      const st = ScrollTrigger.create({
        onUpdate(self) {
          if (self.direction !== dir) dir = self.direction;
          const boost = Math.min(Math.abs(self.getVelocity()) / 300, 5);
          gsap.to(tween, {
            timeScale: dir * (1 + boost),
            duration: 0.2,
            overwrite: true,
            onComplete: () =>
              gsap.to(tween, { timeScale: dir, duration: 1.2, overwrite: true }),
          });
        },
      });
      return () => st.kill();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="marquee">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
