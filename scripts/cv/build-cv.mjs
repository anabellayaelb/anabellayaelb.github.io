// Genera el CV del portfolio (ES y EN) en public/cv/ a partir de HTML, con Chrome local en modo headless.
// No incluye teléfono ni foto. No reemplaza los CV originales de «Diseño UX/».
// Uso: node scripts/cv/build-cv.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..', '..');
const font = f => pathToFileURL(path.join(root, 'node_modules/@fontsource-variable', f)).href;
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const data = {
  es: {
    file: 'CV_Ani_Benadossi_Product_Designer.pdf',
    role: 'Product Designer · UX/UI Designer',
    loc: 'Buenos Aires, Argentina · Remoto',
    profileT: 'Perfil',
    profile:
      'Product Designer y UX/UI Designer. Diseño productos digitales en fintech, educación e impacto social, desde el diagnóstico del problema hasta el handoff y la implementación. Me especializo en arquitectura de información, design systems y prototipado de alta fidelidad para validar con usuarios. Trabajo de cerca con producto, desarrollo y QA.',
    expT: 'Experiencia',
    jobs: [
      ['Designia Estudio', 'Founder & Product Design Lead', 'Actualidad', ['Práctica profesional independiente: lidero proyectos de Product Design y UX/UI, desde el diagnóstico y la definición hasta el diseño de la solución.']],
      ['Alkimiaz · Fintech', 'Senior UX/UI Designer', 'Oct 2025 – Actualidad', [
        'Experiencia en diseño UX/UI de productos financieros digitales, dentro del ámbito fintech.']],
      ['Agora Partnerships · Impacto social', 'Senior UX/UI Designer', 'May 2024 – Abr 2026', [
        'Diseño y optimización de interfaces complejas para plataformas de emprendimiento social.',
        'Desarrollo y documentación del design system y de componentes reutilizables en Figma.',
        'Sesiones colaborativas para alinear objetivos de negocio y necesidades de usuarios.',
        'Mejora de flujos a partir de métricas y feedback; prototipos de alta fidelidad y handoff detallado.']],
      ['Tutator · EdTech', 'UX/UI Designer', 'Abr 2022 – 2025', [
        'Diseño de interfaces funcionales para plataformas institucionales y educativas.',
        'Prototipos en Figma y tests de usabilidad; informes UX con hallazgos y recomendaciones.',
        'Trabajo con desarrollo y QA para asegurar consistencia visual y fidelidad en producción.',
        'Proyectos internacionales con metodologías ágiles.']],
    ],
    skillsT: 'Competencias',
    skills: ['Product design end-to-end', 'UX research y discovery', 'Arquitectura de información', 'User flows y wireframing', 'Interaction design y UI', 'Design systems y tokens', 'Prototipado avanzado', 'Tests de usabilidad', 'Handoff a desarrollo'],
    toolsT: 'Herramientas',
    tools: 'Figma (avanzado) · Sketch · Adobe XD · Illustrator · Photoshop · HTML y CSS',
    eduT: 'Formación',
    edu: [['Product Designer', 'Coderhouse', '2022 – 2023'], ['Carrera UX/UI Design', 'Coderhouse', '2021 – 2022'], ['Product Manager · Advanced UX & UI · UX Writing', 'Coderhouse', '2021'], ['Administración de Empresas', 'Universidad Abierta Interamericana', '2020 – 2022']],
    langT: 'Idiomas',
    lang: 'Español nativo · Inglés profesional (B1+/B2)',
  },
  en: {
    file: 'CV_Ani_Benadossi_Product_Designer_EN.pdf',
    role: 'Product Designer · UX/UI Designer',
    loc: 'Buenos Aires, Argentina · Remote',
    profileT: 'Profile',
    profile:
      'Product Designer and UX/UI Designer. I design digital products in fintech, education and social impact, from problem diagnosis to handoff and implementation. I specialize in information architecture, design systems and high-fidelity prototyping for user validation. I work closely with product, engineering and QA.',
    expT: 'Experience',
    jobs: [
      ['Designia Estudio', 'Founder & Product Design Lead', 'Present', ['Independent professional practice: I lead Product Design and UX/UI projects, from diagnosis and definition to solution design.']],
      ['Alkimiaz · Fintech', 'Senior UX/UI Designer', 'Oct 2025 – Present', [
        'UX/UI design for digital financial products in the fintech space.']],
      ['Agora Partnerships · Social impact', 'Senior UX/UI Designer', 'May 2024 – Apr 2026', [
        'Designed and optimized complex interfaces for social entrepreneurship platforms.',
        'Developed and documented the design system and reusable components in Figma.',
        'Collaborative sessions aligning business goals with user needs.',
        'Improved user flows based on metrics and feedback; high-fidelity prototypes and detailed handoff.']],
      ['Tutator · EdTech', 'UX/UI Designer', 'Apr 2022 – 2025', [
        'Designed functional interfaces for institutional and educational platforms.',
        'Figma prototypes and usability testing; UX reports with insights and recommendations.',
        'Worked with engineering and QA to ensure visual consistency in production.',
        'International projects using agile methodologies.']],
    ],
    skillsT: 'Skills',
    skills: ['End-to-end product design', 'UX research & discovery', 'Information architecture', 'User flows & wireframing', 'Interaction & UI design', 'Design systems & tokens', 'Advanced prototyping', 'Usability testing', 'Developer handoff'],
    toolsT: 'Tools',
    tools: 'Figma (advanced) · Sketch · Adobe XD · Illustrator · Photoshop · HTML & CSS',
    eduT: 'Education',
    edu: [['Product Designer', 'Coderhouse', '2022 – 2023'], ['UX/UI Design Career', 'Coderhouse', '2021 – 2022'], ['Product Manager · Advanced UX & UI · UX Writing', 'Coderhouse', '2021'], ['Business Administration', 'Universidad Abierta Interamericana', '2020 – 2022']],
    langT: 'Languages',
    lang: 'Spanish (native) · English (B1+/B2, professional working proficiency)',
  },
};

