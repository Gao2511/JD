# GUNGUN JOUTATSU! N5 (Milestone 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the offline-first local web app for GUNGUN JOUTATSU! Tiếng Nhật sơ cấp N5 with the exact 14-chapter book tree, fully interactive digitized Intro + Chapter 01 + Chapter 02, and crisp in-browser PDF + Answer + Audio fallback for Chapters 03–14.

**Architecture:** Pure frontend Vite + React 19 + TypeScript + Tailwind CSS v4 app served locally on fixed port `5173`. Layer-1 chapters (`intro`, `ch01`, `ch02`) load typed curriculum data + high-resolution PNG crops extracted from `sources/pdfs/*.pdf` via `scripts/extract-assets.mjs` + 257 local MP3 tracks from `public/audio/`; Layer-2 chapters (`ch03`–`ch14`) render exact section page ranges and Answer PDF pages via `pdfjs-dist` over Vite's `/sources-pdf/<key>.pdf` middleware. Learner progress, scores, wrong-answer bookmarks, learned vocab/kanji, and `文型リスト` notes persist directly in `localStorage` with JSON backup/restore.

**Tech Stack:** React 19, TypeScript 5.7, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), Vitest + Testing Library, `lucide-react`, `pdfjs-dist`, `@napi-rs/canvas` (asset extraction).

**Spec:** `docs/superpowers/specs/2026-12-07-gungun-n5-web-design.md`

## Global Constraints

- Exact textbook fidelity: 100% unaltered 14-chapter tree (Intro + Quyển 1 C01–C07 + Quyển 2 C08–C14), exact parts `A/B/C/D`, exact numbered grammar points `①②③…`, `補足`, `基本練習`, `漢字` groups (`1.1`, `1.2`…), `読む練習`, `聞く練習`, `確認テスト`, `文型リスト`. Never invent examples or merge sections.
- Wrong-answer feedback rule (Decision 1A): every graded question displays official `canonicalAnswer` + Vietnamese `translationVi` on wrong answer/reveal; if not in `dapan_Q1.pdf`/`dapan_Q2.pdf`, tag `translationSource: 'assistant'` and show a `"Dịch hỗ trợ"` badge.
- Local-only runtime on Windows with Node.js v22 (no Python, no backend, no database). Fixed port `5173` (`strictPort: true`) + `start-gungun.bat` so `localStorage` never loses progress.
- Copyright hygiene: `sources/`, `public/audio/`, `public/images/`, `public/book-pages/`, `node_modules/`, `dist/` MUST stay in `.gitignore`. Only source code, crop manifests (`scripts/crops-*.json`), and IntelliJ configs (`.idea/`) are committed.
- Visual quality: crisp book crops (`scale >= 2.0`), accessible WCAG AA contrast, `Noto Sans JP` + `Be Vietnam Pro` typography, `lucide-react` SVG icons (no raw emoji UI icons).

## Review Focus

1. **Full-width/half-width & punctuation mismatch in `text_input`:** Typing `たなかさんは　かいしゃいんです` (full-width space, no `。`) or `じゃないです` vs `じゃありません` must grade as correct — pinned in Task 3 (`src/__tests__/grading.test.ts`).
2. **Corrupted or incompatible JSON import in `localStorage` backup:** Importing invalid JSON or missing required keys must reject cleanly with an error message without wiping current learner progress — pinned in Task 3 (`src/__tests__/storage.test.ts`).
3. **Missing `"Dịch hỗ trợ"` attribution or missing translation on wrong answers:** Every graded question in `chapter01.ts` and `chapter02.ts` must carry non-empty `canonicalAnswer`, `translationVi`, and valid `translationSource` — pinned in Task 5 & Task 6 verification checks.
4. **Cropped PNG clipping or missing image/audio references:** Every image path in `intro.ts`, `chapter01.ts`, `chapter02.ts` must resolve to a non-empty PNG under `public/`, and every `audioId` must resolve to an existing MP3 in `public/audio/` — pinned in Task 5 & Task 6 verification checks.
5. **Q2 PDF page offset (+4 vs printed `0.2.MỤC LỤC`) and Unicode PDF filenames on Windows:** Layer-2 PDF viewer must route via ASCII `/sources-pdf/<pdfKey>.pdf` and use verified 1-based `pdfPages` per chapter PDF — pinned in Task 1 (`vite.config.ts`, `src/data/toc.ts`) and Task 7 browser verification.

