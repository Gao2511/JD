import type { IntroData } from '../types/book';

/**
 * Phần Mở đầu — GUNGUN JOUTATSU! Tiếng Nhật sơ cấp N5
 * Nguồn: `0.1.GIỚI THIỆU VÀ MỤC LỤC N5 (C1-7) Q1_260829.pdf` (trang 1–7).
 */
export const INTRO_DATA: IntroData = {
  id: 'intro',
  titleJa: 'はじめに・本の使い方・登場人物',
  titleVi: 'Phần Mở đầu — Khái niệm, Hướng dẫn & Nhân vật',
  overviewVi:
    'Tổng quan các khái niệm nền tảng của tiếng Nhật (từ loại, ngữ pháp, trọng âm cao–thấp chuẩn NHK, ngữ điệu, chữ Hán & thứ tự nét), hướng dẫn cấu trúc sách GUNGUN JOUTATSU! N5 (14 chương) và giới thiệu 11 nhân vật chính xuất hiện xuyên suốt bộ giáo trình.',

  theorySections: [
    {
      id: 'intro-1-tu-loai',
      titleVi: '1. Từ loại trong tiếng Nhật',
      titleJa: '品詞',
      paragraphsVi: [
        'Trong sách GUNGUN JOUTATSU! Tiếng Nhật sơ cấp N5, 5 nhóm từ loại cơ bản được ký hiệu thống nhất như bảng dưới đây để giúp người học dễ theo dõi cấu trúc mẫu câu.',
      ],
      table: {
        headers: ['Từ loại', 'Ký hiệu trong sách', 'Giải thích & Ví dụ'],
        rows: [
          [
            'Danh từ',
            'N',
            'Chỉ người, vật, khái niệm. Ví dụ: 私 (わたし - tôi), 本 (ほん - sách), 日本 (にほん - Nhật Bản), 勉強 (べんきょう - việc học).',
          ],
          [
            'Động từ',
            'V (V I, V II, V III)*',
            'Diễn tả hành động, trạng thái, sự thay đổi. Có biến đổi theo thì và thể. Ví dụ: 食べる (たべる - ăn), 咲く (さく - nở), 落ちる (おちる - rơi), ある (có). *Động từ chia thành 3 nhóm: Nhóm 1 (V I), Nhóm 2 (V II), Nhóm 3 (V III). Mỗi nhóm có quy tắc chia thể động từ riêng, giúp việc học và ghi nhớ dễ dàng hơn. (Các nhóm này sẽ được học chi tiết ở chương 8.)',
          ],
          [
            'Tính từ đuôi い',
            'Aい',
            'Diễn tả tính chất, trạng thái của sự vật, sự việc, kết thúc bằng chữ 「い」 ở dạng từ điển. Ví dụ: おいしい (ngon), 赤い (あかい - đỏ), かわいい (dễ thương).',
          ],
          [
            'Tính từ đuôi な',
            'Aな',
            'Là những tính từ đa số không kết thúc bằng 「い」 ở dạng từ điển và khi bổ nghĩa cho danh từ phải thêm 「な」 vào giữa. Ví dụ: しずか (yên tĩnh), まじめ (nghiêm túc). *Lưu ý: một số tính từ kết thúc bằng 「い」 nhưng lại thuộc nhóm tính từ đuôi な (ví dụ: きれい (đẹp), きらい (ghét)).',
          ],
          [
            'Trạng từ, phó từ',
            'Adv.',
            'Bổ sung ý nghĩa cho động từ, tính từ. Ví dụ: よく (thường xuyên), とても (rất).',
          ],
        ],
      },
    },
    {
      id: 'intro-2-dac-diem-ngu-phap',
      titleVi: '2. Đặc điểm về ngữ pháp',
      titleJa: '文法の特徴',
      paragraphsVi: [
        'Ngữ pháp tiếng Nhật có những điểm khác biệt cơ bản so với tiếng Việt về trật tự câu, cụm danh từ và hệ thống thì.',
      ],
      bulletPoints: [
        {
          label: 'Trật tự câu trong tiếng Nhật',
          ja: '田中[たなか]さんは コーヒーを 飲[の]みます。',
          vi: 'Thông thường, tiếng Nhật sắp xếp câu theo trật tự: Chủ ngữ - Tân ngữ - Động từ. Trong một câu, chủ thể hành động đứng đầu, sau đó là đối tượng của hành động, và cuối cùng là hành động. Trong khi đó, tiếng Việt thường theo thứ tự Chủ ngữ - Động từ - Tân ngữ. (Ví dụ: Tanaka uống cà phê.)',
        },
        {
          label: 'Cụm danh từ',
          ja: 'きれいな 絵[え]',
          vi: 'Trong cụm danh từ, cách đặt thành phần bổ ngữ, tính từ… trong tiếng Nhật cũng khác với tiếng Việt (thành phần bổ nghĩa đứng trước danh từ). Ví dụ: Bức tranh đẹp → きれいな 絵.',
        },
        {
          label: 'Thì trong tiếng Nhật — Thì Phi quá khứ',
          vi: 'Dùng để diễn đạt sự việc ở hiện tại hoặc tương lai.',
        },
        {
          label: 'Thì trong tiếng Nhật — Thì Quá khứ',
          vi: 'Dùng để diễn đạt sự việc đã xảy ra. Khác với tiếng Anh, tiếng Nhật không phân biệt hiện tại và tương lai bằng hình thức ngữ pháp (không có cách chia thể hiện tại, thể tương lai). Thay vào đó, người học cần dựa vào ngữ cảnh hoặc các trạng từ chỉ thời gian để hiểu đúng.',
        },
      ],
      images: [
        {
          src: '/images/intro/word-order.png',
          alt: 'Sơ đồ trật tự câu Chủ ngữ - Tân ngữ - Động từ',
          caption: 'So sánh trật tự câu tiếng Việt và tiếng Nhật: Tanaka uống cà phê ↔ 田中さんは コーヒーを 飲みます。',
        },
        {
          src: '/images/intro/noun-phrase.png',
          alt: 'Sơ đồ cụm danh từ trong tiếng Nhật',
          caption: 'So sánh cụm danh từ: Bức tranh đẹp ↔ きれいな 絵',
        },
      ],
    },
    {
      id: 'intro-3-trong-am-ngu-dieu',
      titleVi: '3. Trọng âm cao - thấp và ngữ điệu',
      titleJa: '高低アクセントとイントネーション',
      paragraphsVi: [
        'Khác với tiếng Anh, trọng âm trong tiếng Nhật (高低アクセント - こうていアクセント) không dựa vào độ mạnh - yếu hay độ dài - ngắn, mà dựa trên cao độ của âm thanh. Người Nhật phân biệt từ bằng việc âm tiết nào lên cao và âm tiết nào xuống thấp.',
        'Trọng âm cao - thấp đặc biệt quan trọng khi giao tiếp, vì nhiều từ có cách viết giống nhau nhưng nghĩa khác nhau tùy theo vị trí cao độ. *Lưu ý: Đôi khi cùng 1 từ nhưng tùy vùng miền mà cách đặt trọng âm có thể khác nhau.',
        'Trong sách GUNGUN JOUTATSU! Tiếng Nhật sơ cấp N5, các chữ được ký hiệu bằng gạch ngang bên trên cho biết âm tiết đó được đọc cao. Phần trọng âm được giới thiệu trong sách đang theo chuẩn NHK - giọng Tokyo.',
        'Ngữ điệu (イントネーション) là nhịp điệu và cách lên – xuống giọng của cả câu, không chỉ của một từ. Trong tiếng Nhật, ngữ điệu thường xuống giọng ở cuối câu khẳng định, câu phủ định,... và lên giọng ở cuối câu hỏi. Chỉ cần ngữ điệu lên xuống khác nhau thì nghĩa của câu có thể thay đổi hoàn toàn. Trong bộ sách GUNGUN JOUTATSU! Tiếng Nhật sơ cấp N5, với những điểm ngữ pháp cần chú ý ngữ điệu, sẽ có hướng dẫn cụ thể để bạn đọc luyện tập.',
      ],
      bulletPoints: [
        {
          label: 'Ví dụ trọng âm (1)',
          ja: '橋[はし]',
          pitch: [
            { text: 'は', high: false },
            { text: 'し', high: true },
          ],
          vi: '橋 (cây cầu) — lên cao ở âm 「し」.',
        },
        {
          label: 'Ví dụ trọng âm (2)',
          ja: '箸[はし]',
          pitch: [
            { text: 'は', high: true, drop: true },
            { text: 'し', high: false },
          ],
          vi: '箸 (đũa) — lên cao ở âm 「は」, xuống thấp ở 「し」.',
        },
        {
          label: 'Ví dụ ngữ điệu (xuống giọng)',
          ja: 'きれいじゃない。',
          vi: 'Không đẹp (xuống giọng ở cuối câu phủ định).',
        },
        {
          label: 'Ví dụ ngữ điệu (lên giọng)',
          ja: 'きれいじゃない？',
          vi: 'Chẳng phải là đẹp hay sao? (tuy là câu nghi vấn, nhưng lên giọng cuối câu lại mang ý khẳng định "có đẹp").',
        },
      ],
      images: [
        {
          src: '/images/intro/pitch-symbol.png',
          alt: 'Ký hiệu gạch ngang trên đánh dấu âm tiết đọc cao',
          caption: 'Ký hiệu lên trọng âm trong sách (theo chuẩn NHK - giọng Tokyo)',
        },
        {
          src: '/images/intro/intonation.png',
          alt: 'Biểu đồ ngữ điệu きれいじゃない。 và きれいじゃない？',
          caption: 'So sánh đường ngữ điệu giữa 「きれいじゃない。」 (không đẹp) và 「きれいじゃない？」 (chẳng phải là đẹp hay sao?)',
        },
      ],
    },
    {
      id: 'intro-4-chu-han',
      titleVi: '4. Chữ Hán trong tiếng Nhật',
      titleJa: '漢字',
      paragraphsVi: [
        'Chữ Hán (Kanji) là hệ thống chữ viết mượn từ tiếng Trung, được du nhập vào Nhật Bản từ khoảng thế kỷ thứ 5. Đây là một trong ba hệ thống chữ viết chính của tiếng Nhật, bên cạnh Hiragana và Katakana. Mỗi chữ Hán mang một ý nghĩa riêng, thường dùng để biểu đạt các khái niệm, đồng thời tạo thành những từ vựng quan trọng như danh từ, động từ, tính từ,... trong câu.',
        'Vai trò của chữ Hán: Hiểu nghĩa nhanh chóng (nhận biết ý nghĩa của từ ngay cả khi chưa biết cách đọc); Mở rộng vốn từ vựng (phần lớn từ vựng tiếng Nhật, đặc biệt trong văn viết và lĩnh vực chuyên môn, đều sử dụng chữ Hán); Cải thiện kỹ năng đọc - viết (chìa khóa để đọc hiểu từ sách báo, biển báo đến tài liệu học thuật).',
        'Chữ Hán ở trình độ Sơ cấp N5: Ở cấp độ JLPT N5, người học cần nắm vững khoảng 100 - 160 chữ Hán cơ bản cùng các từ vựng phổ biến. Trong sách, nhiều từ vựng được trình bày bằng chữ Hán có kèm cách đọc (furigana) để người học làm quen với cách viết trong đời sống. Tuy nhiên, để ghi nhớ và ôn thi JLPT N5, bạn chỉ cần nắm chắc các chữ Hán được giới thiệu trong mục 漢字 (chữ Hán) của sách, không cần học thuộc toàn bộ chữ Hán xuất hiện trong các phần khác.',
        'Bộ thủ là thành phần cơ bản cấu tạo nên chữ Hán. Mỗi bộ thủ có ý nghĩa riêng, thường gợi ý về trường nghĩa của chữ. Trong hệ thống chữ Hán truyền thống có 214 bộ thủ, tuy nhiên trong tiếng Nhật hiện đại không phải bộ nào cũng thường gặp.',
        'Thứ tự nét: Mỗi chữ Hán được tạo thành từ một số nét nhất định, và thứ tự nét là quy tắc quan trọng giúp chữ viết đúng chuẩn, cân đối và dễ nhớ.',
        'Âm On (音読み - Onyomi) và Âm Kun (訓読み - Kunyomi): Trong sách sẽ liệt kê các âm On/Kun thường gặp. Tuy nhiên bạn đọc không cần học thuộc từng âm riêng lẻ, mà hãy ghi nhớ qua từ vựng cụ thể. Ngoài ra, một số cách đọc chỉ xuất hiện ở trình độ cao hơn, nên ở trình độ sơ cấp, sách chỉ đưa ra những từ phù hợp với cấp độ.',
        'Âm Hán Việt là cách đọc chữ Hán dựa trên cách phát âm của tiếng Trung cổ được du nhập vào Việt Nam. Vì chữ Hán trong tiếng Nhật cũng bắt nguồn từ chữ Hán Trung Quốc, nhiều âm On của chữ Hán có sự tương đồng với âm Hán Việt, giúp người học dễ dàng ghi nhớ cả nghĩa và cách đọc. Một số chữ Hán do người Nhật sáng tạo, gọi là quốc tự 国字 (こくじ) hay Hán tự kiểu Nhật 和製漢字 (わせいかんじ) nên không có âm Hán Việt chuẩn (ví dụ như 畑). Trong sách, các chữ này sẽ được kí hiệu bằng "---" ở phần âm Hán Việt.',
      ],
      bulletPoints: [
        {
          label: 'Bộ thủ 氵 (THUỶ - nước)',
          ja: '海、河',
          vi: 'Xuất hiện trong: 海 (HẢI – biển), 河 (HÀ – sông) → Tất cả đều liên quan đến nước.',
        },
        {
          label: 'Bộ thủ 木 (MỘC - cây)',
          ja: '林、森',
          vi: 'Xuất hiện trong: 林 (LÂM – rừng nhỏ), 森 (SÂM – rừng lớn) → Đều liên quan đến gỗ, cây cối.',
        },
        {
          label: 'Âm On (音読み - Onyomi)',
          ja: '山脈[さんみゃく]・学生[がくせい]',
          vi: 'Cách đọc dựa trên phát âm tiếng Trung, thường dùng trong các từ ghép. Ví dụ: 山 (さん) trong 山脈 (さんみゃく: dãy núi); 学 (がく) trong 学生 (がくせい: học sinh, sinh viên).',
        },
        {
          label: 'Âm Kun (訓読み - Kunyomi)',
          ja: '山[やま]・学[まな]ぶ',
          vi: 'Cách đọc gốc Nhật, thường dùng khi chữ Hán đứng một mình hoặc trong từ thuần Nhật. Ví dụ: 山 (やま: núi); 学ぶ (まな・ぶ: học).',
        },
        {
          label: 'Âm Hán Việt — 安 (AN)',
          ja: '安',
          vi: 'Âm On: あん; âm Hán Việt: AN — Nghĩa là "yên, an toàn". Âm On 「あん」 giống âm Hán Việt "an" (như trong "an toàn", "bình an").',
        },
        {
          label: 'Âm Hán Việt — 山 (SƠN)',
          ja: '山',
          vi: 'Âm On: さん; âm Hán Việt: SƠN — Nghĩa là "núi". Âm On 「さん」 gần giống âm Hán Việt "sơn" (như trong "sơn thủy", "sơn hà").',
        },
        {
          label: 'Quốc tự (国字 - こくじ)',
          ja: '畑',
          vi: 'Chữ Hán do người Nhật sáng tạo (和製漢字) nên không có âm Hán Việt chuẩn — được ký hiệu bằng "---" ở phần âm Hán Việt.',
        },
      ],
      images: [
        {
          src: '/images/intro/stroke-rules-1.png',
          alt: 'Nguyên tắc thứ tự nét chữ Hán phần 1',
          caption: 'Nguyên tắc cơ bản (1–3): Trên xuống dưới, trái sang phải; Ngang trước sổ sau (ngoại lệ chữ 田); Nét xuyên viết sau cùng.',
        },
        {
          src: '/images/intro/stroke-rules-2.png',
          alt: 'Nguyên tắc thứ tự nét chữ Hán phần 2',
          caption: 'Nguyên tắc cơ bản (4–7): Phẩy trước mác sau; Ở giữa trước hai bên sau; Bao quanh trước bên trong sau; Nét đóng cuối cùng.',
        },
      ],
    },
  ],

  usageGuide: [
    {
      id: 'guide-1-cau-truc',
      titleVi: '1. Cấu trúc sách',
      titleJa: '本の構成',
      paragraphsVi: [
        'Sách GUNGUN JOUTATSU! Tiếng Nhật sơ cấp N5 gồm 14 chương (Quyển 1: Chương 01–07; Quyển 2: Chương 08–14). Mỗi chương gồm 2–4 phần chính (A, B, C, D), tập trung vào các bài học từ vựng, ngữ pháp và bài luyện tập.',
      ],
      bulletPoints: [
        { label: 'Chữ Hán', ja: '漢字[かんじ]', vi: 'Giới thiệu nhóm chữ Hán N5 theo chủ đề, kèm âm Hán Việt, âm Kun, âm On, ví dụ và thứ tự nét.' },
        { label: 'Luyện đọc', ja: '読[よ]む練習[れんしゅう]', vi: 'Bài đọc hiểu tình huống thực tế (tin nhắn, tờ rơi, bài viết ngắn…).' },
        { label: 'Luyện nghe', ja: '聞[き]く練習[れんしゅう]', vi: 'Bài luyện nghe kèm audio gốc do người Nhật đọc.' },
        { label: 'Bài kiểm tra tổng hợp', ja: '確認[かくにん]テスト', vi: 'Gồm các bài tập ôn tập lại toàn bộ kiến thức trong chương.' },
      ],
    },
    {
      id: 'guide-2-tien-trinh',
      titleVi: '2. Tiến trình bài học và ký hiệu',
      titleJa: '学習の進め方と記号',
      paragraphsVi: [
        'Mỗi phần học trong sách tuân theo đúng trình tự: Mở đầu chương → Phần từ vựng (語彙) → Phần ngữ pháp (文型) → Phần bổ sung/ mở rộng (補足) → Luyện tập căn bản (基本練習), sau đó kết thúc chương bằng Chữ Hán (漢字), Luyện đọc (読む練習), Luyện nghe (聞く練習), Kiểm tra tổng hợp (確認テスト) và Danh sách ngữ pháp (文型リスト).',
      ],
      bulletPoints: [
        { label: 'Mở đầu chương', ja: '目標[もくひょう]・文型[ぶんけい]', vi: 'Tên chương, chủ đề phần học (A, B, C...), mục tiêu bài học và các mẫu ngữ pháp sẽ học (2–5 ngữ pháp/ phần).' },
        { label: 'Phần từ vựng', ja: '語彙[ごい]', vi: 'Gồm 言葉 (từ vựng), 表現 (cách diễn đạt), アクセント (trọng âm với dấu gạch ngang trên) và 意味 (ý nghĩa).' },
        { label: 'Phần ngữ pháp', ja: '文型[ぶんけい]', vi: 'Bối cảnh tình huống, âm thanh tình huống, tranh hội thoại dẫn nhập, giải thích chi tiết ngữ pháp và Luyện tập (練習).' },
        { label: 'Phần bổ sung / mở rộng', ja: '補足[ほそく]', vi: 'Giải thích thêm kiến thức văn hóa, cách xưng hô, đại từ hoặc quy tắc mở rộng.' },
        { label: 'Luyện tập căn bản', ja: '基本練習[きほんれんしゅう]', vi: 'Các bài luyện tập (練習) áp dụng tổng hợp ngữ pháp đã học trong phần.' },
        { label: 'Chữ Hán', ja: '漢字[かんじ]', vi: 'Âm Hán Việt, âm Kun (訓), âm On (音), ví dụ chứa chữ Hán kèm nghĩa, thứ tự nét và ô tập viết.' },
        { label: 'Luyện đọc & Luyện nghe', ja: '読[よ]む練習[れんしゅう]・聞[き]く練習[れんしゅう]', vi: 'Thực hành kỹ năng đọc hiểu tài liệu thực tế và nghe hiểu hội thoại.' },
        { label: 'Kiểm tra tổng hợp & Danh sách ngữ pháp', ja: '確認[かくにん]テスト・文型[ぶんけい]リスト', vi: 'Ôn tập toàn chương (確認テスト) và bảng tổng hợp toàn bộ mẫu ngữ pháp trong chương có ô trống tự ghi chú nghĩa và ví dụ (文型リスト).' },
      ],
      images: [
        { src: '/images/intro/guide-chapter-opener.png', alt: 'Hướng dẫn trang Mở đầu chương', caption: 'Mở đầu chương: Tên chương, phần học, Mục tiêu (目標) và Mẫu ngữ pháp (文型)' },
        { src: '/images/intro/guide-vocab.png', alt: 'Hướng dẫn Phần từ vựng', caption: 'Phần từ vựng (語彙): 言葉, 表現, アクセント (trọng âm), 意味' },
        { src: '/images/intro/guide-grammar.png', alt: 'Hướng dẫn Phần ngữ pháp', caption: 'Phần ngữ pháp (文型): Tình huống dẫn nhập, âm thanh, giải thích & Luyện tập (練習)' },
        { src: '/images/intro/guide-supplement.png', alt: 'Hướng dẫn Phần bổ sung', caption: 'Phần bổ sung/ mở rộng (補足)' },
        { src: '/images/intro/guide-basic-practice.png', alt: 'Hướng dẫn Luyện tập căn bản', caption: 'Luyện tập căn bản (基本練習)' },
        { src: '/images/intro/guide-kanji.png', alt: 'Hướng dẫn mục Chữ Hán', caption: 'Chữ Hán (漢字): Âm Hán Việt, Kun, On, ví dụ và ô tập viết' },
        { src: '/images/intro/guide-reading.png', alt: 'Hướng dẫn mục Luyện đọc', caption: 'Luyện đọc (読む練習)' },
        { src: '/images/intro/guide-listening.png', alt: 'Hướng dẫn mục Luyện nghe', caption: 'Luyện nghe (聞く練習)' },
        { src: '/images/intro/guide-review-test.png', alt: 'Hướng dẫn Kiểm tra tổng hợp', caption: 'Kiểm tra tổng hợp (確認テスト)' },
        { src: '/images/intro/guide-grammar-list.png', alt: 'Hướng dẫn Danh sách ngữ pháp', caption: 'Danh sách ngữ pháp (文型リスト)' },
      ],
    },
  ],

  characters: [
    {
      id: 'tanaka',
      nameJa: '田中[たなか]',
      nameVi: 'Tanaka',
      nationality: 'Nhật Bản',
      roleVi: '28 tuổi — Nhân viên công ty thương mại',
      detailsVi: [
        'Vào công ty cùng thời với Yamada.',
        'Thích game và thể thao mùa đông.',
        'Sống một mình, giỏi thuyết trình.',
        'Đặc điểm vui: Vụng về việc nhà.',
      ],
      image: '/images/intro/char-tanaka.png',
    },
    {
      id: 'yamada',
      nameJa: '山田[やまだ]',
      nameVi: 'Yamada',
      nationality: 'Nhật Bản',
      roleVi: '28 tuổi — Nhân viên công ty thương mại',
      detailsVi: [
        'Vào công ty cùng thời với Tanaka.',
        'Thích học ngoại ngữ, thích nhóm KANSAI BOYS.',
        'Gần đây bắt đầu học tiếng Việt.',
      ],
      image: '/images/intro/char-yamada.png',
    },
    {
      id: 'nam',
      nameJa: 'ナム',
      nameVi: 'Nam',
      nationality: 'Việt Nam',
      roleVi: '27 tuổi — Nhân viên công ty thương mại',
      detailsVi: [
        'Nghiêm túc, đáng tin cậy, có tinh thần trách nhiệm cao.',
        'Đã có vợ con, thích nấu ăn.',
        'Đặc điểm vui: Tự làm cơm hộp mỗi ngày.',
      ],
      image: '/images/intro/char-nam.png',
    },
    {
      id: 'mai',
      nameJa: 'マイ',
      nameVi: 'Mai',
      nationality: 'Việt Nam',
      roleVi: '25 tuổi — Nhân viên công ty thương mại',
      detailsVi: [
        'Thích nhóm KANSAI BOYS.',
        'Yêu thích văn hóa truyền thống.',
      ],
      image: '/images/intro/char-mai.png',
    },
    {
      id: 'yui',
      nameJa: '田中[たなか]ゆい',
      nameVi: 'Tanaka Yui',
      nationality: 'Nhật Bản',
      roleVi: '21 tuổi — Sinh viên đại học',
      detailsVi: [
        'Em gái Tanaka, sống cùng gia đình.',
        'Vui vẻ, năng động, chu đáo.',
        'Thích nhóm nhạc KANSAI BOYS, thích động vật nhưng sợ chó.',
        'Đặc điểm vui: Nuôi 7 con mèo!',
      ],
      image: '/images/intro/char-yui.png',
    },
    {
      id: 'trang',
      nameJa: 'チャン',
      nameVi: 'Trang',
      nationality: 'Việt Nam',
      roleVi: '26 tuổi — Nhà văn',
      detailsVi: ['Vợ của Nam.'],
      image: '/images/intro/char-trang.png',
    },
    {
      id: 'lan',
      nameJa: 'ラン',
      nameVi: 'Lan',
      nationality: 'Việt Nam',
      roleVi: '21 tuổi — Sinh viên đại học',
      detailsVi: [
        'Nghiêm túc, trầm lặng, tao nhã, nhẹ nhàng.',
        'Tiểu thư con nhà giàu. Có phần vụng về trong việc nhà.',
      ],
      image: '/images/intro/char-lan.png',
    },
    {
      id: 'shouta',
      nameJa: '北村[きたむら]しょうた',
      nameVi: 'Kitamura Shouta',
      nationality: 'Nhật Bản',
      roleVi: '21 tuổi — Sinh viên đại học (khối tự nhiên)',
      detailsVi: [
        'Sống một mình, trang trải học phí nhờ làm thêm và học bổng.',
        'Hậu đậu, hơi bừa bộn, thân thiện với mọi người, tính cách dễ mến.',
        'Thích xem thể thao.',
      ],
      image: '/images/intro/char-shouta.png',
    },
    {
      id: 'minh',
      nameJa: 'ミン',
      nameVi: 'Minh',
      nationality: 'Việt Nam',
      roleVi: '21 tuổi — Sinh viên đại học (khối xã hội)',
      detailsVi: [
        'Thông minh, tính cách tươi sáng, sống chỉn chu, gọn gàng.',
      ],
      image: '/images/intro/char-minh.png',
    },
    {
      id: 'ayako',
      nameJa: 'あやこ',
      nameVi: 'Ayako',
      nationality: 'Nhật Bản',
      roleVi: 'Bạn của Yui và Kanae',
      detailsVi: ['Bạn của Yui và Kanae.'],
      image: '/images/intro/char-ayako.png',
    },
    {
      id: 'kanae',
      nameJa: '森[もり]かなえ',
      nameVi: 'Mori Kanae',
      nationality: 'Nhật Bản',
      roleVi: '21 tuổi — Sinh viên trường cao đẳng nghề',
      detailsVi: ['Bạn từ thời tiểu học của Yui.'],
      image: '/images/intro/char-kanae.png',
    },
  ],
};
