import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Download, Upload, X } from 'lucide-react';
import {
  exportProgressJson,
  importProgressJson,
  type ProgressState,
} from '../lib/storage';

interface BackupModalProps {
  isOpen: boolean;
  progress: ProgressState;
  onClose: () => void;
  onImport: (nextState: ProgressState) => void;
}

export function BackupModal({
  isOpen,
  progress,
  onClose,
  onImport,
}: BackupModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );

  useEffect(() => {
    if (!isOpen) return;
    setStatus(null);
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownload = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gungun-n5-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus({ type: 'ok', text: 'Đã tải xuống tệp sao lưu JSON.' });
  };

  const handleFileImport = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    const res = importProgressJson(text);
    if (!res.ok) {
      setStatus({ type: 'err', text: res.error });
      return;
    }
    onImport(res.data);
    setStatus({
      type: 'ok',
      text: `Đã khôi phục tiến độ (${res.data.completedSections.length} mục đã hoàn thành, ${res.data.learnedVocabIds.length} từ vựng đã thuộc).`,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/45"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md space-y-4 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-elevated)] p-5 shadow-[var(--shadow-md)]">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="backup-modal-title"
            className="text-lg font-bold text-[var(--color-ink-primary)]"
          >
            Sao lưu &amp; Khôi phục tiến độ
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-bg-subtle)] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm text-[var(--color-ink-secondary)]">
          Toàn bộ tiến độ học, kết quả bài tập, từ vựng/Kanji đã thuộc và ghi chú{' '}
          <span className="font-ja">文型リスト</span> được lưu trực tiếp trên trình duyệt.
          Bạn có thể xuất file JSON để sao lưu hoặc chuyển máy.
        </p>

        <div className="grid grid-cols-2 gap-2 rounded-[var(--radius-md)] bg-[var(--color-bg-subtle)] p-3 text-xs">
          <div>
            Mục đã xong:{' '}
            <strong className="font-mono-num">{progress.completedSections.length}</strong>
          </div>
          <div>
            Từ vựng thuộc:{' '}
            <strong className="font-mono-num">{progress.learnedVocabIds.length}</strong>
          </div>
          <div>
            Chữ Hán thuộc:{' '}
            <strong className="font-mono-num">{progress.learnedKanjiIds.length}</strong>
          </div>
          <div>
            Câu cần ôn:{' '}
            <strong className="font-mono-num">{progress.wrongReviewIds.length}</strong>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-4 py-2 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-[var(--color-brand-primary-hover)] cursor-pointer"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Xuất JSON sao lưu
          </button>

          <label className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]">
            <Upload className="h-4 w-4" aria-hidden="true" />
            Nhập từ JSON
            <input
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(e) => {
                void handleFileImport(e.target.files?.[0]);
                e.currentTarget.value = '';
              }}
            />
          </label>
        </div>

        {status && (
          <div
            role="status"
            className={`flex items-start gap-2 rounded-[var(--radius-md)] border p-3 text-xs ${
              status.type === 'ok'
                ? 'border-[var(--color-success-border)] bg-[var(--color-success-bg)] text-[var(--color-success)]'
                : 'border-[var(--color-error-border)] bg-[var(--color-error-bg)] text-[var(--color-error)]'
            }`}
          >
            {status.type === 'ok' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{status.text}</span>
          </div>
        )}
      </div>
    </div>
  );
}
