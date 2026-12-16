import { useRef } from 'react';
import { gsap, useGSAP, scrollToTarget, prefersReducedMotion } from '../lib/motion';
import { hero, site, activeSocials } from '../content';
import portrait from '../assets/personal/samuel-cutout.webp';
import RevealText from './ui/RevealText';
import Magnetic from './ui/Magnetic';
import Marquee from './ui/Marquee';
import Roll from './ui/Roll';
import { Arrow, BrandIcon } from './ui/Icon';

// The heading is rendered twice: solid behind the portrait, outlined in front of it,
// so the letters read as passing behind him without losing legibility.
function Heading({ ready, outline = false }) {
  const stroke = outline
    ? 'text-transparent [-webkit-text-stroke:1.5px_#0b0b0a] [paint-order:stroke]'
    : 'text-ink';
  const Tag = outline ? 'div' : 'h1';
  return (
    <Tag
      className={`font-semibold uppercase ${stroke}`}
      aria-hidden={outline || undefined}>
      <RevealText as="span" ready={ready} scroll={false} delay={0.1} className="block text-display">
        {hero.heading.split(' ').slice(0, -1).join(' ')}
      </RevealText>
      <span data-hero-line2 className="block">
        <RevealText as="span" ready={ready} scroll={false} by="chars" delay={0.25} className="block text-display-xl">
          {hero.heading.split(' ').slice(-1)[0]}
        </RevealText>
      </span>
    </Tag>
  );
}

export default function Hero({ ready }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const img = ref.current.querySelector('[data-portrait]');
      const reduce = prefersReducedMotion();
      if (!ready) {
        if (!reduce) gsap.set([img, '[data-hero-fade]'], { autoAlpha: 0 });
        return;
      }
      if (reduce) return;

      gsap.fromTo(img, { autoAlpha: 0, yPercent: 14, scale: 1.06 }, { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1.8, delay: 0.15 });
      gsap.fromTo('[data-hero-fade]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 1.2, delay: 0.6 });

      // Scroll parallax.
      const scrub = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('[data-portrait-wrap]', { yPercent: 18, ease: 'none', scrollTrigger: scrub });
      gsap.to('[data-hero-line2]', { xPercent: -10, ease: 'none', scrollTrigger: scrub });

      // Pointer drift.
      if (window.matchMedia('(pointer: fine)').matches) {
        const xTo = gsap.quickTo(img, 'x', { duration: 1.2, ease: 'power3' });
        const rTo = gsap.quickTo(img, 'rotation', { duration: 1.2, ease: 'power3' });
        const move = (e) => {
          const n = e.clientX / window.innerWidth - 0.5;
          xTo(n * 28);
          rTo(n * 1.5);
        };
        window.addEventListener('pointermove', move);
        return () => window.removeEventListener('pointermove', move);
      }
    },
    { scope: ref, dependencies: [ready], revertOnUpdate: true }
  );

  const socials = activeSocials().filter((s) => s.id !== 'email');

  return (
    <>
      <section
        id="top"
        ref={ref}
        className="grain relative isolate overflow-hidden bg-paper pt-[var(--nav-h)] md:min-h-[100svh]">
        <div className="wrap eyebrow flex justify-between pt-4 text-dim" data-hero-fade>
          <span>({site.role})</span>
          <span>Based in {site.location}</span>
        </div>

        {/* Solid heading sits behind the portrait (z-0); the outlined copy sits
            in front of it (z-20) in an identical box, so the two line up exactly. */}
        <div className="relative">
          <div className="wrap relative z-0 pt-[4vh] md:pt-[6vh]">
            <Heading ready={ready} />
          </div>
          <div className="wrap pointer-events-none absolute inset-0 z-20 pt-[4vh] md:pt-[6vh]">
            <Heading ready={ready} outline />
          </div>
        </div>

        {/* Portrait */}
        <div
          data-portrait-wrap
          className="pointer-events-none relative z-10 -mt-[18vw] h-[68svh] md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:h-[90svh]">
          <img
            data-portrait
            src={portrait}
            alt={`Portrait of ${site.name}`}
            width="1200"
            height="1500"
            className="mx-auto h-full w-auto object-contain object-bottom md:ml-[32vw] lg:ml-[36vw]"
          />
        </div>

        {/* Intro + actions */}
        <div className="wrap relative z-30 border-t border-ink/10 pb-12 pt-8 md:absolute md:bottom-0 md:left-0 md:w-auto md:border-0 md:pb-14 md:pt-0">
          <div className="max-w-[26rem]">
            <p data-hero-fade className="text-[1.15rem] font-medium leading-snug tracking-[-0.01em] md:text-[1.3rem]">
              {hero.subtext}
            </p>
            <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#contact"
                  className="btn btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget('contact');
                  }}>
                  Get in touch <Arrow direction="right" />
                </a>
              </Magnetic>
              {site.cvUrl && (
                <Magnetic>
                  <a href={site.cvUrl} download="Samuel-Okechukwu-CV.pdf" className="btn btn-ghost">
                    Download CV <Arrow direction="down" />
                  </a>
                </Magnetic>
              )}
            </div>
            {socials.length > 0 && (
              <ul data-hero-fade className="mt-6 flex gap-4 text-ink/70">
                {socials.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 text-sm font-medium hover:text-ink">
                      <BrandIcon name={s.id} className="h-3.5 w-3.5" />
                      <Roll>{s.label}</Roll>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div
          data-hero-fade
          className="eyebrow absolute bottom-14 right-[var(--gutter)] z-30 hidden items-center gap-3 text-dim md:flex">
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-ink/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-ink" />
          </span>
        </div>
      </section>

      {/* Ticker band */}
      <div className="relative z-20 -my-3 -rotate-[1.2deg] bg-accent py-4 text-paper md:py-5">
        <Marquee duration={28}>
          {hero.ticker.map((t) => (
            <span key={t} className="flex items-center whitespace-nowrap text-h4 font-semibold">
              <span className="px-6">{t}</span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
              </svg>
            </span>
          ))}
        </Marquee>
      </div>
    </>
  );
}
