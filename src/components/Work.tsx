import { Link } from 'react-router';
import { cases, type CaseStudy } from '@/content/cases';
import { Depth, Parallax, Reveal, TextReveal } from './motion';
import { Schematic } from './Schematics';

function Meta({ c, dark }: { c: CaseStudy; dark?: boolean }) {
  const rows = [['Industria', c.industry], ['Producto', c.product], ['Rol', c.role], ['Alcance', c.scope]];
  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-6 text-sm ${dark ? 'border-white/15' : 'border-ink/15'}`}>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className={`t-label ${dark ? 'text-fog' : 'text-graphite'}`}>{k}</dt>
          <dd className="mt-1">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function CaseLink({ c, dark }: { c: CaseStudy; dark?: boolean }) {
  return (
    <Link to={`/casos/${c.slug}`} className={`group mt-8 inline-flex items-center gap-4 rounded-full py-3 pl-6 pr-3 font-medium ${dark ? 'bg-paper text-ink hover:bg-blush' : 'bg-ink text-paper hover:bg-ink-2'}`}>
      Ver el caso completo
      <span aria-hidden className="grid size-9 place-items-center rounded-full bg-accent-strong text-paper transition-transform duration-500 group-hover:rotate-[-45deg]">→</span>
    </Link>
  );
}

/** Caso 1 · panel oscuro a sangre con el modelo de estados como protagonista */
function FeatureNight({ c, n }: { c: CaseStudy; n: number }) {
  return (
    <article className="dark bg-night text-paper">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-12 md:py-28">
        <div className="lg:col-span-5">
          <p className="t-label text-accent-soft">Caso {String(n).padStart(2, '0')} · {c.company}</p>
          <TextReveal text={c.name} className="t-display mt-6" />
          <p className="t-lead mt-6 text-fog">{c.summary}</p>
          <p className="mt-6 border-l-2 border-accent pl-4 text-paper/90"><span className="t-label block text-fog">Problema</span>{c.problem}</p>
          <div className="mt-8"><Meta c={c} dark /></div>
          <CaseLink c={c} dark />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Parallax offset={40}><Depth><Schematic v="wallet-states" /></Depth></Parallax>
        </div>
      </div>
    </article>
  );
}

/** Caso 2 · composición asimétrica, visual a la izquierda desbordando la grilla */
function FeatureClay({ c, n }: { c: CaseStudy; n: number }) {
  return (
    <article className="bg-paper-2">
      <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-12 md:py-28">
        <Reveal className="order-last lg:order-none lg:col-span-7 lg:-ml-[4%]"><Depth><Schematic v="agora-map" /></Depth></Reveal>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="t-label text-accent-ink">Caso {String(n).padStart(2, '0')} · {c.company}</p>
          <TextReveal text={c.name} className="t-h2 mt-6" />
          <p className="t-lead mt-6 text-graphite">{c.summary}</p>
          <div className="mt-8"><Meta c={c} /></div>
          <CaseLink c={c} />
        </div>
      </div>
    </article>
  );
}

/** Caso 3 · texto grande arriba, visual escalonado */
function FeaturePaper({ c, n }: { c: CaseStudy; n: number }) {
  return (
    <article className="bg-paper">
      <div className="wrap py-20 md:py-28">
        <p className="t-label text-accent-ink">Caso {String(n).padStart(2, '0')} · {c.company}</p>
        <TextReveal text={c.name} className="t-display mt-6 max-w-5xl" />
        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="t-lead text-graphite">{c.summary}</p>
            <div className="mt-8"><Meta c={c} /></div>
            <CaseLink c={c} />
          </div>
          <div className="lg:col-span-7 lg:col-start-6 lg:mt-16"><Reveal><Depth><Schematic v="tutator-report" /></Depth></Reveal></div>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const [a, b, c] = cases;
  return (
    <section id="trabajo" aria-labelledby="trabajo-title" className="scroll-mt-16">
      <div className="wrap flex flex-col gap-6 pb-14 pt-24 md:flex-row md:items-end md:justify-between md:pt-32">
        <TextReveal as="h2" id="trabajo-title" text="Trabajo seleccionado" className="t-display" />
        <p className="max-w-sm text-graphite">
          Tres productos reales en fintech, impacto social y educación. Cada caso cuenta el problema, cómo lo abordé y qué decisiones tomé.
        </p>
      </div>
      <FeatureNight c={a} n={1} />
      <FeatureClay c={b} n={2} />
      <FeaturePaper c={c} n={3} />
    </section>
  );
}

