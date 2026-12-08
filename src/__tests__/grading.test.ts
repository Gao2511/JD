import { describe, expect, it } from 'vitest';
import { ensureFurigana } from '../lib/furiganaFallback';
import {
  formatRubyInline,
  gradeFillBlank,
  gradeMatching,
  gradeMultipleChoice,
  gradeQuestion,
  gradeTextInput,
  normalizeJapaneseAnswer,
  parseRubyText,
  rubyToKanaReading,
  stripRubyAnnotations,
} from '../lib/grading';
import type { ExerciseQuestion } from '../types/book';

describe('RubyText parsing & Japanese normalization', () => {
  it('parses kanji, digits, katakana, and preserves preceding hiragana', () => {
    const tokens = parseRubyText('お父[とう]さんは ３時[さんじ]に 来[き]ます。');
    expect(tokens).toEqual([
      { base: 'お' },
      { base: '父', reading: 'とう' },
      { base: 'さんは ' },
      { base: '３時', reading: 'さんじ' },
      { base: 'に ' },
      { base: '来', reading: 'き' },
      { base: 'ます。' },
    ]);
    expect(stripRubyAnnotations('私[わたし]は 学生[がくせい]です。')).toBe(
      '私は 学生です。',
    );
    expect(rubyToKanaReading('私[わたし]は 学生[がくせい]です。')).toBe(
      'わたしは がくせいです。',
    );
    expect(formatRubyInline('田中[たなか]さん', true)).toBe('田中(たなか)さん');
    expect(formatRubyInline('田中[たなか]さん', false)).toBe('田中さん');
  });

  it('adds fallback furigana to bare Kanji while preserving explicit ruby and Vietnamese text', () => {
    expect(ensureFurigana('A: あれは 田中さんですか。(Kia là anh Tanaka phải không?)')).toBe(
      'A: あれは 田中[たなか]さんですか。(Kia là anh Tanaka phải không?)',
    );
    expect(ensureFurigana('基本練習・読む練習・辞書形')).toBe(
      '基本練習[きほんれんしゅう]・読[よ]む練習[れんしゅう]・辞書形[じしょけい]',
    );
    expect(ensureFurigana('私[わたくし]は 学生[がくせい]です。')).toBe(
      '私[わたくし]は 学生[がくせい]です。',
    );
    expect(ensureFurigana('Chọn đáp án đúng bên dưới.')).toBe(
      'Chọn đáp án đúng bên dưới.',
    );
    expect(formatRubyInline('田中さんは 銀行員です。', true)).toBe(
      '田中(たなか)さんは 銀行員(ぎんこういん)です。',
    );
  });

  it('normalizes full-width/half-width digits, spaces, and trailing punctuation', () => {
    expect(normalizeJapaneseAnswer('　１００円 です。 ')).toBe('100円です');
    expect(normalizeJapaneseAnswer('100円です.')).toBe('100円です');
    expect(normalizeJapaneseAnswer('これは 何ですか？')).toBe('これは何ですか');
    expect(normalizeJapaneseAnswer('これは何ですか?')).toBe('これは何ですか');
    expect(normalizeJapaneseAnswer('すごい！！')).toBe('すごい');
    expect(normalizeJapaneseAnswer('ＴＯＭＯＴＡの 社員です。')).toBe(
      'tomotaの社員です',
    );
  });
});

describe('gradeTextInput', () => {
  const sampleQ: ExerciseQuestion = {
    id: 'ch01-1b-q1',
    numberLabel: '1',
    promptJa: 'ミラーさんは 日本人[にほんじん]ですか。',
    canonicalAnswer: 'いいえ、日本人[にほんじん]じゃないです。',
    acceptedAnswers: ['いいえ、にほんじんじゃないです'],
    translationVi: 'Không, không phải người Nhật.',
    translationSource: 'assistant',
    explanationVi: 'Phủ định danh từ dùng じゃないです / じゃありません / ではありません.',
  };

  it('accepts exact, kana-only, space-variant, and punctuation-omitted answers', () => {
    expect(gradeTextInput('いいえ、日本人じゃないです', sampleQ).isCorrect).toBe(true);
    expect(gradeTextInput('いいえ、　にほんじん　じゃないです。', sampleQ).isCorrect).toBe(
      true,
    );
  });

  it('accepts equivalent polite negative endings from the textbook', () => {
    expect(gradeTextInput('いいえ、日本人じゃありません。', sampleQ).isCorrect).toBe(true);
    expect(gradeTextInput('いいえ、日本人ではありません', sampleQ).isCorrect).toBe(true);
    expect(gradeTextInput('いいえ、にほんじんではありません', sampleQ).isCorrect).toBe(
      true,
    );
  });

  it('returns wrong-answer feedback with canonical answer, Vietnamese translation, and assistant badge metadata', () => {
    const res = gradeTextInput('はい、日本人です。', sampleQ);
    expect(res.isCorrect).toBe(false);
    expect(res.canonicalAnswer).toBe('いいえ、日本人[にほんじん]じゃないです。');
    expect(res.translationVi).toBe('Không, không phải người Nhật.');
    expect(res.translationSource).toBe('assistant');
    expect(res.explanationVi).toContain('じゃないです');
  });

  it('supports past-negative equivalent endings', () => {
    const pastQ: ExerciseQuestion = {
      id: 'ch02-2a-q1',
      numberLabel: '1',
      canonicalAnswer: '昨日[きのう]は 休[やす]みじゃなかったです。',
      translationVi: 'Hôm qua không phải ngày nghỉ.',
      translationSource: 'book',
    };
    expect(gradeTextInput('きのうはやすみじゃありませんでした', pastQ).isCorrect).toBe(
      true,
    );
    expect(gradeTextInput('昨日は休みではありませんでした。', pastQ).isCorrect).toBe(
      true,
    );
  });
});

