import type {
  ExerciseQuestion,
  ExerciseType,
  RubyText,
  TranslationSource,
} from '../types/book';
import { ensureFurigana } from './furiganaFallback';

export interface RubyToken {
  base: string;
  reading?: string;
}

export interface GradeResult {
  isCorrect: boolean;
  canonicalAnswer: RubyText;
  translationVi: string;
  translationSource: TranslationSource;
  scriptJa?: RubyText;
  scriptVi?: string;
  explanationVi?: string;
  pairResults?: Record<string, boolean>;
}

/**
 * Matches base text immediately followed by `[furigana]`:
 * - Kanji/iteration/digits run: `私[わたし]`, `学生[がくせい]`, `３時[さんじ]`, `１００円[ひゃくえん]`
 * - Katakana run: `ベトナム[べとなむ]`
 * - ASCII/Full-width Latin run: `TOMOTA[ともた]`
 * Preserves preceding hiragana like `お` in `お父[とう]さん` as plain text.
 */
const RUBY_SEGMENT_RE =
  /([一-龯々ヶヵ0-9０-９]+|[ァ-ヶー]+|[A-Za-zＡ-Ｚａ-ｚ]+)\[([^\]]+)\]/g;

/** Parses compact RubyText (`私[わたし]は 学生[がくせい]です。`) into display tokens. */
export function parseRubyText(input: RubyText): RubyToken[] {
  if (!input) return [];
  const tokens: RubyToken[] = [];
  let lastIndex = 0;

  for (const match of input.matchAll(RUBY_SEGMENT_RE)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      tokens.push({ base: input.slice(lastIndex, start) });
    }
    tokens.push({ base: match[1], reading: match[2] });
    lastIndex = start + match[0].length;
  }

  if (lastIndex < input.length) {
    tokens.push({ base: input.slice(lastIndex) });
  }

  return tokens;
}

/** Strips `[reading]` annotations, keeping the surface script (`私は 学生です。`). */
export function stripRubyAnnotations(input: RubyText): string {
  return parseRubyText(input)
    .map((t) => t.base)
    .join('');
}

/**
 * Formats RubyText inline for plain-text widgets (e.g. `<select>` options)
 * as `base(reading)` when `showFurigana` is true, or plain script when false.
 */
export function formatRubyInline(input: RubyText, showFurigana: boolean): string {
  const enriched = ensureFurigana(input);
  if (!showFurigana) return stripRubyAnnotations(enriched);
  return parseRubyText(enriched)
    .map((t) => (t.reading ? `${t.base}(${t.reading})` : t.base))
    .join('');
}

/** Replaces annotated bases with their kana readings (`わたしは がくせいです。`). */
export function rubyToKanaReading(input: RubyText): string {
  return parseRubyText(input)
    .map((t) => t.reading ?? t.base)
    .join('');
}

/**
 * Normalizes a Japanese learner answer so full-width/half-width digits,
 * spaces, trailing punctuation (`。`, `.`, `？`, `?`, `！`, `!`), and
 * Latin casing never cause unfair wrong marks.
 */
export function normalizeJapaneseAnswer(raw: string): string {
  const plain = stripRubyAnnotations(raw);
  return plain
    .normalize('NFKC')
    .trim()
    .replace(/[\s\u3000]+/g, '')
    .replace(/[〜～]/g, '~')
    .replace(/[。\.？\?！!]+$/g, '')
    .toLowerCase();
}

const EQUIVALENT_ENDINGS: ReadonlyArray<readonly string[]> = [
  ['じゃないです', 'じゃありません', 'ではありません'],
  ['じゃなかったです', 'じゃありませんでした', 'ではありませんでした'],
];

/**
 * Expands textbook-approved equivalent polite negative endings so a learner
 * writing `じゃありません` when the key lists `じゃないです` is marked correct.
 */
function expandEquivalentVariants(normalized: string): string[] {
  const results = new Set<string>([normalized]);
  for (const group of EQUIVALENT_ENDINGS) {
    for (const suffix of group) {
      if (normalized.endsWith(suffix)) {
        const stem = normalized.slice(0, -suffix.length);
        for (const alt of group) {
          results.add(stem + alt);
        }
      }
    }
  }
  return Array.from(results);
}

function collectAcceptedNormalized(question: ExerciseQuestion): Set<string> {
  const rawCandidates: string[] = [
    question.canonicalAnswer,
    rubyToKanaReading(question.canonicalAnswer),
    ...(question.acceptedAnswers ?? []),
  ];

  // Also include kana readings for any acceptedAnswers that contain RubyText
  for (const ans of question.acceptedAnswers ?? []) {
    if (ans.includes('[')) {
      rawCandidates.push(rubyToKanaReading(ans));
    }
  }

  const normalizedSet = new Set<string>();
  for (const candidate of rawCandidates) {
    const norm = normalizeJapaneseAnswer(candidate);
    if (!norm) continue;
    for (const variant of expandEquivalentVariants(norm)) {
      normalizedSet.add(variant);
    }
  }
  return normalizedSet;
}

