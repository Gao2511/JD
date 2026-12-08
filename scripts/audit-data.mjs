#!/usr/bin/env node
/**
 * Full-book data integrity audit for GUNGUN JOUTATSU! N5.
 *
 * Verifies across TOC, Intro, and all digitized chapters (`src/data/chapter*.ts`):
 *  1. TOC structure (Intro + 14 chapters) & section ID parity with digitized files
 *  2. Every referenced image exists under `public/` with a valid PNG header
 *  3. Every referenced `audioId` exists in `public/audio/manifest.json` & on disk (>0 bytes)
 *  4. Unique IDs across sections, vocab, grammar points, kanji, exercises, and questions
 *  5. Every vocab `pitch` concatenation matches `readingKana`
 *  6. Every exercise question has non-empty `canonicalAnswer`, `translationVi`,
 *     and valid `translationSource` ('book' | 'assistant')
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'src', 'data');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const RUBY_SEGMENT_RE =
  /([一-龯々ヶヵ0-9０-９]+|[ァ-ヶー]+|[A-Za-zＡ-Ｚａ-ｚ]+)\[([^\]]+)\]/g;
const BARE_KANJI_RE = /[一-龯々ヶヵ]/;

function checkRubyText(scope, text) {
  if (!text) return;
  const stripped = String(text).replace(RUBY_SEGMENT_RE, '');
  if (/\[[^\]]+\]/.test(stripped)) {
    err(scope, `Unparsed furigana bracket in "${String(text).slice(0, 80)}"`);
  }
  if (BARE_KANJI_RE.test(stripped)) {
    err(scope, `Bare Kanji without furigana in "${String(text).slice(0, 80)}"`);
  }
}

const errors = [];
const warnings = [];

function err(scope, msg) {
  errors.push(`[${scope}] ${msg}`);
}

function warn(scope, msg) {
  warnings.push(`[${scope}] ${msg}`);
}

function isValidPng(absPath) {
  if (!fs.existsSync(absPath)) return false;
  const stat = fs.statSync(absPath);
  if (stat.size < 24) return false;
  const fd = fs.openSync(absPath, 'r');
  try {
    const buf = Buffer.alloc(8);
    fs.readSync(fd, buf, 0, 8, 0);
    return buf.equals(PNG_SIG);
  } finally {
    fs.closeSync(fd);
  }
}

function checkImage(scope, relPath, seenImages) {
  if (!relPath) return;
  seenImages.add(relPath);
  const abs = path.join(PUBLIC_DIR, relPath.replace(/^\/+/, ''));
  if (!fs.existsSync(abs)) {
    err(scope, `Missing image on disk: ${relPath}`);
  } else if (!isValidPng(abs)) {
    err(scope, `Invalid or empty PNG header: ${relPath}`);
  }
}

function checkAudio(scope, audioId, audioMap, seenAudio) {
  if (!audioId) return;
  seenAudio.add(audioId);
  const track = audioMap.get(audioId);
  if (!track) {
    err(scope, `Unknown audioId (not in public/audio/manifest.json): ${audioId}`);
    return;
  }
  const abs = path.join(PUBLIC_DIR, track.localRel.replace(/^\/+/, ''));
  if (!fs.existsSync(abs) || fs.statSync(abs).size === 0) {
    err(scope, `Missing or empty MP3 file for audioId ${audioId}: ${track.localRel}`);
  }
}

function registerId(scope, kind, id, set) {
  if (!id || typeof id !== 'string' || !id.trim()) {
    err(scope, `Missing/empty ${kind} id`);
    return;
  }
  const key = `${kind}:${id}`;
  if (set.has(key)) {
    err(scope, `Duplicate ${kind} id: "${id}"`);
  }
  set.add(key);
}

function normalizePitchCheck(s) {
  return (s ?? '').replace(/[\s　・〜～()（）]/g, '');
}

function pitchMatchesKana(joinedPitch, readingKana) {
  const normPitch = normalizePitchCheck(joinedPitch);
  const normKana = normalizePitchCheck(readingKana);
  if (normPitch === normKana) return true;
  const variants = (readingKana ?? '').split(/[/／]/).map((v) => normalizePitchCheck(v));
  return variants.includes(normPitch);
}

function auditExercises(scope, exercises, ctx) {
  let exCount = 0;
  let qCount = 0;
  for (const ex of exercises ?? []) {
    exCount += 1;
    registerId(scope, 'exercise', ex.id, ctx.globalIds);
    checkImage(`${scope}/${ex.id}`, ex.image, ctx.seenImages);
    checkAudio(`${scope}/${ex.id}`, ex.audioId, ctx.audioMap, ctx.seenAudio);
    checkRubyText(`${scope}/${ex.id}/instructionJa`, ex.instructionJa);
    if (ex.example) {
      checkRubyText(`${scope}/${ex.id}/example.promptJa`, ex.example.promptJa);
      checkRubyText(`${scope}/${ex.id}/example.answerJa`, ex.example.answerJa);
    }

    if (!Array.isArray(ex.questions) || ex.questions.length === 0) {
      err(`${scope}/${ex.id}`, 'Exercise has no questions');
      continue;
    }

    for (const q of ex.questions) {
      qCount += 1;
      const qScope = `${scope}/${ex.id}/${q.id}`;
      registerId(scope, 'question', q.id, ctx.globalIds);
      checkImage(qScope, q.image, ctx.seenImages);
      checkAudio(qScope, q.audioId, ctx.audioMap, ctx.seenAudio);
      checkRubyText(`${qScope}/promptJa`, q.promptJa);
      checkRubyText(`${qScope}/canonicalAnswer`, q.canonicalAnswer);
      checkRubyText(`${qScope}/scriptJa`, q.scriptJa);
      for (const line of q.contextLines ?? []) {
        checkRubyText(`${qScope}/contextLines.textJa`, line.textJa);
      }
      for (const pair of q.matchingPairs ?? []) {
        checkRubyText(`${qScope}/matchingPairs.leftJa`, pair.leftJa);
        checkRubyText(`${qScope}/matchingPairs.rightJa`, pair.rightJa);
      }

      if (q.options) {
        for (const opt of q.options) {
          checkImage(`${qScope}/opt-${opt.id}`, opt.image, ctx.seenImages);
          checkRubyText(`${qScope}/opt-${opt.id}/label`, opt.label);
        }
      }

      if (!q.canonicalAnswer || !String(q.canonicalAnswer).trim()) {
        err(qScope, 'Empty canonicalAnswer');
      }
      if (!q.translationVi || !String(q.translationVi).trim()) {
        err(qScope, 'Empty translationVi');
      }
      if (q.translationSource !== 'book' && q.translationSource !== 'assistant') {
        err(qScope, `Invalid translationSource: ${String(q.translationSource)}`);
      }
      if (ex.type === 'multiple_choice' && (!q.options || q.options.length < 2)) {
        err(qScope, 'multiple_choice question has fewer than 2 options');
      }
      if (ex.type === 'matching' && (!q.matchingPairs || q.matchingPairs.length === 0)) {
        err(qScope, 'matching question has no matchingPairs');
      }
    }
  }
  return { exCount, qCount };
}

async function main() {
  // 1. Load audio manifest
  const manifestPath = path.join(PUBLIC_DIR, 'audio', 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    err('audio', 'Missing public/audio/manifest.json');
    process.exit(1);
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const audioMap = new Map(manifest.map((t) => [t.id, t]));

  // 2. Load TOC
  const { TOC } = await import(pathToFileURL(path.join(DATA_DIR, 'toc.ts')).href);
  if (TOC.length !== 15) {
    err('toc', `Expected 15 TOC entries (Intro + Ch01..Ch14), got ${TOC.length}`);
  }

  const ctx = {
    audioMap,
    globalIds: new Set(),
    seenImages: new Set(),
    seenAudio: new Set(),
  };

  for (const ch of TOC) {
    for (const aid of ch.audioIds ?? []) checkAudio(`toc/${ch.id}`, aid, audioMap, ctx.seenAudio);
    for (const sec of ch.sections ?? []) {
      for (const aid of sec.audioIds ?? []) {
        checkAudio(`toc/${ch.id}/${sec.id}`, aid, audioMap, ctx.seenAudio);
      }
    }
  }

  // 3. Audit Intro
  const introFile = path.join(DATA_DIR, 'intro.ts');
  if (fs.existsSync(introFile)) {
    const { INTRO_DATA } = await import(pathToFileURL(introFile).href);
    const introImgs = new Set();
    for (const sec of [...(INTRO_DATA.theorySections ?? []), ...(INTRO_DATA.usageGuide ?? [])]) {
      registerId('intro', 'intro-section', sec.id, ctx.globalIds);
      for (const img of sec.images ?? []) checkImage(`intro/${sec.id}`, img.src, introImgs);
    }
    for (const c of INTRO_DATA.characters ?? []) {
      registerId('intro', 'character', c.id, ctx.globalIds);
      checkImage(`intro/char-${c.id}`, c.image, introImgs);
    }
    for (const i of introImgs) ctx.seenImages.add(i);
    console.log(
      `intro : theory=${INTRO_DATA.theorySections.length}, guide=${INTRO_DATA.usageGuide.length}, chars=${INTRO_DATA.characters.length}, imgs=${introImgs.size}`,
    );
  } else {
    err('intro', 'Missing src/data/intro.ts');
  }

  // 4. Discover and audit all src/data/chapter*.ts files
  const chapterFiles = fs
    .readdirSync(DATA_DIR)
    .filter((f) => /^chapter\d+\.ts$/.test(f))
    .sort();

  const loadedChapters = new Map();
  let totalVocab = 0;
  let totalGrammar = 0;
  let totalKanji = 0;
  let totalExercises = 0;
  let totalQuestions = 0;

  for (const file of chapterFiles) {
    const mod = await import(pathToFileURL(path.join(DATA_DIR, file)).href);
    const ch = mod.CHAPTER_DATA;
    if (!ch || !ch.id) {
      err(file, 'Missing exported CHAPTER_DATA or CHAPTER_DATA.id');
      continue;
    }
    loadedChapters.set(ch.id, ch);

    const tocCh = TOC.find((t) => t.id === ch.id);
    if (!tocCh) {
      err(ch.id, 'Chapter ID not found in TOC');
    } else {
      if (tocCh.number !== ch.number) err(ch.id, `number mismatch: data=${ch.number} vs toc=${tocCh.number}`);
      if (tocCh.volume !== ch.volume) err(ch.id, `volume mismatch: data=${ch.volume} vs toc=${tocCh.volume}`);
      const expectedPartIds = tocCh.sections.filter((s) => s.kind === 'part').map((s) => s.id);
      const actualPartIds = (ch.parts ?? []).map((p) => p.id);
      if (JSON.stringify(expectedPartIds) !== JSON.stringify(actualPartIds)) {
        err(ch.id, `Part IDs mismatch: expected [${expectedPartIds}] got [${actualPartIds}]`);
      }
      const expectedByKind = (kind) => tocCh.sections.find((s) => s.kind === kind)?.id;
      if (ch.kanji?.id !== expectedByKind('kanji')) err(ch.id, `kanji.id mismatch: ${ch.kanji?.id}`);
      if (ch.reading?.id !== expectedByKind('reading')) err(ch.id, `reading.id mismatch: ${ch.reading?.id}`);
      if (ch.listening?.id !== expectedByKind('listening')) err(ch.id, `listening.id mismatch: ${ch.listening?.id}`);
      if (ch.reviewTest?.id !== expectedByKind('review_test')) err(ch.id, `reviewTest.id mismatch: ${ch.reviewTest?.id}`);
      if (ch.grammarList?.id !== expectedByKind('grammar_list')) err(ch.id, `grammarList.id mismatch: ${ch.grammarList?.id}`);
    }

    const chImgs = new Set();
    const chAudio = new Set();
    const chCtx = {
      audioMap,
      globalIds: ctx.globalIds,
      seenImages: chImgs,
      seenAudio: chAudio,
    };

    let chVocab = 0;
    let chGrammar = 0;
    let chKanji = 0;
    let chEx = 0;
    let chQ = 0;

    for (const part of ch.parts ?? []) {
      const pScope = `${ch.id}/${part.id}`;
      registerId(ch.id, 'section', part.id, ctx.globalIds);
      checkAudio(`${pScope}/vocab`, part.vocab?.audioId, audioMap, chAudio);
      for (const kp of part.keyPatterns ?? []) {
        checkRubyText(`${pScope}/keyPatterns.ja`, kp.ja);
      }

      const allVocab = [...(part.vocab?.words ?? []), ...(part.vocab?.expressions ?? [])];
      for (const v of allVocab) {
        chVocab += 1;
        registerId(pScope, 'vocab', v.id, ctx.globalIds);
        checkRubyText(`${pScope}/vocab/${v.id}/wordJa`, v.wordJa);
        if (v.pitch && v.pitch.length > 0) {
          const joined = v.pitch.map((s) => s.text).join('');
          if (!pitchMatchesKana(joined, v.readingKana)) {
            err(`${pScope}/vocab/${v.id}`, `Pitch text "${joined}" != readingKana "${v.readingKana}"`);
          }
        }
      }

      for (const gp of part.grammarPoints ?? []) {
        chGrammar += 1;
        const gScope = `${pScope}/${gp.id}`;
        registerId(pScope, 'grammar', gp.id, ctx.globalIds);
        checkImage(gScope, gp.dialogueImage, chImgs);
        checkAudio(gScope, gp.audioId, audioMap, chAudio);
        for (const dl of gp.dialogueLines ?? []) {
          checkRubyText(`${gScope}/dialogueLines.textJa`, dl.textJa);
        }
        for (const exItem of gp.examples ?? []) {
          checkRubyText(`${gScope}/examples.ja`, exItem.ja);
        }
        const r = auditExercises(gScope, gp.exercises, chCtx);
        chEx += r.exCount;
        chQ += r.qCount;
      }

      for (const sup of part.supplements ?? []) {
        registerId(pScope, 'supplement', sup.id, ctx.globalIds);
        checkImage(`${pScope}/${sup.id}`, sup.image, chImgs);
      }

      const br = auditExercises(`${pScope}/basic`, part.basicExercises, chCtx);
      chEx += br.exCount;
      chQ += br.qCount;
    }

    // Kanji
    registerId(ch.id, 'section', ch.kanji?.id, ctx.globalIds);
    for (const grp of ch.kanji?.groups ?? []) {
      for (const k of grp.entries ?? []) {
        chKanji += 1;
        registerId(`${ch.id}/kanji`, 'kanji', k.id, ctx.globalIds);
        checkImage(`${ch.id}/kanji/${k.id}`, k.strokeOrderImage, chImgs);
      }
    }
    if (ch.kanji?.exercises?.length) {
      const kr = auditExercises(`${ch.id}/kanji`, ch.kanji.exercises, chCtx);
      chEx += kr.exCount;
      chQ += kr.qCount;
    }

    // Reading
    registerId(ch.id, 'section', ch.reading?.id, ctx.globalIds);
    for (const p of ch.reading?.passages ?? []) {
      registerId(`${ch.id}/reading`, 'passage', p.id, ctx.globalIds);
      checkImage(`${ch.id}/reading/${p.id}`, p.image, chImgs);
      for (const bodyLine of p.bodyJa ?? []) {
        checkRubyText(`${ch.id}/reading/${p.id}/bodyJa`, bodyLine);
      }
      const rr = auditExercises(`${ch.id}/reading/${p.id}`, p.exercises, chCtx);
      chEx += rr.exCount;
      chQ += rr.qCount;
    }

    // Listening
    registerId(ch.id, 'section', ch.listening?.id, ctx.globalIds);
    const lr = auditExercises(`${ch.id}/listening`, ch.listening?.exercises, chCtx);
    chEx += lr.exCount;
    chQ += lr.qCount;

    // Review Test
    registerId(ch.id, 'section', ch.reviewTest?.id, ctx.globalIds);
    const tr = auditExercises(`${ch.id}/review`, ch.reviewTest?.exercises, chCtx);
    chEx += tr.exCount;
    chQ += tr.qCount;

    // Grammar List
    registerId(ch.id, 'section', ch.grammarList?.id, ctx.globalIds);
    for (const item of ch.grammarList?.items ?? []) {
      registerId(`${ch.id}/list`, 'grammar-list-item', item.id, ctx.globalIds);
    }

    // Warn if chapter audio tracks from TOC were not wired in content
    if (tocCh) {
      for (const aid of tocCh.audioIds ?? []) {
        if (!chAudio.has(aid)) {
          warn(ch.id, `Audio track ${aid} listed in TOC is not referenced in ${file}`);
        }
      }
    }

    for (const i of chImgs) ctx.seenImages.add(i);
    for (const a of chAudio) ctx.seenAudio.add(a);

    totalVocab += chVocab;
    totalGrammar += chGrammar;
    totalKanji += chKanji;
    totalExercises += chEx;
    totalQuestions += chQ;

    console.log(
      `${ch.id}  : parts=${ch.parts.length}, vocab=${String(chVocab).padStart(3)}, gp=${String(chGrammar).padStart(2)}, kanji=${String(chKanji).padStart(2)}, ex=${String(chEx).padStart(2)}, q=${String(chQ).padStart(3)}, imgs=${String(chImgs.size).padStart(3)}, audio=${chAudio.size}/${tocCh?.audioIds.length ?? 0}`,
    );
  }

  // 5. Verify every TOC chapter marked digitized=true actually exists
  for (const tocCh of TOC) {
    if (tocCh.id !== 'intro' && tocCh.digitized && !loadedChapters.has(tocCh.id)) {
      err('toc', `TOC marks ${tocCh.id} as digitized: true, but no src/data/chapter*.ts file provides it`);
    }
  }

  console.log('---');
  console.log(
    `TOTAL : chapters=${loadedChapters.size}/14, vocab=${totalVocab}, gp=${totalGrammar}, kanji=${totalKanji}, ex=${totalExercises}, q=${totalQuestions}, uniqueImgs=${ctx.seenImages.size}, uniqueAudio=${ctx.seenAudio.size}/${manifest.length}`,
  );

  if (warnings.length > 0) {
    console.log(`\nWARNINGS (${warnings.length}):`);
    for (const w of warnings) console.log(`  ! ${w}`);
  }

  if (errors.length > 0) {
    console.error(`\nERRORS (${errors.length}):`);
    for (const e of errors) console.error(`  x ${e}`);
    process.exit(1);
  }

  console.log('\n[audit] PASSED with 0 errors.');
}

main().catch((e) => {
  console.error('[audit] Fatal error:', e);
  process.exit(1);
});
