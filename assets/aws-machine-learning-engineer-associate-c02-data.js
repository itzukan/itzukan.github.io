window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "MLとAIのデータ準備",
        "prompt": "通販の推薦システムで SageMaker Feature Store を利用する。商品ページでは会員ごとの最新の特徴量を低遅延で取得し、再学習では過去の特徴量の履歴をまとめて分析したい。どの構成が適切か。",
        "choices": [
          "オンラインストアだけを使い、全履歴もそこから読む",
          "オンラインストアで最新値を取得し、オフラインストアに履歴を蓄積する",
          "オフラインストアで即時取得し、オンラインストアを全履歴の保管先にする",
          "オフラインストアだけを使い、ページ表示のたびに全履歴を集計する"
        ],
        "correct": 1,
        "reasons": [
          "オンラインストアはレコード識別子ごとに最新の値を保持する用途で、過去の全版は残さない。",
          "オンラインは低遅延な推論用の取得、オフラインは履歴を使う学習や一括処理に適している。",
          "両ストアの役割が逆であり、オンライン側で全履歴を保持できない。",
          "履歴は使えるが、毎回の全件集計は低遅延での最新値取得に適さない。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html"
      },
      {
        "number": 2,
        "category": "MLとAIのデータ準備",
        "prompt": "過去の注文時点で翌月の購入を予測する学習データを作る。Feature Store の履歴に注文後の会員ランク変更も含まれる。将来の情報が学習に混ざらない結合はどれか。",
        "choices": [
          "現在のランクを過去の全注文に付ける",
          "注文日に最も近い記録を前後から選ぶ",
          "翌月末のランクを付ける",
          "注文時点までに利用できた最新のランクを注文ごとに結合する"
        ],
        "correct": 3,
        "reasons": [
          "注文後のランク変更が過去に反映される。",
          "注文後の記録を選ぶ可能性がある。",
          "予測対象期間の購入によって決まった情報が混入し得る。",
          "時点を指定した結合により、予測時に知り得た値を再現できる。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-create-a-dataset.html"
      },
      {
        "number": 3,
        "category": "MLとAIのデータ準備",
        "prompt": "倉庫で撮影した箱の画像に、社内の担当者が破損箇所を囲む枠を付ける。担当者へ作業を割り振り、物体検出用の教師データを作るサービスはどれか。",
        "choices": [
          "SageMaker Ground Truth",
          "SageMaker Feature Store",
          "SageMaker Model Registry",
          "SageMaker Model Monitor"
        ],
        "correct": 0,
        "reasons": [
          "作業者に画像のラベル付けを依頼し、結果を学習用に収集できる。",
          "特徴量の保存・参照を管理し、画像への枠付けを人に割り振る機能ではない。",
          "学習後のモデルの版や承認状況を管理する。",
          "運用中の品質を監視するための機能である。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/sms.html"
      },
      {
        "number": 4,
        "category": "MLとAIのデータ準備",
        "prompt": "Bedrock ナレッジベースで手順書を固定長に分割したところ、条件とその直後の注意書きが別の断片に分かれた。断片の最大長を変えずに境界付近の文脈を両側に残す設定はどれか。",
        "choices": [
          "重複率をゼロにする",
          "生成時の最大出力長を増やす",
          "隣接するチャンクの重複率を上げる",
          "回答の表示順を変える"
        ],
        "correct": 2,
        "reasons": [
          "隣の断片と共有される部分がなくなる。",
          "回答できる長さは変わるが、取り込み時の分割は変わらない。",
          "前の断片の末尾が次の断片にも入るため、境界をまたぐ内容を一緒に検索しやすくなる。",
          "保存される断片の内容は変化しない。"
        ],
        "reference": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html"
      },
      {
        "number": 5,
        "category": "MLとAIのデータ準備",
        "prompt": "毎週、売上CSVを独自の Python 処理で整形し、学習用ファイルを S3 に保存する。学習とは別のジョブで前処理だけ実行し、常設サーバーを管理したくない。",
        "choices": [
          "SageMaker リアルタイム推論エンドポイント",
          "SageMaker Processing",
          "SageMaker Model Registry",
          "CloudWatch ダッシュボード"
        ],
        "correct": 1,
        "reasons": [
          "継続的に推論要求を受ける用途で、今回の前処理だけの実行には不要である。",
          "前処理や特徴量作成のスクリプトを独立した処理ジョブとして実行できる。",
          "モデルの管理機能であり、CSVの変換ジョブを実行しない。",
          "処理の監視には利用できるが、変換スクリプトの実行基盤ではない。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/processing-job.html"
      },
      {
        "number": 6,
        "category": "MLとAIのデータ準備",
        "prompt": "S3 に置いた返品規定を更新したが、手動取り込みの Bedrock ナレッジベースが古い条文を検索している。まず行う作業はどれか。",
        "choices": [
          "生成モデルの温度を下げる",
          "質問文を長くする",
          "検索結果の最大件数を増やす",
          "対象データソースの同期を実行し、完了を確認する"
        ],
        "correct": 3,
        "reasons": [
          "生成のばらつきは変化しても索引は更新されない。",
          "古い索引に未取り込みの条文を追加することはできない。",
          "登録済みの候補が増えるだけで更新作業にはならない。",
          "変更された文書を再取り込みし、検索用の索引に反映させる。"
        ],
        "reference": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html"
      },
      {
        "number": 7,
        "category": "MLモデルと基盤モデルの開発",
        "prompt": "店舗別の需要予測モデルで学習率と木の深さを調整したい。候補範囲を指定し、複数の学習ジョブから検証データの平均絶対誤差が小さい構成を探すには何を使うか。",
        "choices": [
          "推論エンドポイントの自動スケーリング",
          "特徴量のオンラインストア",
          "SageMaker 自動モデルチューニング",
          "モデルの承認状態の変更"
        ],
        "correct": 2,
        "reasons": [
          "負荷に応じて処理能力を調整する機能で、学習率を探索しない。",
          "入力値を高速に取得するための機能である。",
          "探索範囲と最小化する評価指標を指定し、複数の学習結果を比較できる。",
          "登録済みモデルの扱いを変えるだけで新しい学習は行われない。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning.html"
      },
      {
        "number": 8,
        "category": "MLモデルと基盤モデルの開発",
        "prompt": "返品が必要な商品100件のうち、判定モデルが80件を正しく検出した。返品不要の商品も40件誤って検出した。実際に返品が必要な商品の見逃しを測るための再現率はどれか。",
        "choices": [
          "20％",
          "80％",
          "約67％",
          "100％"
        ],
        "correct": 1,
        "reasons": [
          "見逃した20件の割合で、再現率の補数に当たる。",
          "実際に返品が必要な100件のうち検出できた80件の割合である。",
          "陽性と判定した120件中80件が正しい割合で、これは適合率である。",
          "必要な商品をすべて検出した場合の値である。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html"
      },
      {
        "number": 9,
        "category": "MLモデルと基盤モデルの開発",
        "prompt": "社内FAQの回答に、毎週変わる公開済み製品マニュアルの記載を反映したい。モデルの重みを変えず、質問に関連する抜粋を回答生成時に加える方式はどれか。",
        "choices": [
          "検索拡張生成（RAG）",
          "毎週の追加学習",
          "質問文の埋め込みだけを返す",
          "出力トークン数の制限だけを変える"
        ],
        "correct": 0,
        "reasons": [
          "関連する文書を検索し、その内容をモデルの入力に加えて回答を生成する。",
          "モデルの重みを更新するため条件に合わない。",
          "数値ベクトルを得てもマニュアルに基づく回答にはならない。",
          "回答の長さを調整しても製品情報は提供されない。"
        ],
        "reference": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html"
      },
      {
        "number": 10,
        "category": "MLモデルと基盤モデルの開発",
        "prompt": "文書検索の上位20件には必要な規定が含まれるが、回答に使う先頭3件には入りにくい。検索された20件を質問との関連度で再評価するにはどれを使うか。",
        "choices": [
          "リランカーモデル",
          "回答の温度設定",
          "生成後の文字数カウント",
          "文書の登録日時だけでの並べ替え"
        ],
        "correct": 0,
        "reasons": [
          "質問と候補文書を照らして関連度を評価し、順位を付け直せる。",
          "生成時の選択を調整するが、検索候補の順位は変えない。",
          "回答の長さだけでは文書の関連度は判定できない。",
          "新しさが質問との関連度を表すとは限らない。"
        ],
        "reference": "https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html"
      },
      {
        "number": 11,
        "category": "MLモデルと基盤モデルの開発",
        "prompt": "問い合わせへの回答案を二つの基盤モデルで比較する。説明が丁寧で初心者にも理解できるかを、同じ質問と評価基準で担当者に判定してもらいたい。",
        "choices": [
          "生成速度だけの比較",
          "出力トークン数だけの比較",
          "Bedrock の人によるモデル評価",
          "検索対象文書の件数の比較"
        ],
        "correct": 2,
        "reasons": [
          "速い応答が必ず丁寧とは限らない。",
          "文章の長さから理解しやすさは判断できない。",
          "人が共通の基準に従って回答の分かりやすさなどを比較できる。",
          "候補数は回答文の表現の質を測定しない。"
        ],
        "reference": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-type-human.html"
      },
      {
        "number": 12,
        "category": "ML・AIワークフローのデプロイとオーケストレーション",
        "prompt": "翌朝までに S3 上の全会員のデータに学習済みモデルを一括適用し、結果を S3 に保存したい。個々の要求を受け付けるエンドポイントは不要である。",
        "choices": [
          "リアルタイム推論",
          "モデル登録だけを行う",
          "ハイパーパラメータの探索",
          "SageMaker Batch Transform"
        ],
        "correct": 3,
        "reasons": [
          "常時利用する同期応答用のエンドポイントを必要とする。",
          "モデルを登録してもデータへの推論は実行されない。",
          "学習条件を比較する処理で、全会員の予測値を出す目的と異なる。",
          "まとめて用意した入力に対して推論ジョブを実行し、結果を保存できる。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html"
      },
      {
        "number": 13,
        "category": "ML・AIワークフローのデプロイとオーケストレーション",
        "prompt": "大きな画像を受け付けるたびに推論したい。処理に数分かかるため要求をキューに入れ、利用者には先に受付を返し、後から S3 の結果を参照させたい。",
        "choices": [
          "同期応答のリアルタイム推論",
          "SageMaker 非同期推論",
          "月末の一括推論だけを実行する",
          "モデルの承認だけを自動化する"
        ],
        "correct": 1,
        "reasons": [
          "応答を待たずに後から結果を読む方式とは異なる。",
          "要求をキューに保持し、完了後に結果を S3 に出力できる。",
          "画像の到着ごとに処理を開始する条件を満たさない。",
          "承認処理は個別の画像の推論を行わない。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html"
      },
      {
        "number": 14,
        "category": "ML・AIワークフローのデプロイとオーケストレーション",
        "prompt": "小さなモデルに短い同期リクエストが不規則に届く。長い無通信時間があり、最初の応答に少し時間がかかってもよい。インスタンスの種類や台数を自分で管理しない方式はどれか。",
        "choices": [
          "固定台数のリアルタイム推論",
          "夜間の Batch Transform",
          "オンデマンドの SageMaker サーバーレス推論",
          "SageMaker の非同期推論"
        ],
        "correct": 2,
        "reasons": [
          "常設するインスタンスの構成を決める必要がある。",
          "リクエストごとに同期で返せない。",
          "断続的な負荷に対応し、待機後のコールドスタートを許容できる条件に合う。",
          "結果を後から取得する仕組みで同期応答の要件に合わない。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html"
      },
      {
        "number": 15,
        "category": "ML・AIワークフローのデプロイとオーケストレーション",
        "prompt": "SageMaker Pipelines でモデルの評価を終えた。検証誤差が基準以下ならモデル登録へ進み、超えた場合は別処理に分岐したい。",
        "choices": [
          "Condition ステップ",
          "実行時刻だけを変更する",
          "無条件の登録ステップを置く",
          "評価結果をファイルに保存するだけにする"
        ],
        "correct": 0,
        "reasons": [
          "評価結果と基準値の比較に基づいて後続の処理を選べる。",
          "日時は誤差の大小を判定しない。",
          "評価にかかわらず登録される。",
          "値を記録しても分岐条件がなければ処理を選べない。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html"
      },
      {
        "number": 16,
        "category": "ML・AIワークフローのデプロイとオーケストレーション",
        "prompt": "新しいモデルを SageMaker Model Registry に登録する。担当者のレビューを待つ版と、すでに審査で不採用になった版を区別したい。レビュー前の版に適した承認状態はどれか。",
        "choices": [
          "Approved",
          "Rejected",
          "すべてを Approved にし、版番号だけを変える",
          "PendingManualApproval"
        ],
        "correct": 3,
        "reasons": [
          "審査を通過した状態を示す。",
          "審査で却下された状態を示す。",
          "版番号ではレビュー前か承認済みかを表せない。",
          "承認済みとも却下済みとも区別して、手動審査待ちを示せる。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html"
      },
      {
        "number": 17,
        "category": "ML・AIの運用、監視、セキュリティ",
        "prompt": "本番の住宅価格予測で、最近は学習時より極端に広い物件が多い。売買成立価格はまだ届いていない。最初に確認できる変化はどれか。",
        "choices": [
          "実際の成約価格との平均絶対誤差",
          "実際の成約価格との二乗平均平方根誤差",
          "価格が必ず過大予測になったという結論",
          "本番の入力面積の分布と基準データの分布の差"
        ],
        "correct": 3,
        "reasons": [
          "成約価格がなければ誤差を算出できない。",
          "予測値と対になる実測値が必要である。",
          "入力分布の変化だけで誤差の方向は断定できない。",
          "入力の分布変化は正解ラベルがなくてもデータ品質監視で調べられる。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-quality.html"
      },
      {
        "number": 18,
        "category": "ML・AIの運用、監視、セキュリティ",
        "prompt": "配送遅延を予測し、翌日に実際の到着結果が確定する。SageMaker Model Monitor で予測精度を継続的に評価するために準備するデータはどれか。",
        "choices": [
          "翌日の全配送件数だけ",
          "保存した予測と識別子で対応付けられる実際の遅延有無",
          "推論サーバーの CPU 使用率だけ",
          "入力ファイルの容量だけ"
        ],
        "correct": 1,
        "reasons": [
          "各予測が正しかったかを判断できない。",
          "予測と正解ラベルを同じ配送単位で比較して品質を測れる。",
          "処理の負荷と予測の正しさは異なる。",
          "入力の大きさは配送結果を示さない。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html"
      },
      {
        "number": 19,
        "category": "ML・AIの運用、監視、セキュリティ",
        "prompt": "承認済みのテスト用リクエストを本番相当の環境で新旧モデルに流す。利用者には従来の結果だけを返し、複製した入力で新版の応答時間を比較したい。",
        "choices": [
          "利用者の半数に新版の応答を返す",
          "旧版をすぐ新版に置き換える",
          "SageMaker のシャドウテスト",
          "新版のモデルサイズだけを調べる"
        ],
        "correct": 2,
        "reasons": [
          "一部の利用者に新版の結果が表示される。",
          "従来版だけが応答する条件が崩れる。",
          "元のモデルが応答を返し、新版は複製された要求を並行処理できる。",
          "実際の要求に対する応答時間は測定できない。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html"
      },
      {
        "number": 20,
        "category": "ML・AIの運用、監視、セキュリティ",
        "prompt": "SageMaker の学習ジョブが S3 の指定入力だけを読み、別の指定出力先にモデルを保存する。ほかの必要な権限は準備済みである。最小権限に沿う実行ロールの設計はどれか。",
        "choices": [
          "必要な入力の読み取りと指定出力への書き込みに範囲を限定する",
          "出力先の読み取りだけを許可する",
          "全バケットにすべての操作を許可する",
          "入力と出力の両方を読み取り専用にする"
        ],
        "correct": 0,
        "reasons": [
          "ジョブが必要とする操作を用途ごとに対象リソースへ絞れる。",
          "学習データの取得もモデルの保存もできない。",
          "対象外のデータにまで不要な権限が及ぶ。",
          "学習後のモデルを書き込めない。"
        ],
        "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html"
      }
    ]
  }
};
