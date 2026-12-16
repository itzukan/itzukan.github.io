window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "AIの概念と機能",
        "prompt": "会議の録音から発言を検索できるようにします。要約する前に、発言を元の言語の文字に変える処理は？",
        "choices": [
          "音声認識",
          "音声合成",
          "話者の区別だけ",
          "言語の判定だけ"
        ],
        "correct": 0,
        "reasons": [
          "音声を文字列に変換します。",
          "文章から読み上げ音声を作ります。",
          "誰の発言かを分けても発言内容の文字列は得られません。",
          "何語か分かっても発言は文字になりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-to-text"
      },
      {
        "number": 2,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Azure Content Understandingで、様式が異なる納品書から納品番号と合計額を同じ項目で受け取りたい。抽出結果の形を何で指定しますか？",
        "choices": [
          "ファイルの並び順",
          "アナライザーのフィールドスキーマ",
          "ファイルの保存先",
          "画像の解像度"
        ],
        "correct": 1,
        "reasons": [
          "処理順は項目の定義ではありません。",
          "欲しい項目とデータ型を定義して構造化された結果を受け取れます。",
          "保存場所だけでは抽出項目は決まりません。",
          "読み取りやすさを変えても項目名は指定できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
      },
      {
        "number": 3,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "「商品は良いが、配送は遅い」というレビューを分析します。Azure Languageで、商品と配送を分けてそれぞれへの評価を取り出す機能は？",
        "choices": [
          "言語検出",
          "文全体の感情ラベルだけ",
          "オピニオン マイニング",
          "キーフレーズ抽出だけ"
        ],
        "correct": 2,
        "reasons": [
          "何語で書かれたかを調べます。",
          "全体の評価だけでは対象ごとの違いが残りません。",
          "対象とそれに対する評価を関連付けます。",
          "重要な語句だけでは対象ごとの肯定と否定が分かりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/sentiment-opinion-mining/overview"
      },
      {
        "number": 4,
        "category": "AIの概念と機能",
        "prompt": "受付の音声案内を試したところ、全体の認識率は高いのに、特定の地域の話し方だけ聞き取りミスが多いと分かりました。地域別の差を調べて改善する主な目的は？",
        "choices": [
          "透明性",
          "説明責任",
          "プライバシー",
          "公平性"
        ],
        "correct": 3,
        "reasons": [
          "動作や限界を利用者に説明する観点です。",
          "結果に対して責任を負う人や体制を明らかにします。",
          "利用者の情報を適切に扱う観点です。",
          "特定の集団だけが不利な結果になる差を減らします。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/responsible-use-of-ai-overview"
      },
      {
        "number": 5,
        "category": "AIの概念と機能",
        "prompt": "案内AIの画面に「回答はAIが生成します。臨時休業は反映されない場合があります」と表示しました。特に重視している原則は？",
        "choices": [
          "公平性",
          "透明性",
          "プライバシー",
          "包括性"
        ],
        "correct": 1,
        "reasons": [
          "利用者の集団ごとに不利な差がないかを扱います。",
          "回答の出所と利用上の限界を伝えています。",
          "個人情報の扱いが中心です。",
          "多様な利用者が参加できる設計を重視します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/responsible-use-of-ai-overview"
      },
      {
        "number": 6,
        "category": "AIの概念と機能",
        "prompt": "図書館の対話AIに、音声を聞けない人向けの文字表示と、キーボードだけでも使える操作を追加します。主な狙いは？",
        "choices": [
          "包括性",
          "透明性",
          "説明責任",
          "プライバシー"
        ],
        "correct": 0,
        "reasons": [
          "さまざまな特性の人が利用できるようにします。",
          "モデルの仕組みや限界の理解を助けます。",
          "運用上の責任の所在を明確にします。",
          "利用者のデータを保護します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/responsible-use-of-ai-overview"
      },
      {
        "number": 7,
        "category": "AIの概念と機能",
        "prompt": "出張報告書の「大阪で青葉商事を訪問」という文から地名と組織名を区別して一覧にします。必要な処理は？",
        "choices": [
          "感情分析",
          "言語検出",
          "固有表現認識",
          "キーフレーズ抽出"
        ],
        "correct": 2,
        "reasons": [
          "肯定的か否定的かなどを調べます。",
          "文章が何語かを判定します。",
          "文中の表現を場所や組織などの種類に分けられます。",
          "重要語句は得られますが、場所と組織という種類の判定が目的ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/language-service/named-entity-recognition/overview"
      },
      {
        "number": 8,
        "category": "AIの概念と機能",
        "prompt": "アンケートの自由記述から「待ち時間」「窓口の対応」などの重要な語句を原文から取り出したい。何を選びますか？",
        "choices": [
          "テキスト読み上げ",
          "言語検出",
          "文章の翻訳",
          "キーフレーズ抽出"
        ],
        "correct": 3,
        "reasons": [
          "文章を音声に変換します。",
          "使用言語を識別します。",
          "別の言語で内容を表現します。",
          "文章の主要な話題を表す語句を取得できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/language-service/key-phrase-extraction/overview"
      },
      {
        "number": 9,
        "category": "AIの概念と機能",
        "prompt": "「返品のしかた」と「品物を返す手順」のように、表現の異なる質問を意味の近さで探します。比較用に作るものは？",
        "choices": [
          "文字数の合計",
          "ファイルの更新日時",
          "テキストの埋め込みベクトル",
          "文のハッシュ値"
        ],
        "correct": 2,
        "reasons": [
          "同じ長さでも意味は異なります。",
          "新しさは分かっても意味の近さは分かりません。",
          "意味的な特徴を数値の並びで表し、類似度を計算できます。",
          "完全一致の確認に向き、言い換えの近さは表しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/concepts/understand-embeddings"
      },
      {
        "number": 10,
        "category": "AIの概念と機能",
        "prompt": "長い議事録と指示を一度にモデルへ渡す前に、入力がモデルの処理上限に収まるか見積もります。文章量の基準にする単位は？",
        "choices": [
          "トークン",
          "ページ数",
          "段落数",
          "録音時間"
        ],
        "correct": 0,
        "reasons": [
          "モデルが処理する単位で、文字数と一対一には対応しません。",
          "印刷レイアウトによって変わります。",
          "一段落の長さは一定ではありません。",
          "発話速度や無音区間によって文章量が変わります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/overview"
      },
      {
        "number": 11,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Azure Speechで、運行担当者が入力した臨時のお知らせを駅の放送用音声に変換します。使う機能は？",
        "choices": [
          "音声認識",
          "話者の区別",
          "言語識別",
          "音声合成"
        ],
        "correct": 3,
        "reasons": [
          "音声から文字を得る逆向きの処理です。",
          "録音内の発言を話者ごとに分けます。",
          "音声などの使用言語を推定します。",
          "入力したテキストから読み上げ音声を生成します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/speech-service/text-to-speech"
      },
      {
        "number": 12,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "同じマイクで録音した対談を文字にしました。Azure Speechで、氏名の特定はせず、発言ごとに話者を区別したい。どの機能が必要ですか？",
        "choices": [
          "音声合成",
          "話者ダイアライゼーション",
          "キーワード認識",
          "言語識別"
        ],
        "correct": 1,
        "reasons": [
          "文字から音声を作ります。",
          "誰がいつ話したかを話者ごとの識別子で表します。",
          "指定した語句の出現を検出します。",
          "二人が同じ言語を話す場合に話者を区別できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/speech-service/get-started-stt-diarization"
      },
      {
        "number": 13,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "多言語の問い合わせを、本文の言語に応じて担当チームへ送ります。Azure Languageで振り分けの前に呼び出す機能は？",
        "choices": [
          "言語検出",
          "個人情報の検出",
          "感情分析",
          "要約"
        ],
        "correct": 0,
        "reasons": [
          "本文の主な言語と信頼度を取得できます。",
          "氏名や連絡先などを探します。",
          "意見の肯定・否定を分析します。",
          "文章を短くします。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/language-service/language-detection/overview"
      },
      {
        "number": 14,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "問い合わせ文を分析用に共有する前に、電話番号やメールアドレスを検出して伏せた文を得たい。Azure Languageのどの機能を使いますか？",
        "choices": [
          "言語検出",
          "個人を特定できる情報の検出",
          "キーフレーズ抽出",
          "感情分析"
        ],
        "correct": 1,
        "reasons": [
          "何語かを判定します。",
          "個人情報の候補とマスク済みテキストを取得できます。共有前に見落としも点検します。",
          "重要語句を抜き出すだけで個人情報を隠しません。",
          "文章の評価傾向を調べます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/language-service/personally-identifiable-information/overview"
      },
      {
        "number": 15,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "店舗の掲示物を撮影しました。ポスターの文字を読み取り、各行が画像のどこにあったかも記録します。どの処理を使いますか？",
        "choices": [
          "画像全体に説明文を付ける",
          "画像を生成し直す",
          "OCRで文字列と位置情報を取得する",
          "文章を要約する"
        ],
        "correct": 2,
        "reasons": [
          "内容の概要だけでは文字ごとの位置は残りません。",
          "元の文字を読み取る処理ではありません。",
          "認識した行や単語と、その領域を取得できます。",
          "文章を取得した後の処理です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/computer-vision/overview-ocr"
      },
      {
        "number": 16,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "売り場写真を見て、棚の上段と下段の違いを説明させたい。画像入力対応のモデルに渡す内容は？",
        "choices": [
          "端末内のファイル名だけ",
          "撮影日時だけ",
          "説明文の文字数だけ",
          "写真そのものと比較したい点を示す指示"
        ],
        "correct": 3,
        "reasons": [
          "モデルはその文字列から端末内の写真を開けません。",
          "棚に何があるかは分かりません。",
          "出力の長さしか伝わりません。",
          "モデルが画像を参照して質問に答えられます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/gpt-with-vision"
      },
      {
        "number": 17,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "イベント告知用に、まだ存在しない架空の会場のイメージ画像を文章から作ります。Foundryで選ぶモデルの機能は？",
        "choices": [
          "画像の文字認識",
          "画像生成",
          "テキスト埋め込み",
          "音声認識"
        ],
        "correct": 1,
        "reasons": [
          "既存画像の文字を読み取ります。",
          "文章で指定した情景を新しい画像として出力します。",
          "文章を数値ベクトルで表します。",
          "録音を文字にします。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/dall-e"
      },
      {
        "number": 18,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "店舗案内のチャットで、毎回「根拠がない場合は不明と答える」という共通方針と、来店者ごとの質問を分けます。適切な配置は？",
        "choices": [
          "共通方針をモデルのデプロイ名に書く",
          "質問をすべて固定の共通方針にする",
          "共通方針はシステムメッセージ、質問はユーザーメッセージ",
          "最大出力トークン数だけ指定する"
        ],
        "correct": 2,
        "reasons": [
          "呼び出し先の識別子は応答方針を指定する欄ではありません。",
          "来店者ごとに質問が異なります。",
          "固定した指示と呼び出しごとの依頼を区別できます。回答の検証も必要です。",
          "回答の長さを制限しても不明時の対応は伝わりません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/concepts/advanced-prompt-engineering"
      },
      {
        "number": 19,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Azure OpenAIのデプロイに「shop-chat」と付けました。元のモデル名とは異なります。Azureのエンドポイントに対するチャット呼び出しのmodel引数には何を渡しますか？",
        "choices": [
          "shop-chat",
          "リソースグループ名",
          "サブスクリプションID",
          "元のモデル名だけ"
        ],
        "correct": 0,
        "reasons": [
          "Azureでは対象のデプロイ名を指定します。",
          "リソースの管理単位です。",
          "契約の識別子で、利用するデプロイを指定できません。",
          "今回はデプロイ名が元のモデル名と異なります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/switching-endpoints"
      },
      {
        "number": 20,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "在庫を尋ねられたエージェントから、アプリに在庫照会関数の呼び出し要求が届きました。アプリ側で関数を実行する方式です。次に何をしますか？",
        "choices": [
          "関数の説明文を在庫数として返す",
          "モデルに在庫を推測させる",
          "関数の登録だけで照会済みと扱う",
          "引数と権限を確認して照会し、結果をエージェントに返す"
        ],
        "correct": 3,
        "reasons": [
          "説明は処理の定義で、最新の数量ではありません。",
          "照会していない数量には根拠がありません。",
          "利用可能な操作を宣言しただけでは実行されません。",
          "関数の実行結果を渡すと実際の在庫を基に回答できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-foundry/agents/how-to/tools/function-calling"
      },
      {
        "number": 21,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "研修動画の目次に、各場面の内容を表す小さな画像を並べます。Azure Content Understandingの動画解析で使う出力は？",
        "choices": [
          "発話の文字列だけ",
          "キーフレーム",
          "話者の識別子",
          "音声の言語コード"
        ],
        "correct": 1,
        "reasons": [
          "発言は読めますが画像は得られません。",
          "場面を代表する静止画をサムネイルとして利用できます。",
          "声の区別に使う情報です。",
          "使用言語を示す値です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/video/overview"
      },
      {
        "number": 22,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "窓口の録音で、話者1・話者2まで区別できています。担当者と顧客のどちらかを文脈から推定したい。音声解析に追加する機能は？",
        "choices": [
          "発話の時刻表示",
          "言語の判定",
          "話者の役割検出",
          "文章の読み上げ"
        ],
        "correct": 2,
        "reasons": [
          "いつ話したかを示します。",
          "何語を話したかを示します。",
          "会話中の役割を話者に対応付けます。氏名の特定とは別です。",
          "テキストを音声に変換します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/audio/overview"
      },
      {
        "number": 23,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Azure Content Understandingで請求書の金額を抽出しました。読み取りが不確かな金額を優先して人が確認するには？",
        "choices": [
          "抽出した金額の信頼度を使って振り分ける",
          "ファイル名順に並べる",
          "金額の大きい順だけで決める",
          "ページ数の多い文書だけ調べる"
        ],
        "correct": 0,
        "reasons": [
          "低い信頼度を確認対象にできます。高い値でも正しさの保証はありません。",
          "ファイル名は読み取りの確かさを示しません。",
          "金額の大きさと抽出の確かさは別です。",
          "1ページの書類でも読み取りミスは起こります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/document/overview"
      },
      {
        "number": 24,
        "category": "AIの概念と機能",
        "prompt": "配送先を自動で振り分けるAIが、住所の一部を読み取れない場合に処理を止め、目視確認へ回す設計です。誤配送を防ぐために最も直接重視した原則は？",
        "choices": [
          "公平性",
          "透明性",
          "包括性",
          "信頼性と安全性"
        ],
        "correct": 3,
        "reasons": [
          "集団による不利益の差を扱います。",
          "仕組みや限界を説明する観点です。",
          "多様な利用者に配慮する観点です。",
          "想定外の入力でも無理に判断せず、安全な処理に切り替えます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/responsible-use-of-ai-overview"
      },
      {
        "number": 25,
        "category": "AIの概念と機能",
        "prompt": "予約の傾向を分析するAIに、分析には不要な氏名や電話番号を渡さない方針です。どの原則に最も直接関係しますか？",
        "choices": [
          "透明性",
          "プライバシーとセキュリティ",
          "包括性",
          "公平性"
        ],
        "correct": 1,
        "reasons": [
          "利用者に仕組みや制約を伝える観点です。",
          "目的に必要な情報に絞り、個人情報の取り扱いを減らします。",
          "異なる状況の人も使えるようにします。",
          "属性によって扱いに偏りがないかを考えます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/responsible-use-of-ai-overview"
      },
      {
        "number": 26,
        "category": "AIの概念と機能",
        "prompt": "AIによる申請の審査結果に異議があった場合、誰が再審査し、最終判断を引き受けるかを組織で定めます。中心となる原則は？",
        "choices": [
          "説明責任",
          "透明性",
          "包括性",
          "プライバシーとセキュリティ"
        ],
        "correct": 0,
        "reasons": [
          "AIの判断に対して人や組織が責任を負う体制を決めます。",
          "判断の根拠を示すだけでは再審査の責任者は決まりません。",
          "多様な人の参加を支える考え方です。",
          "データの保護が中心です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/responsible-use-of-ai-overview"
      },
      {
        "number": 27,
        "category": "AIの概念と機能",
        "prompt": "会議室の予約で、利用者の希望を聞き、不足情報を質問し、空き状況を照会して確認後に予約まで進めます。最も合うAIの使い方は？",
        "choices": [
          "文書の要約だけ",
          "画像の分類だけ",
          "ツールを使うAIエージェント",
          "文章の埋め込みだけ"
        ],
        "correct": 2,
        "reasons": [
          "希望を短くしても空室を照会できません。",
          "画像の種類を当てても予約はできません。",
          "状況に応じて必要な情報を集め、外部の処理を呼び出せます。",
          "類似検索に役立ちますが予約処理は行いません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-foundry/agents/overview"
      },
      {
        "number": 28,
        "category": "AIの概念と機能",
        "prompt": "月末の夜間に数万件の自由記述をまとめて要約します。対話的な応答は不要で、まとめて依頼し後から結果を取得したい。向いている処理方式は？",
        "choices": [
          "一人ずつ対話画面で依頼",
          "音声のリアルタイム配信",
          "文書の画像化だけ",
          "非同期のバッチ処理"
        ],
        "correct": 3,
        "reasons": [
          "大量の処理をまとめて送る要件に合いません。",
          "音声の即時処理を必要としていません。",
          "形式を変えても要約は得られません。",
          "複数の依頼をまとめて送って、完了後に結果を回収できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/deployment-types"
      },
      {
        "number": 29,
        "category": "AIの概念と機能",
        "prompt": "同じ製品説明から多様な広告案を出します。temperatureを調整できるモデルで、次の語の選び方に幅を持たせたい。ほかの設定を固定したときの変更は？",
        "choices": [
          "temperatureを下げる",
          "最大出力トークン数だけ増やす",
          "temperatureを上げる",
          "モデルの表示名を変える"
        ],
        "correct": 2,
        "reasons": [
          "確率の高い候補に集中しやすくなります。",
          "出力の長さの上限を変える操作です。",
          "出力のばらつきが増える傾向があります。品質の向上を保証するものではありません。",
          "候補の選び方は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/chatgpt"
      },
      {
        "number": 30,
        "category": "AIの概念と機能",
        "prompt": "駐車場の写真で、複数の車を一台ずつ四角で囲み、画像上の位置を返したい。必要な処理は？",
        "choices": [
          "物体検出",
          "画像全体の分類",
          "画像生成",
          "文字認識"
        ],
        "correct": 0,
        "reasons": [
          "対象ごとに種類と位置を得られます。",
          "駐車場という分類だけでは一台ずつの位置は得られません。",
          "新しい画像を作る処理です。",
          "文字の領域と車体の領域は異なります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/computer-vision/concept-object-detection"
      },
      {
        "number": 31,
        "category": "AIの概念と機能",
        "prompt": "会議録から重要な文を原文のまま抜き出して短くします。言い換えずに元の文を使う方式は？",
        "choices": [
          "抽象型要約",
          "キーフレーズ抽出",
          "感情分析",
          "抽出型要約"
        ],
        "correct": 3,
        "reasons": [
          "新たな表現で要点をまとめることがあります。",
          "重要な語句が中心で、文の選択とは異なります。",
          "発言が肯定的か否定的かを調べます。",
          "入力から代表的な文を選びます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/language-service/summarization/overview"
      },
      {
        "number": 32,
        "category": "AIの概念と機能",
        "prompt": "文章生成モデルが「本日の営業は」に続く案内文を書くとき、文章を組み立てる基本的な仕組みは？",
        "choices": [
          "学習資料から必ず同じ一文を探してコピーする",
          "文脈から次のトークンの確率を求め、選択を繰り返す",
          "必ず店舗の最新情報を検索する",
          "単語をすべて同じ確率で選ぶ"
        ],
        "correct": 1,
        "reasons": [
          "既存の一文の検索だけでなく新しい文を作れます。",
          "入力と生成済みの部分を手がかりに続きを作ります。",
          "検索機能との連携がなければ最新情報を確認できません。",
          "文脈に応じて候補の確率は異なります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/agent-framework/journey/llm-fundamentals"
      },
      {
        "number": 33,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "チャットの応答で、文の途中で切れた理由を調べています。Chat Completionsのfinish_reasonがlengthでした。何を優先して確認しますか？",
        "choices": [
          "生成上限と残りのコンテキスト容量",
          "認証用の資格情報だけ",
          "音声の再生速度",
          "デプロイの表示色"
        ],
        "correct": 0,
        "reasons": [
          "トークンの上限に達した可能性があります。",
          "認証エラーなら通常は応答の生成自体が始まりません。",
          "文字の生成が終わった理由とは関係ありません。",
          "表示上の設定は生成の上限に影響しません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/chatgpt"
      },
      {
        "number": 34,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "履歴を自動保存しないChat Completionsで、利用者が「さっきの案を短くして」と入力しました。前の案を特定できるようにする方法は？",
        "choices": [
          "同じモデル名だけを指定する",
          "関連する直前の依頼と回答を今回のメッセージに含める",
          "出力上限を大きくするだけ",
          "画面上の過去の吹き出しだけ残す"
        ],
        "correct": 1,
        "reasons": [
          "モデル名に会話の内容は含まれません。",
          "参照対象を文脈としてモデルに渡せます。",
          "前回の案を復元する仕組みではありません。",
          "画面に表示されてもリクエストに含まれなければ参照できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/chatgpt"
      },
      {
        "number": 35,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "抽出した「商品名」と「個数」を後続アプリへ渡します。対応モデルで、必須項目と値の型を指定したJSONスキーマに沿わせたい。何を使いますか？",
        "choices": [
          "JSONモードだけ",
          "ストリーミングだけ",
          "構造化出力",
          "最大トークン数だけ"
        ],
        "correct": 2,
        "reasons": [
          "有効なJSONでも必要なキーや型がそろうとは限りません。",
          "応答の受け取り方を変える機能です。",
          "指定したスキーマに合わせられます。値が原文と合うかは別途確認します。",
          "長さの制限では項目を指定できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/structured-outputs"
      },
      {
        "number": 36,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Azure Languageで複数の文章をまとめて言語判定します。入力と応答を確実に対応付けるため、各文書に異なる値を設定する項目は？",
        "choices": [
          "検出された言語名",
          "信頼度スコア",
          "共通のエンドポイント",
          "文書のid"
        ],
        "correct": 3,
        "reasons": [
          "同じ言語の文書が複数あります。",
          "同じ値になることがあり、事前にも決まりません。",
          "送信先は同じでも文書は異なります。",
          "結果に含まれるIDで元の文書を特定できます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/language-service/language-detection/how-to/call-api"
      },
      {
        "number": 37,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Azure Speechで店内放送を作ります。商品名と価格の間だけ短い間を入れたい。SSMLで何を使いますか？",
        "choices": [
          "voice要素",
          "break要素",
          "lang要素",
          "本文全体の音量変更"
        ],
        "correct": 1,
        "reasons": [
          "読み上げる音声を選びます。",
          "指定した場所に休止を挿入できます。",
          "読み上げる言語を指定します。",
          "音の大きさを変えても指定箇所に間は入りません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/speech-service/speech-synthesis-markup-structure"
      },
      {
        "number": 38,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "外国語の研修で、画面に出した例文を受講者が読み上げます。Azure Speechで、例文と比べた発音の正確さや流暢さを評価する機能は？",
        "choices": [
          "話者の区別",
          "テキスト読み上げ",
          "発音評価",
          "言語識別"
        ],
        "correct": 2,
        "reasons": [
          "発言者ごとに音声を分けます。",
          "お手本の音声を作れますが、受講者の発音を採点しません。",
          "お手本のテキストを指定して読み上げの評価を取得できます。",
          "何語かを判別しても発音の正確さは測れません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/speech-service/how-to-pronunciation-assessment"
      },
      {
        "number": 39,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "社内規程のPDFを検索し、関係する箇所を参照して答えるエージェントを作ります。Foundryで登録したファイルを対象にするツールは？",
        "choices": [
          "ファイル検索",
          "公開Web検索だけ",
          "画像生成",
          "音声合成"
        ],
        "correct": 0,
        "reasons": [
          "登録文書から質問に関連する記述を取り出せます。",
          "一般公開していない規程にはアクセスできません。",
          "文書の内容を検索する機能ではありません。",
          "回答を読み上げる機能で、規程を調べることはできません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-foundry/agents/how-to/tools/file-search"
      },
      {
        "number": 40,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "商品イメージを生成する際、同じ構図のまま背景だけを変えたい。マスク編集対応モデルに元画像と指示を渡すとき、変更したい範囲を伝える入力は？",
        "choices": [
          "出力ファイル形式",
          "出力する画像の枚数",
          "画像の縦横サイズだけ",
          "編集範囲を表すマスク画像"
        ],
        "correct": 3,
        "reasons": [
          "保存方法を指定しても編集場所は伝わりません。",
          "候補数を変えても対象範囲は決まりません。",
          "全体の寸法だけでは背景を区別できません。",
          "変更対象を示せます。指定外が完全に保たれたかも確認します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/dall-e"
      }
    ]
  }
};
