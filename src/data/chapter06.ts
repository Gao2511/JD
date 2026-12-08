import type { ChapterData } from '../types/book';

/**
 * Chương 06 — GUNGUN JOUTATSU! Tiếng Nhật sơ cấp N5 (Quyển 1, trang 201–244)
 * Source PDF: `6.CHƯƠNG 6-GUNGUN N5-Q1_260829.pdf` (44 pages)
 * Answer Key: `dapan_Q1.pdf` (pages 76–92)
 * Audio Tracks: `6-1` .. `6-17` (`public/audio/q1/6-*.mp3`)
 */
export const CHAPTER_DATA: ChapterData = {
  "id": "ch06",
  "number": 6,
  "volume": "q1",
  "titleJa": "第06課 7時[じ]に 起[お]きます。",
  "titleVi": "Chương 06 — Tôi thức dậy lúc 7 giờ.",
  "parts": [
    {
      "id": "ch06-a",
      "partLetter": "A",
      "code": "6A",
      "titleJa": "7時[じ]に 起[お]きます。",
      "titleVi": "Tôi thức dậy lúc 7 giờ.",
      "goalsVi": [
        "Có thể đặt câu với động từ để kể về những việc sẽ làm, thường làm hoặc đã làm.",
        "Có thể diễn tả thời điểm, khoảng thời gian thực hiện hành động nào đó.",
        "Có thể phủ định hành động nào đó không xảy ra ở thì Phi quá khứ và Quá khứ."
      ],
      "keyPatterns": [
        {
          "ja": "① Vます ｜ Vました",
          "vi": "V / sẽ V ｜ đã V"
        },
        {
          "ja": "② ～時[じ]に + V ／ (?) 何時[なんじ]に + Vか",
          "vi": "V vào lúc ～ giờ"
        },
        {
          "ja": "③ ～時間[じかん] / 分[ふん] + V ／ (?) 何時間[なんじかん] / 何分[なんぷん] + Vか",
          "vi": "V (trong) ～ tiếng / ～ phút"
        },
        {
          "ja": "④ ～から ～ まで + V ／ (?) ～から ～ まで + Vか",
          "vi": "V từ ～ đến ～"
        },
        {
          "ja": "⑤ Vません ｜ Vませんでした",
          "vi": "Không V / Đã không V"
        }
      ],
      "vocab": {
        "audioId": "6-1",
        "words": [
          {
            "id": "ch06-a-v01",
            "wordJa": "天気[てんき]",
            "readingKana": "てんき",
            "pitch": [
              {
                "text": "て",
                "high": true,
                "drop": true
              },
              {
                "text": "んき",
                "high": false
              }
            ],
            "meaningVi": "thời tiết",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-a-v02",
            "wordJa": "体調[たいちょう]",
            "readingKana": "たいちょう",
            "pitch": [
              {
                "text": "た",
                "high": false
              },
              {
                "text": "いちょう",
                "high": true
              }
            ],
            "meaningVi": "tình trạng cơ thể",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-a-v03",
            "wordJa": "ご飯[はん]",
            "readingKana": "ごはん",
            "pitch": [
              {
                "text": "ご",
                "high": true,
                "drop": true
              },
              {
                "text": "はん",
                "high": false
              }
            ],
            "meaningVi": "cơm, bữa cơm",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-a-v04",
            "wordJa": "毎朝[まいあさ]",
            "readingKana": "まいあさ",
            "pitch": [
              {
                "text": "ま",
                "high": true,
                "drop": true
              },
              {
                "text": "いあさ",
                "high": false
              }
            ],
            "meaningVi": "hàng sáng, sáng nào cũng",
            "noteVi": "(N/Adv.)"
          },
          {
            "id": "ch06-a-v05",
            "wordJa": "毎晩[まいばん]",
            "readingKana": "まいばん",
            "pitch": [
              {
                "text": "ま",
                "high": true,
                "drop": true
              },
              {
                "text": "いばん",
                "high": false
              }
            ],
            "meaningVi": "hàng tối, tối nào cũng",
            "noteVi": "(N/Adv.)"
          },
          {
            "id": "ch06-a-v06",
            "wordJa": "スケジュール",
            "readingKana": "スケジュール",
            "pitch": [
              {
                "text": "ス",
                "high": false
              },
              {
                "text": "ケ",
                "high": true,
                "drop": true
              },
              {
                "text": "ジュール",
                "high": false
              }
            ],
            "meaningVi": "lịch trình",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-a-v07",
            "wordJa": "すごい",
            "readingKana": "すごい",
            "pitch": [
              {
                "text": "す",
                "high": false
              },
              {
                "text": "ご",
                "high": true,
                "drop": true
              },
              {
                "text": "い",
                "high": false
              }
            ],
            "meaningVi": "tuyệt vời, siêu, giỏi",
            "noteVi": "(Aい)"
          },
          {
            "id": "ch06-a-v08",
            "wordJa": "働[はたら]きます",
            "readingKana": "はたらきます",
            "pitch": [
              {
                "text": "は",
                "high": false
              },
              {
                "text": "たらきま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "làm việc",
            "noteVi": "(V I)"
          },
          {
            "id": "ch06-a-v09",
            "wordJa": "歩[ある]きます",
            "readingKana": "あるきます",
            "pitch": [
              {
                "text": "あ",
                "high": false
              },
              {
                "text": "るきま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "đi bộ",
            "noteVi": "(V I)"
          },
          {
            "id": "ch06-a-v10",
            "wordJa": "休[やす]みます",
            "readingKana": "やすみます",
            "pitch": [
              {
                "text": "や",
                "high": false
              },
              {
                "text": "すみま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "nghỉ ngơi",
            "noteVi": "(V I)"
          },
          {
            "id": "ch06-a-v11",
            "wordJa": "遊[あそ]びます",
            "readingKana": "あそびます",
            "pitch": [
              {
                "text": "あ",
                "high": false
              },
              {
                "text": "そびま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "chơi",
            "noteVi": "(V I)"
          },
          {
            "id": "ch06-a-v12",
            "wordJa": "寝[ね]ます",
            "readingKana": "ねます",
            "pitch": [
              {
                "text": "ね",
                "high": false
              },
              {
                "text": "ま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "ngủ",
            "noteVi": "(V II)"
          },
          {
            "id": "ch06-a-v13",
            "wordJa": "起[お]きます",
            "readingKana": "おきます",
            "pitch": [
              {
                "text": "お",
                "high": false
              },
              {
                "text": "きま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "thức dậy",
            "noteVi": "(V II)"
          },
          {
            "id": "ch06-a-v14",
            "wordJa": "疲[つか]れます",
            "readingKana": "つかれます",
            "pitch": [
              {
                "text": "つ",
                "high": false
              },
              {
                "text": "かれま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "mệt mỏi",
            "noteVi": "(V II)"
          },
          {
            "id": "ch06-a-v15",
            "wordJa": "出[で]かけます",
            "readingKana": "でかけます",
            "pitch": [
              {
                "text": "で",
                "high": false
              },
              {
                "text": "かけま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "ra ngoài",
            "noteVi": "(V II)"
          },
          {
            "id": "ch06-a-v16",
            "wordJa": "勉強[べんきょう]（します）",
            "readingKana": "べんきょう（します）",
            "pitch": [
              {
                "text": "べ",
                "high": false
              },
              {
                "text": "んきょう（しま",
                "high": true,
                "drop": true
              },
              {
                "text": "す）",
                "high": false
              }
            ],
            "meaningVi": "học",
            "noteVi": "(N/V III)"
          },
          {
            "id": "ch06-a-v17",
            "wordJa": "これから",
            "readingKana": "これから",
            "pitch": [
              {
                "text": "こ",
                "high": false
              },
              {
                "text": "れから",
                "high": true
              }
            ],
            "meaningVi": "từ giờ (trở đi)",
            "noteVi": "(N/Adv.)"
          },
          {
            "id": "ch06-a-v18",
            "wordJa": "いつも",
            "readingKana": "いつも",
            "pitch": [
              {
                "text": "い",
                "high": true,
                "drop": true
              },
              {
                "text": "つも",
                "high": false
              }
            ],
            "meaningVi": "lúc nào cũng",
            "noteVi": "(N/Adv.)"
          },
          {
            "id": "ch06-a-v19",
            "wordJa": "ときどき",
            "readingKana": "ときどき",
            "pitch": [
              {
                "text": "と",
                "high": false
              },
              {
                "text": "きどき",
                "high": true
              }
            ],
            "meaningVi": "thỉnh thoảng",
            "noteVi": "(Adv.)"
          },
          {
            "id": "ch06-a-v20",
            "wordJa": "ゆっくり",
            "readingKana": "ゆっくり",
            "pitch": [
              {
                "text": "ゆ",
                "high": false
              },
              {
                "text": "っく",
                "high": true,
                "drop": true
              },
              {
                "text": "り",
                "high": false
              }
            ],
            "meaningVi": "từ từ, thong thả",
            "noteVi": "(Adv.)"
          },
          {
            "id": "ch06-a-v21",
            "wordJa": "～時間[じかん]",
            "readingKana": "～じかん",
            "pitch": [
              {
                "text": "～",
                "high": false
              },
              {
                "text": "じ",
                "high": true,
                "drop": true
              },
              {
                "text": "かん",
                "high": false
              }
            ],
            "meaningVi": "～ tiếng",
            "noteVi": "(Hậu tố)"
          },
          {
            "id": "ch06-a-v22",
            "wordJa": "1時間[いちじかん]",
            "readingKana": "いちじかん",
            "pitch": [
              {
                "text": "い",
                "high": false
              },
              {
                "text": "ちじ",
                "high": true,
                "drop": true
              },
              {
                "text": "かん",
                "high": false
              }
            ],
            "meaningVi": "1 tiếng",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-a-v23",
            "wordJa": "2時間[にじかん]",
            "readingKana": "にじかん",
            "pitch": [
              {
                "text": "に",
                "high": false
              },
              {
                "text": "じ",
                "high": true,
                "drop": true
              },
              {
                "text": "かん",
                "high": false
              }
            ],
            "meaningVi": "2 tiếng",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-a-v24",
            "wordJa": "3時間[さんじかん]",
            "readingKana": "さんじかん",
            "pitch": [
              {
                "text": "さ",
                "high": false
              },
              {
                "text": "んじ",
                "high": true,
                "drop": true
              },
              {
                "text": "かん",
                "high": false
              }
            ],
            "meaningVi": "3 tiếng",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-a-v25",
            "wordJa": "～くらい / ぐらい",
            "readingKana": "～くらい/ぐらい",
            "pitch": [
              {
                "text": "～くらい/ぐらい",
                "high": false
              }
            ],
            "meaningVi": "khoảng ～",
            "noteVi": "(Trợ từ)"
          },
          {
            "id": "ch06-a-v26",
            "wordJa": "1時[いちじ]くらい",
            "readingKana": "いちじくらい",
            "pitch": [
              {
                "text": "い",
                "high": false
              },
              {
                "text": "ちじく",
                "high": true,
                "drop": true
              },
              {
                "text": "らい",
                "high": false
              }
            ],
            "meaningVi": "khoảng 1 giờ",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-a-v27",
            "wordJa": "2時[にじ]くらい",
            "readingKana": "にじくらい",
            "pitch": [
              {
                "text": "に",
                "high": false
              },
              {
                "text": "じく",
                "high": true,
                "drop": true
              },
              {
                "text": "らい",
                "high": false
              }
            ],
            "meaningVi": "khoảng 2 giờ",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-a-v28",
            "wordJa": "4時[よじ]くらい",
            "readingKana": "よじくらい",
            "pitch": [
              {
                "text": "よ",
                "high": false
              },
              {
                "text": "じく",
                "high": true,
                "drop": true
              },
              {
                "text": "らい",
                "high": false
              }
            ],
            "meaningVi": "khoảng 4 giờ",
            "noteVi": "(N)"
          }
        ],
        "expressions": [
          {
            "id": "ch06-a-e01",
            "wordJa": "気持[きも]ちがいい",
            "readingKana": "きもちがいい",
            "pitch": [
              {
                "text": "き",
                "high": false
              },
              {
                "text": "もちがい",
                "high": true,
                "drop": true
              },
              {
                "text": "い",
                "high": false
              }
            ],
            "meaningVi": "cảm thấy thoải mái, dễ chịu",
            "noteVi": "(表現)"
          },
          {
            "id": "ch06-a-e02",
            "wordJa": "さあ",
            "readingKana": "さあ",
            "pitch": [
              {
                "text": "さ",
                "high": true,
                "drop": true
              },
              {
                "text": "あ",
                "high": false
              }
            ],
            "meaningVi": "nào (hô hào, thúc giục trước khi làm việc gì đó)",
            "noteVi": "(表現)"
          },
          {
            "id": "ch06-a-e03",
            "wordJa": "問題[もんだい]ない",
            "readingKana": "もんだいない",
            "pitch": [
              {
                "text": "も",
                "high": false
              },
              {
                "text": "んだいな",
                "high": true,
                "drop": true
              },
              {
                "text": "い",
                "high": false
              }
            ],
            "meaningVi": "không vấn đề gì",
            "noteVi": "(表現)"
          }
        ]
      },
      "grammarPoints": [
        {
          "id": "ch06-gp1",
          "number": "①",
          "pattern": "Vます ｜ Vました",
          "meaningVi": "V / sẽ V (thì Phi quá khứ) ｜ đã V (thì Quá khứ)",
          "situationVi": "Tình huống 1: Tanaka và Nam đang đi bộ cùng nhau.",
          "dialogueImage": "/images/ch06/6a-sit1.png",
          "dialogueImageAlt": "Tình huống 1: Tanaka và Nam đang đi bộ cùng nhau.",
          "dialogueLines": [
            {
              "speaker": "Tanaka",
              "textJa": "今日[きょう]は いい 天気[てんき]ですね！",
              "translationVi": "Hôm nay thời tiết đẹp quá nhỉ!"
            },
            {
              "speaker": "Nam",
              "textJa": "そうですね！ よかったですね。",
              "translationVi": "Đúng thế ạ! May quá."
            },
            {
              "speaker": "Nam",
              "textJa": "今日[きょう]の スケジュールは？",
              "translationVi": "Lịch trình hôm nay thế nào ạ?"
            },
            {
              "speaker": "Tanaka",
              "textJa": "これから 3時間[じかん] 歩[ある]きます。体調[たいちょう]は どうですか。昨日[きのう]は 何時[なんじ]に 寝[ね]ましたか。",
              "translationVi": "Từ giờ chúng ta sẽ đi bộ 3 tiếng. Tình trạng sức khỏe của cậu thế nào? Hôm qua cậu ngủ lúc mấy giờ?"
            },
            {
              "speaker": "Nam",
              "textJa": "昨日[きのう]は 10時[じ]に 寝[ね]ました。今朝[けさ]は 6時[じ]に 起[お]きました。問題[もんだい]ないです！",
              "translationVi": "Hôm qua tôi ngủ lúc 10 giờ. Sáng nay tôi thức dậy lúc 6 giờ. Không vấn đề gì ạ!"
            }
          ],
          "audioId": "6-2",
          "explanationVi": [
            "Trong những bài học trước, chúng ta đã được học hai động từ là 「あります」「います」 thể hiện trạng thái, sự tồn tại của một chủ thể nào đó. Trong bài này sẽ đề cập tới các động từ khác, diễn tả hành động, thói quen, trạng thái...",
            "Trước hết, động từ trong tiếng Nhật được chia về các thì Quá khứ, Phi quá khứ như sau:",
            "• 「Vます」: V / sẽ V (động từ ở thì Phi quá khứ — hiện tại, tương lai).",
            "• 「Vました」: đã V (động từ ở thì Quá khứ)."
          ],
          "examples": [
            {
              "ja": "寝[ね]ます → 寝[ね]ました",
              "vi": "ngủ → đã ngủ"
            },
            {
              "ja": "起[お]きます → 起[お]きました",
              "vi": "thức dậy → đã thức dậy"
            },
            {
              "ja": "働[はたら]きます → 働[はたら]きました",
              "vi": "làm việc → đã làm việc"
            }
          ],
          "exercises": [
            {
              "id": "ch06-a-ex1",
              "titleJa": "練習❶",
              "type": "text_input",
              "instructionVi": "Chia động từ theo bảng dưới đây (Vます ↔ Vました).",
              "example": {
                "promptJa": "休[やす]みます",
                "answerJa": "休[やす]みました"
              },
              "questions": [
                {
                  "id": "ch06-a-ex1-q1",
                  "numberLabel": "1",
                  "promptJa": "（Vます） ← 働[はたら]きました",
                  "canonicalAnswer": "働[はたら]きます",
                  "acceptedAnswers": [
                    "働きます",
                    "はたらきます"
                  ],
                  "translationVi": "làm việc",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex1-q2",
                  "numberLabel": "2",
                  "promptJa": "寝[ね]ます → （Vました）",
                  "canonicalAnswer": "寝[ね]ました",
                  "acceptedAnswers": [
                    "寝ました",
                    "ねました"
                  ],
                  "translationVi": "đã ngủ",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex1-q3",
                  "numberLabel": "3",
                  "promptJa": "出[で]かけます → （Vました）",
                  "canonicalAnswer": "出[で]かけました",
                  "acceptedAnswers": [
                    "出かけました",
                    "でかけました"
                  ],
                  "translationVi": "đã ra ngoài",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex1-q4",
                  "numberLabel": "4",
                  "promptJa": "（Vます） ← 遊[あそ]びました",
                  "canonicalAnswer": "遊[あそ]びます",
                  "acceptedAnswers": [
                    "遊びます",
                    "あそびます"
                  ],
                  "translationVi": "chơi",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex1-q5",
                  "numberLabel": "5",
                  "promptJa": "疲[つか]れます → （Vました）",
                  "canonicalAnswer": "疲[つか]れました",
                  "acceptedAnswers": [
                    "疲れました",
                    "つかれました"
                  ],
                  "translationVi": "đã mệt",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex1-q6",
                  "numberLabel": "6",
                  "promptJa": "（Vます） ← 起[お]きました",
                  "canonicalAnswer": "起[お]きます",
                  "acceptedAnswers": [
                    "起きます",
                    "おきます"
                  ],
                  "translationVi": "thức dậy",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex1-q7",
                  "numberLabel": "7",
                  "promptJa": "歩[ある]きます → （Vました）",
                  "canonicalAnswer": "歩[ある]きました",
                  "acceptedAnswers": [
                    "歩きました",
                    "あるきました"
                  ],
                  "translationVi": "đã đi bộ",
                  "translationSource": "assistant"
                }
              ]
            }
          ]
        },
        {
          "id": "ch06-gp2",
          "number": "②",
          "pattern": "～時[じ]に + V ／ (?) 何時[なんじ]に + Vか",
          "meaningVi": "V vào lúc ～ giờ",
          "explanationVi": [
            "Mẫu câu dùng để nói về thời điểm một hành động diễn ra.",
            "「に」 là trợ từ để chỉ thời điểm diễn ra hành động.",
            "Cách đặt câu hỏi: 「何時に Vか？」 / 「いつ Vか？」"
          ],
          "examples": [
            {
              "ja": "私[わたし]は 毎朝[まいあさ] 6時[じ]に 起[お]きます。",
              "vi": "Tôi thường thức dậy lúc 6 giờ hàng sáng."
            },
            {
              "ja": "昨日[きのう]は 9時[じ]に 寝[ね]ました。",
              "vi": "Hôm qua, tôi đi ngủ lúc 9 giờ."
            },
            {
              "ja": "田中[たなか]さんは 明日[あした]、何時[なんじ]に 出[で]かけますか。",
              "vi": "Ngày mai anh Tanaka sẽ ra ngoài lúc mấy giờ?"
            },
            {
              "ja": "今日[きょう]は いつ 寝[ね]ますか。",
              "vi": "Hôm nay, bạn ngủ lúc mấy giờ?"
            }
          ],
          "notesVi": [
            "Lưu ý: Không dùng 「に」 với các trạng từ chỉ thời gian chung chung (không phải thời điểm cụ thể) như: 昨日、今日、明日、先週、今週、来週、今月、先月、来月..."
          ],
          "exercises": [
            {
              "id": "ch06-a-ex2",
              "titleJa": "練習❷",
              "type": "text_input",
              "instructionVi": "Dựa vào tranh gợi ý và đặt câu theo mẫu.",
              "example": {
                "promptJa": "明日[あした]",
                "answerJa": "明日[あした]、5時[じ]に 起[お]きます。"
              },
              "questions": [
                {
                  "id": "ch06-a-ex2-q1",
                  "numberLabel": "①",
                  "promptJa": "毎晩[まいばん]",
                  "image": "/images/ch06/6a-ex2-1.png",
                  "canonicalAnswer": "毎晩[まいばん]、10時[じゅうじ]に寝[ね]ます。",
                  "acceptedAnswers": [
                    "毎晩、10時に寝ます。",
                    "毎晩10時に寝ます",
                    "まいばん、10じにねます",
                    "毎晩、十時に寝ます"
                  ],
                  "translationVi": "Hàng tối tôi đi ngủ lúc 10 giờ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex2-q2",
                  "numberLabel": "②",
                  "promptJa": "昨日[きのう]",
                  "image": "/images/ch06/6a-ex2-2.png",
                  "canonicalAnswer": "昨日[きのう]、2時[にじ]に寝[ね]ました。",
                  "acceptedAnswers": [
                    "昨日、2時に寝ました。",
                    "昨日2時に寝ました",
                    "きのう、2じにねました",
                    "昨日は2時に寝ました"
                  ],
                  "translationVi": "Hôm qua tôi đã đi ngủ lúc 2 giờ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex2-q3",
                  "numberLabel": "③",
                  "promptJa": "毎朝[まいあさ]",
                  "image": "/images/ch06/6a-ex2-3.png",
                  "canonicalAnswer": "毎朝[まいあさ]、7時[しちじ]に起[お]きます。",
                  "acceptedAnswers": [
                    "毎朝、7時に起きます。",
                    "毎朝7時に起きます",
                    "まいあさ、7じにおきます"
                  ],
                  "translationVi": "Hàng sáng tôi thức dậy lúc 7 giờ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex2-q4",
                  "numberLabel": "④",
                  "promptJa": "今朝[けさ]",
                  "image": "/images/ch06/6a-ex2-4.png",
                  "canonicalAnswer": "今朝[けさ]、11時[じゅういちじ]に出[で]かけました。",
                  "acceptedAnswers": [
                    "今朝、11時に出かけました。",
                    "今朝11時に出かけました",
                    "けさ、11じにでかけました"
                  ],
                  "translationVi": "Sáng nay tôi đã ra ngoài lúc 11 giờ.",
                  "translationSource": "assistant"
                }
              ]
            },
            {
              "id": "ch06-a-ex3",
              "titleJa": "練習❸",
              "type": "text_input",
              "instructionVi": "Nhìn vào tranh và gợi ý dưới đây để đặt câu hội thoại phù hợp.",
              "example": {
                "promptJa": "毎朝[まいあさ]",
                "answerJa": "A：毎朝[まいあさ]、何時[なんじ]に 起[お]きますか。 B：5時[じ]50分[ぷん]に 起[お]きます。"
              },
              "questions": [
                {
                  "id": "ch06-a-ex3-q1",
                  "numberLabel": "①",
                  "promptJa": "昨日[きのう]の 夜[よる]",
                  "image": "/images/ch06/6a-ex3-1.png",
                  "canonicalAnswer": "A：昨日[きのう]の夜[よる]、何時[なんじ]に寝[ね]ましたか。 B：11時[じゅういちじ]に寝[ね]ました。",
                  "acceptedAnswers": [
                    "A：昨日の夜、何時に寝ましたか。 B：11時に寝ました。",
                    "昨日の夜、何時に寝ましたか。11時に寝ました。",
                    "11時に寝ました"
                  ],
                  "translationVi": "A: Tối hôm qua bạn ngủ lúc mấy giờ? — B: Tôi ngủ lúc 11 giờ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex3-q2",
                  "numberLabel": "②",
                  "promptJa": "今朝[けさ]",
                  "image": "/images/ch06/6a-ex3-2.png",
                  "canonicalAnswer": "A：今朝[けさ]、何時[なんじ]に起[お]きましたか。 B：7時[しちじ]15分[ふん]に起[お]きました。",
                  "acceptedAnswers": [
                    "A：今朝、何時に起きましたか。 B：7時15分に起きました。",
                    "今朝、何時に起きましたか。7時15分に起きました。",
                    "7時15分に起きました"
                  ],
                  "translationVi": "A: Sáng nay bạn thức dậy lúc mấy giờ? — B: Tôi thức dậy lúc 7 giờ 15 phút.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex3-q3",
                  "numberLabel": "③",
                  "promptJa": "いつも",
                  "image": "/images/ch06/6a-ex3-3.png",
                  "canonicalAnswer": "A：いつも、何時[なんじ]に寝[ね]ますか。 B：10時[じゅうじ]30分[ぷん]に寝[ね]ます。",
                  "acceptedAnswers": [
                    "A：いつも、何時に寝ますか。 B：10時30分に寝ます。",
                    "いつも、何時に寝ますか。10時半に寝ます。",
                    "10時30分に寝ます",
                    "10時半に寝ます"
                  ],
                  "translationVi": "A: Bạn thường đi ngủ lúc mấy giờ? — B: Tôi ngủ lúc 10 giờ 30 phút.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex3-q4",
                  "numberLabel": "④",
                  "promptJa": "毎日[まいにち]",
                  "image": "/images/ch06/6a-ex3-4.png",
                  "canonicalAnswer": "A：毎日[まいにち]、何時[なんじ]に休[やす]みますか。 B：12時[じゅうにじ]に休[やす]みます。",
                  "acceptedAnswers": [
                    "A：毎日、何時に休みますか。 B：12時に休みます。",
                    "毎日、何時に休みますか。12時に休みます。",
                    "12時に休みます"
                  ],
                  "translationVi": "A: Hàng ngày bạn nghỉ lúc mấy giờ? — B: Tôi nghỉ lúc 12 giờ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex3-q5",
                  "numberLabel": "⑤",
                  "promptJa": "毎日[まいにち]（Trả lời tự do）",
                  "image": "/images/ch06/6a-ex3-5.png",
                  "canonicalAnswer": "A：毎日[まいにち]、何時[なんじ]に起[お]きますか。 B：6時半[ろくじはん]に起[お]きます。",
                  "acceptedAnswers": [
                    "A：毎日、何時に起きますか。 B：6時半に起きます。",
                    "毎日、何時に起きますか。6時半に起きます。",
                    "6時半に起きます"
                  ],
                  "translationVi": "A: Hàng ngày bạn thức dậy lúc mấy giờ? — B: (Gợi ý) Tôi dậy lúc 6 giờ rưỡi.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex3-q6",
                  "numberLabel": "⑥",
                  "promptJa": "昨日[きのう]（Trả lời tự do）",
                  "image": "/images/ch06/6a-ex3-6.png",
                  "canonicalAnswer": "A：昨日[きのう]、何時[なんじ]に寝[ね]ましたか。 B：11時半[じゅういちじはん]に寝[ね]ました。",
                  "acceptedAnswers": [
                    "A：昨日、何時に寝ましたか。 B：11時半に寝ました。",
                    "昨日、何時に寝ましたか。11時半に寝ました。",
                    "11時半に寝ました"
                  ],
                  "translationVi": "A: Hôm qua bạn đi ngủ lúc mấy giờ? — B: (Gợi ý) Tôi ngủ lúc 11 giờ rưỡi.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex3-q7",
                  "numberLabel": "⑦",
                  "promptJa": "今晩[こんばん]（Trả lời tự do）",
                  "image": "/images/ch06/6a-ex3-7.png",
                  "canonicalAnswer": "A：今晩[こんばん]、何時[なんじ]に寝[ね]ますか。 B：10時[じゅうじ]に寝[ね]ます。",
                  "acceptedAnswers": [
                    "A：今晩、何時に寝ますか。 B：10時に寝ます。",
                    "今晩、何時に寝ますか。10時に寝ます。",
                    "10時に寝ます"
                  ],
                  "translationVi": "A: Tối nay bạn sẽ ngủ lúc mấy giờ? — B: (Gợi ý) Tôi ngủ lúc 10 giờ.",
                  "translationSource": "assistant"
                }
              ]
            }
          ]
        },
        {
          "id": "ch06-gp3",
          "number": "③",
          "pattern": "～時間[じかん] / 分[ふん] + V ／ (?) 何時間[なんじかん] / 何分[なんぷん] + Vか",
          "meaningVi": "V (trong) ～ tiếng / ～ phút.",
          "explanationVi": [
            "Mẫu câu diễn tả hành động được thực hiện trong bao nhiêu tiếng / bao nhiêu phút.",
            "* Hành động diễn ra trong khoảng thời gian: mấy ngày, mấy tuần... sẽ được học ở bài 7-B."
          ],
          "examples": [
            {
              "ja": "私[わたし]は 毎日[まいにち] 8時間[じかん]くらい 寝[ね]ます。",
              "vi": "Tôi ngủ khoảng 8 tiếng mỗi ngày."
            },
            {
              "ja": "田中[たなか]さんは 今朝[けさ] 30分[ぷん] 歩[ある]きました。",
              "vi": "Sáng nay, anh Tanaka đã đi bộ 30 phút."
            },
            {
              "ja": "マイさんは 毎日[まいにち] 8時間[じかん] 働[はたら]きます。",
              "vi": "Chị Mai làm việc 8 tiếng mỗi ngày."
            },
            {
              "ja": "私[わたし]は 昨日[きのう] 4時間[じかん]くらい 勉強[べんきょう]しました。",
              "vi": "Hôm qua, tôi đã học bài khoảng 4 tiếng."
            }
          ],
          "notesVi": [
            "Lưu ý: Không thêm trợ từ vào sau lượng từ chỉ thời gian xảy ra hành động."
          ],
          "exercises": []
        },
        {
          "id": "ch06-gp4",
          "number": "④",
          "pattern": "～から ～ まで + V ／ (?) ～から ～ まで + Vか",
          "meaningVi": "V từ ～ đến ～",
          "explanationVi": [
            "Mẫu câu dùng để diễn tả thời điểm bắt đầu và kết thúc của một hành động, sự việc nào đó.",
            "「から」 đứng sau thời điểm bắt đầu của hành động, sự việc.",
            "「まで」 đứng sau thời điểm kết thúc của hành động, sự việc."
          ],
          "examples": [
            {
              "ja": "私[わたし]は 毎日[まいにち] 9時[じ]から 6時[じ]まで 働[はたら]きます。",
              "vi": "Tôi làm việc từ 9 giờ đến 6 giờ mỗi ngày."
            },
            {
              "ja": "今週[こんしゅう]は、火曜日[かようび]から 金曜日[きんようび]まで 東京[とうきょう]に います。",
              "vi": "Tuần này tôi ở Tokyo từ thứ Ba đến thứ Sáu."
            },
            {
              "ja": "昨日[きのう] 7時半[じはん]から 勉強[べんきょう]しました。",
              "vi": "Hôm qua tôi đã học từ 7 giờ rưỡi."
            },
            {
              "ja": "ナムさんは 水曜日[すいようび]まで 日本[にほん]に います。",
              "vi": "Anh Nam sẽ ở Nhật cho đến thứ Tư."
            }
          ],
          "notesVi": [
            "Lưu ý: Có thể sử dụng độc lập 「から」 hoặc 「まで」."
          ],
          "exercises": [
            {
              "id": "ch06-a-ex4",
              "titleJa": "練習❹",
              "type": "text_input",
              "instructionVi": "Dựa vào tranh và gợi ý để đặt câu thích hợp.",
              "example": {
                "promptJa": "9時[じ] → 6時[じ]",
                "answerJa": "9時[じ]から 6時[じ]まで 働[はたら]きます。"
              },
              "questions": [
                {
                  "id": "ch06-a-ex4-q1",
                  "numberLabel": "①",
                  "promptJa": "7時[じ] → 9時[じ]",
                  "image": "/images/ch06/6a-ex4-1.png",
                  "canonicalAnswer": "7時[しちじ]から9時[くじ]まで勉強[べんきょう]します。",
                  "acceptedAnswers": [
                    "7時から9時まで勉強します。",
                    "7時から9時まで勉強します",
                    "7じから9じまでべんきょうします"
                  ],
                  "translationVi": "Tôi học bài từ 7 giờ đến 9 giờ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex4-q2",
                  "numberLabel": "②",
                  "promptJa": "12時[じ] → 13時[じ]30分[ぷん]",
                  "image": "/images/ch06/6a-ex4-2.png",
                  "canonicalAnswer": "12時[じゅうにじ]から13時[じゅうさんじ]30分[ぷん]まで休[やす]みます。",
                  "acceptedAnswers": [
                    "12時から13時30分まで休みます。",
                    "12時から13時30分まで休みます",
                    "12時から13時半まで休みます"
                  ],
                  "translationVi": "Tôi nghỉ từ 12 giờ đến 13 giờ 30 phút.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex4-q3",
                  "numberLabel": "③",
                  "promptJa": "8時間[じかん]",
                  "image": "/images/ch06/6a-ex4-3.png",
                  "canonicalAnswer": "8時間[じかん]寝[ね]ます。",
                  "acceptedAnswers": [
                    "8時間寝ます。",
                    "8時間寝ます",
                    "8じかんねます"
                  ],
                  "translationVi": "Tôi ngủ 8 tiếng.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex4-q4",
                  "numberLabel": "④",
                  "promptJa": "月曜日[げつようび] → 金曜日[きんようび]",
                  "image": "/images/ch06/6a-ex4-4.png",
                  "canonicalAnswer": "月曜日[げつようび]から金曜日[きんようび]まで働[はたら]きます。",
                  "acceptedAnswers": [
                    "月曜日から金曜日まで働きます。",
                    "月曜日から金曜日まで働きます",
                    "げつようびからきんようびまではたらきます"
                  ],
                  "translationVi": "Tôi làm việc từ thứ Hai đến thứ Sáu.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex4-q5",
                  "numberLabel": "⑤",
                  "promptJa": "11時[じ] → 6時[じ]",
                  "image": "/images/ch06/6a-ex4-5.png",
                  "canonicalAnswer": "11時[じゅういちじ]から6時[ろくじ]まで寝[ね]ます。",
                  "acceptedAnswers": [
                    "11時から6時まで寝ます。",
                    "11時から6時まで寝ます",
                    "11じから6じまでねます"
                  ],
                  "translationVi": "Tôi ngủ từ 11 giờ đến 6 giờ.",
                  "translationSource": "assistant"
                }
              ]
            },
            {
              "id": "ch06-a-ex5",
              "titleJa": "練習❺",
              "type": "open_note",
              "instructionVi": "Trả lời các câu hỏi dưới đây theo ý kiến cá nhân.",
              "example": {
                "promptJa": "今日[きょう]、何時[なんじ]から 何時[なんじ]まで 働[はたら]きますか。",
                "answerJa": "午前[ごぜん] 7時半[じはん]から 午後[ごご] 5時[じ]まで 働[はたら]きます。"
              },
              "questions": [
                {
                  "id": "ch06-a-ex5-q1",
                  "numberLabel": "①",
                  "promptJa": "何曜日[なんようび]から 何曜日[なんようび]まで 働[はたら]きますか。",
                  "canonicalAnswer": "月曜日[げつようび]から金曜日[きんようび]まで働[はたら]きます。",
                  "acceptedAnswers": [
                    "月曜日から金曜日まで働きます。",
                    "月曜日から金曜日まで働きます"
                  ],
                  "translationVi": "Bạn làm việc từ thứ mấy đến thứ mấy? → (Gợi ý) Tôi làm việc từ thứ Hai đến thứ Sáu.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex5-q2",
                  "numberLabel": "②",
                  "promptJa": "毎日[まいにち]、何時[なんじ]から 何時[なんじ]まで 休[やす]みますか。",
                  "canonicalAnswer": "11時[じゅういちじ]40分[ぷん]から12時[じゅうにじ]40分[ぷん]まで休[やす]みます。",
                  "acceptedAnswers": [
                    "11時40分から12時40分まで休みます。",
                    "11時40分から12時40分まで休みます"
                  ],
                  "translationVi": "Hàng ngày bạn nghỉ từ mấy giờ đến mấy giờ? → (Gợi ý) Tôi nghỉ từ 11 giờ 40 đến 12 giờ 40.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex5-q3",
                  "numberLabel": "③",
                  "promptJa": "昨日[きのう]、何時[なんじ]から 何時[なんじ]まで 働[はたら]きましたか。",
                  "canonicalAnswer": "9時[くじ]から4時[よじ]まで働[はたら]きました。",
                  "acceptedAnswers": [
                    "9時から4時まで働きました。",
                    "9時から4時まで働きました"
                  ],
                  "translationVi": "Hôm qua bạn đã làm việc từ mấy giờ đến mấy giờ? → (Gợi ý) Tôi đã làm việc từ 9 giờ đến 4 giờ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex5-q4",
                  "numberLabel": "④",
                  "promptJa": "毎日[まいにち]、何時[なんじ]から 何時[なんじ]まで 寝[ね]ますか。",
                  "canonicalAnswer": "11時[じゅういちじ]から6時[ろくじ]まで寝[ね]ます。",
                  "acceptedAnswers": [
                    "11時から6時まで寝ます。",
                    "11時から6時まで寝ます"
                  ],
                  "translationVi": "Hàng ngày bạn ngủ từ mấy giờ đến mấy giờ? → (Gợi ý) Tôi ngủ từ 11 giờ đến 6 giờ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex5-q5",
                  "numberLabel": "⑤",
                  "promptJa": "毎日[まいにち]、何時[なんじ]から 何時[なんじ]まで 勉強[べんきょう]しますか。",
                  "canonicalAnswer": "夜[よる]8時[はちじ]から12時[じゅうにじ]まで勉強[べんきょう]します。",
                  "acceptedAnswers": [
                    "夜8時から12時まで勉強します。",
                    "夜8時から12時まで勉強します"
                  ],
                  "translationVi": "Hàng ngày bạn học từ mấy giờ đến mấy giờ? → (Gợi ý) Tôi học từ 8 giờ tối đến 12 giờ.",
                  "translationSource": "assistant"
                }
              ]
            }
          ]
        },
        {
          "id": "ch06-gp5",
          "number": "⑤",
          "pattern": "Vません ｜ Vませんでした",
          "meaningVi": "Không V / Đã không V",
          "situationVi": "Tình huống 2: Tiếp hội thoại 1, Nam và Tanaka dừng chân nghỉ trưa và ngồi ăn cơm tại một nơi có phong cảnh đẹp.",
          "dialogueImage": "/images/ch06/6a-sit2.png",
          "dialogueImageAlt": "Tình huống 2: Tiếp hội thoại 1, Nam và Tanaka dừng chân nghỉ trưa và ngồi ăn cơm tại một nơi có phong cảnh đẹp.",
          "dialogueLines": [
            {
              "speaker": "Nam",
              "textJa": "気持[きも]ちが いいですね！",
              "translationVi": "Cảm giác thật dễ chịu nhỉ!"
            },
            {
              "speaker": "Tanaka",
              "textJa": "そうですね！ でも、疲[つか]れました。",
              "translationVi": "Đúng thế! Nhưng tôi mệt rồi."
            },
            {
              "speaker": "Nam",
              "textJa": "3時間[じかん]、ずっと 休[やす]みませんでしたね。すごいです！",
              "translationVi": "Chúng ta đã không nghỉ suốt 3 tiếng nhỉ. Tuyệt thật đấy!"
            },
            {
              "speaker": "Tanaka",
              "textJa": "さあ、ご飯[はん]ご飯[はん]！",
              "translationVi": "Nào, ăn cơm ăn cơm thôi!"
            },
            {
              "speaker": "Nam",
              "textJa": "田中[たなか]さんは 明日[あした]は ゆっくり 休[やす]みますか。",
              "translationVi": "Ngày mai anh Tanaka có thong thả nghỉ ngơi không?"
            },
            {
              "speaker": "Tanaka",
              "textJa": "はい。明日[あした]は 出[で]かけません。ゆっくり 休[やす]みます！",
              "translationVi": "Có. Ngày mai tôi không ra ngoài. Tôi sẽ nghỉ ngơi thong thả!"
            }
          ],
          "audioId": "6-3",
          "explanationVi": [
            "「Vません」 là dạng phủ định của 「Vます」, diễn tả hành động, sự việc, thói quen không xảy ra ở thì Phi quá khứ.",
            "「Vませんでした」 là dạng phủ định của 「Vました」, diễn tả những việc đã không làm, đã không xảy ra trong quá khứ."
          ],
          "examples": [
            {
              "ja": "私[わたし]は 土曜日[どようび]と 日曜日[にちようび] 働[はたら]きません。",
              "vi": "Tôi không làm việc vào thứ Bảy và Chủ nhật."
            },
            {
              "ja": "私[わたし]は 今日[きょう]、出[で]かけません。",
              "vi": "Hôm nay tôi sẽ không ra ngoài."
            },
            {
              "ja": "田中[たなか]さんは 昨日[きのう]、出[で]かけませんでした。",
              "vi": "Hôm qua anh Tanaka đã không ra ngoài."
            },
            {
              "ja": "田中[たなか]さんは 今日[きょう]、休[やす]みませんでした。",
              "vi": "Hôm nay anh Tanaka đã không nghỉ."
            }
          ],
          "exercises": [
            {
              "id": "ch06-a-ex6",
              "titleJa": "練習❻",
              "type": "fill_blank",
              "instructionVi": "Chia các động từ về 4 dạng thích hợp (Vます・Vました・Vません・Vませんでした).",
              "example": {
                "promptJa": "寝[ね]ます",
                "answerJa": "寝[ね]ます、寝[ね]ました、寝[ね]ません、寝[ね]ませんでした"
              },
              "questions": [
                {
                  "id": "ch06-a-ex6-q1",
                  "numberLabel": "①",
                  "promptJa": "（　） ｜ 起[お]きました ｜ （　） ｜ （　）",
                  "canonicalAnswer": "起[お]きます、起[お]きません、起[お]きませんでした",
                  "acceptedAnswers": [
                    "起きます、起きません、起きませんでした",
                    "起きます;起きません;起きませんでした",
                    "起きます,起きません,起きませんでした",
                    "起きます 起きません 起きませんでした",
                    "おきます、おきません、おきませんでした"
                  ],
                  "translationVi": "thức dậy: 起きます / 起きました / 起きません / 起きませんでした",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex6-q2",
                  "numberLabel": "②",
                  "promptJa": "（　） ｜ （　） ｜ 休[やす]みません ｜ （　）",
                  "canonicalAnswer": "休[やす]みます、休[やす]みました、休[やす]みませんでした",
                  "acceptedAnswers": [
                    "休みます、休みました、休みませんでした",
                    "休みます;休みました;休みませんでした",
                    "休みます,休みました,休みませんでした",
                    "休みます 休みました 休みませんでした",
                    "やすみます、やすみました、やすみませんでした"
                  ],
                  "translationVi": "nghỉ ngơi: 休みます / 休みました / 休みません / 休みませんでした",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex6-q3",
                  "numberLabel": "③",
                  "promptJa": "（　） ｜ （　） ｜ （　） ｜ 働[はたら]きませんでした",
                  "canonicalAnswer": "働[はたら]きます、働[はたら]きました、働[はたら]きません",
                  "acceptedAnswers": [
                    "働きます、働きました、働きません",
                    "働きます;働きました;働きません",
                    "働きます,働きました,働きません",
                    "働きます 働きました 働きません",
                    "はたらきます、はたらきました、はたらきません"
                  ],
                  "translationVi": "làm việc: 働きます / 働きました / 働きません / 働きませんでした",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex6-q4",
                  "numberLabel": "④",
                  "promptJa": "出[で]かけます ｜ （　） ｜ （　） ｜ （　）",
                  "canonicalAnswer": "出[で]かけました、出[で]かけません、出[で]かけませんでした",
                  "acceptedAnswers": [
                    "出かけました、出かけません、出かけませんでした",
                    "出かけました;出かけません;出かけませんでした",
                    "出かけました,出かけません,出かけませんでした",
                    "出かけました 出かけません 出かけませんでした",
                    "でかけました、でかけません、でかけませんでした"
                  ],
                  "translationVi": "ra ngoài: 出かけます / 出かけました / 出かけません / 出かけませんでした",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex6-q5",
                  "numberLabel": "⑤",
                  "promptJa": "（　） ｜ 疲[つか]れました ｜ （　） ｜ （　）",
                  "canonicalAnswer": "疲[つか]れます、疲[つか]れません、疲[つか]れませんでした",
                  "acceptedAnswers": [
                    "疲れます、疲れません、疲れませんでした",
                    "疲れます;疲れません;疲れませんでした",
                    "疲れます,疲れません,疲れませんでした",
                    "疲れます 疲れません 疲れませんでした",
                    "つかれます、つかれません、つかれませんでした"
                  ],
                  "translationVi": "mệt mỏi: 疲れます / 疲れました / 疲れません / 疲れませんでした",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex6-q6",
                  "numberLabel": "⑥",
                  "promptJa": "（　） ｜ （　） ｜ （　） ｜ 遊[あそ]びませんでした",
                  "canonicalAnswer": "遊[あそ]びます、遊[あそ]びました、遊[あそ]びません",
                  "acceptedAnswers": [
                    "遊びます、遊びました、遊びません",
                    "遊びます;遊びました;遊びません",
                    "遊びます,遊びました,遊びません",
                    "遊びます 遊びました 遊びません",
                    "あそびます、あそびました、あそびません"
                  ],
                  "translationVi": "chơi: 遊びます / 遊びました / 遊びません / 遊びませんでした",
                  "translationSource": "assistant"
                }
              ]
            },
            {
              "id": "ch06-a-ex7",
              "titleJa": "練習❼",
              "type": "text_input",
              "instructionVi": "Dựa vào gợi ý và tranh để đặt câu theo mẫu.",
              "example": {
                "promptJa": "1. 田中[たなか]さん・毎日[まいにち] ／ 2. 田中[たなか]さん・昨日[きのう]（×）",
                "answerJa": "1. 田中[たなか]さんは 毎日[まいにち]、働[はたら]きます。 ／ 2. 田中[たなか]さんは 昨日[きのう]、働[はたら]きませんでした。"
              },
              "questions": [
                {
                  "id": "ch06-a-ex7-q1",
                  "numberLabel": "①",
                  "promptJa": "マイさん・昨日[きのう]",
                  "image": "/images/ch06/6a-ex7-1.png",
                  "canonicalAnswer": "マイさんは昨日[きのう]、出[で]かけました。",
                  "acceptedAnswers": [
                    "マイさんは昨日、出かけました。",
                    "マイさんは昨日出かけました",
                    "マイさんはきのう出かけました"
                  ],
                  "translationVi": "Hôm qua chị Mai đã ra ngoài.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex7-q2",
                  "numberLabel": "②",
                  "promptJa": "私[わたし]・一昨日[おととい]・10時[じ]まで",
                  "image": "/images/ch06/6a-ex7-2.png",
                  "canonicalAnswer": "私[わたし]は一昨日[おととい]、10時[じゅうじ]まで遊[あそ]びました。",
                  "acceptedAnswers": [
                    "私は一昨日、10時まで遊びました。",
                    "私は一昨日10時まで遊びました",
                    "わたしはおととい10時まであそびました"
                  ],
                  "translationVi": "Hôm kia tôi đã chơi đến 10 giờ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex7-q3",
                  "numberLabel": "③",
                  "promptJa": "田中[たなか]さん・明日[あした]",
                  "image": "/images/ch06/6a-ex7-3.png",
                  "canonicalAnswer": "田中[たなか]さんは明日[あした]、働[はたら]きません。",
                  "acceptedAnswers": [
                    "田中さんは明日、働きません。",
                    "田中さんは明日働きません",
                    "たなかさんはあしたはたらきません"
                  ],
                  "translationVi": "Ngày mai anh Tanaka không làm việc.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex7-q4",
                  "numberLabel": "④",
                  "promptJa": "ナムさん・毎日[まいにち]・2時間[じかん]",
                  "image": "/images/ch06/6a-ex7-4.png",
                  "canonicalAnswer": "ナムさんは毎日[まいにち]2時間[じかん]勉強[べんきょう]します。",
                  "acceptedAnswers": [
                    "ナムさんは毎日2時間勉強します。",
                    "ナムさんは毎日、2時間勉強します。",
                    "ナムさんは毎日2時間勉強します"
                  ],
                  "translationVi": "Hàng ngày anh Nam học 2 tiếng.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex7-q5",
                  "numberLabel": "⑤",
                  "promptJa": "私[わたし]・昨日[きのう]・全然[ぜんぜん]",
                  "image": "/images/ch06/6a-ex7-5.png",
                  "canonicalAnswer": "私[わたし]は昨日[きのう]、全然[ぜんぜん]勉強[べんきょう]しませんでした。",
                  "acceptedAnswers": [
                    "私は昨日、全然勉強しませんでした。",
                    "私は昨日全然勉強しませんでした"
                  ],
                  "translationVi": "Hôm qua tôi đã hoàn toàn không học bài.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex7-q6",
                  "numberLabel": "⑥",
                  "promptJa": "私[わたし]・先週[せんしゅう]",
                  "image": "/images/ch06/6a-ex7-6.png",
                  "canonicalAnswer": "私[わたし]は先週[せんしゅう]、出[で]かけませんでした。",
                  "acceptedAnswers": [
                    "私は先週、出かけませんでした。",
                    "私は先週出かけませんでした"
                  ],
                  "translationVi": "Tuần trước tôi đã không ra ngoài.",
                  "translationSource": "assistant"
                }
              ]
            },
            {
              "id": "ch06-a-ex8",
              "titleJa": "練習❽",
              "type": "text_input",
              "instructionVi": "Dựa vào tranh và gợi ý để luyện tập hội thoại theo mẫu.",
              "example": {
                "promptJa": "1. 昨日[きのう] ／ 2. 毎日[まいにち]（×）",
                "answerJa": "1. A：昨日[きのう] 働[はたら]きましたか。 B：はい、働[はたら]きました。 ／ 2. A：毎日[まいにち]、勉強[べんきょう]しますか。 B：いいえ、毎日[まいにち]、勉強[べんきょう]しません。ときどき 勉強[べんきょう]します。"
              },
              "questions": [
                {
                  "id": "ch06-a-ex8-q1",
                  "numberLabel": "①",
                  "promptJa": "明日[あした]",
                  "image": "/images/ch06/6a-ex8-1.png",
                  "canonicalAnswer": "A：明日[あした]、出[で]かけますか。 B：はい、出[で]かけます。",
                  "acceptedAnswers": [
                    "A：明日、出かけますか。 B：はい、出かけます。",
                    "明日、出かけますか。はい、出かけます。"
                  ],
                  "translationVi": "A: Ngày mai bạn có ra ngoài không? — B: Có, tôi có ra ngoài.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex8-q2",
                  "numberLabel": "②",
                  "promptJa": "明後日[あさって]",
                  "image": "/images/ch06/6a-ex8-2.png",
                  "canonicalAnswer": "A：明後日[あさって]、働[はたら]きますか。 B：いいえ、働[はたら]きません。",
                  "acceptedAnswers": [
                    "A：明後日、働きますか。 B：いいえ、働きません。",
                    "A：明後日、働きますか。 B：いいえ、働きません。（休みます）",
                    "明後日、働きますか。いいえ、働きません。"
                  ],
                  "translationVi": "A: Ngày kia bạn có làm việc không? — B: Không, tôi không làm việc. (Tôi nghỉ.)",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex8-q3",
                  "numberLabel": "③",
                  "promptJa": "毎日[まいにち]",
                  "image": "/images/ch06/6a-ex8-3.png",
                  "canonicalAnswer": "A：毎日[まいにち]、勉強[べんきょう]しますか。 B：はい、勉強[べんきょう]します。",
                  "acceptedAnswers": [
                    "A：毎日、勉強しますか。 B：はい、勉強します。",
                    "毎日、勉強しますか。はい、勉強します。"
                  ],
                  "translationVi": "A: Hàng ngày bạn có học bài không? — B: Có, tôi có học.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex8-q4",
                  "numberLabel": "④",
                  "promptJa": "昨日[きのう]",
                  "image": "/images/ch06/6a-ex8-4.png",
                  "canonicalAnswer": "A：昨日[きのう]、働[はたら]きましたか。 B：はい、働[はたら]きました。",
                  "acceptedAnswers": [
                    "A：昨日、働きましたか。 B：はい、働きました。",
                    "昨日、働きましたか。はい、働きました。"
                  ],
                  "translationVi": "A: Hôm qua bạn có làm việc không? — B: Có, tôi đã làm việc.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex8-q5",
                  "numberLabel": "⑤",
                  "promptJa": "今朝[けさ]",
                  "image": "/images/ch06/6a-ex8-5.png",
                  "canonicalAnswer": "A：今朝[けさ]、出[で]かけましたか。 B：はい、出[で]かけました。",
                  "acceptedAnswers": [
                    "A：今朝、出かけましたか。 B：はい、出かけました。",
                    "今朝、出かけましたか。はい、出かけました。"
                  ],
                  "translationVi": "A: Sáng nay bạn có ra ngoài không? — B: Có, tôi đã ra ngoài.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-a-ex8-q6",
                  "numberLabel": "⑥",
                  "promptJa": "昨日[きのう]",
                  "image": "/images/ch06/6a-ex8-6.png",
                  "canonicalAnswer": "A：昨日[きのう]、働[はたら]きましたか。 B：いいえ、働[はたら]きませんでした。",
                  "acceptedAnswers": [
                    "A：昨日、働きましたか。 B：いいえ、働きませんでした。",
                    "A：昨日、働きましたか。 B：いいえ、働きませんでした。（休みました。）",
                    "昨日、働きましたか。いいえ、働きませんでした。"
                  ],
                  "translationVi": "A: Hôm qua bạn có làm việc không? — B: Không, tôi đã không làm việc. (Tôi đã nghỉ.)",
                  "translationSource": "assistant"
                }
              ]
            }
          ]
        }
      ],
      "basicExercises": [
        {
          "id": "ch06-a-bp1",
          "titleJa": "基本練習 練習❶",
          "type": "matching",
          "instructionVi": "Nối các câu tiếng Việt có nghĩa tương ứng với câu tiếng Nhật dưới đây.",
          "questions": [
            {
              "id": "ch06-a-bp1-q1",
              "numberLabel": "①–⑦",
              "matchingPairs": [
                {
                  "id": "ch06-a-bp1-p1",
                  "leftJa": "① 明日[あした]、田中[たなか]さんは 働[はたら]きません。",
                  "rightId": "B",
                  "rightJa": "Ngày mai, anh Tanaka không làm việc."
                },
                {
                  "id": "ch06-a-bp1-p2",
                  "leftJa": "② 昨日[きのう]、田中[たなか]さんは 8時[じ]まで 働[はたら]きました。",
                  "rightId": "D",
                  "rightJa": "Hôm qua, anh Tanaka (đã) làm việc đến 8 giờ."
                },
                {
                  "id": "ch06-a-bp1-p3",
                  "leftJa": "③ 今日[きょう]、私[わたし]は 5時[じ]に 起[お]きました。",
                  "rightId": "E",
                  "rightJa": "Hôm nay, tôi (đã) thức dậy vào lúc 5 giờ."
                },
                {
                  "id": "ch06-a-bp1-p4",
                  "leftJa": "④ 田中[たなか]さんは 毎日[まいにち] 8時[じ]から 5時[じ]まで 働[はたら]きます。",
                  "rightId": "C",
                  "rightJa": "Mỗi ngày anh Tanaka làm việc từ 8 giờ đến 5 giờ."
                },
                {
                  "id": "ch06-a-bp1-p5",
                  "leftJa": "⑤ 今日[きょう]、何時[なんじ]に 寝[ね]ますか。",
                  "rightId": "G",
                  "rightJa": "Hôm nay, cậu sẽ ngủ lúc mấy giờ?"
                },
                {
                  "id": "ch06-a-bp1-p6",
                  "leftJa": "⑥ 私[わたし]は 明日[あした]、出[で]かけません。",
                  "rightId": "A",
                  "rightJa": "Ngày mai, tôi không đi ra ngoài."
                },
                {
                  "id": "ch06-a-bp1-p7",
                  "leftJa": "⑦ 田中[たなか]さんは 昨日[きのう]、出[で]かけませんでした。",
                  "rightId": "F",
                  "rightJa": "Hôm qua, anh Tanaka không đi ra ngoài."
                }
              ],
              "canonicalAnswer": "①-B, ②-D, ③-E, ④-C, ⑤-G, ⑥-A, ⑦-F",
              "acceptedAnswers": [
                "①-B, ②-D, ③-E, ④-C, ⑤-G, ⑥-A, ⑦-F"
              ],
              "translationVi": "① B: Ngày mai, anh Tanaka không làm việc. / ② D: Hôm qua, anh Tanaka (đã) làm việc đến 8 giờ. / ③ E: Hôm nay, tôi (đã) thức dậy vào lúc 5 giờ. / ④ C: Mỗi ngày anh Tanaka làm việc từ 8 giờ đến 5 giờ. / ⑤ G: Hôm nay, cậu sẽ ngủ lúc mấy giờ? / ⑥ A: Ngày mai, tôi không đi ra ngoài. / ⑦ F: Hôm qua, anh Tanaka không đi ra ngoài.",
              "translationSource": "book"
            }
          ]
        },
        {
          "id": "ch06-a-bp2",
          "titleJa": "基本練習 練習❷",
          "type": "multiple_choice",
          "instructionVi": "Nghe và chọn câu tiếng Nhật có nghĩa tương ứng với câu tiếng Việt dưới đây.",
          "audioId": "6-4",
          "questions": [
            {
              "id": "ch06-a-bp2-q1",
              "numberLabel": "①",
              "promptVi": "Hôm qua, tôi ngủ lúc 8 giờ.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "A",
              "acceptedAnswers": [
                "A"
              ],
              "translationVi": "A: 昨日、8時に寝ました。(Hôm qua tôi ngủ lúc 8 giờ.) / B: 昨日、8時に起きました。",
              "translationSource": "book"
            },
            {
              "id": "ch06-a-bp2-q2",
              "numberLabel": "②",
              "promptVi": "Tôi luôn làm việc đến 8 giờ.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "A",
              "acceptedAnswers": [
                "A"
              ],
              "translationVi": "A: 私はいつも8時まで働きます。(Tôi luôn làm việc đến 8 giờ.) / B: 私はいつも8時から働きます。",
              "translationSource": "book"
            },
            {
              "id": "ch06-a-bp2-q3",
              "numberLabel": "③",
              "promptVi": "Tôi đã không nghỉ suốt.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "A",
              "acceptedAnswers": [
                "A"
              ],
              "translationVi": "A: 私はずっと休みませんでした。(Tôi đã không nghỉ suốt.) / B: 私は9時まで休みませんでした。",
              "translationSource": "book"
            },
            {
              "id": "ch06-a-bp2-q4",
              "numberLabel": "④",
              "promptVi": "Tôi đã cố gắng làm việc từ hôm thứ Hai.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "B",
              "acceptedAnswers": [
                "B"
              ],
              "translationVi": "A: 月曜日から頑張って働きます。 / B: 月曜日から頑張って働きました。(Tôi đã cố gắng làm việc từ hôm thứ Hai.)",
              "translationSource": "book"
            },
            {
              "id": "ch06-a-bp2-q5",
              "numberLabel": "⑤",
              "promptVi": "Hôm qua, cậu có thong thả nghỉ ngơi không?",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "A",
              "acceptedAnswers": [
                "A"
              ],
              "translationVi": "A: 昨日はゆっくり休みましたか。(Hôm qua cậu có thong thả nghỉ ngơi không?) / B: 今日はゆっくり休みますか。",
              "translationSource": "book"
            }
          ]
        },
        {
          "id": "ch06-a-bp3",
          "titleJa": "基本練習 練習❸",
          "type": "text_input",
          "instructionVi": "Sắp xếp các từ dưới đây thành các câu tiếng Nhật hoàn chỉnh. (Các câu đều có từ dư thừa)",
          "questions": [
            {
              "id": "ch06-a-bp3-q1",
              "numberLabel": "①",
              "promptJa": "何時[なんじ] / 何時[なんじ] / 働[はたら]きます / まで / から / に / 明日[あした] / か",
              "canonicalAnswer": "明日[あした]、何時[なんじ]から何時[なんじ]まで働[はたら]きますか。",
              "acceptedAnswers": [
                "明日、何時から何時まで働きますか。",
                "明日何時から何時まで働きますか"
              ],
              "translationVi": "Ngày mai bạn làm việc từ mấy giờ đến mấy giờ?",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-a-bp3-q2",
              "numberLabel": "②",
              "promptJa": "8時[じ] / 昨日[きのう] / 休[やす]みませんでした / まで / ずっと / は / に",
              "canonicalAnswer": "昨日[きのう]は8時[はちじ]までずっと休[やす]みませんでした。",
              "acceptedAnswers": [
                "昨日は8時までずっと休みませんでした。",
                "昨日は8時までずっと休みませんでした"
              ],
              "translationVi": "Hôm qua tôi đã không nghỉ suốt cho đến 8 giờ.",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-a-bp3-q3",
              "numberLabel": "③",
              "promptJa": "昨日[きのう] / 今日[きょう] / 働[はたら]きます / 働[はたら]きません / 働[はたら]きませんでした / が / は / は",
              "canonicalAnswer": "昨日[きのう]は働[はたら]きませんでしたが、今日[きょう]は働[はたら]きます。",
              "acceptedAnswers": [
                "昨日は働きませんでしたが、今日は働きます。",
                "昨日は働きませんでしたが今日は働きます"
              ],
              "translationVi": "Hôm qua tôi đã không làm việc nhưng hôm nay tôi làm việc.",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-a-bp3-q4",
              "numberLabel": "④",
              "promptJa": "毎朝[まいあさ] / 起[お]きます / 5時[じ] / から / に / 私[わたし] / は",
              "canonicalAnswer": "私[わたし]は毎朝[まいあさ]5時[ごじ]に起[お]きます。",
              "acceptedAnswers": [
                "私は毎朝5時に起きます。",
                "私は毎朝5時に起きます"
              ],
              "translationVi": "Tôi thức dậy lúc 5 giờ hàng sáng.",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-a-bp3-q5",
              "numberLabel": "⑤",
              "promptJa": "毎晩[まいばん] / 2時間[じかん] / 私[わたし] / 勉強[べんきょう]します / まで / は",
              "canonicalAnswer": "私[わたし]は毎晩[まいばん]2時間[じかん]勉強[べんきょう]します。",
              "acceptedAnswers": [
                "私は毎晩2時間勉強します。",
                "私は毎晩2時間勉強します"
              ],
              "translationVi": "Tôi học 2 tiếng mỗi tối.",
              "translationSource": "assistant"
            }
          ]
        }
      ]
    },
    {
      "id": "ch06-b",
      "partLetter": "B",
      "code": "6B",
      "titleJa": "毎年[まいとし] 国[くに]へ 帰[かえ]ります。",
      "titleVi": "Hàng năm tôi về nước.",
      "goalsVi": [
        "Có thể hỏi và trả lời về địa điểm di chuyển (đi / đến / về đâu).",
        "Phân biệt được cách sử dụng của 「行きます」 và 「来ます」."
      ],
      "keyPatterns": [
        {
          "ja": "⑥ N（địa điểm）へ / に 帰[かえ]ります",
          "vi": "Về / trở về N"
        },
        {
          "ja": "⑦ N（địa điểm）へ / に 行[い]きます",
          "vi": "Đi tới / đi đến N"
        },
        {
          "ja": "⑧ N（địa điểm）へ / に 来[き]ます",
          "vi": "Đến N"
        }
      ],
      "vocab": {
        "audioId": "6-5",
        "words": [
          {
            "id": "ch06-b-v01",
            "wordJa": "実家[じっか]",
            "readingKana": "じっか",
            "pitch": [
              {
                "text": "じ",
                "high": false
              },
              {
                "text": "っか",
                "high": true
              }
            ],
            "meaningVi": "nhà (bố mẹ đẻ)",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-b-v02",
            "wordJa": "寮[りょう]",
            "readingKana": "りょう",
            "pitch": [
              {
                "text": "りょ",
                "high": true,
                "drop": true
              },
              {
                "text": "う",
                "high": false
              }
            ],
            "meaningVi": "kí túc xá",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-b-v03",
            "wordJa": "写真[しゃしん]",
            "readingKana": "しゃしん",
            "pitch": [
              {
                "text": "しゃ",
                "high": false
              },
              {
                "text": "しん",
                "high": true
              }
            ],
            "meaningVi": "ảnh",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-b-v04",
            "wordJa": "（お）正月[しょうがつ]",
            "readingKana": "おしょうがつ",
            "pitch": [
              {
                "text": "お",
                "high": false
              },
              {
                "text": "しょうがつ",
                "high": true
              }
            ],
            "meaningVi": "Tết Dương lịch",
            "noteVi": "(N) Cũng đọc là しょうがつ (しょ L + うが H↘ + つ L)."
          },
          {
            "id": "ch06-b-v05",
            "wordJa": "～年[ねん]",
            "readingKana": "～ねん",
            "pitch": [
              {
                "text": "～ねん",
                "high": false
              }
            ],
            "meaningVi": "năm ～",
            "noteVi": "(N/Adv.*) * Tuy loại từ không phải phó từ, nhưng có thể sử dụng như phó từ."
          },
          {
            "id": "ch06-b-v06",
            "wordJa": "2020年[にせんにじゅうねん]",
            "readingKana": "にせんにじゅうねん",
            "pitch": [
              {
                "text": "に",
                "high": false
              },
              {
                "text": "せ",
                "high": true,
                "drop": true
              },
              {
                "text": "んに",
                "high": false
              },
              {
                "text": "じゅう",
                "high": true,
                "drop": true
              },
              {
                "text": "ねん",
                "high": false
              }
            ],
            "meaningVi": "năm 2020",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v07",
            "wordJa": "2021年[にせんにじゅういちねん]",
            "readingKana": "にせんにじゅういちねん",
            "pitch": [
              {
                "text": "に",
                "high": false
              },
              {
                "text": "せ",
                "high": true,
                "drop": true
              },
              {
                "text": "ん",
                "high": false
              },
              {
                "text": "に",
                "high": true
              },
              {
                "text": "じゅうい",
                "high": false
              },
              {
                "text": "ち",
                "high": true,
                "drop": true
              },
              {
                "text": "ねん",
                "high": false
              }
            ],
            "meaningVi": "năm 2021",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v08",
            "wordJa": "毎年[まいとし]",
            "readingKana": "まいとし",
            "pitch": [
              {
                "text": "ま",
                "high": false
              },
              {
                "text": "いとし",
                "high": true
              }
            ],
            "meaningVi": "hằng năm",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v09",
            "wordJa": "毎月[まいつき]",
            "readingKana": "まいつき",
            "pitch": [
              {
                "text": "ま",
                "high": false
              },
              {
                "text": "いつき",
                "high": true
              }
            ],
            "meaningVi": "hàng tháng",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v10",
            "wordJa": "毎週[まいしゅう]",
            "readingKana": "まいしゅう",
            "pitch": [
              {
                "text": "ま",
                "high": false
              },
              {
                "text": "いしゅう",
                "high": true
              }
            ],
            "meaningVi": "hàng tuần",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v11",
            "wordJa": "今年[ことし]",
            "readingKana": "ことし",
            "pitch": [
              {
                "text": "こ",
                "high": false
              },
              {
                "text": "とし",
                "high": true
              }
            ],
            "meaningVi": "năm nay",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v12",
            "wordJa": "去年[きょねん]",
            "readingKana": "きょねん",
            "pitch": [
              {
                "text": "きょ",
                "high": true,
                "drop": true
              },
              {
                "text": "ねん",
                "high": false
              }
            ],
            "meaningVi": "năm ngoái",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v13",
            "wordJa": "一昨年[おととし]",
            "readingKana": "おととし",
            "pitch": [
              {
                "text": "お",
                "high": false
              },
              {
                "text": "と",
                "high": true,
                "drop": true
              },
              {
                "text": "とし",
                "high": false
              }
            ],
            "meaningVi": "năm kia",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v14",
            "wordJa": "来年[らいねん]",
            "readingKana": "らいねん",
            "pitch": [
              {
                "text": "ら",
                "high": false
              },
              {
                "text": "いねん",
                "high": true
              }
            ],
            "meaningVi": "năm sau",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v15",
            "wordJa": "再来年[さらいねん]",
            "readingKana": "さらいねん",
            "pitch": [
              {
                "text": "さ",
                "high": false
              },
              {
                "text": "らいねん",
                "high": true
              }
            ],
            "meaningVi": "năm sau nữa",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v16",
            "wordJa": "今月[こんげつ]",
            "readingKana": "こんげつ",
            "pitch": [
              {
                "text": "こ",
                "high": false
              },
              {
                "text": "んげつ",
                "high": true
              }
            ],
            "meaningVi": "tháng này",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v17",
            "wordJa": "先月[せんげつ]",
            "readingKana": "せんげつ",
            "pitch": [
              {
                "text": "せ",
                "high": true,
                "drop": true
              },
              {
                "text": "んげつ",
                "high": false
              }
            ],
            "meaningVi": "tháng trước",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v18",
            "wordJa": "来月[らいげつ]",
            "readingKana": "らいげつ",
            "pitch": [
              {
                "text": "ら",
                "high": true,
                "drop": true
              },
              {
                "text": "いげつ",
                "high": false
              }
            ],
            "meaningVi": "tháng sau",
            "noteVi": "(N/Adv.*)"
          },
          {
            "id": "ch06-b-v19",
            "wordJa": "楽[たの]しみ",
            "readingKana": "たのしみ",
            "pitch": [
              {
                "text": "た",
                "high": false
              },
              {
                "text": "のし",
                "high": true,
                "drop": true
              },
              {
                "text": "み",
                "high": false
              }
            ],
            "meaningVi": "mong đợi, mong chờ",
            "noteVi": "(N/Aな)"
          },
          {
            "id": "ch06-b-v20",
            "wordJa": "わかります",
            "readingKana": "わかります",
            "pitch": [
              {
                "text": "わ",
                "high": false
              },
              {
                "text": "かりま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "hiểu, biết",
            "noteVi": "(V I)"
          },
          {
            "id": "ch06-b-v21",
            "wordJa": "（へ / に）行[い]きます",
            "readingKana": "いきます",
            "pitch": [
              {
                "text": "い",
                "high": false
              },
              {
                "text": "きま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "đi",
            "noteVi": "(V I)"
          },
          {
            "id": "ch06-b-v22",
            "wordJa": "（へ / に）帰[かえ]ります",
            "readingKana": "かえります",
            "pitch": [
              {
                "text": "か",
                "high": false
              },
              {
                "text": "えりま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "về, trở về",
            "noteVi": "(V I)"
          },
          {
            "id": "ch06-b-v23",
            "wordJa": "（へ / に）来[き]ます",
            "readingKana": "きます",
            "pitch": [
              {
                "text": "き",
                "high": false
              },
              {
                "text": "ま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "đến",
            "noteVi": "(V III)"
          },
          {
            "id": "ch06-b-v24",
            "wordJa": "買[か]い物[もの]（します）",
            "readingKana": "かいもの（します）",
            "pitch": [
              {
                "text": "か",
                "high": false
              },
              {
                "text": "いもの（しま",
                "high": true,
                "drop": true
              },
              {
                "text": "す）",
                "high": false
              }
            ],
            "meaningVi": "mua sắm",
            "noteVi": "(N/V III)"
          },
          {
            "id": "ch06-b-v25",
            "wordJa": "もうすぐ",
            "readingKana": "もうすぐ",
            "pitch": [
              {
                "text": "も",
                "high": false
              },
              {
                "text": "うす",
                "high": true,
                "drop": true
              },
              {
                "text": "ぐ",
                "high": false
              }
            ],
            "meaningVi": "sắp",
            "noteVi": "(Adv.)"
          }
        ]
      },
      "grammarPoints": [
        {
          "id": "ch06-gp6",
          "number": "⑥",
          "pattern": "N（địa điểm）へ / に 帰[かえ]ります",
          "meaningVi": "Về / trở về N",
          "situationVi": "Tình huống 3: Yamada và Mai đang xem lịch và nói chuyện về kỳ nghỉ sắp tới.",
          "dialogueImage": "/images/ch06/6b-sit3.png",
          "dialogueImageAlt": "Tình huống 3: Yamada và Mai đang xem lịch và nói chuyện về kỳ nghỉ sắp tới.",
          "dialogueLines": [
            {
              "speaker": "Yamada",
              "textJa": "もうすぐ ゴールデンウィークですね。マイさんは、毎年[まいとし] 国[くに]へ 帰[かえ]りますか。",
              "translationVi": "Sắp đến Tuần lễ Vàng rồi nhỉ. Mai ơi, hằng năm cậu có về nước không?"
            },
            {
              "speaker": "Mai",
              "textJa": "はい、毎年[まいとし] 帰[かえ]ります。でも、今年[ことし]は 帰[かえ]りません。",
              "translationVi": "Có, hằng năm tôi đều về. Nhưng năm nay tôi không về."
            },
            {
              "speaker": "Yamada",
              "textJa": "そうですか。",
              "translationVi": "Vậy à."
            },
            {
              "speaker": "Mai",
              "textJa": "ちょっと 寂[さび]しいです。",
              "translationVi": "Hơi buồn một chút."
            }
          ],
          "audioId": "6-6",
          "explanationVi": [
            "Mẫu câu được dùng để diễn tả việc trở về địa điểm N. Trong đó N phải là địa điểm gần gũi, thân thuộc với người nói như: nhà, quê hương, đất nước...",
            "• 「へ」 là trợ từ đứng sau danh từ chỉ phương hướng, địa điểm di chuyển, đọc là 「え」.",
            "• 「に」 cũng là trợ từ đứng sau danh từ chỉ phương hướng, địa điểm di chuyển..., nên trong mẫu câu này, 「に」 hoàn toàn có thể thay thế cho 「へ」. Tuy nhiên, trong văn nói thì trợ từ 「に」 thường được sử dụng nhiều hơn."
          ],
          "examples": [
            {
              "ja": "明日[あした]、国[くに]へ / に 帰[かえ]ります。",
              "vi": "Ngày mai tôi sẽ về nước."
            },
            {
              "ja": "私[わたし]は 毎年[まいとし]、実家[じっか]へ / に 帰[かえ]ります。",
              "vi": "Mỗi năm tôi đều về nhà bố mẹ."
            },
            {
              "ja": "今日[きょう]は 8時[じ]に うちへ / に 帰[かえ]ります。",
              "vi": "Hôm nay tôi sẽ về nhà lúc 8 giờ."
            },
            {
              "ja": "A：ゴールデンウィークは、国[くに]へ / に 帰[かえ]りましたか。 B：はい、帰[かえ]りました。とっても 楽[たの]しかったです。 ／ いいえ、帰[かえ]りませんでした。",
              "vi": "A: Kỳ nghỉ Tuần lễ Vàng bạn đã về nước à? — B: Vâng, tôi đã về. Rất là vui ạ. / Không, tôi đã không về."
            }
          ],
          "exercises": [
            {
              "id": "ch06-b-ex1",
              "titleJa": "練習❶",
              "type": "text_input",
              "instructionVi": "Dựa vào gợi ý dưới đây và tạo thành câu hoàn chỉnh.",
              "example": {
                "promptJa": "今週[こんしゅう]の 金曜日[きんようび]・実家[じっか]・〇",
                "answerJa": "今週[こんしゅう]の 金曜日[きんようび]（に）、実家[じっか]へ / に 帰[かえ]ります。"
              },
              "questions": [
                {
                  "id": "ch06-b-ex1-q1",
                  "numberLabel": "①",
                  "promptJa": "去年[きょねん]・国[くに]・〇",
                  "canonicalAnswer": "去年[きょねん]、国[くに]へ帰[かえ]りました。",
                  "acceptedAnswers": [
                    "去年、国へ帰りました。",
                    "去年、国に帰りました。",
                    "去年国へ帰りました",
                    "去年国に帰りました"
                  ],
                  "translationVi": "Năm ngoái tôi đã về nước.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex1-q2",
                  "numberLabel": "②",
                  "promptJa": "今年[ことし]・国[くに]・×",
                  "canonicalAnswer": "今年[ことし]、国[くに]へ帰[かえ]りません。",
                  "acceptedAnswers": [
                    "今年、国へ帰りません。",
                    "今年、国に帰りません。",
                    "今年国へ帰りません",
                    "今年国に帰りません"
                  ],
                  "translationVi": "Năm nay tôi không về nước.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex1-q3",
                  "numberLabel": "③",
                  "promptJa": "昨日[きのう]・10時[じ]・寮[りょう]・〇",
                  "canonicalAnswer": "昨日[きのう]、10時[じゅうじ]に寮[りょう]へ帰[かえ]りました。",
                  "acceptedAnswers": [
                    "昨日、10時に寮へ帰りました。",
                    "昨日、10時に寮に帰りました。",
                    "昨日10時に寮へ帰りました",
                    "昨日10時に寮に帰りました"
                  ],
                  "translationVi": "Hôm qua tôi đã về kí túc xá lúc 10 giờ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex1-q4",
                  "numberLabel": "④",
                  "promptJa": "ときどき・実家[じっか]・〇",
                  "canonicalAnswer": "ときどき実家[じっか]へ帰[かえ]ります。",
                  "acceptedAnswers": [
                    "ときどき実家へ帰ります。",
                    "ときどき実家に帰ります。",
                    "時々実家へ帰ります",
                    "時々実家に帰ります"
                  ],
                  "translationVi": "Thỉnh thoảng tôi về nhà bố mẹ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex1-q5",
                  "numberLabel": "⑤",
                  "promptJa": "去年[きょねん]・実家[じっか]・×",
                  "canonicalAnswer": "去年[きょねん]、実家[じっか]へ帰[かえ]りませんでした。",
                  "acceptedAnswers": [
                    "去年、実家へ帰りませんでした。",
                    "去年、実家に帰りませんでした。",
                    "去年実家へ帰りませんでした",
                    "去年実家に帰りませんでした"
                  ],
                  "translationVi": "Năm ngoái tôi đã không về nhà bố mẹ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex1-q6",
                  "numberLabel": "⑥",
                  "promptJa": "毎晩[まいばん]・9時[じ]・家[いえ]・〇",
                  "canonicalAnswer": "毎晩[まいばん]、9時[くじ]に家[いえ]へ帰[かえ]ります。",
                  "acceptedAnswers": [
                    "毎晩、9時に家へ帰ります。",
                    "毎晩、9時に家に帰ります。",
                    "毎晩9時に家へ帰ります",
                    "毎晩9時に家に帰ります"
                  ],
                  "translationVi": "Hàng tối tôi về nhà lúc 9 giờ.",
                  "translationSource": "assistant"
                }
              ]
            },
            {
              "id": "ch06-b-ex2",
              "titleJa": "練習❷",
              "type": "text_input",
              "instructionVi": "Dựa vào gợi ý để lập hội thoại theo mẫu.",
              "example": {
                "promptJa": "今晩[こんばん]・寮[りょう]（はい）",
                "answerJa": "A：今晩[こんばん] 寮[りょう]へ 帰[かえ]りますか。 B：はい、帰[かえ]ります。"
              },
              "questions": [
                {
                  "id": "ch06-b-ex2-q1",
                  "numberLabel": "①",
                  "promptJa": "去年[きょねん]の 夏休[なつやす]み・実家[じっか]（いいえ）",
                  "canonicalAnswer": "A：去年[きょねん]の夏休[なつやす]み実家[じっか]へ帰[かえ]りましたか。 B：いいえ、帰[かえ]りませんでした。",
                  "acceptedAnswers": [
                    "A：去年の夏休み実家へ帰りましたか。 B：いいえ、帰りませんでした。",
                    "A：去年の夏休み、実家に帰りましたか。 B：いいえ、帰りませんでした。",
                    "去年の夏休み実家へ帰りましたか。いいえ、帰りませんでした。"
                  ],
                  "translationVi": "A: Kỳ nghỉ hè năm ngoái bạn có về nhà bố mẹ không? — B: Không, tôi đã không về.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex2-q2",
                  "numberLabel": "②",
                  "promptJa": "今年[ことし]の お正月[しょうがつ]・国[くに]（はい）",
                  "canonicalAnswer": "A：今年[ことし]のお正月[しょうがつ]国[くに]へ帰[かえ]りますか。 B：はい、帰[かえ]ります。",
                  "acceptedAnswers": [
                    "A：今年のお正月国へ帰りますか。 B：はい、帰ります。",
                    "A：今年のお正月、国に帰りますか。 B：はい、帰ります。",
                    "今年のお正月国へ帰りますか。はい、帰ります。"
                  ],
                  "translationVi": "A: Tết Dương lịch năm nay bạn có về nước không? — B: Có, tôi có về.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex2-q3",
                  "numberLabel": "③",
                  "promptJa": "昨日[きのう]・何時[なんじ]・家[いえ]（9時[じ]）",
                  "canonicalAnswer": "A：昨日[きのう]何時[なんじ]に家[いえ]へ帰[かえ]りましたか。 B：9時[くじ]に帰[かえ]りました。",
                  "acceptedAnswers": [
                    "A：昨日何時に家へ帰りましたか。 B：9時に帰りました。",
                    "A：昨日何時に家に帰りましたか。 B：9時に帰りました。",
                    "昨日何時に家へ帰りましたか。9時に帰りました。"
                  ],
                  "translationVi": "A: Hôm qua bạn về nhà lúc mấy giờ? — B: Tôi về lúc 9 giờ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex2-q4",
                  "numberLabel": "④",
                  "promptJa": "今日[きょう]・何時[なんじ]・寮[りょう]（7時[じ]）",
                  "canonicalAnswer": "A：今日[きょう]何時[なんじ]に寮[りょう]へ帰[かえ]りますか。 B：7時[しちじ]に帰[かえ]ります。",
                  "acceptedAnswers": [
                    "A：今日何時に寮へ帰りますか。 B：7時に帰ります。",
                    "A：今日何時に寮に帰りますか。 B：7時に帰ります。",
                    "今日何時に寮へ帰りますか。7時に帰ります。"
                  ],
                  "translationVi": "A: Hôm nay bạn sẽ về kí túc xá lúc mấy giờ? — B: Tôi sẽ về lúc 7 giờ.",
                  "translationSource": "assistant"
                }
              ]
            }
          ]
        },
        {
          "id": "ch06-gp7",
          "number": "⑦",
          "pattern": "N（địa điểm）へ / に 行[い]きます",
          "meaningVi": "Đi tới / đi đến N",
          "situationVi": "Tình huống 4: Yamada và Mai gặp lại nhau sau kỳ nghỉ Tuần lễ Vàng.",
          "dialogueImage": "/images/ch06/6b-sit4.png",
          "dialogueImageAlt": "Tình huống 4: Yamada và Mai gặp lại nhau sau kỳ nghỉ Tuần lễ Vàng.",
          "dialogueLines": [
            {
              "speaker": "Yamada",
              "textJa": "ゴールデンウィークは どうでしたか。",
              "translationVi": "Tuần lễ Vàng vừa rồi của cậu thế nào?"
            },
            {
              "speaker": "Mai",
              "textJa": "とっても 暇[ひま]でした。山田[やまだ]さんは？",
              "translationVi": "Rất là rảnh rỗi. Thế Yamada thì sao?"
            },
            {
              "speaker": "Yamada",
              "textJa": "私[わたし]は 箱根[はこね]に 行[い]きました。これ、写真[しゃしん]です。",
              "translationVi": "Tớ đã đi Hakone. Đây là ảnh chụp này."
            },
            {
              "speaker": "Mai",
              "textJa": "わあ！ 富士山[ふじさん]！ きれいですね。",
              "translationVi": "Oa! Núi Phú Sĩ! Đẹp quá nhỉ."
            }
          ],
          "audioId": "6-7",
          "explanationVi": [
            "Mẫu câu dùng để diễn tả hành động di chuyển đến một địa điểm nào đó.",
            "「行きます」 là động từ thể hiện việc di chuyển được sử dụng trong 2 trường hợp sau:",
            "❶ Diễn tả việc di chuyển rời xa địa điểm người nói. Chủ ngữ có thể là người nói hoặc người khác.",
            "❷ Diễn tả việc một người di chuyển giữa 2 địa điểm mà không liên quan đến địa điểm người nói."
          ],
          "examples": [
            {
              "ja": "A：日曜日[にちようび]は どこへ / に 行[い]きますか。 B：図書館[としょかん]へ / に 行[い]きます。",
              "vi": "A: Chủ nhật bạn sẽ đi đâu? — B: Tôi đi thư viện."
            },
            {
              "ja": "マイさんは 来年[らいねん]、日本[にほん]へ / に 行[い]きます。",
              "vi": "Bạn Mai sang năm sẽ đi Nhật Bản."
            },
            {
              "ja": "田中[たなか]さんは 昨日[きのう]、郵便局[ゆうびんきょく]へ / に 行[い]きました。",
              "vi": "Hôm qua anh Tanaka đã đi bưu điện."
            }
          ],
          "notesVi": [
            "* 箱根 (はこね): tên địa danh ở Nhật."
          ],
          "exercises": [
            {
              "id": "ch06-b-ex3",
              "titleJa": "練習❸",
              "type": "text_input",
              "instructionVi": "Dựa vào tranh và gợi ý dưới đây để đặt câu phù hợp.",
              "example": {
                "promptJa": "1. 明日[あした]（×） ／ 2. 昨日[きのう]（〇）",
                "answerJa": "1. 明日[あした] 学校[がっこう]へ / に 行[い]きません。 ／ 2. 昨日[きのう] 学校[がっこう]へ / に 行[い]きました。"
              },
              "questions": [
                {
                  "id": "ch06-b-ex3-q1",
                  "numberLabel": "①",
                  "promptJa": "月曜日[げつようび]から 金曜日[きんようび]まで（〇）",
                  "image": "/images/ch06/6b-ex3-1.png",
                  "canonicalAnswer": "月曜日[げつようび]から金曜日[きんようび]まで会社[かいしゃ]へ行[い]きます。",
                  "acceptedAnswers": [
                    "月曜日から金曜日まで会社へ行きます。",
                    "月曜日から金曜日まで会社に行きます。",
                    "月曜日から金曜日まで会社へ行きます",
                    "月曜日から金曜日まで会社に行きます"
                  ],
                  "translationVi": "Tôi đi đến công ty từ thứ Hai đến thứ Sáu.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex3-q2",
                  "numberLabel": "②",
                  "promptJa": "一昨日[おととい]（×）",
                  "image": "/images/ch06/6b-ex3-2.png",
                  "canonicalAnswer": "一昨日[おととい]図書館[としょかん]へ行[い]きませんでした。",
                  "acceptedAnswers": [
                    "一昨日図書館へ行きませんでした。",
                    "一昨日図書館に行きませんでした。",
                    "一昨日、図書館へ行きませんでした。",
                    "一昨日、図書館に行きませんでした。"
                  ],
                  "translationVi": "Hôm kia tôi đã không đi thư viện.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex3-q3",
                  "numberLabel": "③",
                  "promptJa": "来年[らいねん]（〇）",
                  "image": "/images/ch06/6b-ex3-3.png",
                  "canonicalAnswer": "来年[らいねん]日本[にほん]へ行[い]きます。",
                  "acceptedAnswers": [
                    "来年日本へ行きます。",
                    "来年日本に行きます。",
                    "来年、日本へ行きます。",
                    "来年、日本に行きます。"
                  ],
                  "translationVi": "Sang năm tôi sẽ đi Nhật Bản.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex3-q4",
                  "numberLabel": "④",
                  "promptJa": "今朝[けさ]（×）",
                  "image": "/images/ch06/6b-ex3-4.png",
                  "canonicalAnswer": "今朝[けさ]、郵便局[ゆうびんきょく]へ行[い]きませんでした。",
                  "acceptedAnswers": [
                    "今朝、郵便局へ行きませんでした。",
                    "今朝、郵便局に行きませんでした。",
                    "今朝郵便局へ行きませんでした",
                    "今朝郵便局に行きませんでした"
                  ],
                  "translationVi": "Sáng nay tôi đã không đi bưu điện.",
                  "translationSource": "assistant"
                }
              ]
            }
          ]
        },
        {
          "id": "ch06-gp8",
          "number": "⑧",
          "pattern": "N（địa điểm）へ / に 来[き]ます",
          "meaningVi": "Đến N",
          "situationVi": "Tình huống 5: Mai đang ở nhà chuẩn bị đồ ăn và đồ uống.",
          "dialogueImage": "/images/ch06/6b-sit5.png",
          "dialogueImageAlt": "Tình huống 5: Mai đang ở nhà chuẩn bị đồ ăn và đồ uống.",
          "dialogueLines": [
            {
              "speaker": "Mai",
              "textJa": "もしもし、山田[やまだ]さん？ いつ 来[き]ますか。",
              "translationVi": "Alo, Yamada à? Khi nào cậu đến?"
            },
            {
              "speaker": "Yamada",
              "textJa": "あ、マイさん。これから 買[か]い物[もの]します。それから 行[い]きます。",
              "translationVi": "À, Mai à. Bây giờ tớ đi mua sắm. Sau đó tớ sẽ qua."
            },
            {
              "speaker": "Mai",
              "textJa": "そうですか。じゃあ…",
              "translationVi": "Vậy à. Thế thì..."
            },
            {
              "speaker": "Yamada",
              "textJa": "7時半[じはん]くらいに 行[い]きます。",
              "translationVi": "Khoảng 7 giờ rưỡi tớ sẽ qua."
            },
            {
              "speaker": "Mai",
              "textJa": "わかりました。",
              "translationVi": "Tớ hiểu rồi."
            }
          ],
          "audioId": "6-8",
          "explanationVi": [
            "Mẫu câu được dùng để diễn tả việc di chuyển tới địa điểm N (N là địa điểm mà người nói đang ở đó).",
            "「来ます」 được sử dụng khi bản thân người nói hoặc người khác di chuyển, tiến gần về phía địa điểm của người nói."
          ],
          "examples": [
            {
              "ja": "私[わたし]は 7時[じ]に ここに 来[き]ました。",
              "vi": "Tôi đã đến đây lúc 7 giờ. (Lời của nhân vật \"tôi\" đang ở \"chỗ này\")"
            },
            {
              "ja": "私[わたし]は 一昨年[おととし] 日本[にほん]に 来[き]ました。",
              "vi": "Tôi đã đến Nhật Bản năm kia. (Lời của nhân vật \"tôi\" đang ở Nhật)"
            },
            {
              "ja": "田中[たなか]さんは 今日[きょう]の 午後[ごご]、学校[がっこう]に 来[き]ます。",
              "vi": "Chiều nay anh Tanaka sẽ đến trường. (Lời của người nói đang ở trường)"
            }
          ],
          "exercises": [
            {
              "id": "ch06-b-ex4",
              "titleJa": "練習❹",
              "type": "text_input",
              "instructionVi": "Dựa vào gợi ý để đặt câu thích hợp.",
              "example": {
                "promptJa": "私[わたし]・いつも・8時[じ]50分[ぷん]・会社[かいしゃ]・来[き]ます",
                "answerJa": "私[わたし]は いつも 8時[じ]50分[ぷん]に 会社[かいしゃ]へ / に 来[き]ます。"
              },
              "questions": [
                {
                  "id": "ch06-b-ex4-q1",
                  "numberLabel": "①",
                  "promptJa": "ミンさん・2010年[ねん]・日本[にほん]・来[き]ます",
                  "canonicalAnswer": "ミンさんは2010年[ねん]に日本[にほん]へ来[き]ました。",
                  "acceptedAnswers": [
                    "ミンさんは2010年に日本へ来ました。",
                    "ミンさんは2010年に日本に来ました。",
                    "ミンさんは2010年に日本へ来ました",
                    "ミンさんは2010年に日本に来ました"
                  ],
                  "translationVi": "Anh Minh đã đến Nhật Bản vào năm 2010.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex4-q2",
                  "numberLabel": "②",
                  "promptJa": "明日[あした]・何時[なんじ]・うち・来[き]ます",
                  "canonicalAnswer": "明日[あした]は何時[なんじ]にうちへ来[き]ますか。",
                  "acceptedAnswers": [
                    "明日は何時にうちへ来ますか。",
                    "明日は何時にうちに来ますか。",
                    "明日何時にうちへ来ますか",
                    "明日何時にうちに来ますか"
                  ],
                  "translationVi": "Ngày mai mấy giờ bạn sẽ đến nhà tôi?",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex4-q3",
                  "numberLabel": "③",
                  "promptJa": "ランさん・昨日[きのう]・学校[がっこう]・来[き]ません",
                  "canonicalAnswer": "ランさんは昨日[きのう]、学校[がっこう]へ来[き]ませんでした。",
                  "acceptedAnswers": [
                    "ランさんは昨日、学校へ来ませんでした。",
                    "ランさんは昨日、学校に来ませんでした。",
                    "ランさんは昨日学校へ来ませんでした",
                    "ランさんは昨日学校に来ませんでした"
                  ],
                  "translationVi": "Hôm qua bạn Lan đã không đến trường.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex4-q4",
                  "numberLabel": "④",
                  "promptJa": "私[わたし]・今朝[けさ]・6時[じ]・ここ・来[き]ます",
                  "canonicalAnswer": "私[わたし]は今朝[けさ]6時[ろくじ]にここへ来[き]ました。",
                  "acceptedAnswers": [
                    "私は今朝6時にここへ来ました。",
                    "私は今朝6時にここに来ました。",
                    "私は今朝6時にここへ来ました",
                    "私は今朝6時にここに来ました"
                  ],
                  "translationVi": "Sáng nay tôi đã đến đây lúc 6 giờ.",
                  "translationSource": "assistant"
                }
              ]
            },
            {
              "id": "ch06-b-ex5",
              "titleJa": "練習❺",
              "type": "fill_blank",
              "instructionVi": "Chọn 「来ます」 hoặc 「行きます」 để hoàn thành các đoạn hội thoại dưới đây.",
              "questions": [
                {
                  "id": "ch06-b-ex5-q1",
                  "numberLabel": "①",
                  "promptJa": "A：Bさんは これから 図書館[としょかん]に（　）。 ／ B：はい。Aさんは？ ／ A：私[わたし]も（　）。",
                  "promptVi": "A và B đang ở cùng nhau.",
                  "image": "/images/ch06/6b-ex5-1.png",
                  "canonicalAnswer": "行[い]きますか、行[い]きます",
                  "acceptedAnswers": [
                    "行きますか、行きます",
                    "行きますか;行きます",
                    "行きますか,行きます",
                    "行きますか 行きます",
                    "行きますか、行きます。",
                    "いきますか、いきます"
                  ],
                  "translationVi": "A: Từ giờ B có đi thư viện không? — B: Có. Còn A thì sao? — A: Tôi cũng đi.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex5-q2",
                  "numberLabel": "②",
                  "promptJa": "A：Bさん、私[わたし]、来週[らいしゅう] ベトナムに（　）！ ／ B：本当[ほんとう]ですか！ 楽[たの]しみです！",
                  "promptVi": "A ở Nhật, và B ở Việt Nam, đang nói chuyện qua điện thoại.",
                  "image": "/images/ch06/6b-ex5-2.png",
                  "canonicalAnswer": "行[い]きますよ",
                  "acceptedAnswers": [
                    "行きますよ",
                    "行きます",
                    "いきますよ",
                    "いきます"
                  ],
                  "translationVi": "A: B ơi, tuần sau tôi đi Việt Nam đấy! — B: Thật không! Mong chờ quá!",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex5-q3",
                  "numberLabel": "③",
                  "promptJa": "A：Bさん、いつ ベトナムに（　）か。 ／ B：来週[らいしゅう]（　）よ！ ／ A：本当[ほんとう]ですか！ 楽[たの]しみです！",
                  "promptVi": "A ở Việt Nam, và B ở Nhật, đang nói chuyện qua điện thoại.",
                  "image": "/images/ch06/6b-ex5-3.png",
                  "canonicalAnswer": "来[き]ます、行[い]きます",
                  "acceptedAnswers": [
                    "来ます、行きます",
                    "来ます;行きます",
                    "来ます,行きます",
                    "来ます 行きます",
                    "きます、いきます"
                  ],
                  "translationVi": "A: B ơi, khi nào cậu đến Việt Nam? — B: Tuần sau tớ qua đấy! — A: Thật không! Mong chờ quá!",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex5-q4",
                  "numberLabel": "④",
                  "promptJa": "A：Bさんは 毎日[まいにち] スーパーに（　）か。 ／ B：はい、毎日[まいにち]（　）。",
                  "promptVi": "A và B đang nói chuyện qua điện thoại.",
                  "image": "/images/ch06/6b-ex5-4.png",
                  "canonicalAnswer": "行[い]きます、行[い]きます",
                  "acceptedAnswers": [
                    "行きます、行きます",
                    "行きます;行きます",
                    "行きます,行きます",
                    "行きます 行きます",
                    "いきます、いきます"
                  ],
                  "translationVi": "A: Hàng ngày B có đi siêu thị không? — B: Có, hàng ngày tôi đều đi.",
                  "translationSource": "assistant"
                }
              ]
            },
            {
              "id": "ch06-b-ex6",
              "titleJa": "練習❻",
              "type": "text_input",
              "instructionVi": "Dựa vào gợi ý, sử dụng 「行きます / 帰ります / 来ます」 để hội thoại theo mẫu.",
              "example": {
                "promptJa": "1. 昨日[きのう]・何時[なんじ]・家[いえ]（6時[じ]） ／ 2. 毎日[まいにち]・学校[がっこう]（はい）",
                "answerJa": "1. A：Bさんは 昨日[きのう] 何時[なんじ]に 家[いえ]に 帰[かえ]りましたか。 B：6時[じ]に 帰[かえ]りました。 ／ 2. A：Bさんは 毎日[まいにち] 学校[がっこう]に 行[い]きますか。 B：はい、毎日[まいにち] 行[い]きます。"
              },
              "questions": [
                {
                  "id": "ch06-b-ex6-q1",
                  "numberLabel": "①",
                  "promptJa": "毎日[まいにち]・会社[かいしゃ]（はい）",
                  "canonicalAnswer": "A：毎日[まいにち]、会社[かいしゃ]に行[い]きますか。 B：はい、毎日[まいにち]行[い]きます。",
                  "acceptedAnswers": [
                    "A：毎日、会社に行きますか。 B：はい、毎日行きます。",
                    "毎日、会社に行きますか。はい、毎日行きます。"
                  ],
                  "translationVi": "A: Hàng ngày bạn có đi đến công ty không? — B: Có, hàng ngày tôi đều đi.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex6-q2",
                  "numberLabel": "②",
                  "promptJa": "明日[あした]・何時[なんじ]・うち（2時[じ]）",
                  "promptVi": "(B đến nhà A)",
                  "canonicalAnswer": "A：明日[あした]何時[なんじ]にうちに来[き]ますか。 B：2時[にじ]に行[い]きます。",
                  "acceptedAnswers": [
                    "A：明日何時にうちに来ますか。 B：2時に行きます。",
                    "明日何時にうちに来ますか。2時に行きます。"
                  ],
                  "translationVi": "A: Ngày mai mấy giờ bạn đến nhà tôi? — B: Tôi sẽ qua lúc 2 giờ.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex6-q3",
                  "numberLabel": "③",
                  "promptJa": "来年[らいねん]・実家[じっか]（いいえ）",
                  "canonicalAnswer": "A：来年[らいねん]、実家[じっか]に帰[かえ]りますか。 B：いいえ、帰[かえ]りません。",
                  "acceptedAnswers": [
                    "A：来年、実家に帰りますか。 B：いいえ、帰りません。",
                    "来年、実家に帰りますか。いいえ、帰りません。"
                  ],
                  "translationVi": "A: Năm sau bạn có về nhà bố mẹ không? — B: Không, tôi không về.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex6-q4",
                  "numberLabel": "④",
                  "promptJa": "去年[きょねん]・国[くに]（はい）",
                  "canonicalAnswer": "A：去年[きょねん]、国[くに]に帰[かえ]りましたか。 B：はい、帰[かえ]りました。",
                  "acceptedAnswers": [
                    "A：去年、国に帰りましたか。 B：はい、帰りました。",
                    "去年、国に帰りましたか。はい、帰りました。"
                  ],
                  "translationVi": "A: Năm ngoái bạn có về nước không? — B: Có, tôi đã về.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex6-q5",
                  "numberLabel": "⑤",
                  "promptJa": "先週[せんしゅう]・どこ（図書館[としょかん]）",
                  "canonicalAnswer": "A：先週[せんしゅう]、どこに行[い]きましたか。 B：図書館[としょかん]に行[い]きました。",
                  "acceptedAnswers": [
                    "A：先週、どこに行きましたか。 B：図書館に行きました。",
                    "先週、どこに行きましたか。図書館に行きました。"
                  ],
                  "translationVi": "A: Tuần trước bạn đã đi đâu? — B: Tôi đã đi thư viện.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-b-ex6-q6",
                  "numberLabel": "⑥",
                  "promptJa": "いつ・日本[にほん]",
                  "promptVi": "(Trả lời tự do — Tùy vào đối phương đang ở Nhật Bản hay ở Việt Nam, hãy lựa chọn 来ます / 行きます thích hợp)",
                  "canonicalAnswer": "A：いつ、日本[にほん]に来[き]ましたか。 B：去年[きょねん]に来[き]ました。",
                  "acceptedAnswers": [
                    "A：いつ、日本に来ましたか。 B：去年に来ました。",
                    "A：いつ、日本に来ましたか。 B：去年来ました。",
                    "A：いつ、日本に行きますか。 B：来年行きます。"
                  ],
                  "translationVi": "(A và B đang ở Nhật) A: Bạn đến Nhật khi nào? — B: Tôi đến năm ngoái. / (A và B đang ở Việt Nam) A: Khi nào bạn đi Nhật? — B: Tôi sẽ đi vào năm sau.",
                  "translationSource": "assistant"
                }
              ]
            }
          ]
        }
      ],
      "supplements": [
        {
          "id": "ch06-b-supp1",
          "titleJa": "補足",
          "titleVi": "※ Cách sử dụng của 「わかります」 (Nが わかります)",
          "paragraphsVi": [
            "Ý nghĩa: hiểu / biết / rõ N.",
            "Trợ từ: dùng が, không dùng を (× 日本語を → ○ 日本語が).",
            "Phủ định: わかりません (không hiểu, không biết).",
            "Đáp lại: わかりました (tôi hiểu rồi, đã rõ — khi được chỉ dẫn, giải thích).",
            "★ Mức độ hiểu: よくわかります (hiểu rõ) ｜ だいたいわかります (hiểu đại khái) ｜ あまりわかりません (không hiểu lắm) ｜ ぜんぜんわかりません (hoàn toàn không hiểu)."
          ],
          "items": [
            {
              "contentJa": "日本語[にほんご]が わかります。",
              "contentVi": "Tôi hiểu tiếng Nhật."
            },
            {
              "contentJa": "この漢字[かんじ]の 読[よ]み方[かた]が わかりません。",
              "contentVi": "Tôi không biết cách đọc của chữ Hán này."
            },
            {
              "contentJa": "A：これの使[つか]い方[かた]が わかりますか。 B：いいえ、よく わかりません。",
              "contentVi": "A: Bạn có biết cách dùng cái này không? — B: Không, tôi không rõ lắm."
            },
            {
              "contentJa": "A：わかりましたか。 B：はい、わかりました。",
              "contentVi": "A: Bạn hiểu chưa? — B: Vâng, tôi hiểu rồi."
            }
          ]
        },
        {
          "id": "ch06-gp7-diagram",
          "titleJa": "N（địa điểm）へ / に 行[い]きます",
          "titleVi": "Sơ đồ minh họa ngữ pháp ⑦",
          "image": "/images/ch06/6b-gp7-diagram.png",
          "imageAlt": "Sơ đồ minh họa N（địa điểm）へ / に 行[い]きます"
        },
        {
          "id": "ch06-gp8-diagram",
          "titleJa": "N（địa điểm）へ / に 来[き]ます",
          "titleVi": "Sơ đồ minh họa ngữ pháp ⑧",
          "image": "/images/ch06/6b-gp8-diagram.png",
          "imageAlt": "Sơ đồ minh họa N（địa điểm）へ / に 来[き]ます"
        }
      ],
      "basicExercises": [
        {
          "id": "ch06-b-bp1",
          "titleJa": "基本練習 練習❶",
          "type": "matching",
          "instructionVi": "Nối các câu tiếng Việt có nghĩa tương ứng với câu tiếng Nhật dưới đây.",
          "questions": [
            {
              "id": "ch06-b-bp1-q1",
              "numberLabel": "①–⑦",
              "matchingPairs": [
                {
                  "id": "ch06-b-bp1-p1",
                  "leftJa": "① マイさんは 8時[じ]に 会社[かいしゃ]に 来[き]ます。",
                  "rightId": "C",
                  "rightJa": "Mai đến công ty lúc 8 giờ."
                },
                {
                  "id": "ch06-b-bp1-p2",
                  "leftJa": "② 私[わたし]は 6時半[じはん]くらいに 会社[かいしゃ]に 行[い]きます。",
                  "rightId": "E",
                  "rightJa": "Tôi (thường / sẽ) đến công ty khoảng 6 giờ 30."
                },
                {
                  "id": "ch06-b-bp1-p3",
                  "leftJa": "③ マイさんは 来年[らいねん] ベトナムに 帰[かえ]ります。",
                  "rightId": "A",
                  "rightJa": "Năm sau Mai về Việt Nam."
                },
                {
                  "id": "ch06-b-bp1-p4",
                  "leftJa": "④ 昨日[きのう]、パーティーに 行[い]きましたか。",
                  "rightId": "F",
                  "rightJa": "Hôm qua cậu có đi tới bữa tiệc không?"
                },
                {
                  "id": "ch06-b-bp1-p5",
                  "leftJa": "⑤ 昨日[きのう]、パーティーに 行[い]きませんでした。",
                  "rightId": "G",
                  "rightJa": "Hôm qua tớ không đi đến bữa tiệc."
                },
                {
                  "id": "ch06-b-bp1-p6",
                  "leftJa": "⑥ マイさんは 毎年[まいとし] 国[くに]に 帰[かえ]りますか。",
                  "rightId": "D",
                  "rightJa": "Hằng năm Mai có về nước không?"
                },
                {
                  "id": "ch06-b-bp1-p7",
                  "leftJa": "⑦ マイさんは 明日[あした]、会社[かいしゃ]に 行[い]きません。",
                  "rightId": "B",
                  "rightJa": "Ngày mai Mai không tới công ty."
                }
              ],
              "canonicalAnswer": "①-C, ②-E, ③-A, ④-F, ⑤-G, ⑥-D, ⑦-B",
              "acceptedAnswers": [
                "①-C, ②-E, ③-A, ④-F, ⑤-G, ⑥-D, ⑦-B"
              ],
              "translationVi": "① C: Mai đến công ty lúc 8 giờ. / ② E: Tôi (thường / sẽ) đến công ty khoảng 6 giờ 30. / ③ A: Năm sau Mai về Việt Nam. / ④ F: Hôm qua cậu có đi tới bữa tiệc không? / ⑤ G: Hôm qua tớ không đi đến bữa tiệc. / ⑥ D: Hằng năm Mai có về nước không? / ⑦ B: Ngày mai Mai không tới công ty.",
              "translationSource": "book"
            }
          ]
        },
        {
          "id": "ch06-b-bp2",
          "titleJa": "基本練習 練習❷",
          "type": "multiple_choice",
          "instructionVi": "Nghe và chọn câu tiếng Nhật có nghĩa tương ứng với câu tiếng Việt dưới đây.",
          "audioId": "6-9",
          "questions": [
            {
              "id": "ch06-b-bp2-q1",
              "numberLabel": "①",
              "promptVi": "Năm nào tôi cũng về nước.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "A",
              "acceptedAnswers": [
                "A"
              ],
              "translationVi": "A: 毎年国に帰ります。(Năm nào tôi cũng về nước.) / B: 今年は国に帰ります。",
              "translationSource": "book"
            },
            {
              "id": "ch06-b-bp2-q2",
              "numberLabel": "②",
              "promptVi": "Hàng năm bạn có về nước không?",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "B",
              "acceptedAnswers": [
                "B"
              ],
              "translationVi": "A: 毎年国に帰ります。 / B: 毎年国に帰りますか。(Hàng năm bạn có về nước không?)",
              "translationSource": "book"
            },
            {
              "id": "ch06-b-bp2-q3",
              "numberLabel": "③",
              "promptVi": "Năm nay tôi sẽ về nước.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "A",
              "acceptedAnswers": [
                "A"
              ],
              "translationVi": "A: 今年は国へ帰ります。(Năm nay tôi sẽ về nước.) / B: 今年は国へ帰りません。",
              "translationSource": "book"
            },
            {
              "id": "ch06-b-bp2-q4",
              "numberLabel": "④",
              "promptVi": "Năm ngoái tôi đã đi đến Việt Nam.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "A",
              "acceptedAnswers": [
                "A"
              ],
              "translationVi": "A: 去年ベトナムに行きました。(Năm ngoái tôi đã đi đến Việt Nam.) / B: 去年ベトナムに行きましたか。",
              "translationSource": "book"
            },
            {
              "id": "ch06-b-bp2-q5",
              "numberLabel": "⑤",
              "promptVi": "Tôi đã đi lúc 3 giờ.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "B",
              "acceptedAnswers": [
                "B"
              ],
              "translationVi": "A: 3時に行きます。 / B: 3時に行きました。(Tôi đã đi lúc 3 giờ.)",
              "translationSource": "book"
            },
            {
              "id": "ch06-b-bp2-q6",
              "numberLabel": "⑥",
              "promptVi": "Tôi (đã) không đi tới bữa tiệc.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "B",
              "acceptedAnswers": [
                "B"
              ],
              "translationVi": "A: パーティーに行きました。 / B: パーティーに行きませんでした。(Tôi đã không đi tới bữa tiệc.)",
              "translationSource": "book"
            },
            {
              "id": "ch06-b-bp2-q7",
              "numberLabel": "⑦",
              "promptVi": "Hôm qua bạn có đi tới công ty không?",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "B",
              "acceptedAnswers": [
                "B"
              ],
              "translationVi": "A: 昨日会社に行きました。 / B: 昨日会社に行きましたか。(Hôm qua bạn có đi tới công ty không?)",
              "translationSource": "book"
            }
          ]
        },
        {
          "id": "ch06-b-bp3",
          "titleJa": "基本練習 練習❸",
          "type": "text_input",
          "instructionVi": "Sắp xếp các từ dưới đây thành các câu tiếng Nhật hoàn chỉnh. (Các câu đều có từ dư thừa)",
          "questions": [
            {
              "id": "ch06-b-bp3-q1",
              "numberLabel": "①",
              "promptJa": "5時半[じはん]くらい / デパート / 行[い]きます / 5時間[じかん]くらい / へ / に",
              "canonicalAnswer": "5時半[ごじはん]くらいにデパートへ行[い]きます。",
              "acceptedAnswers": [
                "5時半くらいにデパートへ行きます。",
                "5時半くらいにデパートへ行きます"
              ],
              "translationVi": "Tôi đi trung tâm mua sắm vào khoảng 5 giờ rưỡi.",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-b-bp3-q2",
              "numberLabel": "②",
              "promptJa": "友達[ともだち] / 日曜日[にちようび] / 行[い]きました / 来[き]ました / うちに / に / は",
              "canonicalAnswer": "日曜日[にちようび]に友達[ともだち]はうちに来[き]ました。",
              "acceptedAnswers": [
                "日曜日に友達はうちに来ました。",
                "日曜日に友達はうちに来ました"
              ],
              "translationVi": "Chủ nhật bạn tôi đã đến nhà tôi.",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-b-bp3-q3",
              "numberLabel": "③",
              "promptJa": "夏休[なつやす]み / 来年[らいねん] / 帰[かえ]りません / 帰[かえ]りました / ベトナム / は / の / に",
              "canonicalAnswer": "来年[らいねん]の夏休[なつやす]みはベトナムに帰[かえ]りません。",
              "acceptedAnswers": [
                "来年の夏休みはベトナムに帰りません。",
                "来年の夏休みはベトナムに帰りません"
              ],
              "translationVi": "Kỳ nghỉ hè năm sau tôi sẽ không về Việt Nam.",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-b-bp3-q4",
              "numberLabel": "④",
              "promptJa": "帰[かえ]ります / ナムさん / 再来年[さらいねん] / ベトナム / か / は / に / に",
              "canonicalAnswer": "ナムさんは再来年[さらいねん]ベトナムに帰[かえ]りますか。",
              "acceptedAnswers": [
                "ナムさんは再来年ベトナムに帰りますか。",
                "ナムさんはベトナムに再来年帰りますか。",
                "ナムさんは再来年ベトナムに帰りますか"
              ],
              "translationVi": "Năm sau nữa anh Nam có về Việt Nam không?",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-b-bp3-q5",
              "numberLabel": "⑤",
              "promptJa": "飲[の]み会[かい] / 行[い]きませんでした / 昨日[きのう] / 会社[かいしゃ] / に / が / は / の",
              "canonicalAnswer": "昨日[きのう]は会社[かいしゃ]の飲[の]み会[かい]に行[い]きませんでした。",
              "acceptedAnswers": [
                "昨日は会社の飲み会に行きませんでした。",
                "昨日は会社の飲み会に行きませんでした"
              ],
              "translationVi": "Hôm qua tôi đã không đi buổi nhậu của công ty.",
              "translationSource": "assistant"
            }
          ]
        }
      ]
    },
    {
      "id": "ch06-c",
      "partLetter": "C",
      "code": "6C",
      "titleJa": "昨日[きのう]、本[ほん]を 買[か]いました。",
      "titleVi": "Hôm qua tôi đã mua sách.",
      "goalsVi": [
        "Có thể diễn tả hành động có tân ngữ.",
        "Có thể diễn tả địa điểm, đối tượng cùng thực hiện hành động nào đó.",
        "Có thể liệt kê nhiều danh từ với nhau."
      ],
      "keyPatterns": [
        {
          "ja": "⑨ N を V ／ (?) 何[なに]を Vか",
          "vi": "V (tác động đến) N"
        },
        {
          "ja": "⑩ N（địa điểm）で V ／ (?) どこで Vか",
          "vi": "V ở / tại N"
        },
        {
          "ja": "⑪ N と V ／ (?) 誰[だれ]と Vか",
          "vi": "V cùng với N"
        },
        {
          "ja": "⑫ N₁ とか N₂（とか）～ ／ N₁ や N₂（など）～",
          "vi": "Nào là N₁, nào là N₂ / ví dụ như N₁, N₂..."
        }
      ],
      "vocab": {
        "audioId": "6-10",
        "words": [
          {
            "id": "ch06-c-v01",
            "wordJa": "試合[しあい]",
            "readingKana": "しあい",
            "pitch": [
              {
                "text": "し",
                "high": false
              },
              {
                "text": "あい",
                "high": true
              }
            ],
            "meaningVi": "trận đấu",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v02",
            "wordJa": "もの",
            "readingKana": "もの",
            "pitch": [
              {
                "text": "も",
                "high": false
              },
              {
                "text": "の",
                "high": true,
                "drop": true
              }
            ],
            "meaningVi": "đồ vật",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v03",
            "wordJa": "水[みず]",
            "readingKana": "みず",
            "pitch": [
              {
                "text": "み",
                "high": false
              },
              {
                "text": "ず",
                "high": true
              }
            ],
            "meaningVi": "nước",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v04",
            "wordJa": "魚[さかな]",
            "readingKana": "さかな",
            "pitch": [
              {
                "text": "さ",
                "high": false
              },
              {
                "text": "かな",
                "high": true
              }
            ],
            "meaningVi": "cá",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v05",
            "wordJa": "紅茶[こうちゃ]",
            "readingKana": "こうちゃ",
            "pitch": [
              {
                "text": "こ",
                "high": false
              },
              {
                "text": "うちゃ",
                "high": true
              }
            ],
            "meaningVi": "hồng trà",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v06",
            "wordJa": "おにぎり",
            "readingKana": "おにぎり",
            "pitch": [
              {
                "text": "お",
                "high": false
              },
              {
                "text": "に",
                "high": true,
                "drop": true
              },
              {
                "text": "ぎり",
                "high": false
              }
            ],
            "meaningVi": "cơm nắm",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v07",
            "wordJa": "（お）寿司[すし]",
            "readingKana": "すし",
            "pitch": [
              {
                "text": "す",
                "high": false
              },
              {
                "text": "し",
                "high": true,
                "drop": true
              }
            ],
            "meaningVi": "sushi",
            "noteVi": "(N) Cũng đọc là おすし (お L + す H↘ + し L)."
          },
          {
            "id": "ch06-c-v08",
            "wordJa": "朝[あさ]ご飯[はん]",
            "readingKana": "あさごはん",
            "pitch": [
              {
                "text": "あ",
                "high": false
              },
              {
                "text": "さご",
                "high": true,
                "drop": true
              },
              {
                "text": "はん",
                "high": false
              }
            ],
            "meaningVi": "cơm sáng / bữa sáng",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v09",
            "wordJa": "昼[ひる]ご飯[はん]",
            "readingKana": "ひるごはん",
            "pitch": [
              {
                "text": "ひ",
                "high": false
              },
              {
                "text": "るご",
                "high": true,
                "drop": true
              },
              {
                "text": "はん",
                "high": false
              }
            ],
            "meaningVi": "cơm trưa / bữa trưa",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v10",
            "wordJa": "晩[ばん]ご飯[はん]",
            "readingKana": "ばんごはん",
            "pitch": [
              {
                "text": "ば",
                "high": false
              },
              {
                "text": "んご",
                "high": true,
                "drop": true
              },
              {
                "text": "はん",
                "high": false
              }
            ],
            "meaningVi": "cơm tối / bữa tối",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v11",
            "wordJa": "夕飯[ゆうはん]",
            "readingKana": "ゆうはん",
            "pitch": [
              {
                "text": "ゆ",
                "high": false
              },
              {
                "text": "うはん",
                "high": true
              }
            ],
            "meaningVi": "cơm tối / bữa tối",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v12",
            "wordJa": "お土産[みやげ]",
            "readingKana": "おみやげ",
            "pitch": [
              {
                "text": "お",
                "high": false
              },
              {
                "text": "みやげ",
                "high": true
              }
            ],
            "meaningVi": "quà (lưu niệm)",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v13",
            "wordJa": "家族[かぞく]",
            "readingKana": "かぞく",
            "pitch": [
              {
                "text": "か",
                "high": true,
                "drop": true
              },
              {
                "text": "ぞく",
                "high": false
              }
            ],
            "meaningVi": "gia đình",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v14",
            "wordJa": "音楽[おんがく]",
            "readingKana": "おんがく",
            "pitch": [
              {
                "text": "お",
                "high": true,
                "drop": true
              },
              {
                "text": "んがく",
                "high": false
              }
            ],
            "meaningVi": "âm nhạc",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v15",
            "wordJa": "雑誌[ざっし]",
            "readingKana": "ざっし",
            "pitch": [
              {
                "text": "ざ",
                "high": false
              },
              {
                "text": "っし",
                "high": true
              }
            ],
            "meaningVi": "tạp chí",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v16",
            "wordJa": "靴[くつ]",
            "readingKana": "くつ",
            "pitch": [
              {
                "text": "く",
                "high": false
              },
              {
                "text": "つ",
                "high": true,
                "drop": true
              }
            ],
            "meaningVi": "giày",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v17",
            "wordJa": "～たち",
            "readingKana": "～たち",
            "pitch": [
              {
                "text": "～たち",
                "high": false
              }
            ],
            "meaningVi": "nhóm, bọn, các...",
            "noteVi": "(Hậu tố) Đi với danh từ biểu thị số nhiều, và 「N + たち」 được sử dụng như một cụm danh từ."
          },
          {
            "id": "ch06-c-v18",
            "wordJa": "会社[かいしゃ]の人[ひと]たち",
            "readingKana": "かいしゃのひとたち",
            "pitch": [
              {
                "text": "か",
                "high": false
              },
              {
                "text": "いしゃのひと",
                "high": true,
                "drop": true
              },
              {
                "text": "たち",
                "high": false
              }
            ],
            "meaningVi": "nhóm người trong công ty / mọi người ở công ty",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v19",
            "wordJa": "ナムさんたち",
            "readingKana": "ナムさんたち",
            "pitch": [
              {
                "text": "ナ",
                "high": true,
                "drop": true
              },
              {
                "text": "ムさんたち",
                "high": false
              }
            ],
            "meaningVi": "nhóm Nam / Nam với mấy bạn",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v20",
            "wordJa": "田中[たなか]さんたち",
            "readingKana": "たなかさんたち",
            "pitch": [
              {
                "text": "た",
                "high": false
              },
              {
                "text": "なかさん",
                "high": true,
                "drop": true
              },
              {
                "text": "たち",
                "high": false
              }
            ],
            "meaningVi": "nhóm Tanaka / Tanaka với mọi người",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v21",
            "wordJa": "デパート",
            "readingKana": "デパート",
            "pitch": [
              {
                "text": "デ",
                "high": false
              },
              {
                "text": "パ",
                "high": true,
                "drop": true
              },
              {
                "text": "ート",
                "high": false
              }
            ],
            "meaningVi": "trung tâm mua sắm",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v22",
            "wordJa": "サッカー",
            "readingKana": "サッカー",
            "pitch": [
              {
                "text": "サ",
                "high": true,
                "drop": true
              },
              {
                "text": "ッカー",
                "high": false
              }
            ],
            "meaningVi": "bóng đá",
            "noteVi": "(N)"
          },
          {
            "id": "ch06-c-v23",
            "wordJa": "眠[ねむ]い",
            "readingKana": "ねむい",
            "pitch": [
              {
                "text": "ね",
                "high": false
              },
              {
                "text": "むい",
                "high": true
              }
            ],
            "meaningVi": "buồn ngủ",
            "noteVi": "(Aい)"
          },
          {
            "id": "ch06-c-v24",
            "wordJa": "一人[ひとり]で",
            "readingKana": "ひとりで",
            "pitch": [
              {
                "text": "ひ",
                "high": false
              },
              {
                "text": "と",
                "high": true,
                "drop": true
              },
              {
                "text": "りで",
                "high": false
              }
            ],
            "meaningVi": "một mình",
            "noteVi": "(Adv.) Được dùng như một phó từ."
          },
          {
            "id": "ch06-c-v25",
            "wordJa": "（～を）買[か]います",
            "readingKana": "かいます",
            "pitch": [
              {
                "text": "か",
                "high": false
              },
              {
                "text": "いま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "mua",
            "noteVi": "(V I)"
          },
          {
            "id": "ch06-c-v26",
            "wordJa": "（～を）読[よ]みます",
            "readingKana": "よみます",
            "pitch": [
              {
                "text": "よ",
                "high": false
              },
              {
                "text": "みま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "đọc",
            "noteVi": "(V I)"
          },
          {
            "id": "ch06-c-v27",
            "wordJa": "（～を）聞[き]きます",
            "readingKana": "ききます",
            "pitch": [
              {
                "text": "き",
                "high": false
              },
              {
                "text": "きま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "① nghe ② hỏi",
            "noteVi": "(V I)"
          },
          {
            "id": "ch06-c-v28",
            "wordJa": "（～を）飲[の]みます",
            "readingKana": "のみます",
            "pitch": [
              {
                "text": "の",
                "high": false
              },
              {
                "text": "みま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "uống",
            "noteVi": "(V I)"
          },
          {
            "id": "ch06-c-v29",
            "wordJa": "（～を）食[た]べます",
            "readingKana": "たべます",
            "pitch": [
              {
                "text": "た",
                "high": false
              },
              {
                "text": "べま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "ăn",
            "noteVi": "(V II)"
          },
          {
            "id": "ch06-c-v30",
            "wordJa": "（～を）見[み]ます",
            "readingKana": "みます",
            "pitch": [
              {
                "text": "み",
                "high": false
              },
              {
                "text": "ま",
                "high": true,
                "drop": true
              },
              {
                "text": "す",
                "high": false
              }
            ],
            "meaningVi": "xem, nhìn",
            "noteVi": "(V II)"
          },
          {
            "id": "ch06-c-v31",
            "wordJa": "旅行[りょこう]（します）",
            "readingKana": "りょこう（します）",
            "pitch": [
              {
                "text": "りょ",
                "high": false
              },
              {
                "text": "こう（しま",
                "high": true,
                "drop": true
              },
              {
                "text": "す）",
                "high": false
              }
            ],
            "meaningVi": "du lịch",
            "noteVi": "(V III)"
          }
        ]
      },
      "grammarPoints": [
        {
          "id": "ch06-gp9",
          "number": "⑨",
          "pattern": "N を V ／ (?) 何[なに]を Vか",
          "meaningVi": "V (tác động đến) N",
          "situationVi": "Tình huống 6: Tanaka và Nam đang nói chuyện với nhau về trận bóng đá hôm qua.",
          "dialogueImage": "/images/ch06/6c-sit6.png",
          "dialogueImageAlt": "Tình huống 6: Tanaka và Nam đang nói chuyện với nhau về trận bóng đá hôm qua.",
          "dialogueLines": [
            {
              "speaker": "Tanaka",
              "textJa": "昨日[きのう]の サッカーの 試合[しあい]、すごかったですね。",
              "translationVi": "Trận bóng đá hôm qua đỉnh thật nhỉ."
            },
            {
              "speaker": "Tanaka",
              "textJa": "何時[なんじ]まで テレビを 見[み]ましたか。",
              "translationVi": "Cậu đã xem tivi đến mấy giờ thế?"
            },
            {
              "speaker": "Nam",
              "textJa": "2時[じ]まで 見[み]ました。2時半[じはん]に 寝[ね]ました。",
              "translationVi": "Tôi xem đến 2 giờ. 2 giờ rưỡi mới ngủ."
            },
            {
              "speaker": "Tanaka",
              "textJa": "私[わたし]もです。眠[ねむ]いですね…",
              "translationVi": "Tôi cũng vậy. Buồn ngủ quá nhỉ..."
            }
          ],
          "audioId": "6-11",
          "explanationVi": [
            "Mẫu câu được dùng để diễn tả một hành động có tác động lên một đối tượng là N.",
            "「を」 trợ từ đứng sau đối tượng chịu tác động, ảnh hưởng của hành động."
          ],
          "examples": [
            {
              "ja": "毎日[まいにち] フォーを 食[た]べます。",
              "vi": "Tôi ăn phở mỗi ngày."
            },
            {
              "ja": "昨日[きのう]、本[ほん]を 買[か]いました。",
              "vi": "Hôm qua tôi đã mua sách."
            },
            {
              "ja": "お土産[みやげ]を 買[か]いませんでした。",
              "vi": "Tôi đã không mua quà lưu niệm."
            },
            {
              "ja": "テレビを 見[み]ました。",
              "vi": "Tôi đã xem tivi."
            },
            {
              "ja": "今朝[けさ]、何[なに]を 食[た]べましたか。",
              "vi": "Sáng nay bạn đã ăn gì?"
            }
          ],
          "exercises": [
            {
              "id": "ch06-c-ex1",
              "titleJa": "練習❶",
              "type": "text_input",
              "instructionVi": "Dựa vào tranh và gợi ý để đặt câu thích hợp.",
              "example": {
                "promptJa": "（ラーメン）",
                "answerJa": "ラーメンを 食[た]べます。"
              },
              "questions": [
                {
                  "id": "ch06-c-ex1-q1",
                  "numberLabel": "①",
                  "image": "/images/ch06/6c-ex1-1.png",
                  "canonicalAnswer": "音楽[おんがく]を聞[き]きます。",
                  "acceptedAnswers": [
                    "音楽を聞きます。",
                    "音楽を聞きます",
                    "おんがくをききます"
                  ],
                  "translationVi": "Nghe nhạc.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex1-q2",
                  "numberLabel": "②",
                  "image": "/images/ch06/6c-ex1-2.png",
                  "canonicalAnswer": "試合[しあい]を見[み]ます。",
                  "acceptedAnswers": [
                    "試合を見ます。",
                    "試合を見ます",
                    "サッカーの試合を見ます",
                    "しあいをみます"
                  ],
                  "translationVi": "Xem trận đấu.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex1-q3",
                  "numberLabel": "③",
                  "image": "/images/ch06/6c-ex1-3.png",
                  "canonicalAnswer": "本[ほん]を読[よ]みます。",
                  "acceptedAnswers": [
                    "本を読みます。",
                    "本を読みます",
                    "ほんをよみます"
                  ],
                  "translationVi": "Đọc sách.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex1-q4",
                  "numberLabel": "④",
                  "image": "/images/ch06/6c-ex1-4.png",
                  "canonicalAnswer": "水[みず]を買[か]います。",
                  "acceptedAnswers": [
                    "水を買います。",
                    "水を買います",
                    "みずをかいます"
                  ],
                  "translationVi": "Mua nước.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex1-q5",
                  "numberLabel": "⑤",
                  "image": "/images/ch06/6c-ex1-5.png",
                  "canonicalAnswer": "日本語[にほんご]を勉強[べんきょう]します。",
                  "acceptedAnswers": [
                    "日本語を勉強します。",
                    "日本語を勉強します",
                    "にほんごをべんきょうします"
                  ],
                  "translationVi": "Học tiếng Nhật.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex1-q6",
                  "numberLabel": "⑥",
                  "image": "/images/ch06/6c-ex1-6.png",
                  "canonicalAnswer": "ビールを飲[の]みます。",
                  "acceptedAnswers": [
                    "ビールを飲みます。",
                    "ビールを飲みます",
                    "ビールをのみます"
                  ],
                  "translationVi": "Uống bia.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex1-q7",
                  "numberLabel": "⑦",
                  "image": "/images/ch06/6c-ex1-7.png",
                  "canonicalAnswer": "おにぎりを食[た]べます。",
                  "acceptedAnswers": [
                    "おにぎりを食べます。",
                    "おにぎりを食べます",
                    "おにぎりをたべます"
                  ],
                  "translationVi": "Ăn cơm nắm.",
                  "translationSource": "assistant"
                }
              ]
            },
            {
              "id": "ch06-c-ex2",
              "titleJa": "練習❷",
              "type": "text_input",
              "instructionVi": "Dựa vào tranh và gợi ý dưới đây để đặt câu thích hợp.",
              "example": {
                "promptJa": "先週[せんしゅう]・買[か]います",
                "answerJa": "先週[せんしゅう]、靴[くつ]と スカートを 買[か]いました。"
              },
              "questions": [
                {
                  "id": "ch06-c-ex2-q1",
                  "numberLabel": "①",
                  "promptJa": "昨日[きのう]・飲[の]みます",
                  "image": "/images/ch06/6c-ex2-1.png",
                  "canonicalAnswer": "昨日[きのう]お酒[さけ]を飲[の]みました。",
                  "acceptedAnswers": [
                    "昨日お酒を飲みました。",
                    "昨日、お酒を飲みました。",
                    "昨日お酒を飲みました"
                  ],
                  "translationVi": "Hôm qua tôi đã uống rượu.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex2-q2",
                  "numberLabel": "②",
                  "promptJa": "今朝[けさ]・食[た]べます",
                  "image": "/images/ch06/6c-ex2-2.png",
                  "canonicalAnswer": "今朝[けさ]バインミーを食[た]べました。",
                  "acceptedAnswers": [
                    "今朝バインミーを食べました。",
                    "今朝、バインミーを食べました。",
                    "今朝バインミーを食べました"
                  ],
                  "translationVi": "Sáng nay tôi đã ăn bánh mì.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex2-q3",
                  "numberLabel": "③",
                  "promptJa": "毎日[まいにち]・見[み]ます",
                  "image": "/images/ch06/6c-ex2-3.png",
                  "canonicalAnswer": "毎日[まいにち]テレビを見[み]ます。",
                  "acceptedAnswers": [
                    "毎日テレビを見ます。",
                    "毎日、テレビを見ます。",
                    "毎日テレビを見ます"
                  ],
                  "translationVi": "Hàng ngày tôi xem tivi.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex2-q4",
                  "numberLabel": "④",
                  "promptJa": "昨日[きのう]の 夜[よる]・読[よ]みます",
                  "image": "/images/ch06/6c-ex2-4.png",
                  "canonicalAnswer": "昨日[きのう]の夜[よる]、雑誌[ざっし]を読[よ]みました。",
                  "acceptedAnswers": [
                    "昨日の夜、雑誌を読みました。",
                    "昨日の夜雑誌を読みました"
                  ],
                  "translationVi": "Tối hôm qua tôi đã đọc tạp chí.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex2-q5",
                  "numberLabel": "⑤",
                  "promptJa": "毎晩[まいばん]・聞[き]きます",
                  "image": "/images/ch06/6c-ex2-5.png",
                  "canonicalAnswer": "毎晩[まいばん]、日本語[にほんご]のCDを聞[き]きます。",
                  "acceptedAnswers": [
                    "毎晩、日本語のCDを聞きます。",
                    "毎晩日本語のCDを聞きます",
                    "毎晩、日本語のＣＤを聞きます"
                  ],
                  "translationVi": "Hàng tối tôi nghe CD tiếng Nhật.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex2-q6",
                  "numberLabel": "⑥",
                  "promptJa": "毎朝[まいあさ]・飲[の]みます",
                  "image": "/images/ch06/6c-ex2-6.png",
                  "canonicalAnswer": "毎朝[まいあさ]、コーヒーを飲[の]みます。",
                  "acceptedAnswers": [
                    "毎朝、コーヒーを飲みます。",
                    "毎朝コーヒーを飲みます",
                    "毎朝、紅茶を飲みます。"
                  ],
                  "translationVi": "Hàng sáng tôi uống cà phê.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex2-q7",
                  "numberLabel": "⑦",
                  "promptJa": "一昨日[おととい]・見[み]ます",
                  "image": "/images/ch06/6c-ex2-7.png",
                  "canonicalAnswer": "一昨日[おととい]、映画[えいが]を見[み]ました。",
                  "acceptedAnswers": [
                    "一昨日、映画を見ました。",
                    "一昨日映画を見ました"
                  ],
                  "translationVi": "Hôm kia tôi đã xem phim.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex2-q8",
                  "numberLabel": "⑧",
                  "promptJa": "今晩[こんばん]・食[た]べます",
                  "image": "/images/ch06/6c-ex2-8.png",
                  "canonicalAnswer": "今晩[こんばん]寿司[すし]とラーメンを食[た]べます。",
                  "acceptedAnswers": [
                    "今晩寿司とラーメンを食べます。",
                    "今晩、寿司とラーメンを食べます。",
                    "今晩ラーメンと寿司を食べます"
                  ],
                  "translationVi": "Tối nay tôi ăn sushi và mì ramen.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex2-q9",
                  "numberLabel": "⑨",
                  "promptJa": "昨日[きのう]・買[か]います",
                  "image": "/images/ch06/6c-ex2-9.png",
                  "canonicalAnswer": "昨日[きのう]卵[たまご]と魚[さかな]と肉[にく]を買[か]いました。",
                  "acceptedAnswers": [
                    "昨日卵と魚と肉を買いました。",
                    "昨日、卵と魚と肉を買いました。",
                    "昨日たまごと魚と肉を買いました"
                  ],
                  "translationVi": "Hôm qua tôi đã mua trứng, cá và thịt.",
                  "translationSource": "assistant"
                }
              ]
            },
            {
              "id": "ch06-c-ex3",
              "titleJa": "練習❸",
              "type": "open_note",
              "instructionVi": "Dựa vào gợi ý và tạo các đoạn hội thoại theo mẫu. (Trả lời tự do)",
              "example": {
                "promptJa": "1. 今朝[けさ]・何[なに]・食[た]べます ／ 2. 今晩[こんばん]・日本語[にほんご]・勉強[べんきょう]します",
                "answerJa": "1. A：今朝[けさ]、何[なに]を 食[た]べましたか。 B：パンを 食[た]べました。 ／ 2. A：今晩[こんばん]、日本語[にほんご]を 勉強[べんきょう]しますか。 B：いいえ、今晩[こんばん]は 勉強[べんきょう]しません。明日[あした]、勉強[べんきょう]します。"
              },
              "questions": [
                {
                  "id": "ch06-c-ex3-q1",
                  "numberLabel": "①",
                  "promptJa": "昨日[きのう]・テレビ・見[み]ます",
                  "canonicalAnswer": "A：昨日[きのう]、テレビを見[み]ましたか。 B：はい、見[み]ました。",
                  "acceptedAnswers": [
                    "A：昨日、テレビを見ましたか。 B：はい、見ました。"
                  ],
                  "translationVi": "A: Hôm qua bạn có xem tivi không? — B: (Gợi ý) Có, tôi có xem.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex3-q2",
                  "numberLabel": "②",
                  "promptJa": "昨日[きのう]・日本語[にほんご]・勉強[べんきょう]します",
                  "canonicalAnswer": "A：昨日[きのう]、日本語[にほんご]を勉強[べんきょう]しましたか。 B：いいえ、勉強[べんきょう]しませんでした。",
                  "acceptedAnswers": [
                    "A：昨日、日本語を勉強しましたか。 B：いいえ、勉強しませんでした。"
                  ],
                  "translationVi": "A: Hôm qua bạn có học tiếng Nhật không? — B: (Gợi ý) Không, tôi đã không học.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex3-q3",
                  "numberLabel": "③",
                  "promptJa": "いつも・何[なん]の 雑誌[ざっし]・読[よ]みます",
                  "canonicalAnswer": "A：いつも、何[なん]の雑誌[ざっし]を読[よ]みますか。 B：スポーツの雑誌[ざっし]を読[よ]みます。",
                  "acceptedAnswers": [
                    "A：いつも、何の雑誌を読みますか。 B：スポーツの雑誌を読みます。"
                  ],
                  "translationVi": "A: Bạn thường đọc tạp chí gì? — B: (Gợi ý) Tôi đọc tạp chí thể thao.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex3-q4",
                  "numberLabel": "④",
                  "promptJa": "毎晩[まいばん]・テレビ・見[み]ます",
                  "canonicalAnswer": "A：毎晩[まいばん]、テレビを見[み]ますか。 B：いいえ、毎晩[まいばん]見[み]ません。時々[ときどき]見[み]ます。",
                  "acceptedAnswers": [
                    "A：毎晩、テレビを見ますか。 B：いいえ、毎晩見ません。時々見ます。"
                  ],
                  "translationVi": "A: Tối nào bạn cũng xem tivi à? — B: (Gợi ý) Không, tối nào cũng xem thì không. Thỉnh thoảng tôi mới xem.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex3-q5",
                  "numberLabel": "⑤",
                  "promptJa": "今朝[けさ]・何[なに]・食[た]べます",
                  "canonicalAnswer": "A：今朝[けさ]、何[なに]を食[た]べましたか。 B：パンを食[た]べました。",
                  "acceptedAnswers": [
                    "A：今朝、何を食べましたか。 B：パンを食べました。"
                  ],
                  "translationVi": "A: Sáng nay bạn đã ăn gì? — B: (Gợi ý) Tôi đã ăn bánh mì.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex3-q6",
                  "numberLabel": "⑥",
                  "promptJa": "今晩[こんばん]・何[なに]・食[た]べます",
                  "canonicalAnswer": "A：今晩[こんばん]、何[なに]を食[た]べますか。 B：フォーを食[た]べます。",
                  "acceptedAnswers": [
                    "A：今晩、何を食べますか。 B：フォーを食べます。"
                  ],
                  "translationVi": "A: Tối nay bạn sẽ ăn gì? — B: (Gợi ý) Tôi sẽ ăn phở.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex3-q7",
                  "numberLabel": "⑦",
                  "promptJa": "いつも・コーヒー・飲[の]みます",
                  "canonicalAnswer": "A：いつも、コーヒーを飲[の]みますか。 B：はい、毎日[まいにち]、コーヒーを飲[の]みます。",
                  "acceptedAnswers": [
                    "A：いつも、コーヒーを飲みますか。 B：はい、毎日、コーヒーを飲みます。"
                  ],
                  "translationVi": "A: Bạn có thường uống cà phê không? — B: (Gợi ý) Có, hàng ngày tôi đều uống cà phê.",
                  "translationSource": "assistant"
                }
              ]
            }
          ]
        },
        {
          "id": "ch06-gp10",
          "number": "⑩",
          "pattern": "N（địa điểm）で V ／ (?) どこで Vか",
          "meaningVi": "V ở / tại N",
          "situationVi": "Tình huống 7: Tanaka tặng một món quà lưu niệm của Việt Nam cho Yamada.",
          "dialogueImage": "/images/ch06/6c-sit7.png",
          "dialogueImageAlt": "Tình huống 7: Tanaka tặng một món quà lưu niệm của Việt Nam cho Yamada.",
          "dialogueLines": [
            {
              "speaker": "Tanaka",
              "textJa": "山田[やまだ]さん、これ、どうぞ。ベトナム旅行[りょこう]の お土産[みやげ]です。",
              "translationVi": "Yamada ơi, tặng cậu cái này. Đây là quà lưu niệm chuyến du lịch Việt Nam."
            },
            {
              "speaker": "Yamada",
              "textJa": "あ、ありがとうございます。誰[だれ]と 行[い]きましたか。",
              "translationVi": "Ôi, cảm ơn anh nhiều. Anh đã đi cùng ai vậy?"
            },
            {
              "speaker": "Tanaka",
              "textJa": "家族[かぞく]と 行[い]きました。",
              "translationVi": "Tôi đi cùng gia đình."
            },
            {
              "speaker": "Yamada",
              "textJa": "わあ、かわいいですね。",
              "translationVi": "Oa, dễ thương quá nhỉ."
            },
            {
              "speaker": "Tanaka",
              "textJa": "はい、ダナンで 買[か]いました。",
              "translationVi": "Vâng, tôi đã mua ở Đà Nẵng đấy."
            }
          ],
          "audioId": "6-12",
          "explanationVi": [
            "Mẫu câu dùng để diễn tả hành động V xảy ra tại địa điểm N.",
            "「で」 là trợ từ đứng sau danh từ biểu thị địa điểm xảy ra hành động."
          ],
          "examples": [
            {
              "ja": "ベトナム料理[りょうり]の 店[みせ]で フォーを 食[た]べます。",
              "vi": "Tôi ăn phở ở quán ăn Việt Nam."
            },
            {
              "ja": "日本[にほん]で 富士山[ふじさん]を 見[み]ました。",
              "vi": "Tôi đã nhìn thấy núi Phú Sĩ ở Nhật Bản."
            },
            {
              "ja": "会社[かいしゃ]で テレビを 見[み]ます。",
              "vi": "Tôi xem tivi ở công ty."
            },
            {
              "ja": "いつも、どこで 朝[あさ]ご飯[はん]を 食[た]べますか。 → 家[いえ]で 食[た]べます。",
              "vi": "Bạn luôn ăn sáng ở đâu? → Tôi luôn ăn ở nhà."
            }
          ],
          "notesVi": [
            "Lưu ý phân biệt 「へ」「に」「で」:",
            "• 「へ」 biểu thị phương hướng và địa điểm di chuyển (có thể thay thế bởi 「に」).",
            "• 「に」 biểu thị địa điểm tồn tại của người, vật.",
            "• 「で」 biểu thị địa điểm xảy ra hành động."
          ],
          "exercises": [
            {
              "id": "ch06-c-ex4",
              "titleJa": "練習❹",
              "type": "text_input",
              "instructionVi": "Dựa vào tranh và gợi ý dưới đây để đặt câu thích hợp.",
              "example": {
                "promptJa": "家[いえ]",
                "answerJa": "家[いえ]で テレビを 見[み]ます。"
              },
              "questions": [
                {
                  "id": "ch06-c-ex4-q1",
                  "numberLabel": "①",
                  "promptJa": "スーパー",
                  "image": "/images/ch06/6c-ex4-1.png",
                  "canonicalAnswer": "スーパーで買[か]い物[もの]します。",
                  "acceptedAnswers": [
                    "スーパーで買い物します。",
                    "スーパーで買い物します",
                    "スーパーで買物します",
                    "スーパーで買い物をします"
                  ],
                  "translationVi": "Mua sắm ở siêu thị.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex4-q2",
                  "numberLabel": "②",
                  "promptJa": "図書館[としょかん]",
                  "image": "/images/ch06/6c-ex4-2.png",
                  "canonicalAnswer": "図書館[としょかん]で本[ほん]を読[よ]みます。",
                  "acceptedAnswers": [
                    "図書館で本を読みます。",
                    "図書館で本を読みます"
                  ],
                  "translationVi": "Đọc sách ở thư viện.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex4-q3",
                  "numberLabel": "③",
                  "promptJa": "店[みせ]",
                  "image": "/images/ch06/6c-ex4-3.png",
                  "canonicalAnswer": "店[みせ]でお酒[さけ]を飲[の]みます。",
                  "acceptedAnswers": [
                    "店でお酒を飲みます。",
                    "店でお酒を飲みます"
                  ],
                  "translationVi": "Uống rượu ở quán.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex4-q4",
                  "numberLabel": "④",
                  "promptJa": "部屋[へや]",
                  "image": "/images/ch06/6c-ex4-4.png",
                  "canonicalAnswer": "部屋[へや]で音楽[おんがく]を聞[き]きます。",
                  "acceptedAnswers": [
                    "部屋で音楽を聞きます。",
                    "部屋で音楽を聞きます"
                  ],
                  "translationVi": "Nghe nhạc ở trong phòng.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex4-q5",
                  "numberLabel": "⑤",
                  "promptJa": "会社[かいしゃ]",
                  "image": "/images/ch06/6c-ex4-5.png",
                  "canonicalAnswer": "会社[かいしゃ]でご飯[はん]を食[た]べます。",
                  "acceptedAnswers": [
                    "会社でご飯を食べます。",
                    "会社でご飯を食べます",
                    "会社で昼ご飯を食べます"
                  ],
                  "translationVi": "Ăn cơm ở công ty.",
                  "translationSource": "assistant"
                }
              ]
            },
            {
              "id": "ch06-c-ex5",
              "titleJa": "練習❺",
              "type": "open_note",
              "instructionVi": "Trả lời những câu hỏi dưới đây theo ý kiến cá nhân.",
              "example": {
                "promptJa": "いつも、どこで 朝[あさ]ご飯[はん]を 食[た]べますか。",
                "answerJa": "家[いえ]で 食[た]べます。"
              },
              "questions": [
                {
                  "id": "ch06-c-ex5-q1",
                  "numberLabel": "①",
                  "promptJa": "昨日[きのう]、どこで 昼[ひる]ご飯[はん]を 食[た]べましたか。",
                  "canonicalAnswer": "昨日[きのう]、友達[ともだち]の家[いえ]で昼[ひる]ご飯[はん]を食[た]べました。",
                  "acceptedAnswers": [
                    "昨日、友達の家で昼ご飯を食べました。"
                  ],
                  "translationVi": "Hôm qua bạn đã ăn trưa ở đâu? → (Gợi ý) Hôm qua tôi ăn trưa ở nhà bạn.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex5-q2",
                  "numberLabel": "②",
                  "promptJa": "いつも、どこで 日本語[にほんご]を 勉強[べんきょう]しますか。",
                  "canonicalAnswer": "いつも、うちで日本語[にほんご]を勉強[べんきょう]します。",
                  "acceptedAnswers": [
                    "いつも、うちで日本語を勉強します。"
                  ],
                  "translationVi": "Bạn thường học tiếng Nhật ở đâu? → (Gợi ý) Tôi luôn học tiếng Nhật ở nhà.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex5-q3",
                  "numberLabel": "③",
                  "promptJa": "いつも、どこで 服[ふく]を 買[か]いますか。",
                  "canonicalAnswer": "いつも、デパートで服[ふく]を買[か]います。",
                  "acceptedAnswers": [
                    "いつも、デパートで服を買います。"
                  ],
                  "translationVi": "Bạn thường mua quần áo ở đâu? → (Gợi ý) Tôi luôn mua quần áo ở trung tâm mua sắm.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex5-q4",
                  "numberLabel": "④",
                  "promptJa": "毎日[まいにち]、どこで 働[はたら]きますか。",
                  "canonicalAnswer": "毎日[まいにち]、カフェで働[はたら]きます。",
                  "acceptedAnswers": [
                    "毎日、カフェで働きます。"
                  ],
                  "translationVi": "Hàng ngày bạn làm việc ở đâu? → (Gợi ý) Hàng ngày tôi làm việc ở quán cà phê.",
                  "translationSource": "assistant"
                }
              ]
            }
          ]
        },
        {
          "id": "ch06-gp11",
          "number": "⑪",
          "pattern": "N と V ／ (?) 誰[だれ]と Vか",
          "meaningVi": "V cùng với N",
          "explanationVi": [
            "Mẫu câu được dùng để diễn tả việc thực hiện hành động V cùng với ai đó.",
            "「と」 là trợ từ đứng sau danh từ chỉ đối tượng cùng thực hiện hành động."
          ],
          "examples": [
            {
              "ja": "友達[ともだち]と お酒[さけ]を 飲[の]みます。",
              "vi": "Tôi uống rượu cùng bạn bè."
            },
            {
              "ja": "妹[いもうと]と 日本[にほん]に 来[き]ました。",
              "vi": "Tôi đã đến Nhật Bản cùng em gái."
            },
            {
              "ja": "今朝[けさ] 一人[ひとり]で 朝[あさ]ご飯[はん]を 食[た]べました。",
              "vi": "Sáng nay tôi đã ăn sáng một mình."
            }
          ],
          "notesVi": [
            "Lưu ý: Trong trường hợp muốn nói thực hiện hành động gì một mình, chúng ta sẽ dùng 「一人で (ひとりで)」 (không dùng と)."
          ],
          "exercises": [
            {
              "id": "ch06-c-ex6",
              "titleJa": "練習❻",
              "type": "text_input",
              "instructionVi": "Dựa vào gợi ý dưới đây để đặt câu thích hợp.",
              "example": {
                "promptJa": "毎朝[まいあさ]・友達[ともだち]・学校[がっこう]・行[い]きます",
                "answerJa": "毎朝[まいあさ]、友達[ともだち]と 学校[がっこう]へ / に 行[い]きます。"
              },
              "questions": [
                {
                  "id": "ch06-c-ex6-q1",
                  "numberLabel": "①",
                  "promptJa": "いつも・家族[かぞく]・晩[ばん]ご飯[はん]・食[た]べます",
                  "canonicalAnswer": "いつも家族[かぞく]と晩[ばん]ご飯[はん]を食[た]べます。",
                  "acceptedAnswers": [
                    "いつも家族と晩ご飯を食べます。",
                    "いつも、家族と晩ご飯を食べます。",
                    "いつも家族と晩ご飯を食べます"
                  ],
                  "translationVi": "Tôi luôn ăn tối cùng gia đình.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex6-q2",
                  "numberLabel": "②",
                  "promptJa": "一昨年[おととし]・家族[かぞく]・日本[にほん]・来[き]ます",
                  "canonicalAnswer": "一昨年[おととし]家族[かぞく]と日本[にほん]に来[き]ました。",
                  "acceptedAnswers": [
                    "一昨年家族と日本に来ました。",
                    "一昨年、家族と日本に来ました。",
                    "一昨年家族と日本へ来ました。"
                  ],
                  "translationVi": "Năm kia tôi đã đến Nhật cùng gia đình.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex6-q3",
                  "numberLabel": "③",
                  "promptJa": "毎日[まいにち]・一人[ひとり]で・図書館[としょかん]・勉強[べんきょう]します",
                  "canonicalAnswer": "毎日[まいにち]、一人[ひとり]で図書館[としょかん]で勉強[べんきょう]します。",
                  "acceptedAnswers": [
                    "毎日、一人で図書館で勉強します。",
                    "毎日一人で図書館で勉強します"
                  ],
                  "translationVi": "Hàng ngày tôi học một mình ở thư viện.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex6-q4",
                  "numberLabel": "④",
                  "promptJa": "昨日[きのう]・友達[ともだち]・映画[えいが]・見[み]ます",
                  "canonicalAnswer": "昨日[きのう]、友達[ともだち]と映画[えいが]を見[み]ました。",
                  "acceptedAnswers": [
                    "昨日、友達と映画を見ました。",
                    "昨日友達と映画を見ました"
                  ],
                  "translationVi": "Hôm qua tôi đã xem phim cùng bạn.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex6-q5",
                  "numberLabel": "⑤",
                  "promptJa": "先週[せんしゅう]・ナムさんたち・お酒[さけ]・飲[の]みます",
                  "canonicalAnswer": "先週[せんしゅう]、ナムさんたちとお酒[さけ]を飲[の]みました。",
                  "acceptedAnswers": [
                    "先週、ナムさんたちとお酒を飲みました。",
                    "先週ナムさんたちとお酒を飲みました"
                  ],
                  "translationVi": "Tuần trước tôi đã uống rượu cùng nhóm anh Nam.",
                  "translationSource": "assistant"
                }
              ]
            },
            {
              "id": "ch06-c-ex7",
              "titleJa": "練習❼",
              "type": "open_note",
              "instructionVi": "Trả lời những câu hỏi dưới đây theo ý kiến cá nhân.",
              "example": {
                "promptJa": "いつも、誰[だれ]と 晩[ばん]ご飯[はん]を 食[た]べますか。",
                "answerJa": "家族[かぞく]と 食[た]べます。"
              },
              "questions": [
                {
                  "id": "ch06-c-ex7-q1",
                  "numberLabel": "①",
                  "promptJa": "誰[だれ]と 映画[えいが]を 見[み]ますか。",
                  "canonicalAnswer": "恋人[こいびと]と映画[えいが]を見[み]ます。",
                  "acceptedAnswers": [
                    "恋人と映画を見ます。"
                  ],
                  "translationVi": "Bạn xem phim cùng với ai? → (Gợi ý) Tôi xem phim cùng người yêu.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex7-q2",
                  "numberLabel": "②",
                  "promptJa": "毎日[まいにち]、誰[だれ]と 昼[ひる]ご飯[はん]を 食[た]べますか。",
                  "canonicalAnswer": "毎日[まいにち]、家族[かぞく]と昼[ひる]ご飯[はん]を食[た]べます。",
                  "acceptedAnswers": [
                    "毎日、家族と昼ご飯を食べます。"
                  ],
                  "translationVi": "Hàng ngày bạn ăn trưa cùng ai? → (Gợi ý) Hàng ngày tôi ăn trưa cùng gia đình.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex7-q3",
                  "numberLabel": "③",
                  "promptJa": "いつも、誰[だれ]と 日本語[にほんご]を 勉強[べんきょう]しますか。",
                  "canonicalAnswer": "友達[ともだち]と日本語[にほんご]を勉強[べんきょう]します。",
                  "acceptedAnswers": [
                    "友達と日本語を勉強します。"
                  ],
                  "translationVi": "Bạn thường học tiếng Nhật cùng ai? → (Gợi ý) Tôi học tiếng Nhật cùng bạn.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex7-q4",
                  "numberLabel": "④",
                  "promptJa": "いつも、誰[だれ]と カラオケに 行[い]きますか。",
                  "canonicalAnswer": "会社[かいしゃ]の人[ひと]たちとカラオケに行[い]きます。",
                  "acceptedAnswers": [
                    "会社の人たちとカラオケに行きます。"
                  ],
                  "translationVi": "Bạn thường đi karaoke cùng ai? → (Gợi ý) Tôi đi karaoke cùng mọi người ở công ty.",
                  "translationSource": "assistant"
                }
              ]
            }
          ]
        },
        {
          "id": "ch06-gp12",
          "number": "⑫",
          "pattern": "N₁ とか N₂（とか）～ ／ N₁ や N₂（など）～",
          "meaningVi": "Nào là N₁, nào là N₂ / ví dụ như N₁, N₂...",
          "situationVi": "Tình huống 8: Tiếp tục câu chuyện trong tình huống 7.",
          "dialogueImage": "/images/ch06/6c-sit8.png",
          "dialogueImageAlt": "Tình huống 8: Tiếp tục câu chuyện trong tình huống 7.",
          "dialogueLines": [
            {
              "speaker": "Yamada",
              "textJa": "ダナンで おいしい ものを 食[た]べましたか。",
              "translationVi": "Anh có ăn món gì ngon ở Đà Nẵng không?"
            },
            {
              "speaker": "Tanaka",
              "textJa": "はい。フォーとか、コムガーとかを 食[た]べました。",
              "translationVi": "Có. Tôi đã ăn nào là phở, nào là cơm gà..."
            },
            {
              "speaker": "Yamada",
              "textJa": "バインミーも 食[た]べましたか。",
              "translationVi": "Anh có ăn bánh mì nữa không?"
            },
            {
              "speaker": "Tanaka",
              "textJa": "いいえ。バインミーは 食[た]べませんでした。",
              "translationVi": "Không. Bánh mì thì tôi đã không ăn."
            }
          ],
          "audioId": "6-13",
          "explanationVi": [
            "Mẫu câu được dùng khi muốn liệt kê từ 2 danh từ trở lên và lấy N₁, N₂ là các danh từ tiêu biểu làm đại diện.",
            "• 「とか」 thường được dùng trong văn nói và 「とか」 sau N₂ có thể lược bỏ.",
            "• 「や～など」 thường được dùng trong văn viết và 「など」 có thể lược bỏ."
          ],
          "examples": [
            {
              "ja": "東京[とうきょう]で 本[ほん]とか お菓子[かし]（とか）を 買[か]いました。",
              "vi": "Tôi đã mua sách, bánh kẹo... ở Tokyo."
            },
            {
              "ja": "家族[かぞく]と ハノイや ダナン（など）に 行[い]きます。",
              "vi": "Tôi sẽ đi Hà Nội, Đà Nẵng... cùng gia đình."
            }
          ],
          "notesVi": [
            "Lưu ý: Khi sử dụng cấu trúc này cần chú ý không tùy tiện kết hợp 「や」 với 「とか」 hay 「とか」 với 「など」:",
            "○ N₁ や N₂ など ｜ ○ N₁ とか N₂ とか",
            "× N₁ や N₂ とか ｜ × N₁ とか N₂ など"
          ],
          "exercises": [
            {
              "id": "ch06-c-ex8",
              "titleJa": "練習❽",
              "type": "text_input",
              "instructionVi": "Dựa vào tranh và gợi ý dưới đây để đặt câu thích hợp.",
              "example": {
                "promptJa": "ハノイ・ホーチミン・行[い]きます",
                "answerJa": "ハノイとか ホーチミン（とか）に 行[い]きました。 / ハノイや ホーチミン（など）に 行[い]きました。"
              },
              "questions": [
                {
                  "id": "ch06-c-ex8-q1",
                  "numberLabel": "①",
                  "promptJa": "ベトナム・食[た]べます",
                  "image": "/images/ch06/6c-ex8-1.png",
                  "canonicalAnswer": "ベトナムでフォーとか、バインミーとかを食[た]べました。",
                  "acceptedAnswers": [
                    "ベトナムでフォーとか、バインミーとかを食べました。",
                    "ベトナムでフォーや、バインミーなどを食べました。",
                    "ベトナムでフォーとかバインミーを食べました。",
                    "ベトナムでフォーやバインミーなどを食べました"
                  ],
                  "translationVi": "Ở Việt Nam tôi đã ăn nào là phở, bánh mì...",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex8-q2",
                  "numberLabel": "②",
                  "promptJa": "デパート・買[か]います",
                  "image": "/images/ch06/6c-ex8-2.png",
                  "canonicalAnswer": "デパートでスカートとか、靴[くつ]とかを買[か]いました。",
                  "acceptedAnswers": [
                    "デパートでスカートとか、靴とかを買いました。",
                    "デパートでスカートや、靴などを買いました。",
                    "デパートでスカートとか靴を買いました。",
                    "デパートでスカートや靴などを買いました"
                  ],
                  "translationVi": "Ở trung tâm mua sắm tôi đã mua chân váy, giày...",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex8-q3",
                  "numberLabel": "③",
                  "promptJa": "東京[とうきょう]・大阪[おおさか]・行[い]きます",
                  "image": "/images/ch06/6c-ex8-3.png",
                  "canonicalAnswer": "東京[とうきょう]とか、大阪[おおさか]とかに行[い]きました。",
                  "acceptedAnswers": [
                    "東京とか、大阪とかに行きました。",
                    "東京や、大阪などに行きました。",
                    "東京とか大阪に行きました。",
                    "東京や大阪などに行きました"
                  ],
                  "translationVi": "Tôi đã đi Tokyo, Osaka...",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex8-q4",
                  "numberLabel": "④",
                  "promptJa": "部屋[へや]・あります",
                  "image": "/images/ch06/6c-ex8-4.png",
                  "canonicalAnswer": "部屋[へや]に時計[とけい]とか、机[つくえ]とかがあります。",
                  "acceptedAnswers": [
                    "部屋に時計とか、机とかがあります。",
                    "部屋に時計や、机などがあります。",
                    "部屋に時計とか机があります。",
                    "部屋に時計や机などがあります"
                  ],
                  "translationVi": "Trong phòng có đồng hồ, bàn học...",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex8-q5",
                  "numberLabel": "⑤",
                  "promptJa": "図書館[としょかん]・あります",
                  "image": "/images/ch06/6c-ex8-5.png",
                  "canonicalAnswer": "図書館[としょかん]にベトナム語[ご]の本[ほん]とか、日本語[にほんご]の本[ほん]とかがあります。",
                  "acceptedAnswers": [
                    "図書館にベトナム語の本とか、日本語の本とかがあります。",
                    "図書館にベトナム語の本や、日本語の本などがあります。",
                    "図書館にベトナム語の本や日本語の本などがあります"
                  ],
                  "translationVi": "Ở thư viện có sách tiếng Việt, sách tiếng Nhật...",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex8-q6",
                  "numberLabel": "⑥",
                  "promptJa": "店[みせ]・兄[あに]・飲[の]みます",
                  "image": "/images/ch06/6c-ex8-6.png",
                  "canonicalAnswer": "店[みせ]で兄[あに]とお酒[さけ]とか、ビールとかを飲[の]みました。",
                  "acceptedAnswers": [
                    "店で兄とお酒とか、ビールとかを飲みました。",
                    "店で兄とお酒や、ビールなどを飲みました。",
                    "店で兄とお酒やビールなどを飲みました"
                  ],
                  "translationVi": "Ở quán tôi đã uống rượu, bia... cùng anh trai.",
                  "translationSource": "assistant"
                }
              ]
            },
            {
              "id": "ch06-c-ex9",
              "titleJa": "練習❾",
              "type": "open_note",
              "instructionVi": "Dựa vào gợi ý và hội thoại theo mẫu dưới đây.",
              "example": {
                "promptJa": "1. いつも・誰[だれ]・晩[ばん]ご飯[はん]・食[た]べます ／ 2. 昨日[きのう]・何[なに]・買[か]います",
                "answerJa": "1. A：いつも、誰[だれ]と 晩[ばん]ご飯[はん]を 食[た]べますか。 B：家族[かぞく]とか 友達[ともだち]と 食[た]べます。 ／ 2. A：昨日[きのう]、何[なに]を 買[か]いましたか。 B：パンや たまごを 買[か]いました。"
              },
              "questions": [
                {
                  "id": "ch06-c-ex9-q1",
                  "numberLabel": "①",
                  "promptJa": "今年[ことし]の お正月[しょうがつ]・どこ・行[い]きます",
                  "canonicalAnswer": "A：今年[ことし]のお正月[しょうがつ]、どこに行[い]きましたか。 B：サパとかハジャンに行[い]きました。",
                  "acceptedAnswers": [
                    "A：今年のお正月、どこに行きましたか。 B：サパとかハジャンに行きました。"
                  ],
                  "translationVi": "A: Tết Dương lịch năm nay bạn đã đi đâu? — B: (Gợi ý) Tôi đã đi Sapa, Hà Giang...",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex9-q2",
                  "numberLabel": "②",
                  "promptJa": "いつも・どこ・昼[ひる]ご飯[はん]・食[た]べます",
                  "canonicalAnswer": "A：いつもどこで昼[ひる]ご飯[はん]を食[た]べますか。 B：会社[かいしゃ]の食堂[しょくどう]や会社[かいしゃ]の近[ちか]くで食[た]べます。",
                  "acceptedAnswers": [
                    "A：いつもどこで昼ご飯を食べますか。 B：会社の食堂や会社の近くで食べます。"
                  ],
                  "translationVi": "A: Bạn thường ăn trưa ở đâu? — B: (Gợi ý) Tôi ăn ở nhà ăn công ty hoặc gần công ty.",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex9-q3",
                  "numberLabel": "③",
                  "promptJa": "いつも・どんな音楽[おんがく]・聞[き]きます",
                  "canonicalAnswer": "A：いつもどんな音楽[おんがく]を聞[き]きますか。 B：ベトナムや中国[ちゅうごく]の音楽[おんがく]を聞[き]きます。",
                  "acceptedAnswers": [
                    "A：いつもどんな音楽を聞きますか。 B：ベトナムや中国の音楽を聞きます。"
                  ],
                  "translationVi": "A: Bạn thường nghe thể loại nhạc nào? — B: (Gợi ý) Tôi nghe nhạc Việt Nam, Trung Quốc...",
                  "translationSource": "assistant"
                },
                {
                  "id": "ch06-c-ex9-q4",
                  "numberLabel": "④",
                  "promptJa": "今晩[こんばん]・何[なに]・食[た]べます",
                  "canonicalAnswer": "A：今晩[こんばん]、何[なに]を食[た]べますか。 B：たまごとか野菜[やさい]を食[た]べます。",
                  "acceptedAnswers": [
                    "A：今晩、何を食べますか。 B：たまごとか野菜を食べます。"
                  ],
                  "translationVi": "A: Tối nay bạn sẽ ăn gì? — B: (Gợi ý) Tôi sẽ ăn trứng, rau...",
                  "translationSource": "assistant"
                }
              ]
            }
          ]
        }
      ],
      "supplements": [
        {
          "id": "ch06-c-supp1",
          "titleJa": "補足",
          "titleVi": "補足 — Trợ từ 「は」 (nhấn mạnh tương phản)",
          "paragraphsVi": [
            "• Trợ từ 「は」 biểu thị rằng thành phần trước 「は」 khác với những đối tượng khác.",
            "• 「は」 có thể đứng sau các trợ từ khác như 「と」「で」「に」 → 「とは」「では」「には」.",
            "• 「は」 có thể thay thế cho 「を」 và 「が」.",
            "• Cách sử dụng này của trợ từ 「は」 khá khó, vì vậy ở thời điểm này các bạn chưa thể vận dụng thành thạo cũng không sao. Chúng ta chỉ cần nhớ đại khái rằng: 「は」 sẽ theo sau một danh từ mà có tính chất, đặc điểm khác so với những đối tượng khác đang được đề cập đến."
          ],
          "items": [
            {
              "contentJa": "バインミーは 食[た]べませんでした。",
              "contentVi": "Tôi đã không ăn bánh mì. (Nhấn mạnh rằng \"những đồ ăn khác đã ăn rồi nhưng bánh mì thì đã không ăn.\")"
            },
            {
              "contentJa": "家族[かぞく]と → 家族[かぞく]とは（行[い]きません）",
              "contentVi": "Không đi cùng gia đình."
            },
            {
              "contentJa": "日本[にほん]で → 日本[にほん]では（買[か]いません）",
              "contentVi": "Không mua ở Nhật Bản."
            },
            {
              "contentJa": "ベトナムに → ベトナムには（ありません）",
              "contentVi": "Không có ở Việt Nam."
            },
            {
              "contentJa": "ケーキを → ケーキは（食[た]べません）",
              "contentVi": "Bánh ngọt thì không ăn."
            },
            {
              "contentJa": "田中[たなか]さんが → 田中[たなか]さんは（いません）",
              "contentVi": "Anh Tanaka thì không có ở đây."
            },
            {
              "contentJa": "フォーを 食[た]べました。コムガーも 食[た]べました。でも、バインミーは 食[た]べませんでした。",
              "contentVi": "Tôi đã ăn phở. Tôi cũng đã ăn cơm gà. Nhưng bánh mì thì tôi đã không ăn."
            },
            {
              "contentJa": "ナムさんと 行[い]きます。でも、マイさんとは 行[い]きません。",
              "contentVi": "Tôi đi cùng anh Nam. Nhưng chị Mai thì tôi không hề đi cùng."
            },
            {
              "contentJa": "ベトナムでは フォーを 食[た]べますが、日本[にほん]では 食[た]べません。",
              "contentVi": "Ở Việt Nam thì tôi sẽ ăn phở, chứ ở Nhật thì tôi sẽ không ăn."
            }
          ]
        }
      ],
      "basicExercises": [
        {
          "id": "ch06-c-bp1",
          "titleJa": "基本練習 練習❶",
          "type": "matching",
          "instructionVi": "Nối các câu tiếng Việt có nghĩa tương ứng với câu tiếng Nhật dưới đây.",
          "questions": [
            {
              "id": "ch06-c-bp1-q1",
              "numberLabel": "①–⑤",
              "matchingPairs": [
                {
                  "id": "ch06-c-bp1-p1",
                  "leftJa": "① 2時[じ]まで テレビを 見[み]ました。",
                  "rightId": "A",
                  "rightJa": "Tôi đã xem tivi đến 2 giờ."
                },
                {
                  "id": "ch06-c-bp1-p2",
                  "leftJa": "② ビールは 飲[の]みませんでした。",
                  "rightId": "E",
                  "rightJa": "Bia thì tôi (đã) không uống."
                },
                {
                  "id": "ch06-c-bp1-p3",
                  "leftJa": "③ 誰[だれ]と 映画[えいが]を 見[み]ましたか。",
                  "rightId": "B",
                  "rightJa": "Bạn đã xem phim cùng với ai?"
                },
                {
                  "id": "ch06-c-bp1-p4",
                  "leftJa": "④ 新宿[しんじゅく]で 靴[くつ]を 買[か]いました。",
                  "rightId": "C",
                  "rightJa": "Tôi đã mua giày ở Shinjuku."
                },
                {
                  "id": "ch06-c-bp1-p5",
                  "leftJa": "⑤ ハノイとか ホーチミンとかに 行[い]きました。",
                  "rightId": "D",
                  "rightJa": "Tôi đã đi tới Hà Nội, Tp. Hồ Chí Minh,..."
                }
              ],
              "canonicalAnswer": "①-A, ②-E, ③-B, ④-C, ⑤-D",
              "acceptedAnswers": [
                "①-A, ②-E, ③-B, ④-C, ⑤-D"
              ],
              "translationVi": "① A: Tôi đã xem tivi đến 2 giờ. / ② E: Bia thì tôi (đã) không uống. / ③ B: Bạn đã xem phim cùng với ai? / ④ C: Tôi đã mua giày ở Shinjuku. / ⑤ D: Tôi đã đi tới Hà Nội, Tp. Hồ Chí Minh,...",
              "translationSource": "book"
            }
          ]
        },
        {
          "id": "ch06-c-bp2",
          "titleJa": "基本練習 練習❷",
          "type": "multiple_choice",
          "instructionVi": "Nghe và chọn câu tiếng Nhật có nghĩa tương ứng với câu tiếng Việt dưới đây.",
          "audioId": "6-14",
          "questions": [
            {
              "id": "ch06-c-bp2-q1",
              "numberLabel": "①",
              "promptVi": "Bạn đã xem tivi đến mấy giờ?",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "A",
              "acceptedAnswers": [
                "A"
              ],
              "translationVi": "A: 何時までテレビを見ましたか。(Bạn đã xem tivi đến mấy giờ?) / B: 3時までテレビを見ました。",
              "translationSource": "book"
            },
            {
              "id": "ch06-c-bp2-q2",
              "numberLabel": "②",
              "promptVi": "Tôi đã nghe nhạc ở nhà.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "B",
              "acceptedAnswers": [
                "B"
              ],
              "translationVi": "A: どこで音楽を聞きましたか。 / B: 家で音楽を聞きました。(Tôi đã nghe nhạc ở nhà.)",
              "translationSource": "book"
            },
            {
              "id": "ch06-c-bp2-q3",
              "numberLabel": "③",
              "promptVi": "Tôi đã đi cùng với gia đình.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "B",
              "acceptedAnswers": [
                "B"
              ],
              "translationVi": "A: 誰と行きましたか。 / B: 家族と行きました。(Tôi đã đi cùng với gia đình.)",
              "translationSource": "book"
            },
            {
              "id": "ch06-c-bp2-q4",
              "numberLabel": "④",
              "promptVi": "Tôi đã ăn những món ngon ở Hakone.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "A",
              "acceptedAnswers": [
                "A"
              ],
              "translationVi": "A: 箱根でおいしいものを食べました。(Tôi đã ăn những món ngon ở Hakone.) / B: 箱根でおいしいものを食べましたか。",
              "translationSource": "book"
            },
            {
              "id": "ch06-c-bp2-q5",
              "numberLabel": "⑤",
              "promptVi": "Bánh mì thì tôi (đã) không ăn.",
              "options": [
                {
                  "id": "A",
                  "label": "A"
                },
                {
                  "id": "B",
                  "label": "B"
                }
              ],
              "canonicalAnswer": "B",
              "acceptedAnswers": [
                "B"
              ],
              "translationVi": "A: パンを食べました。 / B: パンは食べませんでした。(Bánh mì thì tôi đã không ăn.)",
              "translationSource": "book"
            }
          ]
        },
        {
          "id": "ch06-c-bp3",
          "titleJa": "基本練習 練習❸",
          "type": "text_input",
          "instructionVi": "Sắp xếp các từ dưới đây thành các câu tiếng Nhật hoàn chỉnh. (Các câu đều có từ dư thừa)",
          "questions": [
            {
              "id": "ch06-c-bp3-q1",
              "numberLabel": "①",
              "promptJa": "7時[じ] / 食[た]べます / 毎朝[まいあさ] / 朝[あさ]ごはん / に / で / を",
              "canonicalAnswer": "毎朝[まいあさ]7時[しちじ]に朝[あさ]ご飯[はん]を食[た]べます。",
              "acceptedAnswers": [
                "毎朝7時に朝ご飯を食べます。",
                "毎朝7時に朝ごはんを食べます。",
                "毎朝7時に朝ご飯を食べます"
              ],
              "translationVi": "Hàng sáng tôi ăn sáng lúc 7 giờ.",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-c-bp3-q2",
              "numberLabel": "②",
              "promptJa": "一人[ひとり]で / 箱根[はこね] / 行[い]きます / 日曜日[にちようび] / を / へ / に",
              "canonicalAnswer": "日曜日[にちようび]に一人[ひとり]で箱根[はこね]へ行[い]きます。",
              "acceptedAnswers": [
                "日曜日に一人で箱根へ行きます。",
                "一人で日曜日に箱根へ行きます。",
                "日曜日に一人で箱根へ行きます"
              ],
              "translationVi": "Chủ nhật tôi sẽ đi Hakone một mình.",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-c-bp3-q3",
              "numberLabel": "③",
              "promptJa": "一人[ひとり]で / サッカー / 10時[じ] / 試合[しあい] / 見[み]ました / を / まで / の / と",
              "canonicalAnswer": "10時[じゅうじ]まで一人[ひとり]でサッカーの試合[しあい]を見[み]ました。",
              "acceptedAnswers": [
                "10時まで一人でサッカーの試合を見ました。",
                "一人で10時までサッカーの試合を見ました。",
                "10時まで一人でサッカーの試合を見ました"
              ],
              "translationVi": "Tôi đã xem trận bóng đá một mình đến 10 giờ.",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-c-bp3-q4",
              "numberLabel": "④",
              "promptJa": "行[い]きました / 去年[きょねん] / 富士山[ふじさん] / 会社[かいしゃ]の 人[ひと]たち / と / へ / で",
              "canonicalAnswer": "去年[きょねん]会社[かいしゃ]の人[ひと]たちと富士山[ふじさん]へ行[い]きました。",
              "acceptedAnswers": [
                "去年会社の人たちと富士山へ行きました。",
                "会社の人たちと去年富士山へ行きました。",
                "去年会社の人たちと富士山へ行きました"
              ],
              "translationVi": "Năm ngoái tôi đã đi núi Phú Sĩ cùng mọi người ở công ty.",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-c-bp3-q5",
              "numberLabel": "⑤",
              "promptJa": "チョコレート / パン / 買[か]いました / スーパー / で / に / を / と",
              "canonicalAnswer": "スーパーでチョコレートとパンを買[か]いました。",
              "acceptedAnswers": [
                "スーパーでチョコレートとパンを買いました。",
                "スーパーでパンとチョコレートを買いました。",
                "スーパーでチョコレートとパンを買いました"
              ],
              "translationVi": "Tôi đã mua sô-cô-la và bánh mì ở siêu thị.",
              "translationSource": "assistant"
            },
            {
              "id": "ch06-c-bp3-q6",
              "numberLabel": "⑥",
              "promptJa": "食[た]べました / ハノイ / フォー / バインミー / を / や / が / など / で",
              "canonicalAnswer": "ハノイでフォーやバインミーなどを食[た]べました。",
              "acceptedAnswers": [
                "ハノイでフォーやバインミーなどを食べました。",
                "ハノイでバインミーやフォーなどを食べました。",
                "ハノイでフォーやバインミーなどを食べました"
              ],
              "translationVi": "Ở Hà Nội tôi đã ăn phở, bánh mì...",
              "translationSource": "assistant"
            }
          ]
        }
      ]
    }
  ],
  "kanji": {
    "id": "ch06-kanji",
    "titleJa": "漢字",
    "titleVi": "Chữ Hán",
    "groups": [
      {
        "groupCode": "6.1",
        "titleVi": "金 銀 行",
        "entries": [
          {
            "id": "ch06-k-kin",
            "char": "金",
            "hanViet": "KIM",
            "meaningVi": "tiền, vàng, kim loại",
            "kun": [
              "かね",
              "かな"
            ],
            "on": [
              "キン",
              "コン"
            ],
            "strokeOrderImage": "/images/ch06/kanji-kin.png",
            "strokeCount": 8,
            "examples": [
              {
                "wordJa": "お金[かね]",
                "reading": "おかね",
                "meaningVi": "Tiền"
              },
              {
                "wordJa": "金曜日[きんようび]",
                "reading": "きんようび",
                "meaningVi": "Thứ Sáu"
              },
              {
                "wordJa": "貯金[ちょきん]します",
                "reading": "ちょきんします",
                "meaningVi": "Tiết kiệm tiền"
              },
              {
                "wordJa": "金額[きんがく]",
                "reading": "きんがく",
                "meaningVi": "Khoản tiền"
              },
              {
                "wordJa": "現金[げんきん]",
                "reading": "げんきん",
                "meaningVi": "Tiền mặt"
              }
            ]
          },
          {
            "id": "ch06-k-gin",
            "char": "銀",
            "hanViet": "NGÂN",
            "meaningVi": "bạc, ngân hàng",
            "kun": [
              "---"
            ],
            "on": [
              "ギン"
            ],
            "strokeOrderImage": "/images/ch06/kanji-gin.png",
            "strokeCount": 14,
            "examples": [
              {
                "wordJa": "銀行[ぎんこう]",
                "reading": "ぎんこう",
                "meaningVi": "Ngân hàng"
              }
            ]
          },
          {
            "id": "ch06-k-ikou",
            "char": "行",
            "hanViet": "HÀNH",
            "meaningVi": "đi, tiến hành",
            "kun": [
              "い・く",
              "ゆ・く",
              "おこな・う"
            ],
            "on": [
              "コウ",
              "ギョウ"
            ],
            "strokeOrderImage": "/images/ch06/kanji-ikou.png",
            "strokeCount": 6,
            "examples": [
              {
                "wordJa": "行[い]きます",
                "reading": "いきます",
                "meaningVi": "Đi"
              },
              {
                "wordJa": "行[おこな]います",
                "reading": "おこないます",
                "meaningVi": "Tiến hành, tổ chức"
              }
            ]
          }
        ]
      },
      {
        "groupCode": "6.2",
        "titleVi": "半 米 来",
        "entries": [
          {
            "id": "ch06-k-han",
            "char": "半",
            "hanViet": "BÁN",
            "meaningVi": "một nửa, rưỡi",
            "kun": [
              "なか・ば"
            ],
            "on": [
              "ハン"
            ],
            "strokeOrderImage": "/images/ch06/kanji-han.png",
            "strokeCount": 5,
            "examples": [
              {
                "wordJa": "半分[はんぶん]",
                "reading": "はんぶん",
                "meaningVi": "Một nửa, nửa phần"
              },
              {
                "wordJa": "半年[はんとし]",
                "reading": "はんとし",
                "meaningVi": "Nửa năm"
              }
            ]
          },
          {
            "id": "ch06-k-kome",
            "char": "米",
            "hanViet": "MỄ",
            "meaningVi": "gạo",
            "kun": [
              "こめ"
            ],
            "on": [
              "マイ",
              "ベイ"
            ],
            "strokeOrderImage": "/images/ch06/kanji-kome.png",
            "strokeCount": 6,
            "examples": [
              {
                "wordJa": "米[こめ]",
                "reading": "こめ",
                "meaningVi": "Gạo"
              }
            ]
          },
          {
            "id": "ch06-k-kuru",
            "char": "来",
            "hanViet": "LAI",
            "meaningVi": "đến, tới, sau",
            "kun": [
              "く・る",
              "きた・す"
            ],
            "on": [
              "ライ"
            ],
            "strokeOrderImage": "/images/ch06/kanji-kuru.png",
            "strokeCount": 7,
            "examples": [
              {
                "wordJa": "持[も]って来[き]ます",
                "reading": "もってきます",
                "meaningVi": "Mang đến"
              },
              {
                "wordJa": "来週[らいしゅう]",
                "reading": "らいしゅう",
                "meaningVi": "Tuần sau"
              },
              {
                "wordJa": "来年[らいねん]",
                "reading": "らいねん",
                "meaningVi": "Năm sau"
              },
              {
                "wordJa": "再来月[さらいげつ]",
                "reading": "さらいげつ",
                "meaningVi": "Tháng sau nữa"
              },
              {
                "wordJa": "将来[しょうらい]",
                "reading": "しょうらい",
                "meaningVi": "Tương lai"
              }
            ]
          }
        ]
      },
      {
        "groupCode": "6.3",
        "titleVi": "前 帰",
        "entries": [
          {
            "id": "ch06-k-mae",
            "char": "前",
            "hanViet": "TIỀN",
            "meaningVi": "phía trước, trước",
            "kun": [
              "まえ"
            ],
            "on": [
              "ゼン"
            ],
            "strokeOrderImage": "/images/ch06/kanji-mae.png",
            "strokeCount": 9,
            "examples": [
              {
                "wordJa": "前[まえ]",
                "reading": "まえ",
                "meaningVi": "Phía trước"
              },
              {
                "wordJa": "名前[なまえ]",
                "reading": "なまえ",
                "meaningVi": "Tên"
              },
              {
                "wordJa": "駅前[えきまえ]",
                "reading": "えきまえ",
                "meaningVi": "Trước nhà ga"
              },
              {
                "wordJa": "午前[ごぜん]",
                "reading": "ごぜん",
                "meaningVi": "Sáng (trước 12h)"
              }
            ]
          },
          {
            "id": "ch06-k-kaeru",
            "char": "帰",
            "hanViet": "QUY",
            "meaningVi": "về, trở về",
            "kun": [
              "かえ・る"
            ],
            "on": [
              "キ"
            ],
            "strokeOrderImage": "/images/ch06/kanji-kaeru.png",
            "strokeCount": 10,
            "examples": [
              {
                "wordJa": "帰[かえ]ります",
                "reading": "かえります",
                "meaningVi": "Về, trở về (nhà)"
              },
              {
                "wordJa": "お帰[かえ]りなさい",
                "reading": "おかえりなさい",
                "meaningVi": "Mừng bạn trở về"
              },
              {
                "wordJa": "帰国[きこく]",
                "reading": "きこく",
                "meaningVi": "Về nước"
              }
            ]
          }
        ]
      },
      {
        "groupCode": "6.4",
        "titleVi": "良 食 飲 飯",
        "entries": [
          {
            "id": "ch06-k-yoi",
            "char": "良",
            "hanViet": "LƯƠNG",
            "meaningVi": "tốt",
            "kun": [
              "よ・い"
            ],
            "on": [
              "リョウ"
            ],
            "strokeOrderImage": "/images/ch06/kanji-yoi.png",
            "strokeCount": 7,
            "examples": [
              {
                "wordJa": "良[よ]い",
                "reading": "よい",
                "meaningVi": "Tốt"
              }
            ]
          },
          {
            "id": "ch06-k-shoku",
            "char": "食",
            "hanViet": "THỰC",
            "meaningVi": "ăn, thực phẩm",
            "kun": [
              "た・べる",
              "く・う"
            ],
            "on": [
              "ショク",
              "ジキ"
            ],
            "strokeOrderImage": "/images/ch06/kanji-shoku.png",
            "strokeCount": 9,
            "examples": [
              {
                "wordJa": "食[た]べます",
                "reading": "たべます",
                "meaningVi": "Ăn"
              },
              {
                "wordJa": "食[た]べ物[もの]",
                "reading": "たべもの",
                "meaningVi": "Đồ ăn"
              },
              {
                "wordJa": "食事[しょくじ]",
                "reading": "しょくじ",
                "meaningVi": "Bữa ăn"
              },
              {
                "wordJa": "和食[わしょく]",
                "reading": "わしょく",
                "meaningVi": "Đồ ăn kiểu Nhật"
              }
            ]
          },
          {
            "id": "ch06-k-nomu",
            "char": "飲",
            "hanViet": "ẨM",
            "meaningVi": "uống",
            "kun": [
              "の・む"
            ],
            "on": [
              "イン"
            ],
            "strokeOrderImage": "/images/ch06/kanji-nomu.png",
            "strokeCount": 12,
            "examples": [
              {
                "wordJa": "飲[の]みます",
                "reading": "のみます",
                "meaningVi": "Uống"
              },
              {
                "wordJa": "飲[の]み物[もの]",
                "reading": "のみもの",
                "meaningVi": "Đồ uống"
              }
            ]
          },
          {
            "id": "ch06-k-han2",
            "char": "飯",
            "hanViet": "PHẠN",
            "meaningVi": "cơm, bữa ăn",
            "kun": [
              "めし"
            ],
            "on": [
              "ハン"
            ],
            "strokeOrderImage": "/images/ch06/kanji-han2.png",
            "strokeCount": 12,
            "examples": [
              {
                "wordJa": "朝[あさ]ご飯[はん]",
                "reading": "あさごはん",
                "meaningVi": "Bữa sáng"
              },
              {
                "wordJa": "昼[ひる]ご飯[はん]",
                "reading": "ひるごはん",
                "meaningVi": "Bữa trưa"
              },
              {
                "wordJa": "晩[ばん]ご飯[はん]",
                "reading": "ばんごはん",
                "meaningVi": "Bữa tối"
              }
            ]
          }
        ]
      }
    ]
  },
  "reading": {
    "id": "ch06-reading",
    "titleJa": "読む練習",
    "titleVi": "Đọc hiểu",
    "passages": [
      {
        "id": "ch06-read-1",
        "titleJa": "読む練習❶",
        "titleVi": "Hãy chọn đáp án phù hợp để hoàn thành các đoạn hội thoại ngắn dưới đây.",
        "paragraphsJa": [],
        "exercises": [
          {
            "id": "ch06-read1-ex",
            "titleJa": "読む練習❶",
            "titleVi": "Hoàn thành hội thoại ngắn",
            "type": "multiple_choice",
            "instructionVi": "Chọn câu trả lời phù hợp nhất (a, b hoặc c).",
            "questions": [
              {
                "id": "ch06-read1-q1",
                "numberLabel": "①",
                "promptJa": "昨日[きのう]は 何時[なんじ]に 寝[ね]ましたか。",
                "promptVi": "Hôm qua bạn đã ngủ lúc mấy giờ?",
                "options": [
                  {
                    "id": "a",
                    "label": "a) 10時間[じかん]くらい 寝[ね]ました。",
                    "subLabelVi": "Tôi đã ngủ khoảng 10 tiếng."
                  },
                  {
                    "id": "b",
                    "label": "b) 12時[じ]に 寝[ね]ました。",
                    "subLabelVi": "Tôi đã ngủ lúc 12 giờ."
                  },
                  {
                    "id": "c",
                    "label": "c) 2時[じ]まで 寝[ね]ました。",
                    "subLabelVi": "Tôi đã ngủ đến 2 giờ."
                  }
                ],
                "canonicalAnswer": "b",
                "acceptedAnswers": [
                  "b",
                  "B"
                ],
                "translationVi": "b) Tôi đã ngủ lúc 12 giờ.",
                "translationSource": "book",
                "explanationVi": "★ câu a và c không phù hợp logic câu hỏi."
              },
              {
                "id": "ch06-read1-q2",
                "numberLabel": "②",
                "promptJa": "その 本[ほん]は どこで 買[か]いましたか。",
                "promptVi": "Quyển sách đó bạn đã mua ở đâu?",
                "options": [
                  {
                    "id": "a",
                    "label": "a) 駅[えき]の 本屋[ほんや]です。",
                    "subLabelVi": "Ở hiệu sách trong nhà ga."
                  },
                  {
                    "id": "b",
                    "label": "b) 昨日[きのう] 買[か]いました。",
                    "subLabelVi": "Tôi mua hôm qua."
                  },
                  {
                    "id": "c",
                    "label": "c) これ、どうぞ。",
                    "subLabelVi": "Cái này, xin mời anh/chị ạ."
                  }
                ],
                "canonicalAnswer": "a",
                "acceptedAnswers": [
                  "a",
                  "A"
                ],
                "translationVi": "a) Ở hiệu sách trong nhà ga.",
                "translationSource": "book",
                "explanationVi": "★ câu b và c không phù hợp logic câu hỏi."
              },
              {
                "id": "ch06-read1-q3",
                "numberLabel": "③",
                "promptJa": "ゴールデンウィークは どこに 行[い]きましたか。",
                "promptVi": "Tuần lễ Vàng vừa qua bạn đã đi đâu?",
                "options": [
                  {
                    "id": "a",
                    "label": "a) 4月[がつ]29日[にち]から 5月[がつ]3日[みっか]まででした。",
                    "subLabelVi": "Từ ngày 29 tháng 4 đến ngày 3 tháng 5."
                  },
                  {
                    "id": "b",
                    "label": "b) 毎年[まいとし] 国[くに]に 帰[かえ]ります。",
                    "subLabelVi": "Hàng năm tôi đều về nước."
                  },
                  {
                    "id": "c",
                    "label": "c) 温泉[おんせん]とか 山[やま]とかに 行[い]きました。",
                    "subLabelVi": "Tôi đã đi suối nước nóng, đi núi / đến vùng núi,..."
                  }
                ],
                "canonicalAnswer": "c",
                "acceptedAnswers": [
                  "c",
                  "C"
                ],
                "translationVi": "c) Tôi đã đi suối nước nóng, đi núi / đến vùng núi,...",
                "translationSource": "book",
                "explanationVi": "★ câu a và b không phù hợp logic câu hỏi."
              },
              {
                "id": "ch06-read1-q4",
                "numberLabel": "④",
                "promptJa": "昨日[きのう]、この 映画[えいが]を 見[み]ました。面白[おもしろ]かったです。",
                "promptVi": "Hôm qua tôi đã xem bộ phim này. Rất thú vị.",
                "options": [
                  {
                    "id": "a",
                    "label": "a) 私[わたし]も 見[み]ました。面白[おもしろ]かったですね。",
                    "subLabelVi": "Tôi cũng xem. Thú vị nhỉ?"
                  },
                  {
                    "id": "b",
                    "label": "b) 私[わたし]は 見[み]ませんでした。面白[おもしろ]かったですね。",
                    "subLabelVi": "Tôi đã không xem. Thú vị nhỉ?"
                  },
                  {
                    "id": "c",
                    "label": "c) 家族[かぞく]と 見[み]ます。面白[おもしろ]かったですね。",
                    "subLabelVi": "Tôi sẽ xem cùng gia đình. Thú vị nhỉ?"
                  }
                ],
                "canonicalAnswer": "a",
                "acceptedAnswers": [
                  "a",
                  "A"
                ],
                "translationVi": "a) Tôi cũng xem. Thú vị nhỉ?",
                "translationSource": "book",
                "explanationVi": "★ câu b và câu c có điểm chung là ở thời điểm hiện tại đều chưa xem nhưng lại nhận xét là \"Thú vị nhỉ\" thì không phù hợp."
              }
            ]
          }
        ]
      },
      {
        "id": "ch06-read-2",
        "titleJa": "読む練習❷",
        "titleVi": "Dưới đây là nhật kí của bạn Lan. Hãy đọc và trả lời câu hỏi sau.",
        "paragraphsJa": [
          "先週[せんしゅう]、友達[ともだち]と 箱根[はこね]へ 行[い]きました。箱根[はこね]で 富士山[ふじさん]を 見[み]ました。富士山[ふじさん]は とても 大[おお]きくて、きれいでした。",
          "それから、バーベキューを しました。ちょっと 寒[さむ]かったですが、楽[たの]しかったです。肉[にく]も 野菜[やさい]*も とても おいしかったです。友達[ともだち]は 箱根[はこね]の ビールを 飲[の]みました。私[わたし]は ビールは 飲[の]みませんでした。ジュースや 水[みず]などを 飲[の]みました。",
          "それから、私[わたし]は 温泉[おんせん]に 行[い]きました。箱根[はこね]の 温泉[おんせん]は とても 有名[ゆうめい]です。温泉[おんせん]は とても 気持[きも]ちが よかったです。",
          "友達[ともだち]は 温泉[おんせん]へは 行[い]きませんでした。友達[ともだち]は スーパーへ 行[い]きました。そこで お土産[みやげ]の ビールを 買[か]いました。箱根[はこね]は とても 楽[たの]しかったです。",
          "* 野菜[やさい]：rau"
        ],
        "translationVi": "Tuần trước, tôi đã đi đến Hakone cùng với bạn. Tôi đã nhìn thấy núi Phú Sĩ ở Hakone. Núi Phú Sĩ rất to và đẹp.\nSau đó, chúng tôi tổ chức tiệc nướng. Trời hơi lạnh một chút, nhưng rất vui. Thịt và rau đều rất ngon. Bạn tôi đã uống bia của Hakone. Còn tôi thì không uống bia. Tôi đã uống nước trái cây và nước lọc.\nSau đó, tôi đi tắm suối nước nóng. Suối nước nóng ở Hakone rất nổi tiếng. Cảm giác khi tắm suối nước nóng thật dễ chịu.\nBạn tôi thì không đi suối nước nóng. Bạn tôi đã đi siêu thị. Ở đó, bạn ấy mua bia làm quà lưu niệm. Hakone thật sự rất vui!",
        "translationSource": "book",
        "exercises": [
          {
            "id": "ch06-read2-ex",
            "titleJa": "読む練習❷",
            "titleVi": "Trả lời câu hỏi đọc hiểu",
            "type": "multiple_choice",
            "instructionVi": "Chọn đáp án đúng theo nội dung bài nhật kí của Lan.",
            "questions": [
              {
                "id": "ch06-read2-q1",
                "numberLabel": "?",
                "promptJa": "「わたし」は 箱根[はこね]で 何[なに]を しましたか。",
                "promptVi": "Nhân vật tôi (Lan) trong bài đã làm gì ở Hakone?",
                "options": [
                  {
                    "id": "a",
                    "label": "a) お土産[みやげ]を 買[か]いました。",
                    "subLabelVi": "Đã mua quà lưu niệm. (★ Hành động của người bạn.)"
                  },
                  {
                    "id": "b",
                    "label": "b) ビールを 飲[の]みました。",
                    "subLabelVi": "Đã uống bia. (★ Hành động của người bạn.)"
                  },
                  {
                    "id": "c",
                    "label": "c) バーベキューを しました。",
                    "subLabelVi": "Đã tổ chức tiệc nướng."
                  },
                  {
                    "id": "d",
                    "label": "d) スーパーへ 行[い]きました。",
                    "subLabelVi": "Đã đi siêu thị. (★ Hành động của người bạn.)"
                  }
                ],
                "canonicalAnswer": "c",
                "acceptedAnswers": [
                  "c",
                  "C"
                ],
                "translationVi": "c) Đã tổ chức tiệc nướng.",
                "translationSource": "book",
                "explanationVi": "★ a, b, d đều là hành động của người bạn; Lan đã cùng tổ chức tiệc nướng (バーベキューをしました)."
              }
            ]
          }
        ]
      },
      {
        "id": "ch06-read-3",
        "titleJa": "読む練習❸",
        "titleVi": "Nhìn vào lịch trình của 1 tuần và trả lời các câu hỏi dưới đây.",
        "image": "/images/ch06/read3-schedule.png",
        "imageAlt": "Lịch trình tuần tháng 5 (từ ngày 9 đến ngày 15)",
        "paragraphsJa": [
          "5月[がつ] 9日（月 Mon）：しごと 10:00〜18:00 ｜ 10日（火 Tue）：しごと 9:00〜16:00 ｜ 11日（水 Wed）：やすみ 15:00〜病院[びょういん] ｜ 12日（木 Thu）：しごと 9:00〜16:00 ｜ 13日（金 Fri）：しごと 10:00〜18:00 ｜ 14日（土 Sat）：やすみ 11:00 ツンさんと買[か]い物[もの]・12:30 レストラン・14:00 映画[えいが] ｜ 15日（日 Sun）：しごと 10:00〜18:00"
        ],
        "exercises": [
          {
            "id": "ch06-read3-ex1",
            "titleJa": "読む練習❸ ①–②",
            "titleVi": "Trả lời câu hỏi theo lịch trình",
            "type": "text_input",
            "instructionVi": "Nhìn vào bảng lịch trình tháng 5 và trả lời câu hỏi ① và ②.",
            "questions": [
              {
                "id": "ch06-read3-q1",
                "numberLabel": "①",
                "promptJa": "月曜日[げつようび]は 何時[なんじ]まで 仕事[しごと]ですか。",
                "promptVi": "Ngày thứ Hai làm việc đến mấy giờ?",
                "canonicalAnswer": "18時[じゅうはちじ]まで仕事[しごと]です。",
                "acceptedAnswers": [
                  "18時まで仕事です。",
                  "18時まで仕事です",
                  "18時までです",
                  "18時まで"
                ],
                "translationVi": "Làm việc đến 18 giờ.",
                "translationSource": "book"
              },
              {
                "id": "ch06-read3-q2",
                "numberLabel": "②",
                "promptJa": "休[やす]みは いつですか。",
                "promptVi": "Ngày nghỉ là khi nào?",
                "canonicalAnswer": "水曜日[すいようび]と土曜日[どようび]です。",
                "acceptedAnswers": [
                  "水曜日と土曜日です。",
                  "水曜日と土曜日です",
                  "土曜日と水曜日です",
                  "水曜日と土曜日"
                ],
                "translationVi": "Thứ Tư và thứ Bảy.",
                "translationSource": "book"
              }
            ]
          },
          {
            "id": "ch06-read3-ex2",
            "titleJa": "読む練習❸ ③",
            "titleVi": "Sắp xếp thứ tự lịch trình ngày thứ Bảy",
            "type": "multiple_choice",
            "instructionVi": "Hãy sắp xếp các hoạt động dưới đây (A, B, C) theo đúng thứ tự lịch trình của ngày thứ Bảy (14/5).",
            "questions": [
              {
                "id": "ch06-read3-q3",
                "numberLabel": "③",
                "promptVi": "Thứ tự các hoạt động A (xem phim), B (ăn nhà hàng), C (mua sắm) vào ngày thứ Bảy là:",
                "options": [
                  {
                    "id": "A-B-C",
                    "label": "A → B → C",
                    "image": "/images/ch06/read3-a.png",
                    "subLabelVi": "A: Xem phim (映画)"
                  },
                  {
                    "id": "B-C-A",
                    "label": "B → C → A",
                    "image": "/images/ch06/read3-b.png",
                    "subLabelVi": "B: Nhà hàng (レストラン)"
                  },
                  {
                    "id": "C-B-A",
                    "label": "C → B → A",
                    "image": "/images/ch06/read3-c.png",
                    "subLabelVi": "C: Mua sắm (買い物)"
                  }
                ],
                "canonicalAnswer": "C-B-A",
                "acceptedAnswers": [
                  "C-B-A",
                  "C → B → A",
                  "C->B->A",
                  "CBA"
                ],
                "translationVi": "Lịch trình vào ngày thứ Bảy theo thứ tự là C → B → A (11:00 mua sắm → 12:30 nhà hàng → 14:00 xem phim).",
                "translationSource": "book"
              }
            ]
          }
        ]
      }
    ]
  },
  "listening": {
    "id": "ch06-listening",
    "titleJa": "聞く練習",
    "titleVi": "Nghe hiểu",
    "exercises": [
      {
        "id": "ch06-listen-1",
        "titleJa": "聞く練習❶",
        "titleVi": "Luyện nghe 1",
        "type": "multiple_choice",
        "instructionVi": "Nghe tiếng Nhật và chọn câu trả lời đúng.",
        "audioId": "6-15",
        "questions": [
          {
            "id": "ch06-listen1-q1",
            "numberLabel": "①",
            "options": [
              {
                "id": "A",
                "label": "A"
              },
              {
                "id": "B",
                "label": "B"
              }
            ],
            "canonicalAnswer": "A",
            "acceptedAnswers": [
              "A"
            ],
            "translationVi": "A: Tớ sẽ đến lúc 8 giờ.",
            "translationSource": "book",
            "scriptJa": "Q: 今日[きょう]は 何時[なんじ]に 来[き]ますか。\nA: 8時[じ]に 来[き]ます。\nB: はい、来[き]ます。",
            "scriptVi": "Q: Hôm nay bạn sẽ đến đây lúc mấy giờ?\nA: Tớ sẽ đến lúc 8 giờ.\nB: Có, tớ sẽ đến.",
            "explanationVi": "★ Sai (B), vì đây là câu trả lời cho câu hỏi: Bạn có đến đây không?"
          },
          {
            "id": "ch06-listen1-q2",
            "numberLabel": "②",
            "options": [
              {
                "id": "A",
                "label": "A"
              },
              {
                "id": "B",
                "label": "B"
              }
            ],
            "canonicalAnswer": "A",
            "acceptedAnswers": [
              "A"
            ],
            "translationVi": "A: Đúng thế nhỉ! Tớ mệt rồi.",
            "translationSource": "book",
            "scriptJa": "Q: 3時間[じかん]、ずっと 休[やす]みませんでしたね。\nA: そうですね。疲[つか]れました。\nB: そうですね。休[やす]みませんね。",
            "scriptVi": "Q: Bọn mình đã không hề nghỉ ngơi suốt 3 tiếng nhỉ.\nA: Đúng thế nhỉ! Tớ mệt rồi.\nB: Đúng thế nhỉ! Bọn mình (sẽ) không nghỉ nhỉ.",
            "explanationVi": "★ Không phù hợp với ngữ cảnh trong câu đề bài (B)."
          },
          {
            "id": "ch06-listen1-q3",
            "numberLabel": "③",
            "options": [
              {
                "id": "A",
                "label": "A"
              },
              {
                "id": "B",
                "label": "B"
              }
            ],
            "canonicalAnswer": "A",
            "acceptedAnswers": [
              "A"
            ],
            "translationVi": "A: Tớ sẽ ở đến năm sau.",
            "translationSource": "book",
            "scriptJa": "Q: いつまで 日本[にほん]に いますか。\nA: 来年[らいねん]まで います。\nB: 8時[じ]まで います。",
            "scriptVi": "Q: Cậu sẽ ở Nhật đến khi nào?\nA: Tớ sẽ ở đến năm sau.\nB: Tớ sẽ ở đến 8 giờ.",
            "explanationVi": "★ Cả A và B đều đúng ngữ pháp, tuy nhiên dựa vào ngữ cảnh của câu hỏi thì đáp án A sẽ phù hợp hơn."
          },
          {
            "id": "ch06-listen1-q4",
            "numberLabel": "④",
            "options": [
              {
                "id": "A",
                "label": "A"
              },
              {
                "id": "B",
                "label": "B"
              }
            ],
            "canonicalAnswer": "A",
            "acceptedAnswers": [
              "A"
            ],
            "translationVi": "A: Không, tớ đã không xem.",
            "translationSource": "book",
            "scriptJa": "Q: 昨日[きのう]、サッカーの 試合[しあい]を 見[み]ましたか。\nA: いいえ、見[み]ませんでした。\nB: おもしろかったです。",
            "scriptVi": "Q: Hôm qua cậu có xem trận bóng đá không?\nA: Không, tớ đã không xem.\nB: Rất thú vị.",
            "explanationVi": "★ Sai (B), vì đây là câu trả lời cho câu hỏi: Trận bóng đá hôm qua như thế nào?"
          },
          {
            "id": "ch06-listen1-q5",
            "numberLabel": "⑤",
            "options": [
              {
                "id": "A",
                "label": "A"
              },
              {
                "id": "B",
                "label": "B"
              }
            ],
            "canonicalAnswer": "B",
            "acceptedAnswers": [
              "B"
            ],
            "translationVi": "B: Tớ đã đi cùng với gia đình.",
            "translationSource": "book",
            "scriptJa": "Q: 旅行[りょこう]は 誰[だれ]と 行[い]きましたか。\nA: 田中[たなか]さんが 行[い]きました。\nB: 家族[かぞく]と 行[い]きました。",
            "scriptVi": "Q: Cậu đã đi du lịch cùng với ai thế?\nA: Anh Tanaka đã đi.\nB: Tớ đã đi cùng với gia đình.",
            "explanationVi": "★ Không phù hợp với ngữ cảnh trong đề bài (A)."
          }
        ]
      },
      {
        "id": "ch06-listen-2",
        "titleJa": "聞く練習❷",
        "titleVi": "Luyện nghe 2",
        "type": "text_input",
        "instructionVi": "Nghe tiếng Nhật và trả lời câu hỏi. (* ～は ここまでです：～ đến đây là kết thúc)",
        "audioId": "6-16",
        "questions": [
          {
            "id": "ch06-listen2-q1",
            "numberLabel": "①",
            "promptJa": "今[いま] 何時[なんじ]ですか。",
            "promptVi": "Bây giờ là mấy giờ?",
            "canonicalAnswer": "12時[じゅうにじ]です。",
            "acceptedAnswers": [
              "12時です。",
              "12時です",
              "12時",
              "じゅうにじです"
            ],
            "translationVi": "12 giờ.",
            "translationSource": "book",
            "scriptJa": "A: じゃあ、午前[ごぜん]の 仕事[しごと]は ここまでです。お疲[つか]れ様[さま]でした。\nB: お疲[つか]れ様[さま]でした。\nA: 今[いま]から 1時間[じかん] 休[やす]みます。午後[ごご]は 1時[じ]からです。\nB: 1時[じ]からですね。わかりました。",
            "scriptVi": "A: Vậy công việc buổi sáng đến đây là kết thúc. Mọi người đã vất vả rồi.\nB: Anh/chị đã vất vả rồi.\nA: Giờ mình sẽ nghỉ 1 tiếng. Buổi chiều sẽ bắt đầu từ 1 giờ.\nB: Từ 1 giờ nhỉ. Em hiểu rồi ạ."
          },
          {
            "id": "ch06-listen2-q2",
            "numberLabel": "②",
            "promptJa": "佐藤[さとう]さんは 飲[の]み会[かい]に 行[い]きますか。",
            "promptVi": "Anh Satou hôm nay có đi nhậu không?",
            "canonicalAnswer": "いいえ、行[い]きません。",
            "acceptedAnswers": [
              "いいえ、行きません。",
              "いいえ、行きません",
              "行きません"
            ],
            "translationVi": "Không, anh ấy không đi.",
            "translationSource": "book",
            "scriptJa": "A: 今日[きょう]の 飲[の]み会[かい]、佐藤[さとう]さんは 行[い]きますか。\nB: いいえ、私[わたし]は 行[い]きません。\nA: そうですか。忙[いそが]しいですか。\nB: はい、今日[きょう]は 9時[じ]まで 仕事[しごと]です。",
            "scriptVi": "A: Buổi nhậu hôm nay Satou có đi không?\nB: Không, tôi không đi.\nA: Vậy à. Cậu bận à?\nB: Ừ, hôm nay tớ sẽ làm việc đến 9 giờ."
          },
          {
            "id": "ch06-listen2-q3",
            "numberLabel": "③",
            "promptJa": "明日[あした]、新宿[しんじゅく]で 何[なに]を しますか。",
            "promptVi": "Ngày mai sẽ làm gì ở Shinjuku?",
            "canonicalAnswer": "買[か]い物[もの]をします。",
            "acceptedAnswers": [
              "買い物をします。",
              "買い物をします",
              "買い物します",
              "かいものをします"
            ],
            "translationVi": "Mua sắm (ở Shinjuku).",
            "translationSource": "book",
            "scriptJa": "A: 明日[あした]は 休[やす]みですね。何[なに]を しますか。\nB: 私[わたし]は 新宿[しんじゅく]に 行[い]きます。\nA: へえ、いいですね。新宿[しんじゅく]で 何[なに]を しますか。\nB: 買[か]い物[もの]を します。",
            "scriptVi": "A: Ngày mai nghỉ nhỉ. Cậu sẽ làm gì?\nB: Tớ sẽ đi Shinjuku.\nA: Ồ, thích nhỉ. Cậu sẽ làm gì ở Shinjuku?\nB: Tớ sẽ mua sắm."
          }
        ]
      },
      {
        "id": "ch06-listen-3",
        "titleJa": "聞く練習❸",
        "titleVi": "Luyện nghe 3",
        "type": "text_input",
        "instructionVi": "Nghe hội thoại và trả lời câu hỏi.",
        "audioId": "6-17",
        "questions": [
          {
            "id": "ch06-listen3-q1",
            "numberLabel": "①",
            "promptJa": "佐藤[さとう]さんは ゴールデンウィーク、何[なに]を しましたか。",
            "promptVi": "Bạn Satou đã làm gì vào tuần lễ Vàng?",
            "canonicalAnswer": "友達[ともだち]と大阪[おおさか]へ行[い]きました。",
            "acceptedAnswers": [
              "友達と大阪へ行きました。",
              "友達と大阪に行きました。",
              "友達と大阪へ行きました",
              "大阪へ行きました"
            ],
            "translationVi": "Satou đã đi Osaka cùng với bạn.",
            "translationSource": "book",
            "scriptJa": "A: グエンさん、ゴールデンウィークは どうでしたか。\nB: 暇[ひま]でした。佐藤[さとう]さんは？\nA: 楽[たの]しかったです。友達[ともだち]と 大阪[おおさか]へ 行[い]きました。\nB: へえ、いいですね。大阪[おおさか]で 何[なに]を しましたか。\nA: お好[この]み焼[や]きとか、たこ焼[や]きとかを 食[た]べました。\nB: お好[この]み焼[や]き？ お好[この]み焼[や]きは 何[なん]の 料理[りょうり]ですか。\nA: 小麦粉[こむぎこ]と 野菜[やさい]と、お肉[にく]の 料理[りょうり]です。写真[しゃしん]を 見[み]ますか。\nB: はい、…へえ、すごい！ おいしかったですか。\nA: はい、とても おいしかったです。東京[とうきょう]にも お好[この]み焼[や]きの お店[みせ]が ありますよ。えーと…、ほら、ここです。\nB: わ、本当[ほんとう]だ！ 私[わたし]も 今週[こんしゅう]の 日曜日[にちようび]、行[い]きます！",
            "scriptVi": "A: Nguyên ơi, tuần lễ Vàng vừa rồi thì thế nào?\nB: Tớ rảnh. Thế Satou thì sao?\nA: Vui lắm. Tớ đã đi Osaka cùng bạn bè.\nB: Ồ, thích nhỉ. Vậy cậu đã làm gì ở Osaka?\nA: Tớ đã ăn nào là okonomiyaki, rồi còn takoyaki nữa...\nB: Okonomiyaki? Okonomiyaki là món gì vậy?\nA: Là món ăn làm từ bột mì, rau và thịt. Cậu có xem ảnh không?\nB: Có... Ồ, tuyệt thật! Có ngon không?\nA: Có, rất ngon. Ở Tokyo cũng có cửa hàng làm okonomiyaki đấy. Ừm... Nhìn này, ở đây.\nB: Woa, đúng thật này! Chủ nhật tuần này tớ cũng sẽ đi."
          },
          {
            "id": "ch06-listen3-q2",
            "numberLabel": "②",
            "promptJa": "グエンさんは 日曜日[にちようび]、何[なに]を しますか。",
            "promptVi": "Chủ nhật bạn Nguyên sẽ làm gì?",
            "canonicalAnswer": "お好[この]み焼[や]きのお店[みせ]へ行[い]きます。",
            "acceptedAnswers": [
              "お好み焼きのお店へ行きます。",
              "お好み焼きのお店に行きます。",
              "お好み焼きの店へ行きます。",
              "お好み焼きのお店へ行きます"
            ],
            "translationVi": "Nguyên sẽ đi đến cửa hàng Okonomiyaki.",
            "translationSource": "book"
          }
        ]
      }
    ]
  },
  "reviewTest": {
    "id": "ch06-review",
    "titleJa": "確認テスト",
    "titleVi": "Luyện tập tổng hợp",
    "exercises": [
      {
        "id": "ch06-test-1",
        "titleJa": "問題❶",
        "titleVi": "Điền trợ từ thích hợp",
        "type": "fill_blank",
        "instructionVi": "Điền từ thích hợp vào trong dấu ngoặc ( ). Đánh dấu × vào ( ) không cần điền. (Nếu có 2 ô trống, ngăn cách bằng dấu 、 hoặc ;)",
        "questions": [
          {
            "id": "ch06-test1-q1",
            "numberLabel": "①",
            "promptJa": "A：一人[ひとり]で 日本[にほん]（　）来[き]ましたか。 ／ B：いいえ、家族[かぞく]（　）来[き]ました。",
            "canonicalAnswer": "に、と",
            "acceptedAnswers": [
              "に、と",
              "へ、と",
              "に;と",
              "へ;と",
              "に,と",
              "へ,と",
              "に と",
              "へ と"
            ],
            "translationVi": "A: Bạn đã đến Nhật một mình à? — B: Không, tôi đã đến cùng gia đình.",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test1-q2",
            "numberLabel": "②",
            "promptJa": "ホーチミン（　）お土産[みやげ]（　）買[か]います。",
            "canonicalAnswer": "で、を",
            "acceptedAnswers": [
              "で、を",
              "で;を",
              "で,を",
              "で を"
            ],
            "translationVi": "Tôi mua quà lưu niệm ở Thành phố Hồ Chí Minh.",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test1-q3",
            "numberLabel": "③",
            "promptJa": "昨日[きのう]の 夜[よる] 11時[じ]（　）寝[ね]ました。",
            "canonicalAnswer": "に",
            "acceptedAnswers": [
              "に"
            ],
            "translationVi": "Tối hôm qua tôi đã đi ngủ lúc 11 giờ.",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test1-q4",
            "numberLabel": "④",
            "promptJa": "昨日[きのう]は 3時間[じかん]（　）歩[ある]きました。",
            "canonicalAnswer": "×",
            "acceptedAnswers": [
              "×",
              "x",
              "X"
            ],
            "translationVi": "Hôm qua tôi đã đi bộ 3 tiếng. (Không thêm trợ từ sau khoảng thời gian)",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test1-q5",
            "numberLabel": "⑤",
            "promptJa": "今日[きょう]は 7時[じ]（　）9時[じ]（　）映画[えいが]を 見[み]ます。",
            "canonicalAnswer": "から、まで",
            "acceptedAnswers": [
              "から、まで",
              "から;まで",
              "から,まで",
              "から まで"
            ],
            "translationVi": "Hôm nay tôi xem phim từ 7 giờ đến 9 giờ.",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test1-q6",
            "numberLabel": "⑥",
            "promptJa": "私[わたし]は 毎年[まいとし]（　）国[くに]に 帰[かえ]ります。",
            "canonicalAnswer": "×",
            "acceptedAnswers": [
              "×",
              "x",
              "X"
            ],
            "translationVi": "Hằng năm tôi đều về nước. (Không dùng に sau 毎年)",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test1-q7",
            "numberLabel": "⑦",
            "promptJa": "ベトナムで、フォー（　）バインミー（　）を 食[た]べました。",
            "canonicalAnswer": "や、など",
            "acceptedAnswers": [
              "や、など",
              "とか、とか",
              "や;など",
              "とか;とか",
              "や,など",
              "とか,とか",
              "や など",
              "とか とか"
            ],
            "translationVi": "Ở Việt Nam tôi đã ăn phở, bánh mì...",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test1-q8",
            "numberLabel": "⑧",
            "promptJa": "昨日[きのう]は 友達[ともだち]（　）夜[よる]10時[じ]（　）遊[あそ]びました。",
            "image": "/images/ch06/test1-q8.png",
            "imageAlt": "Đồng hồ từ 7 giờ đến 10 giờ",
            "canonicalAnswer": "と、まで",
            "acceptedAnswers": [
              "と、まで",
              "と;まで",
              "と,まで",
              "と まで"
            ],
            "translationVi": "Hôm qua tôi đã chơi cùng bạn đến 10 giờ tối.",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test1-q9",
            "numberLabel": "⑨",
            "promptJa": "毎朝[まいあさ] 何時[なんじ]（　）起[お]きますか。",
            "canonicalAnswer": "に",
            "acceptedAnswers": [
              "に"
            ],
            "translationVi": "Hàng sáng bạn thức dậy lúc mấy giờ?",
            "translationSource": "assistant"
          }
        ]
      },
      {
        "id": "ch06-test-2",
        "titleJa": "問題❷",
        "titleVi": "Chia bảng động từ",
        "type": "fill_blank",
        "instructionVi": "Chia bảng động từ dưới đây (điền các ô trống theo thứ tự: Vます・Vました・Vません・Vませんでした, ngăn cách bằng dấu 、).",
        "example": {
          "promptJa": "行[い]きます ｜ 行[い]きました ｜ 行[い]きません ｜ 行[い]きませんでした",
          "answerJa": "行[い]きます、行[い]きました、行[い]きません、行[い]きませんでした"
        },
        "questions": [
          {
            "id": "ch06-test2-q1",
            "numberLabel": "①",
            "promptJa": "起[お]きます ｜ 起[お]きました ｜ （　） ｜ （　）",
            "canonicalAnswer": "起[お]きません、起[お]きませんでした",
            "acceptedAnswers": [
              "起きません、起きませんでした",
              "起きません;起きませんでした",
              "起きません,起きませんでした",
              "起きません 起きませんでした"
            ],
            "translationVi": "起きません / 起きませんでした (không dậy / đã không dậy)",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test2-q2",
            "numberLabel": "②",
            "promptJa": "帰[かえ]ります ｜ （　） ｜ 帰[かえ]りません ｜ （　）",
            "canonicalAnswer": "帰[かえ]りました、帰[かえ]りませんでした",
            "acceptedAnswers": [
              "帰りました、帰りませんでした",
              "帰りました;帰りませんでした",
              "帰りました,帰りませんでした",
              "帰りました 帰りませんでした"
            ],
            "translationVi": "帰りました / 帰りませんでした (đã về / đã không về)",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test2-q3",
            "numberLabel": "③",
            "promptJa": "買[か]います ｜ （　） ｜ （　） ｜ 買[か]いませんでした",
            "canonicalAnswer": "買[か]いました、買[か]いません",
            "acceptedAnswers": [
              "買いました、買いません",
              "買いました;買いません",
              "買いました,買いません",
              "買いました 買いません"
            ],
            "translationVi": "買いました / 買いません (đã mua / không mua)",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test2-q4",
            "numberLabel": "④",
            "promptJa": "（　） ｜ 食[た]べました ｜ 食[た]べません ｜ （　）",
            "canonicalAnswer": "食[た]べます、食[た]べませんでした",
            "acceptedAnswers": [
              "食べます、食べませんでした",
              "食べます;食べませんでした",
              "食べます,食べませんでした",
              "食べます 食べませんでした"
            ],
            "translationVi": "食べます / 食べませんでした (ăn / đã không ăn)",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test2-q5",
            "numberLabel": "⑤",
            "promptJa": "（　） ｜ （　） ｜ ありません / ないです ｜ （　） / （　）",
            "canonicalAnswer": "あります、ありました、ありませんでした、なかったです",
            "acceptedAnswers": [
              "あります、ありました、ありませんでした、なかったです",
              "あります、ありました、ありませんでした / なかったです",
              "あります;ありました;ありませんでした;なかったです",
              "あります,ありました,ありませんでした,なかったです"
            ],
            "translationVi": "あります / ありました / ありませんでした・なかったです",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test2-q6",
            "numberLabel": "⑥",
            "promptJa": "います ｜ （　） ｜ （　） / （　） ｜ （　） / （　）",
            "canonicalAnswer": "いました、いません、いないです、いませんでした、いなかったです",
            "acceptedAnswers": [
              "いました、いません、いないです、いませんでした、いなかったです",
              "いました、いません / いないです、いませんでした / いなかったです",
              "いました;いません;いないです;いませんでした;いなかったです",
              "いました,いません,いないです,いませんでした,いなかったです"
            ],
            "translationVi": "いました / いません・いないです / いませんでした・いなかったです",
            "translationSource": "assistant"
          }
        ]
      },
      {
        "id": "ch06-test-3",
        "titleJa": "問題❸",
        "titleVi": "Hoàn thành đoạn hội thoại",
        "type": "fill_blank",
        "instructionVi": "Sử dụng các từ trong ngoặc để đặt câu và hoàn thành đoạn hội thoại dưới đây (ngăn cách các chỗ trống bằng dấu 、 hoặc ;).",
        "questions": [
          {
            "id": "ch06-test3-q1",
            "numberLabel": "①",
            "contextLines": [
              {
                "speaker": "A",
                "textJa": "昨日[きのう]、ベトナム料理[りょうり]の 店[みせ]に 行[い]きました。"
              },
              {
                "speaker": "B",
                "textJa": "へえ、（どうです）＿＿＿＿＿。"
              },
              {
                "speaker": "A",
                "textJa": "とっても（おいしい）＿＿＿＿＿。（バインセオ、フォー）＿＿＿＿＿を 食[た]べました。"
              },
              {
                "speaker": "B",
                "textJa": "チェーは 食[た]べましたか。"
              },
              {
                "speaker": "A",
                "textJa": "あ、チェーは（食[た]べます）＿＿＿＿＿。お腹[なか]が いっぱい*でした。（* お腹[なか]がいっぱい：no bụng）"
              }
            ],
            "canonicalAnswer": "どうでしたか、おいしかったです、バインセオとかフォーとか、食[た]べませんでした",
            "acceptedAnswers": [
              "どうでしたか、おいしかったです、バインセオとかフォーとか、食べませんでした",
              "どうでしたか、おいしかったです、バインセオやフォーなど、食べませんでした",
              "どうでしたか;おいしかったです;バインセオとかフォーとか;食べませんでした",
              "どうでしたか;おいしかったです;バインセオやフォーなど;食べませんでした"
            ],
            "translationVi": "Hôm qua tôi đã đi quán ăn Việt Nam. — Ồ, thế nào? — Rất ngon. Tôi đã ăn nào là bánh xèo, phở... — Bạn có ăn chè không? — À, chè thì tôi đã không ăn. Tôi no bụng rồi.",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test3-q2",
            "numberLabel": "②",
            "contextLines": [
              {
                "speaker": "A",
                "textJa": "Bさんは、ゴールデンウィークは どこに 行[い]きますか。"
              },
              {
                "speaker": "B",
                "textJa": "箱根[はこね]に 行[い]きます。"
              },
              {
                "speaker": "A",
                "textJa": "箱根[はこね]は どんな ところですか。"
              },
              {
                "speaker": "B",
                "textJa": "（きれい）＿＿＿＿＿ ところですよ。温泉[おんせん]が あります。"
              },
              {
                "speaker": "A",
                "textJa": "（誰[だれ]）＿＿＿＿＿ 行[い]きますか。"
              },
              {
                "speaker": "B",
                "textJa": "（家族[かぞく]）＿＿＿＿＿ 行[い]きます。Aさんは、今年[ことし]は 国[くに]に（帰[かえ]ります）＿＿＿＿＿。"
              },
              {
                "speaker": "A",
                "textJa": "いいえ、今年[ことし]は（帰[かえ]ります）＿＿＿＿＿。"
              },
              {
                "speaker": "B",
                "textJa": "そうですか。寂[さび]しいですね。"
              }
            ],
            "canonicalAnswer": "きれいな、誰[だれ]と、家族[かぞく]と、帰[かえ]りますか、帰[かえ]りません",
            "acceptedAnswers": [
              "きれいな、誰と、家族と、帰りますか、帰りません",
              "きれいな;誰と;家族と;帰りますか;帰りません",
              "きれいな,誰と,家族と,帰りますか,帰りません"
            ],
            "translationVi": "Tuần lễ Vàng B đi đâu? — Tôi đi Hakone. — Hakone là nơi thế nào? — Là nơi đẹp lắm, có suối nước nóng. — Bạn đi cùng ai? — Tôi đi cùng gia đình. Năm nay A có về nước không? — Không, năm nay tôi không về. — Vậy à, buồn nhỉ.",
            "translationSource": "assistant"
          }
        ]
      },
      {
        "id": "ch06-test-4",
        "titleJa": "問題❹",
        "titleVi": "Trả lời các câu hỏi",
        "type": "open_note",
        "instructionVi": "Trả lời các câu hỏi dưới đây về bản thân bạn.",
        "questions": [
          {
            "id": "ch06-test4-q1",
            "numberLabel": "①",
            "promptJa": "あなたは いつ 日本[にほん]に 来[き]ましたか / 来[き]ますか。",
            "canonicalAnswer": "3月[さんがつ]に来[き]ました。",
            "acceptedAnswers": [
              "3月に来ました。",
              "3月に来ます。"
            ],
            "translationVi": "Bạn đã / sẽ đến Nhật khi nào? → (Gợi ý) Tôi đã đến vào tháng 3.",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test4-q2",
            "numberLabel": "②",
            "promptJa": "昨日[きのう]、テレビを 見[み]ましたか。",
            "canonicalAnswer": "はい、見[み]ました。 / いいえ、見[み]ませんでした。",
            "acceptedAnswers": [
              "はい、見ました。",
              "いいえ、見ませんでした。"
            ],
            "translationVi": "Hôm qua bạn có xem tivi không? → (Gợi ý) Có, tôi đã xem. / Không, tôi đã không xem.",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test4-q3",
            "numberLabel": "③",
            "promptJa": "今日[きょう]、何時[なんじ]に 寝[ね]ますか。",
            "canonicalAnswer": "10時[じゅうじ]に寝[ね]ます。",
            "acceptedAnswers": [
              "10時に寝ます。"
            ],
            "translationVi": "Hôm nay bạn sẽ ngủ lúc mấy giờ? → (Gợi ý) Tôi sẽ ngủ lúc 10 giờ.",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test4-q4",
            "numberLabel": "④",
            "promptJa": "明日[あした]、どこで 昼[ひる]ご飯[はん]を 食[た]べますか。",
            "canonicalAnswer": "学校[がっこう]で食[た]べます。",
            "acceptedAnswers": [
              "学校で食べます。"
            ],
            "translationVi": "Ngày mai bạn sẽ ăn trưa ở đâu? → (Gợi ý) Tôi sẽ ăn ở trường.",
            "translationSource": "assistant"
          },
          {
            "id": "ch06-test4-q5",
            "numberLabel": "⑤",
            "promptJa": "毎日[まいにち]、何時[なんじ]から 何時[なんじ]まで 会社[かいしゃ]に いますか。",
            "canonicalAnswer": "午前[ごぜん]9時[くじ]から午後[ごご]5時[ごじ]までいます。",
            "acceptedAnswers": [
              "午前9時から午後5時までいます。",
              "9時から5時までいます。"
            ],
            "translationVi": "Hàng ngày bạn ở công ty từ mấy giờ đến mấy giờ? → (Gợi ý) Tôi ở từ 9 giờ sáng đến 5 giờ chiều.",
            "translationSource": "assistant"
          }
        ]
      }
    ]
  },
  "grammarList": {
    "id": "ch06-list",
    "titleJa": "文型リスト",
    "titleVi": "Danh sách ngữ pháp",
    "instructionVi": "Tổng hợp 12 mẫu ngữ pháp trọng tâm của Chương 06.",
    "items": [
      {
        "id": "ch06-list-1",
        "number": "①",
        "partCode": "6A",
        "pattern": "Vます ｜ Vました",
        "exampleJa": "寝[ね]ます ／ 寝[ね]ました",
        "meaningVi": "V / sẽ V ｜ đã V"
      },
      {
        "id": "ch06-list-2",
        "number": "②",
        "partCode": "6A",
        "pattern": "～時[じ]に + V ／ (?) 何時[なんじ]に + Vか",
        "exampleJa": "私[わたし]は 毎朝[まいあさ] 6時[じ]に 起[お]きます。",
        "meaningVi": "V vào lúc ～ giờ"
      },
      {
        "id": "ch06-list-3",
        "number": "③",
        "partCode": "6A",
        "pattern": "～時間[じかん] / 分[ふん] + V ／ (?) 何時間[なんじかん] / 何分[なんぷん] + Vか",
        "exampleJa": "私[わたし]は 毎日[まいにち] 8時間[じかん]くらい 寝[ね]ます。",
        "meaningVi": "V (trong) ～ tiếng / ～ phút"
      },
      {
        "id": "ch06-list-4",
        "number": "④",
        "partCode": "6A",
        "pattern": "～から ～ まで + V ／ (?) ～から ～ まで + Vか",
        "exampleJa": "私[わたし]は 毎日[まいにち] 9時[じ]から 6時[じ]まで 働[はたら]きます。",
        "meaningVi": "V từ ～ đến ～"
      },
      {
        "id": "ch06-list-5",
        "number": "⑤",
        "partCode": "6A",
        "pattern": "Vません ｜ Vませんでした",
        "exampleJa": "私[わたし]は 今日[きょう]、出[で]かけません。",
        "meaningVi": "Không V / Đã không V"
      },
      {
        "id": "ch06-list-6",
        "number": "⑥",
        "partCode": "6B",
        "pattern": "N（địa điểm）へ / に 帰[かえ]ります",
        "exampleJa": "明日[あした]、国[くに]へ / に 帰[かえ]ります。",
        "meaningVi": "Về / trở về N"
      },
      {
        "id": "ch06-list-7",
        "number": "⑦",
        "partCode": "6B",
        "pattern": "N（địa điểm）へ / に 行[い]きます",
        "exampleJa": "マイさんは 来年[らいねん]、日本[にほん]へ / に 行[い]きます。",
        "meaningVi": "Đi tới / đi đến N"
      },
      {
        "id": "ch06-list-8",
        "number": "⑧",
        "partCode": "6B",
        "pattern": "N（địa điểm）へ / に 来[き]ます",
        "exampleJa": "私[わたし]は 一昨年[おととし] 日本[にほん]に 来[き]ました。",
        "meaningVi": "Đến N"
      },
      {
        "id": "ch06-list-9",
        "number": "⑨",
        "partCode": "6C",
        "pattern": "N を V ／ (?) 何[なに]を Vか",
        "exampleJa": "昨日[きのう]、本[ほん]を 買[か]いました。",
        "meaningVi": "V (tác động đến) N"
      },
      {
        "id": "ch06-list-10",
        "number": "⑩",
        "partCode": "6C",
        "pattern": "N（địa điểm）で V ／ (?) どこで Vか",
        "exampleJa": "ベトナム料理[りょうり]の 店[みせ]で フォーを 食[た]べます。",
        "meaningVi": "V ở / tại N"
      },
      {
        "id": "ch06-list-11",
        "number": "⑪",
        "partCode": "6C",
        "pattern": "N と V ／ (?) 誰[だれ]と Vか",
        "exampleJa": "友達[ともだち]と お酒[さけ]を 飲[の]みます。",
        "meaningVi": "V cùng với N"
      },
      {
        "id": "ch06-list-12",
        "number": "⑫",
        "partCode": "6C",
        "pattern": "N₁ とか N₂（とか）～ ／ N₁ や N₂（など）～",
        "exampleJa": "東京[とうきょう]で 本[ほん]とか お菓子[かし]（とか）を 買[か]いました。",
        "meaningVi": "Nào là N₁, nào là N₂ / ví dụ như N₁, N₂..."
      }
    ]
  }
};
