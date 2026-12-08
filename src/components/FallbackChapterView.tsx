import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Headphones,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GlobalWorkerOptions, getDocument, type PDFDocumentProxy } from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { TocChapter } from '../types/book';
import { AudioPlayer } from './AudioPlayer';
import { Furigana } from './Furigana';

GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface FallbackChapterViewProps {
  tocChapter: TocChapter;
  activeSectionId: string;
  completedSections: Set<string>;
  onSelectSection: (sectionId: string) => void;
  onToggleComplete: (sectionId: string) => void;
}

type ViewerTab = 'book' | 'answer';

function PdfPageCanvas({
  pdfUrl,
  pageNumber,
  scale,
}: {
  pdfUrl: string;
  pageNumber: number;
  scale: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState('');

  // Load PDF document once per URL so flipping pages is instant
  useEffect(() => {
    let cancelled = false;
    let loadedDoc: PDFDocumentProxy | null = null;
    setDoc(null);
    setStatus('loading');
    setErrorMsg('');

    getDocument({ url: pdfUrl })
      .promise.then((pdfDoc) => {
        if (cancelled) {
          void pdfDoc.destroy();
          return;
        }
        loadedDoc = pdfDoc;
        setDoc(pdfDoc);
      })
      .catch((err) => {
        if (cancelled) return;
        setErrorMsg(err instanceof Error ? err.message : String(err));
        setStatus('error');
      });

    return () => {
      cancelled = true;
      if (loadedDoc) void loadedDoc.destroy();
    };
  }, [pdfUrl]);

  useEffect(() => {
    if (!doc) return;
    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    setStatus('loading');

    const renderPage = async () => {
      try {
        const clampedPage = Math.max(1, Math.min(pageNumber, doc.numPages));
        const page = await doc.getPage(clampedPage);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: scale * dpr });

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
        canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

        renderTask = page.render({ canvasContext: ctx, viewport });
        await renderTask.promise;
        if (!cancelled) setStatus('ready');
      } catch (err) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.toLowerCase().includes('cancel')) return;
        setErrorMsg(msg);
        setStatus('error');
      }
    };

    void renderPage();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [doc, pageNumber, scale]);

  return (
    <div className="relative flex min-h-[420px] items-start justify-center overflow-x-auto rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-subtle)] p-3">
      {status === 'loading' && (
        <div
          role="status"
          aria-busy="true"
          className="absolute inset-0 z-10 flex items-center justify-center bg-[var(--color-bg-subtle)]/85 text-sm font-medium text-[var(--color-ink-secondary)]"
        >
          Đang hiển thị trang {pageNumber} sắc nét…
        </div>
      )}

      {status === 'error' ? (
        <div role="alert" className="my-12 flex max-w-md flex-col items-center gap-2 text-center">
          <AlertCircle className="h-8 w-8 text-[var(--color-error)]" aria-hidden="true" />
          <p className="text-sm font-semibold text-[var(--color-error)]">
            Không thể tải trang PDF ({pdfUrl})
          </p>
          <p className="text-xs text-[var(--color-ink-secondary)]">
            {errorMsg || 'Kiểm tra lại thư mục sources/pdfs/ và chạy ứng dụng qua npm run dev.'}
          </p>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          aria-label={`Trang PDF ${pageNumber}`}
          className="max-w-full rounded-[var(--radius-sm)] bg-white shadow-[var(--shadow-sm)]"
        />
      )}
    </div>
  );
}

