import { Suspense, lazy, useCallback, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { contact, site } from '../data/portfolio';
import { useDeviceTier } from '../hooks/useMediaQuery';
import useWebGL from '../hooks/useWebGL';
import { buildMailto, copyToClipboard } from '../lib/utils';
import Section, { SectionHeading } from '../components/common/Section';
import Reveal from '../components/common/Reveal';
import InViewMount from '../components/common/InViewMount';
import ErrorBoundary from '../components/common/ErrorBoundary';

const ContactScene = lazy(() => import('../components/three/ContactScene'));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Field({ label, name, type = 'text', value, onChange, error, required, textarea, rows = 5 }) {
  const id = `contact-${name}`;
  const Component = textarea ? 'textarea' : 'input';

  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-1.5 flex items-baseline justify-between font-mono text-[0.6rem] uppercase tracking-[0.24em] text-muted/60"
      >
        <span>
          {label}
          {required && <span className="ml-1 text-cyan/70">*</span>}
        </span>
        {error && <span className="normal-case tracking-normal text-rose-300/90">{error}</span>}
      </label>
      <Component
        id={id}
        name={name}
        type={textarea ? undefined : type}
        rows={textarea ? rows : undefined}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={[
          'w-full rounded-xl border bg-white/[0.025] px-4 py-3 text-[0.9rem] text-fg outline-none transition-all duration-300',
          'placeholder:text-muted/35',
          error
            ? 'border-rose-400/50 focus:border-rose-400/80'
            : 'border-white/10 focus:border-cyan/50 focus:bg-white/[0.04] focus:shadow-[0_0_0_3px_rgba(0,212,255,0.09)]',
          textarea && 'resize-y min-h-[120px]',
        ]
          .filter(Boolean)
          .join(' ')}
        placeholder={
          name === 'name'
            ? 'Your name'
            : name === 'email'
              ? 'you@company.com'
              : name === 'subject'
                ? 'What is this about?'
                : 'Tell me about the project, timeline and goals…'
        }
      />
    </div>
  );
}

