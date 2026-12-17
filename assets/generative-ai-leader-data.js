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
      },
      {
        "number": 21,
        "category": "生成AIの基礎",
        "prompt": "家具店が自社撮影した椅子の写真と、カメラがゆっくり近づくという指示から、社内検討用の短い動画を作りたい。動画生成を目的とするモデルは？",
        "choices": [
          "Imagen",
          "Veo",
          "Text-to-Speech",
          "Speech-to-Text"
        ],
        "correct": 1,
        "reasons": [
          "静止画像の生成や編集向けです。",
          "画像や文章を基に動画を生成できます。商品形状が実物と合うかは担当者が確認します。",
          "原稿から読み上げ音声を作るサービスです。",
          "発話を文字に変換するサービスです。"
        ],
        "reference": "https://cloud.google.com/vertex-ai/generative-ai/docs/video/overview"
      },
      {
        "number": 22,
        "category": "生成AIの基礎",
        "prompt": "研究チームが利用条件を確認した上で、Googleの公開されたモデルの重みを取得し、自社の検証機で文章生成を評価したい。どのモデル群が候補ですか？",
        "choices": [
          "Veo",
          "Imagen",
          "Cloud Translation",
          "Gemma"
        ],
        "correct": 3,
        "reasons": [
          "動画生成向けで、文章生成の検証とは目的が異なります。",
          "画像生成や編集が主な用途です。",
          "翻訳サービスで、文章生成モデルの重みを取得する選択ではありません。",
          "重みが公開されたモデル群で、対応する環境に配置して評価できます。"
        ],
        "reference": "https://ai.google.dev/gemma/docs"
      },
      {
        "number": 23,
        "category": "生成AIの基礎",
        "prompt": "店舗の案内端末で使うモデルを選びます。品質の合格点は90点、応答時間は2秒以内です。両方を満たす中で1件あたりの費用が最も安いのは？",
        "choices": [
          "95点、2.5秒、1円",
          "92点、1.8秒、2円",
          "88点、1秒、0.5円",
          "96点、1.5秒、3円"
        ],
        "correct": 1,
        "reasons": [
          "応答時間が上限を超えています。",
          "品質と時間を満たし、合格したもう一つの候補より1円安くなります。",
          "安くても品質の基準に届きません。",
          "両基準を満たしますが、より安い候補があります。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=1"
      },
      {
        "number": 24,
        "category": "生成AIの基礎",
        "prompt": "修理受付のAIが、必要に応じてマニュアル検索と在庫照会を使い分けます。目的に沿って次に使うツールを選び、結果を見て作業を続ける部分は？",
        "choices": [
          "データセンター",
          "マニュアルの保管場所",
          "エージェント",
          "受付フォームの入力欄"
        ],
        "correct": 2,
        "reasons": [
          "計算や保存の物理基盤です。",
          "情報源であり、次の作業を選ぶ役割はありません。",
          "目標に合わせてツールの呼び出しや結果の利用を調整します。",
          "利用者の依頼を受け取る画面部品です。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=2"
      },
      {
        "number": 25,
        "category": "生成AIの基礎",
        "prompt": "食品会社が学習用に集めた商品説明を点検すると、同じ説明が重複し、容量がグラムとキログラムで混在していました。学習前のどの工程で直しますか？",
        "choices": [
          "データ準備",
          "データの取り込みだけ",
          "モデルのデプロイ",
          "運用中の応答速度の監視"
        ],
        "correct": 0,
        "reasons": [
          "重複の除去や単位の統一は学習に使える状態に整える作業です。",
          "集めるだけでは単位の混在は残ります。",
          "学習したモデルを利用できる環境に配置する工程です。",
          "稼働後の性能を見る作業で、学習用データの修正とは目的が違います。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=1"
      },
      {
        "number": 26,
        "category": "生成AIの基礎",
        "prompt": "展示会の案内文をAIに作らせると、実在しない受賞歴がもっともらしく書かれました。生成AIのどの限界が表れていますか？",
        "choices": [
          "処理の遅延",
          "入力形式の不一致",
          "ハルシネーション",
          "サービス停止"
        ],
        "correct": 2,
        "reasons": [
          "応答までの時間の問題です。",
          "入力が受理されないことと、架空の事実が出力されることは別です。",
          "事実に基づかない内容が自然な文章で生成されています。受賞記録との照合が必要です。",
          "この例では回答自体は返っています。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=1"
      },
      {
        "number": 27,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "大規模なモデル学習に使う計算基盤を検討しています。Googleが機械学習の行列演算などを高速化する目的で設計した専用プロセッサは？",
        "choices": [
          "汎用CPU",
          "Cloud Storage",
          "Gemma",
          "TPU"
        ],
        "correct": 3,
        "reasons": [
          "幅広い処理を扱う汎用の演算装置です。",
          "データを保管するサービスです。",
          "計算装置上で動作するモデル群です。",
          "機械学習向けに設計された専用の演算装置です。"
        ],
        "reference": "https://cloud.google.com/tpu/docs/intro-to-tpu"
      },
      {
        "number": 28,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "美容院の予約窓口で、利用者と自動で対話し、足りない日時や店舗を聞き返してから予約内容を確認します。対話の流れを設計できるサービスは？",
        "choices": [
          "Conversational Agents（Dialogflow CX）",
          "Agent Assist",
          "Conversational Insights",
          "Cloud Translation"
        ],
        "correct": 0,
        "reasons": [
          "会話の状態を管理し、必要な項目を順に確認できます。",
          "人が応対する際の候補提示が中心です。",
          "蓄積した会話の分析向けです。",
          "翻訳だけでは予約に必要な項目を管理できません。"
        ],
        "reference": "https://cloud.google.com/dialogflow/cx/docs/concept/agent"
      },
      {
        "number": 29,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "海外支店からの問い合わせに回答する前に、届いた文章を原文と並べて日本語で確認したい。文章の言語変換に特化したAPIは？",
        "choices": [
          "Speech-to-Text",
          "Cloud Translation",
          "Text-to-Speech",
          "Imagen"
        ],
        "correct": 1,
        "reasons": [
          "音声を文字に変換します。",
          "入力テキストを指定した言語に翻訳できます。",
          "文章を読み上げる音声を作ります。",
          "画像の生成や編集に使います。"
        ],
        "reference": "https://cloud.google.com/translate/docs/overview"
      },
      {
        "number": 30,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "経理担当が、仕入先ごとに書式の違う請求書PDFから請求書番号・日付・合計額を項目別に抽出し、担当者の確認画面へ渡したい。請求書向けの処理機能を持つサービスは？",
        "choices": [
          "Document AI",
          "Cloud Storage",
          "Cloud Translation",
          "Cloud Monitoring"
        ],
        "correct": 0,
        "reasons": [
          "請求書用のプロセッサで項目を構造化して取り出せます。",
          "PDFを保管できますが項目は抽出しません。",
          "言語を変換しても請求項目ごとの値には分かれません。",
          "システムの状態を監視するサービスです。"
        ],
        "reference": "https://cloud.google.com/document-ai/docs/overview"
      },
      {
        "number": 31,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "社内の研修案内エージェントが参照するPDFや録音ファイルを、元の形式のままオブジェクトとしてまとめて保管します。どのサービスが適切ですか？",
        "choices": [
          "Model Garden",
          "Agent Assist",
          "Cloud Storage",
          "Cloud TPU"
        ],
        "correct": 2,
        "reasons": [
          "モデルを比較・選択する場です。",
          "担当者の応対を支援します。",
          "バケットにさまざまな形式のファイルを保管できます。検索や要約は別に構成します。",
          "学習や推論の計算を高速化する装置です。"
        ],
        "reference": "https://cloud.google.com/storage/docs/introduction"
      },
      {
        "number": 32,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "社内エージェント用に、承認済みの商品コードを受け取ると送料を計算する既存のコンテナがあります。サーバーを直接管理せず、リクエストに応じて動くHTTPサービスとして提供するには？",
        "choices": [
          "Cloud Runのジョブ",
          "Cloud Storageのバケット",
          "BigQueryのテーブル",
          "Cloud Runのサービス"
        ],
        "correct": 3,
        "reasons": [
          "処理を実行して終了する形式で、HTTP要求を受け続けるサービスとは異なります。",
          "コンテナの処理を実行しません。",
          "集計用のデータを格納できますが、既存コンテナは動かせません。",
          "コンテナをHTTPリクエストに応答する形で実行できます。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run"
      },
      {
        "number": 33,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "総務と営業の担当者が、許可された複数の社内情報源を横断して自然文で資料を探したい。既存の閲覧権限を反映できるコネクタを検証済みです。中心となる機能は？",
        "choices": [
          "一般公開Webの検索だけ",
          "Gemini Enterpriseの社内横断検索",
          "音声ファイルの文字起こしだけ",
          "モデルの学習速度の計測"
        ],
        "correct": 1,
        "reasons": [
          "非公開の社内資料は対象に含まれません。",
          "接続した業務データを対象に検索できます。公開前には権限別の結果も確認します。",
          "音声を文にしても複数の情報源を横断して探せません。",
          "検索先を接続する機能ではありません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=3"
      },
      {
        "number": 34,
        "category": "生成AIの出力改善",
        "prompt": "商品説明を「初めて買う人に難しい言葉がないか」という視点で点検します。役割を指定するロールプロンプティングの例は？",
        "choices": [
          "結果を5行以内にしてください",
          "変更箇所を表で返してください",
          "初心者向けの編集者として、専門用語を指摘してください",
          "商品名は元の表記を保ってください"
        ],
        "correct": 2,
        "reasons": [
          "長さの指定で、役割は示していません。",
          "出力形式だけを指定しています。",
          "立場を指定して、点検時の視点を伝えています。",
          "保持する項目の指定で、担当する役割ではありません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=4"
      },
      {
        "number": 35,
        "category": "生成AIの出力改善",
        "prompt": "アンケートから改善提案を作るとき、担当者が分類結果を検査してから次の処理に渡したい。プロンプトチェーンに当たる進め方は？",
        "choices": [
          "最初に意見を分類し、確認済みの分類結果を次の指示に渡して改善案を作る",
          "同じ指示を独立に3回実行する",
          "全処理を1回で実行し最後だけ確認する",
          "出力の文字数だけを増やす"
        ],
        "correct": 0,
        "reasons": [
          "段階を分け、前段の出力を次の入力にしています。",
          "前の結果を次の処理に渡していません。",
          "分類後の確認を挟めません。",
          "処理の段階は分かれません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=4"
      },
      {
        "number": 36,
        "category": "生成AIの出力改善",
        "prompt": "自社店舗の案内に、契約した気象情報会社の当日予報を根拠として使います。この予報はどの種類の情報源ですか？",
        "choices": [
          "自社で計測した一次データ",
          "モデルの学習時の知識",
          "回答文の書式指定",
          "契約先が提供する第三者データ"
        ],
        "correct": 3,
        "reasons": [
          "自社が直接観測した値ではありません。",
          "当日に取得する予報を過去の学習内容だけで知ることはできません。",
          "書式は根拠となる観測情報を含みません。",
          "自社外の提供者が作成したデータを契約に沿って利用します。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=4"
      },
      {
        "number": 37,
        "category": "生成AIの出力改善",
        "prompt": "問い合わせ回答を作る検索拡張生成（RAG）で、最新の製品マニュアルが検索結果の候補に全く出ません。まずどの部分を点検しますか？",
        "choices": [
          "回答文の敬語の程度",
          "最新版の取り込み状況と検索で取得した文書",
          "回答の最大文字数だけ",
          "回答を表示するフォント"
        ],
        "correct": 1,
        "reasons": [
          "文体を変えても検索候補は更新されません。",
          "回答生成の前に必要な根拠が届いているかを切り分けられます。",
          "取得していない文書を追加できません。",
          "表示の変更は検索対象に影響しません。"
        ],
        "reference": "https://cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview"
      },
      {
        "number": 38,
        "category": "生成AIの業務導入",
        "prompt": "相談記録の氏名を利用者番号に置き換えました。管理部門には番号と氏名の対応表が残っています。AIの評価用に使う前に、どう扱うのが適切ですか？",
        "choices": [
          "対応表と組み合わせると本人を識別できるため、仮名化された情報として管理する",
          "完全に匿名化されたと判断する",
          "架空の合成データとみなす",
          "番号化だけで利用目的の確認も完了したとみなす"
        ],
        "correct": 0,
        "reasons": [
          "識別の可能性が残るので、対応表の分離や利用範囲の確認が必要です。",
          "対応表から本人をたどれます。",
          "元の記録は実際の相談に基づきます。",
          "加工方法と利用目的の確認は別の作業です。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=5"
      },
      {
        "number": 39,
        "category": "生成AIの業務導入",
        "prompt": "返金額を提案するAIを試験導入します。誤った提案が出たときに判断の経緯を追え、責任の所在が分かる運用は？",
        "choices": [
          "承認者を定めず提案金額だけ記録する",
          "月間の利用件数だけ保管する",
          "AIの文章が丁寧なら確認済みとする",
          "担当者が根拠と金額を確認し、承認者と判断理由を必要な範囲で記録する"
        ],
        "correct": 3,
        "reasons": [
          "誰が何を確認したか分かりません。",
          "個別の判断理由は追えません。",
          "丁寧さは金額の根拠になりません。",
          "最終判断の担当と、後で検証できる記録が残ります。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=5"
      },
      {
        "number": 40,
        "category": "生成AIの業務導入",
        "prompt": "社内FAQの回答案作成に月4万円のAIを導入します。月1000件、1件あたりの作業が確認込みで3分短縮され、1時間の作業価値は2000円です。ほかの費用と品質の変化を考えない場合、月の時間削減効果から利用料を引いた額は？",
        "choices": [
          "10万円",
          "14万円",
          "6万円",
          "4万円"
        ],
        "correct": 2,
        "reasons": [
          "短縮時間の価値だけで利用料を引いていません。",
          "利用料を効果に足しています。",
          "3000分は50時間です。10万円相当から4万円を差し引きます。",
          "これは利用料そのものです。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=5"
      },
      {
        "number": 41,
        "category": "生成AIの出力改善",
        "prompt": "春の新商品発売後、問い合わせ分類AIの誤りが増えました。モデルの版は変わっていません。問い合わせ内容の傾向が以前と変わったかを調べるには、最初に何を比較しますか？",
        "choices": [
          "発売前後の問い合わせ件数の合計だけ",
          "発売前後の話題や用語の分布と、話題別の分類誤り率",
          "直近1日だけの平均応答時間",
          "モデルの料金表だけ"
        ],
        "correct": 1,
        "reasons": [
          "件数が同じでも、質問の中身は変わり得ます。",
          "入力の傾向の変化と品質の低下がどこで重なるかを確認できます。原因を断定せず、代表例も点検します。",
          "待ち時間だけでは分類の誤りや入力の変化は分かりません。",
          "料金から質問の内容や分類品質は確認できません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=4"
      },
      {
        "number": 42,
        "category": "生成AIの出力改善",
        "prompt": "商品紹介文の次のトークン候補が確率の高い順にA 50%、B 30%、C 15%、D 5%です。他の絞り込みはなく、top-pを0.75とし、累積確率が初めて75%以上になるまで上から候補を残します。抽選対象は？",
        "choices": [
          "Aだけ",
          "AとB",
          "AとBとC",
          "AからDの全て"
        ],
        "correct": 1,
        "reasons": [
          "Aだけでは50%で、75%に届きません。",
          "AとBで80%となり、ここで初めて75%以上になります。どちらが実際に出るかは抽選で決まります。",
          "Cを加える前に既に基準に届いています。",
          "全候補を残す前に上位2件で条件を満たします。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=4"
      },
      {
        "number": 43,
        "category": "生成AIの基礎",
        "prompt": "問い合わせを「返品」「配送」「その他」に分類するモデルを作ります。この分類に使えるラベル付きデータはどれですか？",
        "choices": [
          "本文と受付時刻だけの一覧",
          "3種類の分類名だけを書いた表",
          "分類別の月間件数だけの表",
          "各問い合わせの本文と、担当者が確認した正しい分類の組"
        ],
        "correct": 3,
        "reasons": [
          "時刻は分かりますが分類の正解がありません。",
          "個々の問い合わせと分類が結び付いていません。",
          "合計数から個々の本文の正解は分かりません。",
          "入力に対して目標となる答えが付いています。"
        ],
        "reference": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml"
      },
      {
        "number": 44,
        "category": "生成AIの基礎",
        "prompt": "洋菓子店が売れ残りを減らすため、商品別の翌日の販売個数を過去の実績から予測します。最も直接的な学習課題は？",
        "choices": [
          "数値を予測する回帰",
          "新しい商品名の文章生成",
          "似た店舗をまとめるクラスタリング",
          "売り切れるかどうかの二値分類"
        ],
        "correct": 0,
        "reasons": [
          "正解となる販売個数を使って数量を予測します。",
          "必要な出力は販売個数です。",
          "グループを作るだけでは個数の予測になりません。",
          "二択の結果から必要な個数までは分かりません。"
        ],
        "reference": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml"
      },
      {
        "number": 45,
        "category": "生成AIの基礎",
        "prompt": "倉庫のシミュレーター内で、搬送ロボットが経路を選びます。納品が早いほど報酬が増え、試行を繰り返して累積報酬を高める行動を学びます。どの学習方法ですか？",
        "choices": [
          "正解経路を毎回教える教師あり学習",
          "走行記録のクラスタリング",
          "強化学習",
          "学習済みモデルによる推論だけ"
        ],
        "correct": 2,
        "reasons": [
          "正解の行動を提示する設定とは異なります。",
          "類似した記録の分類が目的ではありません。",
          "行動の結果として得られる報酬を基に方策を改善します。",
          "経験から行動を改善する過程が含まれません。"
        ],
        "reference": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml"
      },
      {
        "number": 46,
        "category": "生成AIの基礎",
        "prompt": "広告案の画像を生成するモデルについて、ランダムなノイズから始め、少しずつノイズを取り除いて画像を得ると説明されました。何の仕組みですか？",
        "choices": [
          "光学式文字認識",
          "拡散モデル",
          "ベクトル検索",
          "画像の可逆圧縮"
        ],
        "correct": 1,
        "reasons": [
          "画像に写る文字を読み取ります。",
          "学習したノイズ除去の処理を繰り返して画像を生成します。",
          "似た情報を検索する処理です。",
          "既存画像を後で復元可能な形に符号化します。"
        ],
        "reference": "https://developers.google.com/machine-learning/glossary"
      },
      {
        "number": 47,
        "category": "生成AIの基礎",
        "prompt": "海外店舗でも使う問い合わせ要約AIを選定中です。評価用の記録は国内店舗の日本語だけでした。海外店舗への適合性を判断するために優先する改善は？",
        "choices": [
          "既存の日本語記録を複製して件数を倍にする",
          "日本語の短い記録だけを抽出する",
          "各地域の言語と実際の相談内容を反映した評価例を加える",
          "日本語の記録を受付日時で並べ替える"
        ],
        "correct": 2,
        "reasons": [
          "地域や言語の偏りは残ります。",
          "対象がさらに狭まります。",
          "実際に扱う言語や話題が含まれると、対象地域での弱点を確認できます。",
          "並び順を変えても対象言語は増えません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=2"
      },
      {
        "number": 48,
        "category": "生成AIの基礎",
        "prompt": "同じ文字数の日本語と英語の原稿を生成AIに渡します。入力トークン単位の費用を見積もるときに、適切な方法は？",
        "choices": [
          "どの言語でも必ず1文字を1トークンとする",
          "両方の原稿の行数だけを比べる",
          "生成された文章の長さだけを使う",
          "対象モデルのトークン計数機能で各原稿を測る"
        ],
        "correct": 3,
        "reasons": [
          "複数文字をまとめたり、逆に細かく分けたりすることがあります。",
          "行内の長さや内容が反映されません。",
          "出力の長さは入力トークン数ではありません。",
          "文字列の分割方法はモデルや内容によって異なるため、実際の入力で測ります。"
        ],
        "reference": "https://developers.google.com/machine-learning/glossary"
      },
      {
        "number": 49,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "雑誌の表紙に使う静止画のラフ案を、文章の指示から何種類か作ります。Googleの画像生成に特化したモデルは？",
        "choices": [
          "Imagen",
          "Veo",
          "Cloud Visionの文字認識",
          "Speech-to-Text"
        ],
        "correct": 0,
        "reasons": [
          "文章から静止画の案を生成する用途に適しています。",
          "動画の生成を主な用途とします。",
          "既存の画像から文字を読み取ります。",
          "音声を文字列に変換します。"
        ],
        "reference": "https://cloud.google.com/vertex-ai/generative-ai/docs/image/overview"
      },
      {
        "number": 50,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "社内の手順書を多言語化します。元の文書は対応形式のDOCXで、見出しや表の配置をなるべく保った翻訳ファイルが必要です。何を使いますか？",
        "choices": [
          "本文を取り出してプレーンテキストだけを翻訳する",
          "文書を音声に変換する",
          "画像ラベルを検出する",
          "Cloud Translationのドキュメント翻訳"
        ],
        "correct": 3,
        "reasons": [
          "元の文書の表や書式を再構成する作業が残ります。",
          "翻訳済みの文書は得られません。",
          "画像に何が含まれるかを分類する機能です。",
          "文書単位で翻訳し、元のレイアウトを維持する機能です。仕上がりは確認します。"
        ],
        "reference": "https://cloud.google.com/translate/docs/advanced/translate-documents"
      },
      {
        "number": 51,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "倉庫で撮った段ボールの写真から、印字された品番を文字列として読み取ります。固定の帳票レイアウトはありません。Cloud Visionでどの機能を選びますか？",
        "choices": [
          "ラベル検出",
          "テキスト検出（OCR）",
          "ロゴ検出",
          "画像の主要色の取得"
        ],
        "correct": 1,
        "reasons": [
          "箱などの種類を表す語が主な出力です。",
          "写真内の文字を抽出できます。読みにくい品番は人が照合します。",
          "ブランドの検出が中心で、任意の品番の転記には向きません。",
          "色の情報から印字内容は読み取れません。"
        ],
        "reference": "https://cloud.google.com/vision/docs/ocr"
      },
      {
        "number": 52,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "駅の案内をCloud Text-to-Speechで読み上げます。乗り換え案内の直前だけに明示的な休止を入れたい。対応する音声で何を使いますか？",
        "choices": [
          "全体の話速だけを下げる",
          "音声の保存形式を変える",
          "SSMLのbreak要素",
          "音声全体の音量を下げる"
        ],
        "correct": 2,
        "reasons": [
          "全区間の速度が変わり、目的の位置だけに間を置けません。",
          "形式の変更では読み上げる間を指定できません。",
          "指定した位置に休止を設定できます。",
          "音量は休止の場所を決めません。"
        ],
        "reference": "https://cloud.google.com/text-to-speech/docs/ssml"
      },
      {
        "number": 53,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "海外向けカタログで、同じ製品名がページによって異なる訳語になっています。Cloud Translation Advancedで承認済みの用語対訳を再利用するには？",
        "choices": [
          "用語集（Glossary）を指定する",
          "翻訳先言語だけ指定する",
          "原稿のファイル名を統一する",
          "翻訳後に文章を音声化する"
        ],
        "correct": 0,
        "reasons": [
          "製品名や専門用語の対訳を登録して訳語をそろえやすくします。",
          "特定の製品名にどの訳を使うかは伝わりません。",
          "ファイル名では対訳を管理できません。",
          "読み上げても用語のばらつきは残ります。"
        ],
        "reference": "https://cloud.google.com/translate/docs/advanced/glossary"
      },
      {
        "number": 54,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "会議室予約アプリでGeminiの関数呼び出しを使います。モデルから予約関数の名前と引数の候補が返りました。自動実行は無効です。この時点で正しい理解は？",
        "choices": [
          "候補が返れば会議室は確保済みである",
          "モデルが日時を選べば利用者の権限も確定する",
          "関数の名前だけで予約完了を通知できる",
          "まだ予約は確定していない。アプリが引数と権限を確認し、利用者の承認後に処理する"
        ],
        "correct": 3,
        "reasons": [
          "予約システムの処理結果はまだありません。",
          "利用可能かどうかはアプリ側で確認します。",
          "入力の妥当性や処理の成功が未確認です。",
          "関数の呼び出し候補と業務システムでの実行結果を区別します。"
        ],
        "reference": "https://cloud.google.com/vertex-ai/generative-ai/docs/multimodal/function-calling"
      },
      {
        "number": 55,
        "category": "Google Cloudの生成AIサービス",
        "prompt": "出荷センターの対話エージェントで、よくある質問は自動応答し、例外のある返品だけ有人窓口に渡します。引き継ぎ後に必要な情報を保ちながら再説明を減らす設計は？",
        "choices": [
          "毎回会話を破棄して初めから質問する",
          "利用者全員の履歴をまとめて渡す",
          "確認済みの注文番号と相談要旨を許可された窓口に引き継ぐ",
          "例外も必ず定型文で対応終了にする"
        ],
        "correct": 2,
        "reasons": [
          "顧客が同じ説明を繰り返すことになります。",
          "今回の対応に不要なデータまで含みます。",
          "対応に必要な文脈を人が確認し、例外の判断を続けられます。",
          "判断が必要な案件を人に渡す条件に合いません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=3"
      },
      {
        "number": 56,
        "category": "生成AIの出力改善",
        "prompt": "同じテーマでキャッチコピーの候補を幅広く出したい。温度設定を調整できるモデルで、他の生成条件を固定したまま温度を高めた場合の一般的な傾向は？",
        "choices": [
          "低い確率の候補も選ばれやすくなり、表現に幅が出る",
          "必ず同じ文章になる",
          "入力できる文書量の上限が増える",
          "最新の事実が自動で追加される"
        ],
        "correct": 0,
        "reasons": [
          "確率の偏りが緩やかになります。毎回異なる出力になる保証はありません。",
          "温度を上げても出力は固定されません。",
          "入力可能な長さは別の制約です。",
          "生成時の選び方を変えても情報源は増えません。"
        ],
        "reference": "https://cloud.google.com/vertex-ai/generative-ai/docs/multimodal/content-generation-parameters"
      },
      {
        "number": 57,
        "category": "生成AIの出力改善",
        "prompt": "見積依頼の抽出結果を業務アプリに渡します。毎回、数量を整数、商品名を文字列とするJSONを受け取りたい。対応モデルで最も直接的な設定は？",
        "choices": [
          "出力トークン数の上限だけを短くする",
          "応答スキーマで必須項目と型を定義する",
          "温度を下げるだけ",
          "出力言語だけ日本語にする"
        ],
        "correct": 1,
        "reasons": [
          "長さの上限は構造や型を保証しません。",
          "受け取る構造を指定できます。実際の数量が原文と合うかは別途確認します。",
          "出力の揺れが減っても必須項目は指定できません。",
          "言語を指定してもJSONの型は決まりません。"
        ],
        "reference": "https://cloud.google.com/vertex-ai/generative-ai/docs/multimodal/control-generated-output"
      },
      {
        "number": 58,
        "category": "生成AIの業務導入",
        "prompt": "支店の窓口で要約AIの新しい版を試します。誤りが増えたとき、どの版を使ったか判別し、速やかに以前の運用に戻したい。適切な導入計画は？",
        "choices": [
          "全店へ同時に配布し旧版の設定を残さない",
          "モデルと指示文を変更して日付だけ残す",
          "回答数だけで採用を決める",
          "モデルと指示文の版を記録し、一部支店で試して切り戻し条件を決める"
        ],
        "correct": 3,
        "reasons": [
          "影響が広がり、以前の設定に戻しにくくなります。",
          "使用した正確な組み合わせが分かりません。",
          "誤りが増えたか判断できません。",
          "結果と版を対応付け、品質が悪化した場合の対応も準備できます。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=5"
      },
      {
        "number": 59,
        "category": "生成AIの業務導入",
        "prompt": "限られた期間で社内の文章校正を始めたい。契約済みの業務アプリに承認済みの校正機能があり、試行で品質とデータ管理の条件を満たしました。独自連携は不要です。保守負担を抑える選択は？",
        "choices": [
          "既存機能を設定し、利用手順と確認方法を整える",
          "基盤モデルを最初から学習する",
          "校正専用のアプリを別に開発する",
          "部署ごとに異なる校正システムを構築する"
        ],
        "correct": 0,
        "reasons": [
          "要件を満たす機能を使えば、独自の開発やモデル運用を減らせます。",
          "訓練データと計算基盤の管理が増えます。",
          "新たに保守する対象が増えます。",
          "個別の更新や品質確認の負担が大きくなります。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=5"
      },
      {
        "number": 60,
        "category": "生成AIの業務導入",
        "prompt": "公共施設の案内AIが利用条件を誤って説明しました。利用者が誤りを申し出られ、運営側が訂正まで追えるようにするには？",
        "choices": [
          "AIが回答したとだけ明記する",
          "回答に星の評価だけを付けてもらう",
          "回答ごとに問い合わせ先を示し、担当部署が受付・確認・訂正を管理する",
          "毎回回答を再生成して前の指摘を破棄する"
        ],
        "correct": 2,
        "reasons": [
          "生成元は分かりますが、訂正の窓口がありません。",
          "個別の誤りを調べて訂正する担当が決まりません。",
          "利用者が人による確認を求められ、運営側も対応状況を把握できます。",
          "原因や訂正の経緯を追えません。"
        ],
        "reference": "https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf#page=5"
      }
    ]
  }
};
