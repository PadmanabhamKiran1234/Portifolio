import { Suspense, lazy } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Braces, Orbit, Terminal } from 'lucide-react';
import { about, site } from '../data/portfolio';
import { useDeviceTier } from '../hooks/useMediaQuery';
import useWebGL from '../hooks/useWebGL';
import { scrollToId } from '../lib/utils';
import Section, { SectionHeading } from '../components/common/Section';
import ErrorBoundary from '../components/common/ErrorBoundary';
import InViewMount from '../components/common/InViewMount';
import Reveal, { Stagger, StaggerItem } from '../components/common/Reveal';

const OrbitalScene = lazy(() => import('../components/three/OrbitalScene'));

/** CSS stand-in if WebGL is unavailable — still looks composed, never broken. */
function OrbitFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_50%_42%,rgba(12,65,91,0.5),transparent_58%),linear-gradient(145deg,#111827,#08090d_68%)]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      <div className="absolute inset-0 grid place-items-center [perspective:900px]">
        <div className="relative grid h-48 w-48 place-items-center [transform-style:preserve-3d]">
          <div className="absolute h-32 w-32 rotate-45 rounded-[2rem] border border-cyan/40 bg-cyan/[0.06] shadow-[0_0_85px_-24px_rgba(0,212,255,0.7)] [transform:rotateX(58deg)_rotateZ(45deg)]" />
          <div className="absolute h-40 w-40 rounded-full border border-white/10 [transform:rotateX(72deg)]" />
          <div className="absolute h-48 w-48 rounded-full border border-violet/20 [transform:rotateY(68deg)]" />
          <div className="relative grid h-20 w-20 place-items-center rounded-[1.4rem] border border-cyan/30 bg-ink-2/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_24px_70px_-30px_rgba(0,212,255,0.9)] backdrop-blur-xl">
            <Braces className="h-8 w-8 text-cyan" />
          </div>
        </div>
      </div>
      <span className="absolute left-[24%] top-[35%] h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_16px_#00d4ff]" />
      <span className="absolute bottom-[30%] right-[22%] h-1 w-1 rounded-full bg-violet shadow-[0_0_14px_#875bff]" />
    </div>
  );
}

export default function About() {
  const { isMobile, reducedMotion } = useDeviceTier();
  const webgl = useWebGL();
  const reduce = useReducedMotion();
  /**
   * The 3D centerpiece still renders under reduced motion in a static pose.
   */
  const show3D = webgl;

  return (
    <Section id="about" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* ambient */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 hairline" />
        <div className="absolute -right-40 top-1/3 h-[32rem] w-[32rem] rounded-full bg-brand/[0.07] blur-[120px]" />
      </div>

      <div className="container-x">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* ------------------------------------------------------------ */}
          {/* 3D feature column — deliberately asymmetric, offset downward   */}
          {/* ------------------------------------------------------------ */}
          <div className="order-1 lg:order-1 lg:col-span-5 lg:pl-2 xl:pl-6">
            <Reveal y={36}>
              <div className="relative mx-auto max-w-[26rem] lg:mx-0">
                {/* Frame */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-ink-2 to-ink shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
                  <div className="absolute inset-0">
                    {show3D ? (
                      <ErrorBoundary name="about-scene" fallback={() => <OrbitFallback />}>
                        <InViewMount fallback={<OrbitFallback />} rootMargin="200px 0px">
                          <Suspense fallback={<OrbitFallback />}>
                            <OrbitalScene reducedMotion={reducedMotion} mobile={isMobile} />
                          </Suspense>
                        </InViewMount>
                      </ErrorBoundary>
                    ) : (
                      <OrbitFallback />
                    )}
                  </div>

                  {/* Frame chrome */}
                  <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/8" />
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4">
                    <span className="flex items-center gap-1.5">
                      <i className="h-2 w-2 rounded-full bg-[#ff5f57]/70" />
                      <i className="h-2 w-2 rounded-full bg-[#febc2e]/70" />
                      <i className="h-2 w-2 rounded-full bg-[#28c840]/70" />
                    </span>
                    <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-muted/70">
                      <Orbit className="h-3 w-3 text-cyan" />
                      Interactive / 3D
                    </span>
                  </div>

                  {/* Bottom caption */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/85 to-transparent px-5 pb-5 pt-14">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-cyan/80">
                      Based in
                    </p>
                    <p className="mt-1.5 font-display text-lg font-medium text-fg">
                      {site.location.city}
                      <span className="text-muted">, {site.location.country}</span>
                    </p>
                  </div>
                </div>

                {/* Floating mono label */}
                <motion.div
                  animate={reduce ? undefined : { y: [0, -9, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -right-3 top-10 hidden rounded-xl border border-white/10 bg-ink-2/90 px-3.5 py-2.5 shadow-[0_18px_42px_-24px_rgba(0,212,255,0.8)] backdrop-blur-md sm:block"
                >
                  <div className="flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5 text-cyan" />
                    <span className="font-mono text-[0.66rem] text-muted">MERN stack</span>
                  </div>
                </motion.div>

                {/* Decorative corner ticks */}
                <span className="absolute -left-2 -top-2 h-6 w-6 border-l border-t border-cyan/40" />
                <span className="absolute -bottom-2 -right-2 h-6 w-6 border-b border-r border-violet/40" />
              </div>
            </Reveal>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* Copy column                                                    */}
          {/* ------------------------------------------------------------ */}
          <div className="order-2 lg:col-span-7">
            <SectionHeading eyebrow={about.eyebrow} heading={about.heading} />

            <div className="-mt-6 space-y-5 sm:-mt-8">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p
                    className={
                      i === 0
                        ? 'text-[1.02rem] leading-relaxed text-fg/90 sm:text-[1.08rem]'
                        : 'text-[0.95rem] leading-relaxed text-muted sm:text-base'
                    }
                  >
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Highlights — a numbered ledger, not a card grid */}
            <div className="mt-10 sm:mt-12">
              <Reveal>
                <p className="mb-1 font-mono text-[0.62rem] uppercase tracking-[0.3em] text-muted/60">
                  What I do
                </p>
              </Reveal>
              <Stagger className="mt-3 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {about.highlights.map((item, i) => (
                  <StaggerItem key={item.title}>
                    <div className="group flex items-start gap-3.5 border-b border-white/6 py-3.5 transition-colors hover:border-cyan/25">
                      <span className="mt-0.5 font-mono text-[0.66rem] tabular-nums text-cyan/50 transition-colors group-hover:text-cyan">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[0.9rem] font-medium leading-snug text-fg">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[0.78rem] leading-snug text-muted/80">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>

            <Reveal delay={0.15}>
              <button
                type="button"
                onClick={() => scrollToId('skills')}
                className="group mt-9 inline-flex items-center gap-2 text-sm font-medium text-fg transition hover:text-cyan"
              >
                <span className="border-b border-white/20 pb-0.5 transition group-hover:border-cyan/60">
                  See the full stack
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
