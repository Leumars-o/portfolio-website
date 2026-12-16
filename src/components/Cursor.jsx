import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/motion';
import { Arrow } from './ui/Icon';

/**
 * Dot cursor that trails the pointer. Over [data-cursor="Label"] it grows into
 * a labelled pill; over plain links and buttons it grows into a ring.
 * Only mounts for fine pointers (mouse / trackpad).
 */
export default function Cursor() {
  const ref = useRef(null);
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
  const [label, setLabel] = useState('');
  const [mode, setMode] = useState('dot'); // dot | ring | label

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-cursor');
    const el = ref.current;
    gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' });

    const move = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      gsap.to(el, { autoAlpha: 1, duration: 0.3, overwrite: 'auto' });
    };
    const over = (e) => {
      const target = e.target.closest('[data-cursor], a, button, label, [role="button"]');
      if (!target) {
        setMode('dot');
        return;
      }
      const text = target.getAttribute('data-cursor');
      if (text) {
        setLabel(text);
        setMode('label');
      } else {
        setMode('ring');
      }
    };
    const out = () => gsap.to(el, { autoAlpha: 0, duration: 0.3 });

    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    document.documentElement.addEventListener('pointerleave', out);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', out);
    };
  }, [enabled]);

  if (!enabled) return null;

  const shape = {
    dot: 'h-3 w-3 bg-accent',
    ring: 'h-12 w-12 border border-accent bg-accent/10',
    label: 'h-12 px-5 bg-accent text-paper',
  }[mode];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100]">
      <div
        className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-mono text-[0.72rem] uppercase tracking-[0.08em] transition-all duration-500 ease-expo ${shape}`}>
        {mode === 'label' && (
          <>
            {label}
            <Arrow className="h-3 w-3" />
          </>
        )}
      </div>
    </div>
  );
}
