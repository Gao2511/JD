import { useEffect, useMemo, useState } from 'react';
import {
  Database,
  Languages,
  Menu,
  Moon,
  Sun,
} from 'lucide-react';
import {
  INTRO_DATA,
  TOC,
  getChapterData,
  getTocChapter,
} from './data';
import {
  loadProgress,
  recordExerciseResult,
  saveProgress,
  setGrammarNote,
  toggleCompletedSection,
  toggleLearnedKanji,
  toggleLearnedVocab,
  toggleWrongReview,
  type ProgressState,
  type StoredExerciseResult,
} from './lib/storage';
import { BackupModal } from './components/BackupModal';
import { ChapterView } from './components/ChapterView';
import { FallbackChapterView } from './components/FallbackChapterView';
import { Furigana, FuriganaContext } from './components/Furigana';
import { IntroView } from './components/IntroView';
import { Sidebar } from './components/Sidebar';

function parseHashRoute(): { chapterId: string; sectionId: string } | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return null;
  const [chapterId, sectionId] = raw.split('/');
  const ch = getTocChapter(chapterId);
  if (!ch) return null;
  const sec = ch.sections.find((s) => s.id === sectionId) ?? ch.sections[0];
  return sec ? { chapterId: ch.id, sectionId: sec.id } : null;
}

function resolveInitialRoute(progress: ProgressState): {
  chapterId: string;
  sectionId: string;
} {
  const fromHash = parseHashRoute();
  if (fromHash) return fromHash;

  if (progress.lastVisited) {
    const ch = getTocChapter(progress.lastVisited.chapterId);
    if (ch) {
      const sec =
        ch.sections.find((s) => s.id === progress.lastVisited?.sectionId) ??
        ch.sections[0];
      if (sec) return { chapterId: ch.id, sectionId: sec.id };
    }
  }

  const firstCh = TOC[0];
  return {
    chapterId: firstCh.id,
    sectionId: firstCh.sections[0].id,
  };
}

