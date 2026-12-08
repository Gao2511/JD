#!/usr/bin/env node
/**
 * Local asset pipeline for GUNGUN JOUTATSU! N5.
 *
 * Uses `pdfjs-dist` + `@napi-rs/canvas` to render crisp PNG crops (`scale: 2.0` default)
 * from `sources/pdfs/*.pdf` into `public/images/...` based on crop manifests
 * (`scripts/crops-*.json`), or render full pages on demand (`--render-page`).
 *
 * Usage:
 *   node scripts/extract-assets.mjs                         # Run all scripts/crops-*.json manifests
 *   node scripts/extract-assets.mjs scripts/crops-ch1.json  # Run one or more specific manifests
 *   node scripts/extract-assets.mjs --render-page ch01 1 5  # Render pages 1..5 to tmp/inspect/ch01/
 *   node scripts/extract-assets.mjs --check                 # Verify PDFs + audio manifest integrity
 *
 * Crop manifest JSON schema:
 * {
 *   "pdf": "ch01",               // Key from PDF_FILES below (or exact filename in sources/pdfs/)
 *   "scale": 2.0,                // Optional default render scale (default 2.0)
 *   "crops": [
 *     {
 *       "page": 3,               // 1-based page number inside the PDF
 *       "out": "public/images/ch01/1a-gp1-dialogue.png",
 *       "rect": [0.05, 0.12, 0.90, 0.38], // Normalized [x, y, width, height] in 0..1 of page
 *       "scale": 2.5             // Optional per-crop override
 *     }
 *   ]
 * }
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas } from '@napi-rs/canvas';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PDF_DIR = path.join(ROOT_DIR, 'sources', 'pdfs');

export const PDF_FILES = {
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

const STANDARD_FONT_DATA_URL =
  path.join(ROOT_DIR, 'node_modules', 'pdfjs-dist', 'standard_fonts') + path.sep;

const CMAP_URL =
  path.join(ROOT_DIR, 'node_modules', 'pdfjs-dist', 'cmaps') + path.sep;

class NodeCanvasFactory {
  create(width, height) {
    const canvas = createCanvas(Math.ceil(width), Math.ceil(height));
    return { canvas, context: canvas.getContext('2d') };
  }
  reset(canvasAndContext, width, height) {
    canvasAndContext.canvas.width = Math.ceil(width);
    canvasAndContext.canvas.height = Math.ceil(height);
  }
  destroy(canvasAndContext) {
    canvasAndContext.canvas.width = 0;
    canvasAndContext.canvas.height = 0;
  }
}

function resolvePdfPath(pdfKeyOrName) {
  const mapped = PDF_FILES[pdfKeyOrName] ?? pdfKeyOrName;
  const fullPath = path.isAbsolute(mapped) ? mapped : path.join(PDF_DIR, mapped);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Source PDF not found: ${fullPath}`);
  }
  return fullPath;
}

async function openPdf(pdfPath) {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  return pdfjsLib.getDocument({
    data,
    standardFontDataUrl: STANDARD_FONT_DATA_URL,
    cMapUrl: CMAP_URL,
    cMapPacked: true,
    useSystemFonts: true,
    canvasFactory: new NodeCanvasFactory(),
  }).promise;
}

async function renderPageCanvas(doc, pageNumber, scale = 2.0) {
  const page = await doc.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
  const ctx = canvas.getContext('2d');
  // White paper background so transparent regions never turn black
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  await page.render({
    canvasContext: ctx,
    viewport,
    canvasFactory: new NodeCanvasFactory(),
  }).promise;
  page.cleanup();
  return canvas;
}

function cropCanvas(sourceCanvas, rect) {
  const [rx, ry, rw, rh] = rect;
  const sx = Math.max(0, Math.round(rx * sourceCanvas.width));
  const sy = Math.max(0, Math.round(ry * sourceCanvas.height));
  const sw = Math.min(sourceCanvas.width - sx, Math.max(1, Math.round(rw * sourceCanvas.width)));
  const sh = Math.min(sourceCanvas.height - sy, Math.max(1, Math.round(rh * sourceCanvas.height)));

  const outCanvas = createCanvas(sw, sh);
  const outCtx = outCanvas.getContext('2d');
  outCtx.fillStyle = '#FFFFFF';
  outCtx.fillRect(0, 0, sw, sh);
  outCtx.drawImage(sourceCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
  return outCanvas;
}

async function processManifest(manifestPath) {
  const absManifest = path.resolve(ROOT_DIR, manifestPath);
  const raw = JSON.parse(fs.readFileSync(absManifest, 'utf8'));
  const entries = Array.isArray(raw) ? raw : [raw];
  let totalWritten = 0;

  for (const group of entries) {
    const defaultScale = group.scale ?? 2.0;
    const pdfPath = resolvePdfPath(group.pdf);
    const doc = await openPdf(pdfPath);

    // Group crops by (page, scale) so each page is rendered only once
    const pageCache = new Map();
    for (const crop of group.crops ?? []) {
      const scale = crop.scale ?? defaultScale;
      const cacheKey = `${crop.page}@${scale}`;
      let pageCanvas = pageCache.get(cacheKey);
      if (!pageCanvas) {
        pageCanvas = await renderPageCanvas(doc, crop.page, scale);
        pageCache.set(cacheKey, pageCanvas);
      }

      const finalCanvas = crop.rect ? cropCanvas(pageCanvas, crop.rect) : pageCanvas;
      const outPath = path.resolve(ROOT_DIR, crop.out);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, finalCanvas.toBuffer('image/png'));
      totalWritten += 1;
    }

    await doc.destroy();
  }

  console.log(`[extract-assets] ${path.relative(ROOT_DIR, absManifest)}: wrote ${totalWritten} PNG(s).`);
}

async function renderPagesForInspect(pdfKey, startPage, endPage, outDirArg) {
  const pdfPath = resolvePdfPath(pdfKey);
  const doc = await openPdf(pdfPath);
  const start = Math.max(1, Number(startPage) || 1);
  const end = Math.min(doc.numPages, Number(endPage) || start);
  const outDir = path.resolve(ROOT_DIR, outDirArg || path.join('sources', 'inspect', pdfKey));
  fs.mkdirSync(outDir, { recursive: true });

  for (let p = start; p <= end; p += 1) {
    const canvas = await renderPageCanvas(doc, p, 1.5);
    const outFile = path.join(outDir, `p${String(p).padStart(3, '0')}.png`);
    fs.writeFileSync(outFile, canvas.toBuffer('image/png'));
    console.log(`Rendered ${pdfKey} page ${p}/${doc.numPages} -> ${path.relative(ROOT_DIR, outFile)}`);
  }

  await doc.destroy();
}

function checkAssets() {
  let ok = true;
  for (const [key, fileName] of Object.entries(PDF_FILES)) {
    const fullPath = path.join(PDF_DIR, fileName);
    if (!fs.existsSync(fullPath)) {
      console.error(`MISSING PDF [${key}]: ${fileName}`);
      ok = false;
    }
  }

  const manifestPath = path.join(ROOT_DIR, 'public', 'audio', 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    console.error('MISSING public/audio/manifest.json');
    ok = false;
  } else {
    const tracks = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    let missingAudio = 0;
    for (const t of tracks) {
      const audioFile = path.join(ROOT_DIR, 'public', t.localRel.replace(/^\//, ''));
      if (!fs.existsSync(audioFile)) missingAudio += 1;
    }
    console.log(
      `[check] PDFs: ${Object.keys(PDF_FILES).length}/18, Audio tracks: ${tracks.length - missingAudio}/${tracks.length}`,
    );
    if (missingAudio > 0) ok = false;
  }

  process.exit(ok ? 0 : 1);
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === '--check') {
    checkAssets();
    return;
  }

  if (args[0] === '--render-page') {
    const [, pdfKey, startPage, endPage, outDir] = args;
    if (!pdfKey) {
      console.error('Usage: node scripts/extract-assets.mjs --render-page <pdfKey> <startPage> [endPage] [outDir]');
      process.exit(1);
    }
    await renderPagesForInspect(pdfKey, startPage, endPage, outDir);
    return;
  }

  const manifests =
    args.length > 0 && args[0] !== '--all'
      ? args
      : fs
          .readdirSync(__dirname)
          .filter((f) => f.startsWith('crops-') && f.endsWith('.json'))
          .sort()
          .map((f) => path.join('scripts', f));

  if (manifests.length === 0) {
    console.log('[extract-assets] No scripts/crops-*.json manifests found yet.');
    return;
  }

  for (const m of manifests) {
    await processManifest(m);
  }
}

main().catch((err) => {
  console.error('[extract-assets] Error:', err);
  process.exit(1);
});
