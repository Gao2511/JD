# GUNGUN JOUTATSU! N5 — Design System Master (`MASTER.md`)

> Single source of truth for visual tokens, typography, layout, interaction patterns, and accessibility across the GUNGUN JOUTATSU! N5 Japanese learning web app.
> Aesthetic direction: **Modern Japanese Textbook Studio** — crisp, calm editorial clarity inspired by GUNGUN's signature matcha-leaf green, warm washi-paper surfaces, soft sumi ink, and structured textbook callouts.

---

## 1. Color System (Semantic Tokens — WCAG AA ≥ 4.5:1)

All components MUST use semantic CSS custom properties (`var(--...)`), never raw hex literals.

### Brand & Accent
| Token | Value | Contrast / Role |
|---|---|---|
| `--color-brand-primary` | `#246A2C` | Matcha deep green — primary actions, active nav, ≥ 6.4:1 on `#FFFFFF` and `#FAF9F5` |
| `--color-brand-primary-hover` | `#1C5422` | Primary hover state |
| `--color-brand-primary-soft` | `#E8F3E9` | Active sidebar item fill, soft highlight badges |
| `--color-brand-primary-border` | `#B7D9BA` | Soft green border for book section headers & callouts |
| `--color-brand-accent` | `#3B873E` | Textbook matcha leaf accent (large text, icons, progress bar fill, decorative rules) |

### Surfaces & Borders (Warm Washi Paper)
| Token | Value | Role |
|---|---|---|
| `--color-bg-canvas` | `#FAF9F5` | Warm washi-paper page canvas |
| `--color-bg-surface` | `#FFFFFF` | Primary card, table, and lesson container surface |
| `--color-bg-subtle` | `#F3F1EA` | Secondary panel, sidebar background, table header tint, audio bar |
| `--color-bg-elevated` | `#FFFFFF` | Popover / modal / mobile drawer surface |
| `--color-border-default` | `#DFDCD2` | Crisp paper-edge borders |
| `--color-border-strong` | `#C3BEB0` | Input borders, dividers |

### Typography / Ink
| Token | Value | Contrast on `#FFFFFF` / `#FAF9F5` |
|---|---|---|
| `--color-ink-primary` | `#1C241E` | Soft sumi ink — primary Japanese & Vietnamese body copy (≥ 14:1) |
| `--color-ink-secondary` | `#4A564D` | Secondary labels, metadata, furigana ruby text (≥ 7.2:1) |
| `--color-ink-muted` | `#626E65` | Captions, placeholders, timestamps (≥ 5.0:1) |
| `--color-ink-inverse` | `#FFFFFF` | Text on primary/semantic solid buttons |

### Textbook Semantic Callouts & Feedback
| Token | Value | Role |
|---|---|---|
| `--color-grammar-bg` | `#FFF8E7` | Warm amber-cream fill for Grammar Pattern boxes (`文型` / `補足`) |
| `--color-grammar-border` | `#E6B84C` | Grammar box border & numbered circle accent |
| `--color-grammar-ink` | `#7A4F01` | High-contrast amber-brown text inside grammar badges (≥ 6.5:1) |
| `--color-kanji-bg` | `#F4F7FA` | Calm slate-paper tint for Kanji cards (`漢字`) |
| `--color-kanji-border` | `#C7D6E5` | Kanji card border |
| `--color-success` | `#1E6F3D` | Emerald ink for correct answers (≥ 5.9:1) |
| `--color-success-bg` | `#EAF7EF` | Correct answer surface |
| `--color-success-border` | `#9BD5B2` | Correct answer border |
| `--color-error` | `#B8292F` | Crimson ink for wrong answers & validation errors (≥ 5.6:1) |
| `--color-error-bg` | `#FDF0F0` | Wrong answer feedback card tint |
| `--color-error-border` | `#EAB0B3` | Wrong answer border |
| `--color-assist-bg` | `#EFF4FB` | Subtle pill fill for `"Dịch hỗ trợ"` translation badge |
| `--color-assist-ink` | `#244F85` | High-contrast ink for `"Dịch hỗ trợ"` badge (≥ 7.4:1) |
| `--color-assist-border` | `#C2D5EE` | Pill border |
| `--color-pitch-line` | `#D32F2F` | NHK high-pitch overline & drop bar color (matches Japanese textbooks) |
| `--color-focus-ring` | `#246A2C` | 2px solid outline + 2px offset visible focus indicator |

