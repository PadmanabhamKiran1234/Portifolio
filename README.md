# Padmanabham Kiran — Developer Portfolio

A premium, motion-led portfolio for a full-stack developer. Built as a fully static
site: no backend, no database, no authentication. 3D scenes are generated at
runtime from primitives and canvas textures, so the experience does not depend on
external model downloads.

**Stack:** React 19 · Vite 7 · Tailwind CSS v4 · Three.js / @react-three/fiber /
@react-three/drei · Framer Motion · Lucide React

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the built site
```

Node 20+ is recommended.

---

## Editing content

Almost everything you would want to change lives in two files.

### `src/data/portfolio.js`

| Export          | Controls                                                            |
| --------------- | ------------------------------------------------------------------- |
| `site`          | Name, role, subtitle rotator, description, location, email, socials, resume, form endpoint, optional hero GLB |
| `navLinks`      | Navbar / footer links and scroll-spy targets                        |
| `about`         | About paragraphs and the six "what I do" highlights                 |
| `skillGroups`   | Skills grouped by responsibility (no fake percentages anywhere)     |
| `skills`        | Section eyebrow / heading / note                                    |
| `experience`    | Roles, dates, summaries, responsibilities, tags                     |
| `education`     | Degree, institution, dates, CGPA                                    |
| `achievements`  | Awards and certifications                                           |
| `contact`       | Contact heading and channel URLs                                    |

### `src/data/projects.js`

Four projects, in order. The flagship (`featured: true`) gets the 3D laptop
presentation; the others get a terminal, a node-graph or an app-UI mock.

```js
links: {
  live: null,        // e.g. 'https://hynifashionstudios.com'
  repo: null,        // e.g. 'https://github.com/you/repo'
  caseStudy: null,   // optional
}
```

**A link set to `null` renders as a visibly disabled button** — it never becomes
a dead `<a href="#">`. Fill these in with real URLs when you have them.

---

## Assets

```
public/
  resume.pdf                     ← generated from resume/resume.html
  favicon.svg
  models/                         ← optional replacement hero character
  images/projects/hyni/          ← optional real project screenshots
  textures/
resume/
  resume.html                    ← source for public/resume.pdf
```

### Resume

`public/resume.pdf` is generated from `resume/resume.html`, which mirrors
`src/data/portfolio.js`. Edit the data first, then the HTML, then re-print:

```bash
chrome --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/public/resume.pdf" "file:///$PWD/resume/resume.html"
```

(On Windows, point at `C:\Program Files\Google\Chrome\Application\chrome.exe`.)
The download filename is set by `site.resume.fileName`.

### About 3D centerpiece

The About section uses a procedural, pointer-responsive orbital sculpture.
It is built from Three.js geometry and has a CSS equivalent for browsers without
WebGL; it does not load a portrait or external model.

### Optional hero character

The hero ships with a procedurally-built seated developer (see
`src/components/three/Developer.jsx`) so the build is self-contained. To use a
scanned or rigged character instead:

1. Put the file in `public/models/`, e.g. `public/models/developer.glb`
2. In `src/data/portfolio.js` set `heroModelUrl: '/models/developer.glb'`
3. Tune `heroModel.scale`, `.position` and `.rotation`

If the model fails to load, an error boundary swaps in the procedural rig — the
hero can never render broken.

### Optional real screenshots

The flagship laptop screen is painted on a `<canvas>` at runtime. To use real
screenshots, add images to `public/images/projects/hyni/` and reference them from
`src/components/three/LaptopScene.jsx`.

---

## Contact form

The form is honest by design. It has two modes:

- **No endpoint (default).** `site.formEndpoint` is `''`, so submitting composes a
  `mailto:` link with the message pre-filled and hands off to the visitor's mail
  client. The UI says "opens your email client", not "message sent".
- **Endpoint configured.** Set `site.formEndpoint` to a Formspree / Web3Forms /
  Basin URL and the form `POST`s JSON to it, then reports the real result. Failures
  surface an error with a direct email fallback.

Nothing is ever simulated as delivered when it wasn't.

---

## Performance & accessibility notes

- Each 3D scene is code-split and lazily imported; only scenes near the viewport
  are mounted (`components/common/InViewMount.jsx`).
- The hero canvas switches to `frameloop="never"` once it scrolls out of view.
- Every scene has a designed CSS fallback and is wrapped in an `ErrorBoundary`,
  so devices without WebGL still get a composed first screen.
- `prefers-reduced-motion` is respected throughout: Framer Motion animations are
  disabled, scenes render in `frameloop="demand"`, and marquees/parallax stop.
- Reduced DPR and particle counts on mobile; shadows disabled below `md`.
- Semantic landmarks, a skip link, labelled controls, visible focus rings, and
  `aria-live` regions for the loading state and form status.

### Bundle size

The Three.js chunk is ~1.2 MB minified (~347 KB gzipped) and is loaded only
when the first 3D scene mounts. Everything else is well under 100 KB gzipped.

---

## Deployment

The build output is a plain static folder — deploy `dist/` anywhere:

- **Vercel / Netlify** — framework preset "Vite", build `npm run build`, output `dist`
- **GitHub Pages** — base path is `'/'` by default; if you publish under a
  sub-path, set `base` in `vite.config.js` accordingly
- **Any static host / S3 / Nginx** — upload `dist/`

No environment variables are required.

---

## Project structure

```
src/
  components/
    chrome/     Navbar, Footer, CustomCursor, ScrollProgress
    common/     Section, Button, Reveal, ErrorBoundary, InViewMount
    projects/   Terminal / graph / contacts mocks, laptop fallback
    three/      HeroScene, Workspace, Developer, Monitor, LaptopScene,
                OrbitalScene, SkillsOrbit, ContactScene, SceneFallback
  data/         portfolio.js, projects.js
  hooks/        useMediaQuery, useActiveSection, useReveal, useWebGL
  lib/          utils.js, cn.js
  sections/     Hero, About, Skills, Projects, Experience,
                Education, Achievements, Contact
resume/         resume.html (source for public/resume.pdf)
```

---

Designed & developed by Padmanabham Kiran.
