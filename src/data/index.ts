import type { ChapterData, IntroData, TocChapter, TocSection } from '../types/book';
import { TOC } from './toc';

export { TOC };

/**
 * Digitized Layer-1 content registry.
 * Uses Vite eager glob so the app builds cleanly while content modules
 * (`./intro.ts`, `./chapter01.ts`, `./chapter02.ts`) are authored in parallel,
 * and automatically wires them in as soon as they exist.
 */
const introModules = import.meta.glob<{ INTRO_DATA: IntroData }>('./intro.ts', {
  eager: true,
});
const chapterModules = import.meta.glob<{ CHAPTER_DATA: ChapterData }>('./chapter*.ts', {
  eager: true,
});

export const INTRO_DATA: IntroData | undefined = Object.values(introModules)[0]?.INTRO_DATA;

export const DIGITIZED_CHAPTERS: Record<string, ChapterData> = {};
for (const mod of Object.values(chapterModules)) {
  if (mod?.CHAPTER_DATA?.id) {
    DIGITIZED_CHAPTERS[mod.CHAPTER_DATA.id] = mod.CHAPTER_DATA;
  }
}

export function getTocChapter(chapterId: string): TocChapter | undefined {
  return TOC.find((ch) => ch.id === chapterId);
}

export function getTocSection(
  chapterId: string,
  sectionId: string,
): TocSection | undefined {
  return getTocChapter(chapterId)?.sections.find((sec) => sec.id === sectionId);
}

export function getChapterData(chapterId: string): ChapterData | undefined {
  return DIGITIZED_CHAPTERS[chapterId];
}
