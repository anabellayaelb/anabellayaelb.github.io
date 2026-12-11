import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { education, profile, timeline, tools } from '@/content/profile';
import { Magnetic, Reveal, ScrollWords, TextReveal } from './motion';
import { StateChip } from './Schematics';

const EASE = [0.16, 1, 0.3, 1] as const;

/* ───────────── Cómo pienso (Product Thinking) ───────────── */
const method = [
  { n: '01', t: 'Entender lo que existe', d: 'Antes de proponer, inventario: pantallas, estados, flujos y lo que dicen soporte, analítica y las personas que lo usan.' },
  { n: '02', t: 'Nombrar el problema', d: 'Un problema bien escrito ya descarta soluciones. Separo síntomas de causas y los traduzco a costo: soporte, abandono, horas de desarrollo.' },
  { n: '03', t: 'Priorizar con criterio', d: 'Impacto en el usuario frente a esfuerzo de desarrollo. Lo grave y rápido va primero; lo grave y costoso se planifica ya.' },
  { n: '04', t: 'Decidir y documentar', d: 'Cada decisión deja escrito qué alternativas se evaluaron y por qué se eligió una. Así el equipo puede discutirla.' },
  { n: '05', t: 'Validar y evolucionar', d: 'Prototipo, test, iteración. El diseño termina cuando funciona en producción, no cuando se entrega el archivo.' },
];

const quadrants = [
  { k: 'ya', t: 'Hacer ya', d: 'Alto impacto, bajo esfuerzo. Se resuelve en el próximo ciclo.' },
  { k: 'plan', t: 'Planificar', d: 'Alto impacto, alto esfuerzo. Se diseña por fases para no frenar la operación.' },
  { k: 'agrupar', t: 'Agrupar', d: 'Bajo impacto, bajo esfuerzo. Se suma cuando se toca esa parte del producto.' },
  { k: 'esperar', t: 'Esperar', d: 'Bajo impacto, alto esfuerzo. Se registra y se revisa con datos nuevos.' },
];

