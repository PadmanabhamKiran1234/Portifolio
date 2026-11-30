import { useEffect, useState } from 'react';
import { ArrowRight, Check, Circle, GitBranch, Search, Shield, User } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*  ￼02 — Automated job application: a live terminal                           */
/* -------------------------------------------------------------------------- */
const TERMINAL_LINES = [
  { t: 'cmd', text: 'python apply.py --profile kiran --source linkedin' },
  { t: 'dim', text: '› launching selenium chrome driver…' },
  { t: 'ok', text: '✓ authenticated session restored (JWT)' },
  { t: 'info', text: '› scanning 24 listings · 7 matched stack' },
  { t: 'cmd', text: 'gemini.generate(customise_resume)' },
  { t: 'ok', text: '✓ resume variant produced (1 page)' },
  { t: 'info', text: '› submitting 7 applications…' },
  { t: 'ok', text: '✓ done in 3m 42s · 0 duplicates' },
];

export function TerminalMock() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible >= TERMINAL_LINES.length) return;
    const id = window.setTimeout(() => setVisible((v) => v + 1), 900);
    return () => window.clearTimeout(id);
  }, [visible]);

  const colors = {
    cmd: 'text-fg',
    dim: 'text-muted/50',
    ok: 'text-emerald-400',
    info: 'text-cyan',
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#070a11]">
      <div className="flex items-center gap-2 border-b border-white/8 bg-white/[0.02] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-2 font-mono text-[0.64rem] text-muted/60">job-agent — bash</span>
      </div>
      <div className="min-h-[220px] space-y-1.5 p-4 font-mono text-[0.7rem] leading-relaxed sm:text-[0.74rem]">
        {TERMINAL_LINES.slice(0, visible).map((line, i) => (
          <div key={i} className="flex gap-2">
            <span className="select-none text-muted/25">{String(i + 1).padStart(2, '0')}</span>
            <span className={colors[line.t]}>
              {line.t === 'cmd' && <span className="mr-1 text-violet">$</span>}
              {line.text}
            </span>
          </div>
        ))}
        <span className="inline-block h-3.5 w-[7px] animate-pulse bg-cyan align-middle" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ￼03 — Concept diagram generator: a live node graph                        */
/* -------------------------------------------------------------------------- */
const NODES = [
  { id: 'prompt', label: 'Prompt', x: 14, y: 46, c: '#875bff' },
  { id: 'parse', label: 'Parse', x: 38, y: 22, c: '#4285ff' },
  { id: 'graph', label: 'Graphviz', x: 62, y: 46, c: '#00d4ff' },
  { id: 'render', label: 'Render', x: 86, y: 24, c: '#875bff' },
  { id: 'export', label: 'SVG', x: 86, y: 68, c: '#4285ff' },
  { id: 'model', label: 'Gemini', x: 38, y: 72, c: '#00d4ff' },
];

const EDGES = [
  ['prompt', 'parse'],
  ['prompt', 'model'],
  ['parse', 'graph'],
  ['model', 'graph'],
  ['graph', 'render'],
  ['graph', 'export'],
];

export function GraphMock() {
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#070a11]">
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        {EDGES.map(([a, b], i) => {
          const from = byId[a];
          const to = byId[b];
          return (
            <g key={i}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="#4285ff"
                strokeWidth="0.4"
                strokeOpacity="0.35"
                strokeDasharray="2 2"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to="-8"
                  dur={`${1.4 + i * 0.2}s`}
                  repeatCount="indefinite"
                />
              </line>
              <circle r="0.7" fill="#00d4ff">
                <animateMotion
                  dur={`${2.4 + i * 0.3}s`}
                  repeatCount="indefinite"
                  path={`M${from.x},${from.y} L${to.x},${to.y}`}
                />
              </circle>
            </g>
          );
        })}
      </svg>
      {NODES.map((n) => (
        <div
          key={n.id}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <div
            className="rounded-lg border bg-[#0c1017]/95 px-2.5 py-1.5 font-mono text-[0.6rem] backdrop-blur-sm sm:text-[0.65rem]"
            style={{ borderColor: `${n.c}66`, color: n.c, boxShadow: `0 0 18px -6px ${n.c}` }}
          >
            {n.label}
          </div>
        </div>
      ))}
      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-muted/50">
        <GitBranch className="h-3 w-3" /> auto-layout
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ￼04 — Contacts application: an app UI mock                                 */
/* -------------------------------------------------------------------------- */
const CONTACTS = [
  { name: 'Ananya Verma', role: 'Design Lead', tone: 'from-brand to-cyan' },
  { name: 'Rohit Sharma', role: 'Backend Eng.', tone: 'from-violet to-brand' },
  { name: 'Meera Nair', role: 'Product', tone: 'from-cyan to-violet' },
  { name: 'Karan Patel', role: 'QA', tone: 'from-brand to-violet' },
];

export function ContactsMock() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0a0d14]">
      <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
        <div className="flex flex-1 items-center gap-2 rounded-lg bg-white/[0.04] px-2.5 py-1.5">
          <Search className="h-3 w-3 text-muted/60" />
          <span className="font-mono text-[0.62rem] text-muted/50">search contacts…</span>
        </div>
        <span className="flex items-center gap-1 rounded-md bg-emerald-400/10 px-2 py-1 font-mono text-[0.55rem] text-emerald-300">
          <Shield className="h-2.5 w-2.5" /> JWT
        </span>
      </div>

      <ul className="divide-y divide-white/5">
        {CONTACTS.map((c, i) => (
          <li
            key={c.name}
            className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-white/[0.03]"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br ${c.tone} text-[0.6rem] font-semibold text-white`}
            >
              {c.name.split(' ').map((p) => p[0]).join('')}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[0.76rem] font-medium text-fg/90">{c.name}</p>
              <p className="truncate text-[0.62rem] text-muted/60">{c.role}</p>
            </div>
            <Check className="h-3.5 w-3.5 text-cyan/50" />
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-white/8 px-4 py-2.5">
        <span className="flex items-center gap-1.5 font-mono text-[0.58rem] text-muted/45">
          <User className="h-3 w-3" /> 4 contacts
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[0.58rem] text-muted/45">
          <Circle className="h-2 w-2 fill-emerald-400 text-emerald-400" /> session active
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  CSS fallback for the flagship laptop                                       */
/* -------------------------------------------------------------------------- */
export function LaptopFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center p-6">
      <div className="w-full max-w-md">
        <div className="overflow-hidden rounded-lg border border-white/15 bg-[#070a11] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-1.5 border-b border-white/8 bg-white/[0.03] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]/70" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]/70" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]/70" />
            <span className="ml-2 font-mono text-[0.55rem] text-muted/50">hynifashionstudios.com</span>
          </div>
          <div className="aspect-[16/10] bg-gradient-to-br from-[#f4efe8] via-[#e8ddcf] to-[#d9c9b6] p-4">
            <div className="flex items-center justify-between">
              <span className="font-serif text-[0.7rem] font-semibold tracking-wide text-[#1d1a16]">
                HYNI
              </span>
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-1 w-6 rounded-full bg-[#1d1a16]/25" />
                ))}
              </div>
            </div>
            <div className="mt-5">
              <p className="font-serif text-lg font-semibold text-[#2a241d]">The Festive Edit</p>
              <p className="mt-0.5 text-[0.6rem] text-[#5a5147]">
                Handpicked silhouettes, made to measure.
              </p>
              <div className="mt-3 inline-block rounded-full bg-[#1d1a16] px-3 py-1 text-[0.55rem] text-[#f7f2ea]">
                Shop the edit
              </div>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="aspect-[3/4] rounded-sm bg-[#c8ae95]/70" />
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-1 h-2 w-28 rounded-b-md bg-[#181c25]" />
      </div>
    </div>
  );
}

export default { TerminalMock, GraphMock, ContactsMock, LaptopFallback };
