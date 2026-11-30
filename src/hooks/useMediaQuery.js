import { useEffect, useState } from 'react';

/** Matches a CSS media query and re-renders on change. SSR-safe. */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

/** True when the visitor asked for reduced motion. */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/** Device capability tiers used to scale 3D quality. */
export function useDeviceTier() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isTablet = useMediaQuery('(max-width: 1023px)');
  const isSmallHeight = useMediaQuery('(max-height: 640px)');
  const reducedMotion = useReducedMotion();

  return {
    isMobile,
    isTablet,
    isSmallHeight,
    reducedMotion,
    /** 'low' | 'medium' | 'high' */
    tier: isMobile ? 'low' : isTablet ? 'medium' : 'high',
  };
}

/** Pointer position normalised to -1..1 from the viewport centre. */
export function useNormalizedPointer(enabled = true) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let frame = 0;
    const onMove = (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setPointer({
          x: (e.clientX / window.innerWidth) * 2 - 1,
          y: (e.clientY / window.innerHeight) * 2 - 1,
        });
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return pointer;
}

export default useMediaQuery;
