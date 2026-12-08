import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Pause, Play, Volume2 } from 'lucide-react';
import {
  formatAudioTime,
  getAudioFallbackUrl,
  getCachedAudioTrack,
  loadAudioManifest,
} from '../lib/audio';
import type { AudioTrackMeta } from '../types/book';

const SPEEDS = [0.75, 1, 1.25] as const;

interface AudioPlayerProps {
  audioId: string;
  label?: string;
  compact?: boolean;
}

export function AudioPlayer({ audioId, label, compact = false }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [meta, setMeta] = useState<AudioTrackMeta | undefined>(() =>
    getCachedAudioTrack(audioId),
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [rate, setRate] = useState<(typeof SPEEDS)[number]>(1);
  const [hasError, setHasError] = useState(false);

  const src = meta?.localRel ?? getAudioFallbackUrl(audioId);
  const trackTitle = label ?? meta?.displayName ?? `Track ${audioId}`;

  useEffect(() => {
    let active = true;
    loadAudioManifest().then((map) => {
      if (!active) return;
      const found = map.get(audioId);
      if (found) setMeta(found);
    });
    return () => {
      active = false;
    };
  }, [audioId]);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setHasError(false);
  }, [src]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    setHasError(false);
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      try {
        el.playbackRate = rate;
        await el.play();
        setIsPlaying(true);
      } catch {
        setHasError(true);
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (nextTime: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleRateChange = (nextRate: (typeof SPEEDS)[number]) => {
    setRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
  };

  return (
    <div
      className={`rounded-[var(--radius-lg)] border border-[var(--color-border-default)] bg-[var(--color-bg-subtle)] ${
        compact ? 'px-3 py-2' : 'px-4 py-3'
      }`}
    >
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? `Tạm dừng ${trackTitle}` : `Phát ${trackTitle}`}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse)] transition-colors hover:bg-[var(--color-brand-primary-hover)] cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 translate-x-0.5" aria-hidden="true" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] bg-[var(--color-brand-primary-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--color-brand-primary)] font-mono-num">
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              {audioId}
            </span>
            <span className="truncate text-sm font-medium text-[var(--color-ink-primary)]">
              {trackTitle}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <input
              type="range"
              min={0}
              max={duration > 0 ? duration : 100}
              step={0.1}
              value={duration > 0 ? currentTime : 0}
              disabled={duration === 0}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label={`Tua âm thanh ${trackTitle}`}
              className="h-2 flex-1 cursor-pointer accent-[var(--color-brand-primary)] disabled:opacity-50"
            />
            <span className="shrink-0 text-xs text-[var(--color-ink-muted)] font-mono-num">
              {formatAudioTime(currentTime)} /{' '}
              {duration > 0 ? formatAudioTime(duration) : meta?.duration ?? '0:00'}
            </span>
          </div>
        </div>

        <div
          className="flex shrink-0 items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-0.5"
          role="group"
          aria-label="Tốc độ phát âm thanh"
        >
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleRateChange(s)}
              aria-pressed={rate === s}
              className={`min-h-[32px] rounded-[var(--radius-sm)] px-2 text-xs font-medium font-mono-num transition-colors cursor-pointer ${
                rate === s
                  ? 'bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse)]'
                  : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-bg-subtle)]'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      {hasError && (
        <p
          role="alert"
          className="mt-2 flex items-center gap-1.5 text-xs text-[var(--color-error)]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Không thể phát tệp âm thanh ({src}). Kiểm tra lại thư mục public/audio/.
        </p>
      )}
    </div>
  );
}
