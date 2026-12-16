import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion';
import { about, services } from '../content';
import studio from '../assets/personal/samuel-studio.webp';
import SectionHead from './SectionHead';
import ScrubText from './ui/ScrubText';
import RevealText from './ui/RevealText';
import Odometer from './ui/Odometer';
import { Arrow } from './ui/Icon';

function ServiceRow({ index, title, description }) {
  return (
    <li className="group relative overflow-hidden border-t border-ink/15 last:border-b">
      {/* accent fill that sweeps up on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-700 ease-expo group-hover:scale-y-100"
      />
      <div className="relative grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 transition-colors duration-500 group-hover:text-paper md:grid-cols-12 md:py-8">
        <span className="eyebrow text-dim transition-colors group-hover:text-paper/70 md:col-span-3">
          0{index + 1}
        </span>
        <h3 className="text-h3 font-semibold transition-transform duration-700 ease-expo group-hover:translate-x-3 md:col-span-5">
          {title}
        </h3>
        <p className="col-span-3 col-start-2 max-w-md text-base text-ink/70 transition-colors group-hover:text-paper md:col-span-3 md:col-start-auto">
          {description}
        </p>
        <span className="row-start-1 hidden justify-self-end md:col-span-1 md:col-start-12 md:flex">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-current transition-transform duration-700 ease-expo group-hover:rotate-45">
            <Arrow />
          </span>
        </span>
      </div>
    </li>
  );
}

export default function About() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('[data-stat]', {
        y: 40,
        autoAlpha: 0,
        stagger: 0.08,
        scrollTrigger: { trigger: '[data-stats]', start: 'top 85%', once: true },
      });
      gsap.from('[data-pill] img', {
        scale: 1.6,
        scrollTrigger: { trigger: '[data-pill]', start: 'top bottom', end: 'bottom top', scrub: true },
      });
    },
    { scope: ref }
  );

  const pill = (
    <span
      data-pill
      className="mx-1 inline-block h-[0.95em] w-[2.1em] overflow-hidden rounded-full align-[-0.12em]">
      <img src={studio} alt="" className="h-full w-full object-cover object-[50%_25%] grayscale" />
    </span>
  );

  // The lead sentence, with the inline portrait pill and an accented phrase.
  const lead = about.lead;
  const focus = 'artificial intelligence and machine learning.';
  const [before, after] = lead.split(focus);
  const segments = [
    { text: before.split(' ').slice(0, 1).join(' ') },
    { node: pill },
    { text: before.split(' ').slice(1).join(' ') },
    { text: focus, accent: true },
    { text: after },
  ];

  return (
    <section id="about" ref={ref} className="section-pad relative bg-paper">
      <div className="wrap">
        <SectionHead index={1} eyebrow={about.eyebrow} title={about.heading} />

        <div className="mt-14 grid md:mt-20 md:grid-cols-12">
          <ScrubText
            segments={segments}
            className="text-h3 font-semibold md:col-span-9 md:col-start-4"
          />
        </div>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
          <RevealText
            as="p"
            className="text-lg leading-relaxed text-ink/75 md:col-span-5 md:col-start-4"
            stagger={0.012}>
            {about.body}
          </RevealText>

          <dl data-stats className="grid grid-cols-2 gap-x-6 gap-y-10 md:col-span-4 md:col-start-9">
            {about.stats.map((s) => (
              <div key={s.label} data-stat className="border-t border-ink/15 pt-4">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <Odometer
                    value={s.value}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    className="text-h2 font-semibold"
                  />
                  <p className="mt-2 text-sm text-dim" aria-hidden="true">
                    {s.label}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-24 md:mt-36">
          <p className="eyebrow mb-6 text-dim">What I do</p>
          <ul>
            {services.map((s, i) => (
              <ServiceRow key={s.title} index={i} {...s} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
