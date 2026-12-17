import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the site from /scaleo/; development stays at the root
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/scaleo/' : '/',
  plugins: [react()],
}));
