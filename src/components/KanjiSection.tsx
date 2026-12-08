import { CheckCircle2, Circle } from 'lucide-react';
import type { StoredExerciseResult } from '../lib/storage';
import type { KanjiSection as KanjiSectionType } from '../types/book';
import { ExerciseRunner } from './ExerciseRunner';
import { Furigana } from './Furigana';

interface KanjiSectionProps {
  section: KanjiSectionType;
  learnedKanjiIds: Set<string>;
  onToggleLearnedKanji: (kanjiId: string) => void;
  storedResults: Record<string, StoredExerciseResult>;
  wrongReviewIds: Set<string>;
  onRecordResult: (
    questionId: string,
    isCorrect: boolean,
    userAnswer: StoredExerciseResult['userAnswer'],
  ) => void;
  onToggleWrongReview: (questionId: string) => void;
}

export function KanjiSection({
  section,
  learnedKanjiIds,
  onToggleLearnedKanji,
  storedResults,
  wrongReviewIds,
  onRecordResult,
  onToggleWrongReview,
}: KanjiSectionProps) {
  const allEntries = section.groups.flatMap((g) => g.entries);
  const learnedCount = allEntries.filter((e) => learnedKanjiIds.has(e.id)).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--color-border-default)] pb-3">
        <div>
          <h2 className="text-2xl font-bold text-[var(--color-ink-primary)]">
            <span className="font-ja mr-2 text-[var(--color-brand-primary)]">
              <Furigana text={section.titleJa} />
            </span>
            {section.titleVi}
          </h2>
          <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
            Đã thuộc{' '}
            <span className="font-semibold text-[var(--color-brand-primary)] font-mono-num">
              {learnedCount}/{allEntries.length}
            </span>{' '}
            chữ Hán trong chương này
          </p>
        </div>
      </div>

      {section.groups.map((group) => (
        <section key={group.groupCode} className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="rounded-[var(--radius-sm)] bg-[var(--color-brand-primary)] px-2.5 py-0.5 text-sm font-bold text-[var(--color-ink-inverse)] font-mono-num">
              {group.groupCode}
            </span>
            {group.titleVi && (
              <h3 className="text-base font-semibold text-[var(--color-ink-primary)]">
                {group.titleVi}
              </h3>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {group.entries.map((entry) => {
              const isLearned = learnedKanjiIds.has(entry.id);
              return (
                <article
                  key={entry.id}
                  className={`flex flex-col rounded-[var(--radius-lg)] border p-4 shadow-[var(--shadow-sm)] transition-colors ${
                    isLearned
                      ? 'border-[var(--color-brand-primary-border)] bg-[var(--color-brand-primary-soft)]/35'
                      : 'border-[var(--color-kanji-border)] bg-[var(--color-bg-surface)]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      lang="ja"
                      className="font-ja flex h-20 w-20 shrink-0 items-center justify-center rounded-[var(--radius-lg)] border border-[var(--color-kanji-border)] bg-[var(--color-kanji-bg)] text-5xl font-bold text-[var(--color-ink-primary)]"
                    >
                      {entry.char}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="inline-block rounded-[var(--radius-sm)] bg-[var(--color-kanji-bg)] px-2 py-0.5 text-xs font-bold tracking-wide text-[var(--color-ink-primary)]">
                            Hán Việt: {entry.hanViet}
                          </span>
                          <p className="mt-1 text-sm font-semibold text-[var(--color-ink-primary)]">
                            <Furigana text={entry.meaningVi} />
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleLearnedKanji(entry.id)}
                          aria-pressed={isLearned}
                          aria-label={
                            isLearned
                              ? `Bỏ đánh dấu đã thuộc chữ ${entry.char}`
                              : `Đánh dấu đã thuộc chữ ${entry.char}`
                          }
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary-soft)] cursor-pointer"
                        >
                          {isLearned ? (
                            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <Circle
                              className="h-5 w-5 text-[var(--color-border-strong)]"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </div>

                      <div className="space-y-0.5 text-xs">
                        <div>
                          <span className="font-ja mr-1.5 inline-block rounded bg-[var(--color-grammar-bg)] px-1.5 py-0.5 font-semibold text-[var(--color-grammar-ink)]">
                            訓
                          </span>
                          <span lang="ja" className="font-ja text-[var(--color-ink-primary)]">
                            {entry.kun.length > 0 ? entry.kun.join('・') : '—'}
                          </span>
                        </div>
                        <div>
                          <span className="font-ja mr-1.5 inline-block rounded bg-[var(--color-brand-primary-soft)] px-1.5 py-0.5 font-semibold text-[var(--color-brand-primary)]">
                            音
                          </span>
                          <span lang="ja" className="font-ja text-[var(--color-ink-primary)]">
                            {entry.on.length > 0 ? entry.on.join('・') : '—'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {entry.strokeOrderImage && (
                    <div className="mt-3 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-white p-2">
                      <div className="mb-1 text-[11px] font-medium uppercase tracking-wide text-[var(--color-ink-muted)]">
                        Thứ tự nét viết (từ sách gốc)
                        {entry.strokeCount ? ` • ${entry.strokeCount} nét` : ''}
                      </div>
                      <img
                        src={entry.strokeOrderImage}
                        alt={`Thứ tự nét viết chữ ${entry.char}`}
                        loading="lazy"
                        className="max-h-24 w-auto object-contain"
                      />
                    </div>
                  )}

                  {entry.mnemonicVi && (
                    <p className="mt-2.5 text-xs text-[var(--color-ink-secondary)]">
                      <Furigana text={entry.mnemonicVi} />
                    </p>
                  )}

                  {entry.examples.length > 0 && (
                    <div className="mt-3 border-t border-[var(--color-border-default)] pt-2.5">
                      <div className="mb-1.5 text-xs font-semibold text-[var(--color-ink-secondary)]">
                        Từ ví dụ:
                      </div>
                      <ul className="space-y-1 text-sm">
                        {entry.examples.map((ex, i) => (
                          <li
                            key={i}
                            className="flex flex-wrap items-baseline justify-between gap-2"
                          >
                            <div>
                              <Furigana text={ex.wordJa} className="font-medium" />
                              <span
                                lang="ja"
                                className="font-ja ml-1.5 text-xs text-[var(--color-ink-muted)]"
                              >
                                ({ex.reading})
                              </span>
                            </div>
                            <span className="text-xs text-[var(--color-ink-secondary)]">
                              <Furigana text={ex.meaningVi} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}

      {section.exercises && section.exercises.length > 0 && (
        <div className="space-y-4 pt-2">
          {section.exercises.map((ex) => (
            <ExerciseRunner
              key={ex.id}
              exercise={ex}
              storedResults={storedResults}
              wrongReviewIds={wrongReviewIds}
              onRecordResult={onRecordResult}
              onToggleWrongReview={onToggleWrongReview}
            />
          ))}
        </div>
      )}
    </div>
  );
}
