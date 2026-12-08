/**
 * Shared textbook, exercise, audio, and Table of Contents types for
 * GUNGUN JOUTATSU! N5 (14 chapters across Quyển 1 [C01-C07] & Quyển 2 [C08-C14]).
 *
 * Conventions:
 * - Japanese text with furigana uses RubyText strings in the compact format:
 *   `私[わたし]は 学生[がくせい]です。` (kanji/base followed immediately by `[reading]`)
 *   OR plain Japanese text without brackets. `<Furigana />` parses both cleanly.
 * - NHK pitch accent uses `PitchSegment[]` (each segment is `{ text: string; high: boolean; drop?: boolean }`)
 *   so `<PitchAccent />` renders the exact textbook overline and downstep (`┐`) over morae.
 */

export type BookVolume = 'q1' | 'q2';

/** Compact furigana-annotated string, e.g. `日本語[にほんご]の 本[ほん]です。` */
export type RubyText = string;

export interface PitchSegment {
  /** One or more morae rendered together at the same pitch level */
  text: string;
  /** True when the NHK high-pitch overline bar sits above this segment */
  high: boolean;
  /** True when pitch drops sharply right after this segment (accent nucleus `┐`) */
  drop?: boolean;
}

export interface AudioTrackMeta {
  id: string;
  book: BookVolume;
  displayName: string;
  duration: string;
  localRel: string;
  size: number;
}

// ---------------------------------------------------------------------------
// Table of Contents (exact 14-chapter book tree + Layer-2 PDF page mappings)
// ---------------------------------------------------------------------------

export type SectionKind =
  | 'intro'
  | 'part'
  | 'kanji'
  | 'reading'
  | 'listening'
  | 'review_test'
  | 'grammar_list';

export interface TocGrammarRef {
  /** Exact circled number from the book, e.g. '①', '②', ... */
  number: string;
  /** Exact grammar pattern title from the book TOC */
  pattern: string;
}

export interface TocSection {
  /** Stable route/progress ID, e.g. 'ch01-a', 'ch01-kanji', 'ch03-b' */
  id: string;
  kind: SectionKind;
  /** Short label, e.g. '1A', '1B', '漢字', '読む練習' */
  code: string;
  /** Exact Japanese title from the book TOC */
  titleJa: string;
  /** Vietnamese subtitle/label from the book TOC */
  titleVi: string;
  /** Exact 1-based page range inside the chapter's source PDF */
  pdfPages: [number, number];
  /** Printed book page number shown in the original TOC (for reference) */
  bookPage?: number;
  /** Exact 1-based page range inside `dapan_Q1.pdf` or `dapan_Q2.pdf` */
  answerPdfPages?: [number, number];
  /** Numbered grammar points listed under this Part in the book TOC */
  grammarRefs?: TocGrammarRef[];
  /** Kanji group labels listed under the Kanji section in the book TOC */
  kanjiGroups?: string[];
  /** Audio track IDs belonging to this section (from `public/audio/manifest.json`) */
  audioIds?: string[];
}

export interface TocChapter {
  /** 'intro' | 'ch01' .. 'ch14' */
  id: string;
  /** 0 for Intro, 1..14 for Chapters */
  number: number;
  volume: BookVolume;
  /** Japanese title from the book TOC */
  titleJa: string;
  /** Vietnamese title from the book TOC */
  titleVi: string;
  /** Whether full Layer-1 digitized content is available (false => Layer-2 PDF fallback) */
  digitized: boolean;
  /** Key served at `/sources-pdf/<pdfKey>.pdf` */
  pdfKey: string;
  /** Total pages in the chapter's source PDF */
  pdfPageCount: number;
  /** Answer PDF key (`'dapan-q1'` or `'dapan-q2'`), omitted for Intro */
  answerPdfKey?: 'dapan-q1' | 'dapan-q2';
  /** Exact 1-based page range for this chapter in the Answer PDF */
  answerPdfPages?: [number, number];
  /** All audio track IDs for this chapter */
  audioIds: string[];
  /** Exact book sub-sections in unmodified order */
  sections: TocSection[];
}

// ---------------------------------------------------------------------------
// Phần Mở đầu (Intro — from `0.1.GIỚI THIỆU VÀ MỤC LỤC N5 (C1-7)`)
// ---------------------------------------------------------------------------

export interface CharacterProfile {
  id: string;
  nameJa: RubyText;
  nameVi: string;
  nationality?: string;
  roleVi: string;
  detailsVi: string[];
  /** Cropped portrait path under `/images/intro/...` */
  image?: string;
}

