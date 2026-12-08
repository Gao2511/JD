export const STORAGE_KEY = 'gungun-n5-progress-v1';

export interface StoredExerciseResult {
  isCorrect: boolean;
  userAnswer: string | string[] | Record<string, string>;
  attempts: number;
  updatedAt: string;
}

export interface ProgressState {
  version: 1;
  updatedAt: string;
  showFurigana: boolean;
  completedSections: string[];
  exerciseResults: Record<string, StoredExerciseResult>;
  wrongReviewIds: string[];
  learnedVocabIds: string[];
  learnedKanjiIds: string[];
  grammarNotes: Record<string, string>;
  lastVisited?: {
    chapterId: string;
    sectionId: string;
  };
}

export type ImportResult =
  | { ok: true; data: ProgressState }
  | { ok: false; error: string };

export function createDefaultProgress(): ProgressState {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    showFurigana: true,
    completedSections: [],
    exerciseResults: {},
    wrongReviewIds: [],
    learnedVocabIds: [],
    learnedKanjiIds: [],
    grammarNotes: {},
  };
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validateExerciseResults(
  raw: unknown,
): Record<string, StoredExerciseResult> | null {
  if (!isPlainObject(raw)) return null;
  const cleaned: Record<string, StoredExerciseResult> = {};
  for (const [key, val] of Object.entries(raw)) {
    if (!isPlainObject(val)) return null;
    if (typeof val.isCorrect !== 'boolean') return null;
    if (typeof val.attempts !== 'number' || !Number.isFinite(val.attempts)) {
      return null;
    }
    if (typeof val.updatedAt !== 'string') return null;
    const ua = val.userAnswer;
    const validUa =
      typeof ua === 'string' ||
      isStringArray(ua) ||
      (isPlainObject(ua) && Object.values(ua).every((v) => typeof v === 'string'));
    if (!validUa) return null;
    cleaned[key] = {
      isCorrect: val.isCorrect,
      userAnswer: ua as StoredExerciseResult['userAnswer'],
      attempts: val.attempts,
      updatedAt: val.updatedAt,
    };
  }
  return cleaned;
}

function validateStringRecord(raw: unknown): Record<string, string> | null {
  if (!isPlainObject(raw)) return null;
  const cleaned: Record<string, string> = {};
  for (const [key, val] of Object.entries(raw)) {
    if (typeof val !== 'string') return null;
    cleaned[key] = val;
  }
  return cleaned;
}

export function validateProgressState(raw: unknown): ImportResult {
  if (!isPlainObject(raw)) {
    return { ok: false, error: 'Tệp sao lưu không phải đối tượng JSON hợp lệ.' };
  }
  if (raw.version !== 1) {
    return {
      ok: false,
      error: `Phiên bản sao lưu không được hỗ trợ (cần version: 1).`,
    };
  }
  if (typeof raw.showFurigana !== 'boolean') {
    return { ok: false, error: 'Thiếu hoặc sai trường showFurigana.' };
  }
  if (
    !isStringArray(raw.completedSections) ||
    !isStringArray(raw.wrongReviewIds) ||
    !isStringArray(raw.learnedVocabIds) ||
    !isStringArray(raw.learnedKanjiIds)
  ) {
    return { ok: false, error: 'Danh sách tiến độ không đúng định dạng.' };
  }

  const exerciseResults = validateExerciseResults(raw.exerciseResults);
  if (!exerciseResults) {
    return { ok: false, error: 'Dữ liệu kết quả bài tập không hợp lệ.' };
  }

  const grammarNotes = validateStringRecord(raw.grammarNotes);
  if (!grammarNotes) {
    return { ok: false, error: 'Dữ liệu ghi chú ngữ pháp không hợp lệ.' };
  }

  let lastVisited: ProgressState['lastVisited'];
  if (raw.lastVisited !== undefined) {
    if (
      !isPlainObject(raw.lastVisited) ||
      typeof raw.lastVisited.chapterId !== 'string' ||
      typeof raw.lastVisited.sectionId !== 'string'
    ) {
      return { ok: false, error: 'Trường lastVisited không hợp lệ.' };
    }
    lastVisited = {
      chapterId: raw.lastVisited.chapterId,
      sectionId: raw.lastVisited.sectionId,
    };
  }

  return {
    ok: true,
    data: {
      version: 1,
      updatedAt:
        typeof raw.updatedAt === 'string'
          ? raw.updatedAt
          : new Date().toISOString(),
      showFurigana: raw.showFurigana,
      completedSections: Array.from(new Set(raw.completedSections)),
      exerciseResults,
      wrongReviewIds: Array.from(new Set(raw.wrongReviewIds)),
      learnedVocabIds: Array.from(new Set(raw.learnedVocabIds)),
      learnedKanjiIds: Array.from(new Set(raw.learnedKanjiIds)),
      grammarNotes,
      ...(lastVisited ? { lastVisited } : {}),
    },
  };
}

