import { useState } from 'react';
import { CheckCircle2, Circle, Eye, EyeOff } from 'lucide-react';
import type { VocabBlock, VocabItem } from '../types/book';
import { AudioPlayer } from './AudioPlayer';
import { Furigana } from './Furigana';
import { PitchAccent } from './PitchAccent';

interface VocabTableProps {
  vocab: VocabBlock;
  learnedIds: Set<string>;
  onToggleLearned: (vocabId: string) => void;
}

function VocabListTable({
  headingJa,
  headingVi,
  items,
  hideMeanings,
  revealedIds,
  onToggleReveal,
  learnedIds,
  onToggleLearned,
}: {
  headingJa: string;
  headingVi: string;
  items: VocabItem[];
  hideMeanings: boolean;
  revealedIds: Set<string>;
  onToggleReveal: (id: string) => void;
  learnedIds: Set<string>;
  onToggleLearned: (id: string) => void;
}) {
  if (items.length === 0) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline gap-2">
        <h4 className="font-ja text-base font-bold text-[var(--color-brand-primary)]">
          <Furigana text={headingJa} />
        </h4>
        <span className="text-sm text-[var(--color-ink-secondary)]">({headingVi})</span>
      </div>

      <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)]">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border-default)] bg-[var(--color-bg-subtle)] text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-secondary)]">
              <th className="w-12 px-3 py-2.5 text-center">Thuộc</th>
              <th className="px-3 py-2.5">Từ vựng</th>
              <th className="px-3 py-2.5">Trọng âm (NHK)</th>
              <th className="px-3 py-2.5">Nghĩa tiếng Việt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border-default)]">
            {items.map((item) => {
              const isLearned = learnedIds.has(item.id);
              const isMasked = hideMeanings && !revealedIds.has(item.id);

              return (
                <tr
                  key={item.id}
                  className={`transition-colors ${
                    isLearned
                      ? 'bg-[var(--color-brand-primary-soft)]/45'
                      : 'hover:bg-[var(--color-bg-canvas)]'
                  }`}
                >
                  <td className="px-2 py-2 text-center">
                    <button
                      type="button"
                      onClick={() => onToggleLearned(item.id)}
                      aria-pressed={isLearned}
                      aria-label={
                        isLearned
                          ? `Bỏ đánh dấu đã thuộc ${item.readingKana}`
                          : `Đánh dấu đã thuộc ${item.readingKana}`
                      }
                      className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary-soft)] cursor-pointer"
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
                  </td>

                  <td className="px-3 py-2.5 text-base font-medium text-[var(--color-ink-primary)]">
                    <Furigana text={item.wordJa} />
                  </td>

                  <td className="px-3 py-2.5 text-base">
                    <PitchAccent
                      segments={item.pitch}
                      fallbackKana={item.readingKana}
                    />
                  </td>

                  <td className="px-3 py-2.5">
                    {hideMeanings ? (
                      <button
                        type="button"
                        onClick={() => onToggleReveal(item.id)}
                        className="w-full rounded-[var(--radius-sm)] px-1.5 py-1 text-left cursor-pointer"
                        aria-label={
                          isMasked ? 'Bấm để xem nghĩa' : 'Bấm để ẩn nghĩa'
                        }
                      >
                        <span className={isMasked ? 'meaning-masked' : ''}>
                          <Furigana text={item.meaningVi} />
                        </span>
                        {item.noteVi && (
                          <span
                            className={`ml-1.5 text-xs text-[var(--color-ink-muted)] ${
                              isMasked ? 'meaning-masked' : ''
                            }`}
                          >
                            <Furigana text={item.noteVi} />
                          </span>
                        )}
                      </button>
                    ) : (
                      <div>
                        <span className="text-[var(--color-ink-primary)]">
                          <Furigana text={item.meaningVi} />
                        </span>
                        {item.noteVi && (
                          <span className="ml-1.5 text-xs text-[var(--color-ink-muted)]">
                            <Furigana text={item.noteVi} />
                          </span>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function VocabTable({ vocab, learnedIds, onToggleLearned }: VocabTableProps) {
  const [hideMeanings, setHideMeanings] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());

  const totalItems = vocab.words.length + (vocab.expressions?.length ?? 0);
  const learnedCount =
    vocab.words.filter((w) => learnedIds.has(w.id)).length +
    (vocab.expressions?.filter((w) => learnedIds.has(w.id)).length ?? 0);

  const toggleHideMeanings = () => {
    setHideMeanings((prev) => !prev);
    setRevealedIds(new Set());
  };

  const handleToggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[var(--color-ink-primary)]">
            <span className="font-ja mr-2 text-[var(--color-brand-primary)]">
              <Furigana text="語彙" />
            </span>
            Từ vựng &amp; Cách diễn đạt
          </h3>
          <p className="text-sm text-[var(--color-ink-secondary)]">
            Đã thuộc{' '}
            <span className="font-semibold text-[var(--color-brand-primary)] font-mono-num">
              {learnedCount}/{totalItems}
            </span>{' '}
            mục
          </p>
        </div>

        <button
          type="button"
          onClick={toggleHideMeanings}
          aria-pressed={hideMeanings}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--color-ink-primary)] transition-colors hover:bg-[var(--color-bg-subtle)] cursor-pointer"
        >
          {hideMeanings ? (
            <>
              <Eye className="h-4 w-4 text-[var(--color-brand-primary)]" aria-hidden="true" />
              Hiện tất cả nghĩa
            </>
          ) : (
            <>
              <EyeOff className="h-4 w-4 text-[var(--color-ink-secondary)]" aria-hidden="true" />
              Ẩn nghĩa để tự dò
            </>
          )}
        </button>
      </div>

      {vocab.audioId && <AudioPlayer audioId={vocab.audioId} />}

      <VocabListTable
        headingJa="言葉"
        headingVi="Từ vựng"
        items={vocab.words}
        hideMeanings={hideMeanings}
        revealedIds={revealedIds}
        onToggleReveal={handleToggleReveal}
        learnedIds={learnedIds}
        onToggleLearned={onToggleLearned}
      />

      {vocab.expressions && vocab.expressions.length > 0 && (
        <VocabListTable
          headingJa="表現"
          headingVi="Cách diễn đạt"
          items={vocab.expressions}
          hideMeanings={hideMeanings}
          revealedIds={revealedIds}
          onToggleReveal={handleToggleReveal}
          learnedIds={learnedIds}
          onToggleLearned={onToggleLearned}
        />
      )}
    </section>
  );
}
