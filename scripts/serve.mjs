// Servidor estático local que se comporta como el hosting (Vercel, Netlify, Cloudflare Pages):
// sirve dist/, resuelve /ruta → /ruta/index.html, responde 404 con dist/404.html y comprime
// texto con brotli o gzip (como hacen esos hostings), para que las mediciones locales sean comparables.
// Uso: npm run preview  (después de npm run build). Puerto: PORT=4176 por defecto.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const dist = path.resolve(import.meta.dirname, '..', 'dist');
const port = Number(process.env.PORT || 4176);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };

function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]).replace(/\/+$/, '') || '/';
  const p = path.normalize(path.join(dist, clean));
  if (!p.startsWith(dist)) return null;
  for (const c of [p, path.join(p, 'index.html'), p + '.html']) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

http.createServer((req, res) => {
  const file = resolve(req.url);
  const status = file ? 200 : 404;
  const f = file || path.join(dist, '404.html');
  const ext = path.extname(f);
  const accept = String(req.headers['accept-encoding'] || '');
  const text = ['.html', '.js', '.css', '.svg', '.xml', '.txt', '.json'].includes(ext);
  const enc = text ? (accept.includes('br') ? 'br' : accept.includes('gzip') ? 'gzip' : null) : null;
  res.writeHead(status, {
    ...(enc ? { 'Content-Encoding': enc, Vary: 'Accept-Encoding' } : {}),
    'Content-Type': types[ext] || 'application/octet-stream',
    'Cache-Control': f.includes(`${path.sep}assets${path.sep}`) ? 'public, max-age=31536000, immutable' : 'no-cache',
    'X-Content-Type-Options': 'nosniff',
  });
  const stream = fs.createReadStream(f);
  if (enc === 'br') stream.pipe(zlib.createBrotliCompress()).pipe(res);
  else if (enc === 'gzip') stream.pipe(zlib.createGzip()).pipe(res);
  else stream.pipe(res);
}).listen(port, () => console.log(`Portfolio v1 en http://localhost:${port}`));
