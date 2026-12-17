import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { routes } from './src/routes.js';

// GitHub Pages serves the site from /scaleo/; development stays at the root.
// The home page plus one HTML entry per inner page (scripts/pages.mjs writes them).
const dir = import.meta.dirname;
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/scaleo/' : '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(dir, 'index.html'),
        ...Object.fromEntries(routes.map((r) => [r.path.replace(/\/$/, '').replace(/\//g, '-'), resolve(dir, r.path, 'index.html')])),
      },
    },
  },
}));
