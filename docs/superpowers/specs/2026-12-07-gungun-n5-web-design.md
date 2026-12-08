# Thiết kế Dự án: Web Học Tiếng Nhật Sơ cấp N5 (GUNGUN JOUTATSU! N5)

**Ngày cập nhật:** 2026-12-07  
**Trạng thái:** Sẵn sàng phê duyệt (đã qua rà soát kỹ thuật)  
**Phong cách triển khai:** Gọn, đủ dùng, không thừa lớp trừu tượng (`/ponytail` active)

---

## 1. Ý định & Mục tiêu (Intent & Why)

Xây dựng ứng dụng web học tiếng Nhật N5 chạy cục bộ (local) cho cá nhân, chuyển hóa trọn bộ giáo trình **GUNGUN JOUTATSU! Tiếng Nhật sơ cấp N5** (14 chương: Quyển 1 [C1–7] & Quyển 2 [C8–14], 2 bộ Đáp án Q1/Q2, và Audio) từ PDF tĩnh sang web học tương tác gọn đẹp, tiện ôn luyện, nhưng **tuân thủ nghiêm ngặt 100% nội dung, kiến thức, phân chia mục nhỏ và hình minh họa của sách gốc**.

---

## 2. Mục tiêu, Ngoài phạm vi & Phản mục tiêu

### 2.1. Mục tiêu (Goals)
1. **Chia nhỏ mục đúng 100% như sách, tuyệt đối không đổi cấu trúc:**
   - **Phần Mở đầu:** Khái niệm & đặc điểm tiếng Nhật, Trọng âm & ngữ điệu, Chữ Hán & thứ tự nét, Hướng dẫn sử dụng sách, Giới thiệu các nhân vật chính.
   - **14 Chương** (Quyển 1: C01–C07; Quyển 2: C08–C14), mỗi chương giữ nguyên đúng từng mục nhỏ theo Mục lục sách:
     - Các phần **A, B, C (và D nếu có)**: Mục tiêu (`目標`) & Mẫu câu (`文型`) → Từ vựng (`語彙`: `言葉` & `表現` kèm vạch trọng âm cao-thấp NHK) → từng mục Ngữ pháp đánh số `① ② ③…` (`文型` kèm bối cảnh, tranh hội thoại, audio, giải thích, `練習`) → Bổ sung (`補足`, nếu có) → Luyện tập căn bản (`基本練習`).
     - **Chữ Hán (`漢字`):** Đúng từng nhóm số (`1.1`, `1.2`…), âm Hán Việt, âm Kun (`訓`), âm On (`音`), ví dụ + nghĩa, và ảnh thứ tự nét viết cắt từ sách.
     - **Đọc hiểu (`読む練習`)**, **Nghe hiểu (`聞く練習`)**, **Kiểm tra tổng hợp (`確認テスト`)**, **Danh sách ngữ pháp (`文型リスト`)** (có ô tự ghi chú nghĩa/ví dụ).
2. **Hình minh họa sắc nét như sách:** Cắt độ phân giải cao trực tiếp từ PDF vector gốc cho tranh tình huống, sơ đồ, thứ tự nét Kanji và hình bài đọc/bài tập.
3. **Bài tập đúng từng dạng trong sách + phản hồi khi sai:**
   - Hỗ trợ đủ dạng xuất hiện trong sách: điền text (`text_input`), trắc nghiệm (`multiple_choice`), nối câu (`matching`), điền vào ngoặc (`fill_blank`), nghe hiểu (`listening`), đọc hiểu (`reading`).
   - **Khi làm sai:** Hiện ngay **đáp án chuẩn từ file Đáp án Q1/Q2 kèm dịch nghĩa tiếng Việt** (+ script nghe nếu bài nghe có trong Đáp án).
   - **Quy tắc dịch đáp án (đã chốt — 1A):** Nếu câu nào trong file Đáp án gốc không ghi sẵn câu dịch tiếng Việt, bổ sung bản dịch tiếng Việt sát nghĩa kèm nhãn nhỏ **"Dịch hỗ trợ"** để phân biệt rõ với nguyên văn sách.
4. **Audio tại chỗ:** Gắn trình phát audio ngay tại mọi mục có ký hiệu track trong sách (`1-1`, `1-4`, `1-22`…), hỗ trợ phát/tạm dừng, tua, chỉnh tốc độ (0.75x / 1x / 1.25x).
5. **Lưu tiến độ cục bộ gọn nhẹ:** Lưu bài đã hoàn thành, điểm làm bài, câu sai cần ôn, từ vựng/Kanji đã thuộc và ghi chú `文型リスト` trực tiếp trên trình duyệt + xuất/nhập file JSON sao lưu.
6. **Không có chương trống (2 lớp dữ liệu):** Cả 14 chương chia đủ mục nhỏ đúng sách ngay từ đầu. Chương đã số hóa sâu chạy giao diện tương tác đầy đủ; chương đang chờ số hóa cuốn chiếu hiển thị ngay vùng trang sách gốc sắc nét theo đúng mục lục kèm xem Đáp án.

