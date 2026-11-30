import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react';
import { navLinks, site } from '../../data/portfolio';
import { useScrollProgress } from '../../hooks/useActiveSection';
import { scrollToId } from '../../lib/utils';
import { cn } from '../../lib/cn';

/**
 * Floating navigation.
 *  - fully transparent while parked at the very top of the page
 *  - frosts into a dark glass pill once the visitor scrolls
 *  - highlights the section currently in view
 *  - collapses into an elegantly animated full-screen menu on mobile
 */
export default function Navbar({ activeSection }) {
  const { scrolled } = useScrollProgress();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const firstLinkRef = useRef(null);

  // Close the mobile menu on Escape and lock body scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstLinkRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    // Let the menu close before we measure the target section.
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <>
      <motion.header
        initial={reduce ? false : { y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        className="fixed inset-x-0 top-0 z-[65] px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <nav
          aria-label="Primary"
          className={cn(
            'mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 transition-all duration-500 ease-out sm:px-5',
            scrolled
              ? 'glass shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)]'
              : 'border border-transparent bg-transparent',
          )}
        >
          {/* Brand */}
          <button
            type="button"
            onClick={() => go('home')}
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="Back to top"
          >
            <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-brand/90 via-cyan/70 to-violet/90 text-[0.8rem] font-bold tracking-tight text-white shadow-[0_8px_24px_-10px_rgba(66,133,255,0.9)]">
              {site.initials}
              <span className="absolute inset-0 bg-white/0 transition group-hover:bg-white/15" />
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight text-fg sm:block">
              Padmanabham<span className="text-cyan">.</span>Kiran
            </span>
          </button>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => go(link.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative rounded-full px-3.5 py-2 text-[0.82rem] font-medium transition-colors duration-300',
                      isActive ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.07]"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA + mobile toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go('contact')}
              className="group hidden items-center gap-1.5 rounded-full bg-white/[0.06] px-4 py-2.5 text-[0.8rem] font-medium text-fg ring-1 ring-white/10 transition hover:bg-cyan/12 hover:text-cyan hover:ring-cyan/40 sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5" />
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-fg transition hover:border-cyan/40 hover:text-cyan lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {open ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <Menu className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[64] flex flex-col bg-ink/96 backdrop-blur-2xl lg:hidden"
          >
            <div className="glow-radial absolute inset-x-0 top-0 h-72" aria-hidden />

            <div className="relative flex flex-1 flex-col justify-center px-7 pb-16 pt-28">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.li
                      key={link.id}
                      initial={reduce ? false : { opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{
                        duration: 0.5,
                        ease: [0.16, 1, 0.3, 1],
                        delay: reduce ? 0 : 0.06 + i * 0.05,
                      }}
                      className="border-b border-white/6"
                    >
                      <button
                        ref={i === 0 ? firstLinkRef : undefined}
                        type="button"
                        onClick={() => go(link.id)}
                        className="flex w-full items-baseline gap-4 py-4 text-left"
                      >
                        <span className="font-mono text-[0.7rem] text-cyan/70">
                          0{i + 1}
                        </span>
                        <span
                          className={cn(
                            'font-display text-3xl font-semibold tracking-tight transition-colors',
                            isActive ? 'text-cyan' : 'text-fg',
                          )}
                        >
                          {link.label}
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mt-10 flex flex-col gap-3"
              >
                <a
                  href={`mailto:${site.email}`}
                  className="rounded-full bg-gradient-to-r from-brand to-violet px-6 py-3.5 text-center text-sm font-medium text-white"
                >
                  {site.email}
                </a>
                <div className="flex gap-3">
                  {site.socials
                    .filter((s) => s.id !== 'email')
                    .map((s) => (
                      <a
                        key={s.id}
                        href={s.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="flex-1 rounded-full border border-white/12 py-3 text-center text-sm text-muted transition hover:border-cyan/50 hover:text-cyan"
                      >
                        {s.label}
                      </a>
                    ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
