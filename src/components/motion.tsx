// Primitivas de movimiento. Todas respetan prefers-reduced-motion (MotionConfig en App + chequeos locales).
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { useRef, type ReactNode, type ElementType, type PointerEvent } from 'react';
import { useFinePointer } from '@/lib/hooks';

const EASE = [0.16, 1, 0.3, 1] as const;

/** Aparición al entrar en pantalla. */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: 'div' | 'li' | 'section' | 'article' }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, delay, ease: EASE }}>
      {children}
    </M>
  );
}

/** Texto que sube palabra por palabra desde una máscara. El texto completo queda accesible. */
export function TextReveal({ text, as: Tag = 'h2', className = '', delay = 0, stagger = 0.045, immediate = false, id }: { text: string; as?: ElementType; className?: string; delay?: number; stagger?: number; immediate?: boolean; id?: string }) {
  const words = text.split(' ');
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.5 } };
  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden initial="hide" {...trigger} transition={{ staggerChildren: stagger, delayChildren: delay }} style={{ display: 'inline' }}>
        {words.map((w, i) => (
          <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.08em', marginBottom: '-0.08em' }}>
            <motion.span style={{ display: 'inline-block' }} variants={{ hide: { y: '105%' }, show: { y: '0%', transition: { duration: 1, ease: EASE } } }}>
              {w}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  // Pasa de graphite a ink: el efecto de «lectura» se mantiene y el texto nunca baja de 5:1 de contraste.
  const color = useTransform(progress, range, ['#6D5F67', '#30202F']);
  return <motion.span style={{ color }}>{word} </motion.span>;
}

/** Párrafo que se «lee» con el scroll: cada palabra pasa de tenue a plena. */
export function ScrollWords({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </span>
    </p>
  );
}

/** Atrae suavemente el elemento hacia el puntero. Solo con puntero fino. */
export function Magnetic({ children, strength = 0.35, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const fine = useFinePointer();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (!fine) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.span className={`inline-block ${className}`} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.span>
  );
}

/** Parallax vertical sutil ligado al scroll del elemento. */
export function Parallax({ children, offset = 60, className = '' }: { children: ReactNode; offset?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full">{children}</motion.div>
    </div>
  );
}

/**
 * Profundidad para los visuales de los casos: inclinación leve (máx. 5°) que sigue
 * al mouse, con perspectiva. Reemplaza a TiltedCard de React Bits (26 kB, giroscopio
 * y giro al hacer clic, que acá no aportaban). En pantallas táctiles queda quieto.
 */
export function Depth({ children, max = 5, className = '' }: { children: ReactNode; max?: number; className?: string }) {
  const fine = useFinePointer();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), { stiffness: 140, damping: 18 });
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { px.set(0); py.set(0); };
  return (
    <div className={className} style={{ perspective: 1200 }} onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div style={fine ? { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' } : undefined}>{children}</motion.div>
    </div>
  );
}
