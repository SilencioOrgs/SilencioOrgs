import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';

function serveBentoAssets() {
  const sourceDir = path.resolve(process.cwd(), 'assets/bento');

  return {
    name: 'serve-bento-assets',
    configureServer(server: {
      middlewares: {
        use: (
          fn: (
            req: { url?: string },
            res: {
              setHeader: (k: string, v: string) => void;
              end: (data: Buffer | string) => void;
              statusCode: number;
            },
            next: () => void
          ) => void
        ) => void;
      };
    }) {
      server.middlewares.use((req, res, next) => {
        if (!req.url || !req.url.startsWith('/assets/bento/')) {
          next();
          return;
        }
        const fileName = path.basename(req.url.split('?')[0]);
        const filePath = path.join(sourceDir, fileName);
        if (fs.existsSync(filePath) && fileName.endsWith('.svg')) {
          res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
          res.end(fs.readFileSync(filePath));
          return;
        }
        next();
      });
    },
    closeBundle() {
      const targetDir = path.resolve(process.cwd(), 'dist/assets/bento');
      if (!fs.existsSync(sourceDir)) return;
      fs.mkdirSync(targetDir, { recursive: true });
      for (const file of fs.readdirSync(sourceDir)) {
        if (file.endsWith('.svg')) {
          fs.copyFileSync(path.join(sourceDir, file), path.join(targetDir, file));
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), serveBentoAssets()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
    hmr: process.env.DISABLE_HMR !== 'true',
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
});