---

## 2. Typography

### Font Families
- **Japanese (`--font-ja`):** `'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif` — crisp Kanji radicals, Hiragana, Katakana, and `<ruby>` Furigana legibility.
- **Vietnamese / UI (`--font-ui`):** `'Be Vietnam Pro', 'Noto Sans JP', system-ui, sans-serif` — clean geometric Vietnamese diacritics with seamless fallback to Japanese glyphs.
- **Monospace (`--font-mono`):** `'JetBrains Mono', ui-monospace, monospace` — audio track IDs (`1-1`), timestamps, and page numbers.

### Type Scale & Rhythm
- Base font size: `16px` (`1rem`), body line-height `1.65` (generous enough for `<ruby>` furigana without line collision).
- **Japanese text with furigana:** `line-height: 2.15` so `<rt>` annotations (`0.58em`, `font-weight: 500`, `color: var(--color-ink-secondary)`) never collide with the line above.
- **Hierarchy (strict heading levels, never skip):**
  - `h1` (Chapter/Page Title): `1.75rem` (28px), weight 700, `line-height: 1.3`, tracking `-0.015em`.
  - `h2` (Major Book Section: `A`, `B`, `C`, `漢字`, `読む練習`, `聞く練習`, `確認テスト`, `文型リスト`): `1.375rem` (22px), weight 700, `line-height: 1.35`.
  - `h3` (Grammar Point `① ② ③` / Subsection): `1.125rem` (18px), weight 600, `line-height: 1.45`.
  - `body`: `1rem` (16px), weight 400.
  - `small` / metadata / badges: `0.8125rem` (13px) to `0.875rem` (14px). Never `< 12px` for readable copy (`<rt>` furigana exempt at ~10–11px relative to ruby base).

---

## 3. Spacing, Radius & Elevation

### Spacing Scale (`0.25rem` / 4px increments)
- `--space-1`: `4px` | `--space-2`: `8px` | `--space-3`: `12px` | `--space-4`: `16px`
- `--space-5`: `20px` | `--space-6`: `24px` | `--space-8`: `32px` | `--space-10`: `40px` | `--space-12`: `48px`

### Border Radius Hierarchy (Avoid "rounded-2xl everything")
- `--radius-sm`: `4px` — badges, pills, inline code, pitch badges
- `--radius-md`: `8px` — buttons, inputs, audio controls, table cells
- `--radius-lg`: `12px` — cards, grammar boxes, exercise containers, illustration frames
- `--radius-full`: `9999px` — grammar step circles (`①`), play button, toggle pills

### Elevation
- Prefer crisp `1px solid var(--color-border-default)` paper edges over heavy drop shadows.
- `--shadow-sm`: `0 1px 2px rgba(28, 36, 30, 0.05)` (cards)
- `--shadow-md`: `0 6px 20px rgba(28, 36, 30, 0.08)` (mobile sidebar drawer, sticky header, modals)

---

## 4. Layout & Responsive Architecture

- **App Shell:**
  - Fixed left sidebar (`288px` on desktop `≥ 1024px`) with full book tree: Phần Mở đầu + Quyển 1 (Chương 01–07) + Quyển 2 (Chương 08–14), each expandable to exact book sub-sections.
  - Sticky top utility bar (`56px` height): mobile drawer toggle (`< 1024px`), current breadcrumb, global **Furigana toggle** (`ふりがな: Bật/Tắt`), overall progress indicator, and **Sao lưu / Khôi phục JSON** trigger.
  - Main reading column: `max-width: 920px`, centered with generous side gutters (`16px` mobile, `24px` tablet, `32px` desktop). Zero horizontal overflow at `320px`, `768px`, `1024px`, `1440px`.
