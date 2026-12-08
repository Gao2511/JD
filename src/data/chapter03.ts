import type { ChapterData, PitchSegment } from '../types/book';

/**
 * Helper to construct NHK PitchSegment arrays concisely.
 * Automatically sets `drop: true` on any high segment immediately followed by a low segment.
 */
function p(...args: Array<string | 0 | 1>): PitchSegment[] {
  const segs: PitchSegment[] = [];
  for (let i = 0; i < args.length; i += 2) {
    const text = String(args[i]);
    const high = args[i + 1] === 1;
    segs.push({ text, high });
  }
  for (let i = 0; i < segs.length - 1; i += 1) {
    if (segs[i].high && !segs[i + 1].high) {
      segs[i].drop = true;
    }
  }
  return segs;
}

/**
 * Chương 03 — この カメラは 高いですね。
 * Nguồn:
 * - Sách giáo khoa: `3.CHƯƠNG 3-GUNGUN N5-Q1_260829.pdf` (trang 1–46 / trang sách 83–128)
 * - Đáp án: `dapan_Q1.pdf` (trang 30–48)
 * - Audio: `3-1` đến `3-22`
 */
export const CHAPTER_DATA: ChapterData = {
  id: 'ch03',
  number: 3,
  volume: 'q1',
  titleJa: '第[だい]03課[か] この カメラは 高[たか]いですね。',
  titleVi: 'Chương 03 — Cái máy ảnh này đắt quá nhỉ.',

  parts: [
    // =========================================================================
    // PHẦN 3A — この カメラは 高いですね。
    // =========================================================================
    {
      id: 'ch03-a',
      partLetter: 'A',
      code: '3A',
      titleJa: 'A - この カメラは 高[たか]いですね。',
      titleVi: 'Phần A — Tính từ đuôi い & đuôi な (khẳng định, phủ định, nghi vấn)',
      goalsVi: [
        'Có thể mô tả, hỏi và trả lời về đặc điểm, đặc trưng, tính chất của sự vật, sự việc.',
      ],
      keyPatterns: [
        { ja: '①（N は）Aい です', vi: 'N (có tính chất, đặc điểm) Aい' },
        { ja: '②（N は）Aい くないです', vi: 'N không có (tính chất, đặc điểm) Aい' },
        { ja: '③（N は）Aな です', vi: 'N (có tính chất, đặc điểm) Aな' },
        { ja: '④（N は）Aな じゃないです / じゃありません', vi: 'N không có (tính chất, đặc điểm) Aな' },
        { ja: '⑤（N は）Aい / Aなですか', vi: 'N có Aい / Aな không?' },
      ],
      vocab: {
        audioId: '3-1',
        words: [
          { id: 'ch03-a-w01', wordJa: '店[みせ]', readingKana: 'みせ', pitch: p('み', 0, 'せ', 1), meaningVi: 'cửa hàng', noteVi: '(N)' },
          { id: 'ch03-a-w02', wordJa: '店員[てんいん]', readingKana: 'てんいん', pitch: p('て', 0, 'んいん', 1), meaningVi: 'nhân viên cửa hàng', noteVi: '(N)' },
          { id: 'ch03-a-w03', wordJa: '部屋[へや]', readingKana: 'へや', pitch: p('へ', 0, 'や', 1), meaningVi: 'căn phòng', noteVi: '(N)' },
          { id: 'ch03-a-w04', wordJa: '東京[とうきょう]', readingKana: 'とうきょう', pitch: p('と', 0, 'うきょう', 1), meaningVi: 'Tokyo', noteVi: '(N)' },
          { id: 'ch03-a-w05', wordJa: '町[まち]', readingKana: 'まち', pitch: p('ま', 0, 'ち', 1), meaningVi: 'thành phố, thị trấn', noteVi: '(N)' },
          { id: 'ch03-a-w06', wordJa: '駅[えき]', readingKana: 'えき', pitch: p('え', 1, 'き', 0), meaningVi: 'nhà ga', noteVi: '(N)' },
          {
            id: 'ch03-a-w07',
            wordJa: 'こっち・そっち・あっち',
            readingKana: 'こっち・そっち・あっち',
            pitch: [
              { text: 'こ', high: false }, { text: 'っち', high: true },
              { text: '・そ', high: false }, { text: 'っち', high: true },
              { text: '・あ', high: false }, { text: 'っち', high: true },
            ],
            meaningVi: 'chỗ này, chỗ đó, chỗ kia',
            noteVi: '(N)',
          },
          { id: 'ch03-a-w08', wordJa: '地下鉄[ちかてつ]', readingKana: 'ちかてつ', pitch: p('ち', 0, 'かてつ', 1), meaningVi: 'tàu điện ngầm', noteVi: '(N)' },
          { id: 'ch03-a-w09', wordJa: '毎日[まいにち]', readingKana: 'まいにち', pitch: p('ま', 1, 'いにち', 0), meaningVi: 'hàng ngày, ngày nào cũng', noteVi: '(N/Adv.)' },
          { id: 'ch03-a-w10', wordJa: '最近[さいきん]', readingKana: 'さいきん', pitch: p('さ', 0, 'いきん', 1), meaningVi: 'gần đây', noteVi: '(N/Adv.)' },
          { id: 'ch03-a-w11', wordJa: 'ラーメン', readingKana: 'ラーメン', pitch: p('ラ', 1, 'ーメン', 0), meaningVi: 'mì ramen', noteVi: '(N)' },
          { id: 'ch03-a-w12', wordJa: 'アパート', readingKana: 'アパート', pitch: p('ア', 0, 'パ', 1, 'ート', 0), meaningVi: 'chung cư (thấp tầng, thường có giá bình dân)', noteVi: '(N)' },
          { id: 'ch03-a-w13', wordJa: 'おいしい', readingKana: 'おいしい', pitch: p('お', 0, 'いしい', 1), meaningVi: 'ngon', noteVi: '(Aい) — cũng có trọng âm お[いし]い' },
          { id: 'ch03-a-w14', wordJa: '高[たか]い', readingKana: 'たかい', pitch: p('た', 0, 'か', 1, 'い', 0), meaningVi: 'cao, đắt', noteVi: '(Aい)' },
          { id: 'ch03-a-w15', wordJa: '安[やす]い', readingKana: 'やすい', pitch: p('や', 0, 'す', 1, 'い', 0), meaningVi: 'rẻ', noteVi: '(Aい)' },
          { id: 'ch03-a-w16', wordJa: 'いい', readingKana: 'いい', pitch: p('い', 1, 'い', 0), meaningVi: 'tốt, hay', noteVi: '(Aい)' },
          { id: 'ch03-a-w17', wordJa: '悪[わる]い', readingKana: 'わるい', pitch: p('わ', 0, 'る', 1, 'い', 0), meaningVi: 'xấu, dở', noteVi: '(Aい)' },
          { id: 'ch03-a-w18', wordJa: '広[ひろ]い', readingKana: 'ひろい', pitch: p('ひ', 0, 'ろ', 1, 'い', 0), meaningVi: 'rộng', noteVi: '(Aい)' },
          { id: 'ch03-a-w19', wordJa: '狭[せま]い', readingKana: 'せまい', pitch: p('せ', 0, 'ま', 1, 'い', 0), meaningVi: 'chật, hẹp', noteVi: '(Aい)' },
          { id: 'ch03-a-w20', wordJa: '暑[あつ]い', readingKana: 'あつい', pitch: p('あ', 0, 'つ', 1, 'い', 0), meaningVi: 'nóng', noteVi: '(Aい)' },
          { id: 'ch03-a-w21', wordJa: '寒[さむ]い', readingKana: 'さむい', pitch: p('さ', 0, 'む', 1, 'い', 0), meaningVi: 'lạnh', noteVi: '(Aい)' },
          { id: 'ch03-a-w22', wordJa: '古[ふる]い', readingKana: 'ふるい', pitch: p('ふ', 0, 'る', 1, 'い', 0), meaningVi: 'cũ', noteVi: '(Aい)' },
          { id: 'ch03-a-w23', wordJa: '新[あたら]しい', readingKana: 'あたらしい', pitch: p('あ', 0, 'たらし', 1, 'い', 0), meaningVi: 'mới', noteVi: '(Aい)' },
          { id: 'ch03-a-w24', wordJa: '忙[いそが]しい', readingKana: 'いそがしい', pitch: p('い', 0, 'そがし', 1, 'い', 0), meaningVi: 'bận', noteVi: '(Aい)' },
          { id: 'ch03-a-w25', wordJa: 'きれい', readingKana: 'きれい', pitch: p('き', 1, 'れい', 0), meaningVi: 'sạch, đẹp', noteVi: '(Aな)' },
          { id: 'ch03-a-w26', wordJa: 'にぎやか', readingKana: 'にぎやか', pitch: p('に', 0, 'ぎ', 1, 'やか', 0), meaningVi: 'náo nhiệt, nhộn nhịp', noteVi: '(Aな)' },
          { id: 'ch03-a-w27', wordJa: '静[しず]か', readingKana: 'しずか', pitch: p('し', 1, 'ずか', 0), meaningVi: 'yên tĩnh', noteVi: '(Aな)' },
          { id: 'ch03-a-w28', wordJa: '暇[ひま]', readingKana: 'ひま', pitch: p('ひ', 0, 'ま', 1), meaningVi: 'rảnh rỗi', noteVi: '(Aな)' },
          { id: 'ch03-a-w29', wordJa: '便利[べんり]', readingKana: 'べんり', pitch: p('べ', 1, 'んり', 0), meaningVi: 'tiện lợi', noteVi: '(Aな)' },
          { id: 'ch03-a-w30', wordJa: '複雑[ふくざつ]', readingKana: 'ふくざつ', pitch: p('ふ', 0, 'くざつ', 1), meaningVi: 'phức tạp', noteVi: '(Aな)' },
          { id: 'ch03-a-w31', wordJa: '簡単[かんたん]', readingKana: 'かんたん', pitch: p('か', 0, 'んたん', 1), meaningVi: 'đơn giản', noteVi: '(Aな)' },
          { id: 'ch03-a-w32', wordJa: '元気[げんき]', readingKana: 'げんき', pitch: p('げ', 1, 'んき', 0), meaningVi: 'khỏe mạnh', noteVi: '(Aな)' },
          { id: 'ch03-a-w33', wordJa: '有名[ゆうめい]', readingKana: 'ゆうめい', pitch: p('ゆ', 0, 'うめい', 1), meaningVi: 'nổi tiếng', noteVi: '(Aな)' },
          { id: 'ch03-a-w34', wordJa: '丁寧[ていねい]', readingKana: 'ていねい', pitch: p('て', 1, 'いねい', 0), meaningVi: 'lịch sự, cẩn thận, chỉn chu', noteVi: '(Aな)' },
          { id: 'ch03-a-w35', wordJa: 'ハンサム', readingKana: 'ハンサム', pitch: p('ハ', 1, 'ンサム', 0), meaningVi: 'đẹp trai', noteVi: '(Aな)' },
          {
            id: 'ch03-a-w36',
            wordJa: 'すごく / とても',
            readingKana: 'すごく / とても',
            pitch: [
              { text: 'す', high: false }, { text: 'ご', high: true, drop: true }, { text: 'く / と', high: false },
              { text: 'ても', high: true },
            ],
            meaningVi: 'rất',
            noteVi: '(Adv.)',
          },
          { id: 'ch03-a-w37', wordJa: 'まあまあ', readingKana: 'まあまあ', pitch: p('ま', 0, 'あま', 1, 'あ', 0), meaningVi: 'tàm tạm', noteVi: '(Adv.)' },
          {
            id: 'ch03-a-w38',
            wordJa: 'ちょっと / 少[すこ]し',
            readingKana: 'ちょっと / すこし',
            pitch: [
              { text: 'ちょ', high: true, drop: true }, { text: 'っと / す', high: false },
              { text: 'こ', high: true, drop: true }, { text: 'し', high: false },
            ],
            meaningVi: 'một chút',
            noteVi: '(Adv.)',
          },
          { id: 'ch03-a-w39', wordJa: 'あまり', readingKana: 'あまり', pitch: p('あ', 0, 'まり', 1), meaningVi: 'không ～ lắm', noteVi: '(Adv.)' },
          { id: 'ch03-a-w40', wordJa: '全然[ぜんぜん]', readingKana: 'ぜんぜん', pitch: p('ぜ', 0, 'んぜん', 1), meaningVi: 'hoàn toàn (không)', noteVi: '(Adv.)' },
          { id: 'ch03-a-w41', wordJa: 'そんなに', readingKana: 'そんなに', pitch: p('そ', 0, 'んなに', 1), meaningVi: 'đến thế, đến mức như thế', noteVi: '(Adv.)' },
          { id: 'ch03-a-w42', wordJa: '本当[ほんとう]に', readingKana: 'ほんとうに', pitch: p('ほ', 0, 'んとうに', 1), meaningVi: 'thật sự', noteVi: '(Adv.)' },
          { id: 'ch03-a-w43', wordJa: 'それに', readingKana: 'それに', pitch: p('そ', 0, 'れに', 1), meaningVi: 'hơn nữa' },
          { id: 'ch03-a-w44', wordJa: 'でも', readingKana: 'でも', pitch: p('で', 1, 'も', 0), meaningVi: 'nhưng' },
        ],
        expressions: [
          {
            id: 'ch03-a-e01',
            wordJa: 'じゃ、また',
            readingKana: 'じゃ、また',
            pitch: [
              { text: 'じゃ', high: true, drop: true }, { text: '、ま', high: false }, { text: 'た', high: true },
            ],
            meaningVi: 'hẹn gặp lại.',
            noteVi: 'Câu chào khi tạm biệt; cũng có trường hợp nói 「じゃあ、また」, khi đó chữ 「あ」 xuống giọng.',
          },
          {
            id: 'ch03-a-e02',
            wordJa: '失礼[しつれい]します',
            readingKana: 'しつれいします',
            pitch: p('し', 0, 'つ', 1, 'れいします', 0),
            meaningVi: 'tôi xin phép nhé.',
            noteVi: 'Một cách chào lịch sự khi ra về, đi vào/ rời khỏi nơi nào đó',
          },
          {
            id: 'ch03-a-e03',
            wordJa: 'ええっ',
            readingKana: 'ええっ',
            meaningVi: 'hả? gì?',
            noteVi: 'Từ cảm thán thể hiện sự giật mình ngạc nhiên, kinh ngạc',
          },
        ],
      },

      grammarPoints: [
        // --- GP 1 ---
        {
          id: 'ch03-gp1',
          number: '①',
          pattern: '（N は）Aい です',
          meaningVi: 'N (có tính chất, đặc điểm) Aい',
          situationVi: 'Tình huống 1: Nam và Tanaka đang xem máy ảnh tại cửa hàng.',
          dialogueImage: '/images/ch03/3a-gp1-dialogue.png',
          dialogueImageAlt: 'Tình huống 1: Nam và Tanaka xem giá máy ảnh tại cửa hàng',
          audioId: '3-2',
          dialogueLines: [
            { speaker: 'ナム', textJa: 'すみません。この カメラ、いくらですか。', translationVi: 'Xin lỗi, cái máy ảnh này bao nhiêu tiền ạ?' },
            { speaker: '店員', textJa: '59,800円[えん]です。', translationVi: '59.800 yên ạ.' },
            { speaker: 'ナム', textJa: 'うーん。ちょっと 高[たか]いですね…。', translationVi: 'Ừm... Hơi đắt một chút nhỉ...' },
            { speaker: '田中', textJa: 'ナムさん、この カメラは そんなに 高[たか]くないですよ。29,800円[えん]です。', translationVi: 'Nam ơi, cái máy ảnh này không đắt đến thế đâu. 29.800 yên đấy.' },
            { speaker: 'ナム', textJa: 'あ、本当[ほんとう]だ。いいですね。', translationVi: 'À, đúng thật. Được đấy nhỉ.' },
          ],
          explanationVi: [
            'Mẫu câu khẳng định có vị ngữ là tính từ Aい. Mẫu câu diễn tả tính chất, đặc điểm của chủ thể ở thì Phi quá khứ.',
            'Các phó từ chỉ mức độ như: 「ちょっと」「少し」「まあまあ」「とても」「本当に」... sẽ đứng trước Aい.',
          ],
          examples: [
            { ja: '今日[きょう]は 暑[あつ]いです。', vi: 'Hôm nay trời nóng.' },
            { ja: '毎日[まいにち] 忙[いそが]しいです。', vi: 'Ngày nào cũng bận rộn.' },
            { ja: 'ベトナム料理[りょうり]は とても おいしいです。', vi: 'Món ăn Việt Nam rất ngon.' },
            { ja: 'この 店[みせ]は 本当[ほんとう]に 安[やす]いですね。', vi: 'Cửa hàng này thật sự rẻ nhỉ!' },
          ],
          exercises: [
            {
              id: 'ch03-3a-r1',
              titleJa: '練習❶',
              titleVi: 'Luyện tập 1 — Điền tính từ Aい phù hợp với tranh',
              type: 'text_input',
              instructionVi: 'Điền tính từ phù hợp với tranh gợi ý dưới đây.',
              example: { promptJa: 'Tranh ăn bánh kem', answerJa: 'おいしい', translationVi: 'ngon' },
              questions: [
                { id: 'ch03-3a-r1-q1', numberLabel: '①', image: '/images/ch03/3a-r1-q1.png', imageAlt: 'Trời nóng đổ mồ hôi', canonicalAnswer: '暑[あつ]い', acceptedAnswers: ['あつい', '暑い'], translationVi: 'nóng', translationSource: 'assistant' },
                { id: 'ch03-3a-r1-q2', numberLabel: '②', image: '/images/ch03/3a-r1-q2.png', imageAlt: 'Trời lạnh run rẩy', canonicalAnswer: '寒[さむ]い', acceptedAnswers: ['さむい', '寒い'], translationVi: 'lạnh', translationSource: 'assistant' },
                { id: 'ch03-3a-r1-q3', numberLabel: '③', image: '/images/ch03/3a-r1-q3.png', imageAlt: 'Căn phòng chật hẹp', canonicalAnswer: '狭[せま]い', acceptedAnswers: ['せまい', '狭い'], translationVi: 'chật, hẹp', translationSource: 'assistant' },
                { id: 'ch03-3a-r1-q4', numberLabel: '④', image: '/images/ch03/3a-r1-q4.png', imageAlt: 'Căn phòng rộng rãi', canonicalAnswer: '広[ひろ]い', acceptedAnswers: ['ひろい', '広い'], translationVi: 'rộng', translationSource: 'assistant' },
                { id: 'ch03-3a-r1-q5', numberLabel: '⑤', image: '/images/ch03/3a-r1-q5.png', imageAlt: 'Đồng hồ giá 10,000,000đ', canonicalAnswer: '高[たか]い', acceptedAnswers: ['たかい', '高い'], translationVi: 'đắt', translationSource: 'assistant' },
                { id: 'ch03-3a-r1-q6', numberLabel: '⑥', image: '/images/ch03/3a-r1-q6.png', imageAlt: 'Đồng hồ giá 100,000đ', canonicalAnswer: '安[やす]い', acceptedAnswers: ['やすい', '安い'], translationVi: 'rẻ', translationSource: 'assistant' },
                { id: 'ch03-3a-r1-q7', numberLabel: '⑦', image: '/images/ch03/3a-r1-q7.png', imageAlt: 'Chiếc giày cũ rách', canonicalAnswer: '古[ふる]い', acceptedAnswers: ['ふるい', '古い'], translationVi: 'cũ', translationSource: 'assistant' },
                { id: 'ch03-3a-r1-q8', numberLabel: '⑧', image: '/images/ch03/3a-r1-q8.png', imageAlt: 'Chiếc giày mới sáng bóng', canonicalAnswer: '新[あたら]しい', acceptedAnswers: ['あたらしい', '新しい'], translationVi: 'mới', translationSource: 'assistant' },
              ],
            },
            {
              id: 'ch03-3a-r2',
              titleJa: '練習❷ (①–⑤)',
              titleVi: 'Luyện tập 2 (Câu 1–5) — Đặt câu theo tranh',
              type: 'text_input',
              instructionVi: 'Dựa vào tranh gợi ý và đặt câu thích hợp.',
              example: { promptJa: '今日[きょう]', answerJa: '今日[きょう]は 暑[あつ]いです。', translationVi: 'Hôm nay trời nóng.' },
              questions: [
                { id: 'ch03-3a-r2-q1', numberLabel: '①', promptJa: 'ラーメン', image: '/images/ch03/3a-r2-q1.png', imageAlt: 'Bát mì ramen ngon', canonicalAnswer: 'ラーメンは おいしいです。', acceptedAnswers: ['ラーメンはおいしいです'], translationVi: 'Mì ramen ngon.', translationSource: 'assistant' },
                { id: 'ch03-3a-r2-q2', numberLabel: '②', promptJa: 'この カメラ', image: '/images/ch03/3a-r2-q2.png', imageAlt: 'Máy ảnh giá ¥1,000,000', canonicalAnswer: 'この カメラは 高[たか]いです。', acceptedAnswers: ['このカメラはたかいです', 'このカメラは高いです'], translationVi: 'Cái máy ảnh này đắt.', translationSource: 'assistant' },
                { id: 'ch03-3a-r2-q3', numberLabel: '③', promptJa: '私[わたし]の 部屋[へや]・とても', image: '/images/ch03/3a-r2-q3.png', imageAlt: 'Căn phòng chật', canonicalAnswer: '私[わたし]の 部屋[へや]は とても 狭[せま]いです。', acceptedAnswers: ['わたしのへやはとてもせまいです', '私の部屋はとても狭いです'], translationVi: 'Phòng của tôi rất chật.', translationSource: 'assistant' },
                { id: 'ch03-3a-r2-q4', numberLabel: '④', promptJa: '今日[きょう]・すごく', image: '/images/ch03/3a-r2-q4.png', imageAlt: 'Làm việc bận rộn', canonicalAnswer: '今日[きょう]は すごく 忙[いそが]しいです。', acceptedAnswers: ['きょうはすごくいそがしいです', '今日はすごく忙しいです'], translationVi: 'Hôm nay cực kỳ bận.', translationSource: 'assistant' },
                { id: 'ch03-3a-r2-q5', numberLabel: '⑤', promptJa: '今日[きょう]・ちょっと', image: '/images/ch03/3a-r2-q5.png', imageAlt: 'Hơi lạnh', canonicalAnswer: '今日[きょう]は ちょっと 寒[さむ]いです。', acceptedAnswers: ['きょうはちょっとさむいです', '今日はちょっと寒いです'], translationVi: 'Hôm nay hơi lạnh một chút.', translationSource: 'assistant' },
              ],
            },
            {
              id: 'ch03-3a-r2-free',
              titleJa: '練習❷ (⑥–⑨ Trả lời tự do)',
              titleVi: 'Luyện tập 2 (Câu 6–9 — Tự đặt câu)',
              type: 'open_note',
              instructionVi: 'Tự đặt câu với tính từ Aい phù hợp và đối chiếu gợi ý từ sách.',
              questions: [
                { id: 'ch03-3a-r2-q6', numberLabel: '⑥', promptJa: '私[わたし]の 部屋[へや]・（Trả lời tự do）', canonicalAnswer: '私[わたし]の 部屋[へや]は 広[ひろ]いです。', translationVi: 'Gợi ý: Phòng của tôi rộng.', translationSource: 'assistant' },
                { id: 'ch03-3a-r2-q7', numberLabel: '⑦', promptJa: '日本[にほん]の お菓子[かし]・（Trả lời tự do）', canonicalAnswer: '日本[にほん]の お菓子[かし]は おいしいです。', translationVi: 'Gợi ý: Bánh kẹo của Nhật ngon.', translationSource: 'assistant' },
                { id: 'ch03-3a-r2-q8', numberLabel: '⑧', promptJa: '日本[にほん]の 車[くるま]・（Trả lời tự do）', canonicalAnswer: '日本[にほん]の 車[くるま]は 安[やす]いです。', translationVi: 'Gợi ý: Ô tô của Nhật rẻ.', translationSource: 'assistant' },
                { id: 'ch03-3a-r2-q9', numberLabel: '⑨', promptJa: '私[わたし]の スマホ・（Trả lời tự do）', canonicalAnswer: '私[わたし]の スマホは 古[ふる]いです。', translationVi: 'Gợi ý: Điện thoại của tôi cũ.', translationSource: 'assistant' },
              ],
            },
          ],
        },

        // --- GP 2 ---
        {
          id: 'ch03-gp2',
          number: '②',
          pattern: '（N は）Aい くないです',
          meaningVi: 'N không có (tính chất, đặc điểm) Aい',
          explanationVi: [
            'Mẫu câu phủ định có vị ngữ là tính từ Aい, nhằm phủ định tính chất, đặc điểm của chủ thể ở thì Phi quá khứ.',
            'Aい bỏ 「い」 + 「くない」 là dạng phủ định của Aい.',
            'Một số phó từ chỉ mức độ thường đi kèm với thể phủ định như: 「あまり」「全然」「そんなに」.',
          ],
          examples: [
            { ja: '今日[きょう]は 暑[あつ]くないです。', vi: 'Hôm nay không nóng.' },
            { ja: 'この 車[くるま]は あまり 新[あたら]しくないです。', vi: 'Chiếc xe hơi này không mới lắm.' },
            { ja: 'この お菓子[かし]は 全然[ぜんぜん] おいしくないです。', vi: 'Món bánh kẹo này chẳng ngon gì cả.' },
            { ja: '今日[きょう]は そんなに 寒[さむ]くないです。', vi: 'Hôm nay không lạnh đến mức ấy.' },
          ],
          notesVi: ['Lưu ý: Trường hợp đặc biệt: いい → よくない'],
          exercises: [
            {
              id: 'ch03-3a-r3',
              titleJa: '練習❸',
              titleVi: 'Luyện tập 3 — Đổi khẳng định ↔ phủ định của Aい',
              type: 'text_input',
              instructionVi: 'Chia tính từ về dạng còn thiếu (khẳng định hoặc phủ định) theo mẫu.',
              example: { promptJa: '高[たか]いです ↔ 高[たか]くないです ／ 広[ひろ]いです ↔ 広[ひろ]くないです', answerJa: '狭[せま]いです', translationVi: 'chật' },
              questions: [
                { id: 'ch03-3a-r3-q1', numberLabel: '①', promptJa: '（Khẳng định của）狭[せま]くないです', canonicalAnswer: '狭[せま]いです', acceptedAnswers: ['せまいです', '狭いです'], translationVi: 'chật, hẹp', translationSource: 'assistant' },
                { id: 'ch03-3a-r3-q2', numberLabel: '②', promptJa: '（Khẳng định của）悪[わる]くないです', canonicalAnswer: '悪[わる]いです', acceptedAnswers: ['わるいです', '悪いです'], translationVi: 'xấu, dở', translationSource: 'assistant' },
                { id: 'ch03-3a-r3-q3', numberLabel: '③', promptJa: '（Phủ định của）いいです', canonicalAnswer: 'よくないです', acceptedAnswers: ['よくないです', '良くないです'], translationVi: 'không tốt', translationSource: 'assistant' },
                { id: 'ch03-3a-r3-q4', numberLabel: '④', promptJa: '（Khẳng định của）忙[いそが]しくないです', canonicalAnswer: '忙[いそが]しいです', acceptedAnswers: ['いそがしいです', '忙しいです'], translationVi: 'bận', translationSource: 'assistant' },
                { id: 'ch03-3a-r3-q5', numberLabel: '⑤', promptJa: '（Phủ định của）古[ふる]いです', canonicalAnswer: '古[ふる]くないです', acceptedAnswers: ['ふるくないです', '古くないです'], translationVi: 'không cũ', translationSource: 'assistant' },
                { id: 'ch03-3a-r3-q6', numberLabel: '⑥', promptJa: '（Khẳng định của）新[あたら]しくないです', canonicalAnswer: '新[あたら]しいです', acceptedAnswers: ['あたらしいです', '新しいです'], translationVi: 'mới', translationSource: 'assistant' },
                { id: 'ch03-3a-r3-q7', numberLabel: '⑦', promptJa: '（Phủ định của）暑[あつ]いです', canonicalAnswer: '暑[あつ]くないです', acceptedAnswers: ['あつくないです', '暑くないです'], translationVi: 'không nóng', translationSource: 'assistant' },
                { id: 'ch03-3a-r3-q8', numberLabel: '⑧', promptJa: '（Khẳng định của）寒[さむ]くないです', canonicalAnswer: '寒[さむ]いです', acceptedAnswers: ['さむいです', '寒いです'], translationVi: 'lạnh', translationSource: 'assistant' },
              ],
            },
            {
              id: 'ch03-3a-r4',
              titleJa: '練習❹',
              titleVi: 'Luyện tập 4 — Đặt câu với gợi ý 〇/×',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý, hãy đặt câu theo mẫu (〇: khẳng định, ×: phủ định).',
              example: { promptJa: '1. この 店[みせ]・広[ひろ]い・〇 ／ 2. この 店[みせ]・広[ひろ]い・×', answerJa: '1. この 店[みせ]は 広[ひろ]いです。／ 2. この 店[みせ]は 広[ひろ]くないです。', translationVi: '1. Quán này rộng. / 2. Quán này không rộng.' },
              questions: [
                { id: 'ch03-3a-r4-q1', numberLabel: '①', promptJa: '私[わたし]の 部屋[へや]・全然[ぜんぜん]・広[ひろ]い・×', canonicalAnswer: '私[わたし]の 部屋[へや]は 全然[ぜんぜん] 広[ひろ]くないです。', acceptedAnswers: ['わたしのへやはぜんぜんひろくないです', '私の部屋は全然広くないです'], translationVi: 'Phòng của tôi hoàn toàn không rộng.', translationSource: 'assistant' },
                { id: 'ch03-3a-r4-q2', numberLabel: '②', promptJa: 'この かばん・そんなに・高[たか]い・×', canonicalAnswer: 'この かばんは そんなに 高[たか]くないです。', acceptedAnswers: ['このかばんはそんなにたかくないです', 'このかばんはそんなに高くないです'], translationVi: 'Chiếc túi này không đắt đến mức thế.', translationSource: 'assistant' },
                { id: 'ch03-3a-r4-q3', numberLabel: '③', promptJa: 'この 指輪[ゆびわ]・とても・安[やす]い・〇', canonicalAnswer: 'この 指輪[ゆびわ]は とても 安[やす]いです。', acceptedAnswers: ['このゆびわはとてもやすいです', 'この指輪はとても安いです'], translationVi: 'Chiếc nhẫn này rất rẻ.', translationSource: 'assistant' },
                { id: 'ch03-3a-r4-q4', numberLabel: '④', promptJa: '今日[きょう]・本当[ほんとう]に・暑[あつ]い・〇', canonicalAnswer: '今日[きょう]は 本当[ほんとう]に 暑[あつ]いです。', acceptedAnswers: ['きょうはほんとうにあついです', '今日は本当に暑いです'], translationVi: 'Hôm nay thật sự nóng.', translationSource: 'assistant' },
                { id: 'ch03-3a-r4-q5', numberLabel: '⑤', promptJa: '最近[さいきん]・あまり・忙[いそが]しい・×', canonicalAnswer: '最近[さいきん]は あまり 忙[いそが]しくないです。', acceptedAnswers: ['さいきんはあまりいそがしくないです', '最近はあまり忙しくないです', '最近あまり忙しくないです'], translationVi: 'Gần đây không bận lắm.', translationSource: 'assistant' },
                { id: 'ch03-3a-r4-q6', numberLabel: '⑥', promptJa: 'この 日本語[にほんご]の 本[ほん]・まあまあ・いい・〇', canonicalAnswer: 'この 日本語[にほんご]の 本[ほん]は まあまあ いいです。', acceptedAnswers: ['このにほんごのほんはまあまあいいです', 'この日本語の本はまあまあいいです'], translationVi: 'Quyển sách tiếng Nhật này tàm tạm (khá ổn).', translationSource: 'assistant' },
                { id: 'ch03-3a-r4-q7', numberLabel: '⑦', promptJa: '今日[きょう]・ちょっと・忙[いそが]しい・〇', canonicalAnswer: '今日[きょう]は ちょっと 忙[いそが]しいです。', acceptedAnswers: ['きょうはちょっといそがしいです', '今日はちょっと忙しいです'], translationVi: 'Hôm nay hơi bận một chút.', translationSource: 'assistant' },
                { id: 'ch03-3a-r4-q8', numberLabel: '⑧', promptJa: 'この 辞書[じしょ]・あまり・いい・×', canonicalAnswer: 'この 辞書[じしょ]は あまり よくないです。', acceptedAnswers: ['このじしょはあまりよくないです', 'この辞書はあまりよくないです'], translationVi: 'Quyển từ điển này không tốt lắm.', translationSource: 'assistant' },
              ],
            },
            {
              id: 'ch03-3a-r5',
              titleJa: '練習❺',
              titleVi: 'Luyện tập 5 — Đặt câu theo tranh gợi ý',
              type: 'text_input',
              instructionVi: 'Dựa vào tranh gợi ý và đặt câu phù hợp.',
              example: { promptJa: 'この アパート・とても', answerJa: 'この アパートは とても 新[あたら]しいです。', translationVi: 'Chung cư này rất mới.' },
              questions: [
                { id: 'ch03-3a-r5-q1', numberLabel: '①', promptJa: '今日[きょう]・全然[ぜんぜん]', image: '/images/ch03/3a-r5-q1.png', imageAlt: 'Thảnh thơi không bận', canonicalAnswer: '今日[きょう]は 全然[ぜんぜん] 忙[いそが]しくないです。', acceptedAnswers: ['きょうはぜんぜんいそがしくないです', '今日は全然忙しくないです'], translationVi: 'Hôm nay hoàn toàn không bận.', translationSource: 'assistant' },
                { id: 'ch03-3a-r5-q2', numberLabel: '②', promptJa: 'この 料理[りょうり]・とても', image: '/images/ch03/3a-r5-q2.png', imageAlt: 'Ăn rất ngon miệng', canonicalAnswer: 'この 料理[りょうり]は とても おいしいです。', acceptedAnswers: ['このりょうりはとてもおいしいです', 'この料理はとてもおいしいです'], translationVi: 'Món ăn này rất ngon.', translationSource: 'assistant' },
                { id: 'ch03-3a-r5-q3', numberLabel: '③', promptJa: '私[わたし]の 部屋[へや]・あまり', image: '/images/ch03/3a-r5-q3.png', imageAlt: 'Phòng không rộng lắm', canonicalAnswer: '私[わたし]の 部屋[へや]は あまり 広[ひろ]くないです。', acceptedAnswers: ['わたしのへやはあまりひろくないです', '私の部屋はあまり広くないです'], translationVi: 'Phòng của tôi không rộng lắm.', translationSource: 'assistant' },
                { id: 'ch03-3a-r5-q4', numberLabel: '④', promptJa: 'この スマホ・あまり', image: '/images/ch03/3a-r5-q4.png', imageAlt: 'Điện thoại hơi cũ', canonicalAnswer: 'この スマホは あまり 新[あたら]しくないです。', acceptedAnswers: ['このスマホはあまりあたらしくないです', 'このスマホはあまり新しくないです'], translationVi: 'Chiếc điện thoại này không mới lắm.', translationSource: 'assistant' },
                { id: 'ch03-3a-r5-q5', numberLabel: '⑤', promptJa: '今日[きょう]・そんなに', image: '/images/ch03/3a-r5-q5.png', imageAlt: 'Nhiệt kế 25 độ C mát mẻ', canonicalAnswer: '今日[きょう]は そんなに 暑[あつ]くないです。', acceptedAnswers: ['きょうはそんなにあつくないです', '今日はそんなに暑くないです'], translationVi: 'Hôm nay không nóng đến mức thế.', translationSource: 'assistant' },
                { id: 'ch03-3a-r5-q6', numberLabel: '⑥', promptJa: 'この 辞書[じしょ]・ちょっと', image: '/images/ch03/3a-r5-q6.png', imageAlt: 'Từ điển giá 1.700.000 đ', canonicalAnswer: 'この 辞書[じしょ]は ちょっと 高[たか]いです。', acceptedAnswers: ['このじしょはちょっとたかいです', 'この辞書はちょっと高いです'], translationVi: 'Quyển từ điển này hơi đắt một chút.', translationSource: 'assistant' },
                { id: 'ch03-3a-r5-q7', numberLabel: '⑦', promptJa: 'この カメラ・あまり', image: '/images/ch03/3a-r5-q7.png', imageAlt: 'Ảnh chụp bị mờ không đẹp', canonicalAnswer: 'この カメラは あまり よくないです。', acceptedAnswers: ['このカメラはあまりよくないです', 'このカメラはあまり良くないです'], translationVi: 'Cái máy ảnh này không tốt lắm.', translationSource: 'assistant' },
              ],
            },
          ],
        },

        // --- GP 3 ---
        {
          id: 'ch03-gp3',
          number: '③',
          pattern: '（N は）Aな です',
          meaningVi: 'N (có tính chất, đặc điểm) Aな',
          situationVi: 'Tình huống 2: Sau khi mua máy ảnh, Nam và Tanaka đi dạo trong cửa hàng.',
          dialogueImage: '/images/ch03/3a-gp3-dialogue.png',
          dialogueImageAlt: 'Tình huống 2: Nam và Tanaka nhận xét về cửa hàng và nhân viên',
          audioId: '3-3',
          dialogueLines: [
            { speaker: 'ナム', textJa: 'この 店[みせ]は 広[ひろ]いですね。', translationVi: 'Cửa hàng này rộng nhỉ.' },
            { speaker: '田中', textJa: 'はい。それに、とても 便利[べんり]ですね。', translationVi: 'Vâng. Hơn nữa, rất tiện lợi nữa.' },
            { speaker: 'ナム', textJa: '店員[てんいん]も 丁寧[ていねい]ですよね。', translationVi: 'Nhân viên cũng lịch sự nữa nhỉ.' },
          ],
          explanationVi: [
            'Mẫu câu khẳng định có vị ngữ là tính từ Aな. Mẫu câu diễn tả tính chất, đặc điểm của chủ thể ở thì Phi quá khứ.',
          ],
          examples: [
            { ja: 'あの 人[ひと]、すごく ハンサムですね。', vi: 'Người kia trông rất đẹp trai nhỉ!' },
            { ja: 'この レストランは とても 有名[ゆうめい]です。', vi: 'Nhà hàng này rất nổi tiếng.' },
          ],
          notesVi: [
            'Lưu ý: Một số tính từ kết thúc là 「い」 nhưng được xếp vào nhóm tính từ Aな: 「きれい」「ていねい」「有名（ゆうめい）」「嫌い（きらい）」...',
          ],
          exercises: [
            {
              id: 'ch03-3a-r6',
              titleJa: '練習❻',
              titleVi: 'Luyện tập 6 — Điền tính từ Aな phù hợp với tranh',
              type: 'text_input',
              instructionVi: 'Điền tính từ 「Aな」 phù hợp với tranh dưới đây.',
              example: { promptJa: 'Tranh cô gái trang điểm đẹp', answerJa: 'きれい', translationVi: 'đẹp' },
              questions: [
                { id: 'ch03-3a-r6-q1', numberLabel: '①', image: '/images/ch03/3a-r6-q1.png', imageAlt: 'Người khỏe mạnh khoe cơ tay', canonicalAnswer: '元気[げんき]', acceptedAnswers: ['げんき', '元気'], translationVi: 'khỏe mạnh', translationSource: 'assistant' },
                { id: 'ch03-3a-r6-q2', numberLabel: '②', image: '/images/ch03/3a-r6-q2.png', imageAlt: 'Thư viện im lặng', canonicalAnswer: '静[しず]か', acceptedAnswers: ['しずか', '静か'], translationVi: 'yên tĩnh', translationSource: 'assistant' },
                { id: 'ch03-3a-r6-q3', numberLabel: '③', image: '/images/ch03/3a-r6-q3.png', imageAlt: 'Phép tính 1+1=2 đơn giản', canonicalAnswer: '簡単[かんたん]', acceptedAnswers: ['かんたん', '簡単'], translationVi: 'đơn giản', translationSource: 'assistant' },
                { id: 'ch03-3a-r6-q4', numberLabel: '④', image: '/images/ch03/3a-r6-q4.png', imageAlt: 'Người nổi tiếng trên TV và tạp chí', canonicalAnswer: '有名[ゆうめい]', acceptedAnswers: ['ゆうめい', '有名'], translationVi: 'nổi tiếng', translationSource: 'assistant' },
                { id: 'ch03-3a-r6-q5', numberLabel: '⑤', image: '/images/ch03/3a-r6-q5.png', imageAlt: 'Chàng trai đẹp trai được hâm mộ', canonicalAnswer: 'ハンサム', acceptedAnswers: ['ハンサム'], translationVi: 'đẹp trai', translationSource: 'assistant' },
                { id: 'ch03-3a-r6-q6', numberLabel: '⑥', image: '/images/ch03/3a-r6-q6.png', imageAlt: 'Ngồi thư thả rảnh rỗi', canonicalAnswer: '暇[ひま]', acceptedAnswers: ['ひま', '暇'], translationVi: 'rảnh rỗi', translationSource: 'assistant' },
              ],
            },
          ],
        },

        // --- GP 4 ---
        {
          id: 'ch03-gp4',
          number: '④',
          pattern: '（N は）Aな じゃないです / じゃありません',
          meaningVi: 'N không có (tính chất, đặc điểm) Aな',
          situationVi: 'Tình huống 3: Tanaka và Nam đang xem bản đồ trong nhà ga.',
          dialogueImage: '/images/ch03/3a-gp4-dialogue.png',
          dialogueImageAlt: 'Tình huống 3: Nam và Tanaka xem bản đồ tàu điện ngầm tại nhà ga Tokyo',
          audioId: '3-4',
          dialogueLines: [
            { speaker: 'ナム', textJa: 'えーと、地下鉄[ちかてつ]は…', translationVi: 'Ờm, tàu điện ngầm là...' },
            { speaker: '田中', textJa: 'ナムさん、こっちですよ。', translationVi: 'Nam ơi, bên này cơ.' },
            { speaker: 'ナム', textJa: '東京[とうきょう]の 駅[えき]は 複雑[ふくざつ]ですね。', translationVi: 'Nhà ga ở Tokyo phức tạp thật nhỉ.' },
            { speaker: '田中', textJa: 'この 駅[えき]は そんなに 複雑[ふくざつ]じゃないですよ。', translationVi: 'Ga này không phức tạp đến thế đâu.' },
            { speaker: 'ナム', textJa: 'ええっ、本当[ほんとう]ですか？', translationVi: 'Hả, thật vậy ạ?' },
            { speaker: '田中', textJa: 'はい。でも 新宿駅[しんじゅくえき]は 本当[ほんとう]に 複雑[ふくざつ]です。', translationVi: 'Ừ. Nhưng ga Shinjuku thì thật sự rất phức tạp.' },
          ],
          explanationVi: [
            'Mẫu câu phủ định có vị ngữ là tính từ Aな. Mẫu câu phủ nhận một tính chất, đặc điểm nào đó của chủ thể ở thì Phi quá khứ.',
          ],
          examples: [
            { ja: 'この 駅[えき]は あまり 便利[べんり]じゃないです。', vi: 'Ga này không tiện lắm.' },
            { ja: 'この 店[みせ]の 店員[てんいん]、あまり 丁寧[ていねい]じゃないですね。', vi: 'Nhân viên của cửa hàng này không lịch sự lắm nhỉ.' },
          ],
          exercises: [
            {
              id: 'ch03-3a-r7',
              titleJa: '練習❼',
              titleVi: 'Luyện tập 7 — Đặt câu với tính từ Aな',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý dưới đây và đặt câu thích hợp (〇: khẳng định, ×: phủ định).',
              example: { promptJa: '1. この 町[まち]・にぎやか・〇 ／ 2. この 町[まち]・あまり・にぎやか・×', answerJa: '1. この 町[まち]は にぎやかです。／ 2. この 町[まち]は あまり にぎやかじゃないです。', translationVi: '1. Thị trấn này náo nhiệt. / 2. Thị trấn này không náo nhiệt lắm.' },
              questions: [
                { id: 'ch03-3a-r7-q1', numberLabel: '①', promptJa: '東京駅[とうきょうえき]・とても・便利[べんり]・〇', canonicalAnswer: '東京駅[とうきょうえき]は とても 便利[べんり]です。', acceptedAnswers: ['とうきょうえきはとてもべんりです', '東京駅はとても便利です'], translationVi: 'Ga Tokyo rất tiện lợi.', translationSource: 'assistant' },
                { id: 'ch03-3a-r7-q2', numberLabel: '②', promptJa: '今日[きょう]・あまり・暇[ひま]・×', canonicalAnswer: '今日[きょう]は あまり 暇[ひま]じゃないです。', acceptedAnswers: ['きょうはあまりひまじゃないです', '今日はあまり暇じゃないです'], translationVi: 'Hôm nay tôi không rảnh lắm.', translationSource: 'assistant' },
                { id: 'ch03-3a-r7-q3', numberLabel: '③', promptJa: 'この 駅[えき]・複雑[ふくざつ]・×', canonicalAnswer: 'この 駅[えき]は 複雑[ふくざつ]じゃないです。', acceptedAnswers: ['このえきはふくざつじゃないです', 'この駅は複雑じゃないです'], translationVi: 'Nhà ga này không phức tạp.', translationSource: 'assistant' },
                { id: 'ch03-3a-r7-q4', numberLabel: '④', promptJa: 'この 店[みせ]・すごく・きれい・〇', canonicalAnswer: 'この 店[みせ]は すごく きれいです。', acceptedAnswers: ['このみせはすごくきれいです', 'この店はすごくきれいです'], translationVi: 'Cửa hàng này cực kỳ đẹp/ sạch.', translationSource: 'assistant' },
                { id: 'ch03-3a-r7-q5', numberLabel: '⑤', promptJa: 'あの 歌手[かしゅ]・とても・有名[ゆうめい]・〇', canonicalAnswer: 'あの 歌手[かしゅ]は とても 有名[ゆうめい]です。', acceptedAnswers: ['あのかしゅはとてもゆうめいです', 'あの歌手はとても有名です'], translationVi: 'Ca sĩ kia rất nổi tiếng.', translationSource: 'assistant' },
                { id: 'ch03-3a-r7-q6', numberLabel: '⑥', promptJa: 'ハノイ・にぎやか・〇', canonicalAnswer: 'ハノイは にぎやかです。', acceptedAnswers: ['ハノイはにぎやかです'], translationVi: 'Hà Nội náo nhiệt.', translationSource: 'assistant' },
              ],
            },
            {
              id: 'ch03-3a-r8',
              titleJa: '練習❽',
              titleVi: 'Luyện tập 8 — Tự đặt câu với Aい / Aな',
              type: 'open_note',
              instructionVi: 'Sử dụng tính từ 「Aい / Aな」 thích hợp để đặt câu với chủ đề cho sẵn (Bài tập đáp án tự do).',
              example: { promptJa: '1. 東京駅[とうきょうえき]… ／ 2. 日本[にほん]…', answerJa: '1. 東京駅[とうきょうえき]は 複雑[ふくざつ]です。／ 2. 日本[にほん]は あまり 暑[あつ]くないです。', translationVi: '1. Ga Tokyo phức tạp. / 2. Nhật Bản không nóng lắm.' },
              questions: [
                { id: 'ch03-3a-r8-q1', numberLabel: '①', promptJa: 'ベトナム…', canonicalAnswer: 'ベトナムは 暑[あつ]いです。', translationVi: 'Gợi ý: Việt Nam nóng.', translationSource: 'assistant' },
                { id: 'ch03-3a-r8-q2', numberLabel: '②', promptJa: 'フォー…', canonicalAnswer: 'フォーは とても おいしいです。', translationVi: 'Gợi ý: Phở rất ngon.', translationSource: 'assistant' },
                { id: 'ch03-3a-r8-q3', numberLabel: '③', promptJa: '日本[にほん]…', canonicalAnswer: '日本[にほん]は きれいです。', translationVi: 'Gợi ý: Nhật Bản đẹp/ sạch sẽ.', translationSource: 'assistant' },
                { id: 'ch03-3a-r8-q4', numberLabel: '④', promptJa: '今日[きょう]…', canonicalAnswer: '今日[きょう]は 暇[ひま]じゃないです。', translationVi: 'Gợi ý: Hôm nay không rảnh.', translationSource: 'assistant' },
                { id: 'ch03-3a-r8-q5', numberLabel: '⑤', promptJa: '日本[にほん]の 地下鉄[ちかてつ]…', canonicalAnswer: '日本[にほん]の 地下鉄[ちかてつ]は 便利[べんり]です。', translationVi: 'Gợi ý: Tàu điện ngầm của Nhật tiện lợi.', translationSource: 'assistant' },
                { id: 'ch03-3a-r8-q6', numberLabel: '⑥', promptJa: '私[わたし]の 部屋[へや]…', canonicalAnswer: '私[わたし]の 部屋[へや]は あまり 広[ひろ]くないです。', translationVi: 'Gợi ý: Phòng của tôi không rộng lắm.', translationSource: 'assistant' },
              ],
            },
          ],
        },

        // --- GP 5 ---
        {
          id: 'ch03-gp5',
          number: '⑤',
          pattern: '（N は）Aい / Aなですか',
          meaningVi: 'N có Aい / Aな không?',
          situationVi: 'Tình huống 4: Nam gặp bác hàng xóm tại chỗ đổ rác.',
          dialogueImage: '/images/ch03/3a-gp5-dialogue.png',
          dialogueImageAlt: 'Tình huống 4: Nam chào hỏi bác hàng xóm tại chỗ đổ rác',
          audioId: '3-5',
          dialogueLines: [
            { speaker: 'ナム', textJa: 'おはようございます。', translationVi: 'Cháu chào bác ạ.' },
            { speaker: '隣人', textJa: 'おはようございます。毎日[まいにち] 暑[あつ]いですね。', translationVi: 'Chào cháu. Ngày nào cũng nóng nhỉ.' },
            { speaker: 'ナム', textJa: 'ええ、本当[ほんとう]に。', translationVi: 'Vâng, thật sự ạ.' },
            { speaker: '隣人', textJa: 'お仕事[しごと]は 忙[いそが]しいですか。', translationVi: 'Công việc có bận không cháu?' },
            { speaker: 'ナム', textJa: 'いいえ、最近[さいきん]は あまり 忙[いそが]しくないです。', translationVi: 'Không ạ, dạo gần đây không bận lắm.' },
            { speaker: '隣人', textJa: 'そうですか。じゃ、また。', translationVi: 'Vậy à. Thôi hẹn gặp lại nhé.' },
            { speaker: 'ナム', textJa: 'はい、失礼[しつれい]します。', translationVi: 'Vâng, cháu xin phép ạ.' },
          ],
          explanationVi: [
            'Mẫu câu nghi vấn có vị ngữ là tính từ, dùng để hỏi xem N trong câu có tính chất, đặc điểm A hay không.',
          ],
          examples: [
            { ja: 'A：田中[たなか]さんの 部屋[へや]は 広[ひろ]いですか。 ／ B：そうですね…。まあまあ 広[ひろ]いです。', vi: 'A: Phòng của anh Tanaka có rộng không? / B: Để xem nào… Cũng khá rộng.' },
            { ja: 'A：ベトナムは 今[いま]、暑[あつ]いですか。 ／ B：ええ、とても 暑[あつ]いですよ。', vi: 'A: Việt Nam bây giờ có nóng không? / B: Có, trời rất nóng đấy!' },
            { ja: 'A：ハノイは にぎやかですか。 ／ B：はい、にぎやかですよ。', vi: 'A: Hà Nội có nhộn nhịp không? / B: Có, nhộn nhịp lắm đấy!' },
          ],
          exercises: [
            {
              id: 'ch03-3a-r9',
              titleJa: '練習❾',
              titleVi: 'Luyện tập 9 — Lập hội thoại hỏi đáp với tính từ',
              type: 'open_note',
              instructionVi: 'Dựa vào gợi ý, hãy lập hội thoại theo mẫu (có thể trả lời và thêm phó từ mức độ tự do).',
              example: {
                promptJa: '部屋[へや]・広[ひろ]い',
                answerJa: 'A：Bさんの 部屋[へや]は 広[ひろ]いですか。 B：いいえ、あまり 広[ひろ]くないです。 / はい、広[ひろ]いです。',
                translationVi: 'A: Phòng của B có rộng không? / B: Không, không rộng lắm. / Vâng, rộng.',
              },
              questions: [
                { id: 'ch03-3a-r9-q1', numberLabel: '①', promptJa: 'スマホ・新[あたら]しい', canonicalAnswer: 'A：Bさんの スマホは 新[あたら]しいですか。B：はい、新[あたら]しいです。/ いいえ、あまり 新[あたら]しくないです。', translationVi: 'A: Điện thoại của B có mới không? / B: Vâng, mới. / Không, không mới lắm.', translationSource: 'assistant' },
                { id: 'ch03-3a-r9-q2', numberLabel: '②', promptJa: 'お仕事[しごと]・忙[いそが]しい', canonicalAnswer: 'A：お仕事[しごと]は 忙[いそが]しいですか。B：はい、忙[いそが]しいです。/ いいえ、あまり 忙[いそが]しくないです。', translationVi: 'A: Công việc có bận không? / B: Vâng, bận. / Không, không bận lắm.', translationSource: 'assistant' },
                { id: 'ch03-3a-r9-q3', numberLabel: '③', promptJa: '町[まち]・今[いま]・暑[あつ]い', canonicalAnswer: 'A：Bさんの 町[まち]は 今[いま] 暑[あつ]いですか。B：はい、とても 暑[あつ]いです。/ いいえ、あまり 暑[あつ]くないです。', translationVi: 'A: Thành phố của B bây giờ có nóng không? / B: Vâng, rất nóng. / Không, không nóng lắm.', translationSource: 'assistant' },
                { id: 'ch03-3a-r9-q4', numberLabel: '④', promptJa: '町[まち]・便利[べんり]', canonicalAnswer: 'A：Bさんの 町[まち]は 便利[べんり]ですか。B：はい、とても 便利[べんり]です。/ いいえ、あまり 便利[べんり]じゃないです。', translationVi: 'A: Thành phố của B có tiện lợi không? / B: Vâng, rất tiện lợi. / Không, không tiện lợi lắm.', translationSource: 'assistant' },
                { id: 'ch03-3a-r9-q5', numberLabel: '⑤', promptJa: '部屋[へや]・きれい', canonicalAnswer: 'A：Bさんの 部屋[へや]は きれいですか。B：はい、きれいです。/ いいえ、あまり きれいじゃありません。', translationVi: 'A: Phòng của B có đẹp/ sạch không? / B: Vâng, đẹp/ sạch. / Không, không đẹp/ sạch lắm.', translationSource: 'assistant' },
                { id: 'ch03-3a-r9-q6', numberLabel: '⑥', promptJa: '明日[あした]・暇[ひま]', canonicalAnswer: 'A：Bさんは 明日[あした]、暇[ひま]ですか。B：はい、暇[ひま]です。/ いいえ、あまり 暇[ひま]じゃないです。', translationVi: 'A: Ngày mai B có rảnh không? / B: Vâng, rảnh. / Không, không rảnh lắm.', translationSource: 'assistant' },
              ],
            },
          ],
        },
      ],

      supplements: [
        {
          id: 'ch03-3a-sup1',
          titleJa: '補足 — Phó từ chỉ mức độ trong tiếng Nhật',
          titleVi: 'Phó từ chỉ mức độ trong văn nói & văn viết',
          table: {
            headers: ['Phó từ', 'Dùng trong văn nói', 'Dùng được cả văn nói & văn viết'],
            rows: [
              ['Biểu thị mức độ cao: "rất"', 'すごく、とっても', 'とても'],
              ['Biểu thị mức độ: "một chút"', 'ちょっと', '少し（すこし）'],
              ['Biểu thị mức độ thấp (vế sau luôn phủ định: "không ～ lắm")', 'あんまり', 'あまり'],
            ],
          },
          items: [
            {
              headingVi: '❷ Đặc điểm chung của phó từ chỉ mức độ',
              contentJa: '〇 とても おいしいです。 ／ 〇 あんまり おいしくないです。 ／ 〇 あまり おいしくないです。 ／ × あまり おいしいです。',
              contentVi: 'Bổ nghĩa mức độ cho tính từ, đặt trước tính từ và động từ (「あまり」 luôn đi với phủ định).',
            },
            {
              headingVi: '❸ Lưu ý cách dùng 「とても / とっても」',
              contentJa: 'とても 楽[たの]しいです / とても おいしいです / とても 暇[ひま]です / 私[わたし]の 弟[おとうと]は とても うるさいです / この お菓子[かし]は とても まずいです。',
              contentVi: '「とても / とっても」 dùng được cho cả tính chất tích cực và tiêu cực (Rất vui, rất ngon, rất rảnh, em trai tôi rất ồn ào, món bánh kẹo này rất dở).',
            },
            {
              headingVi: '❹ Lưu ý cách dùng 「全然（ぜんぜん）」',
              contentJa: '全然[ぜんぜん] おいしくない / 全然[ぜんぜん] だめ / 全然[ぜんぜん] 暇[ひま]じゃない / 全然[ぜんぜん] 違[ちが]います ｜ Khẳng định gần đây: 全然[ぜんぜん] いいよ。/ 全然[ぜんぜん] 大丈夫[だいじょうぶ]です。',
              contentVi: 'Thường đi với phủ định ("hoàn toàn không ～"), nhưng gần đây trong văn nói cũng dùng trong câu khẳng định với nghĩa "hoàn toàn được mà / hoàn toàn ổn".',
            },
          ],
        },
      ],

      basicExercises: [
        {
          id: 'ch03-3a-b1',
          titleJa: '基本練習 ❶',
          titleVi: 'Luyện tập căn bản 1 — Nối câu',
          type: 'matching',
          instructionVi: 'Nối các câu tiếng Việt có nghĩa tương ứng với câu tiếng Nhật dưới đây.',
          questions: [
            {
              id: 'ch03-3a-b1-q1',
              numberLabel: '①–⑤',
              matchingPairs: [
                { id: '1', leftJa: '① この 店[みせ]は きれいですね。', rightId: 'E', rightJa: 'E. Quán này sạch nhỉ!' },
                { id: '2', leftJa: '② この レストランの 料理[りょうり]は、ちょっと 高[たか]いです。', rightId: 'C', rightJa: 'C. Đồ ăn của nhà hàng này hơi đắt một chút.' },
                { id: '3', leftJa: '③ 明日[あした]は そんなに 忙[いそが]しくないです。', rightId: 'B', rightJa: 'B. Ngày mai tôi không bận đến mức ấy.' },
                { id: '4', leftJa: '④ この 町[まち]は あまり 便利[べんり]じゃないです。', rightId: 'A', rightJa: 'A. Thành phố này không tiện lợi lắm.' },
                { id: '5', leftJa: '⑤ ベトナムは 今[いま]、とても 暑[あつ]いです。', rightId: 'D', rightJa: 'D. Việt Nam giờ đang rất nóng.' },
              ],
              canonicalAnswer: '①-E, ②-C, ③-B, ④-A, ⑤-D',
              translationVi: '① Quán này sạch nhỉ! / ② Đồ ăn của nhà hàng này hơi đắt một chút. / ③ Ngày mai tôi không bận đến mức ấy. / ④ Thành phố này không tiện lợi lắm. / ⑤ Việt Nam giờ đang rất nóng.',
              translationSource: 'book',
            },
          ],
        },
        {
          id: 'ch03-3a-b2',
          titleJa: '基本練習 ❷',
          titleVi: 'Luyện tập căn bản 2 — Nghe chọn câu đúng',
          type: 'multiple_choice',
          instructionVi: 'Nghe và chọn câu tiếng Nhật (A hoặc B) có nghĩa tương ứng với câu tiếng Việt.',
          audioId: '3-6',
          questions: [
            {
              id: 'ch03-3a-b2-q1', numberLabel: '①', promptVi: 'Ngày mai nóng không?',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'A', acceptedAnswers: ['A'],
              translationVi: 'A: 明日は 暑いですか。(Ngày mai nóng không?)', translationSource: 'book',
              scriptJa: 'A: 明日[あした]は 暑[あつ]いですか。 ／ B: 明日[あした]は 暑[あつ]いですね。',
              scriptVi: 'A: Ngày mai nóng không? / B: Ngày mai nóng nhỉ.',
            },
            {
              id: 'ch03-3a-b2-q2', numberLabel: '②', promptVi: 'Món ăn này cũng ngon đấy.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'B', acceptedAnswers: ['B'],
              translationVi: 'B: この 料理も おいしいですよ。(Món ăn này cũng ngon đấy.)', translationSource: 'book',
              scriptJa: 'A: この 料理[りょうり]も 高[たか]いですよ。 ／ B: この 料理[りょうり]も おいしいですよ。',
              scriptVi: 'A: Món ăn này cũng đắt đấy. / B: Món ăn này cũng ngon đấy.',
            },
            {
              id: 'ch03-3a-b2-q3', numberLabel: '③', promptVi: 'Hôm nay tôi hơi bận một chút.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'B', acceptedAnswers: ['B'],
              translationVi: 'B: 今日は 少し 忙しいです。(Hôm nay tôi hơi bận một chút.)', translationSource: 'book',
              scriptJa: 'A: 今日[きょう]は とても 忙[いそが]しいです。 ／ B: 今日[きょう]は 少[すこ]し 忙[いそが]しいです。',
              scriptVi: 'A: Hôm nay tôi rất bận. / B: Hôm nay tôi hơi bận một chút.',
            },
            {
              id: 'ch03-3a-b2-q4', numberLabel: '④', promptVi: 'Ngày mai cậu bận không?',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'B', acceptedAnswers: ['B'],
              translationVi: 'B: 明日は 忙しいですか。(Ngày mai cậu bận không?)', translationSource: 'book',
              scriptJa: 'A: 明日[あした]は 忙[いそが]しいです。 ／ B: 明日[あした]は 忙[いそが]しいですか。',
              scriptVi: 'A: Ngày mai tôi bận. / B: Ngày mai cậu bận không?',
            },
            {
              id: 'ch03-3a-b2-q5', numberLabel: '⑤', promptVi: 'Hôm nay không lạnh đến mức thế đâu.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'A', acceptedAnswers: ['A'],
              translationVi: 'A: 今日は そんなに 寒くないです。(Hôm nay không lạnh đến mức thế đâu.)', translationSource: 'book',
              scriptJa: 'A: 今日[きょう]は そんなに 寒[さむ]くないです。 ／ B: 今日[きょう]は 全然[ぜんぜん] 寒[さむ]くないです。',
              scriptVi: 'A: Hôm nay không lạnh đến mức thế đâu. / B: Hôm nay hoàn toàn không lạnh.',
            },
          ],
        },
        {
          id: 'ch03-3a-b3',
          titleJa: '基本練習 ❸',
          titleVi: 'Luyện tập căn bản 3 — Sắp xếp từ',
          type: 'text_input',
          instructionVi: 'Sắp xếp các từ dưới đây thành các câu tiếng Nhật hoàn chỉnh.',
          questions: [
            { id: 'ch03-3a-b3-q1', numberLabel: '①', promptJa: '辞書[じしょ] / とても / 私[わたし] / 古[ふる]い / です / は / の', canonicalAnswer: '私[わたし]の 辞書[じしょ]は とても 古[ふる]いです。', acceptedAnswers: ['わたしのじしょはとてもふるいです', '私の辞書はとても古いです'], translationVi: 'Từ điển của tôi rất cũ.', translationSource: 'assistant' },
            { id: 'ch03-3a-b3-q2', numberLabel: '②', promptJa: '私[わたし] / 部屋[へや] / あまり / 広[ひろ]くない / は / の / です', canonicalAnswer: '私[わたし]の 部屋[へや]は あまり 広[ひろ]くないです。', acceptedAnswers: ['わたしのへやはあまりひろくないです', '私の部屋はあまり広くないです'], translationVi: 'Phòng của tôi không rộng lắm.', translationSource: 'assistant' },
            { id: 'ch03-3a-b3-q3', numberLabel: '③', promptJa: 'ていねい / 店[みせ] / 店員[てんいん] / この / とても / です / の / は', canonicalAnswer: 'この 店[みせ]の 店員[てんいん]は とても ていねいです。', acceptedAnswers: ['このみせのてんいんはとてもていねいです', 'この店の店員はとても丁寧です', 'この店の店員はとてもていねいです'], translationVi: 'Nhân viên của cửa hàng này rất lịch sự.', translationSource: 'assistant' },
            { id: 'ch03-3a-b3-q4', numberLabel: '④', promptJa: '地下鉄[ちかてつ] / 複雑[ふくざつ] / です / 東京[とうきょう] / 本当[ほんとう]に / ね / は / の', canonicalAnswer: '東京[とうきょう]の 地下鉄[ちかてつ]は 本当[ほんとう]に 複雑[ふくざつ]ですね。', acceptedAnswers: ['とうきょうのちかてつはほんとうにふくざつですね', '東京の地下鉄は本当に複雑ですね'], translationVi: 'Tàu điện ngầm của Tokyo thật sự phức tạp nhỉ.', translationSource: 'assistant' },
            { id: 'ch03-3a-b3-q5', numberLabel: '⑤', promptJa: 'カメラ / その / 新[あたら]しい / か / は / です', canonicalAnswer: 'その カメラは 新[あたら]しいですか。', acceptedAnswers: ['そのカメラはあたらしいですか', 'そのカメラは新しいですか'], translationVi: 'Cái máy ảnh đó có mới không?', translationSource: 'assistant' },
          ],
        },
      ],
    },

    // =========================================================================
    // PHẦN 3B — この 店は 安くて おいしいですね！
    // =========================================================================
    {
      id: 'ch03-b',
      partLetter: 'B',
      code: '3B',
      titleJa: 'B - この 店[みせ]は 安[やす]くて おいしいですね！',
      titleVi: 'Phần B — Nối tính từ, hỏi cảm tưởng & mệnh đề tương phản が',
      goalsVi: [
        'Có thể liệt kê một số đặc điểm, tính chất của một chủ thể nào đó.',
        'Có thể đưa ra những nhận xét đánh giá mang tính trái ngược về một sự vật, sự việc.',
      ],
      keyPatterns: [
        { ja: '⑥（N は）Aい くて＋ Aい / Aな です', vi: 'N (có tính chất) Aい và Aい / Aな' },
        { ja: '⑦（N は）Aな で ＋ Aい / Aな です', vi: 'N (có tính chất) Aな và Aい / Aな' },
        { ja: '⑧（N は）どうですか', vi: 'N thì thế nào?' },
        { ja: '⑨（N は）～が、～', vi: 'N thì ～ nhưng ～' },
      ],
      vocab: {
        audioId: '3-7',
        words: [
          { id: 'ch03-b-w01', wordJa: '一人暮[ひとりぐ]らし', readingKana: 'ひとりぐらし', pitch: p('ひ', 0, 'とりぐ', 1, 'らし', 0), meaningVi: 'sống 1 mình', noteVi: '(N)' },
          { id: 'ch03-b-w02', wordJa: '生活[せいかつ]', readingKana: 'せいかつ', pitch: p('せ', 0, 'いかつ', 1), meaningVi: 'cuộc sống', noteVi: '(N)' },
          { id: 'ch03-b-w03', wordJa: '授業[じゅぎょう]', readingKana: 'じゅぎょう', pitch: p('じゅ', 1, 'ぎょう', 0), meaningVi: 'giờ học', noteVi: '(N)' },
          { id: 'ch03-b-w04', wordJa: '楽[たの]しい', readingKana: 'たのしい', pitch: p('た', 0, 'のし', 1, 'い', 0), meaningVi: 'vui', noteVi: '(Aい)' },
          { id: 'ch03-b-w05', wordJa: '寂[さび]しい', readingKana: 'さびしい', pitch: p('さ', 0, 'びし', 1, 'い', 0), meaningVi: 'cô đơn', noteVi: '(Aい)' },
          { id: 'ch03-b-w06', wordJa: '小[ちい]さい', readingKana: 'ちいさい', pitch: p('ち', 0, 'いさ', 1, 'い', 0), meaningVi: 'nhỏ, bé', noteVi: '(Aい)' },
          { id: 'ch03-b-w07', wordJa: '大[おお]きい', readingKana: 'おおきい', pitch: p('お', 0, 'おき', 1, 'い', 0), meaningVi: 'to, lớn', noteVi: '(Aい)' },
          { id: 'ch03-b-w08', wordJa: 'かわいい', readingKana: 'かわいい', pitch: p('か', 0, 'わい', 1, 'い', 0), meaningVi: 'đáng yêu', noteVi: '(Aい)' },
          { id: 'ch03-b-w09', wordJa: '辛[から]い', readingKana: 'からい', pitch: p('か', 0, 'ら', 1, 'い', 0), meaningVi: 'cay', noteVi: '(Aい)' },
          { id: 'ch03-b-w10', wordJa: '面白[おもしろ]い', readingKana: 'おもしろい', pitch: p('お', 0, 'もしろ', 1, 'い', 0), meaningVi: 'thú vị', noteVi: '(Aい)' },
          { id: 'ch03-b-w11', wordJa: '多[おお]い', readingKana: 'おおい', pitch: p('お', 1, 'おい', 0), meaningVi: 'nhiều', noteVi: '(Aい)' },
          { id: 'ch03-b-w12', wordJa: '明[あか]るい', readingKana: 'あかるい', pitch: p('あ', 0, 'かるい', 1), meaningVi: 'sáng sủa (tính chất sự vật); tươi sáng, lạc quan (tính cách)', noteVi: '(Aい) — cũng có trọng âm あ[かる]い' },
          { id: 'ch03-b-w13', wordJa: '難[むずか]しい', readingKana: 'むずかしい', pitch: p('む', 0, 'ずかし', 1, 'い', 0), meaningVi: 'khó', noteVi: '(Aい) — cũng có trọng âm む[ずかしい]' },
          { id: 'ch03-b-w14', wordJa: '素敵[すてき]', readingKana: 'すてき', pitch: p('す', 0, 'てき', 1), meaningVi: 'đẹp, trang nhã', noteVi: '(Aな)' },
          { id: 'ch03-b-w15', wordJa: '親切[しんせつ]', readingKana: 'しんせつ', pitch: p('し', 1, 'んせつ', 0), meaningVi: 'thân thiện, tốt bụng', noteVi: '(Aな)' },
          { id: 'ch03-b-w16', wordJa: '不思議[ふしぎ]', readingKana: 'ふしぎ', pitch: p('ふ', 0, 'しぎ', 1), meaningVi: 'kì lạ', noteVi: '(Aな)' },
          { id: 'ch03-b-w17', wordJa: '大変[たいへん]', readingKana: 'たいへん', pitch: p('た', 0, 'いへん', 1), meaningVi: 'vất vả', noteVi: '(Aな)' },
          {
            id: 'ch03-b-w18',
            wordJa: '頭[あたま]がいい',
            readingKana: 'あたまがいい',
            pitch: [
              { text: 'あ', high: false }, { text: 'たま', high: true, drop: true },
              { text: 'が', high: false }, { text: 'い', high: true, drop: true }, { text: 'い', high: false },
            ],
            meaningVi: 'thông minh',
          },
          { id: 'ch03-b-w19', wordJa: '人[ひと]が多[おお]い', readingKana: 'ひとがおおい', pitch: p('ひ', 0, 'とがお', 1, 'おい', 0), meaningVi: 'đông người' },
        ],
      },

      grammarPoints: [
        // --- GP 6 ---
        {
          id: 'ch03-gp6',
          number: '⑥',
          pattern: '（N は）Aい くて ＋ Aい / Aな です',
          meaningVi: 'N (có tính chất, đặc điểm) Aい và Aい / Aな',
          situationVi: 'Tình huống 5: Mai và Yamada vừa ăn bánh kem vừa nói chuyện ở quán cà phê.',
          dialogueImage: '/images/ch03/3b-gp6-dialogue.png',
          dialogueImageAlt: 'Tình huống 5: Mai và Yamada trò chuyện tại quán cà phê',
          audioId: '3-8',
          dialogueLines: [
            { speaker: 'マイ', textJa: 'これ、おいしいですね。', translationVi: 'Cái này ngon quá nhỉ.' },
            { speaker: '山田', textJa: 'そうですね。これも おいしいです。', translationVi: 'Đúng vậy. Cái này cũng ngon nữa.' },
            { speaker: 'マイ', textJa: 'この 店[みせ]は、安[やす]くて おいしいですね。', translationVi: 'Quán này vừa rẻ vừa ngon nhỉ.' },
          ],
          explanationVi: [
            'Mẫu câu được dùng để nối các tính từ, trong đó tính từ Aい đứng trước sẽ được biến đổi về dạng 「Aい bỏ い + くて」.',
            'Các tính từ trong câu phải cùng chiều đánh giá tích cực hoặc tiêu cực.',
          ],
          examples: [
            { ja: '安[やす]いです ＋ おいしいです → 安[やす]くて おいしいです。', vi: 'Rẻ và ngon.' },
            { ja: '狭[せま]いです ＋ 古[ふる]いです → 狭[せま]くて 古[ふる]いです。', vi: 'Chật và cũ.' },
            { ja: '私[わたし]の 部屋[へや]は 明[あか]るくて 広[ひろ]いです。', vi: 'Phòng của tôi sáng và rộng.' },
            { ja: 'この 店[みせ]は、新[あたら]しくて きれいですね。', vi: 'Cửa hàng này mới và đẹp nhỉ!' },
          ],
          notesVi: ['Lưu ý: いい → よくて'],
          exercises: [
            {
              id: 'ch03-3b-r1',
              titleJa: '練習❶',
              titleVi: 'Luyện tập 1 — Nối tính từ Aい với くて',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý, hãy đặt câu theo mẫu.',
              example: { promptJa: 'この 店[みせ]の 料理[りょうり]・安[やす]い・おいしい', answerJa: 'この 店[みせ]の 料理[りょうり]は 安[やす]くて おいしいです。', translationVi: 'Đồ ăn của quán này rẻ và ngon.' },
              questions: [
                { id: 'ch03-3b-r1-q1', numberLabel: '①', promptJa: '田中[たなか]さんの アパート・広[ひろ]い・新[あたら]しい', canonicalAnswer: '田中[たなか]さんの アパートは 広[ひろ]くて 新[あたら]しいです。', acceptedAnswers: ['たなかさんのアパートはひろくてあたらしいです', '田中さんのアパートは広くて新しいです'], translationVi: 'Chung cư của anh Tanaka rộng và mới.', translationSource: 'assistant' },
                { id: 'ch03-3b-r1-q2', numberLabel: '②', promptJa: 'マイさん・頭[あたま]が いい・かわいい', canonicalAnswer: 'マイさんは 頭[あたま]が よくて かわいいです。', acceptedAnswers: ['マイさんはあたまがよくてかわいいです', 'マイさんは頭が良くてかわいいです', 'マイさんは頭がよくてかわいいです'], translationVi: 'Chị Mai thông minh và dễ thương.', translationSource: 'assistant' },
                { id: 'ch03-3b-r1-q3', numberLabel: '③', promptJa: '私[わたし]の 友達[ともだち]・明[あか]るい・面白[おもしろ]い', canonicalAnswer: '私[わたし]の 友達[ともだち]は 明[あか]るくて 面白[おもしろ]いです。', acceptedAnswers: ['わたしのともだちはあかるくておもしろいです', '私の友達は明るくて面白いです'], translationVi: 'Bạn của tôi vui vẻ và thú vị.', translationSource: 'assistant' },
                { id: 'ch03-3b-r1-q4', numberLabel: '④', promptJa: '私[わたし]の 部屋[へや]・古[ふる]い・狭[せま]い', canonicalAnswer: '私[わたし]の 部屋[へや]は 古[ふる]くて 狭[せま]いです。', acceptedAnswers: ['わたしのへやはふるくてせまいです', '私の部屋は古くて狭いです'], translationVi: 'Phòng của tôi cũ và chật.', translationSource: 'assistant' },
                { id: 'ch03-3b-r1-q5', numberLabel: '⑤', promptJa: '私[わたし]の 学校[がっこう]・新[あたら]しい・きれい', canonicalAnswer: '私[わたし]の 学校[がっこう]は 新[あたら]しくて きれいです。', acceptedAnswers: ['わたしのがっこうはあたらしくてきれいです', '私の学校は新しくてきれいです'], translationVi: 'Trường học của tôi mới và đẹp.', translationSource: 'assistant' },
                { id: 'ch03-3b-r1-q6', numberLabel: '⑥', promptJa: '田中[たなか]さんの 妹[いもうと]さん・かわいい・親切[しんせつ]', canonicalAnswer: '田中[たなか]さんの 妹[いもうと]さんは かわいくて 親切[しんせつ]です。', acceptedAnswers: ['たなかさんのいもうとさんはかわいくてしんせつです', '田中さんの妹さんはかわいくて親切です'], translationVi: 'Em gái anh Tanaka dễ thương và tốt bụng.', translationSource: 'assistant' },
                { id: 'ch03-3b-r1-q7', numberLabel: '⑦', promptJa: '東京[とうきょう]・人[ひと]が 多[おお]い・にぎやか', canonicalAnswer: '東京[とうきょう]は 人[ひと]が 多[おお]くて にぎやかです。', acceptedAnswers: ['とうきょうはひとがおおくてにぎやかです', '東京は人が多くてにぎやかです'], translationVi: 'Tokyo đông người và náo nhiệt.', translationSource: 'assistant' },
                { id: 'ch03-3b-r1-q8', numberLabel: '⑧', promptJa: '一人暮[ひとりぐ]らし・寂[さび]しい・大変[たいへん]', canonicalAnswer: '一人暮[ひとりぐ]らしは 寂[さび]しくて 大変[たいへん]です。', acceptedAnswers: ['ひとりぐらしはさびしくてたいへんです', '一人暮らしは寂しくて大変です'], translationVi: 'Sống một mình cô đơn và vất vả.', translationSource: 'assistant' },
              ],
            },
          ],
        },

        // --- GP 7 ---
        {
          id: 'ch03-gp7',
          number: '⑦',
          pattern: '（N は）Aな で ＋ Aい / Aな です',
          meaningVi: 'N (có tính chất, đặc điểm) Aな và Aい / Aな',
          situationVi: 'Tình huống 6: Tiếp tình huống 5.',
          dialogueImage: '/images/ch03/3b-gp7-dialogue.png',
          dialogueImageAlt: 'Tình huống 6: Mai và Yamada tiếp tục khen quán cà phê yên tĩnh và đẹp',
          audioId: '3-9',
          dialogueLines: [
            { speaker: '山田', textJa: 'この 店[みせ]、素敵[すてき]ですね。', translationVi: 'Quán này đẹp thật nhỉ.' },
            { speaker: 'マイ', textJa: 'はい。それに、静[しず]かで きれいですね。', translationVi: 'Vâng. Hơn nữa, yên tĩnh và sạch đẹp nữa.' },
            { speaker: '山田', textJa: 'でも、あまり 有名[ゆうめい]じゃないですよね。不思議[ふしぎ]です。', translationVi: 'Nhưng không nổi tiếng lắm nhỉ. Lạ thật.' },
          ],
          explanationVi: [
            'Mẫu câu được dùng để nối các tính từ, trong đó tính từ Aな đứng trước sẽ được biến đổi về dạng 「Aな + で」.',
            'Các tính từ trong câu phải cùng chiều đánh giá tích cực hoặc tiêu cực.',
          ],
          examples: [
            { ja: '静[しず]かです ＋ きれいです → 静[しず]かで きれいです。', vi: 'Yên tĩnh và đẹp.' },
            { ja: '便利[べんり]です ＋ にぎやかです → 便利[べんり]で にぎやかです。', vi: 'Tiện lợi và nhộn nhịp.' },
            { ja: 'この 町[まち]は、便利[べんり]で にぎやかです。', vi: 'Thị trấn này tiện lợi và nhộn nhịp.' },
            { ja: 'マイさんは、親切[しんせつ]で かわいいです。', vi: 'Mai là người tốt bụng và dễ thương.' },
          ],
          exercises: [
            {
              id: 'ch03-3b-r2',
              titleJa: '練習❷',
              titleVi: 'Luyện tập 2 — Nối tính từ Aな với で',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý, hãy đặt câu theo mẫu.',
              example: { promptJa: 'この 町[まち]・便利[べんり]・にぎやか', answerJa: 'この 町[まち]は 便利[べんり]で にぎやかです。', translationVi: 'Thị trấn này tiện lợi và náo nhiệt.' },
              questions: [
                { id: 'ch03-3b-r2-q1', numberLabel: '①', promptJa: 'この レストラン・きれい・素敵[すてき]', canonicalAnswer: 'この レストランは きれいで 素敵[すてき]です。', acceptedAnswers: ['このレストランはきれいですてきです', 'このレストランはきれいで素敵です'], translationVi: 'Nhà hàng này sạch và đẹp/ trang nhã.', translationSource: 'assistant' },
                { id: 'ch03-3b-r2-q2', numberLabel: '②', promptJa: 'この 町[まち]・静[しず]か・きれい', canonicalAnswer: 'この 町[まち]は 静[しず]かで きれいです。', acceptedAnswers: ['このまちはしずかできれいです', 'この町は静かできれいです'], translationVi: 'Thị trấn này yên tĩnh và đẹp.', translationSource: 'assistant' },
                { id: 'ch03-3b-r2-q3', numberLabel: '③', promptJa: '日本語[にほんご]・簡単[かんたん]・面白[おもしろ]い', canonicalAnswer: '日本語[にほんご]は 簡単[かんたん]で 面白[おもしろ]いです。', acceptedAnswers: ['にほんごはかんたんでおもしろいです', '日本語は簡単で面白いです'], translationVi: 'Tiếng Nhật đơn giản và thú vị.', translationSource: 'assistant' },
                { id: 'ch03-3b-r2-q4', numberLabel: '④', promptJa: '私[わたし]の 妹[いもうと]・元気[げんき]・明[あか]るい', canonicalAnswer: '私[わたし]の 妹[いもうと]は 元気[げんき]で 明[あか]るいです。', acceptedAnswers: ['わたしのいもうとはげんきであかるいです', '私の妹は元気で明るいです'], translationVi: 'Em gái tôi khỏe mạnh và vui vẻ/ lạc quan.', translationSource: 'assistant' },
                { id: 'ch03-3b-r2-q5', numberLabel: '⑤', promptJa: '山田[やまだ]さん・親切[しんせつ]・頭[あたま]が いい', canonicalAnswer: '山田[やまだ]さんは 親切[しんせつ]で 頭[あたま]が いいです。', acceptedAnswers: ['やまださんはしんせつであたまがいいです', '山田さんは親切で頭がいいです'], translationVi: 'Chị Yamada tốt bụng và thông minh.', translationSource: 'assistant' },
                { id: 'ch03-3b-r2-q6', numberLabel: '⑥', promptJa: 'ナムさん・ハンサム・親切[しんせつ]', canonicalAnswer: 'ナムさんは ハンサムで 親切[しんせつ]です。', acceptedAnswers: ['ナムさんはハンサムでしんせつです', 'ナムさんはハンサムで親切です'], translationVi: 'Anh Nam đẹp trai và tốt bụng.', translationSource: 'assistant' },
              ],
            },
          ],
        },

        // --- GP 8 ---
        {
          id: 'ch03-gp8',
          number: '⑧',
          pattern: '（N は）どうですか',
          meaningVi: 'N thì thế nào?',
          situationVi: 'Tình huống 7: Tiếp hội thoại 6.',
          dialogueImage: '/images/ch03/3b-gp8-dialogue.png',
          dialogueImageAlt: 'Tình huống 7: Yamada hỏi Mai cuộc sống ở Nhật thế nào',
          audioId: '3-10',
          dialogueLines: [
            { speaker: '山田', textJa: 'マイさん、日本[にほん]の 生活[せいかつ]は どうですか。', translationVi: 'Mai ơi, cuộc sống ở Nhật thế nào?' },
            { speaker: 'マイ', textJa: 'そうですね。楽[たの]しいですが、ちょっと 寂[さび]しいです。', translationVi: 'Để xem nào. Vui nhưng mà hơi cô đơn một chút.' },
            { speaker: '山田', textJa: 'ああ、一人暮[ひとりぐ]らしは 寂[さび]しいですよね。', translationVi: 'À, sống một mình cô đơn nhỉ.' },
            { speaker: 'マイ', textJa: 'はい。', translationVi: 'Vâng.' },
          ],
          explanationVi: [
            'Cách hỏi trạng thái, đặc điểm, tính chất của một chủ thể nào đó ở thì Phi quá khứ.',
            'どう: như thế nào? (từ để hỏi).',
          ],
          examples: [
            { ja: 'A：最近[さいきん]、お仕事[しごと]は どうですか。 ／ B：とても 大変[たいへん]です。', vi: 'A: Gần đây công việc của bạn thế nào? / B: Rất vất vả.' },
            { ja: 'A：学校[がっこう]は どうですか。 ／ B：楽[たの]しいです。', vi: 'A: Trường học/ chuyện học hành của bạn thế nào? / B: Trường học/ chuyện học hành vui lắm.' },
            { ja: 'A：その 料理[りょうり]、どうですか。 ／ B：あまり 辛[から]くないです。', vi: 'A: Món ăn đó thế nào? / B: Không cay lắm.' },
          ],
          exercises: [],
        },

        // --- GP 9 ---
        {
          id: 'ch03-gp9',
          number: '⑨',
          pattern: '（N は）～が、～',
          meaningVi: 'N thì ～ nhưng ～',
          explanationVi: [
            'Cách nói diễn tả các đặc điểm, tính chất trái ngược nhau của cùng một chủ thể.',
          ],
          examples: [
            { ja: 'この 店[みせ]は おいしいですが、安[やす]くないです。', vi: 'Cửa hàng này ngon nhưng không rẻ.' },
            { ja: 'この 町[まち]は きれいじゃないですが、便利[べんり]です。', vi: 'Thị trấn này không đẹp lắm nhưng tiện lợi.' },
          ],
          exercises: [
            {
              id: 'ch03-3b-r3',
              titleJa: '練習❸',
              titleVi: 'Luyện tập 3 — Nối mệnh đề tương phản với が',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý, hãy đặt câu theo mẫu.',
              example: { promptJa: 'この 町[まち]・静[しず]か・きれいじゃない', answerJa: 'この 町[まち]は 静[しず]かですが、きれいじゃないです。', translationVi: 'Thị trấn này yên tĩnh nhưng không đẹp.' },
              questions: [
                { id: 'ch03-3b-r3-q1', numberLabel: '①', promptJa: 'この 店[みせ]・有名[ゆうめい]じゃない・おいしい', canonicalAnswer: 'この 店[みせ]は 有名[ゆうめい]じゃないですが、おいしいです。', acceptedAnswers: ['このみせはゆうめいじゃないですがおいしいです', 'この店は有名じゃないですが、おいしいです'], translationVi: 'Quán này không nổi tiếng nhưng ngon.', translationSource: 'assistant' },
                { id: 'ch03-3b-r3-q2', numberLabel: '②', promptJa: '一人暮[ひとりぐ]らし・大変[たいへん]・楽[たの]しい', canonicalAnswer: '一人暮[ひとりぐ]らしは 大変[たいへん]ですが、楽[たの]しいです。', acceptedAnswers: ['ひとりぐらしはたいへんですがたのしいです', '一人暮らしは大変ですが、楽しいです'], translationVi: 'Sống một mình vất vả nhưng vui.', translationSource: 'assistant' },
                { id: 'ch03-3b-r3-q3', numberLabel: '③', promptJa: '仕事[しごと]・忙[いそが]しい・面白[おもしろ]い', canonicalAnswer: '仕事[しごと]は 忙[いそが]しいですが、面白[おもしろ]いです。', acceptedAnswers: ['しごとはいそがしいですがおもしろいです', '仕事は忙しいですが、面白いです'], translationVi: 'Công việc bận nhưng thú vị.', translationSource: 'assistant' },
                { id: 'ch03-3b-r3-q4', numberLabel: '④', promptJa: '私[わたし]の 部屋[へや]・古[ふる]い・きれい', canonicalAnswer: '私[わたし]の 部屋[へや]は 古[ふる]いですが、きれいです。', acceptedAnswers: ['わたしのへやはふるいですがきれいです', '私の部屋は古いですが、きれいです'], translationVi: 'Phòng của tôi cũ nhưng sạch đẹp.', translationSource: 'assistant' },
                { id: 'ch03-3b-r3-q5', numberLabel: '⑤', promptJa: 'この 本[ほん]・面白[おもしろ]くない・有名[ゆうめい]', canonicalAnswer: 'この 本[ほん]は 面白[おもしろ]くないですが、有名[ゆうめい]です。', acceptedAnswers: ['このほんはおもしろくないですがゆうめいです', 'この本は面白くないですが、有名です'], translationVi: 'Quyển sách này không thú vị nhưng nổi tiếng.', translationSource: 'assistant' },
              ],
            },
            {
              id: 'ch03-3b-r4',
              titleJa: '練習❹ (①–②)',
              titleVi: 'Luyện tập 4 (Câu 1–2) — Hội thoại theo tranh',
              type: 'text_input',
              instructionVi: 'Dựa vào tranh gợi ý và hoàn thành các đoạn hội thoại theo mẫu dưới đây.',
              example: {
                promptJa: '1. お仕事[しごと]（忙[いそが]しい・楽[たの]しい） ／ 2. お仕事[しごと]（忙[いそが]しい・大変[たいへん]）',
                answerJa: '1. A：お仕事[しごと]は どうですか。B：忙[いそが]しいですが、楽[たの]しいです。 ／ 2. B：忙[いそが]しくて 大変[たいへん]です。',
                translationVi: '1. Công việc thế nào? — Bận nhưng vui. / 2. Bận và vất vả.',
              },
              questions: [
                {
                  id: 'ch03-3b-r4-q1', numberLabel: '①', promptJa: '一人暮[ひとりぐ]らし',
                  image: '/images/ch03/3b-r4-q1.png', imageAlt: 'Sống một mình vui nhưng nhớ nhà cô đơn',
                  canonicalAnswer: 'A：一人暮[ひとりぐ]らしは どうですか。B：楽[たの]しいですが、寂[さび]しいです。',
                  acceptedAnswers: ['一人暮らしはどうですか。楽しいですが、寂しいです', 'ひとりぐらしはどうですか。たのしいですが、さびしいです'],
                  translationVi: 'A: Sống một mình thế nào? / B: Vui nhưng cô đơn.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch03-3b-r4-q2', numberLabel: '②', promptJa: '日本[にほん]の 生活[せいかつ]',
                  image: '/images/ch03/3b-r4-q2.png', imageAlt: 'Cuộc sống ở Nhật bận rộn đi học làm thêm nhưng vui',
                  canonicalAnswer: 'A：日本[にほん]の 生活[せいかつ]は どうですか。B：忙[いそが]しいですが、楽[たの]しいです。',
                  acceptedAnswers: ['日本の生活はどうですか。忙しいですが、楽しいです', 'にほんのせいかつはどうですか。いそがしいですが、たのしいです'],
                  translationVi: 'A: Cuộc sống ở Nhật thế nào? / B: Bận rộn nhưng vui.',
                  translationSource: 'assistant',
                },
              ],
            },
            {
              id: 'ch03-3b-r4-free',
              titleJa: '練習❹ (③–④ Trả lời tự do)',
              titleVi: 'Luyện tập 4 (Câu 3–4 — Tự trả lời)',
              type: 'open_note',
              instructionVi: 'Đặt câu hỏi với 「どうですか」 và tự trả lời theo cảm nhận của bạn.',
              questions: [
                {
                  id: 'ch03-3b-r4-q3', numberLabel: '③', promptJa: 'アルバイト（Trả lời tự do）',
                  image: '/images/ch03/3b-r4-q3.png', imageAlt: 'Làm thêm tại cửa hàng',
                  canonicalAnswer: 'A：アルバイトは どうですか。B：大変[たいへん]ですが、面白[おもしろ]いです。',
                  translationVi: 'Gợi ý: A: Việc làm thêm thế nào? / B: Vất vả nhưng thú vị.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch03-3b-r4-q4', numberLabel: '④', promptJa: '日本語[にほんご]の 授業[じゅぎょう]（Trả lời tự do）',
                  image: '/images/ch03/3b-r4-q4.png', imageAlt: 'Giờ học tiếng Nhật',
                  canonicalAnswer: 'A：日本語[にほんご]の 授業[じゅぎょう]は どうですか。B：難[むずか]しいですが、面白[おもしろ]いです。',
                  translationVi: 'Gợi ý: A: Giờ học tiếng Nhật thế nào? / B: Khó nhưng thú vị.',
                  translationSource: 'assistant',
                },
              ],
            },
          ],
        },
      ],

      basicExercises: [
        {
          id: 'ch03-3b-b1',
          titleJa: '基本練習 ❶',
          titleVi: 'Luyện tập căn bản 1 — Nối câu',
          type: 'matching',
          instructionVi: 'Nối các câu tiếng Việt có nghĩa tương ứng với câu tiếng Nhật dưới đây.',
          questions: [
            {
              id: 'ch03-3b-b1-q1',
              numberLabel: '①–⑤',
              matchingPairs: [
                { id: '1', leftJa: '① この 店[みせ]の 料理[りょうり]は 安[やす]いですが、あまり おいしくないです。', rightId: 'B', rightJa: 'B. Đồ ăn của nhà hàng này rẻ nhưng không ngon lắm.' },
                { id: '2', leftJa: '② あの 店[みせ]の 店員[てんいん]は 親切[しんせつ]で 丁寧[ていねい]ですよ。', rightId: 'A', rightJa: 'A. Nhân viên của quán kia thân thiện, lịch sự đấy.' },
                { id: '3', leftJa: '③ 私[わたし]の 友達[ともだち]は 頭[あたま]が よくて ハンサムです。', rightId: 'D', rightJa: 'D. Bạn của tôi thông minh và đẹp trai.' },
                { id: '4', leftJa: '④ 一人暮[ひとりぐ]らしは 楽[たの]しいですが、ちょっと 寂[さび]しいです。', rightId: 'E', rightJa: 'E. Sống một mình vui nhưng hơi cô đơn một chút.' },
                { id: '5', leftJa: '⑤ この レストランは 静[しず]かで きれいですね。', rightId: 'C', rightJa: 'C. Nhà hàng này yên tĩnh và đẹp nhỉ.' },
              ],
              canonicalAnswer: '①-B, ②-A, ③-D, ④-E, ⑤-C',
              translationVi: '① Đồ ăn của nhà hàng này rẻ nhưng không ngon lắm. / ② Nhân viên của quán kia thân thiện, lịch sự đấy. / ③ Bạn của tôi thông minh và đẹp trai. / ④ Sống một mình vui nhưng hơi cô đơn một chút. / ⑤ Nhà hàng này yên tĩnh và đẹp nhỉ.',
              translationSource: 'book',
            },
          ],
        },
        {
          id: 'ch03-3b-b2',
          titleJa: '基本練習 ❷',
          titleVi: 'Luyện tập căn bản 2 — Nghe chọn câu đúng',
          type: 'multiple_choice',
          instructionVi: 'Nghe và chọn câu tiếng Nhật (A hoặc B) có nghĩa tương ứng với câu tiếng Việt.',
          audioId: '3-11',
          questions: [
            {
              id: 'ch03-3b-b2-q1', numberLabel: '①', promptVi: 'Xe ô tô của anh Tanaka mới và đẹp.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'A', acceptedAnswers: ['A'],
              translationVi: 'A: 田中さんの 車は、新しくて きれいです。(Xe ô tô của anh Tanaka mới và đẹp.)', translationSource: 'book',
              scriptJa: 'A: 田中[たなか]さんの 車[くるま]は、新[あたら]しくて きれいです。 ／ B: 田中[たなか]さんの 車[くるま]は、古[ふる]いですが、きれいです。',
              scriptVi: 'A: Xe ô tô của anh Tanaka mới và đẹp. / B: Xe ô tô của anh Tanaka cũ nhưng đẹp.',
            },
            {
              id: 'ch03-3b-b2-q2', numberLabel: '②', promptVi: 'Mai rất đáng yêu và tốt bụng.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'A', acceptedAnswers: ['A'],
              translationVi: 'A: マイさんは とても かわいくて、親切です。(Mai rất đáng yêu và tốt bụng.)', translationSource: 'book',
              scriptJa: 'A: マイさんは とても かわいくて、親切[しんせつ]です。 ／ B: マイさんは かわいくて、すてきです。',
              scriptVi: 'A: Mai rất đáng yêu và tốt bụng. / B: Mai đáng yêu và xinh đẹp.',
            },
            {
              id: 'ch03-3b-b2-q3', numberLabel: '③', promptVi: 'Công việc bận nhưng vui.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'B', acceptedAnswers: ['B'],
              translationVi: 'B: 仕事は 忙しいですが、楽しいです。(Công việc bận nhưng vui.)', translationSource: 'book',
              scriptJa: 'A: 仕事[しごと]は 忙[いそが]しくて、大変[たいへん]です。 ／ B: 仕事[しごと]は 忙[いそが]しいですが、楽[たの]しいです。',
              scriptVi: 'A: Công việc bận và vất vả. / B: Công việc bận nhưng vui.',
            },
            {
              id: 'ch03-3b-b2-q4', numberLabel: '④', promptVi: 'Kim từ điển tiện lợi nhưng đắt.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'A', acceptedAnswers: ['A'],
              translationVi: 'A: 電子辞書は、便利ですが、高いです。(Kim từ điển tiện lợi nhưng đắt.)', translationSource: 'book',
              scriptJa: 'A: 電子辞書[でんしじしょ]は、便利[べんり]ですが、高[たか]いです。 ／ B: 電子辞書[でんしじしょ]は、便利[べんり]で いいです。',
              scriptVi: 'A: Kim từ điển tiện lợi nhưng đắt. / B: Kim từ điển tiện lợi và tốt.',
            },
            {
              id: 'ch03-3b-b2-q5', numberLabel: '⑤', promptVi: 'Chiếc túi này đẹp nhưng hơi đắt nhỉ.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'B', acceptedAnswers: ['B'],
              translationVi: 'B: この かばんは 素敵ですが、ちょっと 高いですね。(Chiếc túi này đẹp nhưng hơi đắt nhỉ.)', translationSource: 'book',
              scriptJa: 'A: この かばんは 素敵[すてき]ですが、あまり 高[たか]くないですね。 ／ B: この かばんは 素敵[すてき]ですが、ちょっと 高[たか]いですね。',
              scriptVi: 'A: Chiếc túi này đẹp nhưng không đắt lắm nhỉ. / B: Chiếc túi này đẹp nhưng hơi đắt nhỉ.',
            },
          ],
        },
        {
          id: 'ch03-3b-b3',
          titleJa: '基本練習 ❸',
          titleVi: 'Luyện tập căn bản 3 — Sắp xếp từ',
          type: 'text_input',
          instructionVi: 'Sắp xếp các từ dưới đây thành các câu tiếng Nhật hoàn chỉnh.',
          questions: [
            { id: 'ch03-3b-b3-q1', numberLabel: '①', promptJa: '素敵[すてき] / 店[みせ] / この / ね / は / きれいです / で', canonicalAnswer: 'この 店[みせ]は 素敵[すてき]で きれいですね。', acceptedAnswers: ['このみせはすてきできれいですね', 'この店は素敵できれいですね'], translationVi: 'Quán này đẹp và sạch sẽ nhỉ.', translationSource: 'assistant' },
            { id: 'ch03-3b-b3-q2', numberLabel: '②', promptJa: '生活[せいかつ] / どう / 日本[にほん] / は / か / です / の', canonicalAnswer: '日本[にほん]の 生活[せいかつ]は どうですか。', acceptedAnswers: ['にほんのせいかつはどうですか', '日本の生活はどうですか'], translationVi: 'Cuộc sống ở Nhật thế nào?', translationSource: 'assistant' },
            { id: 'ch03-3b-b3-q3', numberLabel: '③', promptJa: '難[むずか]しい / 面白[おもしろ]い / 日本語[にほんご] / です / です / が / は', canonicalAnswer: '日本語[にほんご]は 難[むずか]しいですが 面白[おもしろ]いです。', acceptedAnswers: ['日本語は難しいですが面白いです', '日本語は面白いですが難しいです', 'にほんごはむずかしいですがおもしろいです', 'にほんごはおもしろいですがむずかしいです'], translationVi: 'Tiếng Nhật khó nhưng thú vị.', translationSource: 'assistant' },
            { id: 'ch03-3b-b3-q4', numberLabel: '④', promptJa: '車[くるま] / 大[おお]きい / 新[あたら]しくて / 私[わたし] / は / の / です', canonicalAnswer: '私[わたし]の 車[くるま]は 新[あたら]しくて 大[おお]きいです。', acceptedAnswers: ['わたしのくるまはあたらしくておおきいです', '私の車は新しくて大きいです'], translationVi: 'Xe ô tô của tôi mới và to.', translationSource: 'assistant' },
            { id: 'ch03-3b-b3-q5', numberLabel: '⑤', promptJa: '小[ちい]さいです / 静[しず]かで / きれいです / 町[まち] / この / が / は', canonicalAnswer: 'この 町[まち]は 小[ちい]さいですが、静[しず]かで きれいです。', acceptedAnswers: ['このまちはちいさいですがしずかできれいです', 'この町は小さいですが、静かできれいです'], translationVi: 'Thị trấn này nhỏ nhưng yên tĩnh và đẹp.', translationSource: 'assistant' },
          ],
        },
      ],
    },

    // =========================================================================
    // PHẦN 3C — いい 町ですね。
    // =========================================================================
    {
      id: 'ch03-c',
      partLetter: 'C',
      code: '3C',
      titleJa: 'C - いい 町[まち]ですね。',
      titleVi: 'Phần C — Tính từ thì quá khứ & tính từ bổ nghĩa danh từ',
      goalsVi: [
        'Có thể nói về đặc điểm, đặc trưng, tính chất của sự vật, sự việc trong quá khứ.',
        'Có thể đưa ra nhận xét, đánh giá về một sự vật, sự việc.',
      ],
      keyPatterns: [
        { ja: '⑩（N は）Aい かったです ／（N は）Aい くなかったです', vi: 'N đã/ đã không (có tính chất) Aい' },
        { ja: '⑪（N は）Aな でした ／（N は）Aな じゃなかったです', vi: 'N đã/ đã không (có tính chất) Aな' },
        { ja: '⑫ Aい / Aな N です ／（？）どんな N ですか', vi: 'N (mà) Aい / Aな ｜ N như thế nào?' },
      ],
      vocab: {
        audioId: '3-12',
        words: [
          { id: 'ch03-c-w01', wordJa: '肉[にく]', readingKana: 'にく', pitch: p('に', 0, 'く', 1), meaningVi: 'thịt', noteVi: '(N)' },
          { id: 'ch03-c-w02', wordJa: '所[ところ]', readingKana: 'ところ', pitch: p('と', 0, 'ころ', 1), meaningVi: 'nơi, chỗ', noteVi: '(N)' },
          { id: 'ch03-c-w03', wordJa: 'バーベキュー', readingKana: 'バーベキュー', pitch: p('バ', 0, 'ーベ', 1, 'キュー', 0), meaningVi: 'nướng thịt ngoài trời/ nướng BBQ', noteVi: '(N)' },
          { id: 'ch03-c-w04', wordJa: 'バーベキュー場[じょう]', readingKana: 'バーベキューじょう', pitch: p('バ', 0, 'ーベキュージょう', 1).map((s) => ({ ...s, text: s.text.replace('ジ', 'じ') })), meaningVi: 'khu vực nướng BBQ', noteVi: '(N)' },
          { id: 'ch03-c-w05', wordJa: 'パーティー', readingKana: 'パーティー', pitch: p('パ', 1, 'ーティー', 0), meaningVi: 'bữa tiệc', noteVi: '(N)' },
          { id: 'ch03-c-w06', wordJa: 'テスト', readingKana: 'テスト', pitch: p('テ', 1, 'スト', 0), meaningVi: 'bài kiểm tra', noteVi: '(N)' },
          { id: 'ch03-c-w07', wordJa: '残念[ざんねん]', readingKana: 'ざんねん', pitch: p('ざ', 0, 'んね', 1, 'ん', 0), meaningVi: 'tiếc, đáng tiếc', noteVi: '(Aな)' },
          { id: 'ch03-c-w08', wordJa: 'どんな', readingKana: 'どんな', pitch: p('ど', 1, 'んな', 0), meaningVi: '～ như thế nào', noteVi: 'luôn đứng trước danh từ' },
        ],
        expressions: [
          { id: 'ch03-c-e01', wordJa: 'そういえば', readingKana: 'そういえば', pitch: p('そ', 0, 'ういえ', 1, 'ば', 0), meaningVi: 'nói mới nhớ' },
        ],
      },

      grammarPoints: [
        // --- GP 10 ---
        {
          id: 'ch03-gp10',
          number: '⑩',
          pattern: '（N は）Aい かったです ／（N は）Aい くなかったです',
          meaningVi: 'N đã/ đã không (có tính chất, đặc điểm) Aい',
          situationVi: 'Tình huống 8: Mai và Yamada đang nói chuyện về buổi nướng thịt ngoài trời hôm qua.',
          dialogueImage: '/images/ch03/3c-gp10-dialogue.png',
          dialogueImageAlt: 'Tình huống 8: Yamada hỏi Mai về buổi tiệc nướng BBQ hôm qua',
          audioId: '3-13',
          dialogueLines: [
            { speaker: '山田', textJa: 'そういえば、昨日[きのう]の バーベキューは どうでしたか。', translationVi: 'Nói mới nhớ, buổi tiệc nướng hôm qua thế nào?' },
            { speaker: 'マイ', textJa: '楽[たの]しかったです。でも、肉[にく]は あまり おいしくなかったです。', translationVi: 'Vui lắm. Nhưng mà thịt không ngon lắm.' },
            { speaker: 'マイ', textJa: 'それに、バーベキュー場[じょう]も、あまり きれいじゃなかったです。', translationVi: 'Hơn nữa khu vực nướng BBQ cũng không sạch đẹp lắm.' },
            { speaker: '山田', textJa: 'そうですか。ちょっと 残念[ざんねん]でしたね。', translationVi: 'Vậy à. Hơi đáng tiếc nhỉ.' },
          ],
          explanationVi: [
            'Mẫu câu khẳng định và phủ định có vị ngữ là tính từ đuôi 「い」 ở thì Quá khứ.',
            'Khẳng định quá khứ: Aい bỏ い + かった (多い → 多かった, 楽しい → 楽しかった, *いい → よかった).',
            'Phủ định quá khứ: Aい くない bỏ い + かった (多くない → 多くなかった, 楽しくない → 楽しくなかった, よくない → よくなかった).',
          ],
          examples: [
            { ja: 'バーベキューは 楽[たの]しかったです。', vi: 'Bữa tiệc nướng đã rất vui.' },
            { ja: '昨日[きのう]は 忙[いそが]しくなかったです。', vi: 'Hôm qua tôi đã không bận.' },
          ],
          exercises: [
            {
              id: 'ch03-3c-r1',
              titleJa: '練習❶',
              titleVi: 'Luyện tập 1 — Chia 4 dạng của tính từ Aい',
              type: 'fill_blank',
              instructionVi: 'Chia tính từ về 4 dạng (Hiện tại KĐ, Quá khứ KĐ, Hiện tại PĐ, Quá khứ PĐ) theo mẫu.',
              example: {
                promptJa: '楽[たの]しい',
                answerJa: '楽[たの]しいです、楽[たの]しかったです、楽[たの]しくないです、楽[たの]しくなかったです',
                translationVi: 'vui / đã vui / không vui / đã không vui',
              },
              questions: [
                { id: 'ch03-3c-r1-q1', numberLabel: '①', promptJa: '高[たか]い', blankHints: ['Hiện tại KĐ', 'Quá khứ KĐ', 'Hiện tại PĐ', 'Quá khứ PĐ'], canonicalAnswer: '高[たか]いです、高[たか]かったです、高[たか]くないです、高[たか]くなかったです', acceptedAnswers: ['高いです、高かったです、高くないです、高くなかったです', 'たかいです、たかかったです、たかくないです、たかくなかったです'], translationVi: 'đắt / đã đắt / không đắt / đã không đắt', translationSource: 'assistant' },
                { id: 'ch03-3c-r1-q2', numberLabel: '②', promptJa: '広[ひろ]い', blankHints: ['Hiện tại KĐ', 'Quá khứ KĐ', 'Hiện tại PĐ', 'Quá khứ PĐ'], canonicalAnswer: '広[ひろ]いです、広[ひろ]かったです、広[ひろ]くないです、広[ひろ]くなかったです', acceptedAnswers: ['広いです、広かったです、広くないです、広くなかったです', 'ひろいです、ひろかったです、ひろくないです、ひろくなかったです'], translationVi: 'rộng / đã rộng / không rộng / đã không rộng', translationSource: 'assistant' },
                { id: 'ch03-3c-r1-q3', numberLabel: '③', promptJa: '寒[さむ]い', blankHints: ['Hiện tại KĐ', 'Quá khứ KĐ', 'Hiện tại PĐ', 'Quá khứ PĐ'], canonicalAnswer: '寒[さむ]いです、寒[さむ]かったです、寒[さむ]くないです、寒[さむ]くなかったです', acceptedAnswers: ['寒いです、寒かったです、寒くないです、寒くなかったです', 'さむいです、さむかったです、さむくないです、さむくなかったです'], translationVi: 'lạnh / đã lạnh / không lạnh / đã không lạnh', translationSource: 'assistant' },
                { id: 'ch03-3c-r1-q4', numberLabel: '④', promptJa: '安[やす]い', blankHints: ['Hiện tại KĐ', 'Quá khứ KĐ', 'Hiện tại PĐ', 'Quá khứ PĐ'], canonicalAnswer: '安[やす]いです、安[やす]かったです、安[やす]くないです、安[やす]くなかったです', acceptedAnswers: ['安いです、安かったです、安くないです、安くなかったです', 'やすいです、やすかったです、やすくないです、やすくなかったです'], translationVi: 'rẻ / đã rẻ / không rẻ / đã không rẻ', translationSource: 'assistant' },
                { id: 'ch03-3c-r1-q5', numberLabel: '⑤', promptJa: '難[むずか]しい', blankHints: ['Hiện tại KĐ', 'Quá khứ KĐ', 'Hiện tại PĐ', 'Quá khứ PĐ'], canonicalAnswer: '難[むずか]しいです、難[むずか]しかったです、難[むずか]しくないです、難[むずか]しくなかったです', acceptedAnswers: ['難しいです、難しかったです、難しくないです、難しくなかったです', 'むずかしいです、むずかしかったです、むずかしくないです、むずかしくなかったです'], translationVi: 'khó / đã khó / không khó / đã không khó', translationSource: 'assistant' },
                { id: 'ch03-3c-r1-q6', numberLabel: '⑥', promptJa: '人[ひと]が 多[おお]い', blankHints: ['Hiện tại KĐ', 'Quá khứ KĐ', 'Hiện tại PĐ', 'Quá khứ PĐ'], canonicalAnswer: '人[ひと]が 多[おお]いです、人[ひと]が 多[おお]かったです、人[ひと]が 多[おお]くないです、人[ひと]が 多[おお]くなかったです', acceptedAnswers: ['人が多いです、人が多かったです、人が多くないです、人が多くなかったです', 'ひとがおおいです、ひとがおおかったです、ひとがおおくないです、ひとがおおくなかったです'], translationVi: 'đông người / đã đông người / không đông người / đã không đông người', translationSource: 'assistant' },
              ],
            },
          ],
        },

        // --- GP 11 ---
        {
          id: 'ch03-gp11',
          number: '⑪',
          pattern: '（N は）Aな でした ／（N は）Aな じゃなかったです',
          meaningVi: 'N đã/ đã không (có tính chất, đặc điểm) Aな',
          explanationVi: [
            'Mẫu câu khẳng định và phủ định có vị ngữ là tính từ đuôi 「な」 ở thì Quá khứ.',
            'Câu khẳng định và phủ định trong quá khứ của tính từ đuôi 「な」 hoàn toàn tương tự danh từ: Aなです → Aなでした; Aなじゃないです → Aなじゃなかったです.',
          ],
          examples: [
            { ja: '昨日[きのう]の パーティーは にぎやかでした。', vi: 'Bữa tiệc hôm qua (đã) rất huyên náo.' },
            { ja: 'この 町[まち]は 昔[むかし] 便利[べんり]じゃなかったです。', vi: 'Thị trấn này ngày xưa không thuận tiện.' },
          ],
          exercises: [
            {
              id: 'ch03-3c-r2',
              titleJa: '練習❷',
              titleVi: 'Luyện tập 2 — Đổi câu sang thì quá khứ',
              type: 'text_input',
              instructionVi: 'Đổi những câu sau về thì quá khứ.',
              example: { promptJa: 'パーティーは 楽[たの]しいです。／ 東京[とうきょう]は 静[しず]かじゃないです。', answerJa: 'パーティーは 楽[たの]しかったです。／ 東京[とうきょう]は 静[しず]かじゃなかったです。', translationVi: 'Bữa tiệc đã vui. / Tokyo đã không yên tĩnh.' },
              questions: [
                { id: 'ch03-3c-r2-q1', numberLabel: '①', promptJa: '日本[にほん]は 寒[さむ]いです。', canonicalAnswer: '日本[にほん]は 寒[さむ]かったです。', acceptedAnswers: ['にほんはさむかったです', '日本は寒かったです'], translationVi: 'Nhật Bản đã lạnh.', translationSource: 'assistant' },
                { id: 'ch03-3c-r2-q2', numberLabel: '②', promptJa: 'パーティーは にぎやかです。', canonicalAnswer: 'パーティーは にぎやかでした。', acceptedAnswers: ['パーティーはにぎやかでした'], translationVi: 'Bữa tiệc đã náo nhiệt.', translationSource: 'assistant' },
                { id: 'ch03-3c-r2-q3', numberLabel: '③', promptJa: 'テストは 簡単[かんたん]です。', canonicalAnswer: 'テストは 簡単[かんたん]でした。', acceptedAnswers: ['テストはかんたんでした', 'テストは簡単でした'], translationVi: 'Bài kiểm tra đã đơn giản.', translationSource: 'assistant' },
                { id: 'ch03-3c-r2-q4', numberLabel: '④', promptJa: '先生[せんせい]は 元気[げんき]じゃないです。', canonicalAnswer: '先生[せんせい]は 元気[げんき]じゃなかったです。', acceptedAnswers: ['せんせいはげんきじゃなかったです', '先生は元気じゃなかったです'], translationVi: 'Thầy/ cô giáo đã không khỏe.', translationSource: 'assistant' },
                { id: 'ch03-3c-r2-q5', numberLabel: '⑤', promptJa: 'ミンさんは ハンサムです。', canonicalAnswer: 'ミンさんは ハンサムでした。', acceptedAnswers: ['ミンさんはハンサムでした'], translationVi: 'Minh đã đẹp trai.', translationSource: 'assistant' },
                { id: 'ch03-3c-r2-q6', numberLabel: '⑥', promptJa: '授業[じゅぎょう]は 難[むずか]しいです。', canonicalAnswer: '授業[じゅぎょう]は 難[むずか]しかったです。', acceptedAnswers: ['じゅぎょうはむずかしかったです', '授業は難しかったです'], translationVi: 'Giờ học đã khó.', translationSource: 'assistant' },
                { id: 'ch03-3c-r2-q7', numberLabel: '⑦', promptJa: '一人暮[ひとりぐ]らしは 寂[さび]しくないです。', canonicalAnswer: '一人暮[ひとりぐ]らしは 寂[さび]しくなかったです。', acceptedAnswers: ['ひとりぐらしはさびしくなかったです', '一人暮らしは寂しくなかったです'], translationVi: 'Sống một mình đã không cô đơn.', translationSource: 'assistant' },
                { id: 'ch03-3c-r2-q8', numberLabel: '⑧', promptJa: 'バーベキューは 楽[たの]しくないです。', canonicalAnswer: 'バーベキューは 楽[たの]しくなかったです。', acceptedAnswers: ['バーベキューはたのしくなかったです', 'バーベキューは楽しくなかったです'], translationVi: 'Buổi tiệc nướng đã không vui.', translationSource: 'assistant' },
              ],
            },
            {
              id: 'ch03-3c-r3',
              titleJa: '練習❸',
              titleVi: 'Luyện tập 3 — Hội thoại thì quá khứ',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý, hoàn thành các đoạn hội thoại sau với thì Quá khứ.',
              example: { promptJa: 'A：バーベキュー・にぎやか ／ B：はい', answerJa: 'A：バーベキューは にぎやかでしたか。B：はい、にぎやかでした。', translationVi: 'A: Tiệc nướng có náo nhiệt không? / B: Có, đã náo nhiệt.' },
              questions: [
                { id: 'ch03-3c-r3-q1', numberLabel: '①', promptJa: 'A：パーティー・楽[たの]しい ／ B：はい', canonicalAnswer: 'A：パーティーは 楽[たの]しかったですか。B：はい、楽[たの]しかったです。', acceptedAnswers: ['パーティーは楽しかったですか。はい、楽しかったです', 'パーティーはたのしかったですか。はい、たのしかったです'], translationVi: 'A: Bữa tiệc đã vui chứ? / B: Vâng, đã vui.', translationSource: 'assistant' },
                { id: 'ch03-3c-r3-q2', numberLabel: '②', promptJa: 'A：ハノイ・人[ひと]が 多[おお]い ／ B：はい', promptVi: '(A hỏi B - người từng đi du lịch Hà Nội)', canonicalAnswer: 'A：ハノイは 人[ひと]が 多[おお]かったですか。B：はい、人[ひと]が 多[おお]かったです。', acceptedAnswers: ['ハノイは人が多かったですか。はい、人が多かったです', 'ハノイはひとがおおかったですか。はい、ひとがおおかったです'], translationVi: 'A: Hà Nội có đông người không? / B: Có, đông người lắm.', translationSource: 'assistant' },
                { id: 'ch03-3c-r3-q3', numberLabel: '③', promptJa: 'A：昨日[きのう]・暇[ひま] ／ B：いいえ・あまり', canonicalAnswer: 'A：昨日[きのう]は 暇[ひま]でしたか。B：いいえ、あまり 暇[ひま]じゃなかったです。', acceptedAnswers: ['昨日は暇でしたか。いいえ、あまり暇じゃなかったです', 'きのうはひまでしたか。いいえ、あまりひまじゃなかったです'], translationVi: 'A: Hôm qua bạn có rảnh không? / B: Không, không rảnh lắm.', translationSource: 'assistant' },
                { id: 'ch03-3c-r3-q4', numberLabel: '④', promptJa: 'A：一人暮[ひとりぐ]らし・大変[たいへん] ／ B：はい・とても', canonicalAnswer: 'A：一人暮[ひとりぐ]らしは 大変[たいへん]でしたか。B：はい、とても 大変[たいへん]でした。', acceptedAnswers: ['一人暮らしは大変でしたか。はい、とても大変でした', 'ひとりぐらしはたいへんでしたか。はい、とてもたいへんでした'], translationVi: 'A: Sống một mình có vất vả không? / B: Có, đã rất vất vả.', translationSource: 'assistant' },
                { id: 'ch03-3c-r3-q5', numberLabel: '⑤', promptJa: 'A：テスト・簡単[かんたん] ／ B：いいえ・全然[ぜんぜん]', canonicalAnswer: 'A：テストは 簡単[かんたん]でしたか。B：いいえ、全然[ぜんぜん] 簡単[かんたん]じゃなかったです。', acceptedAnswers: ['テストは簡単でしたか。いいえ、全然簡単じゃなかったです', 'テストはかんたんでしたか。いいえ、ぜんぜんかんたんじゃなかったです'], translationVi: 'A: Bài kiểm tra có đơn giản không? / B: Không, hoàn toàn không đơn giản chút nào.', translationSource: 'assistant' },
                { id: 'ch03-3c-r3-q6', numberLabel: '⑥', promptJa: 'A：あの 店[みせ]の ラーメン・おいしい ／ B：はい・まあまあ', canonicalAnswer: 'A：あの 店[みせ]の ラーメンは おいしかったですか。B：はい、まあまあ おいしかったです。', acceptedAnswers: ['あの店のラーメンはおいしかったですか。はい、まあまあおいしかったです', 'あのみせのラーメンはおいしかったですか。はい、まあまあおいしかったです'], translationVi: 'A: Mì ramen ở quán kia có ngon không? / B: Có, ngon tàm tạm.', translationSource: 'assistant' },
                { id: 'ch03-3c-r3-q7', numberLabel: '⑦', promptJa: 'A：東京[とうきょう]の 駅[えき]・複雑[ふくざつ] ／ B：いいえ・あまり', promptVi: '(A hỏi B - 1 người Việt Nam từng đến nhà ga Tokyo)', canonicalAnswer: 'A：東京[とうきょう]の 駅[えき]は 複雑[ふくざつ]でしたか。B：いいえ、あまり 複雑[ふくざつ]じゃなかったです。', acceptedAnswers: ['東京の駅は複雑でしたか。いいえ、あまり複雑じゃなかったです', 'とうきょうのえきはふくざつでしたか。いいえ、あまりふくざつじゃなかったです'], translationVi: 'A: Nhà ga Tokyo có phức tạp không? / B: Không, không phức tạp lắm.', translationSource: 'assistant' },
              ],
            },
          ],
        },

        // --- GP 12 ---
        {
          id: 'ch03-gp12',
          number: '⑫',
          pattern: 'Aい / Aな N です ／（？）どんな N ですか',
          meaningVi: 'N (mà) Aい / Aな ｜ (?) N như thế nào?',
          situationVi: 'Tình huống 9: Yamada và Mai đang nói chuyện với nhau.',
          dialogueImage: '/images/ch03/3c-gp12-dialogue.png',
          dialogueImageAlt: 'Tình huống 9: Yamada hỏi Mai về thành phố Hồ Chí Minh',
          audioId: '3-14',
          dialogueLines: [
            { speaker: '山田', textJa: 'この 町[まち]は きれいですね。', translationVi: 'Thành phố này đẹp nhỉ.' },
            { speaker: 'マイ', textJa: '本当[ほんとう]に。いい 町[まち]ですね。', translationVi: 'Thật sự đấy. Là một thành phố đẹp nhỉ.' },
            { speaker: '山田', textJa: 'マイさんは ホーチミンの 人[ひと]ですよね。ホーチミンは どんな 所[ところ]ですか。', translationVi: 'Mai là người TP. Hồ Chí Minh đúng không nhỉ? TP. Hồ Chí Minh là nơi như thế nào?' },
            { speaker: 'マイ', textJa: '便利[べんり]で にぎやかな 町[まち]ですよ。', translationVi: 'Là một thành phố tiện lợi và náo nhiệt đấy.' },
          ],
          explanationVi: [
            'Tính từ bổ nghĩa cho danh từ sẽ được thêm vào đằng trước để tạo thành cụm danh từ (ví dụ: いい人: Người tốt; にぎやかな町: Thành phố náo nhiệt).',
            'Khi muốn hỏi về đặc trưng, tính chất của danh từ, ta dùng câu hỏi: 「どんな + N ですか。」.',
            'Trong quá khứ: 「どんな + N でしたか。」 → 「Aい / Aな N でした。」 hoặc 「Aい / Aな」 ở dạng quá khứ.',
          ],
          examples: [
            { ja: 'A：田中[たなか]さんは どんな 人[ひと]ですか。 ／ B：ハンサムな 人[ひと]です。', vi: 'A: Anh Tanaka là người như thế nào? / B: (Anh ấy) Là một người đẹp trai.' },
            { ja: 'A：Bさんの 部屋[へや]は どんな 部屋[へや]ですか。 ／ B：広[ひろ]くて 明[あか]るい 部屋[へや]です。', vi: 'A: Phòng của B là phòng như thế nào? / B: (Phòng của tôi) Là một căn phòng rộng rãi và sáng sủa.' },
            { ja: 'A：東京[とうきょう]は どんな 町[まち]でしたか。 ／ B：大[おお]きくて にぎやかな 町[まち]でした。/ 大[おお]きくて にぎやかでした。', vi: 'A: Tokyo đã là một thành phố như thế nào? / B: Nó đã là một thành phố lớn và nhộn nhịp. / Nó lớn và nhộn nhịp.' },
          ],
          notesVi: [
            'Lưu ý: 「どう」 có thể kết hợp trực tiếp với 「ですか／でしたか」, còn sau 「どんな」 luôn phải kết hợp cùng một danh từ.',
          ],
          exercises: [
            {
              id: 'ch03-3c-r4',
              titleJa: '練習❹',
              titleVi: 'Luyện tập 4 — Tính từ bổ nghĩa danh từ',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý dưới đây và đặt câu thích hợp.',
              example: {
                promptJa: '1. 親切[しんせつ]・人[ひと] ／ 2. 親切[しんせつ]・頭[あたま]が いい・人[ひと] ／ 3. 不便[ふべん]・静[しず]か・町[まち]（昔[むかし]）',
                answerJa: '1. 親切[しんせつ]な 人[ひと]です。／ 2. 親切[しんせつ]で 頭[あたま]がいい 人[ひと]です。／ 3. 不便[ふべん]ですが 静[しず]かな 町[まち]でした。',
                translationVi: '1. Là người tốt bụng. / 2. Là người tốt bụng và thông minh. / 3. Đã là thị trấn bất tiện nhưng yên tĩnh.',
              },
              questions: [
                { id: 'ch03-3c-r4-q1', numberLabel: '①', promptJa: '素敵[すてき]・人[ひと]', canonicalAnswer: '素敵[すてき]な 人[ひと]です。', acceptedAnswers: ['すてきなひとです', '素敵な人です'], translationVi: 'Là người tuyệt vời/ trang nhã.', translationSource: 'assistant' },
                { id: 'ch03-3c-r4-q2', numberLabel: '②', promptJa: 'にぎやか・ところ（昔[むかし]）', canonicalAnswer: 'にぎやかな ところでした。', acceptedAnswers: ['にぎやかなところでした', 'にぎやかな所でした'], translationVi: 'Đã là một nơi náo nhiệt.', translationSource: 'assistant' },
                { id: 'ch03-3c-r4-q3', numberLabel: '③', promptJa: '人[ひと]が 多[おお]い・便利[べんり]・町[まち]（昔[むかし]）', canonicalAnswer: '人[ひと]が 多[おお]くて 便利[べんり]な 町[まち]でした。', acceptedAnswers: ['ひとがおおくてべんりなまちでした', '人が多くて便利な町でした'], translationVi: 'Đã là thành phố đông người và tiện lợi.', translationSource: 'assistant' },
                { id: 'ch03-3c-r4-q4', numberLabel: '④', promptJa: '難[むずか]しい・面白[おもしろ]い・本[ほん]', canonicalAnswer: '難[むずか]しいですが、面白[おもしろ]い 本[ほん]です。', acceptedAnswers: ['むずかしいですがおもしろいほんです', '難しいですが、面白い本です'], translationVi: 'Là quyển sách khó nhưng thú vị.', translationSource: 'assistant' },
                { id: 'ch03-3c-r4-q5', numberLabel: '⑤', promptJa: 'ハンサム・面白[おもしろ]い・人[ひと]', canonicalAnswer: 'ハンサムで 面白[おもしろ]い 人[ひと]です。', acceptedAnswers: ['ハンサムでおもしろいひとです', 'ハンサムで面白い人です'], translationVi: 'Là người đẹp trai và thú vị.', translationSource: 'assistant' },
                { id: 'ch03-3c-r4-q6', numberLabel: '⑥', promptJa: '元気[げんき]・明[あか]るい・人[ひと]', canonicalAnswer: '元気[げんき]で 明[あか]るい 人[ひと]です。', acceptedAnswers: ['げんきであかるいひとです', '元気で明るい人です'], translationVi: 'Là người khỏe mạnh và tươi sáng/ lạc quan.', translationSource: 'assistant' },
              ],
            },
            {
              id: 'ch03-3c-r5',
              titleJa: '練習❺ (①–③)',
              titleVi: 'Luyện tập 5 (Câu 1–3) — Hội thoại với どんな N',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý và hoàn thành các đoạn hội thoại dưới đây.',
              example: { promptJa: 'A：田中[たなか]さん・人[ひと] ／ B：親切[しんせつ]・頭[あたま]が いい', answerJa: 'A：田中[たなか]さんは どんな 人[ひと]ですか。B：親切[しんせつ]で 頭[あたま]がいい 人[ひと]です。', translationVi: 'A: Anh Tanaka là người như thế nào? / B: Là người tốt bụng và thông minh.' },
              questions: [
                { id: 'ch03-3c-r5-q1', numberLabel: '①', promptJa: 'A：マイさん・人[ひと] ／ B：明[あか]るい', canonicalAnswer: 'A：マイさんは どんな 人[ひと]ですか。B：明[あか]るい 人[ひと]です。', acceptedAnswers: ['マイさんはどんな人ですか。明るい人です', 'マイさんはどんなひとですか。あかるいひとです'], translationVi: 'A: Chị Mai là người như thế nào? / B: Là người tươi sáng, lạc quan.', translationSource: 'assistant' },
                { id: 'ch03-3c-r5-q2', numberLabel: '②', promptJa: 'A：ハノイ・所[ところ] ／ B：にぎやか', canonicalAnswer: 'A：ハノイは どんな 所[ところ]ですか。B：にぎやかな 所[ところ]です。', acceptedAnswers: ['ハノイはどんな所ですか。にぎやかな所です', 'ハノイはどんなところですか。にぎやかなところです'], translationVi: 'A: Hà Nội là nơi như thế nào? / B: Là một nơi náo nhiệt.', translationSource: 'assistant' },
                { id: 'ch03-3c-r5-q3', numberLabel: '③', promptJa: 'A：ホイアン・町[まち] ／ B：古[ふる]い・有名[ゆうめい]', canonicalAnswer: 'A：ホイアンは どんな 町[まち]ですか。B：古[ふる]くて 有名[ゆうめい]な 町[まち]です。', acceptedAnswers: ['ホイアンはどんな町ですか。古くて有名な町です', 'ホイアンはどんなまちですか。ふるくてゆうめいなまちです'], translationVi: 'A: Hội An là thị trấn như thế nào? / B: Là một thị trấn cổ và nổi tiếng.', translationSource: 'assistant' },
              ],
            },
            {
              id: 'ch03-3c-r5-free',
              titleJa: '練習❺ (④–⑥ Trả lời tự do)',
              titleVi: 'Luyện tập 5 (Câu 4–6 — Tự trả lời)',
              type: 'open_note',
              instructionVi: 'Đặt câu hỏi với 「どんな N ですか」 và tự trả lời theo ý bạn.',
              questions: [
                { id: 'ch03-3c-r5-q4', numberLabel: '④', promptJa: 'A：ダナン・所[ところ] ／ B：（Trả lời tự do）', canonicalAnswer: 'A：ダナンは どんな 所[ところ]ですか。B：きれいで にぎやかな 所[ところ]です。', translationVi: 'Gợi ý: A: Đà Nẵng là nơi như thế nào? / B: Là nơi đẹp và náo nhiệt.', translationSource: 'assistant' },
                { id: 'ch03-3c-r5-q5', numberLabel: '⑤', promptJa: 'A：先生[せんせい]・人[ひと] ／ B：（Trả lời tự do）', canonicalAnswer: 'A：先生[せんせい]は どんな 人[ひと]ですか。B：親切[しんせつ]で 面白[おもしろ]い 人[ひと]です。', translationVi: 'Gợi ý: A: Thầy/ cô giáo là người như thế nào? / B: Là người tốt bụng và thú vị.', translationSource: 'assistant' },
                { id: 'ch03-3c-r5-q6', numberLabel: '⑥', promptJa: 'A：Bさんの 部屋[へや]・部屋[へや] ／ B：（Trả lời tự do）', canonicalAnswer: 'A：Bさんの 部屋[へや]は どんな 部屋[へや]ですか。B：広[ひろ]くて きれいな 部屋[へや]です。', translationVi: 'Gợi ý: A: Phòng của B là phòng như thế nào? / B: Là căn phòng rộng và sạch đẹp.', translationSource: 'assistant' },
              ],
            },
          ],
        },
      ],

      basicExercises: [
        {
          id: 'ch03-3c-b1',
          titleJa: '基本練習 ❶',
          titleVi: 'Luyện tập căn bản 1 — Nối câu',
          type: 'matching',
          instructionVi: 'Nối các câu tiếng Việt có nghĩa tương ứng với câu tiếng Nhật dưới đây.',
          questions: [
            {
              id: 'ch03-3c-b1-q1',
              numberLabel: '①–⑤',
              matchingPairs: [
                { id: '1', leftJa: '① 東京[とうきょう]は どんな 所[ところ]ですか。', rightId: 'C', rightJa: 'C. Tokyo là một nơi như thế nào?' },
                { id: '2', leftJa: '② あの 店[みせ]の 料理[りょうり]は あまり おいしくなかったです。', rightId: 'A', rightJa: 'A. Món ăn của quán kia (đã) không ngon lắm.' },
                { id: '3', leftJa: '③ パーティーは 楽[たの]しかったですか。', rightId: 'B', rightJa: 'B. Buổi tiệc đã vui chứ?' },
                { id: '4', leftJa: '④ 日本[にほん]の 生活[せいかつ]は とても 大変[たいへん]でしたが、楽[たの]しかったです。', rightId: 'E', rightJa: 'E. Cuộc sống ở Nhật (đã) rất vất vả nhưng vui.' },
                { id: '5', leftJa: '⑤ 私[わたし]の 友達[ともだち]は 親切[しんせつ]で いい 人[ひと]です。', rightId: 'D', rightJa: 'D. Bạn tôi là người thân thiện và tử tế.' },
              ],
              canonicalAnswer: '①-C, ②-A, ③-B, ④-E, ⑤-D',
              translationVi: '① Tokyo là một nơi như thế nào? / ② Món ăn của quán kia đã không ngon lắm. / ③ Buổi tiệc đã vui chứ? / ④ Cuộc sống ở Nhật đã rất vất vả nhưng vui. / ⑤ Bạn tôi là người thân thiện và tử tế.',
              translationSource: 'book',
            },
          ],
        },
        {
          id: 'ch03-3c-b2',
          titleJa: '基本練習 ❷',
          titleVi: 'Luyện tập căn bản 2 — Nghe chọn câu đúng',
          type: 'multiple_choice',
          instructionVi: 'Nghe và chọn câu tiếng Nhật (A hoặc B) có nghĩa tương ứng với câu tiếng Việt.',
          audioId: '3-15',
          questions: [
            {
              id: 'ch03-3c-b2-q1', numberLabel: '①', promptVi: 'Phở của quán này (đã) rất ngon.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'A', acceptedAnswers: ['A'],
              translationVi: 'A: この 店の フォーは とても おいしかったです。(Phở của quán này đã rất ngon.)', translationSource: 'book',
              scriptJa: 'A: この 店[みせ]の フォーは とても おいしかったです。 ／ B: この 店[みせ]の フォーは まあまあ おいしかったです。',
              scriptVi: 'A: Phở của quán này đã rất ngon. / B: Phở của quán này ngon tàm tạm.',
            },
            {
              id: 'ch03-3c-b2-q2', numberLabel: '②', promptVi: 'Bữa tiệc đã náo nhiệt và vui vẻ.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'B', acceptedAnswers: ['B'],
              translationVi: 'B: パーティーは にぎやかで 楽しかったです。(Bữa tiệc đã náo nhiệt và vui vẻ.)', translationSource: 'book',
              scriptJa: 'A: パーティーは にぎやかでしたが、楽[たの]しくなかったです。 ／ B: パーティーは にぎやかで 楽[たの]しかったです。',
              scriptVi: 'A: Bữa tiệc náo nhiệt nhưng không vui. / B: Bữa tiệc náo nhiệt và vui.',
            },
            {
              id: 'ch03-3c-b2-q3', numberLabel: '③', promptVi: 'Sushi là món ăn nổi tiếng của Nhật Bản.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'A', acceptedAnswers: ['A'],
              translationVi: 'A: すしは 日本の 有名な 料理です。(Sushi là món ăn nổi tiếng của Nhật Bản.)', translationSource: 'book',
              scriptJa: 'A: すしは 日本[にほん]の 有名[ゆうめい]な 料理[りょうり]です。 ／ B: すしは 日本[にほん]の おいしい 料理[りょうり]です。',
              scriptVi: 'A: Sushi là món ăn nổi tiếng của Nhật Bản. / B: Sushi là món ăn ngon của Nhật Bản.',
            },
            {
              id: 'ch03-3c-b2-q4', numberLabel: '④', promptVi: 'Ga Tokyo là nhà ga rộng và phức tạp.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'B', acceptedAnswers: ['B'],
              translationVi: 'B: 東京駅は 広くて 複雑な 駅です。(Ga Tokyo là nhà ga rộng và phức tạp.)', translationSource: 'book',
              scriptJa: 'A: 東京駅[とうきょうえき]は 広[ひろ]くて きれいな 駅[えき]です。 ／ B: 東京駅[とうきょうえき]は 広[ひろ]くて 複雑[ふくざつ]な 駅[えき]です。',
              scriptVi: 'A: Ga Tokyo là nhà ga rộng và đẹp. / B: Ga Tokyo là nhà ga rộng và phức tạp.',
            },
            {
              id: 'ch03-3c-b2-q5', numberLabel: '⑤', promptVi: 'Công việc ở nhà hàng (đã) rất vất vả.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'A', acceptedAnswers: ['A'],
              translationVi: 'A: レストランの 仕事は とても 大変でした。(Công việc ở nhà hàng đã rất vất vả.)', translationSource: 'book',
              scriptJa: 'A: レストランの 仕事[しごと]は とても 大変[たいへん]でした。 ／ B: レストランの 仕事[しごと]は そんなに 大変[たいへん]じゃなかったです。',
              scriptVi: 'A: Công việc ở nhà hàng đã rất vất vả. / B: Công việc ở nhà hàng đã không vất vả đến mức thế.',
            },
          ],
        },
        {
          id: 'ch03-3c-b3',
          titleJa: '基本練習 ❸',
          titleVi: 'Luyện tập căn bản 3 — Sắp xếp từ',
          type: 'text_input',
          instructionVi: 'Sắp xếp các từ dưới đây thành các câu tiếng Nhật hoàn chỉnh.',
          questions: [
            { id: 'ch03-3c-b3-q1', numberLabel: '①', promptJa: 'かわいくて / 人[ひと] / マイさん / 親切[しんせつ]な / です / は', canonicalAnswer: 'マイさんは かわいくて 親切[しんせつ]な 人[ひと]です。', acceptedAnswers: ['マイさんはかわいくてしんせつなひとです', 'マイさんはかわいくて親切な人です'], translationVi: 'Chị Mai là người đáng yêu và tốt bụng.', translationSource: 'assistant' },
            { id: 'ch03-3c-b3-q2', numberLabel: '②', promptJa: '大変[たいへん] / 仕事[しごと] / 楽[たの]しい / 教師[きょうし] / ですが / です / は', canonicalAnswer: '教師[きょうし]は 大変[たいへん]ですが 楽[たの]しい 仕事[しごと]です。', acceptedAnswers: ['きょうしはたいへんですがたのしいしごとです', '教師は大変ですが楽しい仕事です'], translationVi: 'Giáo viên là công việc vất vả nhưng vui.', translationSource: 'assistant' },
            { id: 'ch03-3c-b3-q3', numberLabel: '③', promptJa: '昨日[きのう] / 暑[あつ]くなかった / あまり / は / です / ね', canonicalAnswer: '昨日[きのう]は あまり 暑[あつ]くなかったですね。', acceptedAnswers: ['きのうはあまりあつくなかったですね', '昨日はあまり暑くなかったですね'], translationVi: 'Hôm qua không nóng lắm nhỉ.', translationSource: 'assistant' },
            { id: 'ch03-3c-b3-q4', numberLabel: '④', promptJa: '昔[むかし]、/ 町[まち] / 静[しず]かで / きれいな / この 町[まち] / でした / は', canonicalAnswer: 'この 町[まち]は 昔[むかし]、静[しず]かで きれいな 町[まち]でした。', acceptedAnswers: ['このまちはむかししずかできれいなまちでした', 'この町は昔、静かできれいな町でした', '昔、この町は静かできれいな町でした'], translationVi: 'Thị trấn này ngày xưa đã là một thị trấn yên tĩnh và đẹp.', translationSource: 'assistant' },
            { id: 'ch03-3c-b3-q5', numberLabel: '⑤', promptJa: '町[まち] / 人[ひと]が 多[おお]い / ハノイ / 便利[べんり] / です / で / は', canonicalAnswer: 'ハノイは 便利[べんり]で 人[ひと]が 多[おお]い 町[まち]です。', acceptedAnswers: ['ハノイはべんりでひとがおおいまちです', 'ハノイは便利で人が多い町です'], translationVi: 'Hà Nội là thành phố tiện lợi và đông người.', translationSource: 'assistant' },
          ],
        },
      ],
    },

    // =========================================================================
    // PHẦN 3D — ベトナムは 日本より 暑いです。
    // =========================================================================
    {
      id: 'ch03-d',
      partLetter: 'D',
      code: '3D',
      titleJa: 'D - ベトナムは 日本[にほん]より 暑[あつ]いです。',
      titleVi: 'Phần D — So sánh nhất, so sánh lựa chọn & so sánh hơn',
      goalsVi: [
        'Nắm được cách diễn đạt khi muốn so sánh giữa 2 hoặc nhiều sự vật, sự việc.',
      ],
      keyPatterns: [
        { ja: '⑬ N1 で từ để hỏi が 一番[いちばん] A ですか →（N1 で）N2 が 一番[いちばん] A です', vi: 'Trong N1 thì cái nào A nhất?' },
        { ja: '⑭ N1 と N2（と）、どっち / どちらが A ですか → N1 / N2 の ほうが A です', vi: 'N1 và N2 thì cái nào A hơn?' },
        { ja: '⑮（N1 は）N2 より A です', vi: 'N1 (thì) A hơn N2' },
      ],
      vocab: {
        audioId: '3-16',
        words: [
          { id: 'ch03-d-w01', wordJa: '山[やま]', readingKana: 'やま', pitch: p('や', 0, 'ま', 1), meaningVi: 'núi', noteVi: '(N)' },
          { id: 'ch03-d-w02', wordJa: '富士山[ふじさん]', readingKana: 'ふじさん', pitch: p('ふ', 1, 'じさん', 0), meaningVi: 'núi Phú Sĩ', noteVi: '(N)' },
          { id: 'ch03-d-w03', wordJa: '建物[たてもの]', readingKana: 'たてもの', pitch: p('た', 0, 'て', 1, 'もの', 0), meaningVi: 'tòa nhà', noteVi: '(N) — cũng có trọng âm た[ても]の' },
          { id: 'ch03-d-w04', wordJa: '歌手[かしゅ]', readingKana: 'かしゅ', pitch: p('か', 1, 'しゅ', 0), meaningVi: 'ca sĩ', noteVi: '(N)' },
          { id: 'ch03-d-w05', wordJa: '一年[いちねん]', readingKana: 'いちねん', pitch: p('い', 0, 'ち', 1, 'ねん', 0), meaningVi: '1 năm', noteVi: '(N/Adv.)' },
          { id: 'ch03-d-w06', wordJa: 'ほう', readingKana: 'ほう', pitch: p('ほ', 1, 'う', 0), meaningVi: 'phía ～', noteVi: '(N)' },
          { id: 'ch03-d-w07', wordJa: 'どれ', readingKana: 'どれ', pitch: p('ど', 1, 'れ', 0), meaningVi: 'cái nào', noteVi: '(N)' },
          { id: 'ch03-d-w08', wordJa: 'どこ', readingKana: 'どこ', pitch: p('ど', 1, 'こ', 0), meaningVi: 'chỗ nào; ở đâu', noteVi: '(N)' },
          { id: 'ch03-d-w09', wordJa: '何[なに]', readingKana: 'なに', pitch: p('な', 1, 'に', 0), meaningVi: 'cái gì', noteVi: '(N)' },
          { id: 'ch03-d-w10', wordJa: 'スカート', readingKana: 'スカート', pitch: p('ス', 0, 'カ', 1, 'ート', 0), meaningVi: 'chân váy', noteVi: '(N)' },
          { id: 'ch03-d-w11', wordJa: 'パンツ（quần lót）', readingKana: 'パンツ', pitch: p('パ', 1, 'ンツ', 0), meaningVi: 'quần lót', noteVi: '(N) — trọng âm ở パ' },
          { id: 'ch03-d-w12', wordJa: 'パンツ（quần dài）', readingKana: 'パンツ', pitch: p('パ', 0, 'ンツ', 1), meaningVi: 'quần dài', noteVi: '(N) — trọng âm ở ンツ' },
          { id: 'ch03-d-w13', wordJa: 'ズボン', readingKana: 'ズボン', pitch: p('ズ', 1, 'ボン', 0), meaningVi: 'quần dài', noteVi: '(N)' },
          { id: 'ch03-d-w14', wordJa: '赤[あか]い', readingKana: 'あかい', pitch: p('あ', 0, 'かい', 1), meaningVi: 'màu đỏ', noteVi: '(Aい) — cũng có trọng âm あ[か]い' },
          { id: 'ch03-d-w15', wordJa: '黒[くろ]い', readingKana: 'くろい', pitch: p('く', 0, 'ろ', 1, 'い', 0), meaningVi: 'màu đen', noteVi: '(Aい)' },
          { id: 'ch03-d-w16', wordJa: '一番[いちばん]', readingKana: 'いちばん', pitch: p('い', 0, 'ちばん', 1), meaningVi: 'nhất, số một', noteVi: '(Adv.) — cũng có trọng âm い[ち]ばん' },
          { id: 'ch03-d-w17', wordJa: '多分[たぶん]', readingKana: 'たぶん', pitch: p('た', 1, 'ぶん', 0), meaningVi: 'có lẽ', noteVi: '(Adv.)' },
          { id: 'ch03-d-w18', wordJa: 'いつ', readingKana: 'いつ', pitch: p('い', 1, 'つ', 0), meaningVi: 'khi nào' },
          {
            id: 'ch03-d-w19',
            wordJa: 'どちら / どっち',
            readingKana: 'どちら / どっち',
            pitch: [
              { text: 'ど', high: true, drop: true }, { text: 'ちら / ', high: false },
              { text: 'ど', high: true, drop: true }, { text: 'っち', high: false },
            ],
            meaningVi: 'phía nào',
          },
          { id: 'ch03-d-w20', wordJa: '～月[がつ]', readingKana: '～がつ', meaningVi: 'tháng ～' },
          { id: 'ch03-d-w21', wordJa: '四月[しがつ]', readingKana: 'しがつ', pitch: p('し', 0, 'がつ', 1), meaningVi: 'tháng 4' },
          { id: 'ch03-d-w22', wordJa: '七月[しちがつ]', readingKana: 'しちがつ', pitch: p('し', 0, 'ちがつ', 1), meaningVi: 'tháng 7' },
          { id: 'ch03-d-w23', wordJa: '九月[くがつ]', readingKana: 'くがつ', pitch: p('く', 1, 'がつ', 0), meaningVi: 'tháng 9' },
          { id: 'ch03-d-w24', wordJa: '何月[なんがつ]', readingKana: 'なんがつ', pitch: p('な', 1, 'んがつ', 0), meaningVi: 'tháng mấy' },
        ],
        expressions: [
          { id: 'ch03-d-e01', wordJa: 'そのなか', readingKana: 'そのなか', pitch: p('そ', 0, 'のな', 1, 'か', 0), meaningVi: 'trong số đó' },
        ],
      },

      grammarPoints: [
        // --- GP 13 ---
        {
          id: 'ch03-gp13',
          number: '⑬',
          pattern: 'N1 で từ để hỏi が 一番[いちばん] A ですか →（N1 で）N2 が 一番[いちばん] A です',
          meaningVi: 'Trong phạm vi N1 thì (ai/ cái gì/ ở đâu) là A nhất? → Trong phạm vi N1 thì N2 là A nhất.',
          situationVi: 'Tình huống 10: Mai và Yamada đang nói chuyện với nhau về Việt Nam.',
          dialogueImage: '/images/ch03/3d-gp13-dialogue.png',
          dialogueImageAlt: 'Tình huống 10: Mai giới thiệu các thành phố nổi tiếng của Việt Nam cho Yamada',
          audioId: '3-17',
          dialogueLines: [
            { speaker: '山田', textJa: 'これは ハノイですよね。これは…？', translationVi: 'Đây là Hà Nội nhỉ. Còn đây là...?' },
            { speaker: 'マイ', textJa: 'これは ホーチミンです。これは ホイアンで、これは ダナンです。', translationVi: 'Đây là TP. Hồ Chí Minh. Đây là Hội An, còn đây là Đà Nẵng.' },
            { speaker: '山田', textJa: 'へえ。ベトナムで どこが 一番[いちばん] 有名[ゆうめい]ですか。', translationVi: 'Ồ. Ở Việt Nam thì nơi nào nổi tiếng nhất?' },
            { speaker: 'マイ', textJa: 'うーん、多分[たぶん] ハノイです。でも、ニャチャンも 有名[ゆうめい]ですよ。', translationVi: 'Ừm, có lẽ là Hà Nội. Nhưng Nha Trang cũng nổi tiếng lắm đấy.' },
          ],
          explanationVi: [
            'Đây là mẫu câu so sánh nhất. N1 là phạm vi hoặc giới hạn so sánh; N2 là đối tượng có mức độ A cao nhất.',
            'Từ để hỏi thay đổi theo nhóm đối tượng: Người: 誰 (だれ); Địa điểm: どこ; Vật: 何 (なに) / どれ; Thời gian: いつ / 何月 (なんがつ)/...',
            '「何」 có 2 cách đọc: なん (何ですか) và なに (何が).',
          ],
          examples: [
            { ja: 'A：この 店[みせ]で、何[なに]が 一番[いちばん] おいしいですか。 ／ B：この ケーキが 一番[いちばん] おいしいですよ。', vi: 'A: Ở cửa hàng này, món nào ngon nhất? / B: Loại bánh này là ngon nhất đấy.' },
            { ja: 'A：フォーと バインミーと ゴイ・クォンは、ベトナムの 有名[ゆうめい]な 料理[りょうり]です。 ／ B：その 中[なか]で、どれが 一番[いちばん] 有名[ゆうめい]ですか。 ／ A：フォーが 一番[いちばん] 有名[ゆうめい]です。', vi: 'A: Phở, bánh mì và gỏi cuốn là những món ăn nổi tiếng của Việt Nam. / B: Trong số đó, món nào nổi tiếng nhất? / A: Phở là nổi tiếng nhất.' },
            { ja: 'A：日本[にほん]で、どこが 一番[いちばん] 寒[さむ]いですか。 ／ B：北海道[ほっかいどう]が 一番[いちばん] 寒[さむ]いです。', vi: 'A: Ở Nhật Bản, nơi nào lạnh nhất? / B: Hokkaido là lạnh nhất.' },
          ],
          notesVi: [
            'Bạn có biết: Núi Phú Sĩ là ngọn núi cao nhất Nhật Bản với chiều cao 3.776 m. Còn núi Phan Xi Păng (Fansipan) với chiều cao 3.147 m là đỉnh núi cao nhất của Việt Nam.',
          ],
          exercises: [
            {
              id: 'ch03-3d-r1',
              titleJa: '練習❶ (①–⑤)',
              titleVi: 'Luyện tập 1 (Câu 1–5) — Hội thoại so sánh nhất',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý dưới đây và hoàn thành các đoạn hội thoại (どの山 = ngọn núi nào).',
              example: {
                promptJa: 'A：日本[にほん]・どこ・人[ひと]が多[おお]い ／ B：東京[とうきょう]',
                answerJa: 'A：日本[にほん]で、どこが 一番[いちばん] 人[ひと]が 多[おお]いですか。B：東京[とうきょう]が 一番[いちばん] 人[ひと]が 多[おお]いです。',
                translationVi: 'A: Ở Nhật nơi nào đông người nhất? / B: Tokyo đông người nhất.',
              },
              questions: [
                { id: 'ch03-3d-r1-q1', numberLabel: '①', promptJa: 'A：ハノイ・いつ・暑[あつ]い ／ B：6月[がつ]', canonicalAnswer: 'A：ハノイで、いつが 一番[いちばん] 暑[あつ]いですか。B：6月[がつ]が 一番[いちばん] 暑[あつ]いです。', acceptedAnswers: ['ハノイで、いつが一番暑いですか。6月が一番暑いです', 'ハノイでいつがいちばんあついですか。ろくがつがいちばんあついです'], translationVi: 'A: Ở Hà Nội khi nào nóng nhất? / B: Tháng 6 nóng nhất.', translationSource: 'assistant' },
                { id: 'ch03-3d-r1-q2', numberLabel: '②', promptJa: 'A：日本[にほん]・いつ・寒[さむ]い ／ B：2月[がつ]', canonicalAnswer: 'A：日本[にほん]で、いつが 一番[いちばん] 寒[さむ]いですか。B：2月[がつ]が 一番[いちばん] 寒[さむ]いです。', acceptedAnswers: ['日本で、いつが一番寒いですか。2月が一番寒いです', 'にほんでいつがいちばんさむいですか。にがつがいちばんさむいです'], translationVi: 'A: Ở Nhật khi nào lạnh nhất? / B: Tháng 2 lạnh nhất.', translationSource: 'assistant' },
                { id: 'ch03-3d-r1-q3', numberLabel: '③', promptJa: 'A：この 店[みせ]の 料理[りょうり]・何[なに]・おいしい ／ B：フォー', canonicalAnswer: 'A：この 店[みせ]の 料理[りょうり]で、何[なに]が 一番[いちばん] おいしいですか。B：フォーが 一番[いちばん] おいしいです。', acceptedAnswers: ['この店の料理で、何が一番おいしいですか。フォーが一番おいしいです', 'このみせのりょうりでなにがいちばんおいしいですか。フォーがいちばんおいしいです'], translationVi: 'A: Trong các món ăn của quán này, món nào ngon nhất? / B: Phở ngon nhất.', translationSource: 'assistant' },
                { id: 'ch03-3d-r1-q4', numberLabel: '④', promptJa: 'A：日本[にほん]・どの 山[やま]・高[たか]い ／ B：富士山[ふじさん]', canonicalAnswer: 'A：日本[にほん]で、どの 山[やま]が 一番[いちばん] 高[たか]いですか。B：富士山[ふじさん]が 一番[いちばん] 高[たか]いです。', acceptedAnswers: ['日本で、どの山が一番高いですか。富士山が一番高いです', 'にほんでどのやまがいちばんたかいですか。ふじさんがいちばんたかいです'], translationVi: 'A: Ở Nhật ngọn núi nào cao nhất? / B: Núi Phú Sĩ cao nhất.', translationSource: 'assistant' },
                { id: 'ch03-3d-r1-q5', numberLabel: '⑤', promptJa: 'A：ベトナムの 建物[たてもの]・何[なに]・古[ふる]い ／ B：Nhà cổ Ninh Sơn', canonicalAnswer: 'A：ベトナムの 建物[たてもの]で 何[なに]が 一番[いちばん] 古[ふる]いですか。B：Nhà cổ Ninh Sơn が 一番[いちばん] 古[ふる]いです。', acceptedAnswers: ['ベトナムの建物で何が一番古いですか。Nhà cổ Ninh Sơnが一番古いです', 'ベトナムのたてものでなにがいちばんふるいですか。Nhà cổ Ninh Sơnがいちばんふるいです'], translationVi: 'A: Trong các công trình của Việt Nam, công trình nào cổ nhất? / B: Nhà cổ Ninh Sơn cổ nhất.', translationSource: 'assistant' },
              ],
            },
            {
              id: 'ch03-3d-r1-free',
              titleJa: '練習❶ (⑥–⑦ Trả lời tự do)',
              titleVi: 'Luyện tập 1 (Câu 6–7 — Tự trả lời)',
              type: 'open_note',
              instructionVi: 'Đặt câu hỏi so sánh nhất và tự trả lời.',
              questions: [
                { id: 'ch03-3d-r1-q6', numberLabel: '⑥', promptJa: 'A：日本[にほん]の 歌手[かしゅ]・誰[だれ]・有名[ゆうめい] ／ B：（Trả lời tự do）', canonicalAnswer: 'A：日本[にほん]の 歌手[かしゅ]で、誰[だれ]が 一番[いちばん] 有名[ゆうめい]ですか。B：小林[こばやし]さんが 一番[いちばん] 有名[ゆうめい]です。', translationVi: 'Gợi ý: A: Ca sĩ Nhật nào nổi tiếng nhất? / B: Kobayashi nổi tiếng nhất.', translationSource: 'assistant' },
                { id: 'ch03-3d-r1-q7', numberLabel: '⑦', promptJa: 'A：ベトナム・どの 山[やま]・高[たか]い ／ B：（Trả lời tự do）', canonicalAnswer: 'A：ベトナムで、どの 山[やま]が 一番[いちばん] 高[たか]いですか。B：ファンシーパン山[さん]が 一番[いちばん] 高[たか]いです。', translationVi: 'Gợi ý: A: Ở Việt Nam ngọn núi nào cao nhất? / B: Núi Phan Xi Păng cao nhất.', translationSource: 'assistant' },
              ],
            },
          ],
        },

        // --- GP 14 ---
        {
          id: 'ch03-gp14',
          number: '⑭',
          pattern: 'N1 と N2（と）、どっち / どちらが A ですか → N1 / N2 の ほうが A です',
          meaningVi: 'N1 và N2 thì cái nào A hơn? → N1 / N2 thì A hơn',
          situationVi: 'Tình huống 11: Mai và Yamada đang chọn đồ tại cửa hàng quần áo.',
          dialogueImage: '/images/ch03/3d-gp14-dialogue.png',
          dialogueImageAlt: 'Tình huống 11: Yamada hỏi Mai giữa chân váy và quần dài cái nào đẹp hơn',
          audioId: '3-18',
          dialogueLines: [
            { speaker: 'マイ', textJa: '素敵[すてき]な 店[みせ]ですね！', translationVi: 'Cửa hàng đẹp quá nhỉ!' },
            { speaker: '山田', textJa: 'はい。あ、これ かわいいですね。マイさん、この スカートと、この ズボンと、どっちが いいですか。', translationVi: 'Ừ. À cái này dễ thương nhỉ. Mai ơi, chân váy này và quần dài này, cái nào được hơn?' },
            { speaker: 'マイ', textJa: 'この スカートの ほうが いいです。ズボンより、素敵[すてき]です。', translationVi: 'Chân váy này được hơn. Đẹp hơn quần dài.' },
          ],
          explanationVi: [
            'Mẫu câu hỏi và trả lời khi so sánh giữa 2 đối tượng xem cái nào có mức độ A hơn.',
            'Trợ từ 「と」 thứ 2 có thể được lược bỏ. Danh từ đứng trước 「～のほうが」 là đối tượng có mức độ A hơn.',
            'Nếu cả hai đều A, dùng 「どちらも / どっちも」 (cái nào cũng ～).',
          ],
          examples: [
            { ja: 'A：この 店[みせ]と あの 店[みせ]と どちらが おいしいですか。 ／ B：あの 店[みせ]の ほうが おいしいですよ。', vi: 'A: Giữa quán này và quán kia, quán nào ngon hơn? / B: Quán kia ngon hơn.' },
            { ja: 'A：フォーと バインミー、どちらが 有名[ゆうめい]ですか。 ／ B：どちらも 有名[ゆうめい]です。', vi: 'A: Phở và bánh mì, món nào nổi tiếng hơn? / B: Món nào cũng đều nổi tiếng.' },
          ],
          exercises: [
            {
              id: 'ch03-3d-r2',
              titleJa: '練習❷ (①–③)',
              titleVi: 'Luyện tập 2 (Câu 1–3) — So sánh lựa chọn giữa 2 đối tượng',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý dưới đây và hoàn thành các đoạn hội thoại.',
              example: { promptJa: 'A：日本[にほん]・ベトナム・暑[あつ]い ／ B：ベトナム', answerJa: 'A：日本[にほん]と ベトナムと、どちらが 暑[あつ]いですか。B：ベトナムの ほうが 暑[あつ]いです。', translationVi: 'A: Nhật Bản và Việt Nam nước nào nóng hơn? / B: Việt Nam nóng hơn.' },
              questions: [
                { id: 'ch03-3d-r2-q1', numberLabel: '①', promptJa: 'A：ハノイ・ダナン・にぎやか ／ B：ハノイ', canonicalAnswer: 'A：ハノイと ダナンと、どちらが にぎやかですか。B：ハノイの ほうが にぎやかです。', acceptedAnswers: ['ハノイとダナンと、どちらがにぎやかですか。ハノイのほうがにぎやかです', 'ハノイとダナン、どっちがにぎやかですか。ハノイのほうがにぎやかです'], translationVi: 'A: Hà Nội và Đà Nẵng nơi nào náo nhiệt hơn? / B: Hà Nội náo nhiệt hơn.', translationSource: 'assistant' },
                { id: 'ch03-3d-r2-q2', numberLabel: '②', promptJa: 'A：ベトナム料理[りょうり]・タイ料理[りょうり]・有名[ゆうめい] ／ B：どちらも', canonicalAnswer: 'A：ベトナム料理[りょうり]と タイ料理[りょうり]と、どちらが 有名[ゆうめい]ですか。B：どちらも 有名[ゆうめい]です。', acceptedAnswers: ['ベトナム料理とタイ料理と、どちらが有名ですか。どちらも有名です', 'ベトナムりょうりとタイりょうりとどちらがゆうめいですか。どちらもゆうめいです'], translationVi: 'A: Món ăn Việt Nam và món ăn Thái Lan món nào nổi tiếng hơn? / B: Món nào cũng nổi tiếng.', translationSource: 'assistant' },
                { id: 'ch03-3d-r2-q3', numberLabel: '③', promptJa: 'A：ファンシーパン山[さん]・富士山[ふじさん]・高[たか]い ／ B：富士山[ふじさん]', canonicalAnswer: 'A：ファンシーパン山[さん]と 富士山[ふじさん]と、どちらが 高[たか]いですか。B：富士山[ふじさん]の ほうが 高[たか]いです。', acceptedAnswers: ['ファンシーパン山と富士山と、どちらが高いですか。富士山のほうが高いです', 'ファンシーパンさんとふじさんとどちらがたかいですか。ふじさんのほうがたかいです'], translationVi: 'A: Núi Phan Xi Păng và núi Phú Sĩ núi nào cao hơn? / B: Núi Phú Sĩ cao hơn.', translationSource: 'assistant' },
              ],
            },
            {
              id: 'ch03-3d-r2-free',
              titleJa: '練習❷ (④–⑥ Trả lời tự do)',
              titleVi: 'Luyện tập 2 (Câu 4–6 — Tự trả lời)',
              type: 'open_note',
              instructionVi: 'Đặt câu hỏi so sánh 2 đối tượng và tự trả lời theo ý kiến của bạn.',
              questions: [
                { id: 'ch03-3d-r2-q4', numberLabel: '④', promptJa: 'A：ハノイ・ホーチミン・人[ひと]が 多[おお]い ／ B：（Trả lời tự do）', canonicalAnswer: 'A：ハノイと ホーチミンと、どちらが 人[ひと]が 多[おお]いですか。B：ホーチミンの ほうが 人[ひと]が 多[おお]いです。', translationVi: 'Gợi ý: A: Hà Nội và TP.HCM nơi nào đông người hơn? / B: TP.HCM đông người hơn.', translationSource: 'assistant' },
                { id: 'ch03-3d-r2-q5', numberLabel: '⑤', promptJa: 'A：フォー・バインセオ・有名[ゆうめい] ／ B：（Trả lời tự do）', canonicalAnswer: 'A：フォーと バインセオと、どちらが 有名[ゆうめい]ですか。B：フォーの ほうが 有名[ゆうめい]です。', translationVi: 'Gợi ý: A: Phở và bánh xèo món nào nổi tiếng hơn? / B: Phở nổi tiếng hơn.', translationSource: 'assistant' },
                { id: 'ch03-3d-r2-q6', numberLabel: '⑥', promptJa: 'A：車[くるま]・オートバイ・便利[べんり] ／ B：（Trả lời tự do）', canonicalAnswer: 'A：車[くるま]と オートバイと、どちらが 便利[べんり]ですか。B：車[くるま]の ほうが 便利[べんり]です。', translationVi: 'Gợi ý: A: Ô tô và xe máy cái nào tiện lợi hơn? / B: Ô tô tiện lợi hơn.', translationSource: 'assistant' },
              ],
            },
          ],
        },

        // --- GP 15 ---
        {
          id: 'ch03-gp15',
          number: '⑮',
          pattern: '（N1 は）N2 より A です',
          meaningVi: 'N1 (thì) A hơn N2',
          explanationVi: [
            'Mẫu câu so sánh hơn, trong đó N1 được đưa ra so sánh với N2 về một đặc điểm, tính chất hoặc trạng thái nào đó.',
            'Trường hợp N1 đã được đề cập trước đó và đối phương đã biết thì có thể lược bỏ 「N1 は」.',
            'Khi muốn nhấn mạnh, danh từ có mức độ cao hơn có thể đảo ra sau: 「N2 より N1 の ほうが A です。」',
          ],
          examples: [
            { ja: 'フォーは バインミーより 有名[ゆうめい]です。', vi: 'Phở nổi tiếng hơn bánh mỳ.' },
            { ja: 'ベトナムは 日本[にほん]より 暑[あつ]いです。', vi: 'Việt Nam nóng hơn Nhật Bản.' },
            { ja: '北海道[ほっかいどう]は 東京[とうきょう]より 寒[さむ]いです。＝ 東京[とうきょう]より 北海道[ほっかいどう]の ほうが 寒[さむ]いです。', vi: 'Hokkaido lạnh hơn Tokyo. = So với Tokyo thì Hokkaido lạnh hơn.' },
          ],
          exercises: [
            {
              id: 'ch03-3d-r3',
              titleJa: '練習❸',
              titleVi: 'Luyện tập 3 — So sánh hơn với より',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý, hãy đặt câu theo mẫu.',
              example: { promptJa: '【日本[にほん] ＞ ベトナム】寒[さむ]い', answerJa: '日本[にほん]は ベトナムより 寒[さむ]いです。', translationVi: 'Nhật Bản lạnh hơn Việt Nam.' },
              questions: [
                { id: 'ch03-3d-r3-q1', numberLabel: '①', promptJa: '【オートバイ ＞ 車[くるま]】便利[べんり]', canonicalAnswer: 'オートバイは 車[くるま]より 便利[べんり]です。', acceptedAnswers: ['オートバイはくるまよりべんりです', 'オートバイは車より便利です'], translationVi: 'Xe máy tiện lợi hơn ô tô.', translationSource: 'assistant' },
                { id: 'ch03-3d-r3-q2', numberLabel: '②', promptJa: '【東京[とうきょう] ＞ ハノイ】人[ひと]が 多[おお]い', canonicalAnswer: '東京[とうきょう]は ハノイより 人[ひと]が 多[おお]いです。', acceptedAnswers: ['とうきょうはハノイよりひとがおおいです', '東京はハノイより人が多いです'], translationVi: 'Tokyo đông người hơn Hà Nội.', translationSource: 'assistant' },
                { id: 'ch03-3d-r3-q3', numberLabel: '③', promptJa: '【フォー ＞ ラーメン】おいしい', canonicalAnswer: 'フォーは ラーメンより おいしいです。', acceptedAnswers: ['フォーはラーメンよりおいしいです'], translationVi: 'Phở ngon hơn mì ramen.', translationSource: 'assistant' },
                { id: 'ch03-3d-r3-q4', numberLabel: '④', promptJa: '【漢字[かんじ] ＞ ひらがな】難[むずか]しい', canonicalAnswer: '漢字[かんじ]は ひらがなより 難[むずか]しいです。', acceptedAnswers: ['かんじはひらがなよりむずかしいです', '漢字はひらがなより難しいです'], translationVi: 'Chữ Hán khó hơn chữ hiragana.', translationSource: 'assistant' },
                { id: 'ch03-3d-r3-q5', numberLabel: '⑤', promptJa: '【今日[きょう] ＞ 昨日[きのう]】暑[あつ]い', canonicalAnswer: '今日[きょう]は 昨日[きのう]より 暑[あつ]いです。', acceptedAnswers: ['きょうはきのうよりあついです', '今日は昨日より暑いです'], translationVi: 'Hôm nay nóng hơn hôm qua.', translationSource: 'assistant' },
                { id: 'ch03-3d-r3-q6', numberLabel: '⑥', promptJa: '【明日[あした] ＞ 今日[きょう]】忙[いそが]しい', canonicalAnswer: '明日[あした]は 今日[きょう]より 忙[いそが]しいです。', acceptedAnswers: ['あしたはきょうよりいそがしいです', '明日は今日より忙しいです'], translationVi: 'Ngày mai bận hơn hôm nay.', translationSource: 'assistant' },
                { id: 'ch03-3d-r3-q7', numberLabel: '⑦', promptJa: '【ファンシーパン山[さん] ＞ ホンリン山[さん]】高[たか]い', canonicalAnswer: 'ファンシーパン山[さん]は ホンリン山[さん]より 高[たか]いです。', acceptedAnswers: ['ファンシーパンさんはホンリンさんよりたかいです', 'ファンシーパン山はホンリン山より高いです'], translationVi: 'Núi Phan Xi Păng cao hơn núi Hồng Lĩnh.', translationSource: 'assistant' },
              ],
            },
          ],
        },
      ],

      basicExercises: [
        {
          id: 'ch03-3d-b1',
          titleJa: '基本練習 ❶',
          titleVi: 'Luyện tập căn bản 1 — Nối câu',
          type: 'matching',
          instructionVi: 'Nối các câu tiếng Việt có nghĩa tương ứng với câu tiếng Nhật dưới đây.',
          questions: [
            {
              id: 'ch03-3d-b1-q1',
              numberLabel: '①–⑤',
              matchingPairs: [
                { id: '1', leftJa: '① 日本[にほん]で どこが 一番[いちばん] 暑[あつ]いですか。', rightId: 'E', rightJa: 'E. Ở Nhật nơi nào nóng nhất?' },
                { id: '2', leftJa: '② ベトナムは 日本[にほん]より 暑[あつ]いです。', rightId: 'B', rightJa: 'B. Việt Nam nóng hơn Nhật Bản.' },
                { id: '3', leftJa: '③ 昨日[きのう]は 今日[きょう]より 寒[さむ]かったです。', rightId: 'A', rightJa: 'A. Hôm qua lạnh hơn hôm nay.' },
                { id: '4', leftJa: '④ この 町[まち]の ほうが きれいで 静[しず]かです。', rightId: 'C', rightJa: 'C. Thành phố này đẹp và yên tĩnh hơn (nơi khác).' },
                { id: '5', leftJa: '⑤ フォーは ベトナム料理[りょうり]で 一番[いちばん] 有名[ゆうめい]です。', rightId: 'D', rightJa: 'D. Phở nổi tiếng nhất trong số các món ăn của Việt Nam.' },
              ],
              canonicalAnswer: '①-E, ②-B, ③-A, ④-C, ⑤-D',
              translationVi: '① Ở Nhật nơi nào nóng nhất? / ② Việt Nam nóng hơn Nhật Bản. / ③ Hôm qua lạnh hơn hôm nay. / ④ Thành phố này đẹp và yên tĩnh hơn. / ⑤ Phở nổi tiếng nhất trong số các món ăn Việt Nam.',
              translationSource: 'book',
            },
          ],
        },
        {
          id: 'ch03-3d-b2',
          titleJa: '基本練習 ❷',
          titleVi: 'Luyện tập căn bản 2 — Nghe chọn câu đúng',
          type: 'multiple_choice',
          instructionVi: 'Nghe và chọn câu tiếng Nhật (A hoặc B) có nghĩa tương ứng với câu tiếng Việt.',
          audioId: '3-19',
          questions: [
            {
              id: 'ch03-3d-b2-q1', numberLabel: '①', promptVi: 'Tp.Hồ Chí Minh nhộn nhịp hơn Tokyo.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'A', acceptedAnswers: ['A'],
              translationVi: 'A: ホーチミンは 東京より にぎやかです。(Tp.Hồ Chí Minh nhộn nhịp hơn Tokyo.)', translationSource: 'book',
              scriptJa: 'A: ホーチミンは 東京[とうきょう]より にぎやかです。 ／ B: 東京[とうきょう]は ホーチミンより にぎやかです。',
              scriptVi: 'A: Tp.HCM nhộn nhịp hơn Tokyo. / B: Tokyo nhộn nhịp hơn Tp.HCM.',
            },
            {
              id: 'ch03-3d-b2-q2', numberLabel: '②', promptVi: 'Tokyo náo nhiệt nhất Nhật Bản.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'B', acceptedAnswers: ['B'],
              translationVi: 'B: 東京は 日本で 一番 にぎやかです。(Tokyo náo nhiệt nhất Nhật Bản.)', translationSource: 'book',
              scriptJa: 'A: 東京[とうきょう]は 日本[にほん]の にぎやかな 町[まち]です。 ／ B: 東京[とうきょう]は 日本[にほん]で 一番[いちばん] にぎやかです。',
              scriptVi: 'A: Tokyo là thành phố náo nhiệt của Nhật Bản. / B: Tokyo náo nhiệt nhất Nhật Bản.',
            },
            {
              id: 'ch03-3d-b2-q3', numberLabel: '③', promptVi: 'Tiếng Nhật và tiếng Trung, tiếng nào khó hơn?',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'A', acceptedAnswers: ['A'],
              translationVi: 'A: 日本語と 中国語と、どちらが 難しいですか。(Tiếng Nhật và tiếng Trung, tiếng nào khó hơn?)', translationSource: 'book',
              scriptJa: 'A: 日本語[にほんご]と 中国語[ちゅうごくご]と、どちらが 難[むずか]しいですか。 ／ B: 日本語[にほんご]は 中国語[ちゅうごくご]より 難[むずか]しいですか。',
              scriptVi: 'A: Tiếng Nhật và tiếng Trung, tiếng nào khó hơn? / B: Tiếng Nhật có khó hơn tiếng Trung không?',
            },
            {
              id: 'ch03-3d-b2-q4', numberLabel: '④', promptVi: 'Nhật Bản nóng hơn.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'A', acceptedAnswers: ['A'],
              translationVi: 'A: 日本の ほうが 暑いです。(Nhật Bản nóng hơn.)', translationSource: 'book',
              scriptJa: 'A: 日本[にほん]の ほうが 暑[あつ]いです。 ／ B: 日本[にほん]より 暑[あつ]いです。',
              scriptVi: 'A: Nhật Bản nóng hơn. / B: Nóng hơn Nhật Bản.',
            },
            {
              id: 'ch03-3d-b2-q5', numberLabel: '⑤', promptVi: 'Hôm qua nóng hơn hôm nay.',
              options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }], canonicalAnswer: 'B', acceptedAnswers: ['B'],
              translationVi: 'B: 今日より 昨日の ほうが 暑かったです。(Hôm qua nóng hơn hôm nay.)', translationSource: 'book',
              scriptJa: 'A: 今日[きょう]は 昨日[きのう]より 暑[あつ]いです。 ／ B: 今日[きょう]より 昨日[きのう]の ほうが 暑[あつ]かったです。',
              scriptVi: 'A: Hôm nay nóng hơn hôm qua. / B: Hôm qua nóng hơn hôm nay.',
            },
          ],
        },
        {
          id: 'ch03-3d-b3',
          titleJa: '基本練習 ❸',
          titleVi: 'Luyện tập căn bản 3 — Sắp xếp từ',
          type: 'text_input',
          instructionVi: 'Sắp xếp các từ dưới đây thành một câu tiếng Nhật hoàn chỉnh.',
          questions: [
            { id: 'ch03-3d-b3-q1', numberLabel: '①', promptJa: '寒[さむ]い / ベトナムより / 日本[にほん] / は / です', canonicalAnswer: '日本[にほん]は ベトナムより 寒[さむ]いです。', acceptedAnswers: ['にほんはベトナムよりさむいです', '日本はベトナムより寒いです'], translationVi: 'Nhật Bản lạnh hơn Việt Nam.', translationSource: 'assistant' },
            { id: 'ch03-3d-b3-q2', numberLabel: '②', promptJa: 'ホーチミン / 東京[とうきょう] / にぎやか / です / と / と / どっち / か / が', canonicalAnswer: '東京[とうきょう]と ホーチミンと どっちが にぎやかですか。', acceptedAnswers: ['とうきょうとホーチミンとどっちがにぎやかですか', '東京とホーチミンとどっちがにぎやかですか', 'ホーチミンと東京とどっちがにぎやかですか'], translationVi: 'Tokyo và TP. Hồ Chí Minh nơi nào náo nhiệt hơn?', translationSource: 'assistant' },
            { id: 'ch03-3d-b3-q3', numberLabel: '③', promptJa: 'ほう / です / にぎやか / の / 東京[とうきょう] / が', canonicalAnswer: '東京[とうきょう]の ほうが にぎやかです。', acceptedAnswers: ['とうきょうのほうがにぎやかです', '東京のほうがにぎやかです'], translationVi: 'Tokyo náo nhiệt hơn.', translationSource: 'assistant' },
            { id: 'ch03-3d-b3-q4', numberLabel: '④', promptJa: '日本[にほん] / 東京[とうきょう] / で / で / 一番[いちばん] / です / は / 便利[べんり] / 楽[たの]しい / 町[まち]', canonicalAnswer: '東京[とうきょう]は 日本[にほん]で 一番[いちばん] 便利[べんり]で 楽[たの]しい 町[まち]です。', acceptedAnswers: ['とうきょうはにほんでいちばんべんりでたのしいまちです', '東京は日本で一番便利で楽しい町です'], translationVi: 'Tokyo là thành phố tiện lợi và vui nhất ở Nhật Bản.', translationSource: 'assistant' },
          ],
        },
      ],
    },
  ],

  // ===========================================================================
  // CHỮ HÁN (漢字) — 3.1, 3.2, 3.3, 3.4
  // ===========================================================================
  kanji: {
    id: 'ch03-kanji',
    titleJa: '漢字',
    titleVi: 'Chữ Hán — Chương 03 (Ngày tháng & Kích thước)',
    groups: [
      {
        groupCode: '3.1',
        titleVi: '日 白 早',
        entries: [
          {
            id: 'kanji-nichi', char: '日', hanViet: 'NHẬT', meaningVi: 'Ngày, mặt trời',
            kun: ['ひ', 'か'], on: ['ニチ', 'ジツ'], strokeCount: 4,
            strokeOrderImage: '/images/ch03/kanji-nichi.png',
            examples: [
              { wordJa: '母[はは]の日[ひ]', reading: 'ははのひ', meaningVi: 'Ngày của mẹ' },
              { wordJa: '日曜日[にちようび]', reading: 'にちようび', meaningVi: 'Chủ nhật' },
              { wordJa: '二日[ふつか]', reading: 'ふつか', meaningVi: 'Mùng 2' },
              { wordJa: '日本[にほん]', reading: 'にほん', meaningVi: 'Nhật Bản' },
              { wordJa: '毎日[まいにち]', reading: 'まいにち', meaningVi: 'Mỗi ngày' },
            ],
          },
          {
            id: 'kanji-shiro', char: '白', hanViet: 'BẠCH', meaningVi: 'Trắng',
            kun: ['しろ・い', 'しら'], on: ['ハク', 'ビャク'], strokeCount: 5,
            strokeOrderImage: '/images/ch03/kanji-shiro.png',
            examples: [{ wordJa: '白[しろ]い', reading: 'しろい', meaningVi: 'Màu trắng' }],
          },
          {
            id: 'kanji-haya', char: '早', hanViet: 'TẢO', meaningVi: 'Sớm',
            kun: ['はや・い'], on: ['ソウ', 'サッ'], strokeCount: 6,
            strokeOrderImage: '/images/ch03/kanji-haya.png',
            examples: [{ wordJa: '早[はや]い', reading: 'はやい', meaningVi: 'Sớm' }],
          },
        ],
      },
      {
        groupCode: '3.2',
        titleVi: '月 明 朝',
        entries: [
          {
            id: 'kanji-tsuki', char: '月', hanViet: 'NGUYỆT', meaningVi: 'Tháng, mặt trăng',
            kun: ['つき'], on: ['ゲツ', 'ガツ'], strokeCount: 4,
            strokeOrderImage: '/images/ch03/kanji-tsuki.png',
            examples: [
              { wordJa: '月[つき]', reading: 'つき', meaningVi: 'Mặt trăng' },
              { wordJa: '月曜日[げつようび]', reading: 'げつようび', meaningVi: 'Thứ Hai' },
              { wordJa: '今月[こんげつ]', reading: 'こんげつ', meaningVi: 'Tháng này' },
              { wordJa: '来月[らいげつ]', reading: 'らいげつ', meaningVi: 'Tháng sau' },
            ],
          },
          {
            id: 'kanji-aka', char: '明', hanViet: 'MINH', meaningVi: 'Sáng',
            kun: ['あ・ける', 'あか・るい'], on: ['メイ', 'ミョウ'], strokeCount: 8,
            strokeOrderImage: '/images/ch03/kanji-aka.png',
            examples: [
              { wordJa: '明[あか]るい', reading: 'あかるい', meaningVi: 'Sáng' },
              { wordJa: '明日[あした]', reading: 'あした', meaningVi: 'Ngày mai' },
              { wordJa: '説明[せつめい]します', reading: 'せつめいします', meaningVi: 'Giải thích' },
              { wordJa: '説明書[せつめいしょ]', reading: 'せつめいしょ', meaningVi: 'Sách hướng dẫn' },
            ],
          },
          {
            id: 'kanji-asa', char: '朝', hanViet: 'TRIỀU', meaningVi: 'Buổi sáng',
            kun: ['あさ'], on: ['チョウ'], strokeCount: 12,
            strokeOrderImage: '/images/ch03/kanji-asa.png',
            examples: [
              { wordJa: '朝[あさ]', reading: 'あさ', meaningVi: 'Buổi sáng' },
              { wordJa: '毎朝[まいあさ]', reading: 'まいあさ', meaningVi: 'Mỗi sáng' },
              { wordJa: '今朝[けさ]', reading: 'けさ', meaningVi: 'Sáng nay' },
              { wordJa: '朝食[ちょうしょく]', reading: 'ちょうしょく', meaningVi: 'Bữa sáng' },
            ],
          },
        ],
      },
      {
        groupCode: '3.3',
        titleVi: '大 犬 太',
        entries: [
          {
            id: 'kanji-dai', char: '大', hanViet: 'ĐẠI', meaningVi: 'To, lớn',
            kun: ['おお・きい'], on: ['ダイ', 'タイ'], strokeCount: 3,
            strokeOrderImage: '/images/ch03/kanji-dai.png',
            examples: [
              { wordJa: '大[おお]きい', reading: 'おおきい', meaningVi: 'To, lớn' },
              { wordJa: '大[おお]きさ', reading: 'おおきさ', meaningVi: 'Độ lớn, kích thước' },
              { wordJa: '大[おお]きな', reading: 'おおきな', meaningVi: 'To, lớn' },
              { wordJa: '大学[だいがく]', reading: 'だいがく', meaningVi: 'Đại học' },
            ],
          },
          {
            id: 'kanji-inu', char: '犬', hanViet: 'KHUYỂN', meaningVi: 'Con chó',
            kun: ['いぬ'], on: ['ケン'], strokeCount: 4,
            strokeOrderImage: '/images/ch03/kanji-inu.png',
            examples: [{ wordJa: '犬[いぬ]', reading: 'いぬ', meaningVi: 'Con chó' }],
          },
          {
            id: 'kanji-futo', char: '太', hanViet: 'THÁI', meaningVi: 'Béo, mập',
            kun: ['ふと・い', 'ふと・る'], on: ['タイ', 'タ'], strokeCount: 4,
            strokeOrderImage: '/images/ch03/kanji-futo.png',
            examples: [
              { wordJa: '太[ふと]い', reading: 'ふとい', meaningVi: 'Béo, mập' },
              { wordJa: '太[ふと]ります', reading: 'ふとります', meaningVi: 'Béo lên, mập lên' },
              { wordJa: '太陽[たいよう]', reading: 'たいよう', meaningVi: 'Mặt trời' },
            ],
          },
        ],
      },
      {
        groupCode: '3.4',
        titleVi: '小 少 京',
        entries: [
          {
            id: 'kanji-shou', char: '小', hanViet: 'TIỂU', meaningVi: 'Nhỏ, bé',
            kun: ['こ', 'お', 'ちい・さい'], on: ['ショウ'], strokeCount: 3,
            strokeOrderImage: '/images/ch03/kanji-shou.png',
            examples: [
              { wordJa: '小[ちい]さい', reading: 'ちいさい', meaningVi: 'Nhỏ, bé' },
              { wordJa: '小[ちい]さな', reading: 'ちいさな', meaningVi: 'Nhỏ, bé' },
              { wordJa: '小学校[しょうがっこう]', reading: 'しょうがっこう', meaningVi: 'Trường tiểu học' },
              { wordJa: '小説[しょうせつ]', reading: 'しょうせつ', meaningVi: 'Tiểu thuyết' },
              { wordJa: '小説家[しょうせつか]', reading: 'しょうせつか', meaningVi: 'Tiểu thuyết gia' },
            ],
          },
          {
            id: 'kanji-suko', char: '少', hanViet: 'THIỂU', meaningVi: 'Ít, một chút',
            kun: ['すく・ない', 'すこ・し'], on: ['ショウ'], strokeCount: 4,
            strokeOrderImage: '/images/ch03/kanji-suko.png',
            examples: [
              { wordJa: '少[すこ]し', reading: 'すこし', meaningVi: 'Một chút' },
              { wordJa: '少[すく]ない', reading: 'すくない', meaningVi: 'Ít' },
            ],
          },
          {
            id: 'kanji-kyou', char: '京', hanViet: 'KINH', meaningVi: 'Kinh đô',
            kun: ['---'], on: ['キョウ', 'ケイ'], strokeCount: 8,
            strokeOrderImage: '/images/ch03/kanji-kyou.png',
            examples: [
              { wordJa: '京都[きょうと]', reading: 'きょうと', meaningVi: 'Kyōto' },
              { wordJa: '東京[とうきょう]', reading: 'とうきょう', meaningVi: 'Tōkyō' },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // ĐỌC HIỂU (読む練習)
  // ===========================================================================
  reading: {
    id: 'ch03-reading',
    titleJa: '読む練習',
    titleVi: 'Đọc hiểu — Chương 03',
    passages: [
      {
        id: 'ch03-read1',
        titleJa: '読[よ]む練習[れんしゅう] ❶',
        titleVi: 'Bài đọc 1 — Tin nhắn & Mạng xã hội',
        paragraphsJa: ['Hãy chọn đáp án phù hợp với tin nhắn/ dòng trạng thái để điền vào ？ .'],
        exercises: [
          {
            id: 'ch03-read1-ex',
            titleJa: '読む練習 ❶',
            titleVi: 'Chọn lời đáp phù hợp với từng ảnh tin nhắn/ bài đăng',
            type: 'multiple_choice',
            instructionVi: 'Chọn đáp án a, b hoặc c phù hợp để điền vào ô ？.',
            questions: [
              {
                id: 'ch03-read1-q1', numberLabel: '①', promptJa: 'はたな：最近[さいきん]、忙[いそが]しいですか？',
                image: '/images/ch03/reading1-q1.png', imageAlt: 'Tin nhắn từ Hatana: 最近、忙しいですか？',
                options: [
                  { id: 'a', label: 'a. はい、昔[むかし]は 忙[いそが]しいです。' },
                  { id: 'b', label: 'b. いいえ、最近[さいきん]は 忙[いそが]しいです。' },
                  { id: 'c', label: 'c. ええ、最近[さいきん]は 忙[いそが]しいです。' },
                ],
                canonicalAnswer: 'c', acceptedAnswers: ['c'],
                translationVi: 'c. ええ、最近は 忙しいです。(Vâng, dạo gần đây tôi bận.)',
                translationSource: 'book',
                explanationVi: '★ a sai logic & sai thì (昔 phải dùng 忙しかったです); b mâu thuẫn vì いいえ phải đi với 忙しくないです.',
              },
              {
                id: 'ch03-read1-q2', numberLabel: '②', promptJa: 'ホアー：バーベキューは 楽[たの]しかったですが、寒[さむ]かったです。',
                image: '/images/ch03/reading1-q2.png', imageAlt: 'Bài đăng tiệc nướng BBQ của Hoa',
                options: [
                  { id: 'a', label: 'a. 楽[たの]しいですね。' },
                  { id: 'b', label: 'b. 残念[ざんねん]でしたね。' },
                  { id: 'c', label: 'c. 暑[あつ]いですね。' },
                ],
                canonicalAnswer: 'b', acceptedAnswers: ['b'],
                translationVi: 'b. 残念でしたね。(Tiếc nhỉ!)',
                translationSource: 'book',
                explanationVi: '★ Đề bài đang dùng thì quá khứ nên a (楽しいですね) và c (暑いですね) đều không phù hợp về thì và ngữ cảnh.',
              },
              {
                id: 'ch03-read1-q3', numberLabel: '③', promptJa: 'ホアー：この 店[みせ]は、安[やす]くて おいしいです！',
                image: '/images/ch03/reading1-q3.png', imageAlt: 'Bài đăng quán ăn của Hoa',
                options: [
                  { id: 'a', label: 'a. はい、店[みせ]ですよね。' },
                  { id: 'b', label: 'b. おいしくないですよね。' },
                  { id: 'c', label: 'c. いい 店[みせ]ですよね。' },
                ],
                canonicalAnswer: 'c', acceptedAnswers: ['c'],
                translationVi: 'c. いい 店ですよね。(Cửa hàng được đấy nhỉ!)',
                translationSource: 'book',
                explanationVi: '★ a và b đều không phù hợp với ngữ cảnh khen quán ăn rẻ và ngon.',
              },
              {
                id: 'ch03-read1-q4', numberLabel: '④', promptJa: 'ヤマダ：きれいな 町[まち]ですね！',
                image: '/images/ch03/reading1-q4.png', imageAlt: 'Bài đăng phong cảnh thị trấn đẹp',
                options: [
                  { id: 'a', label: 'a. 本当[ほんとう]に。' },
                  { id: 'b', label: 'b. どんな ところですか。' },
                  { id: 'c', label: 'c. 便利[べんり]です。' },
                ],
                canonicalAnswer: 'a', acceptedAnswers: ['a'],
                translationVi: 'a. 本当に。(Đúng thật.)',
                translationSource: 'book',
                explanationVi: '★ b ("Là một nơi như thế nào vậy?") và c ("Tiện lợi") không phù hợp logic đáp lại lời khen 「きれいな 町ですね！」.',
              },
            ],
          },
        ],
      },
      {
        id: 'ch03-read2',
        titleJa: '読[よ]む練習[れんしゅう] ❷',
        titleVi: 'Bài đọc 2 — Quảng cáo du lịch 東京・浅草旅行',
        image: '/images/ch03/reading2-brochure.png',
        imageAlt: 'Tờ quảng cáo du lịch Tokyo - Asakusa (Aプラン & Bプラン)',
        paragraphsJa: [
          '東京[とうきょう]・浅草[あさくさ]旅行[りょこう]：浅草[あさくさ]は 楽[たの]しい 所[ところ]です！古[ふる]い 建物[たてもの]も、新[あたら]しい 建物[たてもの]も あります！',
          '【浅草寺[せんそうじ]】雷門[かみなりもん]は 浅草[あさくさ]で 一番[いちばん] 有名[ゆうめい]です。',
          'Aプラン：浅草寺[せんそうじ]・仲見世通[なかみせどお]り（60分・2,000円）＋ 花[はな]やしき（150分・5,000円）＋ 隅田公園[すみだこうえん]（30分・無料[むりょう]）。',
          'Bプラン：すみだ水族館[すいぞくかん]（120分・3,000円）＋ プラネタリウム（45分・1,500円）＋ 東京[とうきょう]スカイツリー（60分・3,000円）。',
          'おすすめポイント：春[はる]が 一番[いちばん] きれいです。（※ 無料：miễn phí；プラン：kế hoạch, phương án；春：mùa xuân）',
        ],
        exercises: [
          {
            id: 'ch03-read2-ex1',
            titleJa: '読む練習 ❷ — Câu 1',
            titleVi: 'So sánh giá giữa Gói A và Gói B',
            type: 'multiple_choice',
            instructionVi: 'Đọc tờ quảng cáo du lịch ở trên và chọn đáp án đúng.',
            questions: [
              {
                id: 'ch03-read2-q1', numberLabel: '①',
                promptJa: 'Aプランと Bプランと どっちが 安[やす]いですか。',
                promptVi: 'Gói A và gói B thì cái nào rẻ hơn?',
                options: [
                  { id: 'A', label: 'A. Aプラン' },
                  { id: 'B', label: 'B. Bプラン' },
                ],
                canonicalAnswer: 'A', acceptedAnswers: ['A', 'Aプラン'],
                translationVi: 'A. Aプラン — Gói A: 2,000円 + 5,000円 + 無料 = 7,000円; Gói B: 3,000円 + 1,500円 + 3,000円 = 7,500円.',
                translationSource: 'book',
              },
            ],
          },
          {
            id: 'ch03-read2-ex2',
            titleJa: '読む練習 ❷ — Câu 2 & 3',
            titleVi: 'Trả lời câu hỏi theo tờ quảng cáo du lịch',
            type: 'text_input',
            instructionVi: 'Trả lời câu hỏi bằng tiếng Nhật dựa vào tờ quảng cáo du lịch ở trên.',
            questions: [
              {
                id: 'ch03-read2-q2', numberLabel: '②',
                promptJa: '東京[とうきょう]は、1年[ねん]で いつが 一番[いちばん] きれいですか。',
                promptVi: 'Ở Tokyo thì trong 1 năm khi nào là đẹp nhất?',
                canonicalAnswer: '春[はる]が 一番[いちばん] きれいです。',
                acceptedAnswers: ['春です', 'はるです', '春が一番きれいです', 'はるがいちばんきれいです'],
                translationVi: 'Mùa xuân (đẹp nhất).',
                translationSource: 'book',
              },
              {
                id: 'ch03-read2-q3', numberLabel: '③',
                promptJa: '浅草[あさくさ]で、どこが 一番[いちばん] 有名[ゆうめい]ですか。',
                promptVi: 'Ở Asakusa thì nơi nào nổi tiếng nhất?',
                canonicalAnswer: '浅草寺[せんそうじ]の 雷門[かみなりもん]です。',
                acceptedAnswers: ['「浅草寺」雷門です', '浅草寺雷門です', '雷門です', 'かみなりもんです', 'せんそうじのかみなりもんです'],
                translationVi: 'Kaminarimon ở chùa Sensouji.',
                translationSource: 'book',
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // NGHE HIỂU (聞く練習) — Audio 3-20, 3-21, 3-22
  // ===========================================================================
  listening: {
    id: 'ch03-listening',
    titleJa: '聞く練習',
    titleVi: 'Nghe hiểu — Chương 03',
    exercises: [
      {
        id: 'ch03-listen1',
        titleJa: '聞く練習 ❶',
        titleVi: 'Luyện nghe 1 — Nghe và chọn câu trả lời đúng (A / B)',
        type: 'multiple_choice',
        instructionVi: 'Nghe tiếng Nhật và chọn câu trả lời đúng (A hoặc B).',
        audioId: '3-20',
        questions: [
          {
            id: 'ch03-listen1-q1', numberLabel: '①', options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }],
            canonicalAnswer: 'A', acceptedAnswers: ['A'],
            translationVi: 'A: そうですね。(Đúng vậy nhỉ!)', translationSource: 'book',
            scriptJa: '① 最近[さいきん]、毎日[まいにち] 暑[あつ]いですね。 ／ A：そうですね。 ／ B：そうでしたか。',
            scriptVi: '① Gần đây, ngày nào cũng nóng nhỉ? / A: Đúng vậy nhỉ! / B: Vậy à?',
            explanationVi: '★ 「そうでしたか」 đang ở thì Quá khứ nên không phù hợp với ngữ cảnh trong đề bài.',
          },
          {
            id: 'ch03-listen1-q2', numberLabel: '②', options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }],
            canonicalAnswer: 'B', acceptedAnswers: ['B'],
            translationVi: 'B: 静かで いいところです。(Là một nơi tốt để sống và yên tĩnh.)', translationSource: 'book',
            scriptJa: '② ホイアンは どんな ところですか。 ／ A：静[しず]かで いいところでした。 ／ B：静[しず]かで いいところです。',
            scriptVi: '② Hội An là một nơi như thế nào? / A: Đã từng là một nơi rất tốt và yên tĩnh. / B: Là một nơi tốt và yên tĩnh.',
            explanationVi: '★ Câu A ở thì Quá khứ nên không phù hợp với câu hỏi ở thì hiện tại.',
          },
          {
            id: 'ch03-listen1-q3', numberLabel: '③', options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }],
            canonicalAnswer: 'B', acceptedAnswers: ['B'],
            translationVi: 'B: その スマホの ほうが いいです。(Chiếc điện thoại đó tốt hơn.)', translationSource: 'book',
            scriptJa: '③ この スマホと その スマホ、どっちが いいですか。 ／ A：その スマホは いいですね。 ／ B：その スマホの ほうが いいです。',
            scriptVi: '③ Chiếc điện thoại này và chiếc điện thoại đó, cái nào tốt hơn? / A: Chiếc điện thoại đó được đấy nhỉ? / B: Chiếc điện thoại đó tốt hơn.',
            explanationVi: '★ Câu A không phù hợp về ngữ pháp trong câu so sánh.',
          },
          {
            id: 'ch03-listen1-q4', numberLabel: '④', options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }],
            canonicalAnswer: 'A', acceptedAnswers: ['A'],
            translationVi: 'A: フォーが 一番 有名です。(Phở nổi tiếng nhất.)', translationSource: 'book',
            scriptJa: '④ ベトナム料理[りょうり]で、何[なに]が 一番[いちばん] 有名[ゆうめい]ですか。 ／ A：フォーが 一番[いちばん] 有名[ゆうめい]です。 ／ B：フォーの ほうが 有名[ゆうめい]です。',
            scriptVi: '④ Trong số món ăn Việt Nam thì món nào nổi tiếng nhất? / A: Phở nổi tiếng nhất. / B: Phở nổi tiếng hơn.',
            explanationVi: '★ Câu B dùng 「のほうが」 không phù hợp với câu hỏi so sánh nhất 「一番」.',
          },
          {
            id: 'ch03-listen1-q5', numberLabel: '⑤', options: [{ id: 'A', label: 'A' }, { id: 'B', label: 'B' }],
            canonicalAnswer: 'B', acceptedAnswers: ['B'],
            translationVi: 'B: 楽しかったです。(Đã rất là vui.)', translationSource: 'book',
            scriptJa: '⑤ バーベキューは どうでしたか。 ／ A：楽[たの]しいです。 ／ B：楽[たの]しかったです。',
            scriptVi: '⑤ Tiệc nướng ngoài trời thì thế nào? / A: Vui lắm. / B: Đã rất là vui.',
            explanationVi: '★ Câu A ở thì hiện tại nên không phù hợp với câu hỏi ở thì quá khứ.',
          },
        ],
      },
      {
        id: 'ch03-listen2',
        titleJa: '聞く練習 ❷',
        titleVi: 'Luyện nghe 2 — Nghe đoạn hội thoại và trả lời câu hỏi',
        type: 'text_input',
        instructionVi: 'Nghe đoạn hội thoại và trả lời câu hỏi.',
        audioId: '3-21',
        questions: [
          {
            id: 'ch03-listen2-q1', numberLabel: '①',
            promptJa: '料理[りょうり]は どうでしたか。', promptVi: 'Đồ ăn thì như thế nào?',
            canonicalAnswer: 'おいしかったですが、ちょっと 高[たか]かったです。',
            acceptedAnswers: ['おいしかったですが、ちょっと高かったです', 'おいしかったですがちょっとたかかったです'],
            translationVi: 'Đồ ăn ngon nhưng hơi đắt một chút.', translationSource: 'book',
            scriptJa: 'A：新[あたら]しい レストランは どうでしたか。 ／ B：きれいで、素敵[すてき]でした。 ／ A：そうですか。 ／ B：料理[りょうり]も おいしかったですが、ちょっと 高[たか]かったです。',
            scriptVi: 'A: Nhà hàng mới thì thế nào? / B: Sạch và đẹp. / A: Vậy à! / B: Đồ ăn thì cũng ngon, nhưng mà hơi đắt một chút.',
          },
          {
            id: 'ch03-listen2-q2', numberLabel: '②',
            promptJa: '3月[さんがつ]、東京[とうきょう]は 暑[あつ]いですか。', promptVi: 'Tháng 3 ở Tokyo có nóng không?',
            canonicalAnswer: 'いいえ、暑[あつ]くないです。',
            acceptedAnswers: ['いいえ、暑くないです', 'いいえ、あつくないです'],
            translationVi: 'Không, không nóng.', translationSource: 'book',
            scriptJa: 'A：東京[とうきょう]は 暑[あつ]いですか。 ／ B：6月[ろくがつ]から 9月[くがつ]までは 暑[あつ]いですが、10月[じゅうがつ]から 4月[しがつ]までは 暑[あつ]くないですよ。 ／ A：へえ。 ／ B：ホーチミンは どうですか。 ／ A：ホーチミンは ずっと 暑[あつ]いです。',
            scriptVi: 'A: Tokyo có nóng không? / B: Từ tháng 6 đến tháng 9 thì nóng, nhưng từ tháng 10 đến tháng 4 thì không nóng đâu. / A: Ồ?! / B: Thế TP.HCM thì thế nào? / A: TP.HCM thì lúc nào cũng nóng.',
          },
          {
            id: 'ch03-listen2-q3', numberLabel: '③',
            promptJa: '赤[あか]い かばんと 黒[くろ]い かばん、どっちが 安[やす]いですか。', promptVi: 'Chiếc cặp màu đỏ và chiếc cặp màu đen cái nào rẻ hơn?',
            canonicalAnswer: '赤[あか]い かばんの ほうが 安[やす]いです。',
            acceptedAnswers: ['赤いかばんのほうが安いです', 'あかいかばんのほうがやすいです'],
            translationVi: 'Chiếc cặp màu đỏ rẻ hơn.', translationSource: 'book',
            scriptJa: 'A：これと、これ、どっちが いいですか。 ／ B：赤[あか]い かばんの ほうが、黒[くろ]い かばんより 素敵[すてき]です。 ／ A：そうですか。…あ、この 赤[あか]い かばん、2,000円[えん]です！ ／ B：黒[くろ]い かばんは 5,000円[えん]ですよ。うん、赤[あか]い かばんの ほうが いいです！',
            scriptVi: 'A: Cái này với cái này, cái nào được hơn? / B: Chiếc cặp màu đỏ đẹp hơn chiếc cặp màu đen. / A: Vậy à? À, chiếc cặp màu đỏ này 2,000 yên. / B: Chiếc cặp màu đen còn 5,000 yên ấy! Ừ, chiếc cặp màu đỏ được hơn.',
          },
        ],
      },
      {
        id: 'ch03-listen3',
        titleJa: '聞く練習 ❸',
        titleVi: 'Luyện nghe 3 — Nghe hội thoại và trả lời câu hỏi',
        type: 'text_input',
        instructionVi: 'Nghe hội thoại và trả lời câu hỏi (* ブンボーフエ: Bún bò Huế).',
        audioId: '3-22',
        questions: [
          {
            id: 'ch03-listen3-q1', numberLabel: '①',
            promptJa: 'この レストランは 何[なん]の レストランですか。', promptVi: 'Nhà hàng này là nhà hàng về đồ ăn gì?',
            canonicalAnswer: 'ベトナム料理[りょうり]の レストランです。',
            acceptedAnswers: ['ベトナム料理のレストランです', 'ベトナムりょうりのレストランです'],
            translationVi: 'Là nhà hàng về đồ ăn Việt Nam.', translationSource: 'book',
            scriptJa: 'A：この 店[みせ]、素敵[すてき]ですね。 ／ B：はい。この 店[みせ]の ベトナム料理[りょうり]は 安[やす]くて おいしいですよ。 ／ A：いいですね。 ／ B：あ、ボー・ヌン。これ、おいしいですよ。 ／ A：何[なん]の 料理[りょうり]ですか。 ／ B：肉[にく]の 料理[りょうり]です。',
            scriptVi: 'A: Quán này đẹp nhỉ? / B: Ừ. Đồ ăn Việt Nam ở quán này rẻ và ngon đấy. / A: Được đấy nhỉ. / B: À, bò nướng. Cái này ngon đấy! / A: Món này là món gì vậy? / B: Món được làm từ thịt.',
          },
          {
            id: 'ch03-listen3-q2', numberLabel: '②',
            promptJa: 'ブンボーフエは 辛[から]いですか。', promptVi: 'Bún bò Huế có cay không?',
            canonicalAnswer: 'はい、ちょっと 辛[から]いです。',
            acceptedAnswers: ['はい、ちょっと辛いです', 'はい、ちょっとからいです', 'はい、辛いです'],
            translationVi: 'Có, hơi cay một chút.', translationSource: 'book',
            scriptJa: 'A：そうですか。いいですね。あ、あと、これは？ ／ B：ブンボーフエですか。おいしいですが、ちょっと 辛[から]いです。 ／ A：辛[から]い…。辛[から]くない 料理[りょうり]は？ ／ B：フォーは 辛[から]くないですよ。',
            scriptVi: 'A: Vậy à? Được đấy nhỉ! À, còn nữa, đây là món gì? / B: Bún bò Huế à? Ngon nhưng hơi cay một chút. / A: Cay thì... Có món không cay không? / B: Phở thì không cay đâu.',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // KIỂM TRA TỔNG HỢP (確認テスト)
  // ===========================================================================
  reviewTest: {
    id: 'ch03-review',
    titleJa: '確認テスト',
    titleVi: 'Kiểm tra tổng hợp — Chương 03',
    exercises: [
      {
        id: 'ch03-test1',
        titleJa: '問題❶',
        titleVi: 'Bài 1 — Điền từ vào chỗ trống (đánh dấu × nếu không cần điền)',
        type: 'fill_blank',
        instructionVi: 'Điền từ thích hợp vào trong dấu ngoặc ( ). Đánh dấu × (hoặc x) vào ( ) không cần điền.',
        questions: [
          {
            id: 'ch03-test1-q1', numberLabel: '①',
            contextLines: [{ speaker: 'A', textJa: 'この 店[みせ]、素敵[すてき]です（　　）。' }, { speaker: 'B', textJa: '本当[ほんとう]に。' }],
            blankHints: ['Ô trống'], canonicalAnswer: 'ね', acceptedAnswers: ['ね'],
            translationVi: 'A: Quán này đẹp nhỉ. / B: Đúng thật.', translationSource: 'assistant',
          },
          {
            id: 'ch03-test1-q2', numberLabel: '②',
            contextLines: [{ speaker: 'A', textJa: '毎日[まいにち]（　　）寒[さむ]いですね。' }, { speaker: 'B', textJa: 'そうですね。' }],
            blankHints: ['Ô trống'], canonicalAnswer: '×', acceptedAnswers: ['×', 'x', 'X', '✕'],
            translationVi: 'A: Ngày nào cũng lạnh nhỉ. / B: Đúng vậy. (Không cần điền trợ từ sau 毎日)', translationSource: 'assistant',
          },
          {
            id: 'ch03-test1-q3', numberLabel: '③',
            contextLines: [{ textJa: '東京[とうきょう]は 便利[べんり]（　①　）にぎやか（　②　）町[まち]です。' }],
            blankHints: ['Ô trống 1', 'Ô trống 2'], canonicalAnswer: 'で、な', acceptedAnswers: ['で、な', 'で,な', 'でな'],
            translationVi: 'Tokyo là thành phố tiện lợi và náo nhiệt.', translationSource: 'assistant',
          },
          {
            id: 'ch03-test1-q4', numberLabel: '④',
            contextLines: [{ textJa: '東京[とうきょう]は 便利[べんり]です（　　）、静[しず]かじゃないです。' }],
            blankHints: ['Ô trống'], canonicalAnswer: 'が', acceptedAnswers: ['が'],
            translationVi: 'Tokyo tiện lợi nhưng không yên tĩnh.', translationSource: 'assistant',
          },
          {
            id: 'ch03-test1-q5', numberLabel: '⑤',
            contextLines: [{ speaker: 'A', textJa: '日本[にほん]（　①　）どこ（　②　）一番[いちばん] 寒[さむ]いですか。' }, { speaker: 'B', textJa: '北海道[ほっかいどう]が 一番[いちばん] 寒[さむ]いです。' }],
            blankHints: ['Ô trống 1', 'Ô trống 2'], canonicalAnswer: 'で、が', acceptedAnswers: ['で、が', 'で,が', 'でが'],
            translationVi: 'A: Ở Nhật nơi nào lạnh nhất? / B: Hokkaido lạnh nhất.', translationSource: 'assistant',
          },
          {
            id: 'ch03-test1-q6', numberLabel: '⑥',
            contextLines: [{ textJa: 'この 町[まち]は、便利[べんり]で いい（　　）町[まち]ですね。' }],
            blankHints: ['Ô trống'], canonicalAnswer: '×', acceptedAnswers: ['×', 'x', 'X', '✕'],
            translationVi: 'Thị trấn này là một thị trấn tiện lợi và tốt nhỉ. (いい là Aい nên đứng thẳng trước danh từ 町)', translationSource: 'assistant',
          },
        ],
      },
      {
        id: 'ch03-test2',
        titleJa: '問題❷',
        titleVi: 'Bài 2 — Chia dạng đúng của từ theo bảng',
        type: 'fill_blank',
        instructionVi: 'Điền các dạng còn thiếu (Hiện tại KĐ / Quá khứ KĐ / Hiện tại PĐ / Quá khứ PĐ) theo bảng trong sách.',
        questions: [
          {
            id: 'ch03-test2-q1', numberLabel: '①',
            promptJa: '仕事[しごと]です ｜（　Quá khứ KĐ　）｜ 仕事[しごと]じゃないです ｜ 仕事[しごと]じゃなかったです',
            blankHints: ['Quá khứ KĐ'], canonicalAnswer: '仕事[しごと]でした', acceptedAnswers: ['しごとでした', '仕事でした'],
            translationVi: 'đã làm việc', translationSource: 'assistant',
          },
          {
            id: 'ch03-test2-q2', numberLabel: '②',
            promptJa: '静[しず]かです ｜ 静[しず]かでした ｜（　Hiện tại PĐ　）｜ 静[しず]かじゃなかったです',
            blankHints: ['Hiện tại PĐ'], canonicalAnswer: '静[しず]かじゃないです', acceptedAnswers: ['しずかじゃないです', '静かじゃないです'],
            translationVi: 'không yên tĩnh', translationSource: 'assistant',
          },
          {
            id: 'ch03-test2-q3', numberLabel: '③',
            promptJa: 'おいしいです ｜（　Quá khứ KĐ　）｜ おいしくないです ｜（　Quá khứ PĐ　）',
            blankHints: ['Quá khứ KĐ', 'Quá khứ PĐ'], canonicalAnswer: 'おいしかったです、おいしくなかったです', acceptedAnswers: ['おいしかったです、おいしくなかったです'],
            translationVi: 'đã ngon / đã không ngon', translationSource: 'assistant',
          },
          {
            id: 'ch03-test2-q4', numberLabel: '④',
            promptJa: '（　Hiện tại KĐ　）｜ 暑[あつ]かったです ｜（　Hiện tại PĐ　）｜（　Quá khứ PĐ　）',
            blankHints: ['Hiện tại KĐ', 'Hiện tại PĐ', 'Quá khứ PĐ'], canonicalAnswer: '暑[あつ]いです、暑[あつ]くないです、暑[あつ]くなかったです', acceptedAnswers: ['暑いです、暑くないです、暑くなかったです', 'あついです、あつくないです、あつくなかったです'],
            translationVi: 'nóng / không nóng / đã không nóng', translationSource: 'assistant',
          },
          {
            id: 'ch03-test2-q5', numberLabel: '⑤',
            promptJa: 'きれいです ｜（　Quá khứ KĐ　）｜（　Hiện tại PĐ　）｜（　Quá khứ PĐ　）',
            blankHints: ['Quá khứ KĐ', 'Hiện tại PĐ', 'Quá khứ PĐ'], canonicalAnswer: 'きれいでした、きれいじゃないです、きれいじゃなかったです', acceptedAnswers: ['きれいでした、きれいじゃないです、きれいじゃなかったです'],
            translationVi: 'đã đẹp / không đẹp / đã không đẹp', translationSource: 'assistant',
          },
        ],
      },
      {
        id: 'ch03-test3',
        titleJa: '問題❸',
        titleVi: 'Bài 3 — Hoàn thành hội thoại từ gợi ý trong ngoặc',
        type: 'text_input',
        instructionVi: 'Sử dụng các từ trong ngoặc để đặt câu và hoàn thành đoạn hội thoại dưới đây.',
        questions: [
          {
            id: 'ch03-test3-q1', numberLabel: '①',
            contextLines: [{ speaker: 'A', textJa: 'パーティーは 楽[たの]しかったですか。' }, { speaker: 'B', textJa: 'いいえ、あまり（楽[たの]しい）＿＿＿＿＿＿。' }],
            canonicalAnswer: '楽[たの]しくなかったです', acceptedAnswers: ['たのしくなかったです', '楽しくなかったです'],
            translationVi: 'Không, không vui lắm.', translationSource: 'assistant',
          },
          {
            id: 'ch03-test3-q2', numberLabel: '②',
            contextLines: [{ speaker: 'A', textJa: '（ハノイ・ホーチミン・どっち・有名[ゆうめい]）＿＿＿＿＿＿。' }, { speaker: 'B', textJa: 'ハノイの ほうが 有名[ゆうめい]です。' }],
            canonicalAnswer: 'ハノイと ホーチミンと どっちが 有名[ゆうめい]ですか', acceptedAnswers: ['ハノイとホーチミンとどっちが有名ですか', 'ハノイとホーチミンどっちが有名ですか', 'ハノイとホーチミンとどっちがゆうめいですか'],
            translationVi: 'Hà Nội và TP. Hồ Chí Minh nơi nào nổi tiếng hơn?', translationSource: 'assistant',
          },
          {
            id: 'ch03-test3-q3', numberLabel: '③',
            contextLines: [{ speaker: 'A', textJa: '（ベトナム料理[りょうり]・何[なに]・一番[いちばん]・有名[ゆうめい]）＿＿＿＿＿＿。' }, { speaker: 'B', textJa: 'フォーが 一番[いちばん] 有名[ゆうめい]です。' }],
            canonicalAnswer: 'ベトナム料理[りょうり]で 何[なに]が 一番[いちばん] 有名[ゆうめい]ですか', acceptedAnswers: ['ベトナム料理で何が一番有名ですか', 'ベトナムりょうりでなにがいちばんゆうめいですか'],
            translationVi: 'Trong các món ăn Việt Nam món nào nổi tiếng nhất?', translationSource: 'assistant',
          },
          {
            id: 'ch03-test3-q4', numberLabel: '④',
            contextLines: [{ speaker: 'A', textJa: 'この スカートと この ズボン、どっちが いいですか。' }, { speaker: 'B', textJa: '（どっち・素敵[すてき]）＿＿＿＿＿＿。' }],
            canonicalAnswer: 'どっちも 素敵[すてき]です', acceptedAnswers: ['どっちもすてきです', 'どっちも素敵です'],
            translationVi: 'Cái nào cũng đẹp.', translationSource: 'assistant',
          },
          {
            id: 'ch03-test3-q5', numberLabel: '⑤',
            contextLines: [{ speaker: 'A', textJa: 'ダナンは どんな 町[まち]ですか。' }, { speaker: 'B', textJa: '（静[しず]か・きれい・町[まち]）＿＿＿＿＿＿。' }],
            canonicalAnswer: '静[しず]かで きれいな 町[まち]です', acceptedAnswers: ['しずかできれいなまちです', '静かできれいな町です'],
            translationVi: 'Là một thành phố yên tĩnh và đẹp.', translationSource: 'assistant',
          },
          {
            id: 'ch03-test3-q6', numberLabel: '⑥',
            contextLines: [{ speaker: 'A', textJa: 'この 店[みせ]は、（とても・安[やす]い・おいしい・あまり・有名[ゆうめい]）＿＿＿＿＿＿（よ）ね。' }, { speaker: 'B', textJa: 'そうですね。不思議[ふしぎ]ですね。' }],
            canonicalAnswer: 'とても 安[やす]くて おいしいですが、あまり 有名[ゆうめい]じゃないです', acceptedAnswers: ['とても安くておいしいですが、あまり有名じゃないです', 'とてもやすくておいしいですがあまりゆうめいじゃないです'],
            translationVi: 'Quán này rất rẻ và ngon nhưng không nổi tiếng lắm (nhỉ).', translationSource: 'assistant',
          },
        ],
      },
      {
        id: 'ch03-test4',
        titleJa: '問題❹',
        titleVi: 'Bài 4 — Trả lời câu hỏi (Đáp án gợi ý)',
        type: 'open_note',
        instructionVi: 'Trả lời câu hỏi bằng tiếng Nhật theo thực tế của bạn và đối chiếu đáp án gợi ý.',
        questions: [
          { id: 'ch03-test4-q1', numberLabel: '①', promptJa: '最近[さいきん]、忙[いそが]しいですか。', promptVi: 'Dạo gần đây bạn có bận không?', canonicalAnswer: 'はい、忙[いそが]しいです。/ いいえ、忙[いそが]しくないです。', translationVi: 'Vâng, tôi bận. / Không, tôi không bận.', translationSource: 'assistant' },
          { id: 'ch03-test4-q2', numberLabel: '②', promptJa: '昨日[きのう]は 暑[あつ]かったですか。', promptVi: 'Hôm qua trời có nóng không?', canonicalAnswer: 'はい、暑[あつ]かったです。/ いいえ、暑[あつ]くなかったです。', translationVi: 'Vâng, trời đã nóng. / Không, trời không nóng.', translationSource: 'assistant' },
          { id: 'ch03-test4-q3', numberLabel: '③', promptJa: 'ベトナムで、どこが 一番[いちばん] 暑[あつ]いですか。', promptVi: 'Ở Việt Nam nơi nào nóng nhất?', canonicalAnswer: 'タインホアが 一番[いちばん] 暑[あつ]いです。', translationVi: 'Gợi ý: Thanh Hóa nóng nhất.', translationSource: 'assistant' },
          { id: 'ch03-test4-q4', numberLabel: '④', promptJa: '日本[にほん]と ベトナムと、どちらが 寒[さむ]いですか。', promptVi: 'Nhật Bản và Việt Nam nước nào lạnh hơn?', canonicalAnswer: '日本[にほん]の ほうが 寒[さむ]いです。', translationVi: 'Nhật Bản lạnh hơn.', translationSource: 'assistant' },
          { id: 'ch03-test4-q5', numberLabel: '⑤', promptJa: 'あなたが 住[す]んでいる 町[まち]は、どんな 町[まち]ですか。', promptVi: 'Thành phố bạn đang sống là thành phố như thế nào?', canonicalAnswer: 'きれいで にぎやかな 町[まち]です。', translationVi: 'Gợi ý: Là một thành phố đẹp và náo nhiệt.', translationSource: 'assistant' },
        ],
      },
    ],
  },

  // ===========================================================================
  // DANH SÁCH NGỮ PHÁP (文型リスト)
  // ===========================================================================
  grammarList: {
    id: 'ch03-list',
    titleJa: '文型リスト',
    titleVi: 'Danh sách ngữ pháp — Chương 03',
    instructionVi: 'Liệt kê toàn bộ 15 mẫu ngữ pháp trong Chương 03. Hãy tự ghi lại ý nghĩa và ví dụ vào ô ghi chú.',
    items: [
      { id: 'ch03-gl-1', number: '①', partCode: '3A', pattern: '（N は）Aい です', exampleJa: '今日[きょう]は 暑[あつ]いです。', meaningVi: 'N (có tính chất) Aい' },
      { id: 'ch03-gl-2', number: '②', partCode: '3A', pattern: '（N は）Aい くないです', exampleJa: '今日[きょう]は 暑[あつ]くないです。', meaningVi: 'N không có tính chất Aい' },
      { id: 'ch03-gl-3', number: '③', partCode: '3A', pattern: '（N は）Aな です', exampleJa: 'この レストランは とても 有名[ゆうめい]です。', meaningVi: 'N (có tính chất) Aな' },
      { id: 'ch03-gl-4', number: '④', partCode: '3A', pattern: '（N は）Aな じゃないです / じゃありません', exampleJa: 'この 駅[えき]は あまり 便利[べんり]じゃないです。', meaningVi: 'N không có tính chất Aな' },
      { id: 'ch03-gl-5', number: '⑤', partCode: '3A', pattern: '（N は）Aい / Aなですか', exampleJa: 'ハノイは にぎやかですか。', meaningVi: 'N có Aい / Aな không?' },
      { id: 'ch03-gl-6', number: '⑥', partCode: '3B', pattern: '（N は）Aい くて ＋ Aい / Aな です', exampleJa: 'この 店[みせ]は 安[やす]くて おいしいです。', meaningVi: 'N vừa Aい vừa Aい / Aな' },
      { id: 'ch03-gl-7', number: '⑦', partCode: '3B', pattern: '（N は）Aな で ＋ Aい / Aな です', exampleJa: 'この 町[まち]は 便利[べんり]で にぎやかです。', meaningVi: 'N vừa Aな vừa Aい / Aな' },
      { id: 'ch03-gl-8', number: '⑧', partCode: '3B', pattern: '（N は）どうですか', exampleJa: '学校[がっこう]は どうですか。', meaningVi: 'N thì thế nào?' },
      { id: 'ch03-gl-9', number: '⑨', partCode: '3B', pattern: '（N は）～が、～', exampleJa: 'この 店[みせ]は おいしいですが、安[やす]くないです。', meaningVi: 'N thì ～ nhưng ～' },
      { id: 'ch03-gl-10', number: '⑩', partCode: '3C', pattern: '（N は）Aい かったです ／ Aい くなかったです', exampleJa: 'バーベキューは 楽[たの]しかったです。', meaningVi: 'N đã / đã không Aい' },
      { id: 'ch03-gl-11', number: '⑪', partCode: '3C', pattern: '（N は）Aな でした ／ Aな じゃなかったです', exampleJa: '昨日[きのう]の パーティーは にぎやかでした。', meaningVi: 'N đã / đã không Aな' },
      { id: 'ch03-gl-12', number: '⑫', partCode: '3C', pattern: 'Aい / Aな N です ／（？）どんな N ですか', exampleJa: '広[ひろ]くて 明[あか]るい 部屋[へや]です。', meaningVi: 'N (mà) Aい / Aな ｜ N như thế nào?' },
      { id: 'ch03-gl-13', number: '⑬', partCode: '3D', pattern: 'N1 で từ để hỏi が 一番[いちばん] A ですか →（N1 で）N2 が 一番[いちばん] A です', exampleJa: '日本[にほん]で、どこが 一番[いちばん] 寒[さむ]いですか。', meaningVi: 'So sánh nhất: Trong N1 thì N2 là A nhất' },
      { id: 'ch03-gl-14', number: '⑭', partCode: '3D', pattern: 'N1 と N2（と）、どっち / どちらが A ですか → N1 / N2 の ほうが A です', exampleJa: 'あの 店[みせ]の ほうが おいしいですよ。', meaningVi: 'So sánh lựa chọn giữa 2 đối tượng' },
      { id: 'ch03-gl-15', number: '⑮', partCode: '3D', pattern: '（N1 は）N2 より A です', exampleJa: 'ベトナムは 日本[にほん]より 暑[あつ]いです。', meaningVi: 'So sánh hơn: N1 thì A hơn N2' },
    ],
  },
};
