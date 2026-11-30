/**
 * ---------------------------------------------------------------------------
 * PERSONAL / SITE CONFIGURATION
 * ---------------------------------------------------------------------------
 * Every personal detail, link, date and credential used across the site is
 * defined here exactly once. Components must import from this file instead of
 * hardcoding strings, so a single edit updates the whole portfolio.
 * ---------------------------------------------------------------------------
 */

export const site = {
  name: 'Padmanabham Kiran',
  firstName: 'Padmanabham',
  lastName: 'Kiran',
  initials: 'PK',
  tagline: 'Full Stack Developer',
  role: 'FULL STACK DEVELOPER',
  roles: ['MERN STACK DEVELOPER', 'REACT + NODE ENGINEER'],
  intro: "HELLO, I'M",

  description:
    'I build modern, scalable web applications by combining creative frontend experiences with powerful backend engineering.',

  // Rotating hero sub-headlines.
  subtitles: [
    'Building Scalable Web Applications',
    'Crafting Digital Experiences',
    'Turning Ideas Into Production',
  ],

  location: {
    city: 'Visakhapatnam',
    region: 'Andhra Pradesh',
    country: 'India',
    display: 'Visakhapatnam, India',
    full: 'Visakhapatnam, Andhra Pradesh, India',
  },

  email: 'padmanabhamkiran9@gmail.com',

  resume: {
    // Path is relative to `public/`. Drop your file at public/resume.pdf.
    path: '/resume.pdf',
    fileName: 'Padmanabham_Kiran_Resume.pdf',
    label: 'Download Resume',
  },

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/padmanabhamkiran1234',
      handle: 'padmanabhamkiran1234',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/padmanabham-kiran/',
      handle: 'padmanabham-kiran',
    },
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:padmanabhamkiran9@gmail.com',
      handle: 'padmanabhamkiran9@gmail.com',
    },
  ],

  /**
   * Optional external form service (Formspree, Web3Forms, Basin...).
   * Leave `endpoint` empty (`''`) and the contact form falls back to a working
   * `mailto:` submission — nothing is ever faked.
   */
  formEndpoint: '',

  /**
   * Optional replacement character model for the hero.
   *
   * Leave `null` to use the built-in procedural developer rig (no downloads,
   * no broken URLs). To use a scanned/rigged character instead:
   *   1. drop the file in `public/models/`
   *   2. set this to e.g. '/models/developer.glb'
   *   3. adjust `heroModel` below for scale / rotation / position
   * If the file fails to load, the hero automatically falls back to the
   * procedural rig — it can never render a broken scene.
   */
  heroModelUrl: null,
  heroModel: {
    scale: 1,
    position: [0, 0, 0.6],
    rotation: [0, Math.PI, 0],
  },

};

/** Primary navigation — drives the navbar, footer and scroll-spy. */
export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

/** Sections that render in order; `id` must match a rendered section anchor. */
export const sections = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'achievements',
  'contact',
];

/* -------------------------------------------------------------------------- */
/*  ABOUT                                                                     */
/* -------------------------------------------------------------------------- */

export const about = {
  eyebrow: 'ABOUT ME',
  heading: 'Beyond The Code.',
  paragraphs: [
    "I'm Padmanabham Kiran, a Full Stack Web Developer passionate about transforming ideas into functional, scalable digital products.",
    'I enjoy developing complete applications, from designing user interfaces and engineering backend systems to database management and production deployment.',
    'I believe great software is built through thoughtful engineering, continuous learning, and attention to detail.',
  ],
  highlights: [
    { title: 'Full Stack Development', detail: 'End-to-end feature delivery' },
    { title: 'Backend Architecture', detail: 'Node.js & Express services' },
    { title: 'REST API Development', detail: 'Typed, versioned contracts' },
    { title: 'Database Design', detail: 'MongoDB, MySQL & SQL modelling' },
    { title: 'Production Deployment', detail: 'CI/CD, AWS & containers' },
    { title: 'Problem Solving', detail: 'DSA and debugging discipline' },
  ],
  /** Floating code snippets rendered behind the About 3D feature. */
  codeSnippets: [
    "const ship = async () => await deploy('prod');",
    'router.post("/api/orders", auth, createOrder);',
    'db.users.createIndex({ email: 1 }, { unique: true });',
    'if (!session.valid) return res.status(401);',
    'git push origin main && docker build -t app .',
  ],
};

/* -------------------------------------------------------------------------- */
/*  SKILLS                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * `weight` only controls orbit radius / depth ordering — it is intentionally
 * NOT a proficiency percentage. The brief explicitly forbids invented scores.
 */
