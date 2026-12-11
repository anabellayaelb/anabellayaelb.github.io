import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Link } from 'react-router';
import { profile } from '@/content/profile';
import { useFinePointer } from '@/lib/hooks';
import { Magnetic } from './motion';
import BlurText from './bits/BlurText';
import ScrollVelocity from './bits/ScrollVelocity';
import { CyclingState } from './Schematics';

const EASE = [0.16, 1, 0.3, 1] as const;
const areas = ['Product Design', 'UX Research & Discovery', 'UX Strategy', 'Information Architecture', 'User Flows', 'Interaction Design', 'UI Design', 'Design Systems', 'Prototyping', 'Usability Testing', 'Product Thinking'];

function Draw({ d, delay = 0 }: { d: string; delay?: number }) {
  return <motion.path d={d} fill="none" stroke="var(--color-accent)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, delay, ease: EASE }} />;
}

export function Hero() {
  const fine = useFinePointer();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const ax = useTransform(sx, v => v * 18);
  const ay = useTransform(sy, v => v * 12);
  const wx = useTransform(sx, v => v * -6);

  return (
    <section
      aria-labelledby="hero-title"
      className="canvas-dots relative overflow-hidden pt-28 sm:pt-32"
      onPointerMove={e => {
        if (!fine) return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <div className="wrap">
        <motion.div className="flex flex-wrap items-center justify-between gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <p className="t-label">{profile.fullName} · {profile.role}</p>
          <p className="t-label flex items-center gap-2">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60" /><span className="relative size-2 rounded-full bg-ok" /></span>
            {profile.availability}
          </p>
        </motion.div>

        {/* Nombre con anotaciones de especificación */}
        <div className="relative mt-20 sm:mt-24">
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-10" style={{ x: ax, y: ay }}>
            <svg className="absolute -top-6 left-0 h-6 w-[min(100%,62vw)] overflow-visible sm:-top-8" preserveAspectRatio="none" viewBox="0 0 100 10">
              <Draw d="M0 5 H100 M0 0 V10 M100 0 V10" delay={0.9} />
            </svg>
            <motion.span className="t-label absolute -top-12 left-[min(24vw,26%)] rounded bg-accent-strong px-2 py-1 text-paper sm:-top-14" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }}>
              Problema → producción
            </motion.span>
            <motion.span className="absolute right-[4%] top-[8%] hidden sm:block" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.8, ease: EASE }}>
              <span className="block rounded-2xl border border-ink/10 bg-paper/90 p-3 shadow-[0_20px_50px_-25px_rgba(48,32,47,.35)] backdrop-blur">
                <span className="t-label block text-graphite">Estado de la transferencia</span>
                <span className="mt-2 block"><CyclingState /></span>
              </span>
            </motion.span>
            <motion.span className="absolute bottom-[14%] right-[18%] hidden size-9 place-items-center rounded-full bg-ink font-mono text-xs text-paper md:grid" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.1, type: 'spring' }}>
              01
            </motion.span>
          </motion.div>

          <motion.h1 id="hero-title" className="t-mega relative select-none" style={{ x: wx }} aria-label={`${profile.fullName}, ${profile.role}`}>
            <span aria-hidden className="flex">
              {'Ani'.split('').map((c, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.04em]">
                  <motion.span className="inline-block" initial={{ y: '102%' }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.15 + i * 0.08, ease: EASE }}>{c}</motion.span>
                </span>
              ))}
              <motion.span className="text-accent" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, type: 'spring', stiffness: 300, damping: 14 }}>.</motion.span>
            </span>
          </motion.h1>
        </div>

        <div className="mt-10 grid gap-10 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
          {/* La frase pasa de desenfocada a nítida: lo que hago, dicho con movimiento. */}
          <div className="lg:col-span-7">
            <BlurText text={profile.statement} trigger="load" effect="focus" animateBy="words" delay={90} stepDuration={0.5} blur={12} className="t-display" />
          </div>
          <motion.div className="lg:col-span-4 lg:col-start-9 lg:pt-3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9, ease: EASE }}>
            <p className="t-lead text-graphite">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Link to="/#trabajo" className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-paper">
                  Ver casos de estudio
                  <span aria-hidden className="transition-transform group-hover:translate-y-0.5">↓</span>
                </Link>
              </Magnetic>
              <a href={profile.cv} download className="rounded-full border border-ink/25 px-6 py-3.5 transition-colors hover:bg-ink hover:text-paper">Descargar CV</a>
              <a href={`mailto:${profile.email}`} className="u-link self-center px-1 py-3.5">Escribime</a>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="border-y border-ink/10 bg-paper py-4">
        <h2 className="sr-only">Áreas de trabajo</h2>
        <ul className="sr-only">{areas.map(a => <li key={a}>{a}</li>)}</ul>
        {/* Tira de áreas: avanza sola y acelera con la velocidad del scroll. */}
        <div aria-hidden>
          <ScrollVelocity
            texts={[<span key="a" className="inline-flex items-center gap-10 pr-10">{areas.map(a => <span key={a} className="inline-flex items-center gap-10">{a}<span className="size-1.5 rounded-full bg-accent" /></span>)}</span>]}
            velocity={40}
            numCopies={3}
            className="font-display text-xl font-medium sm:text-2xl"
            scrollerClassName="!font-display !text-xl !font-medium !tracking-normal !drop-shadow-none sm:!text-2xl md:!leading-normal"
            velocityMapping={{ input: [0, 1000], output: [0, 3] }}
          />
        </div>
      </div>
    </section>
  );
}