function buildFeedback(
  isCorrect: boolean,
  question: ExerciseQuestion,
  pairResults?: Record<string, boolean>,
): GradeResult {
  return {
    isCorrect,
    canonicalAnswer: question.canonicalAnswer,
    translationVi: question.translationVi,
    translationSource: question.translationSource,
    scriptJa: question.scriptJa,
    scriptVi: question.scriptVi,
    explanationVi: question.explanationVi,
    ...(pairResults ? { pairResults } : {}),
  };
}

export function gradeTextInput(
  userInput: string,
  question: ExerciseQuestion,
): GradeResult {
  const normInput = normalizeJapaneseAnswer(userInput);
  if (!normInput) {
    return buildFeedback(false, question);
  }
  const accepted = collectAcceptedNormalized(question);
  const inputVariants = expandEquivalentVariants(normInput);
  const isCorrect = inputVariants.some((v) => accepted.has(v));
  return buildFeedback(isCorrect, question);
}

export function gradeMultipleChoice(
  selectedOptionId: string,
  question: ExerciseQuestion,
): GradeResult {
  const trimmed = selectedOptionId.trim();
  if (!trimmed) {
    return buildFeedback(false, question);
  }

  const accepted = collectAcceptedNormalized(question);
  const normSelected = normalizeJapaneseAnswer(trimmed);

  // Match directly by option id or canonical answer / acceptedAnswers
  if (
    trimmed === question.canonicalAnswer ||
    (question.acceptedAnswers ?? []).includes(trimmed) ||
    accepted.has(normSelected)
  ) {
    return buildFeedback(true, question);
  }

  // Match by selected option's label against canonicalAnswer/acceptedAnswers
  const selectedOpt = question.options?.find((opt) => opt.id === trimmed);
  if (selectedOpt) {
    const normLabel = normalizeJapaneseAnswer(selectedOpt.label);
    const normKana = normalizeJapaneseAnswer(rubyToKanaReading(selectedOpt.label));
    if (accepted.has(normLabel) || accepted.has(normKana)) {
      return buildFeedback(true, question);
    }
  }

  return buildFeedback(false, question);
}

/**
 * Grades `fill_blank` exercises (single or multiple blanks).
 * Accepts either a single string or an array of blank strings, matching against
 * canonical/accepted answers separated by `、` / `,` / `/` / `・` or concatenated.
 */
export function gradeFillBlank(
  userInputs: string | string[],
  question: ExerciseQuestion,
): GradeResult {
  const parts = Array.isArray(userInputs) ? userInputs : [userInputs];
  if (parts.length === 1) {
    return gradeTextInput(parts[0] ?? '', question);
  }

  if (parts.some((p) => !normalizeJapaneseAnswer(p))) {
    return buildFeedback(false, question);
  }

  const normalizedParts = parts.map((p) => normalizeJapaneseAnswer(p));
  const joinedVariants = [
    normalizedParts.join(''),
    normalizedParts.join('、'),
    normalizedParts.join(','),
    normalizedParts.join('/'),
    normalizedParts.join('・'),
  ];

  const accepted = collectAcceptedNormalized(question);
  // Also normalize separator punctuation inside accepted candidates
  const separatorStrippedAccepted = new Set<string>();
  for (const item of accepted) {
    separatorStrippedAccepted.add(item);
    separatorStrippedAccepted.add(item.replace(/[、,\/・]+/g, ''));
  }

  const isCorrect = joinedVariants.some(
    (v) =>
      accepted.has(v) ||
      separatorStrippedAccepted.has(v.replace(/[、,\/・]+/g, '')),
  );

  return buildFeedback(isCorrect, question);
}

export function gradeMatching(
  userPairs: Record<string, string>,
  question: ExerciseQuestion,
): GradeResult {
  const pairs = question.matchingPairs ?? [];
  if (pairs.length === 0) {
    return buildFeedback(true, question, {});
  }

  const pairResults: Record<string, boolean> = {};
  let allCorrect = true;

  for (const pair of pairs) {
    const matchedRightId = userPairs[pair.id];
    const ok = matchedRightId === pair.rightId;
    pairResults[pair.id] = ok;
    if (!ok) allCorrect = false;
  }

  return buildFeedback(allCorrect, question, pairResults);
}

export function gradeQuestion(
  type: ExerciseType,
  answer: unknown,
  question: ExerciseQuestion,
): GradeResult {
  switch (type) {
    case 'text_input':
      return gradeTextInput(typeof answer === 'string' ? answer : '', question);
    case 'multiple_choice':
      return gradeMultipleChoice(
        typeof answer === 'string' ? answer : '',
        question,
      );
    case 'fill_blank':
      return gradeFillBlank(
        Array.isArray(answer)
          ? answer.map((v) => String(v ?? ''))
          : typeof answer === 'string'
            ? answer
            : '',
        question,
      );
    case 'matching':
      return gradeMatching(
        answer && typeof answer === 'object' && !Array.isArray(answer)
          ? (answer as Record<string, string>)
          : {},
        question,
      );
    case 'open_note':
      return buildFeedback(true, question);
  }
}