export const skillGroups = [
  {
    id: 'programming',
    label: 'Programming',
    accent: '#4285FF',
    items: ['JavaScript', 'Python', 'Java', 'C#'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    accent: '#00D4FF',
    items: ['React.js', 'HTML', 'CSS', 'TypeScript'],
  },
  {
    id: 'backend',
    label: 'Backend',
    accent: '#875BFF',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Microservices', 'JWT', 'WebSockets'],
  },
  {
    id: 'database',
    label: 'Database',
    accent: '#4285FF',
    items: ['MongoDB', 'MySQL', 'SQL'],
  },
  {
    id: 'cloud',
    label: 'Cloud and DevOps',
    accent: '#00D4FF',
    items: ['AWS', 'Docker', 'CI/CD', 'GitLab', 'Jenkins', 'Kubernetes', 'Terraform'],
  },
  {
    id: 'automation',
    label: 'Automation and AI',
    accent: '#875BFF',
    items: ['Selenium', 'Gemini API', 'Graphviz'],
  },
  {
    id: 'tools',
    label: 'Tools',
    accent: '#4285FF',
    items: ['Git', 'Google Workspace'],
  },
  {
    id: 'core',
    label: 'Core Competencies',
    accent: '#00D4FF',
    items: [
      'Data Structures & Algorithms',
      'Problem Solving',
      'System Design Learning',
      'Unit Testing',
      'Integration Testing',
      'Debugging',
    ],
  },
];

export const skills = {
  eyebrow: 'MY TECHNICAL UNIVERSE',
  heading: 'Technologies I Work With',
  note: 'Grouped by responsibility — not scored, because honest ranges beat fake percentages.',
  groups: skillGroups,
};

/* -------------------------------------------------------------------------- */
/*  EXPERIENCE                                                                */
/* -------------------------------------------------------------------------- */

export const experience = {
  eyebrow: 'PROFESSIONAL JOURNEY',
  heading: "Where I've Been.",
  roles: [
    {
      id: 'kodewar',
      company: 'Kodewar Technologies',
      role: 'Full Stack Web Developer',
      location: 'Visakhapatnam, Andhra Pradesh',
      start: 'September 2026',
      end: 'Present',
      current: true,
      summary:
        'Working on full-stack development and the Hyni Fashion Studios Boutique website.',
      highlight: {
        label: 'Major Accomplishment',
        text: 'End-to-end development of Hyni Fashion Studios from scratch to production.',
      },
      responsibilities: [],
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    },
    {
      id: 'fusion',
      company: 'Fusion Engineering Tech',
      role: 'Full Stack Web Developer',
      location: '',
      start: 'July 2023',
      end: 'April 2026',
      current: false,
      summary: '',
      highlight: null,
      responsibilities: [
        'Built and maintained scalable React and Node.js applications.',
        'Developed and integrated REST APIs.',
        'Implemented JWT authentication and authorization.',
        'Supported CI/CD pipeline integration.',
        'Worked with AWS deployment.',
      ],
      tags: ['React.js', 'Node.js', 'REST APIs', 'JWT', 'CI/CD', 'AWS'],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*  EDUCATION + ACHIEVEMENTS                                                  */
/* -------------------------------------------------------------------------- */

export const education = {
  eyebrow: 'EDUCATION',
  heading: 'Foundation.',
  degree: 'Bachelor of Technology — Computer Science',
  shortDegree: 'B.Tech, Computer Science',
  institution: 'Aditya Institute of Technology and Management',
  location: 'Andhra Pradesh, India',
  start: 'August 2019',
  end: 'April 2023',
  cgpa: '7.89',
  cgpaScale: '10',
};

export const achievements = {
  eyebrow: 'RECOGNITION',
  heading: 'Achievements & Certifications',
  items: [
    {
      id: 'winner',
      type: 'achievement',
      title: 'Coding Competition Winner at College',
      issuer: 'College Coding Competition',
      date: 'August 2021',
      description:
        'Secured first place in the inter-departmental coding competition, solving timed algorithmic problems under pressure.',
    },
    {
      id: 'aws',
      type: 'certification',
      title: 'AWS Cloud Fundamentals',
      issuer: 'Udemy',
      date: '2022',
      description:
        'Cloud concepts, core AWS services, infrastructure basics and cloud deployment fundamentals.',
    },
    {
      id: 'dotnet',
      type: 'certification',
      title: '.NET Core MVC',
      issuer: 'Udemy',
      date: '2025',
      description:
        'Model-View-Controller architecture, routing, entity framework patterns and layered application design.',
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*  CONTACT                                                                   */
/* -------------------------------------------------------------------------- */

export const contact = {
  eyebrow: 'CONTACT',
  heading: 'Have Something In Mind?',
  description: "Let's turn your next idea into something extraordinary.",
  email: site.email,
  location: site.location.full,
  linkedin: 'https://www.linkedin.com/in/padmanabham-kiran/',
  github: 'https://github.com/padmanabhamkiran1234',
};

export default site;