---

## File Structure

- Root & IDE: `.gitignore`, `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `start-gungun.bat`, `README.md`, `.idea/{JP.iml,modules.xml,misc.xml,runConfigurations/*.xml}`
- Shared Schema & TOC: `src/types/book.ts`, `src/data/toc.ts`, `src/data/index.ts`
- Asset Pipeline: `scripts/extract-assets.mjs`, `scripts/crops-ch1.json`, `scripts/crops-ch2.json`
- Design System & Styles: `design-system/gungun-n5/MASTER.md`, `src/styles/index.css`
- Core Logic & Tests: `src/lib/grading.ts`, `src/lib/storage.ts`, `src/lib/audio.ts`, `src/__tests__/grading.test.ts`, `src/__tests__/storage.test.ts`
- UI Components: `src/components/{Furigana,PitchAccent,AudioPlayer,VocabTable,ExerciseRunner,KanjiSection,IntroView,ChapterView,FallbackChapterView,Sidebar}.tsx`, `src/App.tsx`, `src/main.tsx`
- Digitized Content (Milestone 1): `src/data/intro.ts`, `src/data/chapter01.ts`, `src/data/chapter02.ts`

---

### Task 1: Workspace Scaffold, IntelliJ Config, Shared Schema, TOC & Asset Pipeline

**Files:**
- Create: `.gitignore`, `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `start-gungun.bat`, `README.md`
- Create: `.idea/JP.iml`, `.idea/modules.xml`, `.idea/misc.xml`, `.idea/runConfigurations/{Dev_Server,Build,Test,Extract_Assets}.xml`
- Create: `src/types/book.ts`, `src/data/toc.ts`, `src/data/index.ts`, `scripts/extract-assets.mjs`

**Interfaces:**
- Produces: All textbook types in `src/types/book.ts`; `TOC`, `INTRO_DATA`, `DIGITIZED_CHAPTERS`, `getTocChapter(id)`, `getTocSection(chId, secId)`, `getChapterData(id)` in `src/data/index.ts`; Vite middleware serving `/sources-pdf/<pdfKey>.pdf`; CLI `node scripts/extract-assets.mjs [manifest.json | --check | --render-page]`.

- [ ] **Step 1: Initialize git & copyright-safe `.gitignore`**
  Verify `git status --short` excludes `sources/`, `public/audio/`, `public/images/`, `node_modules/`, `dist/`.
- [ ] **Step 2: Configure Vite, TypeScript, Tailwind CSS v4, Vitest, and `/sources-pdf/` middleware**
  Pin `server.port = 5173`, `strictPort: true`, `SOURCE_PDF_MAP` for all 18 local PDFs.
- [ ] **Step 3: Define `src/types/book.ts` and verified 14-chapter `src/data/toc.ts` + `src/data/index.ts`**
  Verify every chapter PDF page count, section `pdfPages`, `bookPage`, `answerPdfPages`, `grammarRefs`, `kanjiGroups`, and `audioIds` against `sources/pdfs/*.pdf` and `public/audio/manifest.json`.
- [ ] **Step 4: Implement `scripts/extract-assets.mjs`, `start-gungun.bat`, `README.md`, and `.idea/` configs**
  Run `node scripts/extract-assets.mjs --check` (expect `PDFs: 18/18, Audio tracks: 257/257`) and `npx tsc --noEmit` (expect exit 0).

---

### Task 2: Design System & Base Styling

**Files:**
- Create: `design-system/gungun-n5/MASTER.md`, `src/styles/index.css`

**Interfaces:**
- Consumes: `index.html` (`Noto Sans JP` + `Be Vietnam Pro` Google Fonts), `@tailwindcss/vite`.
- Produces: Semantic matcha-green (`#2E7D32`) + warm washi-paper (`#FAF9F5`) tokens, furigana ruby & NHK pitch overline styling rules.

- [ ] **Step 1: Document accessible tokens, typography scale, and component rules in `design-system/gungun-n5/MASTER.md`**
- [ ] **Step 2: Implement `src/styles/index.css` importing Tailwind v4 and custom typography/ruby tokens**

---

### Task 3: Japanese Answer Grading & LocalStorage Persistence (TDD)

**Files:**
- Create: `src/lib/grading.ts`, `src/lib/storage.ts`, `src/lib/audio.ts`
- Test: `src/__tests__/grading.test.ts`, `src/__tests__/storage.test.ts`

**Interfaces:**
- Consumes: `ExerciseQuestion`, `AudioTrackMeta` from `src/types/book.ts`.
- Produces: `normalizeJapanese(input: string): string`, `gradeQuestion(q: ExerciseQuestion, userAnswer: string | Record<string, string>)`, `loadProgress()`, `saveProgress()`, `exportProgressJson()`, `importProgressJson(raw: string)`, `getAudioUrl(trackId: string)`.

- [ ] **Step 1: Write failing tests in `src/__tests__/grading.test.ts` and `src/__tests__/storage.test.ts`**
  Assert: full-width/half-width space & digit folding; stripping `。`, `.`, `？`, `?`, `！`, `!`; `acceptedAnswers[]` matching (`じゃないです` / `じゃありません`); wrong answer returns `canonicalAnswer`, `translationVi`, and `translationSource`; `localStorage` export/import round-trip; corrupted JSON import rejects safely without mutating stored state.
- [ ] **Step 2: Run `npx vitest run` to confirm tests fail before implementation**
- [ ] **Step 3: Implement `src/lib/grading.ts`, `src/lib/storage.ts`, and `src/lib/audio.ts`**
- [ ] **Step 4: Run `npx vitest run` and verify all tests pass**

---

### Task 4: Interactive Learning UI & Layer-2 PDF Fallback Viewer

**Files:**
- Create: `src/components/{Furigana,PitchAccent,AudioPlayer,VocabTable,ExerciseRunner,KanjiSection,IntroView,ChapterView,FallbackChapterView,Sidebar}.tsx`
- Create: `src/App.tsx`, `src/main.tsx`

**Interfaces:**
- Consumes: `src/data/index.ts`, `src/lib/{grading,storage,audio}.ts`, `src/types/book.ts`.
- Produces: Full interactive app shell with 14-chapter sidebar, global Furigana toggle, JSON Backup/Restore modal, inline audio player (`0.75x`/`1x`/`1.25x`), NHK pitch overline display, exercise runner with mandatory wrong-answer translation card + `"Dịch hỗ trợ"` badge, and `FallbackChapterView` rendering `/sources-pdf/<pdfKey>.pdf` + Answer PDF tab + chapter audio playlist via `pdfjs-dist`.

- [ ] **Step 1: Implement atomic Japanese study primitives (`Furigana.tsx`, `PitchAccent.tsx`, `AudioPlayer.tsx`, `VocabTable.tsx`)**
- [ ] **Step 2: Implement `ExerciseRunner.tsx` supporting `text_input`, `multiple_choice`, `matching`, `fill_blank`, `open_note` with mandatory wrong-answer feedback card**
- [ ] **Step 3: Implement `KanjiSection.tsx`, `IntroView.tsx`, `ChapterView.tsx`, and `FallbackChapterView.tsx`**
- [ ] **Step 4: Implement `Sidebar.tsx`, `App.tsx`, `main.tsx` and verify `npx tsc --noEmit` + `npx vitest run`**

---

### Task 5: Digitized Content — Phần Mở đầu & Chương 01

**Files:**
- Create: `src/data/intro.ts` (`export const INTRO_DATA: IntroData`), `src/data/chapter01.ts` (`export const CHAPTER_DATA: ChapterData`), `scripts/crops-ch1.json`
- Generate (gitignored): `public/images/intro/*.png`, `public/images/ch01/*.png`

**Interfaces:**
- Consumes: `src/types/book.ts`, `scripts/extract-assets.mjs`, `0.1`, `1.CHƯƠNG 1`, `dapan_Q1.pdf` (pp. 3–16), `public/audio/manifest.json` (`1-1`..`1-18`).
- Produces: Exact digitized Intro + Ch01 (Parts 1A/1B/1C, ①–⑨, 補足, 基本練習, Kanji 1.1–1.4, Reading, Listening, Review Test, Grammar List) + crisp cropped PNGs.

- [ ] **Step 1: Define bounding boxes in `scripts/crops-ch1.json` and run `node scripts/extract-assets.mjs scripts/crops-ch1.json`**
- [ ] **Step 2: Visually spot-check cropped panels and stroke-order strips so no speech bubble or stroke number is clipped**
- [ ] **Step 3: Author `src/data/intro.ts` and `src/data/chapter01.ts` with verified answers & `translationSource` tags**
- [ ] **Step 4: Verify `npx tsc --noEmit` and confirm every referenced image/audio exists on disk**

---

### Task 6: Digitized Content — Chương 02

**Files:**
- Create: `src/data/chapter02.ts` (`export const CHAPTER_DATA: ChapterData`), `scripts/crops-ch2.json`
- Generate (gitignored): `public/images/ch02/*.png`

**Interfaces:**
- Consumes: `src/types/book.ts`, `scripts/extract-assets.mjs`, `2.CHƯƠNG 2`, `dapan_Q1.pdf` (pp. 17–29), `public/audio/manifest.json` (`2-1`..`2-15`).
- Produces: Exact digitized Ch02 (Parts 2A/2B/2C, ①–⑧, 補足, 基本練習, Kanji 2.1–2.3 including kokuji `畑` with `hanViet: '---'`, Reading, Listening, Review Test, Grammar List) + crisp cropped PNGs.

- [ ] **Step 1: Define bounding boxes in `scripts/crops-ch2.json` and run `node scripts/extract-assets.mjs scripts/crops-ch2.json`**
- [ ] **Step 2: Visually spot-check cropped dialogue panels and Kanji stroke-order strips**
- [ ] **Step 3: Author `src/data/chapter02.ts` with verified answers & `translationSource` tags**
- [ ] **Step 4: Verify `npx tsc --noEmit` and confirm every referenced image/audio exists on disk**

---

### Task 7: End-to-End Verification & Visual QA

**Files:**
- Verify all deliverables; no product edits by verifier.

- [ ] **Step 1: Verify git hygiene (`git status --short`), `.idea/` configs, `start-gungun.bat`, and `node scripts/extract-assets.mjs --check`**
- [ ] **Step 2: Run `npx tsc --noEmit`, `npx vitest run`, and `npm run build` — all must exit 0**
- [ ] **Step 3: Audit TOC integrity, image/audio disk existence, and mandatory `canonicalAnswer`/`translationVi`/`translationSource` across all questions**
- [ ] **Step 4: Live browser QA at `http://localhost:5173`**
  Verify Intro & 14-chapter Sidebar, Ch01 1A (pitch accent, cropped dialogue, audio player, wrong-answer feedback card + `"Dịch hỗ trợ"`), Ch02 Kanji & Listening, Ch03 Layer-2 PDF + Answer tab + Audio list, and zero console/404 errors.
