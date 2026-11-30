/**
 * ---------------------------------------------------------------------------
 * PROJECT CONFIGURATION
 * ---------------------------------------------------------------------------
 * All project copy, tech stacks, media and URLs live here.
 *
 * IMPORTANT: link values default to `null`. A `null` link renders a disabled
 * "link coming soon" affordance instead of a dead/fake URL. Replace the nulls
 * with your real URLs and the buttons light up automatically.
 * ---------------------------------------------------------------------------
 */

export const projects = [
  {
    id: 'hyni-fashion-studios',
    index: '01',
    featured: true,
    title: 'Hyni Fashion Studios',
    subtitle: 'Full Stack Boutique E-commerce Platform',
    description:
      'Designed and developed a complete boutique e-commerce platform from scratch to production, covering frontend, backend architecture, database management, authentication, inventory, shopping, order processing, and administration.',
    contributions: [
      'Complete frontend and backend development.',
      'React.js UI development.',
      'Node.js and Express backend architecture.',
      'MongoDB and Mongoose.',
      'JWT authentication.',
      'Role-based access control.',
      'Admin, Customer, Wholesale, and Employee roles.',
      'Category and product management.',
      'Cloudinary image management.',
      'Inventory and stock management.',
      'Cart and wishlist.',
      'Checkout and order management.',
      'Manual UPI payment verification.',
      'Shipping calculations.',
      'Admin dashboard.',
      'Employee management.',
      'Production deployment and integration.',
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Cloudinary',
      'Tailwind CSS',
    ],
    links: {
      live: null, // e.g. 'https://hyni-fashion-studios.vercel.app'
      repo: null, // e.g. 'https://github.com/padmanabhamkiran1234/hyni-fashion-studios'
      caseStudy: null, // e.g. '/case-studies/hyni'
    },
    /**
     * Drop real screenshots into `public/images/projects/hyni/` and list them
     * here. When the array is empty the component renders a high-fidelity
     * CSS/3D storefront mock instead — never a broken image.
     */
    images: {
      desktop: [],
      mobile: [],
    },
    year: '2026',
    role: 'Design + Full Stack Engineering',
  },

  {
    id: 'job-application-system',
    index: '02',
    featured: false,
    title: 'Automated Job Application System',
    subtitle: 'Python Automation Workflow',
    description:
      'Created a Python-based job application automation system using Selenium and Gemini API to automate application workflows and generate customized resumes.',
    contributions: [
      'Browser automation with Selenium.',
      'AI-driven resume customisation via Gemini API.',
      'Repeatable, configurable application workflows.',
    ],
    stack: ['Python', 'Selenium', 'Gemini API'],
    links: { live: null, repo: null, caseStudy: null },
    images: { desktop: [], mobile: [] },
    year: '2025',
    role: 'Solo Engineering',
    presentation: 'terminal',
  },

  {
    id: 'concept-diagram-generator',
    index: '03',
    featured: false,
    title: 'Concept Diagram Generator',
    subtitle: 'AI-Assisted Visualisation Tool',
    description:
      'Developed an AI-assisted visualization tool that converts structured responses into high-resolution concept diagrams using Graphviz.',
    contributions: [
      'Structured-prompt pipeline into Graphviz.',
      'High-resolution diagram rendering.',
      'Deterministic layout from model output.',
    ],
    stack: ['Python', 'Gemini API', 'Graphviz'],
    links: { live: null, repo: null, caseStudy: null },
    images: { desktop: [], mobile: [] },
    year: '2025',
    role: 'Solo Engineering',
    presentation: 'graph',
  },

  {
    id: 'contacts-application',
    index: '04',
    featured: false,
    title: 'Contacts Application',
    subtitle: 'Full Stack CRUD + Security',
    description:
      'Developed a full-stack Contacts Application with CRUD operations, contact management, authentication, JWT session management, and IP-based blocking.',
    contributions: [
      'Full CRUD contact management.',
      'JWT session handling.',
      'IP-based blocking for abuse control.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    links: { live: null, repo: null, caseStudy: null },
    images: { desktop: [], mobile: [] },
    year: '2024',
    role: 'Full Stack Engineering',
    presentation: 'contacts',
  },
];

export const projectsSection = {
  eyebrow: 'ENGINEERING IN ACTION',
  heading: 'Selected Work.',
  note: 'Four builds, four different problem shapes — from commerce at production scale to automation and AI tooling.',
};

export default projects;
