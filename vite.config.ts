import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PDF_DIR = path.resolve(__dirname, 'sources/pdfs');

/**
 * Maps ASCII route keys under `/sources-pdf/<key>.pdf` to the exact
 * local source PDFs in `sources/pdfs/` so browser PDF.js never hits
 * Unicode URL encoding quirks and `dist/` never bundles copyrighted PDFs.
 */
export const SOURCE_PDF_MAP: Record<string, string> = {
  'intro-q1': '0.1.GIỚI THIỆU VÀ MỤC LỤC N5 (C1-7) Q1_260829.pdf',
  'toc-q2': '0.2.MỤC LỤC N5 (C8-14) Q2.pdf',
  ch01: '1.CHƯƠNG 1-GUNGUN N5-Q1_260829.pdf',
  ch02: '2.CHƯƠNG 2-GUNGUN N5-Q1_260829.pdf',
  ch03: '3.CHƯƠNG 3-GUNGUN N5-Q1_260829.pdf',
  ch04: '4.CHƯƠNG 4-GUNGUN N5-Q1_260829.pdf',
  ch05: '5.CHƯƠNG 5-GUNGUN N5-Q1_260829.pdf',
  ch06: '6.CHƯƠNG 6-GUNGUN N5-Q1_260829.pdf',
  ch07: '7.CHƯƠNG 7-GUNGUN N5-Q1_260829.pdf',
  ch08: '8.CHƯƠNG 8-GUNGUN N5-Q2_260829.pdf',
  ch09: '9.CHƯƠNG 9-GUNGUN N5-Q2_260829.pdf',
  ch10: '10.CHƯƠNG 10-GUNGUN N5-Q2_260829.pdf',
  ch11: '11.CHƯƠNG 11-GUNGUN N5-Q2_260829.pdf',
  ch12: '12.CHƯƠNG 12-GUNGUN N5-Q2_260829.pdf',
  ch13: '13.CHƯƠNG 13-GUNGUN N5-Q2_260829.pdf',
  ch14: '14.CHƯƠNG 14-GUNGUN N5-Q2_260829.pdf',
  'dapan-q1': 'dapan_Q1.pdf',
  'dapan-q2': 'dapan_Q2.pdf',
};

function serveLocalSourcePdfs(): Plugin {
  const middleware = (
    req: IncomingMessage,
    res: ServerResponse,
    next: () => void,
  ) => {
    const urlPath = (req.url ?? '').split('?')[0];
    if (!urlPath.startsWith('/sources-pdf/')) return next();

    const key = urlPath.slice('/sources-pdf/'.length).replace(/\.pdf$/i, '');
    const fileName = SOURCE_PDF_MAP[key];
    if (!fileName) {
      res.statusCode = 404;
      res.end('PDF key not found');
      return;
    }

    const fullPath = path.join(PDF_DIR, fileName);
    if (!fs.existsSync(fullPath)) {
      res.statusCode = 404;
      res.end('Source PDF missing on disk');
      return;
    }

    const stat = fs.statSync(fullPath);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Length', String(stat.size));
    res.setHeader('Cache-Control', 'public, max-age=3600');
    fs.createReadStream(fullPath).pipe(res);
  };

  return {
    name: 'serve-local-source-pdfs',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), serveLocalSourcePdfs()],
  server: {
    port: 5173,
    strictPort: true,
  },
  preview: {
    port: 5173,
    strictPort: true,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