export default function Contact() {
  const { isMobile, reducedMotion } = useDeviceTier();
  const webgl = useWebGL();
  const reduce = useReducedMotion();
  const show3D = webgl && !reducedMotion;

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | opened | error
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const update = useCallback(
    (key) => (e) => {
      const value = e.target.value;
      setForm((f) => ({ ...f, [key]: value }));
      setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
      if (status !== 'idle') setStatus('idle');
    },
    [status],
  );

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please add your name';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Use a valid email';
    if (form.message.trim().length < 12) next.message = 'A little more detail helps';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(site.email);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    // With no endpoint configured we hand off to the visitor's mail client.
    // Nothing is ever simulated as "sent" when it wasn't.
    if (!site.formEndpoint) {
      const href = buildMailto({
        to: site.email,
        subject: form.subject || `Portfolio enquiry from ${form.name}`,
        body: [
          `Name: ${form.name}`,
          `Email: ${form.email}`,
          '',
          form.message,
          '',
          '— sent from padmanabhamkiran portfolio',
        ].join('\n'),
      });
      window.location.href = href;
      setStatus('opened');
      setStatusMessage('Your email client should be open with the message pre-filled.');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setStatus('sent');
      setStatusMessage('Message delivered. I usually reply within a day.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        'Could not deliver through the form service. Email me directly at ' + site.email,
      );
    }
  };

  const channels = [
    {
      icon: Mail,
      label: 'Email',
      value: site.email,
      href: `mailto:${site.email}`,
      action: 'copy',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'in/padmanabham-kiran',
      href: contact.linkedin,
      action: 'external',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'padmanabhamkiran1234',
      href: contact.github,
      action: 'external',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: site.location.full,
      href: null,
      action: 'none',
    },
  ];

  return (
    <Section id="contact" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(66,133,255,0.10),transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-px hairline" />
        <div className="absolute inset-0 opacity-90">
          {show3D && (
            <ErrorBoundary name="contact-scene" fallback={() => null}>
              <InViewMount rootMargin="240px 0px">
                <Suspense fallback={null}>
                  <ContactScene reducedMotion={reducedMotion} mobile={isMobile} />
                </Suspense>
              </InViewMount>
            </ErrorBoundary>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/30 to-ink" />
      </div>

      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            eyebrow={contact.eyebrow}
            heading={contact.heading}
            note={contact.description}
            align="center"
          />
        </div>

        <div className="mx-auto mt-2 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* ------------------------------------------------------------ */}
          {/* Channels                                                      */}
          {/* ------------------------------------------------------------ */}
          <div className="lg:col-span-5">
            <Reveal y={28}>
              <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-ink-2/70 p-6 backdrop-blur-md sm:p-7">
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyan/10 blur-2xl" />

                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute h-2 w-2 rounded-full bg-emerald-400" />
                    <span
                      className="absolute h-2 w-2 rounded-full bg-emerald-400"
                      style={{ animation: 'pulse-ring 2.6s ease-out infinite' }}
                    />
                  </span>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-emerald-300/90">
                    Open to opportunities
                  </p>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-fg">
                  Let&apos;s build something.
                </h3>

                <ul className="mt-6 space-y-1">
                  {channels.map((c) => {
                    const Icon = c.icon;
                    const inner = (
                      <>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-cyan/80 transition group-hover:border-cyan/40 group-hover:text-cyan">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[0.55rem] uppercase tracking-[0.24em] text-muted/45">
                            {c.label}
                          </span>
                          <span className="mt-0.5 block break-words text-[0.84rem] text-fg/85">
                            {c.value}
                          </span>
                        </span>
                      </>
                    );

                    return (
                      <li key={c.label}>
                        {c.href ? (
                          <a
                            href={c.href}
                            {...(c.action === 'external'
                              ? { target: '_blank', rel: 'noreferrer noopener' }
                              : {})}
                            className="group flex items-center gap-3 rounded-xl px-1 py-2.5 transition-colors hover:bg-white/[0.03]"
                          >
                            {inner}
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted/35 transition group-hover:text-cyan" />
                          </a>
                        ) : (
                          <div className="flex items-center gap-3 px-1 py-2.5">{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-[0.8rem] font-medium text-fg transition hover:border-cyan/50 hover:text-cyan"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy email'}
                  </button>
                  <a
                    href={site.resume.path}
                    download={site.resume.fileName}
                    className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-[0.8rem] font-medium text-fg transition hover:border-violet/50 hover:text-violet"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Resume
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* Form                                                          */}
          {/* ------------------------------------------------------------ */}
          <div className="lg:col-span-7">
            <Reveal y={28} delay={0.08}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-b from-ink-2/85 to-ink/70 p-6 backdrop-blur-md sm:p-8"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Name"
                    name="name"
                    value={form.name}
                    onChange={update('name')}
                    error={errors.name}
                    required
                  />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    error={errors.email}
                    required
                  />
                </div>

                <div className="mt-4">
                  <Field
                    label="Subject"
                    name="subject"
                    value={form.subject}
                    onChange={update('subject')}
                  />
                </div>

                <div className="mt-4">
                  <Field
                    label="Message"
                    name="message"
                    textarea
                    value={form.message}
                    onChange={update('message')}
                    error={errors.message}
                    required
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="max-w-xs font-mono text-[0.58rem] leading-relaxed text-muted/40">
                    {site.formEndpoint
                      ? 'Delivered securely via the configured form endpoint.'
                      : 'Opens your email client with the message pre-filled — no data leaves your device.'}
                  </p>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand via-[#3f7dff] to-violet px-6 py-3 text-sm font-medium text-white shadow-[0_10px_36px_-12px_rgba(66,133,255,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_44px_-12px_rgba(135,91,255,0.85)] active:scale-[0.98] disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    )}
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                  </button>
                </div>

                {/* Status */}
                {status !== 'idle' && status !== 'sending' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                    aria-live="polite"
                    className={[
                      'mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-[0.8rem]',
                      status === 'error'
                        ? 'border-rose-400/25 bg-rose-400/[0.06] text-rose-200'
                        : 'border-emerald-400/25 bg-emerald-400/[0.06] text-emerald-200',
                    ].join(' ')}
                  >
                    {status === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>
                      {statusMessage}{' '}
                      {status === 'error' && (
                        <a
                          href={`mailto:${site.email}`}
                          className="underline decoration-rose-300/40 underline-offset-2 hover:decoration-rose-200"
                        >
                          {site.email}
                        </a>
                      )}
                    </span>
                  </motion.div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
