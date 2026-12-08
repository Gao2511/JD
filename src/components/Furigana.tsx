import { createContext, useContext } from 'react';
import { ensureFurigana } from '../lib/furiganaFallback';
import { parseRubyText } from '../lib/grading';
import type { RubyText } from '../types/book';

export const FuriganaContext = createContext<boolean>(true);

export function useShowFurigana(): boolean {
  return useContext(FuriganaContext);
}

interface FuriganaProps {
  text: RubyText;
  show?: boolean;
  className?: string;
}

/**
 * Renders compact RubyText (`私[わたし]は 学生[がくせい]です。`) as native
 * `<ruby>` annotations, respecting the global `showFurigana` toggle.
 */
export function Furigana({ text, show, className = '' }: FuriganaProps) {
  const globalShow = useShowFurigana();
  const visible = show ?? globalShow;
  const tokens = parseRubyText(ensureFurigana(text));

  return (
    <span
      lang="ja"
      className={`ja-ruby ${visible ? '' : 'ja-ruby--no-furigana'} ${className}`.trim()}
    >
      {tokens.map((tok, idx) =>
        tok.reading ? (
          <ruby key={idx}>
            {tok.base}
            <rp>(</rp>
            <rt>{tok.reading}</rt>
            <rp>)</rp>
          </ruby>
        ) : (
          <span key={idx}>{tok.base}</span>
        ),
      )}
    </span>
  );
}
