import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { profile } from '@/content/profile';
import { cases } from '@/content/cases';

/** Rutas que arrancan sobre fondo oscuro: el menú se pinta claro desde el HTML prerenderizado. */
const darkStart = (p: string) => cases.some(c => c.tone === 'night' && `/casos/${c.slug}` === p.replace(/\/+$/, ''));
import { Magnetic } from './motion';

const links = [
  { href: '/#trabajo', label: 'Trabajo' },
  { href: '/#pensamiento', label: 'Cómo pienso' },
  { href: '/#sistemas', label: 'Sistemas' },
  { href: '/#exploraciones', label: 'Exploraciones' },
  { href: '/#sobre-mi', label: 'Sobre mí' },
];

const SPY = links.map(l => l.href.slice(2));

/** Sección visible en la home, para marcar el enlace activo del menú. */
function useScrollSpy(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) { setActive(null); return; }
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    const hero = document.querySelector('[aria-labelledby="hero-title"]');
    const heroIo = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(null); }, { rootMargin: '-40% 0px -55% 0px' });
    if (hero) heroIo.observe(hero);
    SPY.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { io.disconnect(); heroIo.disconnect(); };
  }, [enabled]);
  return active;
}

function isDarkUnderNav() {
  const els = document.elementsFromPoint(window.innerWidth / 2, 40);
  const el = els.find(e => !e.closest('.site-nav'));
  return !!el?.closest('.dark');
}

export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const [onDark, setOnDark] = useState(() => darkStart(loc.pathname));
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const home = loc.pathname === '/';
  const active = useScrollSpy(home);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const progress = useScroll().scrollYProgress;

  useMotionValueEvent(scrollY, 'change', y => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !open);
    setOnDark(isDarkUnderNav());
    setScrolled(y > 40);
  });
  useEffect(() => setOpen(false), [loc.pathname, loc.hash]);
  useEffect(() => {
    const t = setTimeout(() => setOnDark(isDarkUnderNav()), 80);
    return () => clearTimeout(t);
  }, [loc.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    // Menú móvil: Escape cierra, el foco queda dentro del panel mientras está abierto.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
      if (e.key !== 'Tab' || !menuRef.current) return;
      const f = [toggleRef.current, ...menuRef.current.querySelectorAll<HTMLElement>('a, button')].filter(Boolean) as HTMLElement[];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  // Altura visible del menú: la usan los elementos pegajosos (índice móvil de los casos).
  useEffect(() => {
    document.documentElement.style.setProperty('--nav-h', hidden ? '0px' : 'var(--nav-full)');
  }, [hidden]);

  const tone = onDark && !open ? 'text-paper' : 'text-ink';
  return (
    <>
      <motion.header
        className={`site-nav fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${tone} ${scrolled && !open ? (onDark ? 'bg-night/80 backdrop-blur-md' : 'bg-paper/80 backdrop-blur-md') : ''}`}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav aria-label="Principal" className="wrap flex h-16 items-center justify-between gap-6 sm:h-20">
          <Link to="/" className="font-display text-2xl font-bold tracking-tight" aria-label="Ani, inicio">
            Ani<span className="text-accent">.</span>
          </Link>
          <ul className="hidden items-center gap-1 text-sm lg:flex">
            {links.map(l => {
              const on = active === l.href.slice(2);
              return (
                <li key={l.href} className="relative">
                  {on && <motion.span layoutId="nav-pill" aria-hidden className={`absolute inset-0 rounded-full ${onDark ? 'bg-white/12' : 'bg-ink/[.07]'}`} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  <Link className={`relative block rounded-full px-3.5 py-2 transition-opacity hover:opacity-100 ${active && !on ? 'opacity-60' : ''}`} to={l.href} aria-current={on ? 'true' : undefined}>{l.label}</Link>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-2">
            <Magnetic strength={0.25}>
              <a href={profile.cv} download className={`hidden rounded-full border px-4 py-2 text-sm transition-colors sm:inline-block ${onDark ? 'border-white/30 hover:bg-paper hover:text-ink' : 'border-ink/25 hover:bg-ink hover:text-paper'}`}>
                CV
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <Link to="/#contacto" className="hidden rounded-full bg-accent-strong px-4 py-2 text-sm font-medium text-paper transition-transform hover:scale-[1.03] sm:inline-block">
                Contacto
              </Link>
            </Magnetic>
            <button
              ref={toggleRef}
              className="relative z-[60] grid size-11 place-items-center rounded-full active:scale-95 lg:hidden"
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setOpen(o => !o)}
            >
              <span className={`block h-0.5 w-6 bg-current transition-transform duration-300 ${open ? 'translate-y-[3px] rotate-45' : '-translate-y-[3px]'}`} />
              <span className={`absolute block h-0.5 w-6 bg-current transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[5px]'}`} />
            </button>
          </div>
        </nav>
        {home && <motion.div aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent" style={{ scaleX: progress, opacity: scrolled ? 1 : 0 }} />}
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            className="fixed inset-0 z-40 bg-paper pt-24 lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.83, 0, 0.17, 1] }}
          >
            <ul className="wrap space-y-2">
              {[...links, { href: '/#contacto', label: 'Contacto' }].map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.05 }}>
                  <Link to={l.href} className="t-display flex items-baseline gap-4 py-1 active:text-accent-ink">
                    <span aria-hidden className="font-mono text-xs text-graphite">{String(i + 1).padStart(2, '0')}</span>{l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="wrap mt-10 flex gap-3">
              <a href={profile.cv} download className="rounded-full bg-ink px-5 py-3 text-paper">Descargar CV</a>
              <a href={profile.cvEn} download className="rounded-full border border-ink/25 px-5 py-3">CV (EN)</a>
            </div>
            <p className="wrap mt-6"><a href={`mailto:${profile.email}`} className="u-link">Escribime</a></p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="dark bg-night text-fog">
      <div className="wrap flex flex-col gap-4 border-t border-white/10 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {profile.fullName}</p>
        <p className="t-label">Diseñado y construido con React</p>
        <ul className="flex gap-5">
          <li><a className="u-link inline-block py-2 text-paper" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn<span className="sr-only"> (abre en otra pestaña)</span></a></li>
          <li><a className="u-link inline-block py-2 text-paper" href={profile.behance} target="_blank" rel="noreferrer">Behance<span className="sr-only"> (abre en otra pestaña)</span></a></li>
          <li><a className="u-link inline-block py-2 text-paper" href={`mailto:${profile.email}`}>Email</a></li>
        </ul>
      </div>
    </footer>
  );
}

/**
 * Anclas: espera a que la sección exista (después del telón de transición) y la
 * lleva a la vista. El scroll al inicio entre páginas lo hace App al terminar el telón.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; if (!hash) return; }
    if (!hash) return;
    let tries = 0;
    let t: ReturnType<typeof setTimeout>;
    const seek = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      // Mientras el telón cubre la página anterior, la sección todavía no existe: se reintenta.
      if (el) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
        return;
      }
      if (tries++ < 40) t = setTimeout(seek, 50);
    };
    t = setTimeout(seek, 40);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  return null;
}
