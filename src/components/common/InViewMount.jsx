import { useEffect, useRef, useState } from 'react';

/**
 * Mounts expensive children (WebGL canvases) only when they come near the
 * viewport, and unmounts them again once far away.
 *
 * This matters: each <Canvas> spins up its own render loop and textures. With
 * five 3D scenes on one page, leaving them all running offscreen would pin the
 * GPU for no reason. A generous rootMargin keeps scrolling seamless.
 */
export default function InViewMount({
  children,
  fallback = null,
  rootMargin = '320px 0px',
  once = false,
}) {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMounted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setMounted(false);
        }
      },
      { rootMargin, threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, once]);

  return (
    <div ref={ref} className="h-full w-full">
      {mounted ? children : fallback}
    </div>
  );
}
