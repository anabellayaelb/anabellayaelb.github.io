// Simula cómo resuelve rutas GitHub Pages, para probar dist/ antes de publicar:
// 1) archivo exacto · 2) ruta + ".html" · 3) carpeta con index.html (si falta la barra final, redirige 301)
// 4) si nada coincide, 404.html con estado 404. Comprime con gzip como hace GitHub Pages.
// No reproduce los encabezados de caché de GitHub (max-age=600) ni su CDN.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const dist = path.resolve(import.meta.dirname, '..', 'dist');
const port = Number(process.env.PORT || 4177);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };
const isFile = f => fs.existsSync(f) && fs.statSync(f).isFile();

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const p = path.join(dist, url);
  if (!p.startsWith(dist)) { res.writeHead(403); return res.end(); }
  let file = null, status = 200;
  if (isFile(p)) file = p;
  else if (!url.endsWith('/') && isFile(p + '.html')) file = p + '.html';
  else if (isFile(path.join(p, 'index.html'))) {
    if (!url.endsWith('/')) { res.writeHead(301, { Location: url + '/' }); return res.end(); }
    file = path.join(p, 'index.html');
  } else { file = path.join(dist, '404.html'); status = 404; }
  const ext = path.extname(file);
  const gz = /gzip/.test(req.headers['accept-encoding'] || '') && ['.html', '.js', '.css', '.svg', '.xml', '.txt', '.json'].includes(ext);
  res.writeHead(status, { 'Content-Type': types[ext] || 'application/octet-stream', ...(gz ? { 'Content-Encoding': 'gzip' } : {}) });
  const s = fs.createReadStream(file);
  (gz ? s.pipe(zlib.createGzip()) : s).pipe(res);
}).listen(port, () => console.log(`GitHub Pages simulado en http://localhost:${port}`));
