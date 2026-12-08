import { useMemo, useState } from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  Eye,
  HelpCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { formatRubyInline, gradeQuestion, type GradeResult } from '../lib/grading';
import type { StoredExerciseResult } from '../lib/storage';
import type { Exercise, ExerciseQuestion } from '../types/book';
import { AudioPlayer } from './AudioPlayer';
import { Furigana, useShowFurigana } from './Furigana';

interface ExerciseRunnerProps {
  exercise: Exercise;
  storedResults: Record<string, StoredExerciseResult>;
  wrongReviewIds: Set<string>;
  onRecordResult: (
    questionId: string,
    isCorrect: boolean,
    userAnswer: StoredExerciseResult['userAnswer'],
  ) => void;
  onToggleWrongReview: (questionId: string) => void;
}

function getReadableCanonical(question: ExerciseQuestion): string {
  if (question.options && question.options.length > 0) {
    const matched = question.options.find((o) => o.id === question.canonicalAnswer);
    if (matched) {
      return `${matched.id}. ${matched.label}`;
    }
  }
  return question.canonicalAnswer;
}

function FeedbackCard({
  question,
  result,
  revealedOnly,
}: {
  question: ExerciseQuestion;
  result?: GradeResult;
  revealedOnly: boolean;
}) {
  const isCorrect = !revealedOnly && Boolean(result?.isCorrect);
  const canonicalDisplay = getReadableCanonical(question);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`mt-3 rounded-[var(--radius-lg)] border p-4 text-sm ${
        isCorrect
          ? 'border-[var(--color-success-border)] bg-[var(--color-success-bg)]'
          : 'border-[var(--color-error-border)] bg-[var(--color-error-bg)]'
      }`}
    >
      <div className="flex flex-wrap items-center gap-2 font-semibold">
        {isCorrect ? (
          <>
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-[var(--color-success)]"
              aria-hidden="true"
            />
            <span className="text-[var(--color-success)]">Chính xác!</span>
          </>
        ) : revealedOnly ? (
          <>
            <Eye
              className="h-4 w-4 shrink-0 text-[var(--color-error)]"
              aria-hidden="true"
            />
            <span className="text-[var(--color-error)]">Đáp án chuẩn theo sách</span>
          </>
        ) : (
          <>
            <XCircle
              className="h-4 w-4 shrink-0 text-[var(--color-error)]"
              aria-hidden="true"
            />
            <span className="text-[var(--color-error)]">Chưa đúng — Xem đáp án chuẩn</span>
          </>
        )}
      </div>

      <div className="mt-2.5 space-y-2 border-t border-[var(--color-border-default)] pt-2.5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-secondary)]">
            Đáp án chuẩn:
          </span>
          <div className="mt-0.5 text-base font-semibold text-[var(--color-ink-primary)]">
            <Furigana text={canonicalDisplay} />
          </div>
        </div>

        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-secondary)]">
            Dịch nghĩa:
          </span>
          <span className="text-[var(--color-ink-primary)]">
            <Furigana text={question.translationVi} />
          </span>
          {question.translationSource === 'assistant' && (
            <span
              className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-assist-border)] bg-[var(--color-assist-bg)] px-2 py-0.5 text-xs font-medium text-[var(--color-assist-ink)]"
              title="Bản dịch tiếng Việt bổ sung sát nghĩa vì file Đáp án gốc không ghi sẵn câu dịch"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Dịch hỗ trợ
            </span>
          )}
        </div>

        {(question.scriptJa || question.scriptVi) && (
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-3">
            <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-secondary)]">
              Script nghe (Đáp án gốc)
            </div>
            {question.scriptJa && (
              <div className="whitespace-pre-line text-sm text-[var(--color-ink-primary)]">
                <Furigana text={question.scriptJa} />
              </div>
            )}
            {question.scriptVi && (
              <p className="mt-1.5 whitespace-pre-line text-xs text-[var(--color-ink-secondary)]">
                {question.scriptVi}
              </p>
            )}
          </div>
        )}

        {question.explanationVi && (
          <div className="rounded-[var(--radius-md)] border border-[var(--color-grammar-border)] bg-[var(--color-grammar-bg)] px-3 py-2 text-xs text-[var(--color-grammar-ink)]">
            <span className="font-bold">★ Giải thích: </span>
            <Furigana text={question.explanationVi} />
          </div>
        )}
      </div>
    </div>
  );
}

