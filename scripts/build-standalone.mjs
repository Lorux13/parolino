import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const htmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(htmlPath)) {
  console.error('dist/index.html non trovato. Esegui prima npm run build.');
  process.exit(1);
}

let html = fs.readFileSync(htmlPath, 'utf8');

// Inline stylesheet links
html = html.replace(
  /<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/g,
  (_match, href) => {
    const cssFile = path.join(distDir, href.replace(/^\//, ''));
    const css = fs.readFileSync(cssFile, 'utf8');
    return `<style>${css}</style>`;
  }
);

// Inline module script
html = html.replace(
  /<script[^>]+type="module"[^>]+src="([^"]+)"[^>]*><\/script>/g,
  (_match, src) => {
    const jsFile = path.join(distDir, src.replace(/^\//, ''));
    const js = fs.readFileSync(jsFile, 'utf8').replace(/<\/script>/gi, '<\\/script>');
    return `<script type="module">${js}</script>`;
  }
);

const outPath = path.join(rootDir, 'Parolino.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log(`Creato file autonomo: ${outPath} (${Math.round(html.length / 1024)} KB)`);
