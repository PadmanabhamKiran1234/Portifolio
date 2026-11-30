import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-spy: returns the id of the section currently occupying the viewport.
 * Uses an IntersectionObserver with a tuned root margin so the "active" link
 * flips when a section crosses the upper third of the screen — matching where
 * the eye actually reads.
 */
export function useActiveSection(ids, { offset = -0.35, bottom = -0.5 } = {}) {
  const [active, setActive] = useState(ids[0] ?? '');
  const visible = useRef(new Map());

  useEffect(() => {
    if (!ids.length || typeof IntersectionObserver === 'undefined') return;

    const rootMargin = `${Math.round(offset * 100)}% 0px ${Math.round(bottom * 100)}% 0px`;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.current.set(entry.target.id, entry.intersectionRatio);
          else visible.current.delete(entry.target.id);
        });

        // Pick the topmost section currently intersecting.
        const present = ids.filter((id) => visible.current.has(id));
        if (present.length) {
          setActive(present[0]);
          return;
        }
        // Fallback: nearest section to the viewport top.
        let nearest = ids[0];
        let nearestDist = Infinity;
        ids.forEach((id) => {
          const el = document.getElementById(id);
          if (!el) return;
          const dist = Math.abs(el.getBoundingClientRect().top - 120);
          if (dist < nearestDist) {
            nearestDist = dist;
            nearest = id;
          }
        });
        setActive(nearest);
      },
      { rootMargin, threshold: [0, 0.15, 0.35, 0.6, 1] },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids, offset, bottom]);

  return active;
}

/** 0..1 document scroll progress, throttled to animation frames. */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return { progress, scrolled };
}

export default useActiveSection;
