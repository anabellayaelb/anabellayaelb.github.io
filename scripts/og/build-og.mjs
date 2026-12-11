// Genera la imagen para compartir (Open Graph 1200×630) y el ícono para iOS (180×180)
// en public/, con Chrome local en modo headless. Identidad B: ciruela, coral, rosa empolvado.
// Uso: node scripts/og/build-og.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..', '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const font = f => pathToFileURL(path.join(root, 'node_modules/@fontsource-variable', f)).href;
const faces = `
@font-face{font-family:Bricolage;src:url(${font('bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2')}) format('woff2');font-weight:200 800}
@font-face{font-family:Geist;src:url(${font('geist/files/geist-latin-wght-normal.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:GeistMono;src:url(${font('geist-mono/files/geist-mono-latin-wght-normal.woff2')}) format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}`;

const og = `<!doctype html><meta charset="utf-8"><style>${faces}
body{width:1200px;height:630px;background:#30202F;color:#F4EDE7;font-family:Geist;overflow:hidden;position:relative}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1px);background-size:22px 22px}
.wrap{position:absolute;inset:64px 72px;display:flex;flex-direction:column;justify-content:space-between}
.label{font-family:GeistMono;font-size:20px;letter-spacing:.06em;text-transform:uppercase;color:#D5848A}
h1{font-family:Bricolage;font-weight:700;font-size:200px;line-height:.8;letter-spacing:-.06em}
h1 span{color:#C65B68}
p{font-family:Bricolage;font-weight:600;font-size:46px;line-height:1.05;letter-spacing:-.03em;max-width:760px}
.foot{display:flex;justify-content:space-between;align-items:flex-end}
.tag{white-space:nowrap;font-family:GeistMono;font-size:18px;color:#A69A9B;letter-spacing:.04em}
.spec{position:absolute;top:150px;left:72px;width:470px;height:18px;border-left:2px solid #C65B68;border-right:2px solid #C65B68}
.spec:after{content:'';position:absolute;left:0;right:0;top:8px;border-top:2px solid #C65B68}
.chip{position:absolute;top:118px;left:250px;background:#A84F5D;color:#F4EDE7;font-family:GeistMono;font-size:16px;letter-spacing:.06em;text-transform:uppercase;padding:6px 10px;border-radius:6px}
</style><body><div class="dots"></div>
<div class="wrap"><div class="label">Ani Benadossi · Product Designer · UX/UI Designer</div>
<div><h1>Ani<span>.</span></h1></div>
<div class="foot"><p>Ordeno productos complejos hasta que se entienden.</p><div class="tag">Fintech · Educación · Impacto social</div></div></div>
<div class="spec"></div><div class="chip">Problema → producción</div></body>`;

const icon = `<!doctype html><meta charset="utf-8"><style>${faces}
body{width:180px;height:180px;background:#30202F;display:grid;place-items:center;overflow:hidden}
b{font-family:Bricolage;font-weight:700;font-size:92px;letter-spacing:-.06em;color:#F4EDE7}b i{font-style:normal;color:#C65B68}</style><body><b>A<i>.</i></b></body>`;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'));
for (const [name, html, w, h] of [['og/ani-benadossi.png', og, 1200, 630], ['apple-touch-icon.png', icon, 180, 180]]) {
  const src = path.join(tmp, name.replace('/', '_') + '.html');
  fs.writeFileSync(src, html);
  const out = path.join(root, 'public', name);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${w},${h}`, '--virtual-time-budget=2000', `--screenshot=${out}`, pathToFileURL(src).href], { stdio: 'ignore' });
  console.log('imagen →', name);
}
fs.rmSync(tmp, { recursive: true, force: true });
