import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  Sparkles,
  X,
} from 'lucide-react';
import type { TocChapter } from '../types/book';
import { Furigana } from './Furigana';

interface SidebarProps {
  toc: TocChapter[];
  activeChapterId: string;
  activeSectionId: string;
  completedSections: Set<string>;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onNavigate: (chapterId: string, sectionId: string) => void;
}

export function Sidebar({
  toc,
  activeChapterId,
  activeSectionId,
  completedSections,
  isOpenMobile,
  onCloseMobile,
  onNavigate,
}: SidebarProps) {
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(
    () => new Set([activeChapterId]),
  );

  useEffect(() => {
    setExpandedChapters((prev) => {
      if (prev.has(activeChapterId)) return prev;
      const next = new Set(prev);
      next.add(activeChapterId);
      return next;
    });
  }, [activeChapterId]);

  useEffect(() => {
    if (!isOpenMobile) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpenMobile, onCloseMobile]);

  const toggleExpand = (chapterId: string) => {
    setExpandedChapters((prev) => {
      const next = new Set(prev);
      if (next.has(chapterId)) next.delete(chapterId);
      else next.add(chapterId);
      return next;
    });
  };

  const introChapter = toc.find((c) => c.id === 'intro');
  const q1Chapters = toc.filter((c) => c.number >= 1 && c.number <= 7);
  const q2Chapters = toc.filter((c) => c.number >= 8 && c.number <= 14);

  const renderChapterGroup = (label: string, chapters: TocChapter[]) => (
    <div className="space-y-1">
      <div className="px-3 pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
        {label}
      </div>
      {chapters.map((ch) => {
        const isExpanded = expandedChapters.has(ch.id);
        const isCurrentChapter = ch.id === activeChapterId;
        const doneCount = ch.sections.filter((s) => completedSections.has(s.id)).length;
        const totalCount = ch.sections.length;

        return (
          <div key={ch.id} className="space-y-0.5">
            <button
              type="button"
              onClick={() => toggleExpand(ch.id)}
              aria-expanded={isExpanded}
              className={`flex w-full min-h-[42px] items-center gap-2 rounded-[var(--radius-md)] px-2.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                isCurrentChapter
                  ? 'bg-[var(--color-brand-primary-soft)] font-semibold text-[var(--color-brand-primary)]'
                  : 'text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-surface)]'
              }`}
            >
              {isExpanded ? (
                <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate font-medium">
                    {ch.number === 0
                      ? 'Phần Mở đầu'
                      : `Chương ${String(ch.number).padStart(2, '0')}`}
                  </span>
                  {ch.digitized ? (
                    <span
                      className="inline-flex shrink-0 items-center gap-0.5 rounded bg-[var(--color-brand-primary)]/12 px-1.5 py-0.5 text-[10px] font-semibold text-[var(--color-brand-primary)]"
                      title="Bài học tương tác đầy đủ"
                    >
                      <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                      Tương tác
                    </span>
                  ) : (
                    <span
                      className="inline-flex shrink-0 items-center gap-0.5 rounded bg-[var(--color-border-default)]/70 px-1.5 py-0.5 text-[10px] font-medium text-[var(--color-ink-secondary)]"
                      title="Xem trang sách PDF + Đáp án + Audio"
                    >
                      <FileText className="h-2.5 w-2.5" aria-hidden="true" />
                      PDF
                    </span>
                  )}
                </div>
                <div className="truncate font-ja text-xs text-[var(--color-ink-secondary)]">
                  <Furigana text={ch.titleJa.replace(/^第\d+課\s*/, '')} />
                </div>
              </div>

              <span className="shrink-0 text-[11px] font-medium text-[var(--color-ink-muted)] font-mono-num">
                {doneCount}/{totalCount}
              </span>
            </button>

            {isExpanded && (
              <ul className="ml-4 space-y-0.5 border-l border-[var(--color-border-default)] pl-2.5 py-0.5">
                {ch.sections.map((sec) => {
                  const isActive = isCurrentChapter && sec.id === activeSectionId;
                  const isDone = completedSections.has(sec.id);

                  return (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate(ch.id, sec.id);
                          onCloseMobile();
                        }}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex w-full min-h-[36px] items-center justify-between gap-2 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[var(--color-brand-primary)] font-semibold text-[var(--color-ink-inverse)]'
                            : 'text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-surface)]'
                        }`}
                      >
                        <span className="truncate">
                          <span className="font-ja font-semibold">
                            <Furigana text={sec.code} />
                          </span>
                          <span
                            className={`ml-1.5 ${
                              isActive ? 'text-[var(--color-ink-inverse)]/85' : 'text-[var(--color-ink-secondary)]'
                            }`}
                          >
                            <Furigana text={sec.titleVi} />
                          </span>
                        </span>
                        {isDone && (
                          <CheckCircle2
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isActive ? 'text-[var(--color-ink-inverse)]' : 'text-[var(--color-success)]'
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );

  const navContent = (
    <div className="flex h-full flex-col bg-[var(--color-bg-subtle)]">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-[var(--color-border-default)] px-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse)]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-bold text-[var(--color-ink-primary)]">
              GUNGUN N5
            </div>
            <div className="text-[11px] text-[var(--color-ink-muted)]">
              14 Chương • Q1 &amp; Q2
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Đóng mục lục"
          className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-bg-surface)] lg:hidden cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Mục lục giáo trình GUNGUN N5"
        className="flex-1 overflow-y-auto px-2 pb-6"
      >
        {introChapter && renderChapterGroup('Khởi đầu', [introChapter])}
        {renderChapterGroup('Quyển 1 — Chương 01–07', q1Chapters)}
        {renderChapterGroup('Quyển 2 — Chương 08–14', q2Chapters)}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden w-72 shrink-0 border-r border-[var(--color-border-default)] lg:block lg:sticky lg:top-0 lg:h-screen">
        {navContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Mục lục giáo trình">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-80 max-w-[85vw] shadow-[var(--shadow-md)]">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
