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
      }
    ]
  }
};
