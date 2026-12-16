import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, scrollToTarget, lockScroll } from '../lib/motion';
import { navLinks, site, activeSocials } from '../content';
import Roll from './ui/Roll';
import Clock from './Clock';
import { Arrow } from './ui/Icon';

export default function Navbar() {
  const barRef = useRef(null);
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);
  const tl = useRef(null);

  // Hide on scroll down, show on scroll up.
  useGSAP(() => {
    const bar = barRef.current;
    const st = ScrollTrigger.create({
      start: 'top -120',
      onUpdate(self) {
        gsap.to(bar, { yPercent: self.direction === 1 ? -110 : 0, duration: 0.6, overwrite: true });
      },
      onLeaveBack() {
        gsap.to(bar, { yPercent: 0, duration: 0.6, overwrite: true });
      },
    });
    return () => st.kill();
  });

  // Full-screen menu (mobile and tablet).
  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(menuRef.current, { autoAlpha: 1 })
        .fromTo(
          menuRef.current,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' }
        )
        .from('[data-menu-item]', { yPercent: 120, stagger: 0.06, duration: 1 }, '-=0.45')
        .from('[data-menu-meta]', { autoAlpha: 0, y: 12, duration: 0.6 }, '-=0.8');
    },
    { scope: menuRef }
  );

  const touched = useRef(false);
  useEffect(() => {
    if (!tl.current) return;
    open ? tl.current.timeScale(1).play() : tl.current.timeScale(1.6).reverse();
    // Don't unlock on first render: the preloader holds the scroll lock then.
    if (open || touched.current) lockScroll(open);
    if (open) touched.current = true;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    // Release the menu's scroll lock first; a stopped Lenis ignores scrollTo.
    if (open) lockScroll(false);
    setOpen(false);
    scrollToTarget(id);
  };

  return (
    <>
      <header
        ref={barRef}
        className="fixed inset-x-0 top-0 z-50 text-paper mix-blend-difference">
        <div className="flex h-[var(--nav-h)] items-center justify-between gap-6 px-[var(--gutter)]">
          <a
            href="#top"
            onClick={(e) => go(e, 0)}
            className="text-[1.05rem] font-semibold tracking-[-0.02em]">
            <Roll>{site.name}</Roll>
          </a>

          <div className="eyebrow hidden items-center gap-2 lg:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-paper" />
            {site.location.split(',')[0]} <Clock />
          </div>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7 text-[0.95rem] font-medium">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={(e) => go(e, l.id)}>
                    <Roll>{l.title}</Roll>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="eyebrow md:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}>
            <Roll>{open ? 'Close' : 'Menu'}</Roll>
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        ref={menuRef}
        className="invisible fixed inset-0 z-40 flex flex-col justify-between bg-charcoal px-[var(--gutter)] pb-8 pt-[calc(var(--nav-h)+2rem)] text-paper md:hidden"
        aria-hidden={!open}>
        <ul className="flex flex-col">
          {navLinks.map((l, i) => (
            <li key={l.id} className="overflow-hidden border-b border-paper/10">
              <a
                data-menu-item
                href={`#${l.id}`}
                tabIndex={open ? 0 : -1}
                onClick={(e) => go(e, l.id)}
                className="flex items-baseline justify-between py-2 text-[clamp(2.75rem,13vw,4.5rem)] font-semibold leading-none tracking-[-0.05em]">
                {l.title}
                <span className="eyebrow text-paper/40">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <div data-menu-meta className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {activeSocials().map((s) => (
              <a
                key={s.id}
                href={s.url}
                tabIndex={open ? 0 : -1}
                target={s.id === 'email' ? undefined : '_blank'}
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-lg">
                {s.label} <Arrow className="h-3 w-3" />
              </a>
            ))}
          </div>
          <div className="eyebrow flex justify-between text-paper/50">
            <span>{site.location}</span>
            <Clock />
          </div>
        </div>
      </div>
    </>
  );
}
