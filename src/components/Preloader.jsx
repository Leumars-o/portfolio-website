import { useRef, useState } from 'react';
import { gsap, useGSAP, lockScroll, prefersReducedMotion } from '../lib/motion';
import { site } from '../content';

// Counts to 100, then lifts away like a curtain and hands over to the hero.
export default function Preloader({ onDone }) {
  const ref = useRef(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        setGone(true);
        onDone();
        return;
      }
      lockScroll(true);
      window.scrollTo(0, 0);
      const counter = { v: 0 };
      const num = ref.current.querySelector('[data-num]');
      const tl = gsap.timeline({
        onComplete: () => {
          lockScroll(false);
          setGone(true);
        },
      });
      tl.from('[data-name] > span', { yPercent: 110, stagger: 0.08, duration: 1 })
        .to(
          counter,
          {
            v: 100,
            duration: 1.6,
            ease: 'power2.inOut',
            onUpdate: () => {
              num.textContent = String(Math.round(counter.v)).padStart(3, '0');
            },
          },
          0
        )
        .to('[data-bar]', { scaleX: 1, duration: 1.6, ease: 'power2.inOut' }, 0)
        .to('[data-name] > span', { yPercent: -110, stagger: 0.05, duration: 0.8 }, '>-0.1')
        .add(onDone, '<0.2')
        .to(ref.current, { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '<');
    },
    { scope: ref }
  );

  if (gone) return null;

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-charcoal p-[var(--gutter)] text-paper"
      aria-hidden="true">
      <div className="eyebrow flex justify-between text-paper/60">
        <span>{site.role}</span>
        <span>{site.location}</span>
      </div>
      <div data-name className="overflow-hidden text-h1 font-semibold">
        {site.name.split(' ').map((w) => (
          <span key={w} className="mr-[0.25em] inline-block">
            {w}
          </span>
        ))}
      </div>
      <div>
        <div className="mb-3 flex items-end justify-between">
          <span data-num className="font-mono text-[clamp(3rem,8vw,6rem)] leading-none tabular-nums">
            000
          </span>
          <span className="eyebrow text-paper/60">Loading</span>
        </div>
        <div data-bar className="h-px w-full origin-left scale-x-0 bg-accent" />
      </div>
    </div>
  );
}
