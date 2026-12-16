import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion';
import { technologies, skills } from '../content';
import SectionHead from './SectionHead';
import Marquee from './ui/Marquee';
import { BrandIcon } from './ui/Icon';

function TechItem({ name, icon }) {
  return (
    <span className="flex items-center gap-4 whitespace-nowrap px-6 md:gap-5 md:px-10">
      <BrandIcon name={icon} className="h-8 w-8 shrink-0 md:h-12 md:w-12" />
      <span className="text-h2 font-semibold">{name}</span>
    </span>
  );
}

export default function Tech() {
  const ref = useRef(null);
  const half = Math.ceil(technologies.length / 2);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      ref.current.querySelectorAll('[data-skill-list]').forEach((list) => {
        gsap.from(list.children, {
          yPercent: 100,
          autoAlpha: 0,
          stagger: 0.05,
          duration: 1,
          scrollTrigger: { trigger: list, start: 'top 85%', once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="tech"
      ref={ref}
      className="section-pad grain relative z-10 overflow-hidden rounded-t-[1.25rem] bg-charcoal text-paper">
      <div className="wrap">
        <SectionHead index={2} eyebrow="Toolbox" title="Tech" count={technologies.length} light />
      </div>

      <h3 className="sr-only">Main technologies</h3>
      <ul className="sr-only">
        {technologies.map((t) => (
          <li key={t.name}>{t.name}</li>
        ))}
      </ul>

      <div className="mt-16 flex flex-col gap-6 md:mt-24 md:gap-10" aria-hidden="true">
        <Marquee duration={40}>
          {technologies.slice(0, half).map((t) => (
            <TechItem key={t.name} {...t} />
          ))}
        </Marquee>
        <Marquee duration={40} reverse className="text-paper/40">
          {technologies.slice(half).map((t) => (
            <TechItem key={t.name} {...t} />
          ))}
        </Marquee>
      </div>

      <div className="wrap mt-20 grid gap-14 md:mt-28 md:grid-cols-12">
        {skills.map((group, gi) => (
          <div key={group.group} className={gi === 0 ? 'md:col-span-5 md:col-start-4' : 'md:col-span-4'}>
            <h3 className="eyebrow mb-5 border-b border-paper/15 pb-4 text-paper/50">{group.group}</h3>
            <ul data-skill-list className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-paper/20 px-4 py-2 text-[0.95rem] transition-colors duration-300 hover:border-accent hover:bg-accent">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
