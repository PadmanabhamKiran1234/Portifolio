import { ArrowUp, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { navLinks, site } from '../../data/portfolio';
import { currentYear, scrollToId } from '../../lib/utils';

const ICONS = { github: Github, linkedin: Linkedin, email: Mail };

export default function Footer() {
  const year = currentYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-ink">
      {/* ambient */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/25 to-transparent" />
        <div className="absolute -bottom-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brand/[0.07] blur-[120px]" />
      </div>

      <div className="container-x relative py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand block */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => scrollToId('home')}
              className="group flex items-center gap-3"
              aria-label="Back to top"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand/90 via-cyan/70 to-violet/90 text-[0.82rem] font-bold tracking-tight text-white shadow-[0_8px_24px_-10px_rgba(66,133,255,0.9)]">
                {site.initials}
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-fg">
                Padmanabham<span className="text-cyan">.</span>Kiran
              </span>
            </button>

            <p className="mt-5 max-w-sm text-[0.88rem] leading-relaxed text-muted">
              {site.tagline} — building modern, scalable web applications that pair considered
              frontend craft with dependable backend engineering.
            </p>

            <p className="mt-5 inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted/50">
              <MapPin className="h-3.5 w-3.5 text-cyan/60" />
              {site.location.full}
            </p>

            <ul className="mt-6 flex items-center gap-2.5">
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
                      className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/45 hover:text-cyan"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Nav shortcuts */}
          <nav className="md:col-span-3" aria-label="Footer">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-muted/40">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 md:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(link.id)}
                    className="group inline-flex items-center gap-2 text-[0.85rem] text-muted transition-colors hover:text-fg"
                  >
                    <span className="h-px w-0 bg-cyan transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact shortcuts */}
          <div className="md:col-span-4">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-muted/40">
              Get in touch
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-start gap-2 text-[0.85rem] text-muted transition-colors hover:text-cyan"
                >
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60" />
                  <span className="break-all">{site.email}</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/padmanabham-kiran/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-start gap-2 text-[0.85rem] text-muted transition-colors hover:text-cyan"
                >
                  <Linkedin className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60" />
                  <span>linkedin.com/in/padmanabham-kiran</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/padmanabhamkiran1234"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-start gap-2 text-[0.85rem] text-muted transition-colors hover:text-cyan"
                >
                  <Github className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60" />
                  <span>github.com/padmanabhamkiran1234</span>
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => scrollToId('home')}
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-[0.78rem] font-medium text-fg transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/45 hover:text-cyan"
            >
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              Back to top
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-7 sm:flex-row">
          <p className="text-center text-[0.76rem] text-muted/55 sm:text-left">
            Designed &amp; Developed by{' '}
            <span className="font-medium text-fg/85">Padmanabham Kiran</span>.
          </p>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-muted/35">
            © {year} · All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