describe('gradeMultipleChoice, gradeFillBlank, gradeMatching & gradeQuestion', () => {
  it('grades multiple_choice by option id or label and preserves listening script metadata', () => {
    const mcQ: ExerciseQuestion = {
      id: 'ch01-listen-1',
      numberLabel: '1',
      options: [
        { id: 'a', label: 'ベトナム人[じん]' },
        { id: 'b', label: '日本人[にほんじん]' },
      ],
      canonicalAnswer: 'a',
      translationVi: 'Người Việt Nam.',
      translationSource: 'book',
      scriptJa: 'A: マイさんは ベトナム人[じん]ですか。 B: はい、そうです。',
      scriptVi: 'A: Mai là người Việt Nam à? B: Vâng, đúng vậy.',
    };

    expect(gradeMultipleChoice('a', mcQ).isCorrect).toBe(true);
    const wrong = gradeMultipleChoice('b', mcQ);
    expect(wrong.isCorrect).toBe(false);
    expect(wrong.translationSource).toBe('book');
    expect(wrong.scriptJa).toContain('ベトナム人');
    expect(wrong.scriptVi).toContain('người Việt Nam');
  });

  it('grades single and multi-blank fill_blank exercises', () => {
    const multiBlankQ: ExerciseQuestion = {
      id: 'ch01-1b-fb1',
      numberLabel: '2',
      blankHints: ['từ', 'đến'],
      canonicalAnswer: 'から、まで',
      acceptedAnswers: ['から / まで'],
      translationVi: 'Từ 9 giờ đến 5 giờ.',
      translationSource: 'assistant',
    };

    expect(gradeFillBlank(['から', 'まで'], multiBlankQ).isCorrect).toBe(true);
    expect(gradeFillBlank(['まで', 'から'], multiBlankQ).isCorrect).toBe(false);
  });

  it('grades matching exercises with per-pair feedback', () => {
    const matchQ: ExerciseQuestion = {
      id: 'ch01-match-1',
      numberLabel: '1',
      matchingPairs: [
        { id: 'p1', leftJa: 'はじめまして', rightId: 'B', rightJa: 'よろしくお願[ねが]いします' },
        { id: 'p2', leftJa: 'いくらですか', rightId: 'A', rightJa: '５００円[えん]です' },
      ],
      canonicalAnswer: '1-B, 2-A',
      translationVi: 'Nối câu chào hỏi và hỏi giá.',
      translationSource: 'assistant',
    };

    const ok = gradeMatching({ p1: 'B', p2: 'A' }, matchQ);
    expect(ok.isCorrect).toBe(true);
    expect(ok.pairResults).toEqual({ p1: true, p2: true });

    const partial = gradeMatching({ p1: 'A', p2: 'A' }, matchQ);
    expect(partial.isCorrect).toBe(false);
    expect(partial.pairResults).toEqual({ p1: false, p2: true });
  });

  it('treats open_note as saved without forcing wrong marks', () => {
    const openQ: ExerciseQuestion = {
      id: 'ch01-open-1',
      numberLabel: '1',
      canonicalAnswer: '私[わたし]は ミンです。',
      translationVi: 'Tôi là Minh (câu mẫu).',
      translationSource: 'assistant',
    };
    const res = gradeQuestion('open_note', '私は ランです。', openQ);
    expect(res.isCorrect).toBe(true);
    expect(res.canonicalAnswer).toBe('私[わたし]は ミンです。');
  });
});
