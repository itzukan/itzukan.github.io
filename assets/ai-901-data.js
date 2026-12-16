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
      },
      {
        "number": 41,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Foundry SDKのAIProjectClientを初期化します。開発用と本番用で同名のモデルを使っているとき、どちらのプロジェクトに接続するかを指定する値は？",
        "choices": [
          "モデルの表示名",
          "プロジェクトのエンドポイント",
          "入力できるトークン数",
          "利用者の質問文"
        ],
        "correct": 1,
        "reasons": [
          "同名のモデルは別のプロジェクトにも存在できます。",
          "接続先のリソースとプロジェクトを示すURLです。",
          "処理できる文章量の情報です。",
          "モデルに渡す内容であり、接続先を特定する設定ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-foundry/quickstarts/get-started-code"
      },
      {
        "number": 42,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "PythonでFoundry SDKを使う例にあるDefaultAzureCredentialの役割は？",
        "choices": [
          "モデルの回答を自動採点する",
          "プロジェクトを新しく作る",
          "環境で利用できる資格情報を使って認証する",
          "モデルを自動で選ぶ"
        ],
        "correct": 2,
        "reasons": [
          "認証と回答の評価は別です。",
          "接続用の資格情報を渡すだけでプロジェクトは作成されません。",
          "Azure Identityが利用可能な認証手段を順に試します。権限の付与は別途必要です。",
          "モデルの選択は呼び出し側の設定です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-foundry/quickstarts/get-started-code"
      },
      {
        "number": 43,
        "category": "AIの概念と機能",
        "prompt": "問い合わせが一日中ほぼ一定量あり、処理能力をあらかじめ確保したい。Microsoft Foundryのモデル展開で、処理能力の単位を事前に割り当てる方式は？",
        "choices": [
          "標準の従量課金だけ",
          "バッチ処理",
          "モデル名の変更",
          "プロビジョニング済みの展開"
        ],
        "correct": 3,
        "reasons": [
          "使用量に応じて支払いますが、専用の処理能力をPTUで割り当てません。",
          "非同期にまとめて処理する方式です。",
          "処理能力の予約にはなりません。",
          "PTUで処理能力を確保する方式です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/deployment-types"
      },
      {
        "number": 44,
        "category": "AIの概念と機能",
        "prompt": "社内方針で推論処理を指定した一つのAzureリージョン内に限定します。対象モデルは各方式に対応しています。どの展開を選びますか？",
        "choices": [
          "リージョン指定のStandard",
          "Global Standard",
          "Data Zone Standard",
          "Global Batch"
        ],
        "correct": 0,
        "reasons": [
          "選んだリージョンで推論を処理します。",
          "複数地域の基盤で処理される場合があります。",
          "指定ゾーン内でもリージョンが複数あり得ます。",
          "世界規模の非同期処理で、単一リージョンに限定できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/deployment-types"
      },
      {
        "number": 45,
        "category": "AIの概念と機能",
        "prompt": "検索用に保存した文書ベクトルをそのまま使い、質問との類似度を比較します。質問をベクトルにする際の適切な選択は？",
        "choices": [
          "次元数さえ同じなら無関係なモデルを使う",
          "質問の文字コードを数値にして並べる",
          "文書と同じ埋め込みモデルと次元設定を使う",
          "文書ごとに別のモデルで質問を変換する"
        ],
        "correct": 2,
        "reasons": [
          "同じ長さでも各次元の意味が一致する保証はありません。",
          "意味の近さを表すベクトルと比較できません。",
          "同じ表現空間で比較できます。",
          "既存の文書ベクトルとの対応が崩れます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/concepts/understand-embeddings"
      },
      {
        "number": 46,
        "category": "AIの概念と機能",
        "prompt": "毎週変わる商品規程を参照し、回答の根拠も示したい。モデルの重みを更新せず、質問のたびに関連資料を探して回答に使う方法は？",
        "choices": [
          "追加学習だけ",
          "検索拡張生成（RAG）",
          "出力上限の引き上げ",
          "画像の解像度変更"
        ],
        "correct": 1,
        "reasons": [
          "モデルの重みを調整する方式で、質問時の資料検索とは異なります。",
          "検索した内容を生成時の文脈に加えます。",
          "最新資料を取得する手段にはなりません。",
          "文書検索と回答生成を連携できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/search/retrieval-augmented-generation-overview"
      },
      {
        "number": 47,
        "category": "AIの概念と機能",
        "prompt": "「来週の予約を取り消したい」という発言から、実行したい操作を判定します。会話言語理解で「予約取消」に相当する要素は？",
        "choices": [
          "発話そのもの",
          "日時のエンティティ",
          "感情スコア",
          "意図（インテント）"
        ],
        "correct": 3,
        "reasons": [
          "入力された文全体を指します。",
          "「来週」という条件を表します。",
          "好意的かどうかで取消操作は決まりません。",
          "利用者が達成したい目的を表します。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/language-service/conversational-language-understanding/overview"
      },
      {
        "number": 48,
        "category": "AIの概念と機能",
        "prompt": "数千件のアンケートを文章単位で肯定・否定・中立に分け、月別に割合を比較します。最も直接使える機能は？",
        "choices": [
          "翻訳",
          "固有表現認識",
          "感情分析",
          "要約"
        ],
        "correct": 2,
        "reasons": [
          "言語を変えても評価は分類されません。",
          "地名や組織名などを抽出します。",
          "文章の評価傾向を判定します。",
          "文を短くしても評価区分が付くとは限りません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/language-service/sentiment-opinion-mining/overview"
      },
      {
        "number": 49,
        "category": "AIの概念と機能",
        "prompt": "海外店舗の発表を英語の音声で受け取り、日本語の字幕をほぼリアルタイムに出したい。音声入力から別言語のテキストまでを扱う機能は？",
        "choices": [
          "音声翻訳",
          "同一言語での文字起こしだけ",
          "音声合成だけ",
          "話者の識別だけ"
        ],
        "correct": 0,
        "reasons": [
          "話された内容を認識し、目的言語のテキストを生成できます。",
          "英語の文字列が得られても日本語にはなりません。",
          "文章を読み上げる処理です。",
          "話者を区別しても翻訳はできません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/speech-service/speech-translation"
      },
      {
        "number": 50,
        "category": "AIの概念と機能",
        "prompt": "通販の各商品写真について、視覚に頼らず内容を把握できる短い説明文の下書きを作ります。画像から直接何を生成しますか？",
        "choices": [
          "物体の座標だけ",
          "画像キャプション",
          "画像内の文字だけ",
          "画像の縮小版"
        ],
        "correct": 1,
        "reasons": [
          "位置の数値だけでは内容を説明できません。",
          "写真の内容を自然な文で表します。公開前に商品との一致を確認します。",
          "印字のない写真では商品の外観が伝わりません。",
          "画像の大きさを変えても文章にはなりません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/computer-vision/concept-describing-images"
      },
      {
        "number": 51,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Azure Speech SDKで長時間の講演を、途中に無音の区間があっても終了操作まで書き起こします。どの方式が適切ですか？",
        "choices": [
          "単発認識を最初に一度だけ呼ぶ",
          "テキストを音声に変換する",
          "最初の認識結果だけ保存する",
          "連続認識で確定した発話を順次受け取る"
        ],
        "correct": 3,
        "reasons": [
          "一つの発話が終わると認識が終了します。",
          "処理の向きが逆です。",
          "後半の発言が記録されません。",
          "発話が複数あっても停止まで認識を続けられます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/speech-service/how-to-recognize-speech"
      },
      {
        "number": 52,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "短い音声入力の処理結果がSpeech SDKのNoMatchでした。予約アプリではどう扱いますか？",
        "choices": [
          "空欄を正式な予約内容として確定する",
          "必ず認証エラーだと表示する",
          "認識できなかったと伝え、再入力を促す",
          "前の利用者の入力を流用する"
        ],
        "correct": 2,
        "reasons": [
          "利用者の意図を確認できていません。",
          "NoMatchだけで接続の資格情報が原因とは判断できません。",
          "有効な発話の認識結果が得られていません。",
          "今回の発言を表す情報ではありません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/speech-service/how-to-recognize-speech"
      },
      {
        "number": 53,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "音声入力対応のモデルに利用者の質問を音声のまま渡します。Chat Completionsで、音声データとその形式を含めるコンテンツの種類は？",
        "choices": [
          "input_audio",
          "image_url",
          "textだけ",
          "出力音声のvoiceだけ"
        ],
        "correct": 0,
        "reasons": [
          "音声データと形式を指定する入力です。",
          "画像を参照するための入力です。",
          "文字起こしをしていない音声を通常の文章としては渡せません。",
          "返す声の指定だけでは質問の音声が届きません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/foundry/openai/audio-completions-quickstart"
      },
      {
        "number": 54,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "長い回答が完成する前から、届いた部分を順次チャット画面に表示します。対応するChat Completionsで選ぶ方法は？",
        "choices": [
          "応答全体を待ってから文字を一つずつ描く",
          "同じ質問を何度も並列送信する",
          "会話履歴を毎回削除する",
          "ストリーミングで差分を順に表示する"
        ],
        "correct": 3,
        "reasons": [
          "最初の表示まで回答全体を待つことになります。",
          "別々の回答が生成され、一つの回答の続きにはなりません。",
          "出力を受け取る方式は変わりません。",
          "応答を小分けに受け取れます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/chatgpt"
      },
      {
        "number": 55,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "問い合わせ文を自社独自の短い分類コードで返したい。少数例プロンプティングを試すには指示に何を追加しますか？",
        "choices": [
          "未分類の文章だけを数件",
          "入力文と正しい分類コードの組を数件",
          "担当部署の人数だけ",
          "同じ指示文を数回複製"
        ],
        "correct": 1,
        "reasons": [
          "どのコードに対応するかが分かりません。",
          "具体的な入出力例で分類方法と書式を示せます。",
          "分類例になりません。",
          "指示を繰り返しても入出力の手本は増えません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/concepts/prompt-engineering"
      },
      {
        "number": 56,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "画像対応モデルで、倉庫の写真全体の大まかな色合いだけを判定します。細部よりも画像処理のトークン消費を抑えたい。detailにlowとhighを指定できるときの選択は？",
        "choices": [
          "highを指定する",
          "同じ画像を複数回添付する",
          "lowを指定する",
          "出力文字数だけを減らす"
        ],
        "correct": 2,
        "reasons": [
          "細部を追加で処理するため消費が増える場合があります。",
          "画像の入力が重複します。",
          "低い解像度で十分な処理に適します。",
          "画像入力の詳細度は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/openai/how-to/gpt-with-vision"
      },
      {
        "number": 57,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "請求書の明細を取り込みます。商品名と数量が行ごとに対応するように、列の見出しと行の構造も得たい。どの解析結果を利用しますか？",
        "choices": [
          "表のセルと行・列の位置情報",
          "文書全体の文字数",
          "ページごとの画像サイズ",
          "請求書の合計金額だけ"
        ],
        "correct": 0,
        "reasons": [
          "同じ行の項目を関連付けられます。",
          "明細の対応が分かりません。",
          "セルの内容は含まれません。",
          "個々の品目と数量は復元できません。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/content-understanding/document/overview"
      },
      {
        "number": 58,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "研修動画の文字起こしで見つけた一文を押すと、該当する発話の開始位置へ移動させたい。字幕データの何を利用しますか？",
        "choices": [
          "話者の番号だけ",
          "動画の総再生時間だけ",
          "字幕の文字数だけ",
          "該当区間の開始タイムスタンプ"
        ],
        "correct": 3,
        "reasons": [
          "同じ人が何度も話す場合に時刻を特定できません。",
          "発話ごとの位置は分かりません。",
          "読み上げ速度や無音の長さが異なります。",
          "動画の再生位置と字幕を対応付けられます。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-services/content-understanding/video/overview"
      },
      {
        "number": 59,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "旅費案内のエージェントに、申請規程を調べる機能だけを持たせたい。申請の登録や取消は業務担当者が行います。どの構成が適切ですか？",
        "choices": [
          "登録と取消の機能も付け、使わないよう文章で頼む",
          "規程の参照に必要な読み取り機能だけを与える",
          "規程を参照せずモデルの推測だけで答える",
          "担当者の全権限を共用する"
        ],
        "correct": 1,
        "reasons": [
          "不要な操作権限が残ります。",
          "調査に必要な機能に絞り、業務データの変更権限を持たせません。",
          "自社規程との照合ができません。",
          "調査に不要な操作まで可能になります。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-foundry/agents/overview"
      },
      {
        "number": 60,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "テスト用のエージェントをアプリから呼び出します。同じ利用者の追加質問だけに過去のやり取りを引き継ぎたい。会話IDを使う構成で適切な管理方法は？",
        "choices": [
          "会話ごとにIDを分け、同じ会話の続きだけで再利用する",
          "全利用者に一つの会話IDを使う",
          "毎回新しい会話を作って履歴を渡さない",
          "モデル名を会話IDの代わりにする"
        ],
        "correct": 0,
        "reasons": [
          "利用者と会話を対応させ、ほかの会話の文脈と分離します。",
          "無関係なやり取りが混ざります。",
          "直前のやり取りを参照できません。",
          "利用するモデルが同じでも会話は別です。"
        ],
        "reference": "https://learn.microsoft.com/ja-jp/azure/ai-foundry/agents/quickstart"
      },
      {
        "number": 61,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "講演の字幕で「本日」「本日は」「本日は晴れです」と同じ発話が何度も残ります。Speech SDKで途中経過を見せながら、認識に成功した発話を一度だけ残すには？",
        "choices": [
          "Recognizingのたびに追記する",
          "Recognizingで仮表示を更新し、Recognizedで確定する",
          "Recognizedの結果だけを表示する",
          "SessionStartedの時点で字幕を確定する"
        ],
        "correct": 1,
        "reasons": [
          "途中の候補に同じ語が含まれ、重複します。",
          "発話中は同じ行を書き換え、認識が完了したら確定した文を残せます。",
          "確定文だけでは発話中の候補が見えません。",
          "セッション開始時には発話内容がまだ分かりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/get-speech-recognition-results"
      },
      {
        "number": 62,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Azure Speechで店員と客の会話教材を読み上げます。1つのSSML文書で、役ごとに別の合成音声を指定するには？",
        "choices": [
          "breakで間を変える",
          "prosodyで速さを変える",
          "各せりふをvoiceで囲み、別々の音声を指定する",
          "emphasisで単語を強調する"
        ],
        "correct": 2,
        "reasons": [
          "間を空けても同じ声で続きます。",
          "読み上げ速度を調整しても音声の種類は切り替わりません。",
          "voice要素のname属性で、その部分を読む音声を指定できます。",
          "強調したい箇所を指定する機能です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-synthesis-markup-voice"
      },
      {
        "number": 63,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "展示会の音声受付で、新製品の固有名詞だけが一般の単語に聞き違えられます。モデルを再学習せず、会場ごとに数個の製品名を認識しやすくするには？",
        "choices": [
          "認識前に製品名のフレーズリストを渡す",
          "認識後に重要な語句を抽出する",
          "発話を話者ごとに分ける",
          "製品名の読み上げ速度を下げる"
        ],
        "correct": 0,
        "reasons": [
          "候補語の重みを高めることで、認識されやすくできます。正確さの保証はありません。",
          "誤認識済みの文章から語句を抽出しても認識時の候補は変わりません。",
          "誰が話したかを区別する処理です。",
          "音声合成の設定で、マイク入力の認識には影響しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/improve-accuracy-phrase-list"
      },
      {
        "number": 64,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "絵本の読み上げアプリで、合成音声の再生位置に合わせ、読んでいる単語だけに下線を引きます。Speech SDKで単語の開始時刻と本文中の位置を得るイベントは？",
        "choices": [
          "SynthesisStarted",
          "SynthesisCompleted",
          "VisemeReceived",
          "WordBoundary"
        ],
        "correct": 3,
        "reasons": [
          "合成処理の開始だけでは各単語の時刻が分かりません。",
          "合成全体の完了を知らせます。",
          "発音に伴う口の形を示します。",
          "単語境界の音声オフセットとテキスト位置を取得し、再生時刻に合わせて下線を移せます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-speech-synthesis"
      },
      {
        "number": 65,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "案内キャラクターの口を、合成音声の発音に合わせて動かします。対応する音声で、口の形とそのタイミングを得るには？",
        "choices": [
          "音声の音量と長さ",
          "文の開始位置と文字数",
          "VisemeReceivedの口形IDと音声オフセット",
          "読み上げの声の種類と速さ"
        ],
        "correct": 2,
        "reasons": [
          "同じ音量でも母音によって口の形は違います。",
          "文の位置だけでは発音ごとの形が分かりません。",
          "ビジームは発音に対応する口の形です。音声内の時刻に合わせて切り替えられます。",
          "声と速さを指定しても口の動きの時系列は得られません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-speech-synthesis"
      },
      {
        "number": 66,
        "category": "AIの概念と機能",
        "prompt": "長い面談記録から、複数の発言をまとめて新しい短い文に書き直します。原文にない言い回しも使える要約方式は？",
        "choices": [
          "抽出型要約",
          "固有表現認識",
          "キーフレーズ抽出",
          "抽象型要約"
        ],
        "correct": 3,
        "reasons": [
          "元の文を選んで並べる方式です。",
          "人名や場所などの種類を識別します。",
          "重要な語句が得られますが、文にはまとめません。",
          "要点を組み合わせて簡潔な文章を生成できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/summarization/overview"
      },
      {
        "number": 67,
        "category": "AIの概念と機能",
        "prompt": "記事中の「ジャガー」が動物を指すのか、自動車ブランドを指すのかを文脈から判断し、対応する百科事典の項目を示したい。どの処理が適切ですか？",
        "choices": [
          "エンティティリンク",
          "言語検出",
          "文字認識",
          "感情分析"
        ],
        "correct": 0,
        "reasons": [
          "同じ表記でも文脈に合う知識ベースの項目に結び付けます。",
          "文章の言語が分かっても語の意味は決まりません。",
          "画像から文字を読み取る処理です。",
          "文章の肯定・否定などを推定します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/entity-linking/overview"
      },
      {
        "number": 68,
        "category": "AIの概念と機能",
        "prompt": "「配送が遅れ、請求額も違う」というメールを、配送担当と請求担当の両方の一覧に載せます。1通のまま複数の分類を付けるには？",
        "choices": [
          "要約",
          "言語検出",
          "マルチラベル分類",
          "単一ラベル分類"
        ],
        "correct": 2,
        "reasons": [
          "内容を短くしても担当別のラベルは付きません。",
          "メールの言語と担当部署は別の情報です。",
          "1件に配送と請求の両方を付与できます。",
          "最も当てはまる1種類に絞られます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/custom-text-classification/overview"
      },
      {
        "number": 69,
        "category": "AIの概念と機能",
        "prompt": "架空の記録「発熱はない。せきがある」から、発熱という語を拾ったうえで、記述が否定されていることも区別したい。必要な分析は？",
        "choices": [
          "原文の言語判定",
          "言及された症状の肯定・否定の検出",
          "症状名の出現回数の集計",
          "文章全体の感情分析"
        ],
        "correct": 1,
        "reasons": [
          "日本語だと分かっても否定の対象は分かりません。",
          "記述がその症状の存在を否定していると判断できます。",
          "どちらの語も1回ずつで、否定の有無が失われます。",
          "書き手の感情と症状の有無は異なります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/text-analytics-for-health/overview"
      },
      {
        "number": 70,
        "category": "AIの概念と機能",
        "prompt": "記録に薬剤Aと薬剤B、二つの用量が書かれています。名称と数値は抽出済みです。どの用量がどの薬剤に対応するかを取り出す処理は？",
        "choices": [
          "文字起こし",
          "匿名化",
          "文書の分類",
          "関係抽出"
        ],
        "correct": 3,
        "reasons": [
          "音声を文字に変える段階の処理です。",
          "個人を特定できる情報を伏せる処理です。",
          "文書に分類を付けても項目間の対応は得られません。",
          "薬剤と用量のような項目同士の対応を抽出します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/text-analytics-for-health/overview"
      },
      {
        "number": 71,
        "category": "AIの概念と機能",
        "prompt": "EUのデータゾーン内で複数リージョンを使って推論を振り分けたい。対話型で従量課金を希望し、対象モデルは各方式に対応しています。選ぶ展開方式は？",
        "choices": [
          "Data Zone Batch",
          "EUのData Zone Standard",
          "Global Standard",
          "単一リージョンのStandard"
        ],
        "correct": 1,
        "reasons": [
          "ゾーンは指定できますが、非同期の一括処理用です。",
          "指定ゾーン内で動的に処理先を選べる従量課金方式です。",
          "推論先がEUに限定されません。",
          "一つのリージョンに固定されます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/deployment-types"
      },
      {
        "number": 72,
        "category": "AIの概念と機能",
        "prompt": "レビュー「昨日届いた。箱は白い。」には評価がなく、別のレビュー「操作は簡単。音はうるさい。」には肯定と否定が混在します。前者の各文が中立、後者が肯定文と否定文に判定された場合、Azure Languageの文書ラベルは順にどれですか？",
        "choices": [
          "中立、混合",
          "混合、中立",
          "中立、中立",
          "肯定、否定"
        ],
        "correct": 0,
        "reasons": [
          "全て中立なら中立、肯定文と否定文があれば混合です。",
          "評価がない場合と両方ある場合が逆です。",
          "肯定と否定は相殺して中立にはなりません。",
          "前者に肯定文はなく、後者の最後の文だけでも決まりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/sentiment-opinion-mining/how-to/call-api"
      },
      {
        "number": 73,
        "category": "AIの概念と機能",
        "prompt": "入力と出力の合計上限が8,192トークンのモデルで、指示と会話履歴を含めて入力に6,000トークン使いました。ほかに消費はなく、出力単独の上限は4,096です。出力に使える最大量は？",
        "choices": [
          "6,000",
          "8,192",
          "2,192",
          "4,096"
        ],
        "correct": 2,
        "reasons": [
          "これは使用済みの入力分です。",
          "これは入出力を合わせた枠です。",
          "合計上限から入力分を引くと2,192で、出力単独の上限内です。",
          "入力と合わせると10,096で合計上限を超えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/chatgpt"
      },
      {
        "number": 74,
        "category": "AIの概念と機能",
        "prompt": "チラシ用に、手書きの下絵の構図を参考にして新しいカラーイラストを作ります。下絵と文章を直接渡したいとき、モデル選定で必須の組み合わせは？",
        "choices": [
          "文章入力のみで画像を出力できる",
          "画像を入力して文章のみ出力できる",
          "文章を入力して音声を出力できる",
          "画像と文章を入力でき、画像を出力できる"
        ],
        "correct": 3,
        "reasons": [
          "下絵を直接渡せません。",
          "下絵を説明できても完成画像を返せません。",
          "必要な出力はイラストです。",
          "下絵と指示を両方受け取り、新しい絵を返せます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/dall-e"
      },
      {
        "number": 75,
        "category": "AIの概念と機能",
        "prompt": "観光案内AIに宿泊予約の確定機能はありません。「予約しました」と誤案内しないよう、対応範囲外の依頼に対する方針として最も具体的なのは？",
        "choices": [
          "予約は確定できないと伝え、公式の予約窓口を案内する",
          "親しみやすい言葉で答える",
          "回答を必ず二文に収める",
          "観光地に詳しい案内役として振る舞う"
        ],
        "correct": 0,
        "reasons": [
          "できない操作と、その場合に案内する先が明確です。公開前には応答も検証します。",
          "口調を指定しても予約の扱いが決まりません。",
          "長さの指定では確定したと誤って答える可能性が残ります。",
          "役割だけでは範囲外の依頼への対応が決まりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/advanced-prompt-engineering"
      },
      {
        "number": 76,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Chat Completionsで回答の一部が返らず、finish_reason が content_filter でした。画面に示す説明として適切なのは？",
        "choices": [
          "回答は最後まで正常に生成されました",
          "フィルターにより内容が省かれました",
          "出力文字数の上限に達しました",
          "利用者が通信を切断しました"
        ],
        "correct": 1,
        "reasons": [
          "完全な回答として表示すると誤解を招きます。",
          "フィルターによる省略を表す終了理由です。",
          "長さによる打ち切りはlengthです。",
          "利用者による切断を示す値ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/chatgpt"
      },
      {
        "number": 77,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "チャットの料金分析で、直前のリクエストの入力分だけを集計します。Chat Completionsのusageで読む値は？",
        "choices": [
          "total_tokens",
          "finish_reason",
          "prompt_tokens",
          "completion_tokens"
        ],
        "correct": 2,
        "reasons": [
          "入力と出力の合計です。",
          "応答が終了した理由で、数量ではありません。",
          "履歴や指示を含め、入力側のトークン数を表します。",
          "生成された出力側の数です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/chatgpt"
      },
      {
        "number": 78,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Chat Completionsの会話履歴を自分で組み立てます。利用者が「2番を詳しく」と尋ねたので、直前にモデルが返した候補一覧も履歴に入れます。その一覧に付けるroleは？",
        "choices": [
          "assistant",
          "user",
          "system",
          "tool"
        ],
        "correct": 0,
        "reasons": [
          "モデルの前回の発言として履歴に戻します。",
          "利用者の発言に使います。",
          "アプリの指示に使います。",
          "外部ツールが返した結果に使います。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/prompt-engineering"
      },
      {
        "number": 79,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "画像生成で、正方形の試作品を横長のバナーに作り直します。使用モデルが各寸法に対応するとき、縦横比を直接指定できる設定は？",
        "choices": [
          "qualityをhighにする",
          "出力形式をPNGにする",
          "生成枚数を1枚にする",
          "sizeを1536x1024にする"
        ],
        "correct": 3,
        "reasons": [
          "画質の設定で縦横比は指定できません。",
          "保存形式を変えても横長にはなりません。",
          "枚数と寸法は独立です。",
          "幅が高さより大きい寸法を指定しています。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/dall-e"
      },
      {
        "number": 80,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "画像生成APIがb64_jsonに画像データを返しました。画像ファイルとして保存するための処理は？",
        "choices": [
          "値をもう一度Base64に変換する",
          "Base64をデコードしてバイト列を書き込む",
          "値をURLとしてダウンロードする",
          "値をそのままテキストファイルに保存し拡張子を変える"
        ],
        "correct": 1,
        "reasons": [
          "二重に符号化しても画像には戻りません。",
          "符号化された画像を元のバイト列に戻して保存します。",
          "この値は画像の所在を示すURLではありません。",
          "拡張子だけ変えても中身は文字列のままです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/dall-e"
      },
      {
        "number": 81,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "紙の申込書を取り込みました。参加希望日の候補は全て印刷されています。Azure AI Content Understandingで、どの日にチェックが付いているかを判別するために使う情報は？",
        "choices": [
          "候補の印刷文字だけ",
          "選択マークの状態",
          "ページの向き",
          "段落の数"
        ],
        "correct": 1,
        "reasons": [
          "全候補の文字が読めても選ばれた日は区別できません。",
          "チェック欄の選択状態を対応する日付と組み合わせて判断できます。",
          "回転の補正には役立ちますがチェックの有無は分かりません。",
          "文章の構成と選択内容は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/document/overview"
      },
      {
        "number": 82,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "配送伝票の追跡番号は文字では印刷されておらず、バーコードにだけ格納されています。Azure AI Content Understandingで、番号の値を取り出す機能は？",
        "choices": [
          "段落抽出",
          "選択マークの検出",
          "バーコードの検出とデコード",
          "図の位置の取得だけ"
        ],
        "correct": 2,
        "reasons": [
          "本文の抽出では符号化された番号は得られません。",
          "チェック欄の選択状態を扱う機能です。",
          "対応形式のバーコードを読み取り、格納された値に戻します。",
          "画像の場所が分かっても番号の読み取りは別に必要です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/document/overview"
      },
      {
        "number": 83,
        "category": "AIの概念と機能",
        "prompt": "写真一覧の背景色を、写真の中で大きな面積を占める色に合わせたい。画像解析で利用する情報は？",
        "choices": [
          "主要な色",
          "物体の数",
          "画像の説明文の長さ",
          "文字の位置"
        ],
        "correct": 0,
        "reasons": [
          "画像内で目立つ色を配色の参考にできます。",
          "個数と色の面積は別の情報です。",
          "文章の長さから色は判断できません。",
          "文字の位置だけでは背景の配色は分かりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/concept-detecting-color-schemes"
      },
      {
        "number": 84,
        "category": "AIの概念と機能",
        "prompt": "旅行写真に「海」「空」「船」など複数の検索用キーワードを付けます。説明文も対象の位置も不要です。最も直接的な処理は？",
        "choices": [
          "画像キャプションの生成",
          "文字認識",
          "画像の切り抜き",
          "画像のタグ付け"
        ],
        "correct": 3,
        "reasons": [
          "文章を作るため、検索語に分ける処理が別に必要です。",
          "写真に印刷された文字が対象です。",
          "画像の範囲を変えても検索語は得られません。",
          "写っている物や場面を複数の語で表せます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/concept-tagging-images"
      },
      {
        "number": 85,
        "category": "AIの概念と機能",
        "prompt": "横長の写真を正方形のサムネイルにします。端にいる主役が切れないよう、写真ごとに注目領域を推定して切り抜く方法は？",
        "choices": [
          "横幅だけ縮める",
          "画像の圧縮率を上げる",
          "スマートクロップ",
          "中央を固定して切り抜く"
        ],
        "correct": 2,
        "reasons": [
          "縦横の比率が崩れてしまいます。",
          "ファイル容量を減らしても構図は変わりません。",
          "被写体の位置を考慮して切り抜く範囲を選びます。",
          "主役が端にいると外れることがあります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/concept-generating-thumbnails"
      },
      {
        "number": 86,
        "category": "AIの概念と機能",
        "prompt": "検索語と記事を同じモデルでベクトル化しました。コサイン類似度が記事Aは0.82、Bは0.34、Cは0.61です。類似度だけで上位2件を返す順番は？",
        "choices": [
          "A、B",
          "A、C",
          "B、C",
          "C、A"
        ],
        "correct": 1,
        "reasons": [
          "Bの値はCより低く、3番目です。",
          "類似度が高い順に0.82、0.61です。",
          "距離と違い、この類似度では小さいほど近いわけではありません。",
          "上位の2件ですが順序が逆です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/understand-embeddings"
      },
      {
        "number": 87,
        "category": "AIの概念と機能",
        "prompt": "毎回の指示だけでは自社独自の文章の調子が安定しません。品質を確認した入力と理想の回答の組が多数あり、対応モデル自体を追加学習させたい。どの方法ですか？",
        "choices": [
          "検索で最新資料を渡す",
          "出力の上限を増やす",
          "指示に例を1件添える",
          "教師ありファインチューニング"
        ],
        "correct": 3,
        "reasons": [
          "情報を補えますが、モデルを追加学習する処理ではありません。",
          "長さの制約を変えても文体は学習しません。",
          "その場で例を提示する方法で、学習済みの重みは変えません。",
          "入力と望ましい出力の組から応答の傾向を学習させます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/fine-tuning"
      },
      {
        "number": 88,
        "category": "AIの概念と機能",
        "prompt": "「次のレビューを肯定か否定に分類してください」とだけ指示し、分類対象を渡しました。正解例は一つも示していません。どの方式ですか？",
        "choices": [
          "ゼロショット",
          "ワンショット",
          "フューショット",
          "追加学習"
        ],
        "correct": 0,
        "reasons": [
          "解き方の例を示さず、指示と対象だけを渡しています。",
          "分類対象そのものは正解付きの見本ではありません。",
          "入力と正解の例を複数示す方法です。",
          "モデルを訓練する作業は行っていません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/prompt-engineering"
      },
      {
        "number": 89,
        "category": "AIの概念と機能",
        "prompt": "サポートの対話記録を引き継ぎます。「顧客が困っていたこと」と「担当者がどう解決したか」を分けて短く残すには？",
        "choices": [
          "キーフレーズ抽出",
          "会話の問題点と解決策の要約",
          "顧客の感情分析",
          "発言者の区別"
        ],
        "correct": 1,
        "reasons": [
          "重要語の一覧では問題と対応の関係が抜けやすくなります。",
          "相談内容と対応結果を別の要点としてまとめます。",
          "満足・不満の傾向だけでは対応内容が分かりません。",
          "誰が話したかを分けても内容は短くなりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/summarization/overview"
      },
      {
        "number": 90,
        "category": "AIの概念と機能",
        "prompt": "請求書から読み取った金額をクリックすると、元のPDFで該当箇所を囲む仕組みを作ります。抽出値と一緒に保存すべき情報は？",
        "choices": [
          "文書全体の文字数",
          "抽出時刻",
          "出典のページ番号と領域の座標",
          "信頼度だけ"
        ],
        "correct": 2,
        "reasons": [
          "文字数だけでは同額の複数の記載を区別できません。",
          "処理した時刻と紙面上の位置は無関係です。",
          "どのページのどこを囲むか特定できます。",
          "値の確からしさは位置を示しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/analyzer-reference"
      },
      {
        "number": 91,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Azure Content Understandingで、報告書のグラフとその下の説明を一組として抜き出します。優先して利用する文書解析結果は？",
        "choices": [
          "図と関連するキャプション",
          "文字列だけを並べた全文",
          "チェック欄の選択状態",
          "バーコードの値"
        ],
        "correct": 0,
        "reasons": [
          "図の領域と対応する説明を一緒に扱えます。",
          "文字だけではどのグラフに対応するかが失われます。",
          "選択の有無を扱う情報です。",
          "符号化された値が対象です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/document/overview"
      },
      {
        "number": 92,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "注文書の「発注番号」に印刷された文字列をそのまま返したい。Content Understandingのフィールドで指定する方法は？",
        "choices": [
          "classify",
          "generate",
          "フィールドを定義せず要約だけ作る",
          "extract"
        ],
        "correct": 3,
        "reasons": [
          "事前に定めた候補から分類を選ぶ方法です。",
          "内容から新しい記述を生成する用途です。",
          "要約に必ず番号が残るとは限りません。",
          "文書に明記された値を抽出します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
      },
      {
        "number": 93,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "録音された問い合わせを「配送」「請求」「その他」のいずれかに振り分けます。担当部署の名称は録音内に出てきません。Content Understandingで候補を限定する方法は？",
        "choices": [
          "話者の区別だけ",
          "classify",
          "extract",
          "自由文のgenerate"
        ],
        "correct": 1,
        "reasons": [
          "発言者を分けても問い合わせの種類は決まりません。",
          "用意した分類候補から内容に合うものを選びます。",
          "文書に書かれた値を抜き出すための方式です。",
          "自由回答では候補以外の表現が混ざり得ます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
      },
      {
        "number": 94,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "研修動画の各場面に、映像の内容を短く説明する新しい文章を付けます。用意された見出しも分類候補もありません。Content Understandingで適する方法は？",
        "choices": [
          "extract",
          "音声の文字起こしだけ",
          "generate",
          "classify"
        ],
        "correct": 2,
        "reasons": [
          "文書内の記載を直接取り出す方式です。",
          "無言の実演は音声だけでは説明できません。",
          "入力内容に基づき新たな説明文を生成できます。",
          "候補から選択する方式で、自由な場面説明には向きません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
      },
      {
        "number": 95,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "作業動画で「箱を開けてから商品を並べる」という一連の動きを判定します。Content Understandingで最も役立つ分析は？",
        "choices": [
          "冒頭の1枚だけを分析する",
          "動画の長さだけを見る",
          "字幕の文字数を数える",
          "区間内の複数フレームをまとめて分析する"
        ],
        "correct": 3,
        "reasons": [
          "1枚だけでは動作の順番が分かりません。",
          "同じ長さでも作業内容は変わります。",
          "映像中の動作と字幕の量は一致しません。",
          "時間に沿った変化から動作の流れを捉えられます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/video/overview"
      },
      {
        "number": 96,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "日本語か英語のどちらかで録音された音声が混在し、ファイルごとの言語は不明です。Content Understandingで文字起こしを行うときの入力設定は？",
        "choices": [
          "候補ロケールに日本語と英語を指定する",
          "日本語だけに固定する",
          "話者の人数を2人に固定する",
          "すべて英語の翻訳文として扱う"
        ],
        "correct": 0,
        "reasons": [
          "候補の中から音声に合う言語を検出できます。",
          "英語の録音まで日本語として処理することになります。",
          "話者の人数と使用言語の数は別です。",
          "目的は元の発話を文字にすることで、翻訳先の指定ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/audio/overview"
      },
      {
        "number": 97,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Azure Languageで一語だけの投稿の言語を判定します。複数の言語で使う語で、投稿元の国は分かっています。判定の参考に渡せる項目は？",
        "choices": [
          "文字列の長さ",
          "応答の信頼度",
          "countryHint",
          "id"
        ],
        "correct": 2,
        "reasons": [
          "どの国から来た語かは表せません。",
          "判定後に返される情報です。",
          "国の情報を補助的な手掛かりとして渡せます。言語を確定する指定ではありません。",
          "入力と結果を対応付ける識別子です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/language-detection/how-to/call-api"
      },
      {
        "number": 98,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Chat Completionsで「東京と大阪の現在の在庫」を尋ねられました。店舗ごとの照会は互いの結果を必要とせず、モデルは並列関数呼び出しに対応しています。待ち時間を短くする構成は？",
        "choices": [
          "モデルに両店舗の数を推測させる",
          "両店舗の照会を並行して実行する",
          "東京の結果を受け取ってから大阪を照会する",
          "東京の結果を両店舗に使う"
        ],
        "correct": 1,
        "reasons": [
          "最新の在庫を確認したことになりません。",
          "独立した照会なので一方の完了を待たずに処理できます。",
          "依存関係がない処理でも待ち時間が積み重なります。",
          "店舗が異なれば在庫も異なります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/function-calling"
      },
      {
        "number": 99,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "Chat Completionsで同じ在庫照会関数が2回呼ばれ、後から依頼された店舗の結果が先に届きました。各結果を元の呼び出しと対応付けて返す項目は？",
        "choices": [
          "tool_call_id",
          "関数名だけ",
          "結果の到着順",
          "モデルのデプロイ名"
        ],
        "correct": 0,
        "reasons": [
          "各呼び出しに割り当てられたIDを対応する結果に付けます。",
          "同じ関数を複数回使うため名前だけでは区別できません。",
          "完了順は依頼順と異なることがあります。",
          "同じモデルからの複数の依頼を区別できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/function-calling"
      },
      {
        "number": 100,
        "category": "Microsoft FoundryでのAI実装",
        "prompt": "画像対応のChat Completionsで、モデルから参照可能な写真のURLを渡します。質問文と一緒に送る画像部分のコンテンツ種別は？",
        "choices": [
          "text",
          "input_audio",
          "tool",
          "image_url"
        ],
        "correct": 3,
        "reasons": [
          "文字列としてURLを書くだけでは画像入力になりません。",
          "音声データ向けの種別です。",
          "関数の実行結果を返すメッセージの役割です。",
          "画像として扱うURLをこの種別の項目に入れます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/gpt-with-vision"
      }
    ]
  }
};
