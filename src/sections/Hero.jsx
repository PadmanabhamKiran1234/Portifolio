import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { site } from '../data/portfolio';
import { useDeviceTier } from '../hooks/useMediaQuery';
import { isWebGLAvailable, scrollToId } from '../lib/utils';
import Button from '../components/common/Button';
import ErrorBoundary from '../components/common/ErrorBoundary';
import SceneFallback from '../components/three/SceneFallback';

const HeroScene = lazy(() => import('../components/three/HeroScene'));

/* -------------------------------------------------------------------------- */
/*  Social icon buttons                                                       */
/* -------------------------------------------------------------------------- */
const ICONS = { github: Github, linkedin: Linkedin, email: Mail };

function SocialRow({ className = '' }) {
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {site.socials.map((social) => {
        const Icon = ICONS[social.id] ?? Mail;
        return (
          <li key={social.id}>
            <a
              href={social.url}
              {...(social.url.startsWith('http')
                ? { target: '_blank', rel: 'noreferrer noopener' }
                : {})}
              aria-label={social.label}
              title={`${social.label} — ${social.handle}`}
              className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-muted backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:bg-cyan/10 hover:text-cyan hover:shadow-[0_8px_28px_-10px_rgba(0,212,255,0.7)]"
            >
              <Icon className="h-[1.05rem] w-[1.05rem]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/* -------------------------------------------------------------------------- */
/*  Rotating subtitle                                                         */
/* -------------------------------------------------------------------------- */
function RotatingSubtitle() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const items = site.subtitles;

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), 3200);
    return () => window.clearInterval(id);
  }, [items.length, reduce]);

  return (
    <span className="relative inline-flex h-[1.5em] min-w-[1ch] items-center overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          initial={reduce ? false : { y: '110%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={reduce ? undefined : { y: '-110%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="whitespace-nowrap text-cyan"
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */
export default function Hero() {
  const { isMobile, reducedMotion } = useDeviceTier();
  const [webgl, setWebgl] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const sectionRef = useRef(null);

  // Detect WebGL after mount so the first paint is never blocked by it.
  useEffect(() => {
    const id = window.setTimeout(() => setWebgl(isWebGLAvailable()), 60);
    return () => window.clearTimeout(id);
  }, []);

  // Stop the render loop entirely once the hero leaves the viewport.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const showScene = useMemo(
    () => webgl && !reducedMotion,
    [webgl, reducedMotion],
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      data-section="home"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-center overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-28 lg:pb-20"
    >
      {/* ---------------------------------------------------------------- */}
      {/* Content                                                           */}
      {/* ---------------------------------------------------------------- */}
      <motion.div
        style={reducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="container-x relative z-10"
      >
        <div className="max-w-[42rem] lg:max-w-[46rem]">
          {/* Availability pill */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 backdrop-blur-md"
          >
            <span className="relative flex h-6 w-6 items-center justify-center">
              <span className="absolute h-2 w-2 rounded-full bg-emerald-400" />
              <span
                className="absolute h-2 w-2 rounded-full bg-emerald-400"
                style={{ animation: 'pulse-ring 2.4s ease-out infinite' }}
              />
            </span>
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-muted">
              Available for work
            </span>
          </motion.div>

          {/* Hello */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.42em] text-cyan sm:text-xs"
          >
            <span className="h-px w-9 bg-cyan/60" />
            {site.intro}
          </motion.p>

          {/* Name */}
          <h1 className="display-xl text-fg">
            {['PADMANABHAM', 'KIRAN'].map((word, i) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  initial={reducedMotion ? false : { y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 1.05,
                    delay: 0.55 + i * 0.11,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block ${i === 1 ? 'text-gradient' : ''}`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Role */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <span className="rounded-md border border-brand/30 bg-brand/10 px-2.5 py-1 font-mono text-[0.66rem] uppercase tracking-[0.24em] text-brand">
              {site.role}
            </span>
            <span className="hidden h-4 w-px bg-white/15 sm:block" />
            <span className="text-sm text-muted sm:text-[0.95rem]">
              <RotatingSubtitle />
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted sm:text-base"
          >
            {site.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button
              as="button"
              onClick={() => scrollToId('projects')}
              icon={ArrowUpRight}
              size="lg"
            >
              Explore My Work
            </Button>
            <Button
              as="a"
              href={site.resume.path}
              download={site.resume.fileName}
              variant="outline"
              size="lg"
              icon={Download}
              iconPosition="left"
              available={!!site.resume.path}
            >
              {site.resume.label}
            </Button>
          </motion.div>

          {/* Socials + location */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <SocialRow />
            <span className="hidden h-6 w-px bg-white/10 sm:block" />
            <span className="inline-flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4 text-cyan/80" />
              {site.location.display}
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* ---------------------------------------------------------------- */}
      {/* 3D / fallback scene                                               */}
      {/* Stacks under the copy on mobile, becomes the full-bleed backdrop   */}
      {/* from lg upwards — one canvas, two layouts.                         */}
      {/* ---------------------------------------------------------------- */}
      <motion.div
        style={{ scale: showScene ? sceneScale : 1 }}
        className="relative z-0 mx-auto mt-10 h-[280px] w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-ink-2/40 sm:h-[320px] lg:absolute lg:inset-0 lg:-z-10 lg:mt-0 lg:h-auto lg:max-w-none lg:scale-100 lg:rounded-none lg:border-0 lg:bg-transparent"
      >
        {showScene ? (
          <ErrorBoundary name="hero-scene" fallback={() => <SceneFallback />}>
            <Suspense fallback={<SceneFallback />}>
              <HeroScene
                reducedMotion={reducedMotion}
                mobile={isMobile}
                tier={isMobile ? 'low' : 'high'}
                paused={!heroVisible}
              />
              <SceneReadySignal onReady={() => setSceneReady(true)} />
            </Suspense>
          </ErrorBoundary>
        ) : (
          <SceneFallback />
        )}

        {/* Desktop scrims — keep the copy column readable over the scene */}
        <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(100deg,rgba(8,9,13,0.94)_0%,rgba(8,9,13,0.82)_32%,rgba(8,9,13,0.35)_58%,rgba(8,9,13,0.12)_78%,rgba(8,9,13,0.55)_100%)] lg:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-ink via-ink/70 to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-32 bg-gradient-to-b from-ink/85 to-transparent lg:block" />

        {/* Mobile framing — soft vignette so the panel has depth */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(8,9,13,0.75)_100%)] lg:hidden" />
      </motion.div>

      {/* ---------------------------------------------------------------- */}
      {/* Scroll indicator                                                  */}
      {/* ---------------------------------------------------------------- */}
      <motion.button
        type="button"
        onClick={() => scrollToId('about')}
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        aria-label="Scroll to about section"
        className="group absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 lg:flex"
      >
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.34em] text-muted/70 transition group-hover:text-cyan">
          Scroll
        </span>
        <span className="relative flex h-10 w-6 items-start justify-center rounded-full border border-white/15 p-1.5 transition group-hover:border-cyan/50">
          <span className="block h-2 w-1 rounded-full bg-cyan/90 transition-all duration-700 group-hover:h-4" />
        </span>
        <ArrowDown className="h-3.5 w-3.5 text-muted/50 transition group-hover:translate-y-0.5 group-hover:text-cyan" />
      </motion.button>

      {/* Tiny scene status, keeps the loading state honest */}
      <span className="sr-only" aria-live="polite">
        {sceneReady ? '3D workspace loaded' : showScene ? 'Loading 3D workspace' : 'Static scene'}
      </span>
    </section>
  );
}

/**
 * A zero-visual helper that fires once the canvas has produced its first
 * frame. Kept as a component because it needs to live inside <Canvas>'s
 * React tree to hook into the render loop.
 */
function SceneReadySignal({ onReady }) {
  const fired = useRef(false);
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    const id = window.setTimeout(onReady, 400);
    return () => window.clearTimeout(id);
  }, [onReady]);
  return null;
}
