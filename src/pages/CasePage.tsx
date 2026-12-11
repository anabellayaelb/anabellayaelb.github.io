import { motion, useScroll, useSpring } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { cases, getCase, type Chapter, type CaseStudy } from '@/content/cases';
import { Seo } from '@/lib/head';
import { Depth, Reveal, TextReveal } from '@/components/motion';
import SpotlightCard from '@/components/bits/SpotlightCard';
import { Schematic } from '@/components/Schematics';
import NotFound from './NotFound';

function ChapterBlock({ ch, i, dark }: { ch: Chapter; i: number; dark: boolean }) {
  const muted = dark ? 'text-fog' : 'text-graphite';
  return (
    <section id={ch.id} aria-labelledby={`${ch.id}-t`} className="case-section scroll-mt-24 border-t py-16 md:py-24" style={{ borderColor: dark ? 'rgba(255,255,255,.1)' : 'rgba(48,32,47,.12)' }}>
      <p className={`t-label ${dark ? 'text-accent-soft' : 'text-accent-ink'}`}>{String(i + 1).padStart(2, '0')} · {ch.label}</p>
      <TextReveal as="h2" id={`${ch.id}-t`} text={ch.title} className="t-h2 mt-5 max-w-3xl" />
      <div className="case-body mt-8 max-w-2xl space-y-5 t-body">
        {ch.body.map((p, k) => <p key={k} className={k ? muted : ''}>{p}</p>)}
      </div>
      {ch.points && (
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ch.points.map((p, k) => (
            <Reveal as="li" key={p.title} delay={k * 0.06} className="h-full">
              <SpotlightCard
                theme={dark ? 'dark' : 'light'}
                spotlightColor={dark ? '#E9B9B6' : '#C65B68'}
                intensity={dark ? 0.16 : 0.35}
                spotlightSize={220}
                className="h-full !rounded-2xl !p-5"
                style={{ '--spotlight-card-surface': dark ? 'var(--color-night-2)' : 'rgba(255,255,255,.55)', '--spotlight-card-shadow': 'none', '--spotlight-card-border': dark ? 'rgba(255,255,255,.1)' : 'rgba(48,32,47,.1)' } as React.CSSProperties}
              >
                <h3 className="t-h3">{p.title}</h3>
                <p className={`mt-2 text-sm ${muted}`}>{p.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>
      )}
      {ch.decision && (
        <Reveal className={`mt-10 rounded-2xl border-2 border-accent p-6 md:p-8`}>
          <p className={`t-label ${dark ? 'text-accent-soft' : 'text-accent-ink'}`}>Decisión clave</p>
          <p className="t-h3 mt-3">{ch.decision.context}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {ch.decision.options.map((o, k) => (
              <div key={o} className={`rounded-xl p-4 text-sm ${k === ch.decision!.options.length - 1 ? 'bg-accent-strong text-paper' : dark ? 'bg-white/5 text-fog line-through decoration-white/30' : 'bg-paper-2 text-graphite line-through'}`}>
                <span className="t-label block">Alternativa {String.fromCharCode(65 + k)}</span>
                <span className="mt-1 block">{o}</span>
              </div>
            ))}
          </div>
          <p className="mt-6">{ch.decision.chosen}</p>
        </Reveal>
      )}
      {ch.visual && <Reveal className="mt-12"><Depth><Schematic v={ch.visual} /></Depth></Reveal>}
    </section>
  );
}

function useActive(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids.join()]);
  return active;
}

export default function CasePage() {
  const { slug = '' } = useParams();
  const c = getCase(slug);
  if (!c) return <NotFound />;
  return <Case key={c.slug} c={c} />;
}

function Case({ c }: { c: CaseStudy }) {
  const dark = c.tone === 'night';
  const ids = c.chapters.map(ch => ch.id);
  const active = useActive(ids);
  const [present, setPresent] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const tocRef = useRef<HTMLOListElement>(null);
  const idx = cases.findIndex(x => x.slug === c.slug);

  // Índice móvil: el capítulo activo se centra en la tira horizontal (sin mover la página).
  useEffect(() => {
    const ol = tocRef.current;
    const a = ol?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!ol || !a || ol.scrollWidth <= ol.clientWidth) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ol.scrollTo({ left: a.parentElement!.offsetLeft - ol.clientWidth / 2 + a.offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
  }, [active]);
  const next = cases[(idx + 1) % cases.length];

  const go = useCallback((dir: 1 | -1) => {
    const i = Math.max(0, Math.min(ids.length - 1, ids.indexOf(active) + dir));
    document.getElementById(ids[i])?.scrollIntoView({ behavior: 'smooth' });
  }, [active, ids]);

  useEffect(() => {
    document.documentElement.classList.toggle('present', present);
    return () => document.documentElement.classList.remove('present');
  }, [present]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (t instanceof Element && t.closest('input, textarea, select, [contenteditable]')) return;
      if (e.key === 'p' || e.key === 'P') setPresent(p => !p);
      if (e.key === 'Escape') setPresent(false);
      if (e.key === 'j' || (present && (e.key === 'ArrowDown' || e.key === 'ArrowRight'))) { e.preventDefault(); go(1); }
      if (e.key === 'k' || (present && (e.key === 'ArrowUp' || e.key === 'ArrowLeft'))) { e.preventDefault(); go(-1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, present]);

  const bg = dark ? 'dark bg-night text-paper' : c.tone === 'clay' ? 'bg-paper-2' : 'bg-paper';
  const muted = dark ? 'text-fog' : 'text-graphite';

  return (
    <article className={bg}>
      <Seo title={`${c.name} · Caso de estudio · Ani Benadossi`} description={c.summary} path={`/casos/${c.slug}`} />
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent" style={{ scaleX: progress }} />

      {/* Portada del caso */}
      <header className="wrap pb-16 pt-32 md:pb-24 md:pt-40">
        <Link to="/#trabajo" className={`t-label u-link inline-block py-2 ${muted}`}>← Trabajo</Link>
        <p className={`t-label mt-10 ${dark ? 'text-accent-soft' : 'text-accent-ink'}`}>Caso de estudio · {c.company}</p>
        <TextReveal as="h1" immediate text={c.name} className="t-display mt-6 max-w-5xl" />
        <p className={`t-lead mt-8 max-w-2xl ${muted}`}>{c.summary}</p>
        <dl className={`mt-12 grid grid-cols-2 gap-6 border-t pt-8 text-sm md:grid-cols-4 lg:grid-cols-5 ${dark ? 'border-white/15' : 'border-ink/15'}`}>
          {[['Industria', c.industry], ['Producto', c.product], ['Rol', c.role], ['Alcance', c.scope], ['Problema', c.problem]].map(([k, v]) => (
            <div key={k} className={k === 'Problema' ? 'col-span-2 md:col-span-4 md:max-w-2xl lg:col-span-1' : ''}>
              <dt className={`t-label ${muted}`}>{k}</dt><dd className="mt-2">{v}</dd>
            </div>
          ))}
        </dl>
        <p className={`mt-10 flex max-w-3xl gap-3 rounded-2xl border p-5 text-sm ${dark ? 'border-white/10' : 'border-ink/10'} ${muted}`}>
          <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-accent" />
          <span><span className="t-label mr-2">Nota</span>{c.note}</span>
        </p>
      </header>

      <div className="wrap grid gap-10 pb-24 lg:grid-cols-12 [&>*]:min-w-0">
        {/* Índice: navegación durante una entrevista */}
        <aside className={`sticky z-30 -mx-[var(--gutter)] px-[var(--gutter)] py-3 transition-[top] duration-500 lg:static lg:mx-0 lg:p-0 lg:col-span-3 ${dark ? 'bg-night/90' : c.tone === 'clay' ? 'bg-paper-2/90' : 'bg-paper/90'} backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none`} style={{ top: 'var(--nav-h)' }}>
          <nav aria-label="Índice del caso" className="lg:sticky lg:top-24">
            <ol ref={tocRef} className="no-scrollbar relative flex snap-x gap-2 overflow-x-auto [mask-image:linear-gradient(to_right,transparent,#000_12px,#000_calc(100%-36px),transparent)] lg:block lg:space-y-1 lg:overflow-visible lg:[mask-image:none]">
              {c.chapters.map((ch, i) => (
                <li key={ch.id} className="relative shrink-0 snap-start">
                  {active === ch.id && <motion.span layoutId={`toc-${c.slug}`} aria-hidden className={`absolute inset-0 rounded-full lg:rounded-lg ${dark ? 'bg-paper' : 'bg-ink'}`} transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                  <a href={`#${ch.id}`} aria-current={active === ch.id ? 'location' : undefined}
                    className={`relative flex min-h-9 items-center gap-3 rounded-full px-3 py-1.5 text-sm transition-colors duration-300 lg:rounded-lg ${active === ch.id ? (dark ? 'text-ink' : 'text-paper') : `${muted} ${dark ? 'hover:text-paper' : 'hover:text-ink'}`}`}>
                    <span className="font-mono text-[11px]">{String(i + 1).padStart(2, '0')}</span>{ch.label}
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-6 hidden lg:block">
              <button onClick={() => setPresent(p => !p)} aria-pressed={present} className={`w-full rounded-full border px-4 py-2.5 text-sm ${dark ? 'border-white/25 hover:bg-paper hover:text-ink' : 'border-ink/25 hover:bg-ink hover:text-paper'} transition-colors`}>
                {present ? 'Salir del modo presentación' : 'Modo presentación'}
              </button>
              <p className={`mt-3 text-xs ${muted}`}>Atajos: <kbd>P</kbd> presentación · <kbd>J</kbd>/<kbd>K</kbd> o flechas para avanzar</p>
            </div>
          </nav>
        </aside>

        <div className="lg:col-span-9">
          {c.chapters.map((ch, i) => <ChapterBlock key={ch.id} ch={ch} i={i} dark={dark} />)}
        </div>
      </div>

      {/* Siguiente caso */}
      <Link to={`/casos/${next.slug}`} className={`group relative block overflow-hidden border-t ${dark ? 'border-white/10' : 'border-ink/10'}`}>
        {/* El fondo del siguiente caso entra desde abajo al pasar el mouse: anticipa el cambio de página. */}
        <span aria-hidden className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-y-100 group-focus-visible:scale-y-100 ${next.tone === 'night' ? 'bg-night' : next.tone === 'clay' ? 'bg-paper-2' : 'bg-paper'}`} />
        <div className={`wrap relative flex flex-col gap-4 py-16 transition-colors duration-500 md:flex-row md:items-end md:justify-between md:py-24 ${next.tone === 'night' ? 'group-hover:text-paper' : dark ? 'group-hover:text-ink' : ''}`}>
          <div>
            <p className="t-label opacity-70">Siguiente caso · {next.company}</p>
            <p className="t-display mt-4 transition-transform duration-700 group-hover:translate-x-3">{next.name}</p>
          </div>
          <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-full bg-accent-strong text-2xl text-paper transition-transform duration-500 group-hover:rotate-[-45deg] group-active:scale-95">→</span>
        </div>
      </Link>

      {present && (
        <div className="fixed bottom-5 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink p-1.5 text-paper shadow-2xl">
          <button onClick={() => go(-1)} className="rounded-full px-4 py-2 hover:bg-white/10" aria-label="Sección anterior">↑</button>
          <span className="t-label whitespace-nowrap px-2" aria-live="polite">{ids.indexOf(active) + 1} / {ids.length}</span>
          <button onClick={() => go(1)} className="rounded-full px-4 py-2 hover:bg-white/10" aria-label="Sección siguiente">↓</button>
          <button onClick={() => setPresent(false)} className="rounded-full bg-accent-strong px-4 py-2 text-paper">Salir</button>
        </div>
      )}
    </article>
  );
}
