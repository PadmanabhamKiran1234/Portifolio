import { Suspense, lazy } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Sparkles,
} from 'lucide-react';
import { projects, projectsSection } from '../data/projects';
import { useDeviceTier } from '../hooks/useMediaQuery';
import useWebGL from '../hooks/useWebGL';
import Section, { SectionHeading } from '../components/common/Section';
import ErrorBoundary from '../components/common/ErrorBoundary';
import InViewMount from '../components/common/InViewMount';
import Reveal from '../components/common/Reveal';
import Button from '../components/common/Button';
import {
  ContactsMock,
  GraphMock,
  LaptopFallback,
  TerminalMock,
} from '../components/projects/ProjectVisuals';
import { cn } from '../lib/cn';

const LaptopScene = lazy(() => import('../components/three/LaptopScene'));

/* -------------------------------------------------------------------------- */
/*  Shared bits                                                               */
/* -------------------------------------------------------------------------- */

function StackChips({ stack, accent = '#4285ff' }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {stack.map((tech) => (
        <li
          key={tech}
          className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 font-mono text-[0.62rem] text-muted transition-colors hover:border-white/20 hover:text-fg"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ links, compact = false }) {
  // `live` maps to the primary CTA, the rest are secondary.
  return (
    <div className={cn('flex flex-wrap items-center gap-2', compact && 'gap-1.5')}>
      <Button
        as="a"
        href={links.live}
        available={!!links.live}
        icon={ExternalLink}
        size={compact ? 'sm' : 'md'}
      >
        Live Project
      </Button>
      <Button
        as="a"
        href={links.repo}
        available={!!links.repo}
        variant="outline"
        icon={Github}
        iconPosition="left"
        size={compact ? 'sm' : 'md'}
      >
        GitHub
      </Button>
      {links.caseStudy !== undefined && (
        <Button
          as="a"
          href={links.caseStudy}
          available={!!links.caseStudy}
          variant="ghost"
          icon={FileText}
          iconPosition="left"
          size={compact ? 'sm' : 'md'}
          className={compact ? '' : 'px-3'}
        >
          Case Study
        </Button>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Flagship project                                                          */
/* -------------------------------------------------------------------------- */

function FlagshipProject({ project }) {
  const { isMobile, reducedMotion } = useDeviceTier();
  const webgl = useWebGL();
  const reduce = useReducedMotion();
  const show3D = webgl && !reducedMotion;

  const stats = [
    { label: 'Modules shipped', value: String(project.contributions.length) },
    { label: 'Stack', value: String(project.stack.length) },
    { label: 'Status', value: 'Production' },
  ];

  return (
    <Reveal y={44}>
      <article className="relative overflow-hidden rounded-[1.9rem] border border-white/10 bg-gradient-to-b from-ink-2 to-ink">
        {/* ambient */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand/12 blur-[110px]" />
          <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-violet/10 blur-[120px]" />
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent 80%)',
            }}
          />
        </div>

        {/* header strip */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/8 px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.66rem] tracking-[0.3em] text-cyan">
              PROJECT {project.index}
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:block" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/25 bg-amber-300/10 px-2.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-amber-200/90">
              <Sparkles className="h-2.5 w-2.5" /> Flagship
            </span>
          </div>
          <span className="font-mono text-[0.62rem] text-muted/50">{project.year}</span>
        </div>

        <div className="relative grid grid-cols-1 gap-0 lg:grid-cols-12 lg:items-center">
          {/* Visual */}
          <div className="relative order-1 lg:order-1 lg:col-span-7">
            <div className="relative h-[300px] w-full overflow-hidden sm:h-[420px] lg:h-full lg:min-h-[640px]">
              {show3D ? (
                <ErrorBoundary name="laptop-scene" fallback={() => <LaptopFallback />}>
                  <InViewMount fallback={<LaptopFallback />} rootMargin="260px 0px">
                    <Suspense fallback={<LaptopFallback />}>
                      <LaptopScene reducedMotion={reducedMotion} mobile={isMobile} />
                    </Suspense>
                  </InViewMount>
                </ErrorBoundary>
              ) : (
                <LaptopFallback />
              )}

              {/* label */}
              <div className="pointer-events-none absolute left-5 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-ink/70 px-3 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.26em] text-muted/70">
                  live build preview
                </span>
              </div>

              {/* fade into content on desktop */}
              <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-ink-2/90 to-transparent lg:block" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/90 to-transparent lg:hidden" />
            </div>
          </div>

          {/* Content */}
          <div className="relative order-2 flex flex-col justify-center gap-6 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-white/8 lg:p-9">
            <div>
              <h3 className="font-display text-[1.7rem] font-semibold leading-tight tracking-tight text-fg sm:text-[2rem]">
                {project.title}
              </h3>
              <p className="mt-1.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-cyan/80">
                {project.subtitle}
              </p>
            </div>

            <p className="text-[0.93rem] leading-relaxed text-muted">{project.description}</p>

            {/* stats ledger */}
            <div className="grid grid-cols-3 divide-x divide-white/8 rounded-xl border border-white/8 bg-white/[0.02]">
              {stats.map((s) => (
                <div key={s.label} className="px-3 py-3 text-center sm:px-4">
                  <p className="font-display text-base font-semibold text-fg sm:text-lg">
                    {s.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[0.52rem] uppercase leading-tight tracking-[0.16em] text-muted/55">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* contributions */}
            <details className="group/details" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg py-1 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-muted/70 transition hover:text-fg [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2">
                  <Layers className="h-3.5 w-3.5 text-cyan/70" />
                  Scope of contribution
                </span>
                <span className="font-mono text-[0.6rem] text-muted/40 group-open/details:hidden">
                  show
                </span>
                <span className="hidden font-mono text-[0.6rem] text-muted/40 group-open/details:inline">
                  hide
                </span>
              </summary>
              <ul className="mt-3 grid grid-cols-1 gap-x-5 gap-y-1.5 sm:grid-cols-2">
                {project.contributions.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <Check className="mt-[3px] h-3 w-3 shrink-0 text-cyan/60" />
                    <span className="text-[0.78rem] leading-snug text-muted">{c}</span>
                  </li>
                ))}
              </ul>
            </details>

            <StackChips stack={project.stack} />

            <ProjectLinks links={project.links} compact />

            <p className="font-mono text-[0.58rem] text-muted/40">
              Links are configured in <span className="text-muted/70">src/data/projects.js</span> —
              unavailable URLs are intentionally never rendered as dead links.
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* -------------------------------------------------------------------------- */
/*  Secondary project                                                         */
/* -------------------------------------------------------------------------- */

function SecondaryProject({ project, index }) {
  const reverse = index % 2 === 1;

  const visual =
    project.presentation === 'terminal' ? (
      <TerminalMock />
    ) : project.presentation === 'graph' ? (
      <GraphMock />
    ) : project.presentation === 'contacts' ? (
      <ContactsMock />
    ) : null;

  return (
    <Reveal y={36} delay={0.05}>
      <article
        className={cn(
          'group relative grid grid-cols-1 items-center gap-8 rounded-[1.6rem] border border-white/8 bg-ink-2/60 p-5 transition-colors duration-500 hover:border-white/16 sm:p-6 lg:grid-cols-12 lg:gap-10 lg:p-8',
        )}
      >
        {/* Visual */}
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className={cn(
            'lg:col-span-5',
            reverse ? 'lg:order-2 lg:col-start-8' : 'lg:order-1',
          )}
        >
          <div className="relative">
            <div className="pointer-events-none absolute -inset-3 rounded-2xl bg-gradient-to-br from-brand/10 via-transparent to-violet/10 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative">{visual}</div>
          </div>
        </motion.div>

        {/* Copy */}
        <div
          className={cn(
            'lg:col-span-6',
            reverse ? 'lg:order-1 lg:col-start-1' : 'lg:order-2 lg:col-start-7',
          )}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.64rem] tracking-[0.3em] text-cyan/70">
              PROJECT {project.index}
            </span>
            <span className="h-px flex-1 bg-white/8" />
            <span className="font-mono text-[0.6rem] text-muted/40">{project.year}</span>
          </div>

          <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-muted/60">
            {project.subtitle}
          </p>

          <p className="mt-4 text-[0.9rem] leading-relaxed text-muted">{project.description}</p>

          <ul className="mt-4 space-y-1.5">
            {project.contributions.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <ArrowUpRight className="mt-[3px] h-3 w-3 shrink-0 text-cyan/50" />
                <span className="text-[0.8rem] leading-snug text-muted/85">{c}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5">
            <StackChips stack={project.stack} />
          </div>

          <div className="mt-6 opacity-80 transition-opacity duration-300 group-hover:opacity-100">
            <ProjectLinks links={project.links} compact />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

export default function Projects() {
  const flagship = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-x-0 top-0 h-px hairline" />
        <div className="absolute -left-40 top-1/4 h-[30rem] w-[30rem] rounded-full bg-cyan/[0.05] blur-[130px]" />
      </div>

      <div className="container-x">
        <SectionHeading
          eyebrow={projectsSection.eyebrow}
          heading={projectsSection.heading}
          note={projectsSection.note}
        />

        <div className="space-y-8 sm:space-y-10">
          {flagship && <FlagshipProject project={flagship} />}
          {rest.map((project, i) => (
            <SecondaryProject key={project.id} project={project} index={i + 1} />
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 flex items-center justify-center gap-2 text-center font-mono text-[0.66rem] uppercase tracking-[0.24em] text-muted/40">
            <span className="h-px w-8 bg-white/10" />
            {projects.length} projects · more in the archive
            <span className="h-px w-8 bg-white/10" />
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
