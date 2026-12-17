window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "生成AIの出力改善",
        "prompt": "旅行会社の窓口で、毎週変わるキャンセル条件について回答案を作ります。担当者が現行の規約を確認できるようにしたい。どの設計が適切ですか？",
        "choices": [
          "過去の回答例だけで文体を調整する",
          "生成時のランダムさだけを下げる",
          "最新の承認済み規約を検索し、該当箇所と参照先を添えて回答案を作る",
          "回答を必ず短い箇条書きにする"
        ],
        "correct": 2,
        "reasons": [
          "文体はそろいますが規約の更新が反映されません。",
          "出力のばらつきを抑えても新しい情報は加わりません。",
          "信頼できる資料を根拠にするグラウンディングです。担当者は参照先と回答を照合できます。",
          "形式を整えても情報の鮮度や根拠は確認できません。"
        ],
        "reference": "https://cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview"
      },
      {
        "number": 2,
        "category": "生成AIの基礎",
        "prompt": "家具店が新商品の紹介文を準備します。生成AIの文章生成を直接活用する作業はどれですか？",
        "choices": [
          "税込価格を決めた式で計算する",
          "寸法と素材の一覧から家族向けの紹介文を起こす",
          "商品コードで在庫数を検索する",
          "売上額の順に並べる"
        ],
        "correct": 1,
        "reasons": [
          "決まった算式で正確に計算できます。",
          "与えた事実を基に新しい表現を作ります。寸法などは原表と照合します。",
          "登録済みの値を取得する処理です。",
          "既存の数値を比較して整列する処理です。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=1"
      },
      {
        "number": 3,
        "category": "生成AIの基礎",
        "prompt": "配送会社で、荷物の破損写真と受取人の説明文を一緒に読み取り、担当者向けの要約案を作ります。モデルに必要な能力は？",
        "choices": [
          "画像と文章を合わせて解釈するマルチモーダル処理",
          "文章だけの言語判定",
          "画像の解像度変更",
          "音声の文字起こし"
        ],
        "correct": 0,
        "reasons": [
          "両方を入力として、写真の状況と説明の関係を扱えます。",
          "写真に写った状態を扱えません。",
          "画素数の変更では説明文と照合できません。",
          "今回の入力には音声がありません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=1"
      },
      {
        "number": 4,
        "category": "生成AIの基礎",
        "prompt": "商品マスターは品番・単価の表です。一方、購入者の感想は自由文です。生成AIで不満の理由を整理するときのデータの捉え方は？",
        "choices": [
          "表も感想も日本語なら非構造化データ",
          "感想を表の一列に入れれば不満の理由も分類済みになる",
          "感想は数値でないので分析には使えない",
          "表は構造化データで、感想の本文は非構造化データ"
        ],
        "correct": 3,
        "reasons": [
          "使用言語と列の構造は別の性質です。",
          "保存場所を変えても理由の内訳は抽出されません。",
          "文章を分類し、傾向を集計することもできます。",
          "感想の意味を分類するには文章の解釈が必要です。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=2"
      },
      {
        "number": 5,
        "category": "生成AIの基礎",
        "prompt": "カタログの問い合わせで「雨の日に履ける靴」から「防水シューズ」を探したい。表記が違っても意味の近さで候補を選ぶために作るものは？",
        "choices": [
          "商品コードの連番",
          "文字数の一覧",
          "質問と商品説明を同じモデルで変換した埋め込みベクトル",
          "完全一致した語の件数だけ"
        ],
        "correct": 2,
        "reasons": [
          "登録順は文章の意味を表しません。",
          "同じ長さでも内容は異なります。",
          "同じ空間で意味の近さを比較できます。候補の仕様は別途確認します。",
          "共通の表記がなくても意味が近い候補を拾う要件に不十分です。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=2"
      },
      {
        "number": 6,
        "category": "生成AIの基礎",
        "prompt": "議事録を一度に読み込ませたところ、入力できる長さの上限を超えました。モデルを替えずに全会議を漏れなく要約対象にするには？",
        "choices": [
          "最後の議題だけ残す",
          "入力を変えずに回答の口調だけ指定する",
          "画面の文字サイズを小さくする",
          "議題ごとに分けて要約し、各要約を統合して原文と照合する"
        ],
        "correct": 3,
        "reasons": [
          "前半の決定事項が対象から外れます。",
          "元の議事録は長いままです。",
          "モデルに渡るトークン数は変わりません。",
          "一回の処理量を抑えつつ各部分を扱えます。統合時には決定事項の抜けを確認します。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=2"
      },
      {
        "number": 7,
        "category": "生成AIの基礎",
        "prompt": "パン屋が事前学習済みのモデルに毎朝その日のメニューを渡して、告知文案を1件生成します。モデルの重みは更新しません。この処理は？",
        "choices": [
          "事前学習",
          "推論",
          "ファインチューニング",
          "教師データのラベル付け"
        ],
        "correct": 1,
        "reasons": [
          "基盤となる能力を学習させる工程です。",
          "学習済みのモデルを使い、入力に応じた出力を得ています。",
          "追加の訓練でモデルのパラメータなどを調整する工程です。",
          "訓練用の正解を付ける作業ではありません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=2"
      },
      {
        "number": 8,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "営業担当が承認済みのGoogle Workspaceで、Gmailの長い商談スレッドを要約し返信案を作ります。アプリを移らずに作業するには？",
        "choices": [
          "Gmail内のGeminiを使う",
          "Cloud Storageにメールを保存する",
          "Speech-to-Textにメール本文を送る",
          "Model Gardenでモデル一覧を調べる"
        ],
        "correct": 0,
        "reasons": [
          "メールの文脈で要約や下書きを行い、担当者が送信前に見直せます。",
          "保管だけでは返信案は作られません。",
          "音声から文字への変換が用途です。",
          "モデルの選定と日々のメール作成は異なる作業です。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=3"
      },
      {
        "number": 9,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "広報担当がGeminiアプリで毎週、同じブランドの語調や表記ルールで告知文を校正します。指示を毎回入力せず再利用するには？",
        "choices": [
          "前回の完成原稿だけを保存する",
          "毎回新しいチャットに原稿だけ渡す",
          "原稿を音声に変換する",
          "校正方針を設定したカスタムGemを作る"
        ],
        "correct": 3,
        "reasons": [
          "原稿だけでは校正方針を明示できません。",
          "新しい会話で同じ方針が適用される保証はありません。",
          "読み上げても校正指示は保存されません。",
          "特定の役割と指示を保存し、原稿を差し替えて利用できます。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=3"
      },
      {
        "number": 10,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "コールセンターで、人が通話を続けながら、質問に関係する手順書や回答候補をリアルタイムで受け取りたい。どの機能が最も直接的ですか？",
        "choices": [
          "Conversational Insightsによる月次分析",
          "Agent Assist",
          "自動応答だけで通話を完結するボット",
          "録音の長期保存"
        ],
        "correct": 1,
        "reasons": [
          "過去の会話の傾向分析が目的です。",
          "対応中の担当者に情報を提示し、最終的な応対を人に任せられます。",
          "担当者が会話を続ける想定と異なります。",
          "保管だけでは応対中の支援になりません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=3"
      },
      {
        "number": 11,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "通販会社が先月の問い合わせをまとめて分析し、返品理由や繰り返し発生した話題を見つけたい。顧客対応向けのどの機能を選びますか？",
        "choices": [
          "Agent Assistの通話中の候補表示",
          "Text-to-Speech",
          "Conversational Insights",
          "通話の着信振り分け"
        ],
        "correct": 2,
        "reasons": [
          "個別の応対中に担当者を助ける用途です。",
          "文章の読み上げでは話題別に集計できません。",
          "多数の会話から共通する話題や傾向を分析できます。",
          "適切な窓口へつなぐ機能で、内容の横断分析は行いません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=3"
      },
      {
        "number": 12,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "開発チームが文書要約の試作に向け、Googleや他の提供者のモデルをカタログから探し、候補の特徴を比較します。最初に開くのは？",
        "choices": [
          "Model Garden",
          "Cloud Billing",
          "Cloud Logging",
          "Cloud Storage"
        ],
        "correct": 0,
        "reasons": [
          "複数の提供者のモデルを探して検討できます。自社文書での評価は別に行います。",
          "料金や請求を管理する場所です。",
          "実行記録を検索する場所です。",
          "ファイルを保管するサービスです。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=3"
      },
      {
        "number": 13,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "予約案内エージェントが「今夜の空席数」を答えます。予約台帳は分単位で変わり、エージェントには照会だけを許可します。どの連携が適切ですか？",
        "choices": [
          "昨日の台帳を例文に入れる",
          "台帳を読み取る承認済みの関数をツールとして利用する",
          "過去の空席率から現在の空席数を推測する",
          "台帳の列名だけを説明する"
        ],
        "correct": 1,
        "reasons": [
          "その後の予約変更が反映されません。",
          "日時を指定して最新の結果を取得でき、予約の変更権限も不要です。",
          "予測値は確定した空席数とは限りません。",
          "構造は伝わっても現在の空席数は分かりません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=3"
      },
      {
        "number": 14,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "動画研修の音声から議事要約を作ります。最初の工程として、話した内容を検索できる文字データに変える専用APIは？",
        "choices": [
          "Speech-to-Text",
          "Text-to-Speech",
          "Cloud Translation",
          "画像のOCR"
        ],
        "correct": 0,
        "reasons": [
          "音声を文字に変換します。固有名詞を確認してから要約に使えます。",
          "文章を音声に変換する逆方向の処理です。",
          "言語間の翻訳を行うサービスです。",
          "画像内の文字を読む処理で、発話は扱いません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=3"
      },
      {
        "number": 15,
        "category": "生成AIの出力改善",
        "prompt": "修理依頼を社内独自の3区分に分類させます。説明だけでは境界が伝わらないので、学習処理をせず、判断の見本を数件示します。どの指示が該当しますか？",
        "choices": [
          "区分の名称だけを示す",
          "依頼文だけを何件も示す",
          "依頼文と正しい区分の組を数件示してから、新しい依頼文を渡す",
          "回答を一語に限定する"
        ],
        "correct": 2,
        "reasons": [
          "境界となる具体例がありません。",
          "期待する区分との対応が分かりません。",
          "少数の入出力例で判断を伝えるfew-shotの方法です。",
          "長さの指定だけでは判断基準を伝えられません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=4"
      },
      {
        "number": 16,
        "category": "生成AIの出力改善",
        "prompt": "打ち合わせメモから担当者と期限を抽出すると、期限の記載がない案件にも日付が入ります。誤った補完を減らし、確認もしやすくする指示は？",
        "choices": [
          "必ず全行に日付を入れる",
          "一般的な納期から最も自然な日付を選ぶ",
          "日付の表記を西暦に統一する",
          "本文にある期限だけを抜き出し、根拠の文を添え、なければ未記載とする"
        ],
        "correct": 3,
        "reasons": [
          "根拠のない補完を促します。",
          "抽出と予測が混ざります。",
          "書式をそろえても根拠の有無は判断できません。",
          "出力条件と不明時の扱いを決め、原文との照合を容易にします。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=4"
      },
      {
        "number": 17,
        "category": "生成AIの出力改善",
        "prompt": "FAQの指示文を改訂しました。回答の正確さが以前より上がったか、条件をそろえて調べるには？",
        "choices": [
          "新しい指示だけ簡単な質問で試す",
          "調整に使っていない共通の質問群で新旧を試し、同じ採点基準で比較する",
          "新しい回答が長ければ改善とする",
          "成功した回答だけを両方から抜き出す"
        ],
        "correct": 1,
        "reasons": [
          "難易度が違うため比較できません。",
          "入力と評価基準を固定し、指示の変更による差を判断しやすくします。",
          "詳しさと事実の正しさは別です。",
          "失敗の割合が分からなくなります。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=4"
      },
      {
        "number": 18,
        "category": "生成AIの業務導入",
        "prompt": "保険会社が複数部署で生成AIを使いたいと考えています。最初の試行で効果と誤りを小規模に測りたい。どの進め方が適切ですか？",
        "choices": [
          "一斉導入後に利用者数だけ数える",
          "異なる業務の出力文字数を合算する",
          "社内文書の要約案に絞り、確認時間と重要事項の抜けを従来作業と比較する",
          "全社展開してから評価基準を考える"
        ],
        "correct": 2,
        "reasons": [
          "利用者数だけでは時間短縮や品質は分かりません。",
          "長さから業務成果は判断できません。",
          "用途を絞り、効率と品質の両方を測定できます。",
          "小規模に効果を比較する目的に合いません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=5"
      },
      {
        "number": 19,
        "category": "生成AIの業務導入",
        "prompt": "相談記録の要約を試作します。必要なのは問い合わせの種類と対応内容だけで、本人の氏名や電話番号は不要です。入力データをどう準備しますか？",
        "choices": [
          "全項目を入力して出力時だけ氏名を消す",
          "記録を丸ごと画像に変換する",
          "ファイル名だけを番号に変える",
          "承認済み環境で必要な項目だけに絞り、個人を特定できる情報が残っていないか確認する"
        ],
        "correct": 3,
        "reasons": [
          "入力時点で不要な項目まで渡しています。",
          "画像の中に個人情報が残ります。",
          "本文中の氏名や電話番号は残ります。",
          "目的に必要な範囲に限定し、自由記述に残る情報も確認できます。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=5"
      },
      {
        "number": 20,
        "category": "生成AIの業務導入",
        "prompt": "採用チームが応募書類の要約を使う前に、特定の経歴の応募者だけ資格や実績が抜けやすくないか確かめたい。適切な評価は？",
        "choices": [
          "承認済みの評価用書類で経歴別に抜けを測り、人が原文と照合する",
          "全応募者の平均文字数だけを見る",
          "処理の速い要約だけを評価する",
          "読みやすさだけを採点する"
        ],
        "correct": 0,
        "reasons": [
          "全体平均で隠れる差を見つけ、採用判断の前に確認できます。",
          "どの集団で実績が抜けたか分かりません。",
          "時間で対象を選ぶと評価に偏りが生じます。",
          "自然な文章でも重要な事実が抜けることがあります。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=5"
      }
    ]
  }
};