export function Thinking() {
  const [q, setQ] = useState(0);
  return (
    <section id="pensamiento" aria-labelledby="pensamiento-title" className="scroll-mt-16 bg-paper py-24 md:py-32">
      <div className="wrap">
        <p className="t-label text-accent-ink">Product thinking</p>
        <h2 id="pensamiento-title" className="sr-only">Cómo pienso y tomo decisiones</h2>
        <ScrollWords
          className="t-display mt-6 max-w-6xl"
          text="Antes de dibujar una pantalla, quiero entender qué decisión tiene que tomar la persona que la usa y qué le cuesta al negocio que no pueda tomarla."
        />

        <div className="mt-24 grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <TextReveal as="h3" text="Cómo trabajo un problema" className="t-h2" />
              <p className="mt-5 text-graphite">Cinco pasos que repito en cada producto, ajustados a la evidencia disponible.</p>
            </div>
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {method.map((m, i) => (
              <Reveal as="li" key={m.n} delay={i * 0.04} className="group grid grid-cols-[3.5rem_1fr] gap-4 border-t border-ink/15 py-8">
                <span className="font-mono text-sm text-accent-ink">{m.n}</span>
                <div>
                  <h4 className="t-h3">{m.t}</h4>
                  <p className="mt-3 max-w-xl text-graphite">{m.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="mt-24 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TextReveal as="h3" text="Impacto contra esfuerzo" className="t-h2" />
            <p className="mt-5 text-graphite">La matriz que uso para ordenar hallazgos de una auditoría. Elegí un cuadrante para ver qué pasa con lo que cae ahí.</p>
            <AnimatePresence mode="wait">
              <motion.p key={q} className="t-lead mt-8 border-l-2 border-accent pl-4" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
                <b className="font-display">{quadrants[q].t}.</b> {quadrants[q].d}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="relative grid aspect-square grid-cols-2 gap-2 sm:aspect-[4/3]" role="radiogroup" aria-label="Cuadrantes de priorización"
              onKeyDown={e => {
                // Patrón de grupo de opciones: las flechas mueven la selección y el foco.
                const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key as string];
                if (!d) return;
                e.preventDefault();
                const n = (q + d + quadrants.length) % quadrants.length;
                setQ(n);
                (e.currentTarget.querySelectorAll('[role=radio]')[n] as HTMLElement | undefined)?.focus();
              }}>
              {quadrants.map((x, i) => (
                <button key={x.k} type="button" role="radio" aria-checked={q === i} tabIndex={q === i ? 0 : -1} onClick={() => setQ(i)}
                  className={`relative flex flex-col justify-between gap-3 rounded-2xl p-4 text-left sm:p-5 transition-colors duration-300 ${q === i ? 'bg-ink text-paper' : 'bg-paper-2 hover:bg-line/60'}`}>
                  <span className="t-label pr-5">{['Impacto alto · esfuerzo bajo', 'Impacto alto · esfuerzo alto', 'Impacto bajo · esfuerzo bajo', 'Impacto bajo · esfuerzo alto'][i]}</span>
                  <span className="t-h3">{x.t}</span>
                  {q === i && <motion.span layoutId="qdot" className="absolute right-5 top-5 size-3 rounded-full bg-accent" />}
                </button>
              ))}
              <span className="t-label pointer-events-none absolute -left-1 top-1/2 hidden -translate-x-full -rotate-90 text-graphite lg:block">Impacto ↑</span>
            </div>
            <p className="t-label mt-3 text-right text-graphite">Esfuerzo →</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Design Systems ───────────── */
const tokens = [
  { name: 'color.surface.base', value: '#F4EDE7', sw: 'var(--color-paper)' },
  { name: 'color.text.primary', value: '#30202F', sw: 'var(--color-ink)' },
  { name: 'color.text.secondary', value: '#6D5F67', sw: 'var(--color-graphite)' },
  { name: 'color.accent', value: '#C65B68', sw: 'var(--color-accent)' },
  { name: 'color.status.success', value: '#1F7A4D', sw: 'var(--color-ok)' },
  { name: 'color.status.pending', value: '#855300', sw: 'var(--color-wait)' },
];

const principles = [
  ['Arquitectura en capas', 'Primitivos → semánticos → componentes → patrones. Cambiar una marca no obliga a rediseñar componentes.'],
  ['Tokens con intención', 'El nombre dice para qué sirve, no cómo se ve: color.status.pending, no amarillo-500.'],
  ['Estados completos', 'Cada componente se documenta con default, hover, foco, deshabilitado, carga, vacío y error.'],
  ['Documentación que se usa', 'Cuándo usarlo, cuándo no y un ejemplo real. Si nadie la lee, no es documentación.'],
  ['Consistencia entre plataformas', 'El mismo estado se ve y se nombra igual en web, mobile y en el código.'],
];

export function Systems() {
  const [state, setState] = useState<'ok' | 'wait' | 'fail'>('wait');
  const [density, setDensity] = useState<'comoda' | 'compacta'>('comoda');
  const [spec, setSpec] = useState(true);
  const pad = density === 'comoda' ? 20 : 12;
  return (
    <section id="sistemas" aria-labelledby="sistemas-title" className="dark scroll-mt-16 bg-night py-24 text-paper md:py-32">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="t-label text-accent-soft">Design systems</p>
            <TextReveal as="h2" id="sistemas-title" text="Un sistema es una decisión que no hay que volver a tomar." className="t-display mt-6" />
          </div>
          <p className="t-lead text-fog md:col-span-5 md:col-start-8 md:self-end">
            Trabajé con bibliotecas de componentes en productos digitales, y desarrollé y documenté el design system de plataformas de impacto social en Figma. Así pienso un sistema.
          </p>
        </div>

        {/* Playground: un componente con sus tokens y su especificación visible */}
        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <div className="canvas-dots relative flex min-h-[340px] items-center justify-center rounded-3xl border border-white/10 p-8 lg:col-span-7">
            <span className="t-label absolute left-5 top-5 text-fog">Componente · fila de movimiento</span>
            <motion.div layout className="relative w-full max-w-sm rounded-2xl bg-paper text-ink" style={{ padding: pad }} transition={{ duration: 0.5, ease: EASE }}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">Pago en comercio</p>
                  <div className="mt-2"><StateChip state={state} /></div>
                </div>
                <p className="font-display text-lg font-semibold tabular-nums">− $ 3.240</p>
              </div>
              <AnimatePresence>
                {spec && (
                  <motion.div aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pointer-events-none absolute inset-0">
                    <span className="absolute inset-x-0 top-0 border-b border-dashed border-accent bg-accent/10" style={{ height: pad }} />
                    <span className="absolute inset-x-0 bottom-0 border-t border-dashed border-accent bg-accent/10" style={{ height: pad }} />
                    <span className="absolute right-2 top-0 font-mono text-[11px] leading-none text-accent-ink" style={{ lineHeight: `${pad}px` }}>{pad}px</span>
                    <span className="absolute -bottom-6 left-0 font-mono text-[11px] text-accent-soft">radius 16 · tokens: surface.base / status.*</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          <div className="flex flex-col gap-6 rounded-3xl border border-white/10 p-6 lg:col-span-5">
            <fieldset>
              <legend className="t-label text-fog">Estado</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {(['ok', 'wait', 'fail'] as const).map(s => (
                  <button key={s} aria-pressed={state === s} onClick={() => setState(s)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${state === s ? 'border-paper bg-paper text-ink' : 'border-white/20 hover:border-white/50'}`}>
                    {{ ok: 'Acreditado', wait: 'En proceso', fail: 'Rechazado' }[s]}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="t-label text-fog">Densidad</legend>
              <div className="mt-3 flex gap-2">
                {(['comoda', 'compacta'] as const).map(d => (
                  <button key={d} aria-pressed={density === d} onClick={() => setDensity(d)} className={`rounded-full border px-4 py-2 text-sm capitalize transition-colors ${density === d ? 'border-paper bg-paper text-ink' : 'border-white/20 hover:border-white/50'}`}>
                    {d === 'comoda' ? 'Cómoda · 20' : 'Compacta · 12'}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="flex cursor-pointer items-center justify-between gap-4">
              <span className="t-label text-fog">Mostrar especificación</span>
              <button role="switch" aria-checked={spec} onClick={() => setSpec(s => !s)} className={`relative h-7 w-12 rounded-full transition-colors ${spec ? 'bg-accent' : 'bg-white/20'}`}>
                <motion.span layout className="absolute top-1 size-5 rounded-full bg-paper" style={{ left: spec ? 24 : 4 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
                <span className="sr-only">Mostrar especificación</span>
              </button>
            </label>
            <ul className="mt-auto space-y-2 border-t border-white/10 pt-5">
              {tokens.map(t => (
                <li key={t.name} className="flex items-center justify-between gap-3 font-mono text-xs">
                  <span className="flex items-center gap-3"><span className="size-4 rounded border border-white/20" style={{ background: t.sw }} />{t.name}</span>
                  <span className="text-fog">{t.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {principles.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className={`bg-night p-6 ${i === principles.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
              <span className="font-mono text-xs text-accent-soft">0{i + 1}</span>
              <h3 className="t-h3 mt-10">{t}</h3>
              <p className="mt-3 text-sm text-fog">{d}</p>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-sm text-fog">Los sistemas de los productos en los que trabajé son confidenciales. Acá muestro el criterio con los tokens de este mismo sitio.</p>
      </div>
    </section>
  );
}

/* ───────────── Exploraciones ───────────── */
// Dos grupos que no se mezclan con los casos profesionales:
// demos que se prueban en esta misma página y trabajos publicados (Behance) o retos.
type Kind = 'Concepto' | 'Microinteracción' | 'UX Writing' | 'Sistema visual';
type Exp = { title: string; kind: Kind; year: string; note: string; href?: string; demo?: 'morph' | 'confirm' | 'type'; origin: string };
const exps: Exp[] = [
  { title: 'Estado que se transforma', kind: 'Microinteracción', year: '2026', note: 'Un chip que cambia de estado sin saltos de layout.', demo: 'morph', origin: 'Demo interactiva' },
  { title: 'Confirmar sin miedo', kind: 'Microinteracción', year: '2026', note: 'Mantener presionado para confirmar una operación irreversible.', demo: 'confirm', origin: 'Demo interactiva' },
  { title: 'Mensajes de error que ayudan', kind: 'UX Writing', year: '2026', note: 'El mismo error, escrito para que la persona sepa qué hacer.', demo: 'type', origin: 'Demo interactiva' },
  { title: 'Invertir Online · rediseño UX/UI', kind: 'Concepto', year: '2022', note: 'Rediseño conceptual de una app de inversiones.', href: 'https://www.behance.net/gallery/136457113/Invertir-Online-Rediseno-UXUI', origin: 'Behance' },
  { title: 'Iberia · rediseño UX', kind: 'Concepto', year: '2022', note: 'Ejercicio de rediseño de una aerolínea.', href: 'https://www.behance.net/gallery/140185461/Iberia-Rediseno-UX', origin: 'Behance' },
  { title: 'Proyecto UX Writing', kind: 'UX Writing', year: '2022', note: 'Microcopy y voz de producto.', href: 'https://www.behance.net/gallery/150976021/Proyecto-UX-Writing', origin: 'Behance' },
  { title: 'Mobile first hasta 4K', kind: 'Sistema visual', year: 'Reto UX/UI', note: 'Cinco pantallas del happy path en mobile, tablet, desktop y 4K con grilla de 8 px.', origin: 'Reto UX/UI' },
];
const kinds = ['Todo', 'Concepto', 'Microinteracción', 'UX Writing', 'Sistema visual'] as const;

function DemoMorph() {
  const seq: ('wait' | 'ok' | 'fail')[] = ['wait', 'ok', 'fail'];
  const [i, setI] = useState(0);
  return (
    <button onClick={() => setI(n => (n + 1) % 3)} className="rounded-full">
      <span className="sr-only">Cambiar estado. Estado actual: </span>
      <motion.span layout className="inline-block" transition={{ type: 'spring', stiffness: 380, damping: 26 }}><StateChip state={seq[i]} size="lg" /></motion.span>
    </button>
  );
}
function DemoConfirm() {
  const [done, setDone] = useState(false);
  const [hold, setHold] = useState(false);
  // La demo vuelve a su estado inicial sola, para poder repetirla.
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 2600); return () => clearTimeout(t); }, [done]);
  return (
    <button
      onPointerDown={() => setHold(true)} onPointerUp={() => setHold(false)} onPointerLeave={() => setHold(false)}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setDone(true))}
      className="relative w-56 overflow-hidden rounded-full bg-ink px-5 py-3 text-sm text-paper"
    >
      <motion.span className="absolute inset-y-0 left-0 bg-accent-strong" initial={false} animate={{ width: done ? '100%' : hold ? '100%' : '0%' }} transition={{ duration: hold ? 1.2 : 0.3, ease: 'linear' }} onAnimationComplete={() => hold && setDone(true)} />
      <span className="relative">{done ? 'Transferencia enviada ✓' : 'Mantené para confirmar'}</span>
    </button>
  );
}
function DemoType() {
  const [fixed, setFixed] = useState(false);
  return (
    <button onClick={() => setFixed(f => !f)} className="w-full max-w-xs rounded-xl border border-ink/15 bg-white p-4 text-left text-sm transition-[border-color,box-shadow] hover:border-ink/30 active:scale-[.99]">
      <AnimatePresence mode="wait">
        <motion.span key={String(fixed)} className="block" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
          {fixed ? <><b>Tu saldo no alcanza.</b> Te faltan $ 1.200. Podés ingresar dinero o elegir otro medio.</> : <span className="font-mono text-accent-ink">Error 402: insufficient funds</span>}
        </motion.span>
      </AnimatePresence>
      <span className="t-label mt-3 block text-graphite">{fixed ? 'Después' : 'Antes'} · tocá para comparar</span>
    </button>
  );
}

export function Explorations() {
  const [k, setK] = useState<(typeof kinds)[number]>('Todo');
  const match = (e: Exp) => k === 'Todo' || e.kind === k;
  const demosList = exps.filter(e => e.demo && match(e));
  const works = exps.filter(e => !e.demo && match(e));
  const count = demosList.length + works.length;
  return (
    <section id="exploraciones" aria-labelledby="exploraciones-title" className="scroll-mt-16 bg-paper py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="t-label text-accent-ink">Design explorations</p>
            <TextReveal as="h2" id="exploraciones-title" text="Exploraciones" className="t-display mt-6" />
            <p className="t-lead mt-6 text-graphite">Piezas cortas para mostrar oficio: demos que se prueban acá mismo y trabajos publicados en Behance. Los casos de estudio profesionales están en <Link to="/#trabajo" className="u-link text-ink">Trabajo</Link>.</p>
          </div>
          <div role="group" aria-label="Filtrar exploraciones por tipo" className="-mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 no-scrollbar lg:mx-0 lg:flex-wrap lg:px-0">
            {kinds.map(x => (
              <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)} className={`relative shrink-0 rounded-full border px-4 py-2 text-sm ${k === x ? 'border-ink text-paper' : 'border-ink/15 text-ink hover:border-ink/40 hover:bg-paper-2'}`}>
                {k === x && <motion.span layoutId="expf" className="absolute -inset-px rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="relative">{x}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">{count} {count === 1 ? 'exploración' : 'exploraciones'}</p>

        {demosList.length > 0 && (
          <div className="mt-14">
            <h3 className="t-label flex items-center gap-3 text-graphite"><span aria-hidden className="size-1.5 rounded-full bg-accent" />Para probar acá</h3>
            <motion.ul layout className="mt-5 grid gap-4 md:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {demosList.map(e => (
                  <motion.li key={e.title} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5, ease: EASE }}
                    className="canvas-dots flex min-h-[280px] flex-col justify-between gap-6 rounded-3xl border border-ink/10 bg-paper-2/50 p-6">
                    <span className="t-label text-graphite">{e.kind} · {e.origin}</span>
                    <div className="flex justify-center">{e.demo === 'morph' ? <DemoMorph /> : e.demo === 'confirm' ? <DemoConfirm /> : <DemoType />}</div>
                    <div>
                      <h4 className="t-h3">{e.title}</h4>
                      <p className="mt-2 text-sm text-ink-2">{e.note}</p>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </div>
        )}

        {works.length > 0 && (
          <div className="mt-14">
            <h3 className="t-label flex items-center gap-3 text-graphite"><span aria-hidden className="size-1.5 rounded-full bg-ink" />Ejercicios y conceptos publicados</h3>
            <ul className="mt-5 border-t border-ink/15">
              <AnimatePresence mode="popLayout" initial={false}>
                {works.map(e => {
                  const body = (
                    <>
                      <span className="t-label text-graphite md:col-span-3">{e.kind}{e.year !== e.origin && ` · ${e.year}`}</span>
                      <span className="md:col-span-7">
                        <span className="t-h3 block">{e.title}</span>
                        <span className="mt-1 block text-sm text-ink-2">{e.note}</span>
                      </span>
                      <span className="t-label flex items-center gap-2 text-graphite md:col-span-2 md:justify-end">
                        {e.href ? <>{e.origin}<span aria-hidden className="text-base text-ink transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span></> : e.origin}
                      </span>
                    </>
                  );
                  const cls = 'grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-6';
                  return (
                    <motion.li key={e.title} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="border-b border-ink/15">
                      {e.href
                        ? <a href={e.href} target="_blank" rel="noreferrer" className={`group ${cls} -mx-4 rounded-2xl px-4 transition-colors hover:bg-paper-2 active:scale-[.995]`}>{body}<span className="sr-only"> (abre Behance en otra pestaña)</span></a>
                        : <div className={cls}>{body}</div>}
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────── Sobre mí ───────────── */
const strengths = [
  ['Product Design end-to-end', 'Del diagnóstico al handoff: entender el problema, definirlo, diseñarlo y acompañarlo hasta producción.'],
  ['Arquitectura de información', 'Ordenar estados, flujos y jerarquías para que lo complejo se pueda recorrer.'],
  ['Design systems', 'Componentes, tokens y documentación que sostienen el criterio cuando el producto crece.'],
  ['Validación', 'Prototipos, tests de usabilidad e informes que el equipo puede accionar.'],
];

export function About() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-title" className="scroll-mt-16 border-t border-ink/10 bg-paper py-24 md:py-32">
      <div className="wrap grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="t-label text-accent-ink">Sobre mí</p>
          <TextReveal as="h2" id="sobre-title" text="No diseño pantallas. Diseño cómo funciona un producto." className="t-h2 mt-6" />
          <ul className="mt-10 space-y-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10">
            {strengths.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.05} className="bg-paper p-5">
                <p className="flex items-baseline gap-3"><span className="font-mono text-xs text-accent-ink">0{i + 1}</span><span className="t-h3">{t}</span></p>
                <p className="mt-2 pl-8 text-sm text-graphite">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="t-lead space-y-5">
            <p>Soy {profile.fullName}, Product Designer y UX/UI Designer en Buenos Aires.</p>
            <p className="text-graphite">Trabajé en fintech, educación e impacto social, en productos que ya estaban en uso y no podían frenar. Me interesa la parte del diseño que no se ve en una captura: qué problema se resuelve, cómo se ordena la información y qué decisiones se sostienen cuando el producto llega a producción.</p>
          </div>

          <h3 className="t-label mt-16 text-graphite">Experiencia</h3>
          <ol className="mt-4">
            {timeline.map((j, i) => (
              <Reveal as="li" key={j.company} delay={i * 0.05} className="grid gap-2 border-t border-ink/15 py-6 sm:grid-cols-[9rem_1fr]">
                <span className="font-mono text-sm text-graphite">{j.years}</span>
                <div>
                  <p className="t-h3">{j.company}</p>
                  <p className="mt-1 text-sm">{j.role} · <span className="text-graphite">{j.sector}</span></p>
                  <p className="mt-3 text-graphite">{j.summary}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="t-label text-graphite">Formación</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {education.map(e => <li key={e.title}><b className="font-medium">{e.title}</b><br /><span className="text-graphite">{e.org}</span></li>)}
              </ul>
            </div>
            <div>
              <h3 className="t-label text-graphite">Herramientas y práctica</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tools.map(t => <li key={t} className="rounded-full border border-ink/15 px-3 py-1 text-sm">{t}</li>)}
              </ul>
              <p className="mt-6 text-sm text-graphite">Español nativo · Inglés profesional (B1+/B2)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Contacto ───────────── */
export function Contact() {
  const [copied, setCopied] = useState(false);
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="dark scroll-mt-16 bg-night py-24 text-paper md:py-36">
      <div className="wrap">
        <p className="t-label flex items-center gap-2 text-fog"><span className="size-2 rounded-full bg-ok" />{profile.availability}</p>
        <TextReveal as="h2" id="contacto-title" text="¿Tu equipo tiene un producto complejo? Hablemos." className="t-display mt-8 max-w-5xl" />
        <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center">
          <Magnetic strength={0.2} className="max-w-full">
            <a href={`mailto:${profile.email}`} className="group inline-flex max-w-full items-center gap-3 rounded-full bg-accent-strong py-3.5 pl-6 pr-3.5 font-display text-lg font-semibold text-paper [overflow-wrap:anywhere] hover:bg-accent-ink sm:gap-4 sm:py-4 sm:pl-7 sm:pr-4 sm:text-2xl">
              {profile.email}
              <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-[-45deg] sm:size-11">→</span>
            </a>
          </Magnetic>
          <button onClick={() => { navigator.clipboard?.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="u-link self-start py-2 text-fog md:self-center" aria-live="polite">
            {copied ? 'Copiado ✓' : 'Copiar email'}
          </button>
        </div>
        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
          {[['LinkedIn', profile.linkedin, 'Perfil profesional'], ['CV', profile.cv, 'PDF en español'], ['CV (EN)', profile.cvEn, 'PDF in English']].map(([t, href, d]) => (
            <li key={t} className="bg-night">
              <a href={href} {...(t.startsWith('CV') ? { download: true } : { target: '_blank', rel: 'noreferrer' })} className="group flex items-center justify-between p-6 transition-colors hover:bg-night-2 active:bg-night-2">
                <span><span className="t-h3 block">{t}</span><span className="text-sm text-fog">{d}</span><span className="sr-only">{t.startsWith('CV') ? ' (descarga PDF)' : ' (abre en otra pestaña)'}</span></span>
                <span aria-hidden className={`text-xl transition-transform duration-500 ${t.startsWith('CV') ? 'group-hover:translate-y-1' : 'group-hover:-translate-y-1 group-hover:translate-x-1'}`}>{t.startsWith('CV') ? '↓' : '↗'}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-fog">{profile.location}</p>
      </div>
    </section>
  );
}
