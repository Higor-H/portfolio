import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function localizeEnglishHtml(baseHtml) {
  const enTitle =
    'Higor Milani | Test Automation &amp; QA Engineer, Full Stack Developer';
  const enDesc =
    'Portfolio of Higor Milani, Computer Science graduate from Atitus University. Test Automation and QA Engineer, Full Stack Developer, and enthusiast of Big Data, Cybersecurity, and AI.';

  return baseHtml
    .replace('<html lang="pt-BR">', '<html lang="en">')
    .replace(
      /<title>.*?<\/title>/,
      `<title>${enTitle}</title>`
    )
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${enDesc}" />`
    )
    .replace(
      '<link rel="canonical" href="https://higor-milani.dev/pt-BR" />',
      '<link rel="canonical" href="https://higor-milani.dev/en" />'
    )
    .replace(
      '<meta property="og:locale" content="pt_BR" />',
      '<meta property="og:locale" content="en_US" />'
    )
    .replace(
      '<meta property="og:url" content="https://higor-milani.dev/pt-BR" />',
      '<meta property="og:url" content="https://higor-milani.dev/en" />'
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${enTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${enDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${enTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${enDesc}" />`
    );
}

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
        const routeHtml = route === 'en' ? localizeEnglishHtml(html) : html;
        fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml);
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
