import { useEffect, useState } from 'react';
import { isWebGLAvailable } from '../lib/utils';

/**
 * Deferred WebGL capability check.
 * Returns `false` on the first paint (so nothing blocks), then resolves.
 */
export default function useWebGL(delay = 80) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;
    const id = window.setTimeout(() => {
      if (!cancelled) setAvailable(isWebGLAvailable());
    }, delay);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
    };
  }, [delay]);

  return available;
}