const html = (d, lang) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>Ani Benadossi · CV</title>
<style>
@font-face{font-family:Geist;src:url(${font('geist/files/geist-latin-wght-normal.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:Bricolage;src:url(${font('bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2')}) format('woff2');font-weight:200 800}
@page{size:A4;margin:16mm 16mm 14mm}
*{box-sizing:border-box}body{margin:0;font-family:Geist,sans-serif;color:#30202F;font-size:9.4pt;line-height:1.45}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1.5px solid #C65B68;padding-bottom:10px}
h1{font-family:Bricolage,sans-serif;font-size:28pt;letter-spacing:-.03em;line-height:1;margin:0}
h1 span{color:#C65B68}.role{margin-top:6px;font-size:11pt}
.contact{text-align:right;font-size:8.6pt;color:#6D5F67;line-height:1.6}.contact a{color:#30202F;text-decoration:none}
.grid{display:grid;grid-template-columns:1fr 52mm;gap:9mm;margin-top:8mm}
h2{font-family:ui-monospace,Menlo,monospace;font-size:7.6pt;letter-spacing:.08em;text-transform:uppercase;color:#994957;margin:0 0 6px;font-weight:500}
section{margin-bottom:7mm}.job{margin-bottom:5mm;break-inside:avoid}
.job .top{display:flex;justify-content:space-between;gap:8px}.job b{font-family:Bricolage,sans-serif;font-size:11pt}
.job .when{color:#6D5F67;font-size:8.4pt;white-space:nowrap}.job .r{color:#6D5F67;margin:1px 0 3px}
ul{margin:0;padding-left:12px}li{margin:1.5px 0}li::marker{color:#C65B68}
aside ul{list-style:none;padding:0}aside li{margin:3px 0}.muted{color:#6D5F67}
</style></head><body>
<header><div><h1>Ani Benadossi<span>.</span></h1><div class="role">${d.role}</div></div>
<div class="contact"><a href="mailto:anabellayaelb@gmail.com">anabellayaelb@gmail.com</a><br><a href="https://www.linkedin.com/in/yael-anabella">linkedin.com/in/yael-anabella</a><br><a href="https://www.behance.net/anabellayac24c">behance.net/anabellayac24c</a><br>${d.loc}</div></header>
<div class="grid"><main>
<section><h2>${d.profileT}</h2><p style="margin:0">${d.profile}</p></section>
<section><h2>${d.expT}</h2>${d.jobs.map(([c, r, w, b]) => `<div class="job"><div class="top"><b>${c}</b><span class="when">${w}</span></div><div class="r">${r}</div><ul>${b.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</section>
</main><aside>
<section><h2>${d.skillsT}</h2><ul>${d.skills.map(s => `<li>${s}</li>`).join('')}</ul></section>
<section><h2>${d.toolsT}</h2><p style="margin:0">${d.tools}</p></section>
<section><h2>${d.eduT}</h2><ul>${d.edu.map(([t, o, y]) => `<li><b style="font-weight:600">${t}</b><br><span class="muted">${o} · ${y}</span></li>`).join('')}</ul></section>
<section><h2>${d.langT}</h2><p style="margin:0">${d.lang}</p></section>
</aside></div></body></html>`;

const outDir = path.join(root, 'public', 'cv');
const tmp = path.join(root, 'scripts', 'cv', '.tmp');
fs.mkdirSync(tmp, { recursive: true });
for (const [lang, d] of Object.entries(data)) {
  const src = path.join(tmp, `cv-${lang}.html`);
  fs.writeFileSync(src, html(d, lang));
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${path.join(outDir, d.file)}`, pathToFileURL(src).href], { stdio: 'ignore' });
  console.log('CV', lang, '→', d.file);
}
fs.rmSync(tmp, { recursive: true, force: true });
