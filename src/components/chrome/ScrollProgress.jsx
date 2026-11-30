import { useScrollProgress } from '../../hooks/useActiveSection';

/** Thin gradient bar pinned to the very top of the viewport. */
export default function ScrollProgress() {
  const { progress } = useScrollProgress();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-brand via-cyan to-violet shadow-[0_0_12px_rgba(0,212,255,0.7)]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