export function loadProgress(storage?: Storage): ProgressState {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return createDefaultProgress();

  try {
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as unknown;
    const validated = validateProgressState(parsed);
    return validated.ok ? validated.data : createDefaultProgress();
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(state: ProgressState, storage?: Storage): void {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return;

  try {
    const payload: ProgressState = {
      ...state,
      updatedAt: new Date().toISOString(),
    };
    store.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota/private-mode errors gracefully
  }
}

export function exportProgressJson(state: ProgressState): string {
  return JSON.stringify(
    {
      ...state,
      updatedAt: state.updatedAt || new Date().toISOString(),
    },
    null,
    2,
  );
}

export function importProgressJson(rawJson: string): ImportResult {
  try {
    const parsed = JSON.parse(rawJson) as unknown;
    return validateProgressState(parsed);
  } catch {
    return { ok: false, error: 'Không thể đọc JSON. Vui lòng kiểm tra lại tệp.' };
  }
}

// Pure state helpers
function toggleId(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export function toggleCompletedSection(
  state: ProgressState,
  sectionId: string,
): ProgressState {
  return {
    ...state,
    completedSections: toggleId(state.completedSections, sectionId),
  };
}

export function toggleLearnedVocab(
  state: ProgressState,
  vocabId: string,
): ProgressState {
  return {
    ...state,
    learnedVocabIds: toggleId(state.learnedVocabIds, vocabId),
  };
}

export function toggleLearnedKanji(
  state: ProgressState,
  kanjiId: string,
): ProgressState {
  return {
    ...state,
    learnedKanjiIds: toggleId(state.learnedKanjiIds, kanjiId),
  };
}

export function toggleWrongReview(
  state: ProgressState,
  questionId: string,
): ProgressState {
  return {
    ...state,
    wrongReviewIds: toggleId(state.wrongReviewIds, questionId),
  };
}

export function recordExerciseResult(
  state: ProgressState,
  questionId: string,
  isCorrect: boolean,
  userAnswer: StoredExerciseResult['userAnswer'],
): ProgressState {
  const prev = state.exerciseResults[questionId];
  const nextWrongIds = isCorrect
    ? state.wrongReviewIds
    : state.wrongReviewIds.includes(questionId)
      ? state.wrongReviewIds
      : [...state.wrongReviewIds, questionId];

  return {
    ...state,
    exerciseResults: {
      ...state.exerciseResults,
      [questionId]: {
        isCorrect,
        userAnswer,
        attempts: (prev?.attempts ?? 0) + 1,
        updatedAt: new Date().toISOString(),
      },
    },
    wrongReviewIds: nextWrongIds,
  };
}

export function setGrammarNote(
  state: ProgressState,
  itemId: string,
  note: string,
): ProgressState {
  const nextNotes = { ...state.grammarNotes };
  if (note.trim() === '') {
    delete nextNotes[itemId];
  } else {
    nextNotes[itemId] = note;
  }
  return {
    ...state,
    grammarNotes: nextNotes,
  };
}
