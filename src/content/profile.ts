// Contenido personal. Fuentes: CV ES y EN (Diseño UX/) y perfil de Behance.
// Español es el idioma principal. Todo el texto visible vive en src/content/ para poder traducirlo más adelante.

export const profile = {
  name: 'Ani',
  fullName: 'Ani Benadossi',
  role: 'Product Designer · UX/UI Designer',
  statement: 'Ordeno productos complejos hasta que se entienden.',
  intro:
    'Diseño productos, no pantallas sueltas. Trabajé en billeteras, plataformas educativas y herramientas de impacto social, desde el problema hasta que el diseño funciona en producción.',
  location: 'Buenos Aires, Argentina · Remoto',
  email: 'anabellayaelb@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yael-anabella',
  behance: 'https://www.behance.net/anabellayac24c',
  cv: '/cv/CV_Ani_Benadossi_Product_Designer.pdf',
  cvEn: '/cv/CV_Ani_Benadossi_Product_Designer_EN.pdf',
  availability: 'Abierta a oportunidades de Product Design y UX/UI',
};

export type Job = {
  company: string;
  role: string;
  years: string;
  sector: string;
  summary: string;
};

export const timeline: Job[] = [
  {
    company: 'Designia Estudio',
    role: 'Founder & Product Design Lead',
    years: 'Actual',
    sector: 'Práctica independiente',
    summary:
      'Práctica profesional independiente donde lidero proyectos de Product Design y UX/UI: diagnóstico, definición y diseño de productos digitales.',
  },
  {
    company: 'Alkimiaz',
    role: 'Senior UX/UI Designer',
    years: '2025 — hoy',
    sector: 'Fintech',
    summary:
      'Experiencia en diseño UX/UI de productos financieros digitales, dentro del ámbito fintech.',
  },
  {
    company: 'Agora Partnerships',
    role: 'Senior UX/UI Designer',
    years: '2024 — 2026',
    sector: 'Impacto social',
    summary:
      'Diseño y optimización de interfaces complejas para plataformas de emprendimiento social. Design system y componentes documentados en Figma, sesiones para alinear negocio y usuarios, y flujos mejorados con métricas y feedback.',
  },
  {
    company: 'Tutator',
    role: 'UX/UI Designer',
    years: '2022 — 2025',
    sector: 'EdTech',
    summary:
      'Interfaces para plataformas institucionales y educativas, prototipos y tests de usabilidad en Figma, informes UX con hallazgos y recomendaciones, y trabajo con desarrollo y QA en proyectos internacionales ágiles.',
  },
];

export const education = [
  { title: 'Product Designer', org: 'Coderhouse' },
  { title: 'Carrera UX/UI Design', org: 'Coderhouse' },
  { title: 'Product Manager · Advanced UX & UI · UX Writing', org: 'Coderhouse' },
  { title: 'Administración de Empresas', org: 'Universidad Abierta Interamericana' },
];

export const tools = ['Figma', 'Design tokens y variables', 'Prototipado avanzado', 'Tests de usabilidad', 'Handoff a desarrollo', 'HTML y CSS'];