export interface IntroSubsection {
  id: string;
  /** Numbered heading matching the book, e.g. '1. Từ loại', '2. Đặc điểm ngữ pháp' */
  titleVi: string;
  titleJa?: string;
  paragraphsVi: string[];
  bulletPoints?: Array<{
    label?: string;
    ja?: RubyText;
    vi: string;
    pitch?: PitchSegment[];
  }>;
  /** Optional cropped book illustration/diagram */
  images?: Array<{
    src: string;
    alt: string;
    caption?: string;
  }>;
  /** Optional structured comparison/reference table */
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface IntroData {
  id: 'intro';
  titleJa: string;
  titleVi: string;
  overviewVi: string;
  /** Core textbook intro sections (1. Từ loại, 2. Đặc điểm ngữ pháp, 3. Trọng âm & ngữ điệu, 4. Chữ Hán & thứ tự nét) */
  theorySections: IntroSubsection[];
  /** Hướng dẫn sử dụng sách */
  usageGuide: IntroSubsection[];
  /** Giới thiệu các nhân vật chính */
  characters: CharacterProfile[];
}

// ---------------------------------------------------------------------------
// Exercises (shared across Grammar `練習`, `基本練習`, Reading, Listening, `確認テスト`)
// ---------------------------------------------------------------------------

export type ExerciseType =
  | 'text_input'
  | 'multiple_choice'
  | 'matching'
  | 'fill_blank'
  | 'open_note';

export type TranslationSource = 'book' | 'assistant';

export interface ExerciseOption {
  id: string;
  label: RubyText;
  subLabelVi?: string;
  image?: string;
}

export interface MatchingPair {
  id: string;
  leftJa: RubyText;
  leftVi?: string;
  /** Correct right-side option ID */
  rightId: string;
  rightJa: RubyText;
  rightVi?: string;
}

export interface ExerciseQuestion {
  id: string;
  /** Display number in the book, e.g. '例', '1', '2', '(1)' */
  numberLabel: string;
  /** Prompt/stem shown to the learner (supports RubyText) */
  promptJa?: RubyText;
  promptVi?: string;
  /** Context dialogue lines or template with blank `（　　）` */
  contextLines?: Array<{
    speaker?: string;
    textJa: RubyText;
  }>;
  /** Optional question-specific image cropped from the book */
  image?: string;
  imageAlt?: string;
  /** Optional question-specific audio track ID */
  audioId?: string;
  /** For `multiple_choice` */
  options?: ExerciseOption[];
  /** For `matching` */
  matchingPairs?: MatchingPair[];
  /** For `fill_blank`: template with `___` placeholders or blank hints */
  blankHints?: string[];
  /** Official canonical answer from `dapan_Q1.pdf` / `dapan_Q2.pdf` */
  canonicalAnswer: RubyText;
  /**
   * Additional acceptable answers for grading `text_input` / `fill_blank`
   * (e.g., hiragana-only, kanji form, `じゃないです`/`じゃありません`/`ではありません`).
   * For `multiple_choice`, `canonicalAnswer` is the correct option `id` (or label)
   * and `acceptedAnswers` may include the option `id`.
   */
  acceptedAnswers?: string[];
  /** Mandatory Vietnamese translation shown on wrong answer / reveal */
  translationVi: string;
  /** 'book' when verbatim from Answer PDF; 'assistant' triggers "Dịch hỗ trợ" badge */
  translationSource: TranslationSource;
  /** Optional listening audio script in Japanese (from Answer PDF) */
  scriptJa?: RubyText;
  /** Optional listening audio script in Vietnamese (from Answer PDF) */
  scriptVi?: string;
  /** Optional `★` explanation note from the Answer PDF */
  explanationVi?: string;
}

export interface Exercise {
  id: string;
  /** Heading matching the book, e.g. '練習', '基本練習 1', '問題 1' */
  titleJa: string;
  titleVi?: string;
  type: ExerciseType;
  instructionJa?: RubyText;
  instructionVi: string;
  /** Optional shared audio track for this exercise block */
  audioId?: string;
  /** Optional shared image (e.g. picture grid, menu, map) cropped from book */
  image?: string;
  imageAlt?: string;
  /** Example (`例`) box shown before questions */
  example?: {
    promptJa: RubyText;
    answerJa: RubyText;
    translationVi?: string;
  };
  questions: ExerciseQuestion[];
}

// ---------------------------------------------------------------------------
// Digitized Chapter Content (Layer 1 — Chapters 01 & 02 in Milestone 1)
// ---------------------------------------------------------------------------

export interface VocabItem {
  id: string;
  /** Word in book script (Kanji/Kana/Katakana) with optional furigana brackets */
  wordJa: RubyText;
  /** Pure Kana reading for pitch accent / display */
  readingKana: string;
  /** NHK pitch accent segments matching the book's overline notation */
  pitch?: PitchSegment[];
  /** Vietnamese meaning from the book */
  meaningVi: string;
  /** Optional part-of-speech or usage note from the book, e.g. '(danh từ)', '(~さん)' */
  noteVi?: string;
}

export interface VocabBlock {
  audioId?: string;
  /** `言葉` (Từ vựng) */
  words: VocabItem[];
  /** `表現` (Cách diễn đạt / Biểu hiện) */
  expressions?: VocabItem[];
}

export interface DialogueLine {
  speaker: string;
  textJa: RubyText;
  translationVi?: string;
}

export interface GrammarExample {
  ja: RubyText;
  vi: string;
  noteVi?: string;
}

export interface GrammarPoint {
  id: string;
  /** Circled number matching book: '①', '②', ... */
  number: string;
  /** Exact pattern heading from book, e.g. '(N1は) N2 です' */
  pattern: RubyText;
  /** Vietnamese meaning summary of the pattern */
  meaningVi: string;
  /** Situation description (`Bối cảnh` / `場面`) */
  situationVi?: string;
  /** Cropped dialogue panel image from book under `/images/chXX/...` */
  dialogueImage?: string;
  dialogueImageAlt?: string;
  /** Dialogue transcript accompanying the cropped illustration */
  dialogueLines?: DialogueLine[];
  /** Audio track ID for the situation dialogue (e.g. '1-2') */
  audioId?: string;
  /** Structured explanation paragraphs matching the textbook */
  explanationVi: string[];
  /** Formula / formation box if shown in the book */
  formation?: string[];
  /** Numbered/bulleted example sentences from the book */
  examples: GrammarExample[];
  /** `Lưu ý` / `Chú ý` boxes from the book */
  notesVi?: string[];
  /** Inline `練習` exercises immediately following this grammar point */
  exercises: Exercise[];
}

export interface SupplementSection {
  id: string;
  titleJa: string;
  titleVi: string;
  paragraphsVi?: string[];
  items?: Array<{
    headingJa?: RubyText;
    headingVi?: string;
    contentJa?: RubyText;
    contentVi: string;
  }>;
  table?: {
    headers: string[];
    rows: string[][];
  };
  image?: string;
  imageAlt?: string;
}

export interface PartSection {
  /** Matches `TocSection.id`, e.g. 'ch01-a' */
  id: string;
  /** 'A' | 'B' | 'C' | 'D' */
  partLetter: 'A' | 'B' | 'C' | 'D';
  code: string;
  titleJa: RubyText;
  titleVi: string;
  /** `目標` (Mục tiêu) */
  goalsVi: string[];
  /** `文型` overview sentences shown at the start of the Part */
  keyPatterns: Array<{
    ja: RubyText;
    vi?: string;
  }>;
  vocab: VocabBlock;
  grammarPoints: GrammarPoint[];
  supplements?: SupplementSection[];
  /** `基本練習` (Luyện tập căn bản) */
  basicExercises: Exercise[];
}

export interface KanjiVocabExample {
  wordJa: RubyText;
  reading: string;
  meaningVi: string;
}

export interface KanjiEntry {
  id: string;
  char: string;
  /** Hán Việt in uppercase, or '---' for kokuji like 畑 */
  hanViet: string;
  meaningVi: string;
  kun: string[];
  on: string[];
  /** Cropped stroke-order strip from book under `/images/chXX/...` */
  strokeOrderImage?: string;
  strokeCount?: number;
  mnemonicVi?: string;
  examples: KanjiVocabExample[];
}

export interface KanjiGroup {
  /** Exact group number from book, e.g. '1.1', '1.2', '2.1' */
  groupCode: string;
  titleVi?: string;
  entries: KanjiEntry[];
}

export interface KanjiSection {
  id: string;
  titleJa: string;
  titleVi: string;
  groups: KanjiGroup[];
  /** Optional Kanji practice exercises at the end of the Kanji section */
  exercises?: Exercise[];
}

export interface ReadingPassage {
  id: string;
  titleJa?: RubyText;
  titleVi?: string;
  /** Cropped reading visual (e.g., chat message, flyer, memo) from book */
  image?: string;
  imageAlt?: string;
  /** Full Japanese text (so learners can toggle furigana / select words) */
  paragraphsJa: RubyText[];
  /** Optional Vietnamese translation (revealed on demand or after checking) */
  translationVi?: string;
  translationSource?: TranslationSource;
  exercises: Exercise[];
}

export interface ReadingSection {
  id: string;
  titleJa: string;
  titleVi: string;
  passages: ReadingPassage[];
}

export interface ListeningSection {
  id: string;
  titleJa: string;
  titleVi: string;
  exercises: Exercise[];
}

export interface ReviewTestSection {
  id: string;
  titleJa: string;
  titleVi: string;
  exercises: Exercise[];
}

export interface GrammarListItem {
  id: string;
  /** Matches grammar point number '①', '②', ... */
  number: string;
  partCode: string;
  pattern: RubyText;
  /** Official example or reference hint from the book */
  exampleJa?: RubyText;
  meaningVi?: string;
}

export interface GrammarListSection {
  id: string;
  titleJa: string;
  titleVi: string;
  instructionVi: string;
  items: GrammarListItem[];
}

export interface ChapterData {
  id: string;
  number: number;
  volume: BookVolume;
  titleJa: RubyText;
  titleVi: string;
  parts: PartSection[];
  kanji: KanjiSection;
  reading: ReadingSection;
  listening: ListeningSection;
  reviewTest: ReviewTestSection;
  grammarList: GrammarListSection;
}
