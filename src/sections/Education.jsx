import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  GraduationCap,
  MapPin,
  Trophy,
} from 'lucide-react';
import { achievements, education } from '../data/portfolio';
import Section, { SectionHeading } from '../components/common/Section';
import Reveal from '../components/common/Reveal';
import { cn } from '../lib/cn';

/* -------------------------------------------------------------------------- */
/*  Subtle CSS-3D element: a slowly rotating knowledge cube                   */
/* -------------------------------------------------------------------------- */
function WireCube() {
  const reduce = useReducedMotion();
  const faces = [
    { t: 'rotateY(0deg) translateZ(52px)', icon: GraduationCap, label: 'B.Tech' },
    { t: 'rotateY(90deg) translateZ(52px)', icon: BookOpen, label: 'CSE' },
    { t: 'rotateY(180deg) translateZ(52px)', icon: BadgeCheck, label: 'CGPA' },
    { t: 'rotateY(270deg) translateZ(52px)', icon: Trophy, label: '2023' },
  ];

  return (
    <div className="relative grid h-48 w-48 place-items-center sm:h-56 sm:w-56" aria-hidden>
      {/* orbit rings */}
      <div className="absolute inset-0 rounded-full border border-white/6" />
      <div className="absolute inset-6 rounded-full border border-white/5" />
      <div className="absolute inset-0 rounded-full border border-cyan/15 [transform:rotateX(72deg)]" />

      <motion.div
        animate={reduce ? undefined : { rotateY: 360, rotateX: 12 }}
        transition={
          reduce ? undefined : { rotateY: { duration: 26, repeat: Infinity, ease: 'linear' } }
        }
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-[104px] w-[104px]"
      >
        {faces.map((f, i) => {
          const Icon = f.icon;
          return (
            <div
              key={i}
              className="absolute inset-0 grid place-items-center rounded-lg border border-cyan/25 bg-gradient-to-br from-brand/12 via-ink-2/85 to-violet/12 backdrop-blur-sm"
              style={{ transform: f.t, backfaceVisibility: 'hidden' }}
            >
              <Icon className="h-6 w-6 text-cyan/70" />
              <span className="absolute bottom-2 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-muted/60">
                {f.label}
              </span>
            </div>
          );
        })}
      </motion.div>

      <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(66,133,255,0.22),transparent_65%)] blur-2xl" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Education                                                                 */
/* -------------------------------------------------------------------------- */
export function Education() {
  return (
    <Section id="education" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-x-0 top-0 h-px hairline" />
        <div className="absolute left-0 top-1/4 h-[26rem] w-[26rem] rounded-full bg-brand/[0.06] blur-[130px]" />
      </div>

      <div className="container-x">
        <SectionHeading eyebrow={education.eyebrow} heading={education.heading} />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Degree card */}
          <Reveal className="lg:col-span-8" y={34}>
            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/8 bg-gradient-to-br from-ink-2 via-ink-2/80 to-ink p-6 sm:p-9">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet/10 blur-3xl" />

              <div className="relative flex flex-wrap items-start justify-between gap-6">
                <div className="max-w-xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[0.58rem] uppercase tracking-[0.24em] text-cyan/80">
                    <GraduationCap className="h-3 w-3" /> Bachelor of Technology
                  </span>

                  <h3 className="mt-4 font-display text-[1.35rem] font-semibold leading-snug tracking-tight text-fg sm:text-[1.6rem]">
                    Computer Science &amp; Engineering
                  </h3>

                  <p className="mt-2 text-[0.95rem] text-muted">{education.institution}</p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8rem] text-muted/80">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5 text-brand/70" />
                      {education.start} — {education.end}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-muted/40" />
                      {education.location}
                    </span>
                  </div>
                </div>

                {/* CGPA dial */}
                <div className="relative shrink-0">
                  <svg viewBox="0 0 120 120" className="h-28 w-28 -rotate-90 sm:h-32 sm:w-32">
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="rgba(255,255,255,0.07)"
                      strokeWidth="6"
                    />
                    <motion.circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="url(#cgpaGradient)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 52}
                      initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                      whileInView={{
                        strokeDashoffset: 2 * Math.PI * 52 * (1 - 0.789),
                      }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <defs>
                      <linearGradient id="cgpaGradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#4285ff" />
                        <stop offset="55%" stopColor="#00d4ff" />
                        <stop offset="100%" stopColor="#875bff" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 grid place-content-center text-center">
                    <p className="font-display text-xl font-semibold text-fg sm:text-2xl">
                      {education.cgpa}
                    </p>
                    <p className="font-mono text-[0.52rem] uppercase tracking-[0.2em] text-muted/60">
                      / {education.cgpaScale} CGPA
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative mt-7 grid grid-cols-1 gap-3 border-t border-white/8 pt-6 sm:grid-cols-3">
                {[
                  { k: 'Degree', v: education.shortDegree },
                  { k: 'Duration', v: '2019 — 2023' },
                  { k: 'Result', v: `${education.cgpa} / ${education.cgpaScale}` },
                ].map((row) => (
                  <div key={row.k}>
                    <p className="font-mono text-[0.54rem] uppercase tracking-[0.24em] text-muted/45">
                      {row.k}
                    </p>
                    <p className="mt-1 text-[0.85rem] font-medium text-fg/90">{row.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 3D element */}
          <div className="hidden justify-center lg:col-span-4 lg:flex">
            <Reveal y={24} delay={0.1}>
              <WireCube />
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Achievements & certifications                                             */
/* -------------------------------------------------------------------------- */
const ICONS = { achievement: Trophy, certification: Award };

export function Achievements() {
  return (
    <Section id="achievements" className="relative overflow-hidden pb-20 pt-4 sm:pb-24 lg:pb-28">
      <div className="container-x">
        <SectionHeading
          eyebrow={achievements.eyebrow}
          heading={achievements.heading}
          note="Verified wins and completed credentials — no inflated claims."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {achievements.items.map((item, i) => {
            const Icon = ICONS[item.type] ?? Award;
            const isWin = item.type === 'achievement';
            return (
              <Reveal key={item.id} y={28} delay={i * 0.07}>
                <article
                  className={cn(
                    'group relative h-full overflow-hidden rounded-2xl border p-6 transition-all duration-500 hover:-translate-y-1',
                    isWin
                      ? 'border-amber-300/20 bg-gradient-to-br from-amber-300/[0.06] via-ink-2 to-ink hover:border-amber-300/40'
                      : 'border-white/8 bg-gradient-to-br from-ink-2 to-ink hover:border-white/18',
                  )}
                >
                  <div
                    className={cn(
                      'pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl transition-opacity duration-500',
                      isWin ? 'bg-amber-300/15' : 'bg-brand/12',
                    )}
                  />

                  <div className="relative flex items-start justify-between">
                    <span
                      className={cn(
                        'grid h-11 w-11 place-items-center rounded-xl border',
                        isWin
                          ? 'border-amber-300/30 bg-amber-300/10 text-amber-200'
                          : 'border-white/10 bg-white/[0.03] text-cyan/80',
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted/45">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="relative mt-5 font-display text-[1.05rem] font-semibold leading-snug tracking-tight text-fg">
                    {item.title}
                  </h3>
                  <p className="relative mt-1 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-muted/55">
                    {item.issuer}
                  </p>
                  <p className="relative mt-3 text-[0.83rem] leading-relaxed text-muted">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export default Education;
