import { useRef, useState } from 'react';
import { gsap, useGSAP, Draggable } from '../lib/motion';
import { education } from '../content';
import SectionHead from './SectionHead';
import { Arrow } from './ui/Icon';

/**
 * Draggable carousel with inertia, prev/next buttons and a progress line.
 * Cards tilt slightly with drag velocity.
 */
export default function Education() {
  const ref = useRef(null);
  const trackRef = useRef(null);
  const dragRef = useRef(null);
  const syncRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useGSAP(
    () => {
      const track = trackRef.current;
      const viewport = track.parentElement;
      const bar = ref.current.querySelector('[data-progress]');
      const cards = track.querySelectorAll('[data-edu-card]');
      const skewTo = gsap.quickTo(cards, 'rotation', { duration: 0.6, ease: 'power3' });

      const minX = () => Math.min(0, viewport.clientWidth - track.scrollWidth);
      let lastX = 0;

      const sync = () => {
        const x = gsap.getProperty(track, 'x');
        const min = minX();
        const p = min === 0 ? 1 : x / min;
        gsap.set(bar, { scaleX: Math.max(0.08, Math.min(1, p)) });
        setAtStart(x >= -2);
        setAtEnd(x <= min + 2);
        skewTo(gsap.utils.clamp(-4, 4, (x - lastX) * 0.15));
        lastX = x;
      };

      const [drag] = Draggable.create(track, {
        type: 'x',
        inertia: true,
        bounds: { minX: minX(), maxX: 0 },
        edgeResistance: 0.85,
        allowNativeTouchScrolling: true,
        zIndexBoost: false,
        onDrag: sync,
        onThrowUpdate: sync,
        onThrowComplete: () => skewTo(0),
        onRelease: () => skewTo(0),
      });
      dragRef.current = drag;
      syncRef.current = sync;

      const onResize = () => {
        drag.applyBounds({ minX: minX(), maxX: 0 });
        sync();
      };
      window.addEventListener('resize', onResize);
      sync();

      gsap.from(cards, {
        x: 120,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 1.4,
        scrollTrigger: { trigger: track, start: 'top 85%', once: true },
      });

      return () => window.removeEventListener('resize', onResize);
    },
    { scope: ref }
  );

  const step = (dir) => {
    const track = trackRef.current;
    const card = track.querySelector('[data-edu-card]');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const w = card.offsetWidth + gap;
    const min = Math.min(0, track.parentElement.clientWidth - track.scrollWidth);
    const x = gsap.getProperty(track, 'x');
    const target = gsap.utils.clamp(min, 0, Math.round((x - dir * w) / w) * w);
    gsap.to(track, {
      x: target,
      duration: 1,
      onUpdate: () => {
        dragRef.current?.update();
        syncRef.current?.();
      },
      onComplete: () => gsap.to(track.querySelectorAll('[data-edu-card]'), { rotation: 0, duration: 0.6 }),
    });
  };

  return (
    <section
      id="education"
      ref={ref}
      className="section-pad grain relative overflow-hidden rounded-[1.25rem] bg-charcoal text-paper">
      <div className="wrap">
        <SectionHead index={5} eyebrow="Education and training" title="Always learning" light />
      </div>

      <div className="wrap mt-14 md:mt-20">
        <div className="overflow-visible" data-cursor="Drag">
          <ol ref={trackRef} className="flex w-max cursor-grab gap-4 active:cursor-grabbing md:gap-6">
            {education.map((e, i) => (
              <li
                key={e.course}
                data-edu-card
                className="group flex h-[min(26rem,62svh)] w-[78vw] shrink-0 select-none flex-col justify-between rounded-[0.6rem] border border-paper/15 bg-paper/[0.03] p-6 transition-colors duration-500 hover:border-accent sm:w-[22rem] md:w-[26rem] md:p-8">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[clamp(3rem,6vw,5rem)] leading-none text-paper/15 transition-colors duration-500 group-hover:text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="chip border-paper/25 text-paper/70">{e.dates}</span>
                </div>
                <div>
                  <p className="eyebrow mb-3 text-paper/50">{e.provider}</p>
                  <h3 className="text-h3 font-semibold">{e.course}</h3>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex items-center gap-6">
          <div className="relative h-px flex-1 bg-paper/15">
            <div data-progress className="absolute inset-0 origin-left scale-x-[0.08] bg-accent" />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={atStart}
              aria-label="Previous"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-paper/25 transition-colors hover:border-paper hover:bg-paper hover:text-ink disabled:pointer-events-none disabled:opacity-30">
              <Arrow direction="left" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={atEnd}
              aria-label="Next"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-paper/25 transition-colors hover:border-paper hover:bg-paper hover:text-ink disabled:pointer-events-none disabled:opacity-30">
              <Arrow direction="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
