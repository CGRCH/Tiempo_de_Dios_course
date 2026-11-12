'use client';

import { useEffect } from 'react';

export function VisualEffects() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const updatePointer = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty('--cursor-x', `${event.clientX}px`);
        root.style.setProperty('--cursor-y', `${event.clientY}px`);

        const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('.glass-interactive');
        if (!target) return;

        const rect = target.getBoundingClientRect();
        const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
        target.style.setProperty('--glow-x', `${x * 100}%`);
        target.style.setProperty('--glow-y', `${y * 100}%`);
        target.style.setProperty('--rotate-x', `${(0.5 - y) * 7}deg`);
        target.style.setProperty('--rotate-y', `${(x - 0.5) * 9}deg`);
      });
    };

    const resetTilt = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('.glass-interactive');
      const next = event.relatedTarget as Node | null;
      if (!target || (next && target.contains(next))) return;
      target.style.setProperty('--rotate-x', '0deg');
      target.style.setProperty('--rotate-y', '0deg');
    };

    const revealItems = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index * 55, 330)}ms`);
      observer.observe(element);
    });

    root.classList.add('motion-ready');
    window.addEventListener('pointermove', updatePointer, { passive: true });
    window.addEventListener('pointerout', resetTilt, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.classList.remove('motion-ready');
      window.removeEventListener('pointermove', updatePointer);
      window.removeEventListener('pointerout', resetTilt);
    };
  }, []);

  return (
    <div className="experience-layer" aria-hidden="true">
      <div className="ambient-orb ambient-orb-one" />
      <div className="ambient-orb ambient-orb-two" />
      <div className="ambient-grid" />
      <div className="cursor-aura" />
    </div>
  );
}
