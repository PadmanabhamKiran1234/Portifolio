import { Suspense, lazy } from 'react';
import { Braces } from 'lucide-react';
import { skills } from '../data/portfolio';
import { useDeviceTier } from '../hooks/useMediaQuery';
import useWebGL from '../hooks/useWebGL';
import Section, { SectionHeading } from '../components/common/Section';
import ErrorBoundary from '../components/common/ErrorBoundary';
import InViewMount from '../components/common/InViewMount';
import Reveal, { Stagger, StaggerItem } from '../components/common/Reveal';

const SkillsOrbit = lazy(() => import('../components/three/SkillsOrbit'));

/** Static stand-in that keeps the section composed without WebGL. */
function OrbitFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(66,133,255,0.16),transparent_65%)]" />
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute rounded-full border border-white/[0.07]"
          style={{
            width: `${42 + i * 22}%`,
            aspectRatio: '1',
            animation: `float-y ${9 + i * 2}s ease-in-out ${i * 0.8}s infinite`,
          }}
        />
      ))}
      <div className="relative grid h-24 w-24 place-items-center rounded-2xl border border-cyan/25 bg-ink-2/80 backdrop-blur">
        <Braces className="h-9 w-9 text-cyan/70" />
      </div>
    </div>
  );
}

/** A single technology chip used in the readable HTML layer. */
function TechChip({ label, accent }) {
  return (
    <span
      className="group inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 text-[0.78rem] text-fg/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07]"
      style={{ '--dot': accent }}
    >
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full transition-shadow duration-300"
        style={{
          background: accent,
          boxShadow: `0 0 8px ${accent}88`,
        }}
      />
      {label}
    </span>
  );
}

export default function Skills() {
  const { isMobile, reducedMotion } = useDeviceTier();
  const webgl = useWebGL();
  const show3D = webgl && !reducedMotion;

  const total = skills.groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <Section id="skills" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-x-0 top-0 h-px hairline" />
        <div className="absolute left-1/2 top-10 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-violet/[0.06] blur-[130px]" />
      </div>

      <div className="container-x">
        <SectionHeading eyebrow={skills.eyebrow} heading={skills.heading} note={skills.note} />

        {/* ------------------------------------------------------------ */}
        {/* 3D universe                                                    */}
        {/* ------------------------------------------------------------ */}
        <Reveal y={40}>
          <div className="relative mb-16 h-[340px] overflow-hidden rounded-[1.75rem] border border-white/8 bg-[radial-gradient(ellipse_at_center,rgba(16,19,28,0.9),rgba(8,9,13,0.98))] sm:h-[420px] lg:h-[520px]">
            {show3D ? (
              <ErrorBoundary name="skills-scene" fallback={() => <OrbitFallback />}>
                <InViewMount fallback={<OrbitFallback />} rootMargin="200px 0px">
                  <Suspense fallback={<OrbitFallback />}>
                    <SkillsOrbit reducedMotion={reducedMotion} mobile={isMobile} />
                  </Suspense>
                </InViewMount>
              </ErrorBoundary>
            ) : (
              <OrbitFallback />
            )}

            {/* HUD corners */}
            <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/6" />
            <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_#00d4ff]" />
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-muted/60">
                {total} technologies · live orbit
              </span>
            </div>
            <div className="pointer-events-none absolute bottom-5 right-5 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-muted/35">
              drag-free · hover to inspect
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent" />
          </div>
        </Reveal>

        {/* ------------------------------------------------------------ */}
        {/* Readable ledger of categories                                  */}
        {/* ------------------------------------------------------------ */}
        <div className="border-t border-white/8">
          {skills.groups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.03}>
              <div className="group grid grid-cols-1 gap-4 border-b border-white/8 py-7 transition-colors duration-300 hover:bg-white/[0.015] md:grid-cols-12 md:gap-8 md:py-8">
                {/* Left rail — index + category */}
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span
                    className="font-mono text-[0.64rem] tabular-nums transition-colors"
                    style={{ color: `${group.accent}99` }}
                  >
                    {String(gi + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium tracking-tight text-fg sm:text-xl">
                      {group.label}
                    </h3>
                    <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-muted/50">
                      {group.items.length} {group.items.length === 1 ? 'technology' : 'technologies'}
                    </p>
                  </div>
                </div>

                {/* Right rail — chips */}
                <Stagger className="flex flex-wrap content-start gap-2 md:col-span-8" amount={0.1}>
                  {group.items.map((item) => (
                    <StaggerItem key={item}>
                      <TechChip label={item} accent={group.accent} />
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
