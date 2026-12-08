import type { AudioTrackMeta } from '../types/book';

let manifestPromise: Promise<Map<string, AudioTrackMeta>> | null = null;
let cachedManifest: Map<string, AudioTrackMeta> | null = null;

/**
 * Deterministic fallback path for textbook audio tracks:
 * Chapters 1–7 live in `/audio/q1/<id>.mp3`, Chapters 8–14 live in `/audio/q2/<id>.mp3`.
 */
export function getAudioFallbackUrl(audioId: string): string {
  const chapterNum = Number.parseInt(audioId.split('-')[0] ?? '1', 10);
  const volume = Number.isFinite(chapterNum) && chapterNum >= 8 ? 'q2' : 'q1';
  return `/audio/${volume}/${audioId}.mp3`;
}

export function getCachedAudioTrack(audioId: string): AudioTrackMeta | undefined {
  return cachedManifest?.get(audioId);
}

export async function loadAudioManifest(): Promise<Map<string, AudioTrackMeta>> {
  if (cachedManifest) return cachedManifest;
  if (!manifestPromise) {
    manifestPromise = fetch('/audio/manifest.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<AudioTrackMeta[]>;
      })
      .then((items) => {
        const map = new Map<string, AudioTrackMeta>();
        for (const item of items) {
          map.set(item.id, item);
        }
        cachedManifest = map;
        return map;
      })
      .catch(() => {
        // Return an empty map on network error so callers fall back to deterministic URLs
        return new Map<string, AudioTrackMeta>();
      });
  }
  return manifestPromise;
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
