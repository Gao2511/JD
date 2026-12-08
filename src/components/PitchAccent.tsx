import type { PitchSegment } from '../types/book';

interface PitchAccentProps {
  segments?: PitchSegment[];
  fallbackKana?: string;
  className?: string;
}

/**
 * Renders NHK high-pitch overline & downstep (`┐`) notation directly above morae,
 * matching the GUNGUN JOUTATSU! N5 textbook vocabulary tables.
 */
export function PitchAccent({
  segments,
  fallbackKana,
  className = '',
}: PitchAccentProps) {
  if (!segments || segments.length === 0) {
    return fallbackKana ? (
      <span lang="ja" className={`font-ja text-[var(--color-ink-secondary)] ${className}`.trim()}>
        {fallbackKana}
      </span>
    ) : null;
  }

  const fullText = segments.map((s) => s.text).join('');

  return (
    <span
      lang="ja"
      className={`pitch-accent ${className}`.trim()}
      aria-label={fullText}
      title="Trọng âm cao-thấp (NHK)"
    >
      {segments.map((seg, idx) => {
        const cls = [
          'pitch-seg',
          seg.high ? 'pitch-seg--high' : '',
          seg.drop ? 'pitch-seg--drop' : '',
        ]
          .filter(Boolean)
          .join(' ');
        return (
          <span key={idx} className={cls} aria-hidden="true">
            {seg.text}
          </span>
        );
      })}
    </span>
  );
}
