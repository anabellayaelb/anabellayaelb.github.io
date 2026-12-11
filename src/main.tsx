import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';
import './styles.css';

const el = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
// Hidrata solo si el HTML prerenderizado corresponde a esta ruta
// (algunos servidores devuelven el index de la home para cualquier URL).
const norm = (p: string) => p.replace(/\/+$/, '') || '/';
if (el.firstElementChild && norm(el.dataset.path ?? '') === norm(location.pathname)) hydrateRoot(el, app);
else {
  el.innerHTML = '';
  createRoot(el).render(app);
}
