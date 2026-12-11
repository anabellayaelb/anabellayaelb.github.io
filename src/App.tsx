import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { createContext, useContext } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { Footer, Nav, ScrollManager } from '@/components/Layout';
import { cases } from '@/content/cases';
import Home from '@/pages/Home';
import CasePage from '@/pages/CasePage';
import NotFound from '@/pages/NotFound';

const EASE = [0.83, 0, 0.17, 1] as const;

/** Nombre del destino, para que el telón diga adónde vas (continuidad entre páginas). */
function labelFor(pathname: string) {
  const p = pathname.replace(/\/+$/, '') || '/';
  if (p === '/') return { kicker: 'Inicio', title: 'Ani Benadossi' };
  const i = cases.findIndex(x => `/casos/${x.slug}` === p);
  if (i >= 0) return { kicker: `Caso ${String(i + 1).padStart(2, '0')} · ${cases[i].company}`, title: cases[i].name };
  return { kicker: 'Estado · 404', title: 'Página no encontrada' };
}
const Destination = createContext(labelFor('/'));

/**
 * Telón de transición en ciruela. Sube cubriendo la página que se va (exit) y se
 * retira hacia arriba descubriendo la nueva (enter). Muestra el nombre del destino.
 * Con movimiento reducido no se monta: el cambio de página es inmediato.
 */
function Curtain({ off }: { off: boolean }) {
  const dest = useContext(Destination);
  // Con movimiento reducido el marcado es el mismo (la hidratación coincide), pero queda oculto y sin animar.
  if (off) {
    return (
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-night text-paper"
        initial={false} animate={{ clipPath: 'inset(0% 0% 100% 0%)', visibility: 'hidden', transition: { duration: 0 } }} exit={{ opacity: 1, transition: { duration: 0 } }}>
        <motion.div className="wrap text-center" initial={false} animate={{ opacity: 0, y: -24, transition: { duration: 0 } }}>
          <p className="t-label text-accent-soft">{dest.kicker}</p>
          <p className="t-h2 mx-auto mt-4 max-w-3xl">{dest.title}</p>
        </motion.div>
      </motion.div>
    );
  }
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-night text-paper"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.75, ease: EASE, delay: 0.15 }, transitionEnd: { visibility: 'hidden' } }}
      exit={{ visibility: 'visible', clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'], transition: { duration: 0.55, ease: EASE } }}
    >
      <motion.div
        className="wrap text-center"
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 0, y: -24, transition: { duration: 0.4, ease: EASE } }}
        exit={{ opacity: [0, 1], y: [24, 0], transition: { duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] } }}
      >
        <p className="t-label text-accent-soft">{dest.kicker}</p>
        <p className="t-h2 mx-auto mt-4 max-w-3xl">{dest.title}</p>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();
  const reduce = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <Destination.Provider value={labelFor(location.pathname)}>
        <a href="#contenido" className="skip-link">Saltar al contenido</a>
        <ScrollManager />
        <Nav />
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => { if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' }); }}>
          <motion.main id="contenido" tabIndex={-1} className="outline-none" key={location.pathname} exit={{ opacity: 1 }}>
            <Curtain off={!!reduce} />
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/casos/:slug" element={<CasePage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.main>
        </AnimatePresence>
        <Footer />
      </Destination.Provider>
    </MotionConfig>
  );
}