export function FallbackChapterView({
  tocChapter,
  activeSectionId,
  completedSections,
  onSelectSection,
  onToggleComplete,
}: FallbackChapterViewProps) {
  const currentSection =
    tocChapter.sections.find((s) => s.id === activeSectionId) ?? tocChapter.sections[0];

  const [tab, setTab] = useState<ViewerTab>('book');
  const [pageNum, setPageNum] = useState<number>(currentSection.pdfPages[0]);
  const [scale, setScale] = useState<number>(1.25);
  const [showAllAudio, setShowAllAudio] = useState(false);

  const hasAnswerPdf = Boolean(
    tocChapter.answerPdfKey && (currentSection.answerPdfPages || tocChapter.answerPdfPages),
  );
  const answerRange = currentSection.answerPdfPages ?? tocChapter.answerPdfPages ?? [1, 1];
  const activeRange = tab === 'book' ? currentSection.pdfPages : answerRange;
  const activePdfUrl =
    tab === 'book'
      ? `/sources-pdf/${tocChapter.pdfKey}.pdf`
      : `/sources-pdf/${tocChapter.answerPdfKey}.pdf`;

  useEffect(() => {
    if (!hasAnswerPdf && tab === 'answer') {
      setTab('book');
      setPageNum(currentSection.pdfPages[0]);
      return;
    }
    setPageNum(tab === 'book' ? currentSection.pdfPages[0] : answerRange[0]);
  }, [currentSection.id, tab, hasAnswerPdf, currentSection.pdfPages, answerRange[0]]);

  const sectionAudioIds = currentSection.audioIds ?? [];
  const displayedAudioIds =
    showAllAudio || sectionAudioIds.length === 0 ? tocChapter.audioIds : sectionAudioIds;

  const isCompleted = completedSections.has(currentSection.id);

  return (
    <div className="space-y-6">
      {/* Chapter Header & Book Sub-section Tree */}
      <header className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--color-brand-primary-border)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-sm)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-[var(--radius-sm)] bg-[var(--color-assist-bg)] px-2 py-0.5 text-xs font-semibold text-[var(--color-assist-ink)]">
                Xem trang sách gốc (PDF + Đáp án + Audio)
              </span>
              <span className="font-ja text-sm font-semibold text-[var(--color-brand-primary)]">
                <Furigana text={tocChapter.titleJa} />
              </span>
            </div>
            <h1 className="mt-1 text-2xl font-bold text-[var(--color-ink-primary)] sm:text-[1.75rem]">
              {tocChapter.titleVi}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(currentSection.id)}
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

        {/* Exact Book Sub-sections */}
        <nav aria-label="Các mục trong chương" className="flex flex-wrap gap-1.5">
          {tocChapter.sections.map((sec) => {
            const active = sec.id === currentSection.id;
            const done = completedSections.has(sec.id);
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  setTab('book');
                  onSelectSection(sec.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse)]'
                    : done
                      ? 'border-[var(--color-success-border)] bg-[var(--color-success-bg)]/70 text-[var(--color-success)]'
                      : 'border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]'
                }`}
              >
                <span className="font-ja">{sec.code}</span>
                {done && !active && (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Current Section Syllabus Preview */}
        <div className="rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] p-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[var(--color-ink-primary)]">
                <span className="font-ja mr-2 text-[var(--color-brand-primary)]">
                  <Furigana text={currentSection.titleJa} />
                </span>
                <Furigana text={currentSection.titleVi} />
              </h2>
            </div>
            {currentSection.bookPage && (
              <span className="text-xs text-[var(--color-ink-muted)] font-mono-num">
                Trang sách gốc: tr. {currentSection.bookPage}
              </span>
            )}
          </div>

          {currentSection.grammarRefs && currentSection.grammarRefs.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-2">
              {currentSection.grammarRefs.map((ref) => (
                <li
                  key={ref.number}
                  className="inline-flex items-baseline gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-grammar-border)] bg-[var(--color-grammar-bg)] px-2.5 py-1 text-xs"
                >
                  <span className="font-ja font-bold text-[var(--color-grammar-ink)]">
                    {ref.number}
                  </span>
                  <span className="font-ja text-[var(--color-ink-primary)]">
                    <Furigana text={ref.pattern} />
                  </span>
                </li>
              ))}
            </ul>
          )}

          {currentSection.kanjiGroups && currentSection.kanjiGroups.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-2">
              {currentSection.kanjiGroups.map((kg) => (
                <li
                  key={kg}
                  className="font-ja rounded-[var(--radius-sm)] border border-[var(--color-kanji-border)] bg-[var(--color-kanji-bg)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink-primary)]"
                >
                  {kg}
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      {/* PDF Viewer Controls: Book vs Answer Key Tab + Page Navigation + Zoom */}
      <section className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4 shadow-[var(--shadow-sm)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="tablist" aria-label="Chế độ xem PDF" className="flex gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'book'}
              onClick={() => setTab('book')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-md)] border px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                tab === 'book'
                  ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse)]'
                  : 'border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]'
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Trang sách gốc ({currentSection.pdfPages[0]}–{currentSection.pdfPages[1]})
            </button>

            {hasAnswerPdf && (
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'answer'}
                onClick={() => setTab('answer')}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-md)] border px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  tab === 'answer'
                    ? 'border-[var(--color-grammar-ink)] bg-[var(--color-grammar-ink)] text-[var(--color-ink-inverse)]'
                    : 'border-[var(--color-grammar-border)] bg-[var(--color-grammar-bg)] text-[var(--color-grammar-ink)] hover:bg-[var(--color-grammar-border)]/30'
                }`}
              >
                <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                Xem Đáp án ({answerRange[0]}–{answerRange[1]})
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Page Stepper */}
            <div className="flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] p-1">
              <button
                type="button"
                disabled={pageNum <= activeRange[0]}
                onClick={() => setPageNum((p) => Math.max(activeRange[0], p - 1))}
                aria-label="Trang trước"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="px-2 text-xs font-semibold text-[var(--color-ink-primary)] font-mono-num">
                Trang {pageNum} / {activeRange[1]}
              </span>
              <button
                type="button"
                disabled={pageNum >= activeRange[1]}
                onClick={() => setPageNum((p) => Math.min(activeRange[1], p + 1))}
                aria-label="Trang sau"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Zoom */}
            <div className="flex items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] p-1">
              <button
                type="button"
                disabled={scale <= 0.9}
                onClick={() => setScale((s) => Math.max(0.9, Number((s - 0.2).toFixed(2))))}
                aria-label="Thu nhỏ trang"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)] disabled:opacity-40 cursor-pointer"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="px-1.5 text-xs font-medium text-[var(--color-ink-secondary)] font-mono-num">
                {Math.round(scale * 100)}%
              </span>
              <button
                type="button"
                disabled={scale >= 2.0}
                onClick={() => setScale((s) => Math.min(2.0, Number((s + 0.2).toFixed(2))))}
                aria-label="Phóng to trang"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)] disabled:opacity-40 cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Page Jump Pills */}
        {activeRange[1] > activeRange[0] && (
          <div className="flex flex-wrap items-center gap-1">
            {Array.from(
              { length: activeRange[1] - activeRange[0] + 1 },
              (_, i) => activeRange[0] + i,
            ).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPageNum(p)}
                className={`min-h-[30px] min-w-[32px] rounded-[var(--radius-sm)] px-2 text-xs font-medium font-mono-num transition-colors cursor-pointer ${
                  p === pageNum
                    ? 'bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse)]'
                    : 'bg-[var(--color-bg-subtle)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-border-default)]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        )}

        <PdfPageCanvas pdfUrl={activePdfUrl} pageNumber={pageNum} scale={scale} />
      </section>

      {/* Chapter Audio Tracks */}
      {tocChapter.audioIds.length > 0 && (
        <section className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-sm)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-[var(--color-ink-primary)]">
              <Headphones className="h-4 w-4 text-[var(--color-brand-primary)]" aria-hidden="true" />
              Audio sách giáo khoa (
              {showAllAudio || sectionAudioIds.length === 0
                ? `Cả chương: ${tocChapter.audioIds.length} track`
                : `Mục ${currentSection.code}: ${sectionAudioIds.length} track`}
              )
            </h2>

            {sectionAudioIds.length > 0 &&
              sectionAudioIds.length < tocChapter.audioIds.length && (
                <button
                  type="button"
                  onClick={() => setShowAllAudio((prev) => !prev)}
                  className="text-xs font-semibold text-[var(--color-brand-primary)] underline-offset-2 hover:underline cursor-pointer"
                >
                  {showAllAudio
                    ? `Chỉ hiện audio mục ${currentSection.code}`
                    : `Hiện tất cả ${tocChapter.audioIds.length} track của chương`}
                </button>
              )}
          </div>

          <div className="space-y-2">
            {displayedAudioIds.map((audioId) => (
              <AudioPlayer key={audioId} audioId={audioId} compact />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
