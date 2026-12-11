import { Link } from 'react-router';
import { Seo } from '@/lib/head';

export default function NotFound() {
  return (
    <section className="canvas-dots grid min-h-[80vh] place-items-center pt-24">
      <Seo title="Página no encontrada · Ani Benadossi" description="Esta página no existe." path="/404" />
      <div className="wrap text-center">
        <p className="t-label text-accent-ink">Estado · 404</p>
        <h1 className="t-display mt-6">Esta pantalla no está en el flujo.</h1>
        <Link to="/" className="mt-10 inline-block rounded-full bg-ink px-6 py-3.5 text-paper">Volver al inicio</Link>
      </div>
    </section>
  );
}
