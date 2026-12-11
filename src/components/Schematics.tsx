// Ilustraciones esquemáticas de los casos. NO son capturas de los productos:
// reconstruyen decisiones (modelos de estado, niveles de información, flujos) con datos genéricos.
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { Visual } from '@/content/cases';

const EASE = [0.16, 1, 0.3, 1] as const;

export function StateChip({ state, size = 'md' }: { state: 'ok' | 'wait' | 'fail'; size?: 'sm' | 'md' | 'lg' }) {
  const map = {
    ok: { label: 'Acreditado', c: 'var(--color-ok)' },
    wait: { label: 'En proceso', c: 'var(--color-wait)' },
    fail: { label: 'Rechazado', c: 'var(--color-accent-ink)' },
  }[state];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${size === 'sm' ? 'px-2 py-0.5 text-[11px]' : size === 'lg' ? 'px-4 py-2 text-sm' : 'px-3 py-1 text-xs'}`}
      style={{ color: map.c, background: `color-mix(in oklab, ${map.c} 12%, white)` }}
    >
      <span className="size-1.5 rounded-full" style={{ background: map.c, animation: state === 'wait' ? 'blink 1.4s infinite' : undefined }} />
      {map.label}
    </span>
  );
}

function Caption({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`t-label mt-4 ${dark ? 'text-fog' : 'text-graphite'}`}>{children}</p>;
}

/** Teléfono dibujado (no es una captura). */
export function Phone({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative mx-auto w-[248px] rounded-[38px] border border-ink/10 bg-ink p-2.5 shadow-[0_30px_80px_-30px_rgba(48,32,47,.45)] ${className}`}>
      <div className="h-[500px] overflow-hidden rounded-[30px] bg-screen text-ink">
        <div className="mx-auto mt-2 h-5 w-24 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  );
}

const rows: { who: string; amt: string; s: 'ok' | 'wait' | 'fail' }[] = [
  { who: 'Transferencia a M. G.', amt: '− $ 12.500', s: 'ok' },
  { who: 'Pago en comercio', amt: '− $ 3.240', s: 'wait' },
  { who: 'Ingreso de C. R.', amt: '+ $ 40.000', s: 'ok' },
  { who: 'Recarga celular', amt: '− $ 2.000', s: 'fail' },
  { who: 'Transferencia a L. P.', amt: '− $ 8.900', s: 'ok' },
];

function WalletStates() {
  // Representación conceptual: no refleja la cantidad ni los nombres de los estados reales del sistema.
  const bars = [88, 64, 76, 52, 70];
  const user: { s: 'ok' | 'wait' | 'fail'; next: string }[] = [
    { s: 'ok', next: 'El dinero ya está disponible.' },
    { s: 'wait', next: 'Te avisamos cuando se acredite.' },
    { s: 'fail', next: 'No se cobró. Podés reintentar.' },
  ];
  return (
    <figure>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border border-white/10 bg-night-2 p-5 sm:gap-8 sm:p-8">
        <div className="rounded-xl border border-dashed border-white/15 p-3 sm:p-4">
          <p className="t-label text-fog">Lo que registra el sistema</p>
          <ul className="mt-3 space-y-2" aria-hidden>
            {bars.map((w, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, ease: EASE, duration: 0.6 }}
                className="h-2.5 rounded-full bg-white/15" style={{ width: `${w}%` }} />
            ))}
          </ul>
          <p className="mt-3 text-[11px] leading-snug text-fog sm:text-xs">Estados técnicos, internos y cambiantes.</p>
        </div>
        <svg width="70" height="260" viewBox="0 0 70 260" className="h-56 w-10 sm:h-64 sm:w-16" aria-hidden>
          {[0, 1, 2].map(t => {
            const y2 = 50 + t * 82;
            return <motion.path key={t} d={`M0 130 C 35 130, 35 ${y2}, 70 ${y2}`} fill="none" stroke="var(--color-accent)" strokeWidth="1.4"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + t * 0.1, duration: 0.9, ease: EASE }} />;
          })}
          <circle cx="2" cy="130" r="3" fill="var(--color-accent)" />
        </svg>
        <ul className="space-y-6" aria-label="Estados que ve la persona">
          {user.map((u, i) => (
            <motion.li key={u.s} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.6 + i * 0.1, ease: EASE, duration: 0.7 }}
              className="rounded-xl bg-paper p-3 text-ink">
              <StateChip state={u.s} size="sm" />
              <p className="mt-2 text-[11px] leading-snug text-graphite sm:text-xs">{u.next}</p>
            </motion.li>
          ))}
        </ul>
      </div>
      <Caption dark>Esquema conceptual · reglas explícitas traducen los estados del sistema a pocos estados para la persona, cada uno con «qué pasó» y «qué sigue»</Caption>
    </figure>
  );
}

