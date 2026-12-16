import { useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from '../lib/motion';
import { experiences, site } from '../content';
import SectionHead from './SectionHead';
import Magnetic from './ui/Magnetic';
import { Arrow } from './ui/Icon';

function Row({ item, index, open, onToggle }) {
  const panelRef = useRef(null);
  const id = `exp-${index}`;

  useGSAP(
    () => {
      const panel = panelRef.current;
      const reduce = prefersReducedMotion();
      gsap.to(panel, {
        height: open ? 'auto' : 0,
        duration: reduce ? 0 : 0.9,
        ease: 'expo',
        onComplete: () => ScrollTrigger.refresh(),
      });
      if (open && !reduce) {
        gsap.fromTo(
          panel.querySelectorAll('li'),
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.05, duration: 0.8, delay: 0.1 }
        );
      }
    },
    { dependencies: [open] }
  );

  return (
    <li className="border-t border-ink/15 last:border-b">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-7 text-left md:grid-cols-12 md:py-9">
          <span className="eyebrow col-span-2 text-dim md:col-span-3">
            {item.start} — {item.end}
          </span>
          <span className="col-start-1 row-start-2 text-h3 font-semibold transition-transform duration-700 ease-expo group-hover:translate-x-2 md:col-span-5 md:col-start-auto md:row-start-auto">
            {item.role}
          </span>
          <span className="col-start-1 row-start-3 text-base text-ink/70 md:col-span-3 md:col-start-auto md:row-start-auto">
            {item.company}
            <span className="block text-sm text-dim">{item.location}</span>
          </span>
          <span className="col-start-2 row-start-2 flex justify-end md:col-span-1 md:col-start-auto md:row-start-auto">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 ease-expo ${
                open ? 'rotate-45 border-accent bg-accent text-paper' : 'border-ink/20 group-hover:border-ink'
              }`}>
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M8 2v12M2 8h12" />
              </svg>
            </span>
          </span>
        </button>
      </h3>
      <div id={id} ref={panelRef} className="h-0 overflow-hidden" role="region" aria-label={`${item.role}, ${item.company}`}>
        <ul className="grid gap-3 pb-10 md:grid-cols-12">
          {item.points.map((p) => (
            <li key={p} className="flex gap-3 text-[1.02rem] leading-relaxed text-ink/80 md:col-span-8 md:col-start-4">
              <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Experience() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="experience" className="section-pad relative bg-paper">
      <div className="wrap">
        <SectionHead index={4} eyebrow="What I've done so far" title="Work Experience">
          {site.cvUrl && (
            <div className="mt-8">
              <Magnetic>
                <a href={site.cvUrl} download="Samuel-Okechukwu-CV.pdf" className="btn btn-ghost">
                  Download CV <Arrow direction="down" />
                </a>
              </Magnetic>
            </div>
          )}
        </SectionHead>

        <ol className="mt-16 md:mt-24">
          {experiences.map((item, i) => (
            <Row
              key={item.company}
              item={item}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