function QuestionCard({
  exercise,
  question,
  stored,
  isBookmarkedWrong,
  onRecordResult,
  onToggleWrongReview,
}: {
  exercise: Exercise;
  question: ExerciseQuestion;
  stored?: StoredExerciseResult;
  isBookmarkedWrong: boolean;
  onRecordResult: ExerciseRunnerProps['onRecordResult'];
  onToggleWrongReview: ExerciseRunnerProps['onToggleWrongReview'];
}) {
  const showFurigana = useShowFurigana();
  const blankCount = Math.max(1, question.blankHints?.length ?? 1);

  const [textVal, setTextVal] = useState<string>(() =>
    typeof stored?.userAnswer === 'string' ? stored.userAnswer : '',
  );
  const [blankVals, setBlankVals] = useState<string[]>(() => {
    if (Array.isArray(stored?.userAnswer)) return stored.userAnswer;
    if (typeof stored?.userAnswer === 'string' && blankCount === 1) {
      return [stored.userAnswer];
    }
    return Array.from({ length: blankCount }, () => '');
  });
  const [selectedOpt, setSelectedOpt] = useState<string>(() =>
    typeof stored?.userAnswer === 'string' ? stored.userAnswer : '',
  );
  const [matchVals, setMatchVals] = useState<Record<string, string>>(() =>
    stored?.userAnswer &&
    typeof stored.userAnswer === 'object' &&
    !Array.isArray(stored.userAnswer)
      ? stored.userAnswer
      : {},
  );
  const [gradeResult, setGradeResult] = useState<GradeResult | null>(null);
  const [revealed, setRevealed] = useState(false);

  // Deterministic ordering of right-hand options for matching exercises
  const rightChoices = useMemo(() => {
    const pairs = question.matchingPairs ?? [];
    return [...pairs].sort((a, b) => a.rightId.localeCompare(b.rightId));
  }, [question.matchingPairs]);

  const handleCheck = () => {
    let payload: StoredExerciseResult['userAnswer'];
    if (exercise.type === 'multiple_choice') {
      payload = selectedOpt;
    } else if (exercise.type === 'fill_blank') {
      payload = blankCount > 1 ? blankVals : (blankVals[0] ?? '');
    } else if (exercise.type === 'matching') {
      payload = matchVals;
    } else {
      payload = textVal;
    }

    const res = gradeQuestion(exercise.type, payload, question);
    setGradeResult(res);
    setRevealed(false);
    onRecordResult(question.id, res.isCorrect, payload);
  };

  const handleReveal = () => {
    setRevealed(true);
    setGradeResult(null);
  };

  const handleReset = () => {
    setTextVal('');
    setBlankVals(Array.from({ length: blankCount }, () => ''));
    setSelectedOpt('');
    setMatchVals({});
    setGradeResult(null);
    setRevealed(false);
  };

  const showFeedback = Boolean(gradeResult) || revealed;

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4 shadow-[var(--shadow-sm)]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <span className="font-ja inline-flex min-h-[30px] min-w-[30px] shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-primary-soft)] px-2 text-sm font-bold text-[var(--color-brand-primary)]">
            <Furigana text={question.numberLabel} />
          </span>
          <div className="space-y-1">
            {question.promptJa && (
              <div className="text-base font-medium text-[var(--color-ink-primary)]">
                <Furigana text={question.promptJa} />
              </div>
            )}
            {question.promptVi && (
              <p className="text-sm text-[var(--color-ink-secondary)]">
                <Furigana text={question.promptVi} />
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleWrongReview(question.id)}
          aria-pressed={isBookmarkedWrong}
          aria-label={
            isBookmarkedWrong ? 'Bỏ khỏi danh sách cần ôn' : 'Đánh dấu câu cần ôn'
          }
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--radius-md)] border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
            isBookmarkedWrong
              ? 'border-[var(--color-grammar-border)] bg-[var(--color-grammar-bg)] text-[var(--color-grammar-ink)]'
              : 'border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-bg-subtle)]'
          }`}
        >
          {isBookmarkedWrong ? (
            <>
              <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Cần ôn
            </>
          ) : (
            <>
              <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
              Lưu ôn
            </>
          )}
        </button>
      </div>

      {question.contextLines && question.contextLines.length > 0 && (
        <div className="mt-3 space-y-1.5 rounded-[var(--radius-md)] bg-[var(--color-bg-subtle)] p-3 text-sm">
          {question.contextLines.map((line, i) => (
            <div key={i} className="flex gap-2">
              {line.speaker && (
                <span className="shrink-0 font-semibold text-[var(--color-brand-primary)]">
                  <Furigana text={line.speaker} />:
                </span>
              )}
              <Furigana text={line.textJa} />
            </div>
          ))}
        </div>
      )}

      {question.image && (
        <figure className="mt-3 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-white p-2">
          <img
            src={question.image}
            alt={question.imageAlt ?? `Hình minh họa câu ${question.numberLabel}`}
            loading="lazy"
            className="mx-auto max-h-72 w-auto object-contain"
          />
        </figure>
      )}

      {question.audioId && (
        <div className="mt-3">
          <AudioPlayer audioId={question.audioId} compact />
        </div>
      )}

      {/* Input Area by Exercise Type */}
      <div className="mt-3.5">
        {exercise.type === 'text_input' && (
          <div>
            <label
              htmlFor={`input-${question.id}`}
              className="mb-1 block text-xs font-medium text-[var(--color-ink-secondary)]"
            >
              Nhập câu trả lời tiếng Nhật (chấp nhận Hiragana/Kanji, bỏ qua dấu chấm cuối):
            </label>
            <input
              id={`input-${question.id}`}
              type="text"
              lang="ja"
              value={textVal}
              onChange={(e) => setTextVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCheck();
              }}
              placeholder="Ví dụ: はい、そうです。"
              className="font-ja min-h-[44px] w-full rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3.5 py-2 text-base text-[var(--color-ink-primary)] placeholder:text-[var(--color-ink-muted)]"
            />
          </div>
        )}

        {exercise.type === 'fill_blank' && (
          <div className="space-y-2.5">
            {Array.from({ length: blankCount }).map((_, idx) => (
              <div key={idx}>
                <label
                  htmlFor={`blank-${question.id}-${idx}`}
                  className="mb-1 block text-xs font-medium text-[var(--color-ink-secondary)]"
                >
                  {question.blankHints?.[idx] ? (
                    <>
                      Ô trống {idx + 1} (<Furigana text={question.blankHints[idx]} />):
                    </>
                  ) : (
                    `Điền vào ô trống ${blankCount > 1 ? idx + 1 : ''}:`
                  )}
                </label>
                <input
                  id={`blank-${question.id}-${idx}`}
                  type="text"
                  lang="ja"
                  value={blankVals[idx] ?? ''}
                  onChange={(e) => {
                    const next = [...blankVals];
                    next[idx] = e.target.value;
                    setBlankVals(next);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCheck();
                  }}
                  placeholder="Nhập phần cần điền..."
                  className="font-ja min-h-[44px] w-full rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3.5 py-2 text-base text-[var(--color-ink-primary)]"
                />
              </div>
            ))}
          </div>
        )}

        {exercise.type === 'multiple_choice' && question.options && (
          <fieldset className="space-y-2">
            <legend className="sr-only">Chọn đáp án đúng</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {question.options.map((opt) => {
                const isSelected = selectedOpt === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-[var(--radius-md)] border px-3.5 py-2.5 transition-colors ${
                      isSelected
                        ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-primary-soft)]'
                        : 'border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] hover:bg-[var(--color-bg-subtle)]'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`mc-${question.id}`}
                      value={opt.id}
                      checked={isSelected}
                      onChange={() => setSelectedOpt(opt.id)}
                      className="h-4 w-4 accent-[var(--color-brand-primary)]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-bold text-[var(--color-brand-primary)] font-mono-num">
                          {opt.id}.
                        </span>
                        <Furigana text={opt.label} className="text-sm font-medium" />
                      </div>
                      {opt.subLabelVi && (
                        <div className="text-xs text-[var(--color-ink-secondary)]">
                          <Furigana text={opt.subLabelVi} />
                        </div>
                      )}
                      {opt.image && (
                        <img
                          src={opt.image}
                          alt={`Lựa chọn ${opt.id}`}
                          loading="lazy"
                          className="mt-1.5 max-h-24 rounded border border-[var(--color-border-default)] bg-white p-1"
                        />
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {exercise.type === 'matching' && question.matchingPairs && (
          <div className="space-y-2.5">
            {question.matchingPairs.map((pair) => {
              const pairOk = gradeResult?.pairResults?.[pair.id];
              return (
                <div
                  key={pair.id}
                  className={`flex flex-col gap-2 rounded-[var(--radius-md)] border p-3 sm:flex-row sm:items-center sm:justify-between ${
                    pairOk === true
                      ? 'border-[var(--color-success-border)] bg-[var(--color-success-bg)]/60'
                      : pairOk === false
                        ? 'border-[var(--color-error-border)] bg-[var(--color-error-bg)]/60'
                        : 'border-[var(--color-border-default)] bg-[var(--color-bg-canvas)]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <Furigana text={pair.leftJa} className="text-sm font-medium" />
                    {pair.leftVi && (
                      <p className="text-xs text-[var(--color-ink-secondary)]">
                        <Furigana text={pair.leftVi} />
                      </p>
                    )}
                  </div>
                  <select
                    aria-label={`Chọn vế nối cho ${pair.leftJa}`}
                    value={matchVals[pair.id] ?? ''}
                    onChange={(e) =>
                      setMatchVals((prev) => ({ ...prev, [pair.id]: e.target.value }))
                    }
                    className="font-ja min-h-[40px] rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3 py-1.5 text-sm sm:min-w-[220px]"
                  >
                    <option value="">-- Chọn đáp án nối --</option>
                    {rightChoices.map((choice) => (
                      <option key={choice.rightId} value={choice.rightId}>
                        {choice.rightId}. {formatRubyInline(choice.rightJa, showFurigana)}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        )}

        {exercise.type === 'open_note' && (
          <div>
            <label
              htmlFor={`note-${question.id}`}
              className="mb-1 block text-xs font-medium text-[var(--color-ink-secondary)]"
            >
              Câu tự viết của bạn (lưu tự động trên trình duyệt, không ép chấm sai):
            </label>
            <textarea
              id={`note-${question.id}`}
              lang="ja"
              rows={2}
              value={textVal}
              onChange={(e) => setTextVal(e.target.value)}
              placeholder="Tự viết câu trả lời hoặc câu ví dụ của riêng bạn..."
              className="font-ja w-full rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3.5 py-2 text-base text-[var(--color-ink-primary)]"
            />
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCheck}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-4 py-2 text-sm font-semibold text-[var(--color-ink-inverse)] transition-colors hover:bg-[var(--color-brand-primary-hover)] cursor-pointer"
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          {exercise.type === 'open_note' ? 'Lưu & Xem mẫu' : 'Kiểm tra'}
        </button>

        <button
          type="button"
          onClick={handleReveal}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--color-ink-primary)] transition-colors hover:bg-[var(--color-bg-subtle)] cursor-pointer"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          Xem đáp án
        </button>

        {showFeedback && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium text-[var(--color-ink-secondary)] hover:bg-[var(--color-bg-subtle)] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Làm lại
          </button>
        )}

        {stored && !showFeedback && (
          <span
            className={`ml-auto inline-flex items-center gap-1 text-xs font-medium ${
              stored.isCorrect
                ? 'text-[var(--color-success)]'
                : 'text-[var(--color-error)]'
            }`}
          >
            {stored.isCorrect ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Đã làm đúng
              </>
            ) : (
              <>
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Lần trước chưa đúng
              </>
            )}
          </span>
        )}
      </div>

      {showFeedback && (
        <FeedbackCard
          question={question}
          result={gradeResult ?? undefined}
          revealedOnly={revealed}
        />
      )}
    </div>
  );
}

