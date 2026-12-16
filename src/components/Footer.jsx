import { useRef } from 'react';
import { gsap, useGSAP, scrollToTarget, prefersReducedMotion } from '../lib/motion';
import { navLinks, site, activeSocials } from '../content';
import Clock from './Clock';
import Roll from './ui/Roll';
import { Arrow } from './ui/Icon';

export default function Footer() {
  const ref = useRef(null);

  useGSAP(
    () => {
      // Size the wordmark so it spans the full content width exactly.
      const mark = ref.current.querySelector('[data-mark]');
      const fit = () => {
        const cs = getComputedStyle(mark);
        const avail = mark.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        mark.style.fontSize = '100px';
        const natural = [...mark.children].reduce((w, c) => w + c.getBoundingClientRect().width, 0);
        mark.style.fontSize = `${Math.floor((100 * avail) / natural * 100) / 100}px`;
      };
      fit();
      document.fonts?.ready.then(fit);
      window.addEventListener('resize', fit);
      const cleanup = () => window.removeEventListener('resize', fit);
      if (prefersReducedMotion()) return cleanup;
      gsap.from('[data-mark] > span', {
        yPercent: 100,
        stagger: 0.03,
        duration: 1.4,
        scrollTrigger: { trigger: '[data-mark]', start: 'top 95%', once: true },
      });
      return cleanup;
    },
    { scope: ref }
  );

  const go = (e, id) => {
    e.preventDefault();
    scrollToTarget(id);
  };

  return (
    <footer ref={ref} className="grain relative overflow-hidden rounded-t-[1.25rem] bg-ink pt-16 text-paper md:pt-24">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="text-h3 font-semibold">Have a role or a project in mind?</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-flex items-center gap-2 text-lg text-paper/80 hover:text-paper">
            <Roll>{site.email}</Roll> <Arrow className="h-3.5 w-3.5" />
          </a>
        </div>

        <nav aria-label="Footer" className="md:col-span-2 md:col-start-6">
          <p className="eyebrow mb-4 text-paper/40">Navigation</p>
          <ul className="flex flex-col gap-1.5">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={(e) => go(e, l.id)}>
                  <Roll>{l.title}</Roll>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="eyebrow mb-4 text-paper/40">Socials</p>
          <ul className="flex flex-col gap-1.5">
            {activeSocials().map((s) => (
              <li key={s.id}>
                <a href={s.url} target={s.id === 'email' ? undefined : '_blank'} rel="noreferrer">
                  <Roll>{s.label}</Roll>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-4 text-paper/40">Local time</p>
          <p>{site.location}</p>
          <Clock showDate className="eyebrow mt-1 block text-paper/60" />
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="btn btn-ghost-light mt-8">
            Back to top <Arrow direction="up" />
          </button>
        </div>
      </div>

      <div className="wrap mt-20 flex justify-between border-t border-paper/10 pt-5 text-sm text-paper/40">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>{site.role}</span>
      </div>

      <p
        data-mark
        aria-hidden="true"
        className="mt-6 flex overflow-hidden whitespace-nowrap px-[var(--gutter)] pb-2 text-[10vw] font-bold uppercase leading-[0.8] tracking-[-0.06em] text-paper">
        {site.name.split('').map((c, i) => (
          <span key={i} className="inline-block">
            {c === ' ' ? ' ' : c}
          </span>
        ))}
      </p>
    </footer>
  );
}