export function App() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [route, setRoute] = useState(() => resolveInitialRoute(progress));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    typeof window !== 'undefined' &&
    window.localStorage.getItem('gungun-n5-theme') === 'dark'
      ? 'dark'
      : 'light',
  );

  // Sync theme attribute and localStorage
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('gungun-n5-theme', theme);
  }, [theme]);

  // Persist progress directly to localStorage on every update
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Sync browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      if (next) setRoute(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (chapterId: string, sectionId: string) => {
    setRoute({ chapterId, sectionId });
    setProgress((prev) => ({
      ...prev,
      lastVisited: { chapterId, sectionId },
    }));
    if (typeof window !== 'undefined') {
      const targetHash = `#${chapterId}/${sectionId}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeTocChapter = getTocChapter(route.chapterId) ?? TOC[0];
  const activeTocSection =
    activeTocChapter.sections.find((s) => s.id === route.sectionId) ??
    activeTocChapter.sections[0];
  const digitizedChapter = getChapterData(activeTocChapter.id);

  const totalSections = useMemo(
    () => TOC.reduce((acc, ch) => acc + ch.sections.length, 0),
    [],
  );

  const completedSet = useMemo(
    () => new Set(progress.completedSections),
    [progress.completedSections],
  );
  const learnedVocabSet = useMemo(
    () => new Set(progress.learnedVocabIds),
    [progress.learnedVocabIds],
  );
  const learnedKanjiSet = useMemo(
    () => new Set(progress.learnedKanjiIds),
    [progress.learnedKanjiIds],
  );
  const wrongReviewSet = useMemo(
    () => new Set(progress.wrongReviewIds),
    [progress.wrongReviewIds],
  );

  const completionPct =
    totalSections > 0
      ? Math.round((progress.completedSections.length / totalSections) * 100)
      : 0;

  const handleRecordResult = (
    questionId: string,
    isCorrect: boolean,
    userAnswer: StoredExerciseResult['userAnswer'],
  ) => {
    setProgress((prev) =>
      recordExerciseResult(prev, questionId, isCorrect, userAnswer),
    );
  };

  return (
    <FuriganaContext.Provider value={progress.showFurigana}>
      <div className="flex min-h-screen bg-[var(--color-bg-canvas)] text-[var(--color-ink-primary)]">
        <Sidebar
          toc={TOC}
          activeChapterId={activeTocChapter.id}
          activeSectionId={activeTocSection.id}
          completedSections={completedSet}
          isOpenMobile={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onNavigate={navigate}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Sticky Top Utility Bar */}
          <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--color-border-default)] bg-[var(--color-bg-surface)]/95 px-4 backdrop-blur-xs sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Mở mục lục giáo trình"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-default)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)] lg:hidden cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="min-w-0 truncate text-sm">
                <span className="font-semibold text-[var(--color-brand-primary)]">
                  {activeTocChapter.number === 0
                    ? 'Phần Mở đầu'
                    : `Chương ${String(activeTocChapter.number).padStart(2, '0')}`}
                </span>
                <span className="mx-1.5 text-[var(--color-ink-muted)]">/</span>
                <span className="font-ja font-medium text-[var(--color-ink-primary)]">
                  <Furigana text={activeTocSection.code} />
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {/* Compact Overall Progress */}
              <div
                className="hidden items-center gap-2 sm:flex"
                title={`Đã hoàn thành ${progress.completedSections.length}/${totalSections} mục`}
              >
                <div className="h-2 w-24 overflow-hidden rounded-full bg-[var(--color-bg-subtle)]">
                  <div
                    className="h-full rounded-full bg-[var(--color-brand-accent)] transition-all"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-[var(--color-ink-secondary)] font-mono-num">
                  {completionPct}%
                </span>
              </div>

              {/* Global Furigana Toggle */}
              <button
                type="button"
                onClick={() =>
                  setProgress((prev) => ({
                    ...prev,
                    showFurigana: !prev.showFurigana,
                  }))
                }
                aria-pressed={progress.showFurigana}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  progress.showFurigana
                    ? 'border-[var(--color-brand-primary-border)] bg-[var(--color-brand-primary-soft)] text-[var(--color-brand-primary)]'
                    : 'border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)] text-[var(--color-ink-secondary)]'
                }`}
              >
                <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-ja">ふりがな:</span>
                <span>{progress.showFurigana ? 'Bật' : 'Tắt'}</span>
              </button>

              {/* Light / Dark Theme Toggle */}
              <button
                type="button"
                onClick={() =>
                  setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
                }
                aria-pressed={theme === 'dark'}
                aria-label={
                  theme === 'dark'
                    ? 'Chuyển sang nền sáng'
                    : 'Chuyển sang nền tối'
                }
                title={
                  theme === 'dark'
                    ? 'Chuyển sang nền sáng'
                    : 'Chuyển sang nền tối dịu mắt'
                }
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--color-ink-primary)] transition-colors hover:bg-[var(--color-bg-subtle)] cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun
                      className="h-3.5 w-3.5 text-[var(--color-grammar-ink)]"
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">Sáng</span>
                  </>
                ) : (
                  <>
                    <Moon
                      className="h-3.5 w-3.5 text-[var(--color-brand-primary)]"
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">Tối</span>
                  </>
                )}
              </button>

              {/* Backup / Restore JSON */}
              <button
                type="button"
                onClick={() => setBackupOpen(true)}
                aria-label="Sao lưu và khôi phục tiến độ JSON"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)] cursor-pointer"
              >
                <Database className="h-3.5 w-3.5 text-[var(--color-brand-primary)]" aria-hidden="true" />
                <span className="hidden sm:inline">Sao lưu JSON</span>
              </button>
            </div>
          </header>

          {/* Main Lesson Column */}
          <main className="mx-auto w-full max-w-[920px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
            {activeTocChapter.id === 'intro' && INTRO_DATA ? (
              <IntroView
                data={INTRO_DATA}
                activeSectionId={activeTocSection.id}
                isCompleted={completedSet.has(activeTocSection.id)}
                onToggleComplete={() =>
                  setProgress((prev) =>
                    toggleCompletedSection(prev, activeTocSection.id),
                  )
                }
                onSelectSection={(secId) => navigate('intro', secId)}
              />
            ) : digitizedChapter ? (
              <ChapterView
                chapter={digitizedChapter}
                tocChapter={activeTocChapter}
                activeSectionId={activeTocSection.id}
                completedSections={completedSet}
                learnedVocabIds={learnedVocabSet}
                learnedKanjiIds={learnedKanjiSet}
                storedResults={progress.exerciseResults}
                wrongReviewIds={wrongReviewSet}
                grammarNotes={progress.grammarNotes}
                onSelectSection={(secId) => navigate(activeTocChapter.id, secId)}
                onToggleComplete={(secId) =>
                  setProgress((prev) => toggleCompletedSection(prev, secId))
                }
                onToggleLearnedVocab={(vocabId) =>
                  setProgress((prev) => toggleLearnedVocab(prev, vocabId))
                }
                onToggleLearnedKanji={(kanjiId) =>
                  setProgress((prev) => toggleLearnedKanji(prev, kanjiId))
                }
                onRecordResult={handleRecordResult}
                onToggleWrongReview={(qId) =>
                  setProgress((prev) => toggleWrongReview(prev, qId))
                }
                onSetGrammarNote={(itemId, note) =>
                  setProgress((prev) => setGrammarNote(prev, itemId, note))
                }
              />
            ) : (
              <FallbackChapterView
                tocChapter={activeTocChapter}
                activeSectionId={activeTocSection.id}
                completedSections={completedSet}
                onSelectSection={(secId) => navigate(activeTocChapter.id, secId)}
                onToggleComplete={(secId) =>
                  setProgress((prev) => toggleCompletedSection(prev, secId))
                }
              />
            )}
          </main>
        </div>

        <BackupModal
          isOpen={backupOpen}
          progress={progress}
          onClose={() => setBackupOpen(false)}
          onImport={(nextState) => setProgress(nextState)}
        />
      </div>
    </FuriganaContext.Provider>
  );
}

export default App;
