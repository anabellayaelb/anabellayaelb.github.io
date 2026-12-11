import { createContext, useContext, useEffect } from 'react';

export type HeadData = { title: string; description: string; path: string };
export const HeadContext = createContext<{ set?: (h: HeadData) => void }>({});
/**
 * URL pública del sitio. Se define con la variable VITE_SITE_URL (archivo .env.production
 * o variable del hosting). En esta copia, por defecto, la URL provisional de GitHub Pages.
 * La usa también scripts/prerender.mjs (canonical, Open Graph, sitemap, robots).
 */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://anabellayaelb.github.io').replace(/\/+$/, '');

export function Seo({ title, description, path }: HeadData) {
  const ctx = useContext(HeadContext);
  ctx.set?.({ title, description, path }); // SSR: se recoge durante el render
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
  return null;
}
