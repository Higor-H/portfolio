import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function ghPagesSpaRoutes() {
  return {
    name: 'gh-pages-spa-routes',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexFile = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexFile)) return;

      const html = fs.readFileSync(indexFile, 'utf-8');

      // GitHub Pages SPA fallback for unknown subpaths
      fs.writeFileSync(path.join(distDir, '404.html'), html);

      // Direct HTTP 200 entrypoints for shareable language URLs
      for (const route of ['pt-BR', 'en', 'pt']) {
        const routeDir = path.join(distDir, route);
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(path.join(routeDir, 'index.html'), html);
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), ghPagesSpaRoutes()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
});
