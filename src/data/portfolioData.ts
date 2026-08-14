import { Project, Capability, Stat, MomentItem, SocialLink } from '../types/portfolio';

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    num: '01',
    title: 'Company Profile & Catalog',
    category: 'Client / Web',
    type: 'Site sur-mesure',
    stack: 'Astro · Tailwind · JS',
    year: '/ 2025',
    image: './project01.png',
    link: 'https://www.ptbintangsuryateknikpersada.com/',
  },
  {
    id: 'proj-2',
    num: '02',
    title: 'StrukIn App',
    category: 'Product / AI App',
    type: 'AI-powered expense tracking app',
    stack: 'React + Vite · Supabase · Gemini AI (OCR)',
    year: '/ 2026',
    image: './project02.png',
    link: 'https://struk-in-app.vercel.app/',
  },
  {
    id: 'proj-3',
    num: '03',
    title: 'Forest Fire EWS',
    category: 'ML & Web / EWS',
    type: 'Indonesia Forest Fire Early Warning System',
    stack: 'Astro · Tailwind · XGBoost ML',
    year: '/ 2026',
    image: './project03.png',
    link: 'https://gemastik-karhutla.vercel.app/',
  },
  {
    id: 'proj-4',
    num: '04',
    title: 'Creative Agency Landing',
    category: 'Client / Agency',
    type: 'Site sur-mesure',
    stack: 'GSAP · ScrollTrigger · CSS',
    year: '/ 2025',
    image: 'https://picsum.photos/seed/proj4/800/520',
    link: '#',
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
    name: 'Motion & Animation',
    detail: 'GSAP · Three.js · CSS Animation · WebGL',
  },
  {
    id: 'cap-3',
    num: '03',
    name: 'UI/UX Design',
    detail: 'Figma · Design Systems · Prototyping',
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
  'GSAP',
  'Three.js',
  'Node.js',
  'Supabase',
  'WebGL',
  'Figma',
];

export const MOMENT_COLUMNS: MomentItem[][] = [
  [
    { id: 'mi-1', image: 'https://picsum.photos/seed/mk1/600/800', width: 600, height: 800, alt: 'Moment 1' },
    { id: 'mi-2', image: 'https://picsum.photos/seed/mk2/600/500', width: 600, height: 500, alt: 'Moment 2' },
    { id: 'mi-3', image: 'https://picsum.photos/seed/mk3/600/700', width: 600, height: 700, alt: 'Moment 3' },
  ],
  [
    { id: 'mi-4', image: 'https://picsum.photos/seed/mk4/600/500', width: 600, height: 500, alt: 'Moment 4' },
    { id: 'mi-5', image: 'https://picsum.photos/seed/mk5/600/750', width: 600, height: 750, alt: 'Moment 5' },
    { id: 'mi-6', image: 'https://picsum.photos/seed/mk6/600/500', width: 600, height: 500, alt: 'Moment 6' },
  ],
  [
    { id: 'mi-7', image: 'https://picsum.photos/seed/mk7/600/650', width: 600, height: 650, alt: 'Moment 7' },
    { id: 'mi-8', image: 'https://picsum.photos/seed/mk8/600/800', width: 600, height: 800, alt: 'Moment 8' },
    { id: 'mi-9', image: 'https://picsum.photos/seed/mk9/600/500', width: 600, height: 500, alt: 'Moment 9' },
  ],
];

export const SOCIALS: SocialLink[] = [
  { id: 'soc-gh', name: 'GitHub', url: 'https://github.com/lesjourss' },
  { id: 'soc-li', name: 'LinkedIn', url: 'https://linkedin.com/in/dhikafauzan' },
  { id: 'soc-ig', name: 'Instagram', url: 'https://instagram.com/dhikafauzann' },
];
