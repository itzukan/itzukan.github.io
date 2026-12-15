window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "AIと機械学習の基礎",
        "prompt": "食品工場で、カメラに映った箱のへこみを画像から検出したい。中心となるAI技術は？",
        "choices": [
          "音声認識",
          "自然言語処理",
          "コンピュータービジョン",
          "音声合成"
        ],
        "correct": 2,
        "reasons": [
          "入力は音声ではなく画像です。",
          "文章の意味を解析する用途です。箱の形状は画素から判断します。",
          "画像から物体の位置や外観の特徴を捉え、異常の検出に利用できます。",
          "文章を音声に変える技術です。画像の検査には使いません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 2,
        "category": "AIと機械学習の基礎",
        "prompt": "注文の行き先を既定の4倉庫のうち一つに振り分けたい。正しい倉庫が記録された過去の注文から学習する場合の課題は？",
        "choices": [
          "多クラス分類",
          "回帰",
          "クラスタリング",
          "文章生成"
        ],
        "correct": 0,
        "reasons": [
          "倉庫という複数の候補から、注文ごとに一つの正解ラベルを予測します。",
          "配送料など連続した数値を予測するときの課題です。",
          "正解ラベルを与えず似た注文をまとめる方法です。",
          "文面を作ることが目的ではなく、既定の選択肢から選びます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 3,
        "category": "AIと機械学習の基礎",
        "prompt": "配送時間を推定する学習済みモデルに、今届いた注文の届け先と荷物の重さを渡して所要時間を得た。この段階を何と呼ぶか。",
        "choices": [
          "データ収集",
          "ラベル付け",
          "学習",
          "推論"
        ],
        "correct": 3,
        "reasons": [
          "予測材料を集める段階です。今回はモデルから予測値を得ています。",
          "実際にかかった時間などの正解を記録する作業です。",
          "事例を使ってモデルの重みなどを調整する作業です。",
          "学習済みのモデルを使い、未知の入力に対する結果を求めています。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 4,
        "category": "生成AIの基礎",
        "prompt": "問い合わせ検索で「返品したい」と「買った物を返したい」を単語が違っても近い内容として探したい。文章を何に変換するとよいか。",
        "choices": [
          "文章の文字数",
          "埋め込みベクトル",
          "受付時刻",
          "文書のハッシュ値"
        ],
        "correct": 1,
        "reasons": [
          "同じ長さでも内容が違う文章は多数あります。",
          "意味の近い文章のベクトルが近くなるように学習したモデルを使い、類似度を比較できます。",
          "新旧の並べ替えには使えますが、文意の近さは分かりません。",
          "同一データの照合には向きますが、言い換えの類似度は表しません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 5,
        "category": "生成AIの基礎",
        "prompt": "文章生成APIで入出力トークン数に応じて課金される。同じ文字数の日本語と英語で料金が異なる理由として妥当なものは？",
        "choices": [
          "モデルがテキストを分割する単位は、必ずしも1文字ではない",
          "必ず1文が1トークンになる",
          "出力は常に無料になる",
          "日本語はどのモデルでも必ず1文字が2トークンになる"
        ],
        "correct": 0,
        "reasons": [
          "入力も出力もモデルの分割方式でトークンに変換されます。同じ文字数でも個数は変わります。",
          "1文でも複数のトークンに分かれます。",
          "設問では出力トークンも課金対象です。",
          "分割方式はモデルにより異なり、固定の換算はできません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 6,
        "category": "生成AIの基礎",
        "prompt": "社内マニュアルを検索に使うため、見出しごとに短いまとまりに分割した。検索時に関連する部分だけを渡しやすくするこの処理は？",
        "choices": [
          "蒸留",
          "量子化",
          "チャンキング",
          "事前学習"
        ],
        "correct": 2,
        "reasons": [
          "別のモデルの振る舞いを学習する手法です。",
          "重みなどを表す数値の精度を下げる手法です。",
          "長い文書を検索しやすい単位に区切ります。手順の途中で分断しない工夫も重要です。",
          "大量のデータからモデルの基礎能力を獲得する処理です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 7,
        "category": "生成AIの基礎",
        "prompt": "複数の提供元の基盤モデルを共通のAWSサービスから試し、推論用サーバーを自社で用意せず文章生成を始めたい。どのサービスが合うか？",
        "choices": [
          "Amazon S3",
          "Amazon Transcribe",
          "Amazon Textract",
          "Amazon Bedrock"
        ],
        "correct": 3,
        "reasons": [
          "データを保存できますが、それ自体は基盤モデルを呼び出すためのサービスではありません。",
          "主な用途は音声の文字起こしです。",
          "主に書類画像から文字や項目を読み取ります。",
          "複数の基盤モデルをマネージドな環境でAPIから利用できます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 8,
        "category": "基盤モデルの活用",
        "prompt": "商品名を指定の形式に直させたい。指示文に変換前と変換後の組を3件載せ、新商品の変換を依頼する方法は？",
        "choices": [
          "ゼロショット",
          "少数例を使うプロンプト（Few-shot）",
          "ファインチューニング",
          "モデルの蒸留"
        ],
        "correct": 1,
        "reasons": [
          "見本を与えずに依頼する方法です。今回は3件の見本があります。",
          "入力の中に見本を示して、期待する出力形式を伝えます。モデルの重みは変えません。",
          "学習データで重みを更新します。指示文に例を入れるだけでは更新されません。",
          "別のモデルを教師としてモデルを学習する手法です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 9,
        "category": "基盤モデルの活用",
        "prompt": "同じ入力から、毎回なるべく似た分類結果を得たい。利用モデルでは温度を調整できる。ほかの条件を固定したとき、まず試す設定は？",
        "choices": [
          "温度を上げる",
          "最大出力長を大きくする",
          "質問のたびに異なる例を示す",
          "温度を下げる"
        ],
        "correct": 3,
        "reasons": [
          "候補の選び方が多様になり、結果のばらつきが増えやすくなります。",
          "出せる文章の長さが変わり、候補選択のばらつきを直接は抑えません。",
          "入力の条件が変わり、比較しにくくなります。",
          "確率の高い候補が選ばれやすくなります。完全な一致や正しさまで保証する設定ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 10,
        "category": "基盤モデルの活用",
        "prompt": "社内の手当規程は毎月変わる。回答の根拠として最新の該当箇所を提示し、モデルの再学習は避けたい。どの設計が適切か？",
        "choices": [
          "Amazon Bedrock Knowledge Basesで規程を更新・同期し、検索した根拠を使って回答する",
          "回答の最大文字数だけ増やす",
          "最初の版で一度だけ追加学習する",
          "すべての質問に同じ例文を付ける"
        ],
        "correct": 0,
        "reasons": [
          "検索拡張生成では文書の更新を検索側で反映し、該当箇所を回答と結び付けられます。",
          "出力できる長さを増やしても最新の規程は提供されません。",
          "今後の改定が反映されず、回答ごとの根拠も確保できません。",
          "質問に関連する最新の条文を取り出す処理がありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 11,
        "category": "基盤モデルの活用",
        "prompt": "2種類の基盤モデルで要約品質を比較する。費用や速度よりも「元の社内報に書かれた事実を保てるか」が重要だ。どの評価が妥当か？",
        "choices": [
          "出力の長さだけを比べる",
          "別々の記事を1本ずつ要約させて比較する",
          "同一の評価用記事で、主要な事実の欠落や誤りを共通基準で採点する",
          "最初の1文字が表示されるまでの時間だけを測る"
        ],
        "correct": 2,
        "reasons": [
          "同じ長さでも、誤った数値や人物が入ることがあります。",
          "記事の難しさの影響とモデルの差を区別できません。",
          "入力と評価基準をそろえ、事実を保持できるかを直接調べられます。",
          "応答速度は測れますが、事実の正確さは評価できません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 12,
        "category": "責任あるAI",
        "prompt": "利用部門にAIの用途、評価条件、既知の限界を伝え、想定外の用途での利用を防ぎたい。何を整備するか？",
        "choices": [
          "月別のクラウド請求書",
          "モデルカード",
          "APIの応答時間グラフだけ",
          "学習データのファイル名だけ"
        ],
        "correct": 1,
        "reasons": [
          "費用の内訳は分かりますが、適用限界は分かりません。",
          "利用目的や検証条件、注意すべき制約を一つの文書で共有できます。",
          "性能の一面しか分からず、適切な用途は判断できません。",
          "ファイルの所在だけでは評価結果や適用範囲を伝えられません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html"
      },
      {
        "number": 13,
        "category": "責任あるAI",
        "prompt": "音声案内を文字にするAIで、特定の話し方の場合だけ認識が悪いという声があった。公平性の点検として何を測るか？",
        "choices": [
          "同じ収録条件で話し方のグループごとに単語の誤り率を比較する",
          "全グループをまとめた処理件数だけを数える",
          "最も認識しやすい話者だけで再評価する",
          "グループごとの音声の長さだけを比べる"
        ],
        "correct": 0,
        "reasons": [
          "条件をそろえた比較で、全体平均に隠れた差を見つけられます。",
          "認識の誤りもグループ間の差も分かりません。",
          "問題の起きた話し方が対象から外れます。",
          "長さが同じでも認識結果が正しいとは限りません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html"
      },
      {
        "number": 14,
        "category": "責任あるAI",
        "prompt": "商品案内用の生成AIで、社内ルールにより回答を控える話題を定義し、入力と出力をそのルールで評価したい。どの機能が目的に合うか？",
        "choices": [
          "AWS Cost Explorer",
          "Amazon CloudWatchのCPUメトリクス",
          "Amazon Bedrock Guardrailsの拒否トピック",
          "S3のバージョニング"
        ],
        "correct": 2,
        "reasons": [
          "利用費を調べる機能です。文章の内容は評価しません。",
          "計算負荷の監視で、どの話題に答えたかは判断できません。",
          "対象外の話題を定義して入出力に適用できます。誤判定もあるため運用前後の評価が必要です。",
          "過去のファイルを残す機能です。対話中の内容は判定しません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html"
      },
      {
        "number": 15,
        "category": "セキュリティとガバナンス",
        "prompt": "営業向けの要約アプリが使うAWS権限を決める。必要なのは指定モデルの呼び出しと指定した文書の読み取りだけだ。適切な設計は？",
        "choices": [
          "全社員に管理者権限を配る",
          "全モデルの管理権限を付ける",
          "文書の削除権限も含める",
          "必要な対象と操作に限定したIAMロールを利用する"
        ],
        "correct": 3,
        "reasons": [
          "要約業務に関係ない操作まで可能になります。",
          "推論のためにモデル管理の権限まで与える必要はありません。",
          "読み取りだけの処理には削除権限は不要です。",
          "処理に必要な範囲に権限を絞る最小権限の考え方です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain5.html"
      },
      {
        "number": 16,
        "category": "セキュリティとガバナンス",
        "prompt": "生成AIの業務利用で、モデルの設定を誰がいつ変更したか後から調べたい。AWSが記録対象とする設定変更APIの履歴を確認するサービスは？",
        "choices": [
          "AWS Budgets",
          "AWS CloudTrail",
          "Amazon Translate",
          "利用料金のグラフだけ"
        ],
        "correct": 1,
        "reasons": [
          "利用額のしきい値を監視します。操作した主体を調べる機能ではありません。",
          "記録された管理イベントから、操作の主体、時刻、APIなどを確認できます。会話本文の保存とは別の目的です。",
          "文章を翻訳するサービスです。管理操作の履歴は収集しません。",
          "可視化には元データが必要です。管理イベントの記録元は別途必要です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain5.html"
      },
      {
        "number": 17,
        "category": "AIと機械学習の基礎",
        "prompt": "雑貨店で、過去の購入傾向が似た顧客をいくつかの集団に分けたい。お手本となるグループ分けはない。どの手法が適切か？",
        "choices": [
          "回帰",
          "二値分類",
          "多クラス分類",
          "クラスタリング"
        ],
        "correct": 3,
        "reasons": [
          "購入額などの連続した数値を予測する手法です。",
          "会員になるかどうかなど、既知の二つの区分を予測します。",
          "あらかじめ決めた複数の区分と正解例が必要です。",
          "正解の区分を与えず、購入頻度や商品構成などの近さでまとめます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 18,
        "category": "責任あるAI",
        "prompt": "在庫予測モデルが普段の3倍の発注を勧めた。担当者は今回の予測に特に影響した入力項目を知りたい。何を示すのがよいか？",
        "choices": [
          "全商品の平均予測誤差",
          "今回の予測への各特徴量の寄与",
          "予測処理の平均応答時間",
          "モデルの学習に使った計算料金"
        ],
        "correct": 1,
        "reasons": [
          "全体の精度は分かりますが、この商品の予測の内訳は分かりません。",
          "特売予定や直近の販売数が、基準と比べて予測をどちらに動かしたかを説明できます。",
          "結果が返る速さを示す指標です。",
          "費用を比較できますが、予測に影響した項目を特定できません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html"
      },
      {
        "number": 19,
        "category": "セキュリティとガバナンス",
        "prompt": "要約AIの入力候補としてS3に保管した文書に、個人の連絡先が含まれるか事前に調べたい。機密データの検出結果を得られるサービスは？",
        "choices": [
          "Amazon Macie",
          "AWS KMS",
          "AWS CloudTrail",
          "AWS Config"
        ],
        "correct": 0,
        "reasons": [
          "S3のオブジェクトを分析し、対応する形式の個人情報などを検出して報告します。",
          "暗号鍵を管理します。暗号化する前の文書の内容を分類する機能ではありません。",
          "APIの操作履歴を残します。文書内の連絡先は探しません。",
          "リソースの設定やその変化を記録します。文書の本文を分析する用途とは異なります。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain5.html"
      },
      {
        "number": 20,
        "category": "セキュリティとガバナンス",
        "prompt": "生成AIサービスの採用審査で、AWS側の管理体制について第三者が監査したSOC報告書を入手したい。どこで対象の報告書を探すか？",
        "choices": [
          "AWS Health",
          "AWS Cost Explorer",
          "AWS Artifact",
          "Amazon CloudWatch"
        ],
        "correct": 2,
        "reasons": [
          "障害やメンテナンスなど、サービスの稼働に関する情報を確認します。",
          "利用料金や使用量の推移を確認します。",
          "AWSの監査報告書を取得できます。対象サービスや監査期間も報告書で確認します。",
          "アプリのログやメトリクスを監視します。第三者の監査報告書は配布しません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain5.html"
      },
      {
        "number": 21,
        "category": "AIと機械学習の基礎",
        "prompt": "工場で実際に不良だった100個のうち、検査AIが不良と判定できたのは90個だった。この90%に当たる指標は？",
        "choices": [
          "適合率",
          "正解率",
          "再現率",
          "F1スコア"
        ],
        "correct": 2,
        "reasons": [
          "不良と判定した個数のうち、本当に不良だった割合です。",
          "良品も含む全検査数に対する正しい判定の割合です。",
          "実際の不良100個を分母にして、検出した90個を割ります。",
          "適合率と再現率の調和平均です。誤検出の情報も必要です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 22,
        "category": "AIと機械学習の基礎",
        "prompt": "季節商品の売上モデルを作る。来月の売上を予測する性能を測るため、時間順にデータを分ける方法は？",
        "choices": [
          "過去の月で学習し、後の月を最終評価用に残す",
          "全期間で学習し、同じ期間で評価する",
          "最新月だけで学習し、それ以前を評価する",
          "最終評価月の結果で何度もモデルを選び、その月で報告する"
        ],
        "correct": 0,
        "reasons": [
          "予測時点より先の売上を学習に混ぜず、実際の利用順序を再現できます。",
          "学習時に見たデータの評価になり、将来への性能を過大に見積もりかねません。",
          "新しい情報で過去を予測するため、運用の時間順序と逆です。",
          "評価月に合わせて選んだ結果になります。モデル選定には別の検証期間を使います。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 23,
        "category": "AIと機械学習の基礎",
        "prompt": "毎晩まとめて翌日の全商品の需要を予測する。翌朝までに処理が終わればよく、推論用のサーバーを常時待機させたくない。どれが合うか？",
        "choices": [
          "常時稼働するリアルタイム推論",
          "毎晩の追加学習だけ",
          "学習データへのラベル付けだけ",
          "夜間のバッチ推論"
        ],
        "correct": 3,
        "reasons": [
          "すぐに応答するために待機する構成は今回の条件から外れます。",
          "モデルを更新しても、翌日の予測値を出す処理が残ります。",
          "正解例の準備であり、予測を実行しません。",
          "まとまった入力に対してジョブを実行し、結果を翌朝までに保存できます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 24,
        "category": "生成AIの基礎",
        "prompt": "修理受付で、キズの写真と「左の角を見て」という文章を同じモデルに渡して要約したい。モデルを選ぶときに必須の条件は？",
        "choices": [
          "画像だけを出力できる",
          "画像と文章の両方を入力でき、文章を生成できる",
          "文章を数値ベクトルだけに変換できる",
          "音声だけを文字に変換できる"
        ],
        "correct": 1,
        "reasons": [
          "欲しい結果は文章の要約です。画像出力の能力だけでは入力条件を満たせません。",
          "異なる種類の入力をまとめて扱えるマルチモーダルモデルが合います。",
          "類似検索に使えますが、写真から説明文を作れません。",
          "音声の書き起こしでは写真のキズを扱えません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 25,
        "category": "生成AIの基礎",
        "prompt": "旅行案内AIが、実在しない列車の発車時刻をもっともらしく案内した。回答のどの問題に当たるか？",
        "choices": [
          "ハルシネーション",
          "推論の遅延",
          "入力のトークン分割",
          "出力の途中打ち切り"
        ],
        "correct": 0,
        "reasons": [
          "自然な文章に見えても、事実にない内容を生成しています。",
          "回答を返す速さについての問題で、内容の真偽とは別です。",
          "文章をモデルが扱う単位に区切る通常の処理です。",
          "文が最後まで出ない問題です。架空の時刻を述べたことは説明できません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 26,
        "category": "基盤モデルの活用",
        "prompt": "議事録全体を分割せず、指示と一緒に一度で渡したい。利用候補のモデルごとに、入力と出力の合計に上限がある。まず何を比較するか？",
        "choices": [
          "利用できる画像の解像度",
          "並列に実行できるリクエスト数",
          "埋め込みベクトルの次元数",
          "コンテキストウィンドウの大きさ"
        ],
        "correct": 3,
        "reasons": [
          "文章のみを渡すので、画像の画素数は条件に関係しません。",
          "同時に扱える件数と、1回で扱える長さは異なります。",
          "文章の特徴を表す数値の個数です。入力できる文章量を表しません。",
          "議事録と指示を入れても、要約の出力分を確保できる長さが必要です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 27,
        "category": "基盤モデルの活用",
        "prompt": "レビューを「好意的」「中立」「否定的」に分類させたい。指示文に分類基準だけを書き、見本のレビューも正解例も入れずに依頼した。この手法は？",
        "choices": [
          "Few-shotプロンプティング",
          "ファインチューニング",
          "Zero-shotプロンプティング",
          "検索拡張生成"
        ],
        "correct": 2,
        "reasons": [
          "いくつかの入力と正解の見本を指示文に添えます。",
          "学習データを用いてモデルの重みを調整します。",
          "その場の指示に解答例を含めず、モデルに依頼しています。",
          "外部の文書を検索して指示に加える処理はありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 28,
        "category": "基盤モデルの活用",
        "prompt": "同じ業務に使う生成モデル2つの応答速度を比較する。利用者のうち遅い側の体験も考慮し、95%のリクエストが何秒以内で完了したかを知りたい。使う値は？",
        "choices": [
          "応答時間の平均値",
          "応答時間の95パーセンタイル",
          "1秒当たりの処理件数",
          "最大応答時間"
        ],
        "correct": 1,
        "reasons": [
          "極端に遅い処理の影響を受けます。95%の境目は示しません。",
          "時間を短い順に並べたときに約95%が収まる境目です。",
          "全体の処理能力を示します。各利用者の待ち時間の分布は分かりません。",
          "最も遅かった1件の値で、95%の境目とは異なります。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 29,
        "category": "責任あるAI",
        "prompt": "記事の下書きを作るAIで、担当者が内容を確かめるまで公開できない運用にしたい。どこに人の判断を入れるか？",
        "choices": [
          "毎月の請求額を人が確認する",
          "公開後に一部の記事を抜き取って確認する",
          "モデルを採用するときだけ担当者が評価する",
          "記事ごとに承認が済むまで下書きに留める"
        ],
        "correct": 3,
        "reasons": [
          "費用の監督はできますが、個々の記事の公開は止められません。",
          "確認前に読者へ届く記事が残ります。",
          "導入後に作られる個々の記事を確認できません。",
          "公開前に人が判断し、誤りがあれば修正や差し戻しができます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html"
      },
      {
        "number": 30,
        "category": "セキュリティとガバナンス",
        "prompt": "学習用の表で誤りが発覚した。その表のどの版をどのように加工し、どのモデルに使ったかを追いたい。継続して記録すべきものは？",
        "choices": [
          "データの来歴と学習ジョブの対応",
          "推論画面の配色変更の履歴",
          "モデル別の月間利用額だけ",
          "直近の推論結果だけ"
        ],
        "correct": 0,
        "reasons": [
          "元データから加工・学習までのつながりをたどり、影響のあるモデルを絞れます。",
          "画面の変更と学習データの版は結び付きません。",
          "金額からは加工の順序や元データを特定できません。",
          "一つの出力から、学習時のデータの流れは復元できません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain5.html"
      },
      {
        "number": 31,
        "category": "セキュリティとガバナンス",
        "prompt": "VPC内のアプリからAmazon Bedrockの推論APIを呼ぶ。インターネットゲートウェイやNATを通さずに、プライベートIPで接続するには？",
        "choices": [
          "AWS Artifactから監査報告書を取得する",
          "AWS KMSで保存データの暗号鍵を管理する",
          "AWS PrivateLinkのインターフェイスVPCエンドポイントをBedrock Runtime用に作る",
          "Amazon CloudWatchで推論の回数を監視する"
        ],
        "correct": 2,
        "reasons": [
          "報告書の取得ではネットワーク経路は変わりません。",
          "保存データを守る機能で、接続経路は提供しません。",
          "VPC内のプライベートIPから推論APIを利用できます。呼び出し権限は別途必要です。",
          "利用状況を監視しても、プライベート接続は作られません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain5.html"
      },
      {
        "number": 32,
        "category": "基盤モデルの活用",
        "prompt": "顧客への返信文に独自の文体を学ばせたい。承認済みの問い合わせと模範返信の組が多数あり、対応する基盤モデルの重みを追加学習で調整する。どの方法か？",
        "choices": [
          "検索インデックスの更新",
          "教師ありファインチューニング",
          "推論時の温度調整",
          "モデルの事前学習をゼロから行う"
        ],
        "correct": 1,
        "reasons": [
          "探せる文書は増えますが、モデルの重みは変わりません。",
          "入力と望ましい出力の組を使い、既存モデルを目的に合わせて調整します。",
          "生成時のばらつきを変える設定です。模範返信を学習させる操作ではありません。",
          "既存の基盤モデルを引き継いで調整する条件に合いません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 33,
        "category": "AIと機械学習の基礎",
        "prompt": "通信販売の注文で、AIが追加確認の対象にした50件のうち、本当に確認が必要だったのは40件。この80%に当たる指標は？",
        "choices": [
          "正解率",
          "再現率",
          "平均絶対誤差",
          "適合率"
        ],
        "correct": 3,
        "reasons": [
          "全注文について、確認が不要と正しく判定した件数も含めて求めます。",
          "実際に確認が必要な全注文が分母です。見逃しの件数も必要です。",
          "数値予測のずれの大きさを扱う指標です。",
          "確認対象と予測した50件を分母に、正しく対象にした40件を割ります。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 34,
        "category": "AIと機械学習の基礎",
        "prompt": "リサイクル店で、商品の状態や使用年数から中古品の買取金額を円単位で予測したい。過去の買取金額を正解例にする。どの課題に当たるか？",
        "choices": [
          "二値分類",
          "回帰",
          "クラスタリング",
          "物体検出"
        ],
        "correct": 1,
        "reasons": [
          "買い取るかどうかなど、二つの区分に分ける課題に合います。",
          "金額のように大小や差に意味がある数値を予測します。",
          "正解の金額を与えず、似た品をまとめる用途です。",
          "写真の中の対象物と位置を見つける課題です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 35,
        "category": "AIと機械学習の基礎",
        "prompt": "倉庫ロボットを仮想環境で練習させる。短時間で目的地に着けば加点し、遠回りをすれば減点する。行動を繰り返して得点の合計を増やす学習方法は？",
        "choices": [
          "強化学習",
          "教師あり学習による分類",
          "クラスタリング",
          "次元削減"
        ],
        "correct": 0,
        "reasons": [
          "行動の結果として報酬を受け取り、累積報酬が増えるように行動方針を学びます。",
          "各場面で正解の動作ラベルを与えて分類させる条件ではありません。",
          "似た状態をまとめるだけでは、報酬を最大化する行動を学べません。",
          "情報を少数の変数で表す処理です。行動の評価方法を表しません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 36,
        "category": "生成AIの基礎",
        "prompt": "展示会の案内AIを試作する。初月は利用が数日間だけで、モデルの処理能力を事前に確保する要件はない。利用モデルは入出力トークン課金に対応する。試作期間の固定負担を避けるには？",
        "choices": [
          "期間を決めて推論能力を予約する",
          "自前のGPUサーバーを常時稼働させる",
          "オンデマンド推論で使った分を支払う",
          "最初に独自モデルを一から学習する"
        ],
        "correct": 2,
        "reasons": [
          "一定の処理能力を確保したい用途に向きますが、使わない期間の負担が生じ得ます。",
          "利用のない日にも稼働時間に応じた費用がかかります。",
          "モデルの処理能力を事前に購入せず、実際の入出力に応じて試せます。",
          "試作前に学習用の計算資源やデータの費用が必要です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 37,
        "category": "生成AIの基礎",
        "prompt": "カタログ制作で「木の机の上に青いマグカップ」という指示から、撮影していない商品イメージを新しく作りたい。直接使える機能は？",
        "choices": [
          "テキストからの画像生成",
          "画像からの説明文生成",
          "画像の類似検索",
          "画像分類"
        ],
        "correct": 0,
        "reasons": [
          "文章で条件を指定し、それに合う画像を生成します。",
          "画像を入力して文章を得るので、入出力の向きが逆です。",
          "登録済み画像から似たものを探します。新しい構図を生成する処理ではありません。",
          "画像に商品区分などのラベルを付ける機能です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 38,
        "category": "生成AIの基礎",
        "prompt": "店舗の案内AIが在庫検索と配送予定照会の両方を使う。モデルや接続先が増えても、利用できるツールの発見や呼び出しを共通の取り決めで行いたい。どれが該当するか？",
        "choices": [
          "ベクトル埋め込み",
          "コンテキストウィンドウ",
          "教師あり学習",
          "Model Context Protocol（MCP）"
        ],
        "correct": 3,
        "reasons": [
          "検索用に内容の特徴を数値化します。ツールの接続規約にはなりません。",
          "一度に扱える情報量の範囲です。ツールの呼び出し方は決めません。",
          "正解例から学ぶ手法です。外部システムとの通信規約ではありません。",
          "AIアプリから外部ツールなどを発見し、利用するための共通仕様です。接続先の権限管理は別途必要です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 39,
        "category": "基盤モデルの活用",
        "prompt": "会議要約を人が作った見本と比較する。見本に含まれる単語のうち、生成した要約にも現れる割合を測りたい。どれを使うか？",
        "choices": [
          "推論の平均応答時間",
          "ROUGE-1の再現率",
          "生成文のトークン数",
          "BERTScoreによる意味の類似度"
        ],
        "correct": 1,
        "reasons": [
          "速さを測る値なので、文章の一致は評価できません。",
          "見本の単語数を基準に、重複回数を考慮した単語の一致を測ります。言い換えは一致しないことがあります。",
          "長さの目安です。同じ長さでも単語は異なることがあります。",
          "文脈を踏まえた表現の近さを測るため、単語そのものの一致率とは異なります。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 40,
        "category": "基盤モデルの活用",
        "prompt": "旅費申請のアシスタントに、申請内容に応じて経路検索を使うか規程を検索するかを決めさせ、結果を見て必要な情報を追加で取得させたい。中心となる仕組みは？",
        "choices": [
          "毎回同じ文章を返す定型テンプレート",
          "規程文書を一度だけ検索して要約する処理",
          "許可されたツールを選択して実行するAIエージェント",
          "経路検索の結果をまとめて保存するキャッシュ"
        ],
        "correct": 2,
        "reasons": [
          "入力ごとに必要な処理を選び直せません。",
          "回答の根拠は補えますが、結果を見て経路検索などを追加実行する手順がありません。",
          "目標と途中の結果に応じて次の処理を選べます。申請の確定などには別途承認を設けられます。",
          "前の結果を再利用できますが、次に必要な処理を判断しません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 41,
        "category": "責任あるAI",
        "prompt": "問い合わせ分類モデルが、意味を保ったまま句読点や空白を少し変えるだけで別の部門へ振り分ける。優先して評価したい特性は？",
        "choices": [
          "透明性",
          "頑健性",
          "機密性",
          "処理能力"
        ],
        "correct": 1,
        "reasons": [
          "仕組みや判断の根拠を利用者に説明できるかに関係します。",
          "意味を変えない小さな入力の変化でも、期待する判定が保たれるかを調べます。",
          "権限のない人が情報を見られないようにする性質です。",
          "一定時間に処理できる件数に関係します。判定の一貫性を表す値ではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html"
      },
      {
        "number": 42,
        "category": "責任あるAI",
        "prompt": "観光案内AIの評価用アンケートをスマホアプリの利用者だけから集めた。窓口や電話だけを使う人の意見が抜ける。評価データの偏りを減らすには？",
        "choices": [
          "窓口や電話の利用者からも回答を集め、利用者構成と照らす",
          "同じアプリの回答を複製して件数を増やす",
          "回答を収集日時順からランダム順に変える",
          "アプリ内だけで回答件数を10倍にする"
        ],
        "correct": 0,
        "reasons": [
          "抜けていた利用者層を含め、想定する利用者全体をどの程度代表しているか点検できます。",
          "未収集の利用者層の意見は増えません。",
          "順番を変えても回答者の構成は同じです。",
          "件数が増えてもアプリを使わない層は含まれません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html"
      },
      {
        "number": 43,
        "category": "セキュリティとガバナンス",
        "prompt": "社内FAQ向けAIを評価する。必要なのは相談の内容と回答の妥当性で、記入者の氏名や社員番号は不要だ。データ最小化に沿う準備は？",
        "choices": [
          "全項目を暗号化してそのまま評価に渡す",
          "社員番号で並べ替えてから渡す",
          "氏名を別の列にもコピーしておく",
          "不要な項目を取り除き、自由記述の識別情報も点検する"
        ],
        "correct": 3,
        "reasons": [
          "暗号化しても、不要な項目まで評価処理の対象になります。",
          "並べ替えても不要な識別情報は残ります。",
          "同じ情報の保存場所が増えます。",
          "目的に必要な情報に絞り、本文に紛れた個人情報も確認します。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain5.html"
      },
      {
        "number": 44,
        "category": "セキュリティとガバナンス",
        "prompt": "AI用の文書を置くS3バケットについて、社内で定めた暗号化設定に合っているかを継続評価し、設定が変わった時期も追いたい。どれが適切か？",
        "choices": [
          "Amazon Macie",
          "AWS Artifact",
          "AWS Configの設定記録とルール",
          "AWS Cost Explorer"
        ],
        "correct": 2,
        "reasons": [
          "オブジェクト内の機密データの発見に向きます。バケット設定の変更履歴が主な目的ではありません。",
          "AWSの監査報告書を取得できます。自社バケットを個別に継続評価しません。",
          "対象リソースの設定履歴を残し、指定したルールへの適合状況を確認できます。",
          "料金や使用量を分析するためのサービスです。暗号化設定の適合判定はできません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain5.html"
      },
      {
        "number": 45,
        "category": "基盤モデルの活用",
        "prompt": "毎回同じ長い商品規約の後ろに、顧客ごとに違う短い質問を付ける。対応モデルで共通部分の入力処理を再利用し、応答時間と費用を抑えたい。どれを使うか？",
        "choices": [
          "質問に対する最終回答を一つに固定する",
          "規約を毎回ランダムな順で並べる",
          "プロンプトキャッシュ",
          "最大出力トークン数を増やす"
        ],
        "correct": 2,
        "reasons": [
          "規約が同じでも質問は違うので、同じ回答は使い回せません。",
          "入力の先頭が変わると、共通部分を再利用しにくくなります。",
          "繰り返す同一の先頭部分を対象に、対応モデルの条件や有効期間内で処理結果を再利用します。",
          "生成できる長さの上限が変わるだけで、規約の処理は再利用されません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 46,
        "category": "基盤モデルの活用",
        "prompt": "高性能な大型モデルが作る要約を教師データとして、小型モデルでも近い品質を低い推論費用で実現したい。何と呼ぶか？",
        "choices": [
          "知識蒸留",
          "量子化",
          "検索拡張生成",
          "入力の分割"
        ],
        "correct": 0,
        "reasons": [
          "教師モデルの出力などを使い、生徒モデルに振る舞いを学ばせます。",
          "重みなどを少ないビット数で表します。教師モデルの出力を学ぶ手法とは別です。",
          "回答時に関連文書を補います。小型モデルに大型モデルの出力を学習させる工程はありません。",
          "長い文書を小さく分ける処理です。モデル間で知識は移りません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 47,
        "category": "基盤モデルの活用",
        "prompt": "社内FAQで質問に関係する文書を検索し、生成AIに渡している。回答の間違いが検索の段階で起きているかを調べたい。最初に測る項目は？",
        "choices": [
          "生成文の平均文字数",
          "回答画面で利用者が過ごした時間",
          "生成モデルの1秒当たりの出力トークン数",
          "正しい根拠文書が検索上位5件に含まれる質問の割合"
        ],
        "correct": 3,
        "reasons": [
          "回答の長さでは、必要な文書が手元に届いたかは分かりません。",
          "画面の使いやすさにも影響され、検索部分だけを評価できません。",
          "生成の速さが分かります。文書を選ぶ精度は測れません。",
          "正しい文書が分かっている質問を使い、回答を生成する前の検索結果を単独で点検できます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 48,
        "category": "基盤モデルの活用",
        "prompt": "担当者がAmazon Bedrockで案内文の指示を変更したところ、回答の形式が崩れた。新旧の指示を識別して、以前の版でテストし直せるようにしたい。何を使うか？",
        "choices": [
          "同じファイル名のまま古い指示を上書きする",
          "Prompt managementでプロンプトのバージョンを作成する",
          "最新の生成結果だけを保存する",
          "生成の温度を毎回変える"
        ],
        "correct": 1,
        "reasons": [
          "変更前の文面を復元できません。",
          "指示の版を固定して識別できます。比較時にはモデルや推論設定もそろえます。",
          "生成文だけでは使った指示を正確に再現できません。",
          "指示の変更と設定の影響が混ざり、比較が難しくなります。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 49,
        "category": "基盤モデルの活用",
        "prompt": "問い合わせ窓口で、AIの回答を読んで手続きまで完了できるかを改善したい。モデルを変える前後で最も直接的に比較する指標は？",
        "choices": [
          "利用者1人当たりの回答文字数",
          "モデルに一度に渡せるトークン数",
          "サーバーに届いた質問の総数",
          "手続きを開始した利用者のうち完了できた割合"
        ],
        "correct": 3,
        "reasons": [
          "長い回答でも、手続きが完了したとは限りません。",
          "処理できる情報量の上限です。利用者の行動は分かりません。",
          "利用者数や同じ人の再質問でも増減するため、解決の度合いは分かりません。",
          "同じ手続き、同じ集計期間で比較すると、目的の達成度を測れます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 50,
        "category": "基盤モデルの活用",
        "prompt": "定型的な問い合わせと複雑な問い合わせの両方に大型モデルを使っている。定型だけは小型モデルも品質基準を満たし、1件の費用は安い。複雑な質問は大型モデルのみ合格した。質問の種類を確実に分けられるとき、品質を保ち推論費用を下げる方法は？",
        "choices": [
          "すべて小型モデルに切り替える",
          "定型は小型、複雑な質問は大型に振り分ける",
          "定型は大型、複雑な質問は小型にする",
          "すべて両モデルで生成し、大型の出力だけを返す"
        ],
        "correct": 1,
        "reasons": [
          "複雑な質問が品質基準を下回ります。",
          "定型の費用を下げつつ、それぞれで基準を満たすモデルを選べます。",
          "品質基準を満たせない側で小型モデルを使ってしまいます。",
          "大型を全件使う上に小型の処理も増えるため、費用を削減できません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 51,
        "category": "生成AIの基礎",
        "prompt": "案内AIに毎日2,000件の質問が届く。1件当たり入力800トークン、出力200トークン。入力1,000トークン当たり1円、出力1,000トークン当たり3円と仮定する。ほかの費用がない場合、1日分はいくらか？",
        "choices": [
          "1,600円",
          "2,000円",
          "2,800円",
          "6,000円"
        ],
        "correct": 2,
        "reasons": [
          "入力だけの費用です。出力40万トークン分が抜けています。",
          "出力も入力と同じ単価で計算しています。出力は3倍の単価です。",
          "入力160万トークンで1,600円、出力40万トークンで1,200円です。",
          "入力と出力の両方を高い方の単価で計算した金額です。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 52,
        "category": "生成AIの基礎",
        "prompt": "コールセンターで、すでに文字にした通話記録から合意事項と次の対応を短い引き継ぎ文にまとめたい。生成AIに任せる中心的な処理は？",
        "choices": [
          "文章の要約",
          "音声認識",
          "感情分類だけ",
          "音声合成"
        ],
        "correct": 0,
        "reasons": [
          "元の記録から重要な点を抽出し、短い文章に整理できます。",
          "音声を文字にする工程は完了しています。",
          "満足・不満といった区分だけでは、何に合意したかを伝えられません。",
          "文章を音声に変換します。引き継ぎ文の作成とは方向が異なります。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 53,
        "category": "責任あるAI",
        "prompt": "画像生成AIで作った広告素材を採用する前に、既存の著作物とよく似た表現がないか心配になった。知的財産に関する公開前の点検は？",
        "choices": [
          "出力サイズだけを変えて公開する",
          "AIが作ったという理由で全件の確認を省く",
          "利用条件と生成物を点検し、疑わしいものを権利確認の担当へ回す",
          "生成にかかった時間だけを記録する"
        ],
        "correct": 2,
        "reasons": [
          "サイズを変えても表現の類似性は残ります。",
          "生成方法だけで第三者の権利に関する疑問は解消しません。",
          "利用条件と個々の表現を両方確認し、判断が難しい場合は公開を保留できます。",
          "処理時間は既存作品との類似性を示しません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html"
      },
      {
        "number": 54,
        "category": "責任あるAI",
        "prompt": "AIチャットの相手を人間の担当者だと思っていたという相談が届いた。透明性を高め、必要なときに人へ相談できるようにする改善は？",
        "choices": [
          "会話の前にAIの担当範囲と限界を表示し、有人窓口への切替方法を示す",
          "返信の文体をさらに人間らしくする",
          "社内の開発者向け資料にだけ制約を書く",
          "返信の表示に数秒の待ち時間を加える"
        ],
        "correct": 0,
        "reasons": [
          "誰が応答しているかと、回答が難しい場合の選択肢を事前に把握できます。",
          "相手がAIかどうかは、自然な文体だけでは分かりません。",
          "利用者が会話中に確認できません。",
          "待ち時間ではAIの利用や相談方法が伝わりません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html"
      },
      {
        "number": 55,
        "category": "AIと機械学習の基礎",
        "prompt": "商品の需要予測で、単純すぎるモデルを選んだ。十分な学習をしても学習用と検証用の両方で誤差が大きく、明らかな季節変動すら表現できていない。この状態は？",
        "choices": [
          "過学習",
          "学習不足（アンダーフィッティング）",
          "データの重複排除",
          "バッチ推論"
        ],
        "correct": 1,
        "reasons": [
          "学習用では非常に良いのに未知のデータで性能が悪化する状態が典型です。",
          "モデルの表現力が足りず、学習データの規則性も十分に捉えていません。",
          "同じデータを取り除く作業で、モデルの適合状態ではありません。",
          "まとめて予測を実行する方式です。誤差の大きさを表しません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 56,
        "category": "AIと機械学習の基礎",
        "prompt": "通販サイトで、従来の予測モデルを作った時期より入力に使うアクセス端末のうちスマホの割合が大きく増えた。正解となる購買結果はまだ届いていない。現時点で確認できる変化は？",
        "choices": [
          "予測精度が必ず低下した",
          "入力と正解の関係が必ず変わった",
          "モデルの重みが自動的に変わった",
          "入力データの分布が変わった"
        ],
        "correct": 3,
        "reasons": [
          "実績と照らしていないので、精度の低下はまだ断定できません。",
          "スマホの利用割合が変わっても、端末ごとの購買傾向は同じ可能性があります。",
          "入力が変わっただけでモデルの重みまで変更されるとは限りません。",
          "端末種別という入力項目の比率が変化しています。正解が届いたら性能への影響も調べます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 57,
        "category": "AIと機械学習の基礎",
        "prompt": "海外支店から届いた英語の会議音声を、英語の逐語録と日本語訳の両方で保管したい。専用のAWSサービスをどの順で使うか？",
        "choices": [
          "Amazon Translate → Amazon Transcribe",
          "Amazon Transcribe → Amazon Translate",
          "Amazon Polly → Amazon Translate",
          "Amazon Transcribe → Amazon Comprehend"
        ],
        "correct": 1,
        "reasons": [
          "Translateが受け付けるのは翻訳対象のテキストや文書です。音声のままでは先に書き起こせません。",
          "音声を英語の文章にして保存し、その文章を日本語に翻訳します。",
          "Pollyは文章から音声を合成します。元の録音を英語の文章に戻せません。",
          "書き起こしの後に文章の分析はできますが、日本語訳を作る役割がありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 58,
        "category": "AIと機械学習の基礎",
        "prompt": "駅の放送システムで、すでに確定した案内文を読み上げる。話す速さや休止も指定したい。音声合成を担当するサービスは？",
        "choices": [
          "Amazon Lex",
          "Amazon Transcribe",
          "Amazon Translate",
          "Amazon Polly"
        ],
        "correct": 3,
        "reasons": [
          "利用者の意図を認識し、対話を組み立てるサービスです。今回は対話が不要です。",
          "録音から文章への変換に使います。今回の入出力は逆です。",
          "文章を別の言語に訳します。音声ファイルの合成は担いません。",
          "文章から音声を合成します。対応する音声ではSSMLを使って間や読み方も調整できます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 59,
        "category": "AIと機械学習の基礎",
        "prompt": "宿泊予約のチャットで「来週泊まりたい」と言われたら、予約の意図を識別し、不足している宿泊日や人数を順番に聞いて埋めたい。インテントとスロットを設定するサービスは？",
        "choices": [
          "Amazon Lex",
          "Amazon Comprehend",
          "Amazon Polly",
          "Amazon Transcribe"
        ],
        "correct": 0,
        "reasons": [
          "インテントで目的を表し、予約に必要な項目をスロットとして対話の中で集めます。",
          "文章から情報を抽出できますが、スロットを埋める対話そのものは管理しません。",
          "質問文の読み上げに使えますが、何を次に聞くかは管理しません。",
          "音声を文字にできますが、予約の進み具合は管理しません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 60,
        "category": "AIと機械学習の基礎",
        "prompt": "英語のアンケート回答1万件がすでにテキストで保存されている。独自モデルを学習せず、肯定・否定・中立・混合に分ける専用の感情分析APIを使いたい。どのサービスか？",
        "choices": [
          "Amazon Translate",
          "Amazon Lex",
          "Amazon Comprehend",
          "Amazon Polly"
        ],
        "correct": 2,
        "reasons": [
          "言語間の翻訳が目的です。感情の区分は返しません。",
          "対話形式のアプリを構築します。保存済みテキストをまとめて感情分析する専用サービスではありません。",
          "対応言語のテキストについて、感情の区分と各区分のスコアを返せます。",
          "入力文を音声にします。感情の分類を取得するAPIではありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html"
      },
      {
        "number": 61,
        "category": "生成AIの基礎",
        "prompt": "印刷会社の見積額は、用紙代と部数と固定の料金表から一意に決まる。見積金額には一円の違いも許されない。生成AIも使って顧客に分かりやすく説明するには？",
        "choices": [
          "毎回AIに料金表から暗算させる",
          "AIに過去の似た見積額をそのまま出させる",
          "金額は計算プログラムで確定して固定表示し、AIには説明文の下書きを任せる",
          "AIに複数回答させて金額の平均を取る"
        ],
        "correct": 2,
        "reasons": [
          "正しい金額が常に再現される保証がありません。",
          "過去と部数や単価が違えば金額は変わります。",
          "決まった規則で正確に計算する処理と、読みやすい文章を作る処理を分けられます。",
          "候補の平均が料金表に従った正しい値になる保証はありません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 62,
        "category": "生成AIの基礎",
        "prompt": "大量の文書で幅広い言語の規則を先に学習したモデルを、翻訳・要約・質問応答など複数の仕事の土台として利用する。このモデルの呼び方は？",
        "choices": [
          "基盤モデル",
          "単一の文書の埋め込みベクトル",
          "検索インデックス",
          "評価用データセット"
        ],
        "correct": 0,
        "reasons": [
          "広い範囲のデータで事前学習し、多様な用途に応用できるモデルを指します。",
          "文章の特徴を数値で表した結果です。複数の仕事を実行するモデルそのものではありません。",
          "関連文書を取り出すための構造です。言語を生成する能力そのものではありません。",
          "性能を調べるための例の集まりです。学習済みモデルとは区別します。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html"
      },
      {
        "number": 63,
        "category": "基盤モデルの活用",
        "prompt": "長文を要約するAIの新旧2版を公平に比べたい。評価者が新しい版を好む先入観と、常に左側の案を選ぶ傾向の両方を抑える方法は？",
        "choices": [
          "新しい版を必ず左に置き、版を表示する",
          "版を隠し、同じ原文への2案の左右を毎回無作為にする",
          "版だけを隠し、新しい版を必ず左に置く",
          "新しい版には短い原文、旧版には長い原文を使う"
        ],
        "correct": 1,
        "reasons": [
          "版と位置の両方が得点に影響し得ます。",
          "どの版かという先入観を抑え、表示位置の偏りも一方だけに集中しにくくします。",
          "版は分からなくても、左を好む人の評価が新しい版に偏ります。",
          "原文の難しさによる差とモデルによる差を切り分けられません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 64,
        "category": "基盤モデルの活用",
        "prompt": "社内文書検索で候補の文章を数値ベクトルに変換済みだ。質問のベクトルに近いものを大量の候補から効率よく探す機能を使いたい。どれが最も直接的か？",
        "choices": [
          "生成した文章の文法検査",
          "作成日時の新しい順の並べ替え",
          "ファイル名の完全一致検索",
          "Amazon OpenSearch Serviceのベクトル検索"
        ],
        "correct": 3,
        "reasons": [
          "生成後の文章を点検する処理です。文書候補は検索しません。",
          "新しい文書が質問と意味的に近いとは限りません。",
          "質問と表現が異なる関連文書を、意味の近さで選べません。",
          "ベクトル間の近さを基に、質問に関連しそうな文章を取り出せます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html"
      },
      {
        "number": 65,
        "category": "責任あるAI",
        "prompt": "採用支援AIで二つの候補を比べている。モデルAは判断が簡潔な条件分岐で追え、Bは多数の層がある。両方が必要な精度を満たすとき、担当者が判定の手順を直接追えることを最優先する選択は？",
        "choices": [
          "条件分岐をたどれるA",
          "層の数が多いという理由だけでB",
          "推論が速い方を必ず選ぶ",
          "両方の点数を平均して判定理由を残さない"
        ],
        "correct": 0,
        "reasons": [
          "どの条件を通って結論に至ったかを担当者が確認できます。公平性の評価は別に必要です。",
          "層の多さは判定手順の読み取りやすさを保証しません。",
          "処理速度と、人が判定の過程を追えるかは別の観点です。",
          "複数の判定を混ぜて理由を記録しないと、最終判断を追いにくくなります。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html"
      },
      {
        "number": 66,
        "category": "責任あるAI",
        "prompt": "商品の説明を作るAIが「再生素材100%」と回答した。担当者は断言の根拠に使った文章をすぐ確認したい。画面に何を添えるのが有効か？",
        "choices": [
          "回答が完成するまでの秒数",
          "同じ回答を別の文体で書いた文章",
          "参照した仕様書の版と該当箇所へのリンク",
          "AIによる「自信があります」という一文"
        ],
        "correct": 2,
        "reasons": [
          "生成の速さから素材の割合は検証できません。",
          "言い換えても、根拠が正しいかは確かめられません。",
          "その商品と版が合い、記載が主張を裏付けるかを人が確認できます。",
          "自己評価だけでは事実を照らし合わせられません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html"
      },
      {
        "number": 67,
        "category": "セキュリティとガバナンス",
        "prompt": "AI用データの保管規則で、保存時の暗号化に使う鍵を自社のポリシーで管理し、誰がその鍵を利用できるか制御したい。AWSで鍵を作成し管理するサービスは？",
        "choices": [
          "Amazon Macie",
          "AWS CloudTrail",
          "AWS Artifact",
          "AWS Key Management Service（AWS KMS）"
        ],
        "correct": 3,
        "reasons": [
          "S3の機密データを発見するサービスです。暗号鍵を作成して利用権限を管理する役割ではありません。",
          "鍵の利用に関するAPIの履歴を調べられますが、鍵自体を管理しません。",
          "監査報告書などの入手に使います。暗号鍵は管理しません。",
          "カスタマーマネージドキーを作成し、キーポリシーなどで利用を制御できます。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain5.html"
      },
      {
        "number": 68,
        "category": "セキュリティとガバナンス",
        "prompt": "承認済みの部門だけが読める人事規程と、全社員向けの一般規程を同じ検索基盤に置く。文書検索付きAIで、質問者に閲覧権限がない本文をモデルに渡さないために必要な処理は？",
        "choices": [
          "最後に回答画面の文字色を変える",
          "検索時に質問者の閲覧権限で文書を絞り、許可された結果だけを渡す",
          "全件をモデルへ渡し、秘密の内容は答えないよう依頼する",
          "回答後に禁止語を取り除く"
        ],
        "correct": 1,
        "reasons": [
          "出力時の表示を変えても、すでにモデルへ渡った本文には影響しません。",
          "モデルへ入力する前に、アクセス権に応じて検索結果を制限できます。",
          "モデルへの入力時点で権限外の本文まで渡っています。",
          "出力の確認だけでは、入力に含める文書の範囲を制限できません。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain5.html"
      }
    ]
  }
};
