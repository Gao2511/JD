import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Lightbulb,
  Sparkles,
  Target,
} from 'lucide-react';
import type { StoredExerciseResult } from '../lib/storage';
import type {
  ChapterData,
  GrammarPoint,
  PartSection,
  ReadingPassage,
  SupplementSection,
  TocChapter,
} from '../types/book';
import { AudioPlayer } from './AudioPlayer';
import { ExerciseRunner } from './ExerciseRunner';
import { Furigana } from './Furigana';
import { KanjiSection } from './KanjiSection';
import { VocabTable } from './VocabTable';

interface ChapterViewProps {
  chapter: ChapterData;
  tocChapter: TocChapter;
  activeSectionId: string;
  completedSections: Set<string>;
  learnedVocabIds: Set<string>;
  learnedKanjiIds: Set<string>;
  storedResults: Record<string, StoredExerciseResult>;
  wrongReviewIds: Set<string>;
  grammarNotes: Record<string, string>;
  onSelectSection: (sectionId: string) => void;
  onToggleComplete: (sectionId: string) => void;
  onToggleLearnedVocab: (vocabId: string) => void;
  onToggleLearnedKanji: (kanjiId: string) => void;
  onRecordResult: (
    questionId: string,
    isCorrect: boolean,
    userAnswer: StoredExerciseResult['userAnswer'],
  ) => void;
  onToggleWrongReview: (questionId: string) => void;
  onSetGrammarNote: (itemId: string, note: string) => void;
}

