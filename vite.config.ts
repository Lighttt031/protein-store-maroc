import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const basePath = process.env.VITE_BASE_PATH || '/';

function staticCleanUrlsPreviewPlugin(): Plugin {
  return {
    name: 'static-clean-urls-preview',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const rawUrl = req.url?.split('?')[0] || '/';
        if (rawUrl !== '/' && !path.extname(rawUrl)) {
          const clean = rawUrl.replace(/^\/+|\/+$/g, '');
          const htmlFile = path.resolve(process.cwd(), 'dist', `${clean}.html`);
          const dirIndexFile = path.resolve(process.cwd(), 'dist', clean, 'index.html');
          if (fs.existsSync(htmlFile)) {
            req.url = `/${clean}.html`;
          } else if (fs.existsSync(dirIndexFile)) {
            req.url = `/${clean}/index.html`;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  base: basePath,
  plugins: [react(), tailwindcss(), staticCleanUrlsPreviewPlugin()],
  build: {
    sourcemap: false,
  },
});