### 2.2. Ngoài phạm vi (Non-goals)
- Không dựng backend server, database (MySQL/PostgreSQL/SQLite/Firebase) hay đăng nhập nhiều tài khoản.
- Chưa đưa các tài liệu phụ trong Drive (`List kaiwa 1-1`, `Ebook tổng hợp`, `Hội thoại chủ đề`, `Ngữ pháp bổ sung`, `Đề JLPT`) — làm xong 14 chương sách chính trước.
- Không bịa thêm ví dụ, bài tập hay ngữ pháp ngoài sách.

### 2.3. Phản mục tiêu (Anti-goals)
- Sai kiến thức sách (lệch furigana, mất/sai vạch trọng âm NHK, sai đáp án, dịch sai).
- Thay hình minh họa sách bằng chữ suông hoặc ảnh mờ vỡ.
- Dùng script auto-parse PDF mù hàng loạt làm sai cấu trúc tiếng Nhật.
- Chấm bài text quá cứng nhắc làm sai oan vì khoảng trắng full-width/half-width, dấu chấm `。`, hay các biến thể đồng nghĩa sách cho phép (ví dụ `じゃないです` / `じゃありません` / `ではありません`).

---

## 3. Nguồn tài nguyên & Ràng buộc thực tế

- **Sách gốc (local ZIP):** `c:\Users\Caoky\Downloads\GUNGUN TIẾNG NHẬT SƠ CẤP N5-VIP (260829)-20261207T103423Z-1-001.zip` (~48 MB, 16 file PDF vector có font Unicode + ảnh nhúng sắc nét; Q1 ~290 trang, Q2 ~295 trang).
- **Đáp án gốc (HTTP 200 OK):**
  - Q1: `https://dungmori.com/cdn/pdf/44_1787201761_%C4%90%C3%A1p%20%C3%A1n.GG-N5-Q1-260819.pdf` (10.7 MB, 111 trang).
  - Q2: `https://dungmori.com/cdn/pdf/45_1787207608_%C4%90%C3%A1p%20%C3%A1n.GG-N5-Q2-260820.pdf` (11.8 MB).
- **Audio sách giáo khoa (ĐÃ KIỂM CHỨNG — TẢI TRỰC TIẾP ĐƯỢC 100%):**
  - Giải mã 2 mã QR "Audio" ở cuối Mục lục Q1 & Q2 cho ra 2 trang chính thức (truy cập công khai `200 OK`, không cần đăng nhập):
    - Q1 (127 track MP3): `https://dungmori.com/sach/am-thanh/tieng-nhat-so-cap-1-quyen1`
    - Q2 (130 track MP3): `https://dungmori.com/sach/am-thanh/tieng-nhat-so-cap-1-quyen2`
  - Tổng cộng **257 file MP3 bản gốc người Nhật đọc** kèm sẵn tên track chuẩn từng mục (ví dụ `1-1 (từ vựng 1A)`, `1-2 (tình huống 1A - 1)`…), tải trực tiếp qua `https://dungmori.com/cdn/book_audio/<file>` (`200 OK audio/mpeg`). Không cần tổng hợp giọng đọc máy (TTS).
- **Môi trường:** Windows, workspace `d:\miniproject\JP` (đang trống), sẵn **Node.js v22.23.4** (không có Python) → dùng thuần hệ sinh thái Node.js.

---

## 4. Các hướng đã cân nhắc & Hướng được chọn (Approaches)

1. **Hướng 1 — Web số hóa hoàn chỉnh + cắt hình gốc từ PDF, cuốn chiếu từng chặng (ĐÃ CHỌN):**
   - Tách dữ liệu từng chương thành JSON chuẩn kiểm duyệt kỹ + cắt hình minh họa trực tiếp từ PDF gốc + bài tập tương tác đầy đủ chấm điểm và hiện đáp án kèm dịch khi sai.
   - Chặng 1 xây nền tảng hoàn chỉnh + số hóa chuẩn 100% **Phần Mở đầu + Chương 01 & Chương 02** để đối chiếu kiểm chứng với sách, đồng thời **Chương 03–14** có sẵn đúng cây mục lục sách và mở xem ngay trang sách gốc sắc nét + đối chiếu Đáp án, sau đó cuốn chiếu tiếp cho đủ 14 chương.
   - *Đánh đổi:* Biên soạn từng chặng lâu hơn nhưng đảm bảo tuyệt đối không sai kiến thức.