function GrammarPointCard({
  gp,
  storedResults,
  wrongReviewIds,
  onRecordResult,
  onToggleWrongReview,
}: {
  gp: GrammarPoint;
  storedResults: Record<string, StoredExerciseResult>;
  wrongReviewIds: Set<string>;
  onRecordResult: ChapterViewProps['onRecordResult'];
  onToggleWrongReview: ChapterViewProps['onToggleWrongReview'];
}) {
  return (
    <article className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-sm)]">
      {/* Pattern Header */}
      <div className="rounded-[var(--radius-md)] border border-[var(--color-grammar-border)] bg-[var(--color-grammar-bg)] p-4">
        <div className="flex items-start gap-3">
          <span className="font-ja inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-grammar-ink)] text-base font-bold text-[var(--color-ink-inverse)]">
            {gp.number}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-[var(--color-ink-primary)]">
              <Furigana text={gp.pattern} />
            </h3>
            <p className="mt-0.5 text-sm font-medium text-[var(--color-grammar-ink)]">
              <Furigana text={gp.meaningVi} />
            </p>
          </div>
        </div>
      </div>

      {/* Situation & Dialogue Illustration + Audio */}
      {(gp.situationVi || gp.dialogueImage || gp.audioId || (gp.dialogueLines && gp.dialogueLines.length > 0)) && (
        <div className="space-y-3 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] p-4">
          {gp.situationVi && (
            <p className="text-sm font-medium text-[var(--color-ink-secondary)]">
              <span className="font-semibold text-[var(--color-brand-primary)]">Bối cảnh: </span>
              {gp.situationVi}
            </p>
          )}

          {gp.dialogueImage && (
            <figure className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-white p-2">
              <img
                src={gp.dialogueImage}
                alt={gp.dialogueImageAlt ?? `Tranh tình huống ${gp.number}`}
                loading="lazy"
                className="mx-auto max-h-96 w-auto object-contain"
              />
            </figure>
          )}

          {gp.audioId && <AudioPlayer audioId={gp.audioId} />}

          {gp.dialogueLines && gp.dialogueLines.length > 0 && (
            <div className="space-y-1.5 rounded-[var(--radius-md)] bg-[var(--color-bg-surface)] p-3 text-sm border border-[var(--color-border-default)]">
              {gp.dialogueLines.map((line, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="flex gap-2">
                    <span className="shrink-0 font-semibold text-[var(--color-brand-primary)]">
                      <Furigana text={line.speaker} />:
                    </span>
                    <Furigana text={line.textJa} />
                  </div>
                  {line.translationVi && (
                    <p className="pl-4 text-xs text-[var(--color-ink-secondary)]">
                      {line.translationVi}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Formation */}
      {gp.formation && gp.formation.length > 0 && (
        <div className="rounded-[var(--radius-md)] border border-[var(--color-brand-primary-border)] bg-[var(--color-brand-primary-soft)]/50 px-4 py-3">
          <div className="mb-1 text-xs font-bold uppercase tracking-wide text-[var(--color-brand-primary)]">
            Cấu trúc / Cách kết hợp
          </div>
          <ul className="space-y-1 font-ja text-sm font-semibold text-[var(--color-ink-primary)]">
            {gp.formation.map((f, i) => (
              <li key={i}>
                <Furigana text={f} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Explanation */}
      {gp.explanationVi.length > 0 && (
        <div className="space-y-2 text-sm text-[var(--color-ink-primary)]">
          {gp.explanationVi.map((para, i) => (
            <p key={i}>
              <Furigana text={para} />
            </p>
          ))}
        </div>
      )}

      {/* Examples */}
      {gp.examples.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wide text-[var(--color-ink-secondary)]">
            Ví dụ (<Furigana text="例文" />)
          </h4>
          <ul className="divide-y divide-[var(--color-border-default)] rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)]">
            {gp.examples.map((ex, i) => (
              <li key={i} className="space-y-0.5 px-4 py-2.5">
                <div className="text-base font-medium text-[var(--color-ink-primary)]">
                  <Furigana text={ex.ja} />
                </div>
                <p className="text-sm text-[var(--color-ink-secondary)]">{ex.vi}</p>
                {ex.noteVi && (
                  <p className="text-xs text-[var(--color-ink-muted)]">{ex.noteVi}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Notes */}
      {gp.notesVi && gp.notesVi.length > 0 && (
        <div className="rounded-[var(--radius-md)] border border-[var(--color-grammar-border)] bg-[var(--color-grammar-bg)]/60 p-3.5 text-sm">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--color-grammar-ink)]">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            Lưu ý
          </div>
          <ul className="list-disc space-y-1 pl-4 text-[var(--color-ink-primary)]">
            {gp.notesVi.map((note, i) => (
              <li key={i}>
                <Furigana text={note} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Inline 練習 Exercises */}
      {gp.exercises.length > 0 && (
        <div className="space-y-3 pt-1">
          {gp.exercises.map((ex) => (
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
    </article>
  );
}

function SupplementCard({ sup }: { sup: SupplementSection }) {
  return (
    <section className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--color-grammar-border)] bg-[var(--color-grammar-bg)]/40 p-5">
      <div className="flex items-baseline gap-2">
        <span className="font-ja rounded-[var(--radius-sm)] bg-[var(--color-grammar-ink)] px-2 py-0.5 text-xs font-bold text-[var(--color-ink-inverse)]">
          <Furigana text={sup.titleJa} />
        </span>
        <h3 className="text-lg font-bold text-[var(--color-ink-primary)]">
          {sup.titleVi}
        </h3>
      </div>

      {sup.paragraphsVi?.map((p, i) => (
        <p key={i} className="text-sm text-[var(--color-ink-primary)]">
          <Furigana text={p} />
        </p>
      ))}

      {sup.items && sup.items.length > 0 && (
        <ul className="space-y-2 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4 text-sm">
          {sup.items.map((item, i) => (
            <li key={i} className="space-y-0.5">
              {(item.headingJa || item.headingVi) && (
                <div className="font-semibold text-[var(--color-brand-primary)]">
                  {item.headingJa && <Furigana text={item.headingJa} className="mr-2" />}
                  {item.headingVi && <Furigana text={item.headingVi} />}
                </div>
              )}
              {item.contentJa && (
                <div>
                  <Furigana text={item.contentJa} />
                </div>
              )}
              <p className="text-[var(--color-ink-secondary)]">
                <Furigana text={item.contentVi} />
              </p>
            </li>
          ))}
        </ul>
      )}

      {sup.table && (
        <div className="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border-default)] bg-[var(--color-bg-subtle)] text-xs font-semibold text-[var(--color-ink-secondary)]">
                {sup.table.headers.map((h, i) => (
                  <th key={i} className="px-3 py-2">
                    <Furigana text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-default)]">
              {sup.table.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2">
                      <Furigana text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {sup.image && (
        <figure className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-white p-2">
          <img
            src={sup.image}
            alt={sup.imageAlt ?? sup.titleVi}
            loading="lazy"
            className="mx-auto max-h-80 w-auto object-contain"
          />
        </figure>
      )}
    </section>
  );
}

function PartView({
  part,
  learnedVocabIds,
  onToggleLearnedVocab,
  storedResults,
  wrongReviewIds,
  onRecordResult,
  onToggleWrongReview,
}: {
  part: PartSection;
  learnedVocabIds: Set<string>;
  onToggleLearnedVocab: (vocabId: string) => void;
  storedResults: Record<string, StoredExerciseResult>;
  wrongReviewIds: Set<string>;
  onRecordResult: ChapterViewProps['onRecordResult'];
  onToggleWrongReview: ChapterViewProps['onToggleWrongReview'];
}) {
  return (
    <div className="space-y-8">
      {/* Goals & Key Patterns (目標 & 文型) */}
      <section className="rounded-[var(--radius-lg)] border border-[var(--color-brand-primary-border)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-sm)]">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="rounded-[var(--radius-sm)] bg-[var(--color-brand-primary)] px-2.5 py-0.5 text-sm font-bold text-[var(--color-ink-inverse)] font-mono-num">
            {part.code}
          </span>
          <h2 className="text-xl font-bold text-[var(--color-ink-primary)] sm:text-2xl">
            <Furigana text={part.titleJa} />
          </h2>
        </div>
        <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">{part.titleVi}</p>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {part.goalsVi.length > 0 && (
            <div className="rounded-[var(--radius-md)] bg-[var(--color-brand-primary-soft)]/60 p-4">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--color-brand-primary)]">
                <Target className="h-4 w-4" aria-hidden="true" />
                <Furigana text="目標" /> — Mục tiêu bài học
              </div>
              <ul className="list-disc space-y-1 pl-4 text-sm text-[var(--color-ink-primary)]">
                {part.goalsVi.map((g, i) => (
                  <li key={i}>
                    <Furigana text={g} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {part.keyPatterns.length > 0 && (
            <div className="rounded-[var(--radius-md)] border border-[var(--color-grammar-border)] bg-[var(--color-grammar-bg)]/60 p-4">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--color-grammar-ink)]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <Furigana text="文型" /> — Mẫu câu chính
              </div>
              <ul className="space-y-1.5 text-sm">
                {part.keyPatterns.map((kp, i) => (
                  <li key={i}>
                    <div className="font-medium text-[var(--color-ink-primary)]">
                      <Furigana text={kp.ja} />
                    </div>
                    {kp.vi && (
                      <div className="text-xs text-[var(--color-ink-secondary)]">
                        {kp.vi}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Vocabulary (語彙) */}
      <VocabTable
        vocab={part.vocab}
        learnedIds={learnedVocabIds}
        onToggleLearned={onToggleLearnedVocab}
      />

      {/* Grammar Points ① ② ③… */}
      {part.grammarPoints.length > 0 && (
        <section className="space-y-5">
          <h3 className="text-lg font-bold text-[var(--color-ink-primary)]">
            <span className="font-ja mr-2 text-[var(--color-brand-primary)]">
              <Furigana text="文型" />
            </span>
            Ngữ pháp trọng tâm
          </h3>
          {part.grammarPoints.map((gp) => (
            <GrammarPointCard
              key={gp.id}
              gp={gp}
              storedResults={storedResults}
              wrongReviewIds={wrongReviewIds}
              onRecordResult={onRecordResult}
              onToggleWrongReview={onToggleWrongReview}
            />
          ))}
        </section>
      )}

      {/* Supplements (補足) */}
      {part.supplements && part.supplements.length > 0 && (
        <div className="space-y-4">
          {part.supplements.map((sup) => (
            <SupplementCard key={sup.id} sup={sup} />
          ))}
        </div>
      )}

      {/* Basic Practice (基本練習) */}
      {part.basicExercises.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-[var(--color-ink-primary)]">
            <span className="font-ja mr-2 text-[var(--color-brand-primary)]">
              <Furigana text="基本練習" />
            </span>
            Luyện tập căn bản
          </h3>
          {part.basicExercises.map((ex) => (
            <ExerciseRunner
              key={ex.id}
              exercise={ex}
              storedResults={storedResults}
              wrongReviewIds={wrongReviewIds}
              onRecordResult={onRecordResult}
              onToggleWrongReview={onToggleWrongReview}
            />
          ))}
        </section>
      )}
    </div>
  );
}

function ReadingPassageCard({
  passage,
  storedResults,
  wrongReviewIds,
  onRecordResult,
  onToggleWrongReview,
}: {
  passage: ReadingPassage;
  storedResults: Record<string, StoredExerciseResult>;
  wrongReviewIds: Set<string>;
  onRecordResult: ChapterViewProps['onRecordResult'];
  onToggleWrongReview: ChapterViewProps['onToggleWrongReview'];
}) {
  const [showTranslation, setShowTranslation] = useState(false);

  return (
    <article className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-sm)]">
      {(passage.titleJa || passage.titleVi) && (
        <div>
          {passage.titleJa && (
            <h3 className="text-lg font-bold text-[var(--color-brand-primary)]">
              <Furigana text={passage.titleJa} />
            </h3>
          )}
          {passage.titleVi && (
            <p className="text-sm text-[var(--color-ink-secondary)]">{passage.titleVi}</p>
          )}
        </div>
      )}

      {passage.image && (
        <figure className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-white p-2">
          <img
            src={passage.image}
            alt={passage.imageAlt ?? 'Hình minh họa bài đọc'}
            loading="lazy"
            className="mx-auto max-h-96 w-auto object-contain"
          />
        </figure>
      )}

      <div className="space-y-2.5 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] p-4 text-base leading-relaxed">
        {passage.paragraphsJa.map((p, idx) => (
          <p key={idx}>
            <Furigana text={p} />
          </p>
        ))}
      </div>

      {passage.translationVi && (
        <div>
          <button
            type="button"
            onClick={() => setShowTranslation((prev) => !prev)}
            aria-expanded={showTranslation}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)] px-3.5 py-2 text-sm font-medium text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)] cursor-pointer"
          >
            {showTranslation ? (
              <>
                <EyeOff className="h-4 w-4" aria-hidden="true" />
                Ẩn bản dịch bài đọc
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" aria-hidden="true" />
                Xem bản dịch tiếng Việt
              </>
            )}
          </button>

          {showTranslation && (
            <div className="mt-2.5 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-subtle)] p-4 text-sm text-[var(--color-ink-primary)]">
              <div className="mb-1.5 flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wide text-[var(--color-ink-secondary)]">
                  Bản dịch tiếng Việt
                </span>
                {passage.translationSource === 'assistant' && (
                  <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-assist-border)] bg-[var(--color-assist-bg)] px-2 py-0.5 text-xs font-medium text-[var(--color-assist-ink)]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Dịch hỗ trợ
                  </span>
                )}
              </div>
              <p className="whitespace-pre-line">{passage.translationVi}</p>
            </div>
          )}
        </div>
      )}

      {passage.exercises.map((ex) => (
        <ExerciseRunner
          key={ex.id}
          exercise={ex}
          storedResults={storedResults}
          wrongReviewIds={wrongReviewIds}
          onRecordResult={onRecordResult}
          onToggleWrongReview={onToggleWrongReview}
        />
      ))}
    </article>
  );
}

export function ChapterView({
  chapter,
  tocChapter,
  activeSectionId,
  completedSections,
  learnedVocabIds,
  learnedKanjiIds,
  storedResults,
  wrongReviewIds,
  grammarNotes,
  onSelectSection,
  onToggleComplete,
  onToggleLearnedVocab,
  onToggleLearnedKanji,
  onRecordResult,
  onToggleWrongReview,
  onSetGrammarNote,
}: ChapterViewProps) {
  const sectionIdx = tocChapter.sections.findIndex((s) => s.id === activeSectionId);
  const currentTocSection =
    tocChapter.sections[sectionIdx >= 0 ? sectionIdx : 0] ?? tocChapter.sections[0];
  const prevSection = sectionIdx > 0 ? tocChapter.sections[sectionIdx - 1] : undefined;
  const nextSection =
    sectionIdx >= 0 && sectionIdx < tocChapter.sections.length - 1
      ? tocChapter.sections[sectionIdx + 1]
      : undefined;

  const isCompleted = completedSections.has(currentTocSection.id);

  const matchedPart = chapter.parts.find((p) => p.id === currentTocSection.id);

  return (
    <div className="space-y-6">
      {/* Chapter Header + Exact Book Sub-section Navigation */}
      <header className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--color-brand-primary-border)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-sm)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-ja text-sm font-semibold text-[var(--color-brand-primary)]">
              <Furigana text={chapter.titleJa} />
            </p>
            <h1 className="mt-0.5 text-2xl font-bold text-[var(--color-ink-primary)] sm:text-[1.75rem]">
              {chapter.titleVi}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(currentTocSection.id)}
            aria-pressed={isCompleted}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-md)] border px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              isCompleted
                ? 'border-[var(--color-success-border)] bg-[var(--color-success-bg)] text-[var(--color-success)]'
                : 'border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {isCompleted ? 'Đã hoàn thành mục này' : 'Đánh dấu hoàn thành'}
          </button>
        </div>

        <nav aria-label="Các mục trong chương" className="flex flex-wrap gap-1.5">
          {tocChapter.sections.map((sec) => {
            const active = sec.id === currentTocSection.id;
            const done = completedSections.has(sec.id);
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onSelectSection(sec.id)}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse)]'
                    : done
                      ? 'border-[var(--color-success-border)] bg-[var(--color-success-bg)]/70 text-[var(--color-success)] hover:bg-[var(--color-success-bg)]'
                      : 'border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]'
                }`}
              >
                <span className="font-ja">
                  <Furigana text={sec.code} />
                </span>
                {done && !active && (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Active Section Content */}
      {matchedPart && (
        <PartView
          key={matchedPart.id}
          part={matchedPart}
          learnedVocabIds={learnedVocabIds}
          onToggleLearnedVocab={onToggleLearnedVocab}
          storedResults={storedResults}
          wrongReviewIds={wrongReviewIds}
          onRecordResult={onRecordResult}
          onToggleWrongReview={onToggleWrongReview}
        />
      )}

      {currentTocSection.kind === 'kanji' && (
        <KanjiSection
          section={chapter.kanji}
          learnedKanjiIds={learnedKanjiIds}
          onToggleLearnedKanji={onToggleLearnedKanji}
          storedResults={storedResults}
          wrongReviewIds={wrongReviewIds}
          onRecordResult={onRecordResult}
          onToggleWrongReview={onToggleWrongReview}
        />
      )}

      {currentTocSection.kind === 'reading' && (
        <div className="space-y-5">
          <div className="border-b border-[var(--color-border-default)] pb-3">
            <h2 className="text-2xl font-bold text-[var(--color-ink-primary)]">
              <span className="font-ja mr-2 text-[var(--color-brand-primary)]">
                <Furigana text={chapter.reading.titleJa} />
              </span>
              {chapter.reading.titleVi}
            </h2>
          </div>
          {chapter.reading.passages.map((p) => (
            <ReadingPassageCard
              key={p.id}
              passage={p}
              storedResults={storedResults}
              wrongReviewIds={wrongReviewIds}
              onRecordResult={onRecordResult}
              onToggleWrongReview={onToggleWrongReview}
            />
          ))}
        </div>
      )}

      {currentTocSection.kind === 'listening' && (
        <div className="space-y-5">
          <div className="border-b border-[var(--color-border-default)] pb-3">
            <h2 className="text-2xl font-bold text-[var(--color-ink-primary)]">
              <span className="font-ja mr-2 text-[var(--color-brand-primary)]">
                <Furigana text={chapter.listening.titleJa} />
              </span>
              {chapter.listening.titleVi}
            </h2>
          </div>
          {chapter.listening.exercises.map((ex) => (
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

      {currentTocSection.kind === 'review_test' && (
        <div className="space-y-5">
          <div className="border-b border-[var(--color-border-default)] pb-3">
            <h2 className="text-2xl font-bold text-[var(--color-ink-primary)]">
              <span className="font-ja mr-2 text-[var(--color-brand-primary)]">
                <Furigana text={chapter.reviewTest.titleJa} />
              </span>
              {chapter.reviewTest.titleVi}
            </h2>
          </div>
          {chapter.reviewTest.exercises.map((ex) => (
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

      {currentTocSection.kind === 'grammar_list' && (
        <div className="space-y-5">
          <div className="border-b border-[var(--color-border-default)] pb-3">
            <h2 className="text-2xl font-bold text-[var(--color-ink-primary)]">
              <span className="font-ja mr-2 text-[var(--color-brand-primary)]">
                <Furigana text={chapter.grammarList.titleJa} />
              </span>
              {chapter.grammarList.titleVi}
            </h2>
            <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
              {chapter.grammarList.instructionVi}
            </p>
          </div>

          <div className="space-y-3">
            {chapter.grammarList.items.map((item) => (
              <article
                key={item.id}
                className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4 shadow-[var(--shadow-sm)]"
              >
                <div className="flex flex-wrap items-start gap-2.5">
                  <span className="font-ja inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-primary)] text-sm font-bold text-[var(--color-ink-inverse)]">
                    {item.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="rounded bg-[var(--color-bg-subtle)] px-2 py-0.5 text-xs font-semibold text-[var(--color-ink-secondary)] font-mono-num">
                        {item.partCode}
                      </span>
                      <h3 className="text-base font-bold text-[var(--color-ink-primary)]">
                        <Furigana text={item.pattern} />
                      </h3>
                    </div>
                    {item.meaningVi && (
                      <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
                        <Furigana text={item.meaningVi} />
                      </p>
                    )}
                    {item.exampleJa && (
                      <p className="mt-1 text-sm text-[var(--color-ink-primary)]">
                        <span className="mr-1.5 text-xs font-semibold text-[var(--color-brand-primary)]">
                          <Furigana text="例" />:
                        </span>
                        <Furigana text={item.exampleJa} />
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`glist-note-${item.id}`}
                    className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-secondary)]"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    Ghi chú / Ví dụ tự đặt của bạn (tự động lưu):
                  </label>
                  <textarea
                    id={`glist-note-${item.id}`}
                    rows={2}
                    value={grammarNotes[item.id] ?? ''}
                    onChange={(e) => onSetGrammarNote(item.id, e.target.value)}
                    placeholder="Ghi nghĩa tóm tắt hoặc tự đặt 1 câu ví dụ với mẫu này..."
                    className="font-ja w-full rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)] px-3 py-2 text-sm text-[var(--color-ink-primary)]"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Prev / Next Section Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-default)] pt-5">
        {prevSection ? (
          <button
            type="button"
            onClick={() => onSelectSection(prevSection.id)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-4 py-2 text-sm font-medium text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              Trước: <strong className="font-ja">{prevSection.code}</strong>
            </span>
          </button>
        ) : (
          <span />
        )}

        {nextSection && (
          <button
            type="button"
            onClick={() => onSelectSection(nextSection.id)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-4 py-2 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-[var(--color-brand-primary-hover)] cursor-pointer"
          >
            <span>
              Tiếp theo: <strong className="font-ja">{nextSection.code}</strong>
            </span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </footer>
    </div>
  );
}