function WalletDisclosure() {
  const [lvl, setLvl] = useState(0);
  const levels = ['Lista', 'Detalle', 'Avanzado'];
  return (
    <figure>
      <div role="tablist" aria-label="Nivel de información" className="mb-6 inline-flex rounded-full border border-white/15 p-1">
        {levels.map((l, i) => (
          <button key={l} role="tab" aria-selected={lvl === i} onClick={() => setLvl(i)}
            className={`relative rounded-full px-4 py-2 text-sm transition-colors ${lvl === i ? 'text-ink' : 'text-fog hover:text-paper'}`}>
            {lvl === i && <motion.span layoutId="lvl" className="absolute inset-0 rounded-full bg-paper" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
            <span className="relative whitespace-nowrap"><span className="hidden sm:inline">Nivel {i + 1} · </span>{l}</span>
          </button>
        ))}
      </div>
      <Phone>
        <div className="px-4 pt-4">
          {lvl === 0 && (
            <motion.div key="l1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <p className="t-label text-graphite">Movimientos</p>
              <ul className="mt-3 divide-y divide-ink/5">
                {rows.map(r => (
                  <li key={r.who} className="flex items-center justify-between gap-2 py-3">
                    <div className="min-w-0"><p className="text-[13px] font-medium leading-snug">{r.who}</p><div className="mt-1"><StateChip state={r.s} size="sm" /></div></div>
                    <p className="shrink-0 whitespace-nowrap text-[13px] font-semibold tabular-nums">{r.amt}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
          {lvl === 1 && (
            <motion.div key="l2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <p className="t-label text-graphite">Pago en comercio</p>
              <p className="mt-2 font-display text-3xl font-semibold tabular-nums">− $ 3.240</p>
              <div className="mt-2"><StateChip state="wait" /></div>
              <ol className="mt-6 space-y-4 border-l border-ink/10 pl-4 text-[13px]">
                <li><b>Pago enviado</b><br /><span className="text-graphite">Hoy, 14:02</span></li>
                <li><b>En proceso</b><br /><span className="text-graphite">Te avisamos cuando se acredite.</span></li>
                <li className="text-graphite">Acreditado</li>
              </ol>
              <p className="mt-6 text-[12px] text-graphite">Medio de pago · Saldo en cuenta</p>
            </motion.div>
          )}
          {lvl === 2 && (
            <motion.div key="l3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <p className="t-label text-graphite">Datos de la operación</p>
              <dl className="mt-4 space-y-3 text-[12px]">
                {[['ID de operación', '••••-••••'], ['Estado técnico', '••••••'], ['Medio', '••••'], ['Fecha y hora', 'DD/MM · HH:MM']].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-ink/5 pb-2"><dt className="text-graphite">{k}</dt><dd className="font-mono">{v}</dd></div>
                ))}
              </dl>
              <div className="mt-6 rounded-xl bg-paper-2 p-3 text-[12px]">¿Por qué está en proceso? Algunos pagos tardan unos minutos en confirmarse.</div>
            </motion.div>
          )}
        </div>
      </Phone>
      <Caption dark>Reconstrucción genérica con datos ficticios · no representa el producto real</Caption>
    </figure>
  );
}

function WalletAudit() {
  const steps = ['Inventario', 'Heurísticas', 'Evidencia', 'Priorización'];
  return (
    <figure>
      <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
        {steps.map((s, i) => (
          <motion.li key={s} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
            className="relative bg-night-2 p-5">
            <span className="font-mono text-xs text-accent-soft">0{i + 1}</span>
            <p className="t-h3 mt-8 text-paper">{s}</p>
            <div className="mt-4 h-1 rounded bg-white/10"><motion.div className="h-1 rounded bg-accent" initial={{ width: 0 }} whileInView={{ width: `${(i + 1) * 25}%` }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.12, duration: 0.8, ease: EASE }} /></div>
          </motion.li>
        ))}
      </ol>
      <Caption dark>Proceso de auditoría · de lo que existe a lo que conviene resolver primero</Caption>
    </figure>
  );
}

function WalletHandoff() {
  const states = [['Default', ''], ['Carga', 'opacity-60'], ['Vacío', ''], ['Error', '']];
  return (
    <figure>
      <div className="canvas-dots grid gap-4 rounded-2xl border border-white/10 p-6 sm:grid-cols-4">
        {states.map(([s], i) => (
          <div key={s} className="relative rounded-xl bg-paper p-4 text-ink">
            <span className="absolute -top-2.5 left-3 rounded bg-accent-strong px-1.5 py-0.5 font-mono text-[11px] text-paper">{s}</span>
            {i === 0 && <div className="flex items-center justify-between pt-2"><div><p className="text-xs font-medium">Transferencia</p><StateChip state="ok" size="sm" /></div><b className="text-xs">− $ 12.500</b></div>}
            {i === 1 && <div className="space-y-2 pt-2"><div className="h-3 w-3/4 animate-pulse rounded bg-ink/10" /><div className="h-3 w-1/2 animate-pulse rounded bg-ink/10" /></div>}
            {i === 2 && <p className="pt-2 text-xs text-graphite">Todavía no tenés movimientos. Cuando hagas uno, aparece acá.</p>}
            {i === 3 && <p className="pt-2 text-xs text-accent-ink">No pudimos cargar tus movimientos. Reintentar</p>}
          </div>
        ))}
      </div>
      <Caption dark>Cada componente se entrega con todos sus estados · esquema</Caption>
    </figure>
  );
}

function AgoraMap() {
  const nodes = [
    { l: 'Necesidades de usuarios', x: 20, y: 28 }, { l: 'Objetivos del negocio', x: 78, y: 22 }, { l: 'Interfaz', x: 50, y: 55, core: true },
    { l: 'Design system', x: 20, y: 82 }, { l: 'Métricas y feedback', x: 80, y: 80 },
  ];
  return (
    <figure>
      <div className="canvas-dots relative aspect-[4/3] rounded-2xl border border-ink/10 bg-paper-2/60 sm:aspect-[16/10]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          {nodes.filter(n => !n.core).map((n, i) => (
            <motion.line key={i} x1={n.x} y1={n.y} x2={50} y2={55} stroke="var(--color-accent-ink)" strokeWidth=".25" strokeDasharray="1 1"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 1 }} />
          ))}
        </svg>
        {nodes.map(n => (
          <span key={n.l} className={`absolute w-max max-w-[7.5rem] -translate-x-1/2 -translate-y-1/2 rounded-xl px-3 py-1.5 text-center text-xs leading-tight sm:max-w-none sm:rounded-full sm:text-sm sm:leading-normal ${n.core ? 'bg-ink text-paper' : 'border border-ink/15 bg-paper'}`} style={{ left: `${n.x}%`, top: `${n.y}%` }}>{n.l}</span>
        ))}
      </div>
      <Caption>Esquema · lo que una interfaz compleja tiene que equilibrar</Caption>
    </figure>
  );
}