export function ExerciseRunner({
  exercise,
  storedResults,
  wrongReviewIds,
  onRecordResult,
  onToggleWrongReview,
}: ExerciseRunnerProps) {
  return (
    <div className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--color-brand-primary-border)] bg-[var(--color-bg-canvas)] p-4 sm:p-5">
      <div className="space-y-1">
        <div className="flex flex-wrap items-baseline gap-2">
          <h4 className="font-ja text-base font-bold text-[var(--color-brand-primary)]">
            <Furigana text={exercise.titleJa} />
          </h4>
          {exercise.titleVi && (
            <span className="text-sm font-medium text-[var(--color-ink-secondary)]">
              — {exercise.titleVi}
            </span>
          )}
        </div>
        {exercise.instructionJa && (
          <div className="text-sm text-[var(--color-ink-primary)]">
            <Furigana text={exercise.instructionJa} />
          </div>
        )}
        <p className="text-sm text-[var(--color-ink-secondary)]">
          <Furigana text={exercise.instructionVi} />
        </p>
      </div>

      {exercise.audioId && <AudioPlayer audioId={exercise.audioId} />}

      {exercise.image && (
        <figure className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-white p-2">
          <img
            src={exercise.image}
            alt={exercise.imageAlt ?? exercise.titleJa}
            loading="lazy"
            className="mx-auto max-h-96 w-auto object-contain"
          />
        </figure>
      )}

      {exercise.example && (
        <div className="rounded-[var(--radius-md)] border border-[var(--color-grammar-border)] bg-[var(--color-grammar-bg)] p-3 text-sm">
          <div className="mb-1 text-xs font-bold text-[var(--color-grammar-ink)]">
            <Furigana text="例" /> (Ví dụ mẫu)
          </div>
          <div className="text-[var(--color-ink-primary)]">
            <Furigana text={exercise.example.promptJa} />
            <span className="mx-2 font-bold text-[var(--color-grammar-ink)]">→</span>
            <Furigana text={exercise.example.answerJa} className="font-semibold" />
          </div>
          {exercise.example.translationVi && (
            <p className="mt-1 text-xs text-[var(--color-ink-secondary)]">
              <Furigana text={exercise.example.translationVi} />
            </p>
          )}
        </div>
      )}

      <div className="space-y-3">
        {exercise.questions.map((q) => (
          <QuestionCard
            key={q.id}
            exercise={exercise}
            question={q}
            stored={storedResults[q.id]}
            isBookmarkedWrong={wrongReviewIds.has(q.id)}
            onRecordResult={onRecordResult}
            onToggleWrongReview={onToggleWrongReview}
          />
        ))}
      </div>
    </div>
  );
}
