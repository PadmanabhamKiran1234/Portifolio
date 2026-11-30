import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Building2, CalendarDays, ChevronRight, MapPin, Sparkles, Star } from 'lucide-react';
import { experience } from '../data/portfolio';
import Section, { SectionHeading } from '../components/common/Section';
import Reveal from '../components/common/Reveal';
import { cn } from '../lib/cn';

/** A single role on the timeline. */
function RoleEntry({ role, index, isLast }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.55'],
  });

  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.35, 1]);

  return (
    <div ref={ref} className="relative grid grid-cols-[auto_1fr] gap-x-5 sm:gap-x-8">
      {/* Node + connector */}
      <div className="relative flex flex-col items-center">
        <motion.span
          style={reduce ? undefined : { opacity }}
          className={cn(
            'relative z-10 mt-2 grid h-9 w-9 shrink-0 place-items-center rounded-full border',
            role.current
              ? 'border-cyan/50 bg-cyan/10 shadow-[0_0_28px_-6px_rgba(0,212,255,0.8)]'
              : 'border-white/12 bg-ink-2',
          )}
        >
          {role.current ? (
            <>
              <span className="h-2 w-2 rounded-full bg-cyan" />
              <span
                className="absolute h-2 w-2 rounded-full bg-cyan"
                style={{ animation: 'pulse-ring 2.6s ease-out infinite' }}
              />
            </>
          ) : (
            <span className="h-2 w-2 rounded-full bg-muted/45" />
          )}
        </motion.span>

        {!isLast && (
          <div className="relative mt-1 w-px flex-1 overflow-hidden bg-white/8">
            <motion.div
              style={reduce ? { scaleY: 1 } : { scaleY: lineScale }}
              className="absolute inset-0 origin-top bg-gradient-to-b from-cyan/70 via-brand/50 to-transparent"
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className={cn('pb-12 sm:pb-16', isLast && 'pb-0')}>
        <div className="group relative rounded-2xl border border-white/8 bg-gradient-to-b from-ink-2/90 to-ink/60 p-5 transition-all duration-500 hover:border-white/16 sm:p-7">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                  {role.role}
                </h3>
                {role.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.2em] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Current
                  </span>
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.82rem] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-brand/80" />
                  <span className="font-medium text-fg/85">{role.company}</span>
                </span>
                {role.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-muted/50" />
                    {role.location}
                  </span>
                )}
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[0.62rem] tracking-wide text-muted">
              <CalendarDays className="h-3 w-3 text-cyan/70" />
              {role.start} — <span className={role.current ? 'text-cyan' : ''}>{role.end}</span>
            </span>
          </div>

          {/* Summary */}
          {role.summary && (
            <p className="mt-4 max-w-2xl text-[0.9rem] leading-relaxed text-muted">{role.summary}</p>
          )}

          {/* Highlight */}
          {role.highlight && (
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-cyan/15 bg-cyan/[0.04] p-3.5">
              <Star className="mt-0.5 h-4 w-4 shrink-0 text-cyan/80" />
              <div>
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.24em] text-cyan/70">
                  {role.highlight.label}
                </p>
                <p className="mt-1 text-[0.85rem] leading-snug text-fg/90">{role.highlight.text}</p>
              </div>
            </div>
          )}

          {/* Responsibilities */}
          {role.responsibilities.length > 0 && (
            <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-x-6">
              {role.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <ChevronRight className="mt-[3px] h-3.5 w-3.5 shrink-0 text-brand/70" />
                  <span className="text-[0.84rem] leading-snug text-muted">{r}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tags */}
          {role.tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {role.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-md border border-white/8 bg-white/[0.02] px-2 py-0.5 font-mono text-[0.6rem] text-muted/80"
                >
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-x-0 top-0 h-px hairline" />
        <div className="absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-violet/[0.06] blur-[130px]" />
      </div>

      <div className="container-x">
        <SectionHeading
          eyebrow={experience.eyebrow}
          heading={experience.heading}
          note="Two roles, one throughline: shipping production software end to end."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* faint rail behind everything for continuity */}
          <div
            aria-hidden
            className="absolute bottom-0 left-[17px] top-4 w-px bg-gradient-to-b from-cyan/25 via-white/8 to-transparent sm:left-[17px]"
          />

          {experience.roles.map((role, i) => (
            <Reveal key={role.id} y={30} delay={i * 0.05}>
              <RoleEntry role={role} index={i} isLast={i === experience.roles.length - 1} />
            </Reveal>
          ))}

          {/* Closing marker */}
          <div className="mt-2 grid grid-cols-[auto_1fr] gap-x-5 sm:gap-x-8">
            <div className="flex justify-center">
              <span className="mt-1 grid h-9 w-9 place-items-center rounded-full border border-white/8 bg-ink-2">
                <Sparkles className="h-3.5 w-3.5 text-muted/40" />
              </span>
            </div>
            <p className="pt-3 font-mono text-[0.62rem] uppercase tracking-[0.26em] text-muted/35">
              The journey continues
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
