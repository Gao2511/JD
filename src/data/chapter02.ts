import type { ChapterData } from '../types/book';

/**
 * Chương 02 — GUNGUN JOUTATSU! Tiếng Nhật sơ cấp N5 (Quyển 1, trang 51–82)
 * Source PDF: `2.CHƯƠNG 2-GUNGUN N5-Q1_260829.pdf` (32 pages)
 * Answer Key: `dapan_Q1.pdf` (pages 17–29)
 * Audio Tracks: `2-1` .. `2-15` (`public/audio/q1/2-*.mp3`)
 */
export const CHAPTER_DATA: ChapterData = {
  id: 'ch02',
  number: 2,
  volume: 'q1',
  titleJa: '第02課 昨日[きのう]は 休[やす]みでした。',
  titleVi: 'Chương 02 — Hôm qua là ngày nghỉ.',

  // =========================================================================
  // PARTS A, B, C
  // =========================================================================
  parts: [
    // -----------------------------------------------------------------------
    // PART 2A — 昨日は 休みでした。
    // -----------------------------------------------------------------------
    {
      id: 'ch02-a',
      partLetter: 'A',
      code: '2A',
      titleJa: '昨日[きのう]は 休[やす]みでした。',
      titleVi: 'Hôm qua là ngày nghỉ.',
      goalsVi: [
        'Có thể kể về sự vật, sự việc đã xảy ra trong quá khứ.',
        'Có thể phủ nhận một sự vật, sự việc trong quá khứ.',
      ],
      keyPatterns: [
        {
          ja: '① （N₁ は） N₂ でした',
          vi: 'N₁ (đã) là N₂',
        },
        {
          ja: '② （N₁ は） N₂ じゃなかったです / じゃありませんでした / ではありませんでした',
          vi: 'N₁ (đã) không phải là N₂',
        },
      ],
      vocab: {
        audioId: '2-1',
        words: [
          {
            id: 'ch02-a-v01',
            wordJa: '昨日[きのう]',
            readingKana: 'きのう',
            pitch: [
              { text: 'き', high: false },
              { text: 'の', high: true, drop: true },
              { text: 'う', high: false },
            ],
            meaningVi: 'hôm qua',
            noteVi: '(N) / (Adv.) — Cũng có trọng âm ngang: き‾のう',
          },
          {
            id: 'ch02-a-v02',
            wordJa: '一昨日[おととい]',
            readingKana: 'おととい',
            pitch: [
              { text: 'お', high: false },
              { text: 'とと', high: true, drop: true },
              { text: 'い', high: false },
            ],
            meaningVi: 'hôm kia',
            noteVi: '(N/Adv.)',
          },
          {
            id: 'ch02-a-v03',
            wordJa: '今朝[けさ]',
            readingKana: 'けさ',
            pitch: [
              { text: 'け', high: true, drop: true },
              { text: 'さ', high: false },
            ],
            meaningVi: 'sáng nay',
            noteVi: '(N/Adv.)',
          },
          {
            id: 'ch02-a-v04',
            wordJa: '先週[せんしゅう]',
            readingKana: 'せんしゅう',
            pitch: [
              { text: 'せ', high: false },
              { text: 'んしゅう', high: true },
            ],
            meaningVi: 'tuần trước',
            noteVi: '(N/Adv.)',
          },
          {
            id: 'ch02-a-v05',
            wordJa: '今週[こんしゅう]',
            readingKana: 'こんしゅう',
            pitch: [
              { text: 'こ', high: false },
              { text: 'んしゅう', high: true },
            ],
            meaningVi: 'tuần này',
            noteVi: '(N/Adv.)',
          },
          {
            id: 'ch02-a-v06',
            wordJa: '来週[らいしゅう]',
            readingKana: 'らいしゅう',
            pitch: [
              { text: 'ら', high: false },
              { text: 'いしゅう', high: true },
            ],
            meaningVi: 'tuần sau',
            noteVi: '(N/Adv.)',
          },
          {
            id: 'ch02-a-v07',
            wordJa: '誕生日[たんじょうび]',
            readingKana: 'たんじょうび',
            pitch: [
              { text: 'た', high: false },
              { text: 'んじょ', high: true, drop: true },
              { text: 'うび', high: false },
            ],
            meaningVi: 'sinh nhật',
            noteVi: '(N)',
          },
          {
            id: 'ch02-a-v08',
            wordJa: '指輪[ゆびわ]',
            readingKana: 'ゆびわ',
            pitch: [
              { text: 'ゆ', high: false },
              { text: 'びわ', high: true },
            ],
            meaningVi: 'nhẫn',
            noteVi: '(N)',
          },
          {
            id: 'ch02-a-v09',
            wordJa: 'うち',
            readingKana: 'うち',
            pitch: [
              { text: 'う', high: false },
              { text: 'ち', high: true },
            ],
            meaningVi: 'nhà',
            noteVi: '(N) Ngoài ra còn có nghĩa là "tôi, tớ" hay "chúng tôi"',
          },
          {
            id: 'ch02-a-v10',
            wordJa: '雨[あめ]',
            readingKana: 'あめ',
            pitch: [
              { text: 'あ', high: true, drop: true },
              { text: 'め', high: false },
            ],
            meaningVi: 'mưa',
            noteVi: '(N)',
          },
          {
            id: 'ch02-a-v11',
            wordJa: '晴[は]れ',
            readingKana: 'はれ',
            pitch: [
              { text: 'は', high: false },
              { text: 'れ', high: true },
            ],
            meaningVi: 'nắng',
            noteVi: '(N)',
          },
          {
            id: 'ch02-a-v12',
            wordJa: '曇[くも]り',
            readingKana: 'くもり',
            pitch: [
              { text: 'く', high: false },
              { text: 'もり', high: true },
            ],
            meaningVi: 'âm u, nhiều mây',
            noteVi: '(N)',
          },
          {
            id: 'ch02-a-v13',
            wordJa: 'アルバイト',
            readingKana: 'アルバイト',
            pitch: [
              { text: 'ア', high: false },
              { text: 'ルバ', high: true, drop: true },
              { text: 'イト', high: false },
            ],
            meaningVi: 'việc làm thêm',
            noteVi: '(N)',
          },
          {
            id: 'ch02-a-v14',
            wordJa: 'ゴールデンウィーク',
            readingKana: 'ゴールデンウィーク',
            pitch: [
              { text: 'ゴ', high: false },
              { text: 'ールデンウィ', high: true, drop: true },
              { text: 'ーク', high: false },
            ],
            meaningVi: 'tuần lễ vàng',
            noteVi: '(N)',
          },
          {
            id: 'ch02-a-v15',
            wordJa: 'プレゼント',
            readingKana: 'プレゼント',
            pitch: [
              { text: 'プ', high: false },
              { text: 'レ', high: true, drop: true },
              { text: 'ゼント', high: false },
            ],
            meaningVi: 'quà tặng',
            noteVi: '(N)',
          },
          {
            id: 'ch02-a-v16',
            wordJa: 'ずっと',
            readingKana: 'ずっと',
            pitch: [
              { text: 'ず', high: false },
              { text: 'っと', high: true },
            ],
            meaningVi: 'suốt',
            noteVi: '(Adv.)',
          },
          {
            id: 'ch02-a-v17',
            wordJa: '一日[ついたち]',
            readingKana: 'ついたち',
            pitch: [
              { text: 'つ', high: false },
              { text: 'いたち', high: true },
            ],
            meaningVi: 'ngày mùng 1',
          },
          {
            id: 'ch02-a-v18',
            wordJa: '二日[ふつか]',
            readingKana: 'ふつか',
            pitch: [
              { text: 'ふ', high: false },
              { text: 'つか', high: true },
            ],
            meaningVi: 'ngày mùng 2',
          },
          {
            id: 'ch02-a-v19',
            wordJa: '三日[みっか]',
            readingKana: 'みっか',
            pitch: [
              { text: 'み', high: false },
              { text: 'っか', high: true },
            ],
            meaningVi: 'ngày mùng 3',
          },
          {
            id: 'ch02-a-v20',
            wordJa: '四日[よっか]',
            readingKana: 'よっか',
            pitch: [
              { text: 'よ', high: false },
              { text: 'っか', high: true },
            ],
            meaningVi: 'ngày mùng 4',
          },
          {
            id: 'ch02-a-v21',
            wordJa: '五日[いつか]',
            readingKana: 'いつか',
            pitch: [
              { text: 'い', high: false },
              { text: 'つか', high: true },
            ],
            meaningVi: 'ngày mùng 5',
          },
          {
            id: 'ch02-a-v22',
            wordJa: '六日[むいか]',
            readingKana: 'むいか',
            pitch: [
              { text: 'む', high: false },
              { text: 'いか', high: true },
            ],
            meaningVi: 'ngày mùng 6',
          },
          {
            id: 'ch02-a-v23',
            wordJa: '七日[なのか]',
            readingKana: 'なのか',
            pitch: [
              { text: 'な', high: false },
              { text: 'のか', high: true },
            ],
            meaningVi: 'ngày mùng 7',
          },
          {
            id: 'ch02-a-v24',
            wordJa: '八日[ようか]',
            readingKana: 'ようか',
            pitch: [
              { text: 'よ', high: false },
              { text: 'うか', high: true },
            ],
            meaningVi: 'ngày mùng 8',
          },
          {
            id: 'ch02-a-v25',
            wordJa: '九日[ここのか]',
            readingKana: 'ここのか',
            pitch: [
              { text: 'こ', high: false },
              { text: 'このか', high: true },
            ],
            meaningVi: 'ngày mùng 9',
          },
          {
            id: 'ch02-a-v26',
            wordJa: '十日[とおか]',
            readingKana: 'とおか',
            pitch: [
              { text: 'と', high: false },
              { text: 'おか', high: true },
            ],
            meaningVi: 'ngày mùng 10',
          },
          {
            id: 'ch02-a-v27',
            wordJa: '～日[にち]',
            readingKana: '～にち',
            meaningVi: 'ngày ～',
            noteVi: '(Ngoại trừ một số trường hợp đặc biệt, từ ngày 11 ta có cách nói: Số đếm + にち)',
          },
          {
            id: 'ch02-a-v28',
            wordJa: '十四日[じゅうよっか]',
            readingKana: 'じゅうよっか',
            pitch: [
              { text: 'じゅ', high: true, drop: true },
              { text: 'うよっか', high: false },
            ],
            meaningVi: 'ngày 14',
          },
          {
            id: 'ch02-a-v29',
            wordJa: '二十日[はつか]',
            readingKana: 'はつか',
            pitch: [
              { text: 'は', high: false },
              { text: 'つか', high: true },
            ],
            meaningVi: 'ngày 20',
          },
        ],
        expressions: [
          {
            id: 'ch02-a-e01',
            wordJa: 'どうでしたか',
            readingKana: 'どうでしたか',
            pitch: [
              { text: 'ど', high: true, drop: true },
              { text: 'うでしたか', high: false },
            ],
            meaningVi: '... thế nào?',
            noteVi: '(Hỏi về cảm nhận của đối phương về một sự vật, sự việc trong quá khứ)',
          },
        ],
      },
      grammarPoints: [
        // Grammar ①
        {
          id: 'ch02-gp1',
          number: '①',
          pattern: '（N₁ は） N₂ でした',
          meaningVi: 'N₁ (đã) là N₂',
          situationVi: 'Tình huống 1: Mai và Yamada đang nói chuyện về quà sinh nhật.',
          dialogueImage: '/images/ch02/2a-sit1.png',
          dialogueImageAlt: 'Tình huống 1: Mai và Yamada nói chuyện về quà sinh nhật',
          audioId: '2-2',
          dialogueLines: [
            {
              speaker: 'マイ',
              textJa: '昨日[きのう]は 誕生日[たんじょうび]でしたよね。プレゼントは 何[なん]でしたか。',
              translationVi: 'Hôm qua là sinh nhật chị đúng không? Quà tặng là gì vậy ạ?',
            },
            {
              speaker: '山田[やまだ]',
              textJa: '指輪[ゆびわ]でした。',
              translationVi: 'Là chiếc nhẫn.',
            },
          ],
          explanationVi: [
            'Mẫu câu khẳng định trong quá khứ có vị ngữ là danh từ.',
            '「でした」 là dạng quá khứ của 「～です」.',
            'Tương tự thì Phi quá khứ, khi muốn tạo câu nghi vấn, chúng ta sẽ thêm 「か」 ở cuối câu.',
          ],
          examples: [
            {
              ja: '昨日[きのう]は 休[やす]みでした。',
              vi: 'Hôm qua là ngày nghỉ.',
            },
            {
              ja: '5日[いつか]は 誕生日[たんじょうび]でした。',
              vi: 'Ngày mùng 5 đã là sinh nhật tôi.',
            },
            {
              ja: 'これは 1,000円[えん]でした。',
              vi: 'Cái này đã (có giá) là 1.000 yên.',
            },
            {
              ja: 'A：昨日[きのう]は 仕事[しごと]でしたか。 ／ B：はい、仕事[しごと]でした。',
              vi: 'A: Hôm qua bạn có đi làm không? / B: Vâng, tôi đã đi làm.',
            },
          ],
          exercises: [
            {
              id: 'ch02-a-ex1',
              titleJa: '練習❶',
              titleVi: 'Luyện tập 1',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý và hoàn thành các câu dưới đây theo mẫu.',
              example: {
                promptJa: '田中[たなか]さん・学生[がくせい]',
                answerJa: '田中[たなか]さんは 学生[がくせい]でした。',
                translationVi: 'Anh Tanaka từng là học sinh/sinh viên.',
              },
              questions: [
                {
                  id: 'ch02-a-ex1-q1',
                  numberLabel: '①',
                  promptJa: '学校[がっこう]・先週[せんしゅう]・休[やす]み',
                  canonicalAnswer: '学校[がっこう]は 先週[せんしゅう]、休[やす]みでした。',
                  acceptedAnswers: [
                    '学校は先週休みでした',
                    '学校は先週、休みでした',
                    'がっこうはせんしゅうやすみでした',
                    'がっこうはせんしゅう、やすみでした',
                    '先週、学校は休みでした',
                    '先週学校は休みでした',
                  ],
                  translationVi: 'Tuần trước trường học đã nghỉ.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex1-q2',
                  numberLabel: '②',
                  promptJa: '今朝[けさ]・曇[くも]り',
                  canonicalAnswer: '今朝[けさ]は 曇[くも]りでした。',
                  acceptedAnswers: ['今朝は曇りでした', 'けさはくもりでした'],
                  translationVi: 'Sáng nay trời âm u (nhiều mây).',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex1-q3',
                  numberLabel: '③',
                  promptJa: '一昨日[おととい]・土曜日[どようび]',
                  canonicalAnswer: '一昨日[おととい]は 土曜日[どようび]でした。',
                  acceptedAnswers: ['一昨日は土曜日でした', 'おとといはどようびでした'],
                  translationVi: 'Hôm kia là thứ Bảy.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex1-q4',
                  numberLabel: '④',
                  promptJa: '10日[とおか]・誕生日[たんじょうび]',
                  canonicalAnswer: '10日[とおか]は 誕生日[たんじょうび]でした。',
                  acceptedAnswers: [
                    '10日は誕生日でした',
                    '十日は誕生日でした',
                    'とおかはたんじょうびでした',
                  ],
                  translationVi: 'Ngày mùng 10 đã là sinh nhật.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex1-q5',
                  numberLabel: '⑤',
                  promptJa: '日曜日[にちようび]・仕事[しごと]',
                  canonicalAnswer: '日曜日[にちようび]は 仕事[しごと]でした。',
                  acceptedAnswers: ['日曜日は仕事でした', 'にちようびはしごとでした'],
                  translationVi: 'Chủ nhật đã đi làm.',
                  translationSource: 'assistant',
                },
              ],
            },
          ],
        },

        // Grammar ②
        {
          id: 'ch02-gp2',
          number: '②',
          pattern: '（N₁ は） N₂ じゃなかったです / じゃありませんでした / ではありませんでした',
          meaningVi: 'N₁ (đã) không phải là N₂',
          situationVi: 'Tình huống 2: Tanaka đang nói chuyện với khách hàng trong buổi họp online.',
          dialogueImage: '/images/ch02/2a-sit2.png',
          dialogueImageAlt: 'Tình huống 2: Tanaka và khách hàng họp online nói về Tuần lễ Vàng',
          audioId: '2-3',
          dialogueLines: [
            {
              speaker: '田中[たなか]・客[きゃく]',
              textJa: 'こんにちは！ ／ こんにちは！',
              translationVi: 'Xin chào! / Xin chào!',
            },
            {
              speaker: '田中[たなか]',
              textJa: 'ゴールデンウィークは どうでしたか。',
              translationVi: 'Tuần lễ vàng vừa qua thế nào ạ?',
            },
            {
              speaker: '客[きゃく]',
              textJa: 'うちは、ずっと 仕事[しごと]でした。田中[たなか]さんは？',
              translationVi: 'Bên tôi thì làm việc suốt. Còn anh Tanaka thì sao?',
            },
            {
              speaker: '田中[たなか]',
              textJa: 'うちは、5日[いつか]まで 休[やす]みでした。6日[むいか]は 休[やす]みじゃなかったです。',
              translationVi: 'Bên tôi thì nghỉ đến mùng 5. Mùng 6 thì không phải ngày nghỉ.',
            },
          ],
          explanationVi: [
            'Mẫu câu phủ định trong quá khứ có vị ngữ là danh từ.',
            '「じゃなかったです / じゃありませんでした / ではありませんでした」 là dạng phủ định của 「でした」.',
          ],
          examples: [
            {
              ja: '昨日[きのう]は 仕事[しごと]じゃなかったです ／ じゃありませんでした ／ ではありませんでした。',
              vi: 'Hôm qua tôi (đã) không đi làm.',
            },
            {
              ja: '6日[むいか]は 休[やす]みじゃなかったです ／ じゃありませんでした ／ ではありませんでした。',
              vi: 'Ngày mùng 6 (đã) không phải là ngày nghỉ.',
            },
            {
              ja: 'A：昨日[きのう]は 仕事[しごと]でしたか。 ／ B：いいえ、仕事[しごと]じゃなかったです。休[やす]みでした。',
              vi: 'A: Hôm qua bạn có đi làm không? / B: Không, tôi không phải đi làm. Tôi được nghỉ.',
            },
          ],
          exercises: [
            {
              id: 'ch02-a-ex2',
              titleJa: '練習❷',
              titleVi: 'Luyện tập 2',
              type: 'text_input',
              instructionVi: 'Đặt câu dựa theo mẫu dưới đây.',
              example: {
                promptJa: '1. 昨日[きのう]・雨[あめ]・〇 / ×　　2. 明日[あした]・雨[あめ]・〇 / ×',
                answerJa:
                  '1. 昨日[きのう]は 雨[あめ]でした。／ 昨日[きのう]は 雨[あめ]じゃなかったです。　2. 明日[あした]は 雨[あめ]です。／ 明日[あした]は 雨[あめ]じゃないです。',
                translationVi:
                  '1. Hôm qua trời mưa / không mưa. 2. Ngày mai trời mưa / không mưa.',
              },
              questions: [
                {
                  id: 'ch02-a-ex2-q1',
                  numberLabel: '①',
                  promptJa: '昨日[きのう]・休[やす]み・〇',
                  canonicalAnswer: '昨日[きのう]は 休[やす]みでした。',
                  acceptedAnswers: ['昨日は休みでした', 'きのうはやすみでした'],
                  translationVi: 'Hôm qua là ngày nghỉ.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex2-q2',
                  numberLabel: '②',
                  promptJa: '明日[あした]・仕事[しごと]・×',
                  canonicalAnswer: '明日[あした]は 仕事[しごと]じゃないです。',
                  acceptedAnswers: [
                    '明日は仕事じゃないです',
                    '明日は仕事じゃありません',
                    '明日は仕事ではありません',
                    'あしたはしごとじゃないです',
                    'あしたはしごとじゃありません',
                    'あしたはしごとではありません',
                  ],
                  translationVi: 'Ngày mai không phải đi làm.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex2-q3',
                  numberLabel: '③',
                  promptJa: '一昨日[おととい]・誕生日[たんじょうび]・〇',
                  canonicalAnswer: '一昨日[おととい]は 誕生日[たんじょうび]でした。',
                  acceptedAnswers: ['一昨日は誕生日でした', 'おとといはたんじょうびでした'],
                  translationVi: 'Hôm kia là sinh nhật.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex2-q4',
                  numberLabel: '④',
                  promptJa: '一昨日[おととい]・仕事[しごと]・×',
                  canonicalAnswer: '一昨日[おととい]は 仕事[しごと]じゃなかったです。',
                  acceptedAnswers: [
                    '一昨日は仕事じゃなかったです',
                    '一昨日は仕事じゃありませんでした',
                    '一昨日は仕事ではありませんでした',
                    'おとといはしごとじゃなかったです',
                    'おとといはしごとじゃありませんでした',
                    'おとといはしごとではありませんでした',
                  ],
                  translationVi: 'Hôm kia đã không đi làm.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex2-q5',
                  numberLabel: '⑤',
                  promptJa: '明後日[あさって]・雨[あめ]・〇',
                  canonicalAnswer: '明後日[あさって]は 雨[あめ]です。',
                  acceptedAnswers: ['明後日は雨です', 'あさってはあめです'],
                  translationVi: 'Ngày kia trời mưa.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex2-q6',
                  numberLabel: '⑥',
                  promptJa: '先週[せんしゅう]・ずっと・晴[は]れ・〇',
                  canonicalAnswer: '先週[せんしゅう]は ずっと 晴[は]れでした。',
                  acceptedAnswers: ['先週はずっと晴れでした', 'せんしゅうはずっとはれでした'],
                  translationVi: 'Tuần trước trời nắng suốt.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex2-q7',
                  numberLabel: '⑦',
                  promptJa: '昨日[きのう]・アルバイト・×',
                  canonicalAnswer: '昨日[きのう]は アルバイトじゃなかったです。',
                  acceptedAnswers: [
                    '昨日はアルバイトじゃなかったです',
                    '昨日はアルバイトじゃありませんでした',
                    '昨日はアルバイトではありませんでした',
                    'きのうはアルバイトじゃなかったです',
                    'きのうはアルバイトじゃありませんでした',
                    'きのうはアルバイトではありませんでした',
                  ],
                  translationVi: 'Hôm qua không có việc làm thêm.',
                  translationSource: 'assistant',
                },
              ],
            },
            {
              id: 'ch02-a-ex3',
              titleJa: '練習❸（会話）',
              titleVi: 'Luyện tập 3 (Hội thoại)',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý và hoàn thành các đoạn hội thoại sau.',
              example: {
                promptJa: '1. 昨日[きのう]・雨[あめ] ×　　2. 今日[きょう]・休[やす]み 〇',
                answerJa:
                  '1. A：昨日[きのう]は 雨[あめ]でしたか。 B：いいえ、雨[あめ]じゃなかったです。　2. A：今日[きょう]は 休[やす]みですか。 B：はい、休[やす]みです。',
                translationVi:
                  '1. A: Hôm qua trời có mưa không? B: Không, trời không mưa. 2. A: Hôm nay là ngày nghỉ à? B: Vâng, là ngày nghỉ.',
              },
              questions: [
                {
                  id: 'ch02-a-ex3-q1',
                  numberLabel: '①',
                  promptJa: '一昨日[おととい]・アルバイト　×',
                  canonicalAnswer:
                    'A：一昨日[おととい]は アルバイトでしたか。 B：いいえ、アルバイトじゃなかったです。',
                  acceptedAnswers: [
                    'A：一昨日はアルバイトでしたか。B：いいえ、アルバイトじゃなかったです。',
                    '一昨日はアルバイトでしたか。いいえ、アルバイトじゃなかったです。',
                    '一昨日はアルバイトでしたか。いいえ、アルバイトじゃありませんでした。',
                    'おとといはアルバイトでしたか。いいえ、アルバイトじゃなかったです。',
                  ],
                  translationVi: 'A: Hôm kia bạn có đi làm thêm không? / B: Không, tôi không đi làm thêm.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex3-q2',
                  numberLabel: '②',
                  promptJa: '明日[あした]・仕事[しごと]　〇',
                  canonicalAnswer: 'A：明日[あした]は 仕事[しごと]ですか。 B：はい、仕事[しごと]です。',
                  acceptedAnswers: [
                    'A：明日は仕事ですか。B：はい、仕事です。',
                    '明日は仕事ですか。はい、仕事です。',
                    'あしたはしごとですか。はい、しごとです。',
                  ],
                  translationVi: 'A: Ngày mai bạn có đi làm không? / B: Vâng, tôi có đi làm.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex3-q3',
                  numberLabel: '③',
                  promptJa: '昨日[きのう]・晴[は]れ　〇',
                  canonicalAnswer: 'A：昨日[きのう]は 晴[は]れでしたか。 B：はい、晴[は]れでした。',
                  acceptedAnswers: [
                    'A：昨日は晴れでしたか。B：はい、晴れでした。',
                    '昨日は晴れでしたか。はい、晴れでした。',
                    'きのうははれでしたか。はい、はれでした。',
                  ],
                  translationVi: 'A: Hôm qua trời có nắng không? / B: Vâng, trời đã nắng.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-a-ex3-q4',
                  numberLabel: '④',
                  promptJa: '明後日[あさって]・仕事[しごと]　×',
                  canonicalAnswer:
                    'A：明後日[あさって]は 仕事[しごと]ですか。 B：いいえ、仕事[しごと]じゃないです。',
                  acceptedAnswers: [
                    'A：明後日は仕事ですか。B：いいえ、仕事じゃないです。',
                    '明後日は仕事ですか。いいえ、仕事じゃないです。',
                    '明後日は仕事ですか。いいえ、仕事じゃありません。',
                    'あさってはしごとですか。いいえ、しごとじゃないです。',
                  ],
                  translationVi: 'A: Ngày kia bạn có đi làm không? / B: Không, tôi không đi làm.',
                  translationSource: 'assistant',
                },
              ],
            },
          ],
        },
      ],
      basicExercises: [
        // 2A 基本練習 練習❶ (matching)
        {
          id: 'ch02-a-basic1',
          titleJa: '基本練習 練習❶',
          titleVi: 'Luyện tập căn bản 1',
          type: 'matching',
          instructionVi: 'Nối các câu tiếng Việt có nghĩa tương ứng với câu tiếng Nhật dưới đây.',
          questions: [
            {
              id: 'ch02-a-basic1-q1',
              numberLabel: '①–⑤',
              matchingPairs: [
                {
                  id: 'ch02-a-b1-p1',
                  leftJa: '① 昨日[きのう]は 休[やす]みでした。',
                  rightId: 'B',
                  rightJa: 'Hôm qua là ngày nghỉ.',
                },
                {
                  id: 'ch02-a-b1-p2',
                  leftJa: '② 今日[きょう]は 仕事[しごと]でしたか。いいえ、休[やす]みでした。',
                  rightId: 'D',
                  rightJa: 'Hôm nay bạn đã làm việc à? Không, hôm nay tôi nghỉ.',
                },
                {
                  id: 'ch02-a-b1-p3',
                  leftJa: '③ 一昨日[おととい]は 仕事[しごと]じゃなかったです。',
                  rightId: 'E',
                  rightJa: 'Hôm kia tôi không làm việc.',
                },
                {
                  id: 'ch02-a-b1-p4',
                  leftJa: '④ 私[わたし]は 教師[きょうし]でした。',
                  rightId: 'A',
                  rightJa: 'Tôi đã từng là giáo viên.',
                },
                {
                  id: 'ch02-a-b1-p5',
                  leftJa: '⑤ 5日[いつか]まで ずっと 休[やす]みでした。',
                  rightId: 'C',
                  rightJa: 'Tôi đã nghỉ suốt đến mùng 5.',
                },
              ],
              canonicalAnswer: '①-B, ②-D, ③-E, ④-A, ⑤-C',
              translationVi:
                '①-B: Hôm qua là ngày nghỉ. / ②-D: Hôm nay bạn đã làm việc à? Không, hôm nay tôi nghỉ. / ③-E: Hôm kia tôi không làm việc. / ④-A: Tôi đã từng là giáo viên. / ⑤-C: Tôi đã nghỉ suốt đến mùng 5.',
              translationSource: 'book',
            },
          ],
        },
        // 2A 基本練習 練習❷ (listening A/B — Audio 2-4)
        {
          id: 'ch02-a-basic2',
          titleJa: '基本練習 練習❷',
          titleVi: 'Luyện tập căn bản 2 (Nghe hiểu)',
          type: 'multiple_choice',
          instructionVi: 'Nghe và chọn câu tiếng Nhật có nghĩa tương ứng với câu tiếng Việt dưới đây.',
          audioId: '2-4',
          questions: [
            {
              id: 'ch02-a-basic2-q1',
              numberLabel: '①',
              promptVi: 'Hôm qua tôi đã làm việc.',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'A',
              acceptedAnswers: ['A'],
              translationVi: 'Hôm qua tôi đã làm việc. (A: 昨日は 仕事でした。)',
              translationSource: 'book',
              scriptJa: 'A: 昨日[きのう]は 仕事[しごと]でした。\nB: 今日[きょう]は 仕事[しごと]です。',
            },
            {
              id: 'ch02-a-basic2-q2',
              numberLabel: '②',
              promptVi: 'Hôm kia là ngày nghỉ.',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'A',
              acceptedAnswers: ['A'],
              translationVi: 'Hôm kia là ngày nghỉ. (A: 一昨日は 休みでした。)',
              translationSource: 'book',
              scriptJa:
                'A: 一昨日[おととい]は 休[やす]みでした。\nB: 一昨日[おととい]は 休[やす]みじゃなかったです。',
            },
            {
              id: 'ch02-a-basic2-q3',
              numberLabel: '③',
              promptVi: 'Tôi sẽ nghỉ từ mùng 5.',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'A',
              acceptedAnswers: ['A'],
              translationVi: 'Tôi sẽ nghỉ từ mùng 5. (A: 5日から 休みです。)',
              translationSource: 'book',
              scriptJa: 'A: 5日[いつか]から 休[やす]みです。\nB: 5日[いつか]まで 休[やす]みでした。',
            },
            {
              id: 'ch02-a-basic2-q4',
              numberLabel: '④',
              promptVi: 'Sinh nhật vào mùng 5.',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'A',
              acceptedAnswers: ['A'],
              translationVi: 'Sinh nhật vào mùng 5. (A: 誕生日は 5日です。)',
              translationSource: 'book',
              scriptJa: 'A: 誕生日[たんじょうび]は 5日[いつか]です。\nB: 誕生日[たんじょうび]は 6日[むいか]です。',
            },
            {
              id: 'ch02-a-basic2-q5',
              numberLabel: '⑤',
              promptVi: 'Hôm qua bạn đã làm việc nhỉ ?',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'B',
              acceptedAnswers: ['B'],
              translationVi: 'Hôm qua bạn đã làm việc nhỉ? (B: 昨日は 仕事でしたよね。)',
              translationSource: 'book',
              scriptJa:
                'A: 昨日[きのう]は 仕事[しごと]じゃなかったですよね。\nB: 昨日[きのう]は 仕事[しごと]でしたよね。',
            },
          ],
        },
        // 2A 基本練習 練習❸ (ordering)
        {
          id: 'ch02-a-basic3',
          titleJa: '基本練習 練習❸',
          titleVi: 'Luyện tập căn bản 3',
          type: 'text_input',
          instructionVi: 'Sắp xếp các từ dưới đây thành các câu tiếng Nhật hoàn chỉnh.',
          questions: [
            {
              id: 'ch02-a-basic3-q1',
              numberLabel: '①',
              promptJa: '雨[あめ] / ずっと / 先週[せんしゅう] / でした / は',
              canonicalAnswer: '先週[せんしゅう]は ずっと 雨[あめ]でした。',
              acceptedAnswers: ['先週はずっと雨でした', 'せんしゅうはずっとあめでした'],
              translationVi: 'Tuần trước trời mưa suốt.',
              translationSource: 'assistant',
            },
            {
              id: 'ch02-a-basic3-q2',
              numberLabel: '②',
              promptJa: 'じゃなかったです / 休[やす]み / 昨日[きのう] / は',
              canonicalAnswer: '昨日[きのう]は 休[やす]みじゃなかったです。',
              acceptedAnswers: ['昨日は休みじゃなかったです', 'きのうはやすみじゃなかったです'],
              translationVi: 'Hôm qua không phải là ngày nghỉ.',
              translationSource: 'assistant',
            },
            {
              id: 'ch02-a-basic3-q3',
              numberLabel: '③',
              promptJa: '一昨日[おととい] / 誕生日[たんじょうび] / は / でした',
              canonicalAnswer: '一昨日[おととい]は 誕生日[たんじょうび]でした。',
              acceptedAnswers: ['一昨日は誕生日でした', 'おとといはたんじょうびでした'],
              translationVi: 'Hôm kia là sinh nhật.',
              translationSource: 'assistant',
            },
            {
              id: 'ch02-a-basic3-q4',
              numberLabel: '④',
              promptJa: '昨日[きのう] / でした。 / じゃないです / 今日[きょう] / 休[やす]み / 休[やす]み / は / は',
              canonicalAnswer: '昨日[きのう]は 休[やす]みでした。今日[きょう]は 休[やす]みじゃないです。',
              acceptedAnswers: [
                '昨日は休みでした。今日は休みじゃないです。',
                'きのうはやすみでした。きょうはやすみじゃないです。',
              ],
              translationVi: 'Hôm qua là ngày nghỉ. Hôm nay không phải ngày nghỉ.',
              translationSource: 'assistant',
            },
          ],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // PART 2B — これは 日本語の 本です。
    // -----------------------------------------------------------------------
    {
      id: 'ch02-b',
      partLetter: 'B',
      code: '2B',
      titleJa: 'これは 日本語[にほんご]の 本[ほん]です。',
      titleVi: 'Đây là sách tiếng Nhật.',
      goalsVi: [
        'Có thể hỏi và trả lời về chủ sở hữu hay nội dung, tính chất, chủng loại của đồ vật.',
        'Có thể hỏi và trả lời về nguyên liệu hay nguồn gốc, xuất xứ của sản phẩm.',
      ],
      keyPatterns: [
        {
          ja: '③ N₁(chủ sở hữu) の N₂ です　(?) 誰[だれ]の N₂ ですか',
          vi: 'N₂ của N₁ / N₂ của ai?',
        },
        {
          ja: '④ N₁(nội dung) の N₂ です　(?) 何[なん]の N₂ ですか',
          vi: 'N₂ về N₁ / N₂ về cái gì?',
        },
        {
          ja: '⑤ N₁(xuất xứ) の N₂ です　(?) どこの N₂ ですか',
          vi: 'N₂ của/từ N₁ / N₂ có nguồn gốc, xuất xứ ở đâu?',
        },
        {
          ja: '⑥ N₁(nguyên liệu) の N₂ です　(?) 何[なん]の N₂ ですか',
          vi: 'N₂ được làm từ N₁ / N₂ được làm từ gì?',
        },
      ],
      vocab: {
        audioId: '2-5',
        words: [
          {
            id: 'ch02-b-v01',
            wordJa: '誰[だれ]',
            readingKana: 'だれ',
            pitch: [
              { text: 'だ', high: true, drop: true },
              { text: 'れ', high: false },
            ],
            meaningVi: 'ai',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v02',
            wordJa: 'どなた',
            readingKana: 'どなた',
            pitch: [
              { text: 'ど', high: true, drop: true },
              { text: 'なた', high: false },
            ],
            meaningVi: 'ai',
            noteVi: '(N) cách nói lịch sự của 誰 (だれ)',
          },
          {
            id: 'ch02-b-v03',
            wordJa: '人[ひと]',
            readingKana: 'ひと',
            pitch: [
              { text: 'ひ', high: false },
              { text: 'と', high: true },
            ],
            meaningVi: 'người',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v04',
            wordJa: '本[ほん]',
            readingKana: 'ほん',
            pitch: [
              { text: 'ほ', high: true, drop: true },
              { text: 'ん', high: false },
            ],
            meaningVi: 'sách',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v05',
            wordJa: '家[いえ]',
            readingKana: 'いえ',
            pitch: [
              { text: 'い', high: false },
              { text: 'え', high: true },
            ],
            meaningVi: 'nhà',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v06',
            wordJa: '鍵[かぎ]',
            readingKana: 'かぎ',
            pitch: [
              { text: 'か', high: false },
              { text: 'ぎ', high: true },
            ],
            meaningVi: 'chìa khóa',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v07',
            wordJa: '傘[かさ]',
            readingKana: 'かさ',
            pitch: [
              { text: 'か', high: true, drop: true },
              { text: 'さ', high: false },
            ],
            meaningVi: 'cái ô',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v08',
            wordJa: '車[くるま]',
            readingKana: 'くるま',
            pitch: [
              { text: 'く', high: false },
              { text: 'るま', high: true },
            ],
            meaningVi: 'xe ô tô',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v09',
            wordJa: 'お菓子[かし]',
            readingKana: 'おかし',
            pitch: [
              { text: 'お', high: false },
              { text: 'か', high: true, drop: true },
              { text: 'し', high: false },
            ],
            meaningVi: 'bánh kẹo',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v10',
            wordJa: '豆[まめ]',
            readingKana: 'まめ',
            pitch: [
              { text: 'ま', high: false },
              { text: 'め', high: true },
            ],
            meaningVi: 'đậu',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v11',
            wordJa: '米[こめ]',
            readingKana: 'こめ',
            pitch: [
              { text: 'こ', high: false },
              { text: 'め', high: true },
            ],
            meaningVi: 'gạo',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v12',
            wordJa: 'お酒[さけ]',
            readingKana: 'おさけ',
            pitch: [
              { text: 'お', high: false },
              { text: 'さけ', high: true },
            ],
            meaningVi: 'rượu',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v13',
            wordJa: 'ぶどう',
            readingKana: 'ぶどう',
            pitch: [
              { text: 'ぶ', high: false },
              { text: 'どう', high: true },
            ],
            meaningVi: 'nho',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v14',
            wordJa: 'りんご',
            readingKana: 'りんご',
            pitch: [
              { text: 'り', high: false },
              { text: 'んご', high: true },
            ],
            meaningVi: 'táo',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v15',
            wordJa: 'CD',
            readingKana: 'シーディー',
            pitch: [
              { text: 'シ', high: false },
              { text: 'ーディ', high: true, drop: true },
              { text: 'ー', high: false },
            ],
            meaningVi: 'CD',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v16',
            wordJa: 'スマホ',
            readingKana: 'スマホ',
            pitch: [
              { text: 'ス', high: false },
              { text: 'マホ', high: true },
            ],
            meaningVi: 'điện thoại (thông minh)',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v17',
            wordJa: 'テレビ',
            readingKana: 'テレビ',
            pitch: [
              { text: 'テ', high: true, drop: true },
              { text: 'レビ', high: false },
            ],
            meaningVi: 'tivi',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v18',
            wordJa: 'パン',
            readingKana: 'パン',
            pitch: [
              { text: 'パ', high: true, drop: true },
              { text: 'ン', high: false },
            ],
            meaningVi: 'bánh mì',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v19',
            wordJa: 'ケーキ',
            readingKana: 'ケーキ',
            pitch: [
              { text: 'ケ', high: true, drop: true },
              { text: 'ーキ', high: false },
            ],
            meaningVi: 'bánh kem',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v20',
            wordJa: 'ワイン',
            readingKana: 'ワイン',
            pitch: [
              { text: 'ワ', high: true, drop: true },
              { text: 'イン', high: false },
            ],
            meaningVi: 'rượu vang',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v21',
            wordJa: 'バイク',
            readingKana: 'バイク',
            pitch: [
              { text: 'バ', high: true, drop: true },
              { text: 'イク', high: false },
            ],
            meaningVi: 'xe máy',
            noteVi: '(N) từ thường dùng trong cuộc sống',
          },
          {
            id: 'ch02-b-v22',
            wordJa: 'オートバイ',
            readingKana: 'オートバイ',
            pitch: [
              { text: 'オ', high: false },
              { text: 'ート', high: true, drop: true },
              { text: 'バイ', high: false },
            ],
            meaningVi: 'xe máy',
            noteVi: '(N) từ thường dùng trong tin tức, báo chí ...',
          },
          {
            id: 'ch02-b-v23',
            wordJa: 'カメラ',
            readingKana: 'カメラ',
            pitch: [
              { text: 'カ', high: true, drop: true },
              { text: 'メラ', high: false },
            ],
            meaningVi: 'máy ảnh',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v24',
            wordJa: 'チョコレート',
            readingKana: 'チョコレート',
            pitch: [
              { text: 'チョ', high: false },
              { text: 'コレ', high: true, drop: true },
              { text: 'ート', high: false },
            ],
            meaningVi: 'socola',
            noteVi: '(N)',
          },
          {
            id: 'ch02-b-v25',
            wordJa: 'この～',
            readingKana: 'この（おかし）',
            pitch: [
              { text: 'こ', high: false },
              { text: 'の', high: true },
              { text: '（お', high: false },
              { text: 'かし', high: true },
              { text: '）', high: false },
            ],
            meaningVi: '(cái bánh) này',
            noteVi: '(đứng trước và bổ nghĩa cho danh từ)',
          },
          {
            id: 'ch02-b-v26',
            wordJa: 'その～',
            readingKana: 'その（くるま）',
            pitch: [
              { text: 'そ', high: false },
              { text: 'の', high: true },
              { text: '（く', high: false },
              { text: 'るま', high: true },
              { text: '）', high: false },
            ],
            meaningVi: '(chiếc xe ô tô) đó',
            noteVi: '(đứng trước và bổ nghĩa cho danh từ)',
          },
          {
            id: 'ch02-b-v27',
            wordJa: 'あの～',
            readingKana: 'あの（いえ）',
            pitch: [
              { text: 'あ', high: false },
              { text: 'の', high: true },
              { text: '（い', high: false },
              { text: 'え', high: true },
              { text: '）', high: false },
            ],
            meaningVi: '(ngôi nhà) kia',
            noteVi: '(đứng trước và bổ nghĩa cho danh từ)',
          },
        ],
      },
      grammarPoints: [
        // Grammar ③
        {
          id: 'ch02-gp3',
          number: '③',
          pattern: 'N₁(chủ sở hữu) の N₂ です　(?) 誰[だれ]の N₂ ですか',
          meaningVi: 'N₂ của N₁ / (?) N₂ của ai ?',
          situationVi: 'Tình huống 3: Tanaka và Mai đang nói chuyện với nhau trong giờ nghỉ trưa.',
          dialogueImage: '/images/ch02/2b-sit3.png',
          dialogueImageAlt: 'Tình huống 3: Tanaka và Mai nói chuyện về cuốn sách Món ngon Việt Nam',
          audioId: '2-6',
          dialogueLines: [
            {
              speaker: '田中[たなか]',
              textJa: 'これ、誰[だれ]の 本[ほん]ですか。',
              translationVi: 'Đây là sách của ai vậy?',
            },
            {
              speaker: 'マイ',
              textJa: 'あ、私[わたし]の 本[ほん]です。',
              translationVi: 'À, là sách của tôi.',
            },
            {
              speaker: '田中[たなか]',
              textJa: '何[なん]の 本[ほん]ですか。',
              translationVi: 'Là sách về cái gì vậy?',
            },
            {
              speaker: 'マイ',
              textJa: 'ベトナム料理[りょうり]の 本[ほん]です。',
              translationVi: 'Là sách về ẩm thực Việt Nam.',
            },
          ],
          explanationVi: [
            '❶ Cách nói về chủ sở hữu của một đồ vật nào đó: N₁ là chủ sở hữu, N₂ là đối tượng được sở hữu.',
            '❷ Cách nói về mối quan hệ giữa hai chủ thể. Khi đó, N₂ có thể là người, động vật. Tuy nhiên, trong trường hợp này, N₂ sẽ không thể lược bỏ.',
          ],
          notesVi: [
            'Lưu ý: N₂ có thể được lược bỏ khi N₂ đã được nhắc đến trước đó hoặc người nghe đã rõ thông tin. Khi đó, câu có dạng: N₁ のです (Là của N₁).',
          ],
          examples: [
            {
              ja: 'A：この かばんは 誰[だれ]の かばんですか。 ／ B：ナムさんの かばんです。',
              vi: 'A: Cái cặp này là của ai vậy? / B: Là cặp của bạn Nam.',
            },
            {
              ja: 'A：これ、誰[だれ]の スマホですか。 ／ B：あ、私[わたし]のです。',
              vi: 'A: Cái này là điện thoại của ai vậy? / B: À, là của tôi.',
            },
            {
              ja: 'ナムさんは 私[わたし]の 学生[がくせい]です。',
              vi: 'Nam là sinh viên của tôi.',
            },
          ],
          exercises: [
            {
              id: 'ch02-b-ex1',
              titleJa: '練習❶（会話）',
              titleVi: 'Luyện tập 1 (Hội thoại)',
              type: 'text_input',
              instructionVi: 'Dựa vào tranh gợi ý và hoàn thành các đoạn hội thoại dưới đây.',
              example: {
                promptJa: '鍵[かぎ]・やまだ',
                answerJa: 'A：これ、誰[だれ]の 鍵[かぎ]ですか。 B：山田[やまだ]さんの 鍵[かぎ]です。',
                translationVi: 'A: Đây là chìa khóa của ai vậy? / B: Là chìa khóa của chị Yamada.',
              },
              questions: [
                {
                  id: 'ch02-b-ex1-q1',
                  numberLabel: '①',
                  image: '/images/ch02/2b-ex1-1.png',
                  imageAlt: 'Máy ảnh có thẻ tên イー',
                  promptVi: 'Đặt hội thoại A/B dựa vào tranh (máy ảnh — イー)',
                  canonicalAnswer: 'A：これ、誰[だれ]の カメラですか。 B：イーさんの カメラです。',
                  acceptedAnswers: [
                    'A：これ、誰のカメラですか。B：イーさんのカメラです。',
                    'これ、誰のカメラですか。イーさんのカメラです。',
                    'これは誰のカメラですか。イーさんのカメラです。',
                    'これ、だれのカメラですか。イーさんのカメラです。',
                  ],
                  translationVi: 'A: Đây là máy ảnh của ai vậy? / B: Là máy ảnh của bạn Lee.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex1-q2',
                  numberLabel: '②',
                  image: '/images/ch02/2b-ex1-2.png',
                  imageAlt: 'Cái ô có thẻ tên マイ',
                  promptVi: 'Đặt hội thoại A/B dựa vào tranh (cái ô — マイ)',
                  canonicalAnswer: 'A：これ、誰[だれ]の 傘[かさ]ですか。 B：マイさんの 傘[かさ]です。',
                  acceptedAnswers: [
                    'A：これ、誰の傘ですか。B：マイさんの傘です。',
                    'これ、誰の傘ですか。マイさんの傘です。',
                    'これは誰の傘ですか。マイさんの傘です。',
                    'これ、だれのかさですか。マイさんのかさです。',
                  ],
                  translationVi: 'A: Đây là cái ô của ai vậy? / B: Là cái ô của bạn Mai.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex1-q3',
                  numberLabel: '③',
                  image: '/images/ch02/2b-ex1-3.png',
                  imageAlt: 'Túi xách có thẻ tên たなか',
                  promptVi: 'Đặt hội thoại A/B dựa vào tranh (túi xách — たなか)',
                  canonicalAnswer: 'A：これ、誰[だれ]の かばんですか。 B：田中[たなか]さんの かばんです。',
                  acceptedAnswers: [
                    'A：これ、誰のかばんですか。B：田中さんのかばんです。',
                    'これ、誰のかばんですか。田中さんのかばんです。',
                    'これは誰のかばんですか。田中さんのかばんです。',
                    'これ、だれのかばんですか。たなかさんのかばんです。',
                  ],
                  translationVi: 'A: Đây là cái túi của ai vậy? / B: Là cái túi của anh Tanaka.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex1-q4',
                  numberLabel: '④',
                  image: '/images/ch02/2b-ex1-4.png',
                  imageAlt: 'Xe ô tô có thẻ tên ナム',
                  promptVi: 'Đặt hội thoại A/B dựa vào tranh (xe ô tô — ナム)',
                  canonicalAnswer: 'A：これ、誰[だれ]の 車[くるま]ですか。 B：ナムさんの 車[くるま]です。',
                  acceptedAnswers: [
                    'A：これ、誰の車ですか。B：ナムさんの車です。',
                    'これ、誰の車ですか。ナムさんの車です。',
                    'これは誰の車ですか。ナムさんの車です。',
                    'これ、だれのくるまですか。ナムさんのくるまです。',
                  ],
                  translationVi: 'A: Đây là xe ô tô của ai vậy? / B: Là xe ô tô của anh Nam.',
                  translationSource: 'assistant',
                },
              ],
            },
          ],
        },

        // Grammar ④
        {
          id: 'ch02-gp4',
          number: '④',
          pattern: 'N₁(nội dung) の N₂ です　(?) 何[なん]の N₂ ですか',
          meaningVi: 'N₂ về N₁ / (?) N₂ về cái gì ?',
          explanationVi: [
            '❸ Cách nói về nội dung, chủng loại của một đồ vật/ chủ thể nào đó.',
            'N₁ là nội dung, chủng loại của N₂.',
          ],
          notesVi: ['Lưu ý: N₂ trong trường hợp này không thể lược bỏ.'],
          examples: [
            { ja: '日本料理[にほんりょうり]の 本[ほん]', vi: 'Sách ẩm thực Nhật Bản' },
            { ja: 'ベトナム語[ご]の 本[ほん]', vi: 'Sách tiếng Việt' },
            { ja: '韓国語[かんこくご]の 学校[がっこう]', vi: 'Trường tiếng Hàn' },
            { ja: '英語[えいご]の 先生[せんせい]', vi: 'Giáo viên tiếng Anh' },
            {
              ja: 'A：その 本[ほん]は 何[なん]の 本[ほん]ですか。 ／ B：× 料理[りょうり]のです。 / 〇 料理[りょうり]の 本[ほん]です。',
              vi: 'A: Cuốn sách đó là sách về cái gì vậy? / B: Là sách nấu ăn.',
            },
          ],
          exercises: [
            {
              id: 'ch02-b-ex2',
              titleJa: '練習❷（会話）',
              titleVi: 'Luyện tập 2 (Hội thoại)',
              type: 'text_input',
              instructionVi: 'Dựa vào tranh gợi ý và hoàn thành các đoạn hội thoại dưới đây.',
              example: {
                promptJa: 'これ・車[くるま]の鍵[かぎ]',
                answerJa: 'A：これは 何[なん]の 鍵[かぎ]ですか。 B：車[くるま]の 鍵[かぎ]です。',
                translationVi: 'A: Đây là chìa khóa gì vậy? / B: Là chìa khóa ô tô.',
              },
              questions: [
                {
                  id: 'ch02-b-ex2-q1',
                  numberLabel: '①',
                  image: '/images/ch02/2b-ex2-1.png',
                  imageAlt: 'Đĩa CD tiếng Anh (これ)',
                  promptJa: 'これ・英語[えいご]・CD',
                  canonicalAnswer: 'A：これは 何[なん]の CD ですか。 B：英語[えいご]の CD です。',
                  acceptedAnswers: [
                    'A：これは何のCDですか。B：英語のCDです。',
                    'これは何のCDですか。英語のCDです。',
                    'これはなんのCDですか。えいごのCDです。',
                  ],
                  translationVi: 'A: Đây là đĩa CD về cái gì vậy? / B: Là đĩa CD tiếng Anh.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex2-q2',
                  numberLabel: '②',
                  image: '/images/ch02/2b-ex2-2.png',
                  imageAlt: 'Sách tiếng Trung (これ)',
                  promptJa: 'これ・中国語[ちゅうごくご]・本[ほん]',
                  canonicalAnswer: 'A：これは 何[なん]の 本[ほん]ですか。 B：中国語[ちゅうごくご]の 本[ほん]です。',
                  acceptedAnswers: [
                    'A：これは何の本ですか。B：中国語の本です。',
                    'これは何の本ですか。中国語の本です。',
                    'これはなんのほんですか。ちゅうごくごのほんです。',
                  ],
                  translationVi: 'A: Đây là sách về cái gì vậy? / B: Là sách tiếng Trung.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex2-q3',
                  numberLabel: '③',
                  image: '/images/ch02/2b-ex2-3.png',
                  imageAlt: 'Cô Trang dạy tiếng Nhật',
                  promptJa: 'チャンさん・日本語[にほんご]・先生[せんせい]',
                  canonicalAnswer:
                    'A：チャンさんは 何[なん]の 先生[せんせい]ですか。 B：日本語[にほんご]の 先生[せんせい]です。',
                  acceptedAnswers: [
                    'A：チャンさんは何の先生ですか。B：日本語の先生です。',
                    'チャンさんは何の先生ですか。日本語の先生です。',
                    'チャンさんはなんのせんせいですか。にほんごのせんせいです。',
                  ],
                  translationVi: 'A: Chị Trang là giáo viên dạy môn gì vậy? / B: Là giáo viên tiếng Nhật.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex2-q4',
                  numberLabel: '④',
                  image: '/images/ch02/2b-ex2-4.png',
                  imageAlt: 'Chìa khóa xe máy (それ)',
                  promptJa: 'それ・オートバイ・鍵[かぎ]',
                  canonicalAnswer:
                    'A：それは 何[なん]の 鍵[かぎ]ですか。 B：オートバイの 鍵[かぎ]です。',
                  acceptedAnswers: [
                    'A：それは何の鍵ですか。B：オートバイの鍵です。',
                    'それは何の鍵ですか。オートバイの鍵です。',
                    'それは何の鍵ですか。バイクの鍵です。',
                    'それはなんのかぎですか。オートバイのかぎです。',
                    'それはなんのかぎですか。バイクのかぎです。',
                  ],
                  translationVi: 'A: Đó là chìa khóa gì vậy? / B: Là chìa khóa xe máy.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex2-q5',
                  numberLabel: '⑤',
                  image: '/images/ch02/2b-ex2-5.png',
                  imageAlt: 'Sách CAMERA (それ)',
                  promptJa: 'それ・カメラ・本[ほん]',
                  canonicalAnswer: 'A：それは 何[なん]の 本[ほん]ですか。 B：カメラの 本[ほん]です。',
                  acceptedAnswers: [
                    'A：それは何の本ですか。B：カメラの本です。',
                    'それは何の本ですか。カメラの本です。',
                    'それはなんのほんですか。カメラのほんです。',
                  ],
                  translationVi: 'A: Đó là sách về cái gì vậy? / B: Là sách về máy ảnh.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex2-q6',
                  numberLabel: '⑥',
                  image: '/images/ch02/2b-ex2-6.png',
                  imageAlt: 'Công ty ô tô (会社・これ)',
                  promptJa: 'これ・車[くるま]・会社[かいしゃ]',
                  canonicalAnswer: 'A：これは 何[なん]の 会社[かいしゃ]ですか。 B：車[くるま]の 会社[かいしゃ]です。',
                  acceptedAnswers: [
                    'A：これは何の会社ですか。B：車の会社です。',
                    'これは何の会社ですか。車の会社です。',
                    'これはなんのかいしゃですか。くるまのかいしゃです。',
                  ],
                  translationVi: 'A: Đây là công ty về cái gì vậy? / B: Là công ty ô tô.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex2-q7',
                  numberLabel: '⑦',
                  image: '/images/ch02/2b-ex2-7.png',
                  imageAlt: 'Từ điển tiếng Anh (DICTIONARY・これ)',
                  promptJa: 'これ・英語[えいご]・辞書[じしょ]',
                  canonicalAnswer: 'A：これは 何[なん]の 辞書[じしょ]ですか。 B：英語[えいご]の 辞書[じしょ]です。',
                  acceptedAnswers: [
                    'A：これは何の辞書ですか。B：英語の辞書です。',
                    'これは何の辞書ですか。英語の辞書です。',
                    'これはなんのじしょですか。えいごのじしょです。',
                  ],
                  translationVi: 'A: Đây là từ điển gì vậy? / B: Là từ điển tiếng Anh.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex2-q8',
                  numberLabel: '⑧',
                  image: '/images/ch02/2b-ex2-8.png',
                  imageAlt: 'Thầy Lee dạy tiếng Hàn (イーさん)',
                  promptJa: 'イーさん・韓国語[かんこくご]・先生[せんせい]',
                  canonicalAnswer:
                    'A：イーさんは 何[なん]の 先生[せんせい]ですか。 B：韓国語[かんこくご]の 先生[せんせい]です。',
                  acceptedAnswers: [
                    'A：イーさんは何の先生ですか。B：韓国語の先生です。',
                    'イーさんは何の先生ですか。韓国語の先生です。',
                    'イーさんはなんのせんせいですか。かんこくごのせんせいです。',
                  ],
                  translationVi: 'A: Thầy Lee là giáo viên dạy môn gì vậy? / B: Là giáo viên tiếng Hàn.',
                  translationSource: 'assistant',
                },
              ],
            },
          ],
        },

        // Grammar ⑤
        {
          id: 'ch02-gp5',
          number: '⑤',
          pattern: 'N₁(xuất xứ) の N₂ です　(?) どこの N₂ ですか',
          meaningVi: 'N₂ của/ từ N₁ / (?) N₂ có nguồn gốc, xuất xứ ở đâu?',
          situationVi: 'Tình huống 4: Tanaka đang nói chuyện với Mai trong giờ nghỉ trưa.',
          dialogueImage: '/images/ch02/2b-sit4.png',
          dialogueImageAlt: 'Tình huống 4: Tanaka và Mai nói chuyện về bánh đậu xanh Việt Nam',
          audioId: '2-7',
          dialogueLines: [
            {
              speaker: '田中[たなか]',
              textJa: 'その お菓子[かし]は 何[なん]ですか。',
              translationVi: 'Bánh kẹo đó là gì vậy?',
            },
            {
              speaker: 'マイ',
              textJa: 'これは バイン・ダウ・サイン* です。ベトナムの お菓子[かし]です。',
              translationVi: 'Đây là bánh đậu xanh. Là bánh của Việt Nam.',
            },
            {
              speaker: '田中[たなか]',
              textJa: '何[なん]の お菓子[かし]ですか。',
              translationVi: 'Là bánh làm từ gì vậy?',
            },
            {
              speaker: 'マイ',
              textJa: '豆[まめ]の お菓子[かし]です。',
              translationVi: 'Là bánh làm từ đậu.',
            },
          ],
          explanationVi: [
            '❹ Cách nói về nguồn gốc, xuất xứ của một đồ vật/ chủ thể nào đó.',
            'N₁ là nguồn gốc, xuất xứ của N₂.',
          ],
          notesVi: [
            '* バイン・ダウ・サイン : bánh đậu xanh.',
            'Lưu ý: N₂ có thể được lược bỏ khi N₂ đã được nhắc đến trước đó hoặc đã rõ nghĩa.',
          ],
          examples: [
            {
              ja: 'A：ナムさんの オートバイは どこの オートバイですか。 ／ B：韓国[かんこく]の オートバイです。',
              vi: 'A: Xe máy của anh Nam là xe của nước nào vậy? / B: Là xe máy của Hàn Quốc.',
            },
            {
              ja: 'A：これは どこの ケーキですか。 ／ B：MoriMori の ケーキです。',
              vi: 'A: Đây là bánh của hãng nào/ bánh ở đâu vậy? / B: Là bánh của MoriMori.',
            },
            {
              ja: 'A：この お菓子[かし]、どこの（お菓子[かし]）ですか。 ／ B：ベトナムのです。',
              vi: 'A: Bánh kẹo này là bánh kẹo ở đâu thế? / B: Là bánh kẹo Việt Nam.',
            },
          ],
          exercises: [
            {
              id: 'ch02-b-ex3',
              titleJa: '練習❸（会話）',
              titleVi: 'Luyện tập 3 (Hội thoại)',
              type: 'text_input',
              instructionVi: 'Dựa vào tranh gợi ý và hoàn thành hội thoại theo mẫu.',
              example: {
                promptJa: '1. A：田中[たなか]さん　B：日本[にほん]　　2. A：それ　B：日本[にほん]',
                answerJa:
                  '1. A：田中[たなか]さんの 車[くるま]は どこの 車[くるま]ですか。 B：日本[にほん]の 車[くるま]です。　2. A：それは どこの 車[くるま]ですか。 B：日本[にほん]の 車[くるま]です。',
                translationVi:
                  '1. Xe của anh Tanaka là xe của nước nào? / Là xe của Nhật Bản. 2. Đó là xe của nước nào? / Là xe của Nhật Bản.',
              },
              questions: [
                {
                  id: 'ch02-b-ex3-q1',
                  numberLabel: '①',
                  image: '/images/ch02/2b-ex3-1.png',
                  imageAlt: 'Gói kẹo thập cẩm Việt Nam',
                  promptJa: 'A：それ　B：ベトナム',
                  canonicalAnswer: 'A：それは どこの お菓子[かし]ですか。 B：ベトナムの お菓子[かし]です。',
                  acceptedAnswers: [
                    'A：それはどこのお菓子ですか。B：ベトナムのお菓子です。',
                    'それはどこのお菓子ですか。ベトナムのお菓子です。',
                    'それはどこのおかしですか。ベトナムのおかしです。',
                    'それはどこのお菓子ですか。ベトナムのです。',
                  ],
                  translationVi: 'A: Đó là bánh kẹo của nước nào vậy? / B: Là bánh kẹo của Việt Nam.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex3-q2',
                  numberLabel: '②',
                  image: '/images/ch02/2b-ex3-2.png',
                  imageAlt: 'Máy ảnh Trung Quốc',
                  promptJa: 'A：ゆいさん　B：中国[ちゅうごく]',
                  canonicalAnswer:
                    'A：ゆいさんの カメラは どこの カメラですか。 B：中国[ちゅうごく]の カメラです。',
                  acceptedAnswers: [
                    'A：ゆいさんのカメラはどこのカメラですか。B：中国のカメラです。',
                    'ゆいさんのカメラはどこのカメラですか。中国のカメラです。',
                    'ゆいさんのカメラはどこのカメラですか。ちゅうごくのカメラです。',
                    'ゆいさんのカメラはどこのカメラですか。中国のです。',
                  ],
                  translationVi: 'A: Máy ảnh của Yui là máy ảnh của nước nào vậy? / B: Là máy ảnh của Trung Quốc.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex3-q3',
                  numberLabel: '③',
                  image: '/images/ch02/2b-ex3-3.png',
                  imageAlt: 'Tivi Nhật Bản',
                  promptJa: 'A：マイさん　B：日本[にほん]',
                  canonicalAnswer: 'A：マイさんの テレビは どこの テレビですか。 B：日本[にほん]の テレビです。',
                  acceptedAnswers: [
                    'A：マイさんのテレビはどこのテレビですか。B：日本のテレビです。',
                    'マイさんのテレビはどこのテレビですか。日本のテレビです。',
                    'マイさんのテレビはどこのテレビですか。にほんのテレビです。',
                    'マイさんのテレビはどこのテレビですか。日本のです。',
                  ],
                  translationVi: 'A: Tivi của Mai là tivi của nước nào vậy? / B: Là tivi của Nhật Bản.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex3-q4',
                  numberLabel: '④',
                  image: '/images/ch02/2b-ex3-4.png',
                  imageAlt: 'Món ăn Thái Lan',
                  promptJa: 'A：これ　B：タイ',
                  canonicalAnswer: 'A：これは どこの 料理[りょうり]ですか。 B：タイの 料理[りょうり]です。',
                  acceptedAnswers: [
                    'A：これはどこの料理ですか。B：タイの料理です。',
                    'これはどこの料理ですか。タイの料理です。',
                    'これはどこのりょうりですか。タイのりょうりです。',
                    'これはどこの料理ですか。タイのです。',
                  ],
                  translationVi: 'A: Đây là món ăn của nước nào vậy? / B: Là món ăn của Thái Lan.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex3-q5',
                  numberLabel: '⑤',
                  image: '/images/ch02/2b-ex3-5.png',
                  imageAlt: 'Rượu vang Pháp',
                  promptJa: 'A：それ　B：フランス',
                  canonicalAnswer: 'A：それは どこの ワインですか。 B：フランスの ワインです。',
                  acceptedAnswers: [
                    'A：それはどこのワインですか。B：フランスのワインです。',
                    'それはどこのワインですか。フランスのワインです。',
                    'それはどこのワインですか。フランスのです。',
                  ],
                  translationVi: 'A: Đó là rượu vang của nước nào vậy? / B: Là rượu vang của Pháp.',
                  translationSource: 'assistant',
                },
              ],
            },
            {
              id: 'ch02-b-ex3-open',
              titleJa: '練習❸（⑥ Trả lời tự do）',
              titleVi: 'Luyện tập 3 — Câu ⑥ (Trả lời tự do)',
              type: 'open_note',
              instructionVi: 'Đặt hội thoại hỏi và tự do trả lời về xuất xứ của chiếc túi.',
              questions: [
                {
                  id: 'ch02-b-ex3-q6',
                  numberLabel: '⑥',
                  image: '/images/ch02/2b-ex3-6.png',
                  imageAlt: 'Chiếc túi màu xanh lá',
                  promptJa: 'A：〇〇さん　B：trả lời tự do',
                  canonicalAnswer: 'A：〇〇さんの かばんは どこの かばんですか。 B：……の かばんです。',
                  translationVi: 'A: Cái túi của bạn 〇〇 là túi của nước/hãng nào vậy? / B: Là túi của …….',
                  translationSource: 'assistant',
                },
              ],
            },
          ],
        },

        // Grammar ⑥
        {
          id: 'ch02-gp6',
          number: '⑥',
          pattern: 'N₁(nguyên liệu) の N₂ です　(?) 何[なん]の N₂ ですか',
          meaningVi: 'N₂ được làm từ N₁ / (?) N₂ được làm từ gì?',
          explanationVi: [
            '❺ Cách nói về nguyên vật liệu làm nên một vật, món ăn, đồ uống... nào đó.',
            'N₁ là nguyên liệu tạo ra N₂.',
          ],
          notesVi: ['Lưu ý: N₂ trong trường hợp này không thể lược bỏ.'],
          examples: [
            {
              ja: 'A：それは 何[なん]の お菓子[かし]ですか。 ／ B：× 豆[まめ]のです。 / 〇 豆[まめ]の お菓子[かし]です。',
              vi: 'A: Đó là bánh kẹo gì thế? / B: Là bánh kẹo làm từ đỗ.',
            },
            {
              ja: 'これは りんごの ジュースです。',
              vi: 'Đây là nước ép táo.',
            },
          ],
          exercises: [
            {
              id: 'ch02-b-ex4',
              titleJa: '練習❹',
              titleVi: 'Luyện tập 4',
              type: 'text_input',
              instructionVi: 'Dựa vào tranh gợi ý và hoàn thành câu theo mẫu.',
              example: {
                promptJa: 'Bánh đậu xanh・豆[まめ]・お菓子[かし]',
                answerJa: 'Bánh đậu xanh は 豆[まめ]の お菓子[かし]です。',
                translationVi: 'Bánh đậu xanh là bánh làm từ đậu.',
              },
              questions: [
                {
                  id: 'ch02-b-ex4-q1',
                  numberLabel: '①',
                  image: '/images/ch02/2b-ex4-1.png',
                  imageAlt: 'Bánh kem socola',
                  promptJa: 'これ・チョコレート・ケーキ',
                  canonicalAnswer: 'これは チョコレートの ケーキです。',
                  acceptedAnswers: ['これはチョコレートのケーキです'],
                  translationVi: 'Đây là bánh kem socola.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex4-q2',
                  numberLabel: '②',
                  image: '/images/ch02/2b-ex4-2.png',
                  imageAlt: 'Rượu táo',
                  promptJa: 'これ・りんご・お酒[さけ]',
                  canonicalAnswer: 'これは りんごの お酒[さけ]です。',
                  acceptedAnswers: ['これはりんごのお酒です', 'これはりんごのおさけです'],
                  translationVi: 'Đây là rượu làm từ táo (rượu táo).',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex4-q3',
                  numberLabel: '③',
                  image: '/images/ch02/2b-ex4-3.png',
                  imageAlt: 'Bánh mì gạo',
                  promptJa: 'これ・米[こめ]・パン',
                  canonicalAnswer: 'これは 米[こめ]の パンです。',
                  acceptedAnswers: ['これは米のパンです', 'これはこめのパンです'],
                  translationVi: 'Đây là bánh mì làm từ gạo.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-b-ex4-q4',
                  numberLabel: '④',
                  image: '/images/ch02/2b-ex4-4.png',
                  imageAlt: 'Bánh gạo senbei Nhật Bản',
                  promptJa: '「せんべい」・日本[にほん]・米[こめ]・お菓子[かし]',
                  canonicalAnswer: '「せんべい」は 日本[にほん]の 米[こめ]の お菓子[かし]です。',
                  acceptedAnswers: [
                    '「せんべい」は日本の米のお菓子です',
                    'せんべいは日本の米のお菓子です',
                    'せんべいはにほんのこめのおかしです',
                  ],
                  translationVi: '“Senbei” là bánh làm từ gạo của Nhật Bản.',
                  translationSource: 'assistant',
                },
              ],
            },
          ],
        },
      ],
      supplements: [
        {
          id: 'ch02-b-sup',
          titleJa: '補足',
          titleVi: 'Bổ sung: Cách dùng 「この」「その」「あの」',
          paragraphsVi: [
            '「この」「その」「あの」 là các đại từ chỉ vật tương tự với 「これ」「それ」「あれ」. Tuy nhiên sau 「この」「その」「あの」 bắt buộc phải có danh từ đi kèm.',
            'Khi chỉ người, đặc biệt là những người ở gần vị trí người nói thì sử dụng 「この 人 (ひと)」、「その 人 (ひと)」 sẽ tạo cảm giác thất lễ. Vì vậy chúng ta nên sử dụng cách nói lịch sự: 「こちら（の方*）」、「そちら（の方）」. (* 方 [かた]: vị, ngài)',
          ],
          items: [
            {
              headingVi: 'Ví dụ 1',
              contentJa:
                '〇 あれは 日本語[にほんご]の 本[ほん]です。\n〇 あの 本[ほん]は 日本語[にほんご]の 本[ほん]です。\n× あの は 日本語[にほんご]の 本[ほん]です。',
              contentVi: '〇 Đó là sách tiếng Nhật. / 〇 Quyển sách đó là sách tiếng Nhật.',
            },
            {
              headingVi: 'Ví dụ 2',
              contentJa:
                '〇 田中[たなか]さんの 本[ほん]は これです。\n× 田中[たなか]さんの 本[ほん]は このです。',
              contentVi: '〇 Sách của Tanaka là quyển này.',
            },
          ],
        },
      ],
      basicExercises: [
        // 2B 基本練習 練習❶ (matching)
        {
          id: 'ch02-b-basic1',
          titleJa: '基本練習 練習❶',
          titleVi: 'Luyện tập căn bản 1',
          type: 'matching',
          instructionVi: 'Nối các câu tiếng Việt có nghĩa tương ứng với câu tiếng Nhật dưới đây.',
          questions: [
            {
              id: 'ch02-b-basic1-q1',
              numberLabel: '①–⑤',
              matchingPairs: [
                {
                  id: 'ch02-b-b1-p1',
                  leftJa: '① これは 豆[まめ]の お菓子[かし]ですか。',
                  rightId: 'D',
                  rightJa: 'Đây là bánh làm từ đậu à?',
                },
                {
                  id: 'ch02-b-b1-p2',
                  leftJa: '② それは 誰[だれ]の かばんですか。',
                  rightId: 'B',
                  rightJa: 'Đó là túi của ai?',
                },
                {
                  id: 'ch02-b-b1-p3',
                  leftJa: '③ この お菓子[かし]は ベトナムの お菓子[かし]です。',
                  rightId: 'E',
                  rightJa: 'Bánh này là bánh của Việt Nam.',
                },
                {
                  id: 'ch02-b-b1-p4',
                  leftJa: '④ それは 田中[たなか]さんの 本[ほん]じゃありません。',
                  rightId: 'A',
                  rightJa: 'Đó không phải là sách của Tanaka.',
                },
                {
                  id: 'ch02-b-b1-p5',
                  leftJa: '⑤ それは ベトナム料理[りょうり]の 本[ほん]ですよ。',
                  rightId: 'C',
                  rightJa: 'Đó là sách về món ăn Việt Nam đấy.',
                },
              ],
              canonicalAnswer: '①-D, ②-B, ③-E, ④-A, ⑤-C',
              translationVi:
                '①-D: Đây là bánh làm từ đậu à? / ②-B: Đó là túi của ai? / ③-E: Bánh này là bánh của Việt Nam. / ④-A: Đó không phải là sách của Tanaka. / ⑤-C: Đó là sách về món ăn Việt Nam đấy.',
              translationSource: 'book',
            },
          ],
        },
        // 2B 基本練習 練習❷ (listening A/B — Audio 2-8)
        {
          id: 'ch02-b-basic2',
          titleJa: '基本練習 練習❷',
          titleVi: 'Luyện tập căn bản 2 (Nghe hiểu)',
          type: 'multiple_choice',
          instructionVi: 'Nghe và chọn câu tiếng Nhật có nghĩa tương ứng với câu tiếng Việt dưới đây.',
          audioId: '2-8',
          questions: [
            {
              id: 'ch02-b-basic2-q1',
              numberLabel: '①',
              promptVi: 'Đây là sách gì?',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'A',
              acceptedAnswers: ['A'],
              translationVi: 'Đây là sách gì? (A: これ、何の 本ですか。)',
              translationSource: 'book',
              scriptJa: 'A: これ、何[なん]の 本[ほん]ですか。\nB: これ、誰[だれ]の 本[ほん]ですか。',
            },
            {
              id: 'ch02-b-basic2-q2',
              numberLabel: '②',
              promptVi: 'Đó là sách của tôi.',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'B',
              acceptedAnswers: ['B'],
              translationVi: 'Đó là sách của tôi. (B: それは 私の 本です。)',
              translationSource: 'book',
              scriptJa: 'A: それは 料理[りょうり]の 本[ほん]です。\nB: それは 私[わたし]の 本[ほん]です。',
            },
            {
              id: 'ch02-b-basic2-q3',
              numberLabel: '③',
              promptVi: 'Đây là bánh làm từ cái gì thế?',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'A',
              acceptedAnswers: ['A'],
              translationVi: 'Đây là bánh làm từ cái gì thế? (A: これは 何の お菓子ですか。)',
              translationSource: 'book',
              scriptJa: 'A: これは 何[なん]の お菓子[かし]ですか。\nB: これは 豆[まめ]の お菓子[かし]です。',
            },
            {
              id: 'ch02-b-basic2-q4',
              numberLabel: '④',
              promptVi: 'Đó là bánh của Việt Nam à?',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'B',
              acceptedAnswers: ['B'],
              translationVi: 'Đó là bánh của Việt Nam à? (B: それは ベトナムの お菓子ですか。)',
              translationSource: 'book',
              scriptJa:
                'A: これは ベトナムの お菓子[かし]です。\nB: それは ベトナムの お菓子[かし]ですか。',
            },
          ],
        },
        // 2B 基本練習 練習❸ (ordering)
        {
          id: 'ch02-b-basic3',
          titleJa: '基本練習 練習❸',
          titleVi: 'Luyện tập căn bản 3',
          type: 'text_input',
          instructionVi: 'Sắp xếp các từ dưới đây thành các câu tiếng Nhật hoàn chỉnh.',
          questions: [
            {
              id: 'ch02-b-basic3-q1',
              numberLabel: '①',
              promptJa: '何[なん] / 本[ほん] / の / これ / は / か / です',
              canonicalAnswer: 'これは 何[なん]の 本[ほん]ですか。',
              acceptedAnswers: ['これは何の本ですか', 'これはなんのほんですか'],
              translationVi: 'Đây là sách về cái gì vậy?',
              translationSource: 'assistant',
            },
            {
              id: 'ch02-b-basic3-q2',
              numberLabel: '②',
              promptJa: 'です / は / これ / お菓子[かし] / ベトナム / の',
              canonicalAnswer: 'これは ベトナムの お菓子[かし]です。',
              acceptedAnswers: ['これはベトナムのお菓子です', 'これはベトナムのおかしです'],
              translationVi: 'Đây là bánh kẹo của Việt Nam.',
              translationSource: 'assistant',
            },
            {
              id: 'ch02-b-basic3-q3',
              numberLabel: '③',
              promptJa: 'それ / 私[わたし] / は / 本[ほん] / の / です',
              canonicalAnswer: 'それは 私[わたし]の 本[ほん]です。',
              acceptedAnswers: ['それは私の本です', 'それはわたしのほんです'],
              translationVi: 'Đó là sách của tôi.',
              translationSource: 'assistant',
            },
            {
              id: 'ch02-b-basic3-q4',
              numberLabel: '④',
              promptJa: 'この / です / 何[なん] / お菓子[かし] / は / の / か / お菓子[かし]',
              canonicalAnswer: 'この お菓子[かし]は 何[なん]の お菓子[かし]ですか。',
              acceptedAnswers: ['このお菓子は何のお菓子ですか', 'このおかしはなんのおかしですか'],
              translationVi: 'Bánh kẹo này là bánh kẹo làm từ gì vậy?',
              translationSource: 'assistant',
            },
            {
              id: 'ch02-b-basic3-q5',
              numberLabel: '⑤',
              promptJa: '田中[たなか]さん / 本[ほん] / この / の / です / は / 本[ほん]',
              canonicalAnswer: 'この 本[ほん]は 田中[たなか]さんの 本[ほん]です。',
              acceptedAnswers: ['この本は田中さんの本です', 'このほんはたなかさんのほんです'],
              translationVi: 'Quyển sách này là sách của anh Tanaka.',
              translationSource: 'assistant',
            },
          ],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // PART 2C — 私は TOMOTA の 社員です。
    // -----------------------------------------------------------------------
    {
      id: 'ch02-c',
      partLetter: 'C',
      code: '2C',
      titleJa: '私[わたし]は TOMOTA の 社員[しゃいん]です。',
      titleVi: 'Tôi là nhân viên của công ty TOMOTA.',
      goalsVi: [
        'Có thể hỏi và trả lời về nơi sở thuộc của một cá nhân nào đó.',
        'Có thể liệt kê về đặc tính, chủng loại của người hoặc sự vật.',
      ],
      keyPatterns: [
        {
          ja: '⑦ N₁(nơi sở thuộc) の N₂',
          vi: 'N₂ của/ thuộc (cơ quan tổ chức) N₁',
        },
        {
          ja: '⑧ （N₁ は） N₂ で、 N₃ です',
          vi: 'N₁ là N₂ và là N₃',
        },
      ],
      vocab: {
        audioId: '2-9',
        words: [
          {
            id: 'ch02-c-v01',
            wordJa: '国[くに]',
            readingKana: 'くに',
            pitch: [
              { text: 'く', high: false },
              { text: 'に', high: true },
            ],
            meaningVi: 'đất nước, quê hương',
            noteVi: '(N)',
          },
          {
            id: 'ch02-c-v02',
            wordJa: '社員[しゃいん]',
            readingKana: 'しゃいん',
            pitch: [
              { text: 'しゃ', high: true, drop: true },
              { text: 'いん', high: false },
            ],
            meaningVi: 'nhân viên',
            noteVi: '(N)',
          },
          {
            id: 'ch02-c-v03',
            wordJa: '職員[しょくいん]',
            readingKana: 'しょくいん',
            pitch: [
              { text: 'しょ', high: false },
              { text: 'く', high: true, drop: true },
              { text: 'いん', high: false },
            ],
            meaningVi: 'nhân viên, công chức, viên chức',
            noteVi: '(N)',
          },
          {
            id: 'ch02-c-v04',
            wordJa: '作家[さっか]',
            readingKana: 'さっか',
            pitch: [
              { text: 'さ', high: false },
              { text: 'っか', high: true },
            ],
            meaningVi: 'nhà văn, tác giả',
            noteVi: '(N)',
          },
          {
            id: 'ch02-c-v05',
            wordJa: '運転手[うんてんしゅ]',
            readingKana: 'うんてんしゅ',
            pitch: [
              { text: 'う', high: false },
              { text: 'んて', high: true, drop: true },
              { text: 'んしゅ', high: false },
            ],
            meaningVi: 'tài xế',
            noteVi: '(N)',
          },
          {
            id: 'ch02-c-v06',
            wordJa: '大学[だいがく]',
            readingKana: 'だいがく',
            pitch: [
              { text: 'だ', high: false },
              { text: 'いがく', high: true },
            ],
            meaningVi: 'trường đại học',
            noteVi: '(N)',
          },
          {
            id: 'ch02-c-v07',
            wordJa: '昔[むかし]',
            readingKana: 'むかし',
            pitch: [
              { text: 'む', high: false },
              { text: 'かし', high: true },
            ],
            meaningVi: 'ngày xưa',
            noteVi: '(N/Adv.)',
          },
          {
            id: 'ch02-c-v08',
            wordJa: 'エンジニア',
            readingKana: 'エンジニア',
            pitch: [
              { text: 'エ', high: false },
              { text: 'ンジ', high: true, drop: true },
              { text: 'ニア', high: false },
            ],
            meaningVi: 'kĩ sư',
            noteVi: '(N)',
          },
          {
            id: 'ch02-c-v09',
            wordJa: 'カンパニー',
            readingKana: 'カンパニー',
            pitch: [
              { text: 'カ', high: true, drop: true },
              { text: 'ンパニー', high: false },
            ],
            meaningVi: 'công ty',
            noteVi: '(N) thường đi sau tên riêng của 1 công ty',
          },
        ],
        expressions: [
          {
            id: 'ch02-c-e01',
            wordJa: 'ええ',
            readingKana: 'ええ',
            pitch: [
              { text: 'え', high: true, drop: true },
              { text: 'え', high: false },
            ],
            meaningVi: 'vâng',
          },
          {
            id: 'ch02-c-e02',
            wordJa: 'へえ',
            readingKana: 'へえ',
            pitch: [
              { text: 'へ', high: false },
              { text: 'え', high: true },
            ],
            meaningVi: 'ồ',
            noteVi: '(từ cảm thán, thể hiện sự ngạc nhiên hoặc trầm trồ)',
          },
          {
            id: 'ch02-c-e03',
            wordJa: 'よかったら',
            readingKana: 'よかったら',
            pitch: [
              { text: 'よ', high: true, drop: true },
              { text: 'かったら', high: false },
            ],
            meaningVi: 'nếu được thì...',
          },
          {
            id: 'ch02-c-e04',
            wordJa: 'どうぞ',
            readingKana: 'どうぞ',
            pitch: [
              { text: 'ど', high: true, drop: true },
              { text: 'うぞ', high: false },
            ],
            meaningVi: 'xin mời',
          },
        ],
      },
      grammarPoints: [
        // Grammar ⑦
        {
          id: 'ch02-gp7',
          number: '⑦',
          pattern: 'N₁(nơi sở thuộc) の N₂',
          meaningVi: 'N₂ của/ thuộc (cơ quan tổ chức) N₁',
          situationVi: 'Tình huống 5: Trang và Suzuki gặp nhau tại buổi giao lưu.',
          dialogueImage: '/images/ch02/2c-sit5.png',
          dialogueImageAlt: 'Tình huống 5: Trang và Suzuki trao đổi danh thiếp tại buổi giao lưu',
          audioId: '2-10',
          dialogueLines: [
            {
              speaker: 'チャン',
              textJa: 'はじめまして。チャンです。',
              translationVi: 'Rất vui được gặp anh. Tôi là Trang.',
            },
            {
              speaker: '鈴木[すずき]',
              textJa: 'はじめまして。鈴木[すずき]です。',
              translationVi: 'Rất vui được gặp chị. Tôi là Suzuki.',
            },
            {
              speaker: 'チャン',
              textJa: '鈴木[すずき]さんは 日本語[にほんご]の 先生[せんせい]ですか。',
              translationVi: 'Anh Suzuki là giáo viên tiếng Nhật ạ?',
            },
            {
              speaker: '鈴木[すずき]',
              textJa: 'ええ。昔[むかし]は TOMOTA の 社員[しゃいん]でした。エンジニアでした。',
              translationVi: 'Vâng. Ngày xưa tôi là nhân viên của TOMOTA. Tôi từng là kĩ sư.',
            },
            {
              speaker: 'チャン',
              textJa: 'へえ。',
              translationVi: 'Ồ.',
            },
          ],
          explanationVi: [
            'Cách nói về nơi làm việc, học tập hoặc cơ quan, tổ chức mà ai đó trực thuộc.',
            'N₁ là cơ quan, tổ chức. Ví dụ: công ty, trường học,...',
            'N₂ là người trực thuộc N₁. Ví dụ: nhân viên, học sinh,...',
          ],
          examples: [
            {
              ja: '田中[たなか]さんは ABC カンパニーの 社員[しゃいん]です。',
              vi: 'Tanaka là nhân viên công ty ABC.',
            },
            {
              ja: '私[わたし]は 大学[だいがく]の 職員[しょくいん]です。',
              vi: 'Tôi là cán bộ trường đại học.',
            },
          ],
          exercises: [
            {
              id: 'ch02-c-ex1',
              titleJa: '練習❶',
              titleVi: 'Luyện tập 1',
              type: 'text_input',
              instructionVi: 'Dựa vào tranh gợi ý và đặt câu thích hợp.',
              example: {
                promptJa: 'ABC・田中[たなか]さん',
                answerJa: '田中[たなか]さんは ABC の 社員[しゃいん]です。',
                translationVi: 'Anh Tanaka là nhân viên của ABC.',
              },
              questions: [
                {
                  id: 'ch02-c-ex1-q1',
                  numberLabel: '①',
                  image: '/images/ch02/2c-ex1-1.png',
                  imageAlt: 'Momiji銀行 và リンさん',
                  promptJa: 'Momiji 銀行[ぎんこう]・リンさん',
                  canonicalAnswer: 'リンさんは Momiji 銀行[ぎんこう]の 銀行員[ぎんこういん]です。',
                  acceptedAnswers: [
                    'リンさんはMomiji銀行の銀行員です',
                    'リンさんはMomiji銀行の社員です',
                    'リンさんはMomijiぎんこうのぎんこういんです',
                  ],
                  translationVi: 'Chị Rin là nhân viên ngân hàng của ngân hàng Momiji.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-c-ex1-q2',
                  numberLabel: '②',
                  image: '/images/ch02/2c-ex1-2.png',
                  imageAlt: 'SAKURA病院 và 森さん (bác sĩ)',
                  promptJa: 'SAKURA 病院[びょういん]・森[もり]さん',
                  canonicalAnswer: '森[もり]さんは Sakura 病院[びょういん]の 医者[いしゃ]です。',
                  acceptedAnswers: [
                    '森さんはSakura病院の医者です',
                    '森さんはSAKURA病院の医者です',
                    'もりさんはSakuraびょういんのいしゃです',
                    'もりさんはSAKURAびょういんのいしゃです',
                  ],
                  translationVi: 'Anh Mori là bác sĩ của bệnh viện Sakura.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-c-ex1-q3',
                  numberLabel: '③',
                  image: '/images/ch02/2c-ex1-3.png',
                  imageAlt: 'AJISAI và チャンさん (giáo viên)',
                  promptJa: 'AJISAI・チャンさん',
                  canonicalAnswer: 'チャンさんは Ajisai の 教師[きょうし]です。',
                  acceptedAnswers: [
                    'チャンさんはAjisaiの教師です',
                    'チャンさんはAJISAIの教師です',
                    'チャンさんはAjisaiの先生です',
                    'チャンさんはAJISAIの先生です',
                    'チャンさんはAjisaiのきょうしです',
                    'チャンさんはAJISAIのきょうしです',
                  ],
                  translationVi: 'Chị Trang là giáo viên của Ajisai.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-c-ex1-q4',
                  numberLabel: '④',
                  image: '/images/ch02/2c-ex1-4.png',
                  imageAlt: 'HANABI大学 và ポンさん (sinh viên)',
                  promptJa: 'HANABI 大学[だいがく]・ポンさん',
                  canonicalAnswer: 'ポンさんは Hanabi 大学[だいがく]の 学生[がくせい]です。',
                  acceptedAnswers: [
                    'ポンさんはHanabi大学の学生です',
                    'ポンさんはHANABI大学の学生です',
                    'ポンさんはHanabiだいがくのがくせいです',
                    'ポンさんはHANABIだいがくのがくせいです',
                  ],
                  translationVi: 'Bạn Pon là sinh viên của trường đại học Hanabi.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-c-ex1-q5',
                  numberLabel: '⑤',
                  image: '/images/ch02/2c-ex1-5.png',
                  imageAlt: 'スーパーASAHI và 佐藤さん',
                  promptJa: 'スーパー ASAHI・佐藤[さとう]さん',
                  canonicalAnswer: '佐藤[さとう]さんは Asahi スーパーの 社員[しゃいん]です。',
                  acceptedAnswers: [
                    '佐藤さんはAsahiスーパーの社員です',
                    '佐藤さんはASAHIスーパーの社員です',
                    '佐藤さんはスーパーASAHIの社員です',
                    'さとうさんはAsahiスーパーのしゃいんです',
                    'さとうさんはASAHIスーパーのしゃいんです',
                  ],
                  translationVi: 'Anh Sato là nhân viên của siêu thị Asahi.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-c-ex1-q6',
                  numberLabel: '⑥',
                  image: '/images/ch02/2c-ex1-6.png',
                  imageAlt: 'SAKURA図書館 và 鈴木さん',
                  promptJa: 'SAKURA 図書館[としょかん]・鈴木[すずき]さん',
                  canonicalAnswer: '鈴木[すずき]さんは Sakura 図書館[としょかん]の 職員[しょくいん]です。',
                  acceptedAnswers: [
                    '鈴木さんはSakura図書館の職員です',
                    '鈴木さんはSAKURA図書館の職員です',
                    'すずきさんはSakuraとしょかんのしょくいんです',
                    'すずきさんはSAKURAとしょかんのしょくいんです',
                  ],
                  translationVi: 'Anh Suzuki là nhân viên của thư viện Sakura.',
                  translationSource: 'assistant',
                },
              ],
            },
          ],
        },

        // Grammar ⑧
        {
          id: 'ch02-gp8',
          number: '⑧',
          pattern: '（N₁ は） N₂ で、 N₃ です',
          meaningVi: 'N₁ là N₂ và là N₃',
          situationVi: 'Tình huống 6: Tiếp hội thoại 5.',
          dialogueImage: '/images/ch02/2c-sit6.png',
          dialogueImageAlt: 'Tình huống 6: Trang giới thiệu nghề nghiệp và tặng sách cho Suzuki',
          audioId: '2-11',
          dialogueLines: [
            {
              speaker: '鈴木[すずき]',
              textJa: 'チャンさんの お仕事[しごと]は？',
              translationVi: 'Công việc của chị Trang là gì vậy?',
            },
            {
              speaker: 'チャン',
              textJa: '私[わたし]は 大学[だいがく]の 職員[しょくいん]で、作家[さっか]です。',
              translationVi: 'Tôi là nhân viên trường đại học và là nhà văn.',
            },
            {
              speaker: '鈴木[すずき]',
              textJa: 'えっ、作家[さっか]ですか。',
              translationVi: 'Ồ, nhà văn cơ ạ?',
            },
            {
              speaker: 'チャン',
              textJa: 'これ、よかったら どうぞ。私[わたし]の 本[ほん]です。',
              translationVi: 'Cái này, nếu được thì xin mời anh. Là sách của tôi.',
            },
          ],
          explanationVi: [
            'Cách nói liệt kê cho 2 danh từ trở lên đứng liền kề nhau.',
            'Trợ từ 「で」 nối các danh từ liệt kê về đặc tính, chủng loại của người hoặc sự vật trong câu.',
          ],
          examples: [
            {
              ja: '田中[たなか]さんは 日本人[にほんじん]で、ABC カンパニーの 社員[しゃいん]です。',
              vi: 'Tanaka là người Nhật, và là nhân viên công ty ABC.',
            },
          ],
          exercises: [
            {
              id: 'ch02-c-ex2',
              titleJa: '練習❷',
              titleVi: 'Luyện tập 2',
              type: 'text_input',
              instructionVi: 'Dựa vào gợi ý và hoàn thành các câu dưới đây.',
              example: {
                promptJa: '田中[たなか]さん・日本人[にほんじん]・会社員[かいしゃいん]',
                answerJa: '田中[たなか]さんは 日本人[にほんじん]で、会社員[かいしゃいん]です。',
                translationVi: 'Anh Tanaka là người Nhật và là nhân viên công ty.',
              },
              questions: [
                {
                  id: 'ch02-c-ex2-q1',
                  numberLabel: '①',
                  promptJa: 'ランさん・ベトナム人[じん]・さくら大学[だいがく]の 学生[がくせい]',
                  canonicalAnswer: 'ランさんは ベトナム人[じん]で、さくら大学[だいがく]の 学生[がくせい]です。',
                  acceptedAnswers: [
                    'ランさんはベトナム人で、さくら大学の学生です',
                    'ランさんはベトナム人でさくら大学の学生です',
                    'ランさんはベトナムじんで、さくらだいがくのがくせいです',
                  ],
                  translationVi: 'Lan là người Việt Nam và là sinh viên của trường đại học Sakura.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-c-ex2-q2',
                  numberLabel: '②',
                  promptJa: '鈴木[すずき]さん・日本人[にほんじん]・教師[きょうし]',
                  canonicalAnswer: '鈴木[すずき]さんは 日本人[にほんじん]で、教師[きょうし]です。',
                  acceptedAnswers: [
                    '鈴木さんは日本人で、教師です',
                    '鈴木さんは日本人で教師です',
                    'すずきさんはにほんじんで、きょうしです',
                  ],
                  translationVi: 'Anh Suzuki là người Nhật và là giáo viên.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-c-ex2-q3',
                  numberLabel: '③',
                  promptJa: 'チャンさん・ベトナム人[じん]・作家[さっか]',
                  canonicalAnswer: 'チャンさんは ベトナム人[じん]で、作家[さっか]です。',
                  acceptedAnswers: [
                    'チャンさんはベトナム人で、作家です',
                    'チャンさんはベトナム人で作家です',
                    'チャンさんはベトナムじんで、さっかです',
                  ],
                  translationVi: 'Chị Trang là người Việt Nam và là nhà văn.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-c-ex2-q4',
                  numberLabel: '④',
                  promptJa: '森[もり]さん・大学[だいがく]の 先生[せんせい]・医者[いしゃ]',
                  canonicalAnswer: '森[もり]さんは 大学[だいがく]の 先生[せんせい]で、医者[いしゃ]です。',
                  acceptedAnswers: [
                    '森さんは大学の先生で、医者です',
                    '森さんは大学の先生で医者です',
                    'もりさんはだいがくのせんせいで、いしゃです',
                  ],
                  translationVi: 'Anh Mori là giảng viên đại học và là bác sĩ.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-c-ex2-q5',
                  numberLabel: '⑤',
                  promptJa: '鈴木[すずき]さん・TOMOTA の 社員[しゃいん]・エンジニア',
                  canonicalAnswer: '鈴木[すずき]さんは TOMOTA の 社員[しゃいん]で、エンジニアです。',
                  acceptedAnswers: [
                    '鈴木さんはTOMOTAの社員で、エンジニアです',
                    '鈴木さんはTOMOTAの社員でエンジニアです',
                    'すずきさんはTOMOTAのしゃいんで、エンジニアです',
                  ],
                  translationVi: 'Anh Suzuki là nhân viên của công ty TOMOTA và là kĩ sư.',
                  translationSource: 'assistant',
                },
              ],
            },
            {
              id: 'ch02-c-ex3',
              titleJa: '練習❸',
              titleVi: 'Luyện tập 3',
              type: 'text_input',
              instructionVi: 'Dựa vào tranh và đặt câu thích hợp.',
              example: {
                promptJa: 'ふじ大学[だいがく]・ベトナム・ミンさん',
                answerJa: 'ミンさんは ベトナム人[じん]で、ふじ大学[だいがく]の 学生[がくせい]です。',
                translationVi: 'Minh là người Việt Nam và là sinh viên trường đại học Fuji.',
              },
              questions: [
                {
                  id: 'ch02-c-ex3-q1',
                  numberLabel: '①',
                  image: '/images/ch02/2c-ex3-1.png',
                  imageAlt: 'Đại sứ quán, cờ Trung Quốc, ワンさん',
                  promptJa: '大使館[たいしかん]・中国[ちゅうごく]・ワンさん',
                  canonicalAnswer: 'ワンさんは 中国人[ちゅうごくじん]で、大使館[たいしかん]の 職員[しょくいん]です。',
                  acceptedAnswers: [
                    'ワンさんは中国人で、大使館の職員です',
                    'ワンさんは中国人で大使館の職員です',
                    'ワンさんはちゅうごくじんで、たいしかんのしょくいんです',
                  ],
                  translationVi: 'Anh Vương là người Trung Quốc và là nhân viên đại sứ quán.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-c-ex3-q2',
                  numberLabel: '②',
                  image: '/images/ch02/2c-ex3-2.png',
                  imageAlt: 'ABCスーパー, cờ Hàn Quốc, イーさん',
                  promptJa: 'ABC スーパー・韓国[かんこく]・イーさん',
                  canonicalAnswer: 'イーさんは 韓国人[かんこくじん]で、ABC スーパーの 社員[しゃいん]です。',
                  acceptedAnswers: [
                    'イーさんは韓国人で、ABCスーパーの社員です',
                    'イーさんは韓国人でABCスーパーの社員です',
                    'イーさんはかんこくじんで、ABCスーパーのしゃいんです',
                  ],
                  translationVi: 'Bạn Lee là người Hàn Quốc và là nhân viên siêu thị ABC.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-c-ex3-q3',
                  numberLabel: '③',
                  image: '/images/ch02/2c-ex3-3.png',
                  imageAlt: 'SAKURA病院, cờ Việt Nam, チャンさん',
                  promptJa: 'SAKURA 病院[びょういん]・ベトナム・チャンさん',
                  canonicalAnswer:
                    'チャンさんは ベトナム人[じん]で、SAKURA 病院[びょういん]の 職員[しょくいん] / 医者[いしゃ]です。',
                  acceptedAnswers: [
                    'チャンさんはベトナム人で、SAKURA病院の職員です',
                    'チャンさんはベトナム人で、SAKURA病院の医者です',
                    'チャンさんはベトナム人で、Sakura病院の職員です',
                    'チャンさんはベトナム人で、Sakura病院の医者です',
                    'チャンさんはベトナムじんで、SAKURAびょういんのしょくいんです',
                    'チャンさんはベトナムじんで、SAKURAびょういんのいしゃです',
                  ],
                  translationVi: 'Chị Trang là người Việt Nam và là nhân viên / bác sĩ của bệnh viện SAKURA.',
                  translationSource: 'assistant',
                },
                {
                  id: 'ch02-c-ex3-q4',
                  numberLabel: '④',
                  image: '/images/ch02/2c-ex3-4.png',
                  imageAlt: 'TAXI, cờ Việt Nam, カムさん',
                  promptJa: 'タクシー・ベトナム・カムさん',
                  canonicalAnswer: 'カムさんは ベトナム人[じん]で、タクシーの 運転手[うんてんしゅ]です。',
                  acceptedAnswers: [
                    'カムさんはベトナム人で、タクシーの運転手です',
                    'カムさんはベトナム人でタクシーの運転手です',
                    'カムさんはベトナムじんで、タクシーのうんてんしゅです',
                  ],
                  translationVi: 'Anh Cầm là người Việt Nam và là tài xế taxi.',
                  translationSource: 'assistant',
                },
              ],
            },
          ],
        },
      ],
      supplements: [
        {
          id: 'ch02-c-sup',
          titleJa: '補足',
          titleVi: 'Một số lưu ý khi hỏi thông tin của đối phương',
          paragraphsVi: [
            'Khi hỏi tên, quốc gia, công việc của đối phương: Thêm 「お」 vào phía trước để thể hiện sự lịch sự với đối phương.',
            'Không sử dụng 「お」 khi nói về thông tin của bản thân.',
            'Mặc dù người Nhật cũng thường hỏi thăm người khác về nghề nghiệp nhưng họ sẽ ít khi hỏi cụ thể về chỗ làm, tên cơ quan, tổ chức, trường học... của đối phương. Việc hỏi tên công ty hay tên trường học là câu hỏi có tính chất riêng tư, và có thể sẽ bị hiểu là mình đang đánh giá đối phương qua tên trường học hay tên công ty nên sẽ không được lịch sự. Vì vậy với những trường hợp lần đầu gặp mặt thì chúng ta không nên hỏi những câu như vậy.',
            'Trong thực tế, trường hợp bạn bè hỏi nhau hoặc người bề trên hỏi người bề dưới về những thông tin như tên trường, tên công ty... vẫn được chấp nhận. Trường hợp muốn biết cơ quan, tổ chức của đối phương thì trước khi hỏi sẽ mở đầu bằng 「失礼(しつれい)ですが…」 và sử dụng 「どちらの ...」 giống như ví dụ dưới đây.',
          ],
          items: [
            {
              headingVi: 'Thêm 「お」 khi hỏi đối phương',
              contentJa: '1. お国[くに]は？ → ベトナムです。\n2. お名前[なまえ]は？ → ナムです。',
              contentVi:
                '1. Quê hương/ đất nước của bạn là nước nào? → (Quê hương của mình) là Việt Nam.\n2. Tên bạn là gì? → (Tên mình) là Nam.',
            },
            {
              headingVi: 'Không thêm 「お」 cho bản thân',
              contentJa: '× 私[わたし]の お仕事[しごと] → 〇 私[わたし]の 仕事[しごと]',
              contentVi: '〇 Công việc của tôi',
            },
            {
              headingVi: 'Ví dụ (A và B là hai sinh viên đang nói chuyện với nhau)',
              contentJa:
                'A：はじめまして。木村[きむら]です。\nB：はじめまして。チャンです。木村[きむら]さんは、大学生[だいがくせい]ですか。\nA：はい。大学[だいがく]2年生[ねんせい]* です。\nB：どこの 大学[だいがく]ですか。\nA：さくら大学[だいがく]です。\n（* 2年生[ねんせい]：sinh viên năm 2）',
              contentVi:
                'A: Rất hân hạnh được gặp bạn. Tớ là Kimura.\nB: Rất hân hạnh được gặp bạn. Tớ là Trang. Kimura là sinh viên đại học à?\nA: Ừ. Tớ là sinh viên năm 2.\nB: Bạn học đại học nào vậy?\nA: Đại học Sakura.',
            },
            {
              headingVi: 'Ví dụ (Hai người đã đi làm là A và B đang nói chuyện với nhau)',
              contentJa:
                'A：あの、Bさん、お仕事[しごと]は 何[なん]ですか。\nB：車[くるま]の エンジニアです。\nA：えっ。失礼[しつれい]ですが、どちら* の 会社[かいしゃ]ですか。\nB：TOMOTA です。\nA：そうですか！ 私[わたし]の 弟[おとうと]* も、TOMOTA の エンジニアです。\n（* 弟[おとうと]：em trai；どちら：dạng lịch sự của どこ）',
              contentVi:
                'A: À, anh/ chị B, công việc của anh/ chị là gì vậy?\nB: Tôi là kỹ sư ô tô.\nA: À... xin phép cho tôi hỏi, anh/ chị làm ở công ty nào vậy?\nB: Là công ty TOMOTA ạ.\nA: Vậy à! Em trai tôi cũng là kỹ sư của TOMOTA.\n(Trong ví dụ này, A đã nghĩ rằng có lẽ B làm việc cùng công ty với em trai của mình nên mới hỏi tên công ty của B. Ngoài trường hợp này ra, thường người Nhật sẽ không hỏi tên công ty hay tên trường của đối phương.)',
            },
          ],
        },
      ],
      basicExercises: [
        // 2C 基本練習 練習❶ (matching)
        {
          id: 'ch02-c-basic1',
          titleJa: '基本練習 練習❶',
          titleVi: 'Luyện tập căn bản 1',
          type: 'matching',
          instructionVi: 'Nối các câu tiếng Việt có nghĩa tương ứng với câu tiếng Nhật dưới đây.',
          questions: [
            {
              id: 'ch02-c-basic1-q1',
              numberLabel: '①–⑤',
              matchingPairs: [
                {
                  id: 'ch02-c-b1-p1',
                  leftJa: '① 田中[たなか]さんは ABC カンパニーの 社員[しゃいん]じゃないです。',
                  rightId: 'E',
                  rightJa: 'Anh Tanaka không phải là nhân viên công ty ABC.',
                },
                {
                  id: 'ch02-c-b1-p2',
                  leftJa: '② 私[わたし]は 大学[だいがく]の 教師[きょうし]です。昔[むかし]は 作家[さっか]でした。',
                  rightId: 'D',
                  rightJa: 'Tôi là giảng viên đại học. Ngày xưa tôi từng là nhà văn.',
                },
                {
                  id: 'ch02-c-b1-p3',
                  leftJa: '③ ナムさんは 大学[だいがく]の 職員[しょくいん]で、作家[さっか]です。',
                  rightId: 'B',
                  rightJa: 'Anh Nam là nhân viên trường đại học và là nhà văn.',
                },
                {
                  id: 'ch02-c-b1-p4',
                  leftJa: '④ 田中[たなか]さんは 日本人[にほんじん]で、日本語[にほんご]の 先生[せんせい]です。',
                  rightId: 'A',
                  rightJa: 'Anh Tanaka là người Nhật và là giáo viên tiếng Nhật.',
                },
                {
                  id: 'ch02-c-b1-p5',
                  leftJa: '⑤ チャンさんは ベトナム人[じん]で、エンジニアです。',
                  rightId: 'C',
                  rightJa: 'Chị Trang là người Việt Nam và là kĩ sư.',
                },
              ],
              canonicalAnswer: '①-E, ②-D, ③-B, ④-A, ⑤-C',
              translationVi:
                '①-E: Anh Tanaka không phải là nhân viên công ty ABC. / ②-D: Tôi là giảng viên đại học. Ngày xưa tôi từng là nhà văn. / ③-B: Anh Nam là nhân viên trường đại học và là nhà văn. / ④-A: Anh Tanaka là người Nhật và là giáo viên tiếng Nhật. / ⑤-C: Chị Trang là người Việt Nam và là kĩ sư.',
              translationSource: 'book',
            },
          ],
        },
        // 2C 基本練習 練習❷ (listening A/B — Audio 2-12)
        {
          id: 'ch02-c-basic2',
          titleJa: '基本練習 練習❷',
          titleVi: 'Luyện tập căn bản 2 (Nghe hiểu)',
          type: 'multiple_choice',
          instructionVi: 'Nghe và chọn câu tiếng Nhật có nghĩa tương ứng với câu tiếng Việt dưới đây.',
          audioId: '2-12',
          questions: [
            {
              id: 'ch02-c-basic2-q1',
              numberLabel: '①',
              promptVi: 'Tanaka là giáo viên tiếng Nhật nhỉ.',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'B',
              acceptedAnswers: ['B'],
              translationVi: 'Tanaka là giáo viên tiếng Nhật nhỉ? (B: 田中さんは 日本語の 先生ですよね。)',
              translationSource: 'book',
              scriptJa:
                'A: 田中[たなか]さんは 日本語[にほんご]の 先生[せんせい]ですか。\nB: 田中[たなか]さんは 日本語[にほんご]の 先生[せんせい]ですよね。',
            },
            {
              id: 'ch02-c-basic2-q2',
              numberLabel: '②',
              promptVi: 'Tôi là nhân viên của trường đại học.',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'A',
              acceptedAnswers: ['A'],
              translationVi: 'Tôi là nhân viên của trường đại học. (A: 私は 大学の 職員です。)',
              translationSource: 'book',
              scriptJa:
                'A: 私[わたし]は 大学[だいがく]の 職員[しょくいん]です。\nB: 私[わたし]は 大学[だいがく]の 先生[せんせい]です。',
            },
            {
              id: 'ch02-c-basic2-q3',
              numberLabel: '③',
              promptVi: 'Ngày xưa tôi là kĩ sư của công ty TOMOTA.',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'B',
              acceptedAnswers: ['B'],
              translationVi:
                'Ngày xưa tôi là kĩ sư của công ty TOMOTA. (B: 私は 昔、TOMOTA の エンジニアでした。)',
              translationSource: 'book',
              scriptJa:
                'A: 私[わたし]は TOMOTA の エンジニアです。\nB: 私[わたし]は 昔[むかし]、TOMOTA の エンジニアでした。',
            },
            {
              id: 'ch02-c-basic2-q4',
              numberLabel: '④',
              promptVi: 'Anh Nam là giảng viên của trường đại học và là nhà văn.',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'A',
              acceptedAnswers: ['A'],
              translationVi:
                'Anh Nam là giảng viên của trường đại học và là nhà văn. (A: ナムさんは 大学の 先生で、作家です。)',
              translationSource: 'book',
              scriptJa:
                'A: ナムさんは 大学[だいがく]の 先生[せんせい]で、作家[さっか]です。\nB: ナムさんは 大学[だいがく]の 職員[しょくいん]で、エンジニアです。',
            },
            {
              id: 'ch02-c-basic2-q5',
              numberLabel: '⑤',
              promptVi: 'Ngày xưa tôi là nhân viên công ty ABC và là kĩ sư.',
              options: [
                { id: 'A', label: 'A' },
                { id: 'B', label: 'B' },
              ],
              canonicalAnswer: 'A',
              acceptedAnswers: ['A'],
              translationVi:
                'Ngày xưa tôi là nhân viên công ty ABC và là kĩ sư. (A: 昔は ABC カンパニーの 社員で、エンジニアでした。)',
              translationSource: 'book',
              scriptJa:
                'A: 昔[むかし]は ABC カンパニーの 社員[しゃいん]で、エンジニアでした。\nB: 私[わたし]は ABC カンパニーの 社員[しゃいん]で、エンジニアです。',
            },
          ],
        },
        // 2C 基本練習 練習❸ (ordering)
        {
          id: 'ch02-c-basic3',
          titleJa: '基本練習 練習❸',
          titleVi: 'Luyện tập căn bản 3',
          type: 'text_input',
          instructionVi: 'Sắp xếp các từ dưới đây thành một câu tiếng Nhật hoàn chỉnh.',
          questions: [
            {
              id: 'ch02-c-basic3-q1',
              numberLabel: '①',
              promptJa: 'TOMOTA / 社員[しゃいん] / 私[わたし] / です / の / は',
              canonicalAnswer: '私[わたし]は TOMOTA の 社員[しゃいん]です。',
              acceptedAnswers: ['私はTOMOTAの社員です', 'わたしはTOMOTAのしゃいんです'],
              translationVi: 'Tôi là nhân viên của công ty TOMOTA.',
              translationSource: 'assistant',
            },
            {
              id: 'ch02-c-basic3-q2',
              numberLabel: '②',
              promptJa: 'タクシー / 佐藤[さとう]さん / 運転手[うんてんしゅ] / は / の / です',
              canonicalAnswer: '佐藤[さとう]さんは タクシーの 運転手[うんてんしゅ]です。',
              acceptedAnswers: ['佐藤さんはタクシーの運転手です', 'さとうさんはタクシーのうんてんしゅです'],
              translationVi: 'Anh Sato là tài xế taxi.',
              translationSource: 'assistant',
            },
            {
              id: 'ch02-c-basic3-q3',
              numberLabel: '③',
              promptJa: 'ナムさん / 作家[さっか] / 大学[だいがく] / 先生[せんせい] / の / で、 / は / です',
              canonicalAnswer:
                'ナムさんは 大学[だいがく]の 先生[せんせい]で、作家[さっか]です。 / ナムさんは 作家[さっか]で、大学[だいがく]の 先生[せんせい]です。',
              acceptedAnswers: [
                'ナムさんは大学の先生で、作家です',
                'ナムさんは大学の先生で作家です',
                'ナムさんは作家で、大学の先生です',
                'ナムさんは作家で大学の先生です',
                'ナムさんはだいがくのせんせいで、さっかです',
                'ナムさんはさっかで、だいがくのせんせいです',
              ],
              translationVi: 'Anh Nam là giảng viên đại học và là nhà văn.',
              translationSource: 'assistant',
            },
            {
              id: 'ch02-c-basic3-q4',
              numberLabel: '④',
              promptJa: '何[なん] / お仕事[しごと] / は / です / か',
              canonicalAnswer: 'お仕事[しごと]は 何[なん]ですか。',
              acceptedAnswers: ['お仕事は何ですか', 'おしごとはなんですか'],
              translationVi: 'Công việc của bạn là gì vậy?',
              translationSource: 'assistant',
            },
            {
              id: 'ch02-c-basic3-q5',
              numberLabel: '⑤',
              promptJa: 'でした / 昔[むかし] / ABC カンパニー / エンジニア / の / は',
              canonicalAnswer: '昔[むかし]は ABC カンパニーの エンジニアでした。',
              acceptedAnswers: [
                '昔はABCカンパニーのエンジニアでした',
                'むかしはABCカンパニーのエンジニアでした',
              ],
              translationVi: 'Ngày xưa tôi từng là kĩ sư của công ty ABC.',
              translationSource: 'assistant',
            },
          ],
        },
      ],
    },
  ],

  // =========================================================================
  // CHỮ HÁN (漢字) — 2.1, 2.2, 2.3 (Book pp. 75–77)
  // =========================================================================
  kanji: {
    id: 'ch02-kanji',
    titleJa: '漢字',
    titleVi: 'Chữ Hán',
    groups: [
      {
        groupCode: '2.1',
        titleVi: '火 ・ 畑 ・ 秋',
        entries: [
          {
            id: 'ch02-k-hi',
            char: '火',
            hanViet: 'HỎA',
            meaningVi: 'Lửa',
            kun: ['ひ', 'ほ'],
            on: ['カ'],
            strokeOrderImage: '/images/ch02/kanji-hi.png',
            strokeCount: 4,
            examples: [
              { wordJa: '花火[はなび]', reading: 'はなび', meaningVi: 'Pháo hoa' },
              { wordJa: '火[ひ]', reading: 'ひ', meaningVi: 'Lửa' },
              { wordJa: '火曜日[かようび]', reading: 'かようび', meaningVi: 'Thứ Ba' },
              { wordJa: '火事[かじ]', reading: 'かじ', meaningVi: 'Hỏa hoạn' },
            ],
          },
          {
            id: 'ch02-k-hatake',
            char: '畑',
            hanViet: '---',
            meaningVi: 'Cánh đồng (Quốc tự Nhật Bản — không có âm Hán Việt & âm On)',
            kun: ['はた', 'はたけ'],
            on: ['---'],
            strokeOrderImage: '/images/ch02/kanji-hatake.png',
            strokeCount: 9,
            examples: [{ wordJa: '畑[はたけ]', reading: 'はたけ', meaningVi: 'Cánh đồng' }],
          },
          {
            id: 'ch02-k-aki',
            char: '秋',
            hanViet: 'THU',
            meaningVi: 'Mùa thu',
            kun: ['あき'],
            on: ['シュウ'],
            strokeOrderImage: '/images/ch02/kanji-aki.png',
            strokeCount: 9,
            examples: [{ wordJa: '秋[あき]', reading: 'あき', meaningVi: 'Mùa thu' }],
          },
        ],
      },
      {
        groupCode: '2.2',
        titleVi: '水 ・ 氷 ・ 泳',
        entries: [
          {
            id: 'ch02-k-mizu',
            char: '水',
            hanViet: 'THỦY',
            meaningVi: 'Nước',
            kun: ['みず'],
            on: ['スイ'],
            strokeOrderImage: '/images/ch02/kanji-mizu.png',
            strokeCount: 4,
            examples: [
              { wordJa: '水[みず]', reading: 'みず', meaningVi: 'Nước' },
              { wordJa: '水曜日[すいようび]', reading: 'すいようび', meaningVi: 'Thứ Tư' },
              { wordJa: '水道[すいどう]', reading: 'すいどう', meaningVi: 'Nước máy' },
            ],
          },
          {
            id: 'ch02-k-koori',
            char: '氷',
            hanViet: 'BĂNG',
            meaningVi: 'Băng, đá',
            kun: ['こおり', 'ひ'],
            on: ['ヒョウ'],
            strokeOrderImage: '/images/ch02/kanji-koori.png',
            strokeCount: 5,
            examples: [{ wordJa: '氷[こおり]', reading: 'こおり', meaningVi: 'Băng, đá' }],
          },
          {
            id: 'ch02-k-oyogu',
            char: '泳',
            hanViet: 'VỊNH',
            meaningVi: 'Bơi',
            kun: ['およ・ぐ'],
            on: ['エイ'],
            strokeOrderImage: '/images/ch02/kanji-oyogu.png',
            strokeCount: 8,
            examples: [
              { wordJa: '泳[およ]ぐ', reading: 'およぐ', meaningVi: 'Bơi' },
              { wordJa: '水泳[すいえい]', reading: 'すいえい', meaningVi: 'Việc bơi lội' },
            ],
          },
        ],
      },
      {
        groupCode: '2.3',
        titleVi: '雨 ・ 電 ・ 雪 ・ 雲',
        entries: [
          {
            id: 'ch02-k-ame',
            char: '雨',
            hanViet: 'VŨ',
            meaningVi: 'Mưa',
            kun: ['あめ', 'あま'],
            on: ['ウ'],
            strokeOrderImage: '/images/ch02/kanji-ame.png',
            strokeCount: 8,
            examples: [{ wordJa: '雨[あめ]', reading: 'あめ', meaningVi: 'Mưa' }],
          },
          {
            id: 'ch02-k-den',
            char: '電',
            hanViet: 'ĐIỆN',
            meaningVi: 'Điện',
            kun: ['---'],
            on: ['デン'],
            strokeOrderImage: '/images/ch02/kanji-den.png',
            strokeCount: 13,
            examples: [
              { wordJa: '電気[でんき]', reading: 'でんき', meaningVi: 'Điện, bóng đèn' },
              { wordJa: '電話[でんわ]', reading: 'でんわ', meaningVi: 'Điện thoại' },
              { wordJa: '電車[でんしゃ]', reading: 'でんしゃ', meaningVi: 'Tàu điện' },
              { wordJa: '電池[でんち]', reading: 'でんち', meaningVi: 'Pin' },
              { wordJa: '電源[でんげん]', reading: 'でんげん', meaningVi: 'Nguồn điện' },
            ],
          },
          {
            id: 'ch02-k-yuki',
            char: '雪',
            hanViet: 'TUYẾT',
            meaningVi: 'Tuyết',
            kun: ['ゆき'],
            on: ['セツ'],
            strokeOrderImage: '/images/ch02/kanji-yuki.png',
            strokeCount: 11,
            examples: [{ wordJa: '雪[ゆき]', reading: 'ゆき', meaningVi: 'Tuyết' }],
          },
          {
            id: 'ch02-k-kumo',
            char: '雲',
            hanViet: 'VÂN',
            meaningVi: 'Mây',
            kun: ['くも'],
            on: ['ウン'],
            strokeOrderImage: '/images/ch02/kanji-kumo.png',
            strokeCount: 12,
            examples: [{ wordJa: '雲[くも]', reading: 'くも', meaningVi: 'Mây' }],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // ĐỌC HIỂU (読む練習) — Book p. 78, Answer Key pp. 25–26
  // =========================================================================
  reading: {
    id: 'ch02-reading',
    titleJa: '読む練習',
    titleVi: 'Đọc hiểu',
    passages: [
      {
        id: 'ch02-read-1',
        titleJa: '読む練習❶',
        titleVi: 'Đọc hiểu 1 — Tin nhắn & Dòng trạng thái',
        paragraphsJa: [
          '① ゆきこ：「お仕事[しごと]は 何[なん]ですか？」 → 「…？」',
          '② タン・トアン（SNS）：「誰[だれ]の 誕生日[たんじょうび]でしたか？」 → 「…？」',
          '③ ホアー（SNS『おいしいごはん』）：「何[なん]の 本[ほん]ですか？」 → 「…？」',
          '④ 上村[うえむら]：「これ、よかったら どうぞ。（Mã quà tặng QR）」 → 「…？」',
        ],
        exercises: [
          {
            id: 'ch02-read-ex1',
            titleJa: '読む練習❶',
            titleVi: 'Chọn câu trả lời phù hợp',
            type: 'multiple_choice',
            instructionVi: 'Hãy chọn đáp án phù hợp với tin nhắn/ dòng trạng thái để điền vào ？.',
            questions: [
              {
                id: 'ch02-read1-q1',
                numberLabel: '①',
                image: '/images/ch02/read1-1.png',
                imageAlt: 'Tin nhắn Yukiko hỏi: お仕事は何ですか？',
                promptJa: 'お仕事[しごと]は 何[なん]ですか？',
                promptVi: 'Công việc của bạn là gì?',
                options: [
                  { id: 'a', label: 'a. 学校[がっこう]です。', subLabelVi: 'Là trường học ạ.' },
                  { id: 'b', label: 'b. 教師[きょうし]です。', subLabelVi: 'Là giáo viên ạ.' },
                  { id: 'c', label: 'c. 会社[かいしゃ]です。', subLabelVi: 'Là công ty ạ.' },
                ],
                canonicalAnswer: 'b',
                acceptedAnswers: ['b'],
                translationVi: 'b. 教師です。 — Là giáo viên ạ.',
                translationSource: 'book',
                explanationVi: '★ a và c không phù hợp với ngữ cảnh trong đề bài.',
              },
              {
                id: 'ch02-read1-q2',
                numberLabel: '②',
                image: '/images/ch02/read1-2.png',
                imageAlt: 'Ảnh sinh nhật trên SNS hỏi: 誰の誕生日でしたか？',
                promptJa: '誰[だれ]の 誕生日[たんじょうび]でしたか？',
                promptVi: 'Sinh nhật của ai thế ạ?',
                options: [
                  {
                    id: 'a',
                    label: 'a. 私[わたし]の 誕生日[たんじょうび]でした！',
                    subLabelVi: 'Là sinh nhật của tôi đấy.',
                  },
                  {
                    id: 'b',
                    label: 'b. 明日[あした]は 誕生日[たんじょうび]です！',
                    subLabelVi: 'Ngày mai là ngày sinh nhật.',
                  },
                  {
                    id: 'c',
                    label: 'c. 昨日[きのう]は 誕生日[たんじょうび]でした！',
                    subLabelVi: 'Ngày hôm qua là ngày sinh nhật.',
                  },
                ],
                canonicalAnswer: 'a',
                acceptedAnswers: ['a'],
                translationVi: 'a. 私の 誕生日でした！ — Là sinh nhật của tôi đấy.',
                translationSource: 'book',
                explanationVi: '★ b và c không phù hợp với logic đề bài.',
              },
              {
                id: 'ch02-read1-q3',
                numberLabel: '③',
                image: '/images/ch02/read1-3.png',
                imageAlt: 'Ảnh sách おいしいごはん trên SNS hỏi: 何の本ですか？',
                promptJa: '何[なん]の 本[ほん]ですか？',
                promptVi: 'Sách về cái gì vậy?',
                options: [
                  { id: 'a', label: 'a. 私[わたし]の 本[ほん]です。', subLabelVi: 'Sách của tôi.' },
                  { id: 'b', label: 'b. 誰[だれ]の 本[ほん]です。', subLabelVi: 'Là sách của ai.' },
                  {
                    id: 'c',
                    label: 'c. 料理[りょうり]の 本[ほん]です。',
                    subLabelVi: 'Sách (về) đồ ăn/ nấu ăn.',
                  },
                ],
                canonicalAnswer: 'c',
                acceptedAnswers: ['c'],
                translationVi: 'c. 料理の 本です。 — Sách (về) đồ ăn/ nấu ăn.',
                translationSource: 'book',
                explanationVi: '★ a và b không phù hợp với logic đề bài.',
              },
              {
                id: 'ch02-read1-q4',
                numberLabel: '④',
                image: '/images/ch02/read1-4.png',
                imageAlt: 'Tin nhắn Uemura gửi mã quà tặng: これ、よかったらどうぞ。',
                promptJa: 'これ、よかったら どうぞ。',
                promptVi: 'Nếu được thì xin mời bạn quét mã (mã QR quà tặng).',
                options: [
                  { id: 'a', label: 'a. へえ。', subLabelVi: 'Thế á?' },
                  { id: 'b', label: 'b. ありがとうございます。', subLabelVi: 'Cảm ơn bạn.' },
                  { id: 'c', label: 'c. はじめまして。', subLabelVi: 'Rất vui được gặp bạn.' },
                ],
                canonicalAnswer: 'b',
                acceptedAnswers: ['b'],
                translationVi: 'b. ありがとうございます。 — Cảm ơn bạn.',
                translationSource: 'book',
                explanationVi:
                  '★ a: Đây là từ cảm thán thể hiện cảm xúc ngạc nhiên nên không phù hợp với ngữ cảnh. ★ c: Đây là lời chào khi lần đầu gặp ai đó nên không phù hợp với ngữ cảnh.',
              },
            ],
          },
        ],
      },
      {
        id: 'ch02-read-2',
        titleJa: '読む練習❷',
        titleVi: 'Đọc hiểu 2 — Danh thiếp',
        image: '/images/ch02/read2-cards.png',
        imageAlt: 'Hai tấm danh thiếp của Kobayashi Asako (2010: TOMOTA COMPANY, Hiện tại: UMEYAMA BANK)',
        paragraphsJa: [
          '【2010】 TOMOTA COMPANY — 小林[こばやし] 麻子[あさこ]（〒110-XXXX）',
          '【今[いま]】 梅山銀行[うめやまぎんこう] UMEYAMA BANK — 小林[こばやし] 麻子[あさこ]（〒141-XXXX）',
        ],
        translationVi:
          'Danh thiếp năm 2010: Công ty TOMOTA — Kobayashi Asako.\nDanh thiếp hiện tại: Ngân hàng Umeyama — Kobayashi Asako.',
        translationSource: 'assistant',
        exercises: [
          {
            id: 'ch02-read-ex2',
            titleJa: '読む練習❷',
            titleVi: 'Trả lời câu hỏi theo danh thiếp',
            type: 'text_input',
            instructionVi: 'Nhìn vào danh thiếp và trả lời câu hỏi dưới đây.',
            questions: [
              {
                id: 'ch02-read2-q1',
                numberLabel: '①',
                promptJa: 'この 人[ひと]の 名前[なまえ]は 何[なん]ですか。',
                promptVi: 'Tên của người này là gì?',
                canonicalAnswer: '（この 人[ひと]の 名前[なまえ]は）小林[こばやし] 麻子[あさこ]です。',
                acceptedAnswers: [
                  '小林麻子です',
                  'この人の名前は小林麻子です',
                  'こばやしあさこです',
                  'このひとのなまえはこばやしあさこです',
                ],
                translationVi: '(Tên của người này là) Kobayashi Asako.',
                translationSource: 'book',
              },
              {
                id: 'ch02-read2-q2',
                numberLabel: '②',
                promptJa: 'この 人[ひと]の 今[いま]の 仕事[しごと]は 何[なん]ですか。',
                promptVi: 'Công việc hiện tại của người này là gì?',
                canonicalAnswer: '銀行員[ぎんこういん]です。',
                acceptedAnswers: [
                  '銀行員です',
                  'ぎんこういんです',
                  '梅山銀行の銀行員です',
                  '梅山銀行の社員です',
                  'うめやまぎんこうのぎんこういんです',
                ],
                translationVi: 'Là nhân viên ngân hàng.',
                translationSource: 'book',
              },
              {
                id: 'ch02-read2-q3',
                numberLabel: '③',
                promptJa: 'この 人[ひと]の 昔[むかし]の 仕事[しごと]は 何[なん]でしたか。',
                promptVi: 'Công việc ngày xưa của người này là gì?',
                canonicalAnswer: 'TOMOTA COMPANY の 社員[しゃいん]でした。 / 会社員[かいしゃいん]でした。',
                acceptedAnswers: [
                  'TOMOTA COMPANYの社員でした',
                  'TOMOTAの社員でした',
                  '会社員でした',
                  'かいしゃいんでした',
                  'TOMOTA COMPANYのしゃいんでした',
                ],
                translationVi: 'Là nhân viên của TOMOTA COMPANY./ Là nhân viên công ty.',
                translationSource: 'book',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // NGHE HIỂU (聞く練習) — Book p. 79, Answer Key pp. 27–29
  // =========================================================================
  listening: {
    id: 'ch02-listening',
    titleJa: '聞く練習',
    titleVi: 'Nghe hiểu',
    exercises: [
      // 聞く練習❶ (Audio 2-13)
      {
        id: 'ch02-listen-1',
        titleJa: '聞く練習❶',
        titleVi: 'Luyện nghe 1',
        type: 'multiple_choice',
        instructionVi: 'Nghe tiếng Nhật và chọn câu trả lời đúng.',
        audioId: '2-13',
        questions: [
          {
            id: 'ch02-listen1-q1',
            numberLabel: '①',
            options: [
              { id: 'A', label: 'A' },
              { id: 'B', label: 'B' },
            ],
            canonicalAnswer: 'B',
            acceptedAnswers: ['B'],
            translationVi: 'B: A, là của tôi.',
            translationSource: 'book',
            scriptJa:
              'Q: これ、誰[だれ]の スマホですか。\nA: あ、私[わたし]です。\nB: あ、私[わたし]のです。',
            scriptVi:
              'Q: Đây là điện thoại của ai?\nA: A, là tôi.\nB: A, là của tôi.',
            explanationVi: '★ 「スマホ」 đã được nhắc đến trong câu hỏi nên trong câu trả lời có thể lược bỏ.',
          },
          {
            id: 'ch02-listen1-q2',
            numberLabel: '②',
            options: [
              { id: 'A', label: 'A' },
              { id: 'B', label: 'B' },
            ],
            canonicalAnswer: 'B',
            acceptedAnswers: ['B'],
            translationVi: 'B: Là bánh làm từ đậu (xanh).',
            translationSource: 'book',
            scriptJa:
              'Q: それは 何[なん]の お菓子[かし]ですか。\nA: ベトナムの お菓子[かし]です。\nB: 豆[まめ]の お菓子[かし]です。',
            scriptVi:
              'Q: Đó là bánh làm từ gì thế?\nA: Là bánh của Việt Nam.\nB: Là bánh làm từ đậu (xanh).',
            explanationVi: '★ A là câu trả lời cho câu hỏi về nguồn gốc, xuất xứ của sản phẩm.',
          },
          {
            id: 'ch02-listen1-q3',
            numberLabel: '③',
            options: [
              { id: 'A', label: 'A' },
              { id: 'B', label: 'B' },
            ],
            canonicalAnswer: 'A',
            acceptedAnswers: ['A'],
            translationVi: 'A: Có, tôi có/ đã làm việc.',
            translationSource: 'book',
            scriptJa:
              'Q: 昨日[きのう]は 仕事[しごと]でしたか。\nA: はい、仕事[しごと]でした。\nB: いいえ、仕事[しごと]じゃないです。',
            scriptVi:
              'Q: Hôm qua bạn (đã) làm việc không?\nA: Có, tôi có/ đã làm việc.\nB: Không, tôi không làm việc.',
            explanationVi:
              '★ Trường hợp trả lời 「いいえ」 thì cách nói đúng là: 「いいえ、仕事(しごと)じゃなかったです。」',
          },
          {
            id: 'ch02-listen1-q4',
            numberLabel: '④',
            options: [
              { id: 'A', label: 'A' },
              { id: 'B', label: 'B' },
            ],
            canonicalAnswer: 'B',
            acceptedAnswers: ['B'],
            translationVi: 'B: Ồ, vậy à?',
            translationSource: 'book',
            scriptJa:
              'Q: 私[わたし]は 大学[だいがく]の 職員[しょくいん]で、作家[さっか]です。\nA: あ、すみません。\nB: へえ、そうですか。',
            scriptVi:
              'Q: Tôi là nhân viên của trường đại học và là nhà văn.\nA: A, tôi xin lỗi.\nB: Ồ, vậy à?',
            explanationVi: '★ A không phù hợp với ngữ cảnh trong đề bài.',
          },
          {
            id: 'ch02-listen1-q5',
            numberLabel: '⑤',
            options: [
              { id: 'A', label: 'A' },
              { id: 'B', label: 'B' },
            ],
            canonicalAnswer: 'A',
            acceptedAnswers: ['A'],
            translationVi: 'A: Tôi đã làm việc suốt.',
            translationSource: 'book',
            scriptJa:
              'Q: ゴールデンウィークは どうでしたか。\nA: ずっと 仕事[しごと]でした。\nB: はい、ずっと 仕事[しごと]でした。',
            scriptVi:
              'Q: Tuần lễ Vàng vừa qua thế nào?\nA: Tôi đã làm việc suốt.\nB: Có, tôi đã làm việc suốt.',
            explanationVi: '★ Trong câu hỏi có từ để hỏi (どう) thì khi trả lời không dùng 「はい / いいえ」.',
          },
        ],
      },
      // 聞く練習❷ (Audio 2-14)
      {
        id: 'ch02-listen-2',
        titleJa: '聞く練習❷',
        titleVi: 'Luyện nghe 2',
        type: 'text_input',
        instructionVi: 'Nghe tiếng Nhật và trả lời câu hỏi.',
        audioId: '2-14',
        questions: [
          {
            id: 'ch02-listen2-q1',
            numberLabel: '①',
            promptJa: '誰[だれ]の かばんですか。',
            promptVi: 'Chiếc túi của ai?',
            canonicalAnswer: '田中[たなか]さんの（かばん）です。',
            acceptedAnswers: [
              '田中さんのです',
              '田中さんのかばんです',
              'たなかさんのです',
              'たなかさんのかばんです',
            ],
            translationVi: 'Của anh Tanaka.',
            translationSource: 'book',
            scriptJa:
              'A：これは 誰[だれ]の かばんですか。\nB：それは 田中[たなか]さんのです。\nA：そうですか。じゃあ、この 傘[かさ]は？\nB：あ、それは 私[わたし]のです。',
            scriptVi:
              'A: Đây là chiếc túi của ai?\nB: Đó là chiếc túi của anh Tanaka.\nA: Vậy à? Thế chiếc ô này thì sao?\nB: A, đó là của tôi.',
          },
          {
            id: 'ch02-listen2-q2',
            numberLabel: '②',
            promptJa: 'グエンさんの お仕事[しごと]は 何[なん]ですか。',
            promptVi: 'Công việc của Nguyên là gì?',
            canonicalAnswer: '学生[がくせい]です。',
            acceptedAnswers: ['学生です', 'がくせいです'],
            translationVi: 'Là sinh viên.',
            translationSource: 'book',
            scriptJa:
              'A：はじめまして、グエンです。\nB：はじめまして、田中[たなか]です。グエンさんは 学生[がくせい]ですか。\nA：はい。でも、昔[むかし]は 図書館[としょかん]の 職員[しょくいん]でした。\nB：へえ、そうですか。',
            scriptVi:
              'A: Rất vui được gặp anh, em là Nguyên.\nB: Rất vui được gặp em, anh là Tanaka. Nguyên là sinh viên à?\nA: Vâng. Nhưng ngày xưa em là nhân viên thư viện.\nB: Ồ, vậy à?',
          },
          {
            id: 'ch02-listen2-q3',
            numberLabel: '③',
            promptJa: 'どこの お菓子[かし]ですか。',
            promptVi: 'Bánh kẹo của nước/ công ty/ hãng nào?',
            canonicalAnswer: '日本[にほん]の（お菓子[かし]）です。',
            acceptedAnswers: [
              '日本のです',
              '日本のお菓子です',
              'にほんのです',
              'にほんのおかしです',
            ],
            translationVi: 'Bánh kẹo của Nhật.',
            translationSource: 'book',
            scriptJa:
              'A：これ、よかったら どうぞ。\nB：ありがとうございます、お菓子[かし]ですか。\nA：はい、お米[こめ]の お菓子[かし]です。\nB：ベトナムの お菓子[かし]ですか。\nA：いいえ、日本[にほん]の です。',
            scriptVi:
              'A: Nếu được thì mời bạn ăn cái này nhé.\nB: Cảm ơn bạn, (đây là) bánh à?\nA: Vâng, đây là bánh làm từ gạo.\nB: Là bánh của Việt Nam à?\nA: Không, là bánh của Nhật ạ.',
          },
        ],
      },
      // 聞く練習❸ (Audio 2-15)
      {
        id: 'ch02-listen-3',
        titleJa: '聞く練習❸',
        titleVi: 'Luyện nghe 3',
        type: 'text_input',
        instructionVi: 'Nghe hội thoại và trả lời câu hỏi.',
        audioId: '2-15',
        questions: [
          {
            id: 'ch02-listen3-q1',
            numberLabel: '①',
            promptJa: 'ダンさんの 本[ほん]は、何[なん]の 本[ほん]ですか。',
            promptVi: 'Sách của Đăng là sách gì?',
            canonicalAnswer: '韓国料理[かんこくりょうり]の 本[ほん]です。',
            acceptedAnswers: ['韓国料理の本です', 'かんこくりょうりのほんです'],
            translationVi: 'Sách về món ăn Hàn quốc.',
            translationSource: 'book',
            scriptJa:
              'A：はじめまして、佐藤[さとう]です。\nB：はじめまして、ダンです。よろしくお願[ねが]いします。\nA：よろしくお願[ねが]いします。ダンさん、お仕事[しごと]は？\nB：私[わたし]は 作家[さっか]です。あ、これ 私[わたし]の 本[ほん]です。よかったら どうぞ。\nA：へえ、ありがとうございます。これは 何[なん]の 本[ほん]ですか。\nB：韓国料理[かんこくりょうり]の 本[ほん]です。佐藤[さとう]さんは、お仕事[しごと]は？\nA：私[わたし]は エンジニアで、学生[がくせい]です。\nB：え、学生[がくせい]ですか。\nA：はい。いろは大学[だいがく]の 学生[がくせい]です。月曜日[げつようび]から 金曜日[きんようび]まで 仕事[しごと]で、土曜日[どようび]は 学校[がっこう]です。\nB：そうですか。',
            scriptVi:
              'A: Rất vui được gặp cậu, tớ là Satou.\nB: Rất vui được gặp cậu, tớ là Đăng. Rất mong được cậu giúp đỡ.\nA: Rất mong được cậu giúp đỡ. Đăng ơi, thế công việc của cậu là gì?\nB: Tớ là nhà văn. À, đây là sách của tớ. Nếu được thì tớ tặng cậu nhé!\nA: Ồ, tớ cảm ơn. Đây là sách gì thế?\nB: Sách về món ăn Hàn Quốc. Thế còn Satou, công việc của cậu là gì?\nA: Tớ là kỹ sư và là sinh viên.\nB: Ồ, cậu là sinh viên à?\nA: Ừ. Tớ là sinh viên của trường đại học Iroha. Tớ làm việc từ thứ Hai đến thứ Sáu, còn thứ Bảy thì tớ học ở trường.\nB: Vậy à?',
          },
          {
            id: 'ch02-listen3-q2',
            numberLabel: '②',
            promptJa: '佐藤[さとう]さんは 土曜日[どようび]、仕事[しごと]ですか。',
            promptVi: 'Satou có làm việc thứ Bảy không?',
            canonicalAnswer: 'いいえ、仕事[しごと]じゃないです。 / いいえ、学校[がっこう]です。',
            acceptedAnswers: [
              'いいえ、仕事じゃないです',
              'いいえ、仕事じゃありません',
              'いいえ、学校です',
              'いいえ、しごとじゃないです',
              'いいえ、がっこうです',
              'いいえ、仕事じゃないです。学校です。',
            ],
            translationVi: 'Không, Satou không làm việc/ Không, Satou học ở trường.',
            translationSource: 'book',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // KIỂM TRA TỔNG HỢP (確認テスト) — Book pp. 79–80, Answer Key p. 29
  // =========================================================================
  reviewTest: {
    id: 'ch02-review',
    titleJa: '確認テスト',
    titleVi: 'Kiểm tra tổng hợp',
    exercises: [
      // 問題❶ (fill_blank)
      {
        id: 'ch02-test-1',
        titleJa: '問題❶',
        titleVi: 'Bài 1',
        type: 'fill_blank',
        instructionVi: 'Điền từ thích hợp vào trong dấu ngoặc ( ). Đánh dấu X vào ( ) không cần điền.',
        questions: [
          {
            id: 'ch02-test1-q1',
            numberLabel: '①',
            contextLines: [
              { speaker: 'A', textJa: 'これは 何[なん]（　　）本[ほん]ですか。' },
              { speaker: 'B', textJa: '日本語[にほんご]（　　）本[ほん]です。' },
            ],
            blankHints: ['Chỗ trống 1', 'Chỗ trống 2'],
            canonicalAnswer: 'の ; の',
            acceptedAnswers: ['の;の', 'の ; の', 'の, の', 'の の', 'の、の'],
            translationVi: 'A: Đây là sách về cái gì vậy? / B: Là sách tiếng Nhật.',
            translationSource: 'assistant',
          },
          {
            id: 'ch02-test1-q2',
            numberLabel: '②',
            contextLines: [{ textJa: '私[わたし]は TOMOTA の 社員[しゃいん]（　　）、エンジニアです。' }],
            blankHints: ['Chỗ trống'],
            canonicalAnswer: 'で',
            acceptedAnswers: ['で'],
            translationVi: 'Tôi là nhân viên của công ty TOMOTA và là kĩ sư.',
            translationSource: 'assistant',
          },
          {
            id: 'ch02-test1-q3',
            numberLabel: '③',
            contextLines: [
              { speaker: 'A', textJa: 'チャンさん（　　）ベトナム人[じん]ですか。' },
              { speaker: 'B', textJa: 'はい、そうです。' },
              { speaker: 'A', textJa: 'リンさん（　　）ベトナム人[じん]ですか。' },
              { speaker: 'B', textJa: 'いいえ、リンさん（　　）中国人[ちゅうごくじん]です。' },
            ],
            blankHints: ['Chỗ trống 1', 'Chỗ trống 2', 'Chỗ trống 3'],
            canonicalAnswer: 'は ; も ; は',
            acceptedAnswers: ['は;も;は', 'は ; も ; は', 'は, も, は', 'は も は', 'は、も、は'],
            translationVi:
              'A: Chị Trang là người Việt Nam à? / B: Vâng, đúng vậy. / A: Chị Rin cũng là người Việt Nam à? / B: Không, chị Rin là người Trung Quốc.',
            translationSource: 'assistant',
          },
          {
            id: 'ch02-test1-q4',
            numberLabel: '④',
            contextLines: [
              { speaker: 'A', textJa: 'それは（　　）の お菓子[かし]ですか。' },
              { speaker: 'B', textJa: 'ベトナムの お菓子[かし]です。' },
            ],
            blankHints: ['Chỗ trống'],
            canonicalAnswer: 'どこ',
            acceptedAnswers: ['どこ'],
            translationVi: 'A: Đó là bánh kẹo của nước nào vậy? / B: Là bánh kẹo của Việt Nam.',
            translationSource: 'assistant',
          },
          {
            id: 'ch02-test1-q5',
            numberLabel: '⑤',
            contextLines: [
              { speaker: 'A', textJa: 'それは（　　）の かばんですか。' },
              { speaker: 'B', textJa: 'ナムさんの かばんです。' },
            ],
            blankHints: ['Chỗ trống'],
            canonicalAnswer: '誰[だれ]',
            acceptedAnswers: ['誰', 'だれ'],
            translationVi: 'A: Đó là cặp của ai vậy? / B: Là cặp của anh Nam.',
            translationSource: 'assistant',
          },
        ],
      },
      // 問題❷ (text_input)
      {
        id: 'ch02-test-2',
        titleJa: '問題❷',
        titleVi: 'Bài 2',
        type: 'text_input',
        instructionVi: 'Sử dụng các từ trong ngoặc để đặt câu và hoàn thành đoạn hội thoại dưới đây.',
        questions: [
          {
            id: 'ch02-test2-q1',
            numberLabel: '①',
            contextLines: [
              { speaker: 'A', textJa: '（昨日[きのう]・仕事[しごと]）＿＿＿＿＿＿。' },
              { speaker: 'B', textJa: 'はい、仕事[しごと]でした。' },
            ],
            canonicalAnswer: '昨日[きのう]は 仕事[しごと]でしたか',
            acceptedAnswers: ['昨日は仕事でしたか', 'きのうはしごとでしたか'],
            translationVi: 'A: Hôm qua bạn có đi làm không? / B: Vâng, tôi đã đi làm.',
            translationSource: 'assistant',
          },
          {
            id: 'ch02-test2-q2',
            numberLabel: '②',
            contextLines: [
              { speaker: 'A', textJa: 'ゴールデンウィークは 休[やす]みでしたか。' },
              {
                speaker: 'B',
                textJa: 'いいえ、（休[やす]み）＿＿＿＿＿＿。（ずっと・仕事[しごと]）＿＿＿＿＿＿。',
              },
            ],
            canonicalAnswer: '休[やす]みじゃなかったです；ずっと 仕事[しごと]でした。',
            acceptedAnswers: [
              '休みじゃなかったです；ずっと仕事でした',
              '休みじゃなかったです。ずっと仕事でした。',
              '休みじゃありませんでした。ずっと仕事でした。',
              '休みではありませんでした。ずっと仕事でした。',
              'やすみじゃなかったです。ずっとしごとでした。',
            ],
            translationVi:
              'A: Tuần lễ Vàng bạn có được nghỉ không? / B: Không, không phải ngày nghỉ. Tôi đã làm việc suốt.',
            translationSource: 'assistant',
          },
          {
            id: 'ch02-test2-q3',
            numberLabel: '③',
            contextLines: [
              { speaker: 'A', textJa: '（それ・誰[だれ]・本[ほん]）＿＿＿＿＿＿。' },
              { speaker: 'B', textJa: 'あ、私[わたし]の 本[ほん]です。' },
              { speaker: 'A', textJa: '（何[なん]・本[ほん]）＿＿＿＿＿＿。' },
              { speaker: 'B', textJa: 'ベトナム料理[りょうり]の 本[ほん]です。' },
            ],
            canonicalAnswer: 'それは 誰[だれ]の 本[ほん]ですか；何[なん]の 本[ほん]ですか。',
            acceptedAnswers: [
              'それは誰の本ですか；何の本ですか',
              'それは誰の本ですか。何の本ですか。',
              'それはだれのほんですか。なんのほんですか。',
            ],
            translationVi:
              'A: Đó là sách của ai vậy? / B: À, là sách của tôi. / A: Là sách về cái gì vậy? / B: Là sách về ẩm thực Việt Nam.',
            translationSource: 'assistant',
          },
          {
            id: 'ch02-test2-q4',
            numberLabel: '④',
            contextLines: [
              {
                speaker: 'A',
                textJa: 'はじめまして。リンです。ABC カンパニーの 社員[しゃいん]です。',
              },
              {
                speaker: 'B',
                textJa: 'はじめまして。佐藤[さとう]です。（ABC 大学[だいがく]・学生[がくせい]・作家[さっか]）＿＿＿＿＿＿。',
              },
            ],
            canonicalAnswer: 'ABC 大学[だいがく]の 学生[がくせい]で、作家[さっか]です',
            acceptedAnswers: [
              'ABC大学の学生で、作家です',
              'ABC大学の学生で作家です',
              'ABCだいがくのがくせいで、さっかです',
            ],
            translationVi:
              'A: Rất vui được gặp bạn. Tôi là Rin, nhân viên công ty ABC. / B: Rất vui được gặp bạn. Tôi là Sato. Tôi là sinh viên đại học ABC và là nhà văn.',
            translationSource: 'assistant',
          },
          {
            id: 'ch02-test2-q5',
            numberLabel: '⑤',
            promptVi: 'Hỏi để xác nhận thông tin',
            contextLines: [
              { speaker: 'A', textJa: '（昨日[きのう]・誕生日[たんじょうび]）＿＿＿＿＿＿。' },
              { speaker: 'B', textJa: 'いいえ、誕生日[たんじょうび]は 明日[あした]です。' },
            ],
            canonicalAnswer: '昨日[きのう]は 誕生日[たんじょうび]でしたよね',
            acceptedAnswers: ['昨日は誕生日でしたよね', 'きのうはたんじょうびでしたよね'],
            translationVi: 'A: Hôm qua là sinh nhật bạn đúng không? / B: Không, sinh nhật tôi là ngày mai.',
            translationSource: 'assistant',
          },
        ],
      },
      // 問題❸ (open_note — đáp án gợi ý theo sách Đáp án trang 29)
      {
        id: 'ch02-test-3',
        titleJa: '問題❸',
        titleVi: 'Bài 3 (Trả lời câu hỏi — Đáp án gợi ý)',
        type: 'open_note',
        instructionVi: 'Trả lời câu hỏi (so sánh với đáp án gợi ý trong sách).',
        questions: [
          {
            id: 'ch02-test3-q1',
            numberLabel: '①',
            promptJa: '昨日[きのう]は 休[やす]みでしたか。',
            canonicalAnswer: 'はい、休[やす]みでした。 / いいえ、休[やす]みじゃなかったです。',
            translationVi: 'Hôm qua có phải là ngày nghỉ không? → Vâng, là ngày nghỉ. / Không, không phải ngày nghỉ.',
            translationSource: 'assistant',
          },
          {
            id: 'ch02-test3-q2',
            numberLabel: '②',
            image: '/images/ch02/test3-2.png',
            imageAlt: 'Quyển sách có chữ にほんご',
            promptJa: 'これは 何[なん]の 本[ほん]ですか。',
            canonicalAnswer: '日本語[にほんご] / 料理[りょうり] / カメラの 本[ほん]です。',
            translationVi: 'Đây là sách về cái gì? → Là sách tiếng Nhật (gợi ý sách: tiếng Nhật / nấu ăn / máy ảnh).',
            translationSource: 'assistant',
          },
          {
            id: 'ch02-test3-q3',
            numberLabel: '③',
            promptJa: 'Miến は 何[なん]の 麺[めん]* ですか。',
            promptVi: '* 麺 (めん): sợi mì',
            canonicalAnswer: '豆[まめ]の 麺[めん]です。',
            translationVi: 'Miến là sợi mì làm từ gì? → Là sợi mì làm từ đậu.',
            translationSource: 'assistant',
          },
          {
            id: 'ch02-test3-q4',
            numberLabel: '④',
            promptJa: '昨日[きのう]は 何曜日[なんようび]でしたか。',
            canonicalAnswer: '月曜日[げつようび]でした。',
            translationVi: 'Hôm qua là thứ mấy? → (Gợi ý) Là thứ Hai.',
            translationSource: 'assistant',
          },
          {
            id: 'ch02-test3-q5',
            numberLabel: '⑤',
            promptJa: 'あなたの 国[くに]と 仕事[しごと]を 教[おし]えてください。',
            promptVi: 'Hãy cho tôi biết bạn đến từ đâu và công việc là gì?',
            canonicalAnswer: '私[わたし]は ベトナム人[じん]で、会社員[かいしゃいん]です。',
            translationVi: '(Gợi ý) Tôi là người Việt Nam và là nhân viên công ty.',
            translationSource: 'assistant',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // DANH SÁCH NGỮ PHÁP (文型リスト) — Book p. 81
  // =========================================================================
  grammarList: {
    id: 'ch02-list',
    titleJa: '文型リスト',
    titleVi: 'Danh sách ngữ pháp Chương 02',
    instructionVi:
      'Ôn tập 8 mẫu ngữ pháp của Chương 02 và tự ghi chú nghĩa tiếng Việt hoặc ví dụ của riêng bạn vào từng mục.',
    items: [
      {
        id: 'ch02-gl-1',
        number: '①',
        partCode: '2A',
        pattern: '（N₁ は） N₂ でした',
        exampleJa: '昨日[きのう]は 休[やす]みでした。',
        meaningVi: 'N₁ (đã) là N₂',
      },
      {
        id: 'ch02-gl-2',
        number: '②',
        partCode: '2A',
        pattern: '（N₁ は） N₂ じゃなかったです / じゃありませんでした / ではありませんでした',
        exampleJa: '昨日[きのう]は 仕事[しごと]じゃなかったです。',
        meaningVi: 'N₁ (đã) không phải là N₂',
      },
      {
        id: 'ch02-gl-3',
        number: '③',
        partCode: '2B',
        pattern: '誰[だれ]の N₂ ですか → N₁(chủ sở hữu) の N₂ です',
        exampleJa: 'この かばんは 誰[だれ]の かばんですか。→ ナムさんの かばんです。',
        meaningVi: 'N₂ của ai? → N₂ của N₁',
      },
      {
        id: 'ch02-gl-4',
        number: '④',
        partCode: '2B',
        pattern: '何[なん]の N₂ ですか → N₁(nội dung) の N₂ です',
        exampleJa: 'これは 日本語[にほんご]の 本[ほん]です。',
        meaningVi: 'N₂ về cái gì? → N₂ về N₁',
      },
      {
        id: 'ch02-gl-5',
        number: '⑤',
        partCode: '2B',
        pattern: 'どこの N₂ ですか → N₁(xuất xứ) の N₂ です',
        exampleJa: 'これは どこの ケーキですか。→ MoriMori の ケーキです。',
        meaningVi: 'N₂ có nguồn gốc, xuất xứ ở đâu? → N₂ của/ từ N₁',
      },
      {
        id: 'ch02-gl-6',
        number: '⑥',
        partCode: '2B',
        pattern: '何[なん]の N₂ ですか → N₁(nguyên liệu) の N₂ です',
        exampleJa: 'これは 豆[まめ]の お菓子[かし]です。',
        meaningVi: 'N₂ được làm từ gì? → N₂ được làm từ N₁',
      },
      {
        id: 'ch02-gl-7',
        number: '⑦',
        partCode: '2C',
        pattern: 'N₁(nơi sở thuộc) の N₂',
        exampleJa: '田中[たなか]さんは ABC カンパニーの 社員[しゃいん]です。',
        meaningVi: 'N₂ của/ thuộc (cơ quan tổ chức) N₁',
      },
      {
        id: 'ch02-gl-8',
        number: '⑧',
        partCode: '2C',
        pattern: '（N₁ は） N₂ で、 N₃ です',
        exampleJa: '田中[たなか]さんは 日本人[にほんじん]で、ABC カンパニーの 社員[しゃいん]です。',
        meaningVi: 'N₁ là N₂ và là N₃',
      },
    ],
  },
};