function AgoraSystem() {
  const layers = [['Primitivos', 'color · tipo · espacio'], ['Semánticos', 'superficie · texto · estado'], ['Componentes', 'botón · campo · tarjeta'], ['Patrones', 'formularios · tablas · flujos']];
  return (
    <figure>
      <div className="space-y-2">
        {layers.map(([t, d], i) => (
          <motion.div key={t} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, ease: EASE, duration: 0.7 }}
            className="flex flex-col gap-1 rounded-xl border border-ink/10 bg-paper px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6" style={{ marginLeft: `${i * 6}%` }}>
            <span className="t-h3">{t}</span><span className="t-label text-graphite sm:text-right">{d}</span>
          </motion.div>
        ))}
      </div>
      <Caption>Cómo estructuro un design system en capas · esquema</Caption>
    </figure>
  );
}

function TutatorLoop() {
  const s = ['Prototipo', 'Test', 'Hallazgos', 'Informe', 'Iteración'];
  return (
    <figure>
      <div className="relative mx-auto aspect-square max-w-md">
        <motion.div className="absolute inset-[12%] rounded-full border border-dashed border-accent-ink/50" initial={{ rotate: -40, opacity: 0 }} whileInView={{ rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} />
        {s.map((l, i) => {
          const a = (i / s.length) * Math.PI * 2 - Math.PI / 2;
          return <span key={l} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/15 bg-paper px-3 py-1.5 text-sm" style={{ left: `${50 + Math.cos(a) * 38}%`, top: `${50 + Math.sin(a) * 38}%` }}>{l}</span>;
        })}
        <span className="t-label absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-graphite">ciclo</span>
      </div>
      <Caption>Ciclo de validación · esquema</Caption>
    </figure>
  );
}

function TutatorReport() {
  const f = [['Alta', 'Bloquea la tarea'], ['Media', 'La demora'], ['Baja', 'Molesta, no bloquea']];
  return (
    <figure>
      <div className="rounded-2xl border border-ink/10 bg-white p-6">
        <p className="t-label text-graphite">Estructura de un hallazgo</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {f.map(([sev, d]) => (
            <div key={sev} className="rounded-xl bg-paper p-4"><p className="font-display text-xl font-semibold">{sev}</p><p className="mt-1 text-sm text-graphite">{d}</p></div>
          ))}
        </div>
        <p className="mt-4 text-sm text-graphite">Hallazgo → evidencia → severidad → recomendación</p>
      </div>
      <Caption>Cómo estructuro un hallazgo en un informe UX · esquema</Caption>
    </figure>
  );
}

export function Schematic({ v }: { v: Visual }) {
  switch (v) {
    case 'wallet-states': return <WalletStates />;
    case 'wallet-disclosure': return <WalletDisclosure />;
    case 'wallet-audit': return <WalletAudit />;
    case 'wallet-handoff': return <WalletHandoff />;
    case 'agora-map': return <AgoraMap />;
    case 'agora-system': return <AgoraSystem />;
    case 'tutator-loop': return <TutatorLoop />;
    case 'tutator-report': return <TutatorReport />;
  }
}

/** Ciclo de estados para la portada (hero). */
export function CyclingState() {
  const order: ('wait' | 'ok' | 'fail')[] = ['wait', 'ok', 'wait', 'fail'];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI(n => (n + 1) % order.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <motion.span key={i} initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.5 }} className="inline-block">
      <StateChip state={order[i]} />
    </motion.span>
  );
}
