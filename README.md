# GUNGUN JOUTATSU! Tiếng Nhật sơ cấp N5 — Local Web App

Ứng dụng web học tiếng Nhật sơ cấp N5 chạy cục bộ (offline-first, không backend), chuyển hóa trọn bộ giáo trình **GUNGUN JOUTATSU! Tiếng Nhật sơ cấp N5** (14 chương across Quyển 1 [C01–07] & Quyển 2 [C08–14], Đáp án Q1/Q2 và 257 track audio gốc người Nhật đọc) sang giao diện tương tác gọn đẹp, tuân thủ nghiêm ngặt 100% cấu trúc và nội dung sách gốc.

## Chạy nhanh hằng ngày

Click đúp **`start-gungun.bat`** hoặc chạy:

```bash
npm install
npm run dev
```

Mở trình duyệt tại **`http://localhost:5173`** (cổng cố định `strictPort: true` để dữ liệu tiến độ `localStorage` không bị mất do đổi port).

## Mở bằng IntelliJ IDEA

Mở thẳng thư mục `d:\miniproject\JP` trong IntelliJ IDEA. Các Run Configurations đã được cấu hình sẵn trong `.idea/runConfigurations/`:
- **Dev Server (5173)** — chạy `npm run dev`
- **Build** — chạy `npm run build` (`tsc -b && vite build`)
- **Test** — chạy `npm run test` (`vitest run`)
- **Extract Book Assets** — chạy `npm run extract-assets` (tái tạo ảnh cắt PNG từ `sources/pdfs/` theo `scripts/crops-*.json`)

## Cấu trúc dự án

- `src/types/book.ts` — Kiểu dữ liệu chung cho Mục lục, Phần Mở đầu, Chương số hóa, Từ vựng/Trọng âm NHK, Bài tập, Kanji
- `src/data/toc.ts` — Mục lục đầy đủ 14 chương + Phần Mở đầu (khớp đúng số trang PDF sách gốc & Đáp án Q1/Q2)
- `src/data/intro.ts`, `src/data/chapter01.ts`, `src/data/chapter02.ts` — Nội dung số hóa đầy đủ Chặng 1
- `src/components/` — Giao diện bài học, `<Furigana />`, `<PitchAccent />`, `<AudioPlayer />`, `<ExerciseRunner />`, `<FallbackChapterView />` (xem trang PDF gốc + Đáp án + Audio cho C03–14)
- `src/lib/` — Chuẩn hóa chấm điểm tiếng Nhật (`grading.ts`), lưu tiến độ `localStorage` + sao lưu JSON (`storage.ts`), trợ giúp audio (`audio.ts`)
- `scripts/extract-assets.mjs` & `scripts/crops-*.json` — Script cắt hình minh họa, tranh hội thoại, thứ tự nét chữ Hán từ `sources/pdfs/` vào `public/images/`
- `sources/pdfs/` & `public/audio/` — Tài liệu bản quyền cục bộ (được bỏ qua trong `.gitignore`)

## Kiểm tra & Build

```bash
npm run typecheck
npm run test
npm run build
node scripts/extract-assets.mjs --check
```
