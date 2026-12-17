// Writes one index.html per inner page from src/routes.js. Run with
// `npm run pages` after adding or renaming a page.
import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { routes } from '../src/routes.js';

const root = resolve(import.meta.dirname, '..');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const html = (r) => `<!doctype html>
<html lang="en-GB" data-page="${r.page}" data-key="${r.key}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>${esc(r.title)}</title>
    <meta name="description" content="${esc(r.description)}" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <meta name="theme-color" content="#FFFFFF" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800&family=Poppins:wght@400;500&display=swap" rel="stylesheet" />
    <script>
      try { if (sessionStorage.getItem('scaleo:cover') === '1') document.documentElement.classList.add('cover-in'); } catch (e) {}
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/page.jsx"></script>
  </body>
</html>
`;

for (const r of routes) {
  const file = resolve(root, r.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html(r));
}
console.log(`wrote ${routes.length} pages`);
