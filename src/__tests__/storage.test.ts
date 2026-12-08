import { beforeEach, describe, expect, it } from 'vitest';
import {
  STORAGE_KEY,
  createDefaultProgress,
  exportProgressJson,
  importProgressJson,
  loadProgress,
  recordExerciseResult,
  saveProgress,
  setGrammarNote,
  toggleCompletedSection,
  toggleLearnedKanji,
  toggleLearnedVocab,
  toggleWrongReview,
} from '../lib/storage';

describe('localStorage persistence & JSON export/import', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns default state when localStorage is empty or corrupted', () => {
    expect(loadProgress().showFurigana).toBe(true);
    expect(loadProgress().completedSections).toEqual([]);

    window.localStorage.setItem(STORAGE_KEY, '{not valid json');
    expect(loadProgress().completedSections).toEqual([]);
  });

  it('round-trips progress updates through localStorage and JSON export/import', () => {
    let state = createDefaultProgress();
    state = { ...state, showFurigana: false };
    state = toggleCompletedSection(state, 'ch01-a');
    state = toggleLearnedVocab(state, 'v-ch01-a-1');
    state = toggleLearnedKanji(state, 'k-ichi');
    state = recordExerciseResult(state, 'q-1', false, 'まちがい');
    state = setGrammarNote(state, 'gl-ch01-1', 'Ví dụ: 私は学生です。');
    state = { ...state, lastVisited: { chapterId: 'ch01', sectionId: 'ch01-a' } };

    // Wrong answer automatically adds to wrongReviewIds
    expect(state.wrongReviewIds).toContain('q-1');
    expect(state.exerciseResults['q-1']?.attempts).toBe(1);

    saveProgress(state);
    const loaded = loadProgress();
    expect(loaded.showFurigana).toBe(false);
    expect(loaded.completedSections).toEqual(['ch01-a']);
    expect(loaded.learnedVocabIds).toEqual(['v-ch01-a-1']);
    expect(loaded.learnedKanjiIds).toEqual(['k-ichi']);
    expect(loaded.wrongReviewIds).toEqual(['q-1']);
    expect(loaded.grammarNotes['gl-ch01-1']).toBe('Ví dụ: 私は学生です。');
    expect(loaded.lastVisited).toEqual({ chapterId: 'ch01', sectionId: 'ch01-a' });

    // Export -> Import round-trip
    const exported = exportProgressJson(loaded);
    const imported = importProgressJson(exported);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.data.completedSections).toEqual(['ch01-a']);
      expect(imported.data.grammarNotes['gl-ch01-1']).toBe('Ví dụ: 私は学生です。');
      expect(imported.data.exerciseResults['q-1']?.userAnswer).toBe('まちがい');
    }
  });

  it('supports toggling wrong review bookmarks and clearing empty grammar notes', () => {
    let state = createDefaultProgress();
    state = toggleWrongReview(state, 'q-99');
    expect(state.wrongReviewIds).toEqual(['q-99']);
    state = toggleWrongReview(state, 'q-99');
    expect(state.wrongReviewIds).toEqual([]);

    state = setGrammarNote(state, 'gl-1', 'ghi chú');
    expect(state.grammarNotes['gl-1']).toBe('ghi chú');
    state = setGrammarNote(state, 'gl-1', '   ');
    expect(state.grammarNotes['gl-1']).toBeUndefined();
  });

  it('rejects invalid JSON or wrong schema on import', () => {
    expect(importProgressJson('not json').ok).toBe(false);
    expect(importProgressJson('{"version": 2}').ok).toBe(false);
    expect(
      importProgressJson(
        JSON.stringify({
          version: 1,
          showFurigana: 'yes',
          completedSections: [],
          exerciseResults: {},
          wrongReviewIds: [],
          learnedVocabIds: [],
          learnedKanjiIds: [],
          grammarNotes: {},
        }),
      ).ok,
    ).toBe(false);
  });
});
