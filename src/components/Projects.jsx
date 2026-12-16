import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion';
import { projects } from '../content';
import SectionHead from './SectionHead';
import ProjectArt from './ProjectArt';
import RevealText from './ui/RevealText';
import Magnetic from './ui/Magnetic';
import { Arrow } from './ui/Icon';

const TAB_H = 2.4; // rem; height of a folder tab
const STEP = 1.6; // rem; how much each stacked card sits below the previous one

// Folder tab positions, so stacked tabs stay readable.
const tabLeft = (i) => `${4 + ((i * 23) % 70)}%`;

function ProjectCard({ project, index, total }) {
  const { name, kind, description, detail, tags, links, art, theme, slug } = project;
  const top = `calc(var(--nav-h) + ${index * STEP + TAB_H}rem)`;
  return (
    // Stacks (sticky) from md up; on phones the cards are a plain list.
    <article
      data-card
      className={`md:sticky ${index === total - 1 ? '' : 'mb-[4.5rem] md:mb-[18vh]'}`}
      style={{ top, zIndex: index + 1, '--card-top': top }}
      aria-labelledby={`project-${slug}`}>
      <div
        data-card-inner
        className="relative origin-top rounded-[0.6rem]"
        style={{ backgroundColor: theme.bg, color: theme.ink }}>
        {/* darkens slightly as the next card covers this one */}
        <div data-card-shade aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 rounded-[0.6rem] bg-ink opacity-0" />
        {/* folder tab */}
        <div
          className="absolute -top-[2.35rem] flex h-[2.4rem] items-center whitespace-nowrap rounded-t-[0.6rem] px-4 font-mono text-[0.72rem] uppercase tracking-[0.06em]"
          style={{ left: tabLeft(index), backgroundColor: theme.bg }}>
          work › {slug}
        </div>

        <div className="card-body grid gap-6 p-6 md:grid-cols-12 md:gap-8 md:p-10">
          <div className="flex flex-col md:col-span-6">
            <p className="eyebrow opacity-70">
              {String(index + 1).padStart(2, '0')} · {kind}
            </p>
            <h3
              id={`project-${slug}`}
              className="mt-4 text-[clamp(2.4rem,5.4vw,5.25rem)] font-bold uppercase leading-[0.88] tracking-[-0.05em]">
              {name}
            </h3>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed md:text-[1.1rem]">{description}</p>
            {detail && <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed opacity-75">{detail}</p>}
            <ul className="mt-6 flex flex-wrap gap-2">
              {tags.map((t) => (
                <li key={t} className="chip" style={{ borderColor: 'currentColor' }}>
                  {t}
                </li>
              ))}
            </ul>
            {links.length > 0 && (
              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                {links.map((l, li) => (
                  <Magnetic key={l.url}>
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="Open"
                      className="inline-flex items-center gap-3 rounded-full border px-6 py-3.5 text-[0.95rem] font-semibold transition-transform duration-500 ease-expo hover:scale-[1.04]"
                      style={
                        li === 0
                          ? { backgroundColor: theme.ink, color: theme.bg, borderColor: theme.ink }
                          : { borderColor: 'currentColor' }
                      }>
                      {l.label} <Arrow />
                    </a>
                  </Magnetic>
                ))}
              </div>
            )}
          </div>
          <div
            className="order-first h-[26svh] md:order-none md:col-span-6 md:h-auto"
            aria-hidden="true">
            <ProjectArt type={art} />
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = gsap.utils.toArray('[data-card]', ref.current);
      const mm = gsap.matchMedia();

      cards.forEach((card, i) => {
        // Draw the illustration on when the card arrives.
        const lines = card.querySelectorAll('.draw-in');
        if (lines.length) {
          gsap.from(lines, {
            drawSVG: 0,
            duration: 1.6,
            stagger: 0.015,
            ease: 'power2.inOut',
            scrollTrigger: { trigger: card, start: 'top 75%', once: true },
          });
        }
        // Earlier cards sink back as the next one slides over them (stacking layouts only).
        const next = cards[i + 1];
        if (next) mm.add('(min-width: 768px)', () => {
          // Explicit from-values: tweening from an unset value would start at 0
          // (an earlier `filter: brightness()` tween blacked the card out this way).
          const scrub = { trigger: next, start: 'top bottom', end: 'top 30%', scrub: true };
          gsap.fromTo(card.querySelector('[data-card-inner]'), { scale: 1 }, { scale: 0.94, ease: 'none', scrollTrigger: scrub });
          gsap.fromTo(card.querySelector('[data-card-shade]'), { opacity: 0 }, { opacity: 0.08, ease: 'none', scrollTrigger: scrub });
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section id="projects" ref={ref} className="section-pad relative bg-paper">
      <div className="wrap">
        <SectionHead index={3} eyebrow="Case studies" title="Projects" count={projects.filter((p) => p.art !== 'github').length}>
          <RevealText as="p" className="mt-6 max-w-xl text-lg text-ink/70">
            A selection of things I&apos;ve built, with what each one does and how it was made.
          </RevealText>
        </SectionHead>

        <div className="mt-20 md:mt-28">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} total={projects.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