2. **Hướng 2 — Hybrid (ảnh cắt từng mục từ PDF cho lý thuyết + bài tập/audio tương tác riêng):** Phủ nhanh cả 14 chương nhưng không chọn chữ/ẩn nghĩa dò từ vựng được và kém linh hoạt giao diện.
3. **Hướng 3 — Auto-parse PDF hàng loạt (ĐÃ LOẠI):** Rủi ro cao lệch furigana, mất gạch trọng âm NHK và nhầm đáp án.

---

## 5. Phần đã chốt & Các quyết định kỹ thuật

### 5.1. Người dùng đã chốt
- Web cá nhân local, không cài database server.
- Làm trọn bộ **14 chương sách chính + Đáp án Q1/Q2 + Audio sách** trước.
- **Chia nhỏ mục đúng y hệt sách, không được thay đổi**; nội dung, kiến thức, hình ảnh tuân theo sách nghiêm ngặt; trang trí và bố cục linh hoạt.
- Dạng bài tập theo sách (text, multiple choice, nối câu, nghe…); khi sai hiện đáp án chuẩn kèm dịch nghĩa tiếng Việt (nếu file Đáp án gốc không dịch sẵn → bổ sung dịch sát nghĩa gắn nhãn **"Dịch hỗ trợ"**).
- Chọn **Hướng 1**.

### 5.2. Các quyết định kỹ thuật đề xuất *(mời người dùng kiểm tra khi duyệt)*
1. **Ranh giới Chặng 1:** Dựng trọn khung web + cây mục lục đủ 14 chương đúng từng mục nhỏ của sách + số hóa tương tác 100% **Phần Mở đầu + Chương 01 & Chương 02**; **Chương 03–14** xem trước theo từng mục bằng trang PDF gốc sắc nét + Đáp án, rồi cuốn chiếu tiếp sau khi kiểm chứng.
2. **Lưu trữ local bằng `localStorage` trực tiếp + Xuất/Nhập JSON:** Dữ liệu tiến độ, điểm và ghi chú của 14 chương chỉ ~100–200 KB — dùng thẳng `localStorage` gọn nhẹ, không cài thêm thư viện IndexedDB hay viết tầng trừu tượng "để dành sau".
3. **Mức chi tiết lớp dự phòng Chương 03–14:** Dùng đúng số trang trong Mục lục gốc `0.1`/`0.2` để nhảy thẳng vào từng phần A/B/C/D, Chữ Hán, Đọc hiểu, Nghe hiểu, Luyện tập tổng hợp, kèm tab đối chiếu Đáp án chương và danh sách audio chương (không đánh chỉ mục thủ công từng icon loa trên ~480 trang trước khi số hóa sâu chương đó).
4. **Nguồn Audio gốc 100% (đã xác minh):** Tải trực tiếp 257 track MP3 chuẩn của sách (127 track Q1 + 130 track Q2) từ 2 trang QR Audio chính thức của sách về `public/audio/` theo mã track (`1-1.mp3`, `1-2.mp3`…), gắn đúng từng mục Từ vựng, Hội thoại tình huống, Luyện tập căn bản và Luyện nghe. Không cần tạo giọng TTS.
5. **Cách mở web hằng ngày & quản lý file bản quyền:** Chạy local trên **cổng cố định** (`http://localhost:5173`) kèm file `start-gungun.bat` click đúp để mở ngay (tránh lỗi `file://` và đảm bảo không bao giờ mất tiến độ `localStorage` do đổi port). Các file PDF/ảnh cắt/audio bản quyền đưa vào `.gitignore`, đi kèm script Node trích xuất tái lập từ file nguồn trên máy.
6. **Chuẩn hóa chấm điểm `text_input`:** Mỗi câu lưu đáp án chuẩn sách + mảng biến thể sách chấp nhận (Hiragana/Kanji, `じゃないです`/`じゃありません`/`ではありません`), tự chuẩn hóa khoảng trắng full-width/half-width và dấu câu `。`/`？` trước khi so sánh; bài tập tự viết mở (`文型リスト` / tự đặt câu) cho lưu ghi chú và xem đáp án mẫu thay vì ép chấm sai.

### 5.3. Phần để lại cho Builder khi lập kế hoạch & triển khai
- Stack đề xuất: React + TypeScript + Vite (chạy thuần Node.js, không backend).
- Giao diện chi tiết, bảng màu, font chữ Nhật–Việt, component `<Furigana>` (có nút bật/tắt nhanh) và `<PitchAccent>` (vạch cao độ NHK).
- Schema dữ liệu JSON cụ thể, script Node trích xuất/cắt ảnh từ PDF và giải mã QR, bộ test kiểm tra chấm bài & toàn vẹn dữ liệu.
