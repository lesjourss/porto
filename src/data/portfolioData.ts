import { Project, Capability, Stat, SocialLink } from '../types/portfolio';

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    num: '01',
    title: 'Teduh',
    category: 'Web App / Dashboard',
    type: 'Care home management system',
    stack: 'TypeScript · PostgreSQL',
    year: '/ 2026',
    image: './teduh.webp',
    link: 'https://kemahbeth.vercel.app/',
  },
  {
    id: 'proj-2',
    num: '02',
    title: 'Forest Fire EWS',
    category: 'ML & Web / EWS',
    type: 'Indonesia Forest Fire Early Warning System',
    stack: 'Astro · Tailwind · XGBoost ML',
    year: '/ 2026',
    image: './karhutla.webp',
    link: 'https://gemastik-karhutla.vercel.app/',
  },
  {
    id: 'proj-3',
    num: '03',
    title: 'Company Profile & Catalog',
    category: 'Client / Web',
    type: 'Company profile and product catalog website',
    stack: 'Astro · Tailwind · JS',
    year: '/ 2025',
    image: './bstp.webp',
    link: 'https://www.ptbintangsuryateknikpersada.com/',
  },
  {
    id: 'proj-4',
    num: '04',
    title: 'StrukIn App',
    category: 'Product / AI App',
    type: 'AI-powered expense tracking app',
    stack: 'React + Vite · Supabase · Gemini AI (OCR)',
    year: '/ 2026',
    image: './strukin.jpg',
    link: 'https://struk-in-app.vercel.app/',
  },
];

export const CAPABILITIES: Capability[] = [
  {
    id: 'cap-1',
    num: '01',
    name: 'Frontend Engineering',
    detail: 'React · Next.js · TypeScript · Vite',
  },
  {
    id: 'cap-2',
    num: '02',
    name: 'AI / ML',
    detail: 'Python · PyTorch · TensorFlow · Scikit-learn',
  },
  {
    id: 'cap-3',
    num: '03',
    name: 'UI/UX Design',
    detail: 'Wireframing · Design Systems · Prototyping',
  },
  {
    id: 'cap-4',
    num: '04',
    name: 'Backend & APIs',
    detail: 'Node.js · PostgreSQL · Supabase · REST',
  },
];

export const STATS: Stat[] = [
  { target: 3, unit: 'yr', label: 'experience' },
  { target: 20, unit: '+', label: 'projects shipped' },
  { target: 12, unit: '+', label: 'happy clients' },
];

export const MARQUEE_TECH = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Supabase',
];

export const SOCIALS: SocialLink[] = [
  { id: 'soc-gh', name: 'GitHub', url: 'https://github.com/lesjourss' },
  { id: 'soc-li', name: 'LinkedIn', url: 'https://linkedin.com/in/dhikafauzan' },
  { id: 'soc-ig', name: 'Instagram', url: 'https://instagram.com/dhikafauzann' },
];
