import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import { HeadContext, type HeadData } from './lib/head';
import { cases } from './content/cases';
import { profile } from './content/profile';

export const routes = ['/', ...cases.map(c => `/casos/${c.slug}`), '/404'];

/** Datos estructurados (schema.org Person) para la home. Sin email ni teléfono. */
export const person = { name: profile.fullName, jobTitle: 'Product Designer · UX/UI Designer', sameAs: [profile.linkedin, profile.behance] };

export function render(url: string) {
  let head: HeadData | undefined;
  const html = renderToString(
    <StrictMode>
      <HeadContext.Provider value={{ set: h => (head = h) }}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HeadContext.Provider>
    </StrictMode>,
  );
  return { html, head };
}
