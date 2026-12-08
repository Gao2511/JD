import { BookOpen, CheckCircle2, Compass, Users } from 'lucide-react';
import type { IntroData, IntroSubsection } from '../types/book';
import { Furigana } from './Furigana';
import { PitchAccent } from './PitchAccent';

interface IntroViewProps {
  data?: IntroData;
  activeSectionId: string;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectSection: (sectionId: string) => void;
}

function SubsectionCard({ sub }: { sub: IntroSubsection }) {
  return (
    <article className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-sm)]">
      <div>
        <h3 className="text-lg font-bold text-[var(--color-brand-primary)]">
          {sub.titleVi}
        </h3>
        {sub.titleJa && (
          <p className="font-ja text-sm text-[var(--color-ink-secondary)]">
            <Furigana text={sub.titleJa} />
          </p>
        )}
      </div>

      <div className="space-y-2 text-[var(--color-ink-primary)]">
        {sub.paragraphsVi.map((para, idx) => (
          <p key={idx}>
            <Furigana text={para} />
          </p>
        ))}
      </div>

      {sub.bulletPoints && sub.bulletPoints.length > 0 && (
        <ul className="space-y-2.5 rounded-[var(--radius-md)] bg-[var(--color-bg-subtle)] p-4">
          {sub.bulletPoints.map((bp, idx) => (
            <li key={idx} className="space-y-0.5 text-sm">
              <div className="flex flex-wrap items-baseline gap-2">
                {bp.label && (
                  <span className="font-semibold text-[var(--color-brand-primary)]">
                    <Furigana text={bp.label} />:
                  </span>
                )}
                {bp.ja && <Furigana text={bp.ja} className="text-base font-medium" />}
                {bp.pitch && <PitchAccent segments={bp.pitch} className="text-base" />}
              </div>
              <p className="text-[var(--color-ink-secondary)]">
                <Furigana text={bp.vi} />
              </p>
            </li>
          ))}
        </ul>
      )}

      {sub.table && (
        <div className="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--color-border-default)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border-default)] bg-[var(--color-bg-subtle)] text-xs font-semibold text-[var(--color-ink-secondary)]">
                {sub.table.headers.map((h, i) => (
                  <th key={i} className="px-3 py-2">
                    <Furigana text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-default)]">
              {sub.table.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 align-top">
                      <Furigana text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {sub.images && sub.images.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {sub.images.map((img, i) => (
            <figure
              key={i}
              className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-white p-2"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="mx-auto max-h-72 w-auto object-contain"
              />
              {img.caption && (
                <figcaption className="mt-1.5 text-center text-xs text-[var(--color-ink-secondary)]">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </article>
  );
}

const INTRO_TABS = [
  { id: 'intro-theory', label: 'Khái niệm & Đặc điểm', icon: BookOpen },
  { id: 'intro-guide', label: 'Hướng dẫn sử dụng sách', icon: Compass },
  { id: 'intro-characters', label: 'Nhân vật chính', icon: Users },
] as const;

export function IntroView({
  data,
  activeSectionId,
  isCompleted,
  onToggleComplete,
  onSelectSection,
}: IntroViewProps) {
  if (!data) {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-8 text-center"
      >
        <p className="text-base font-medium text-[var(--color-ink-primary)]">
          Đang tải nội dung Phần Mở đầu…
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--color-brand-primary-border)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-sm)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-ja text-sm font-semibold text-[var(--color-brand-primary)]">
              <Furigana text={data.titleJa} />
            </p>
            <h1 className="mt-0.5 text-2xl font-bold text-[var(--color-ink-primary)] sm:text-[1.75rem]">
              {data.titleVi}
            </h1>
          </div>

          <button
            type="button"
            onClick={onToggleComplete}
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

        <p className="text-sm text-[var(--color-ink-secondary)]">{data.overviewVi}</p>

        <div
          role="tablist"
          aria-label="Các mục Phần Mở đầu"
          className="flex flex-wrap gap-2 pt-1"
        >
          {INTRO_TABS.map(({ id, label, icon: Icon }) => {
            const active = activeSectionId === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectSection(id)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-md)] border px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse)]'
                    : 'border-[var(--color-border-default)] bg-[var(--color-bg-canvas)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
      </header>

      {activeSectionId === 'intro-theory' && (
        <div className="space-y-4">
          {data.theorySections.map((sub) => (
            <SubsectionCard key={sub.id} sub={sub} />
          ))}
        </div>
      )}

      {activeSectionId === 'intro-guide' && (
        <div className="space-y-4">
          {data.usageGuide.map((sub) => (
            <SubsectionCard key={sub.id} sub={sub} />
          ))}
        </div>
      )}

      {activeSectionId === 'intro-characters' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {data.characters.map((char) => (
            <article
              key={char.id}
              className="flex gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4 shadow-[var(--shadow-sm)]"
            >
              {char.image && (
                <img
                  src={char.image}
                  alt={char.nameVi}
                  loading="lazy"
                  className="h-24 w-24 shrink-0 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-white object-contain p-1"
                />
              )}
              <div className="min-w-0 flex-1 space-y-1">
                <h3 className="text-base font-bold text-[var(--color-ink-primary)]">
                  <Furigana text={char.nameJa} />
                </h3>
                <p className="text-sm font-medium text-[var(--color-brand-primary)]">
                  {char.nameVi}
                  {char.nationality ? ` • ${char.nationality}` : ''}
                </p>
                <p className="text-xs font-medium text-[var(--color-ink-secondary)]">
                  {char.roleVi}
                </p>
                <ul className="list-disc space-y-0.5 pl-4 text-xs text-[var(--color-ink-secondary)]">
                  {char.detailsVi.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