- **Breakpoints:**
  - Mobile: `< 768px` (single column, slide-over sidebar drawer with backdrop & Escape/focus management)
  - Tablet: `768px – 1023px` (drawer sidebar, 2-col grids where helpful)
  - Desktop: `≥ 1024px` (persistent sidebar + main column)

---

## 5. Textbook-Specific Components

1. **`<Furigana>`:** Parses inline ruby notation or structured segments into native `<ruby><rb>...</rb><rp>(</rp><rt>...</rt><rp>)</rp></ruby>`. When `showFurigana === false`, hides `<rt>` cleanly while preserving vertical rhythm.
2. **`<PitchAccent>`:** Renders Japanese NHK pitch-accent overline directly above high-pitch morae (`border-top: 2px solid var(--color-pitch-line)`), with a right vertical drop (`border-right: 2px solid var(--color-pitch-line)`) on the downstep mora (accent nucleus) — matching GUNGUN textbook visual notation without relying on color alone.
3. **`<AudioPlayer>`:** Compact inline bar with track badge (`1-1`), track title, 40×40px Play/Pause button, accessible range seek slider, elapsed/total monospace time, and playback speed pill group (`0.75x`, `1x`, `1.25x`). Handles missing/loading/error states gracefully.
4. **`<VocabTable>`:** Clean study table for `言葉` & `表現` with columns: learned checkbox (min 40px tap target), Japanese word with `<Furigana>`, NHK `<PitchAccent>`, and Vietnamese meaning (blurred/masked cleanly when **"Ẩn nghĩa"** study mode is enabled, revealable per-row on click/Enter).
5. **`<ExerciseRunner>`:** Supports `text_input`, `multiple_choice`, `matching`, `fill_blank`, and `open_note`.
   - **Wrong / Reveal Feedback Card (CRITICAL):** Distinct crimson-bordered card with status icon + label (`Chưa đúng` / `Đáp án chuẩn`), displaying:
     - Official `canonicalAnswer` (rendered with `<Furigana>`)
     - Vietnamese `translationVi`, paired with a subtle `"Dịch hỗ trợ"` pill badge whenever `translationSource === 'assistant'`
     - Optional `scriptJa` + `scriptVi` (for listening exercises)
     - Optional `★` book `explanationVi`
6. **`<KanjiSection>`:** Structured Kanji cards grouped strictly by book group (`1.1`, `1.2`, …), displaying large Kanji glyph, Hán Việt badge (`---` for kokuji like `畑`), Kun (`訓`) & On (`音`) readings, cropped stroke-order diagram (`<img>` with `loading="lazy"` and crisp border), example words, and learned toggle.
7. **`<FallbackChapterView>`:** For Layer-2 chapters (03–14), renders the chapter's exact book sub-section pills (jumping straight to the section's PDF page range), a clean segmented toggle between **Trang sách gốc** and **Xem Đáp án** (jumping to the exact Answer PDF pages), and the chapter's full **Danh sách Audio** player list.

---

## 6. Accessibility, Motion & Anti-Patterns (Priority Rules 1–10)

- **Icons:** Exclusively `lucide-react` crisp stroke SVGs (`aria-hidden="true"` on decorative icons). Never use raw emoji as UI icons.
- **Touch & Hit Targets:** Minimum `40px` (`44px` on mobile/primary actions) interactive height/width, minimum `8px` gap between adjacent controls.
- **Keyboard & Focus:** Native `<button>`, `<input>`, `<label>`, ARIA tabs (`role="tablist"`, `role="tab"`, `aria-selected`), dialog Escape/focus handling, visible `:focus-visible` 2px matcha focus ring on all interactive controls.
- **Color Independence:** Correct/wrong/completed states ALWAYS pair semantic color with a `lucide-react` icon (`CheckCircle2`, `XCircle`, `AlertCircle`) and text label.
- **Motion:** Subtle `150ms–200ms ease-out` transitions for hover/reveal/drawer states only; respect `@media (prefers-reduced-motion: reduce)`.
- **Explicit Anti-Patterns Rejected:** No purple/indigo AI gradients, no heavy layered shadows, no placeholder-only form fields, no truncated Japanese sentences, no emoji bullets.
