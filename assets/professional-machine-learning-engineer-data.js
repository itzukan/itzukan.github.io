window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "ローコードAIソリューションの設計",
        "prompt": "BigQuery MLの線形回帰モデルで各店舗の翌日の販売数を予測しています。ある店舗の予測値に対して、気温や曜日などの各特徴量がどの程度寄与したかを予測値と一緒に取得するには？",
        "choices": [
          "ML.EVALUATE",
          "ML.GLOBAL_EXPLAIN",
          "ML.EXPLAIN_PREDICT",
          "ML.TRAINING_INFO"
        ],
        "correct": 2,
        "reasons": [
          "評価データに対する誤差などを測る関数です。",
          "モデル全体での特徴量の重要度を調べるため、特定の行の説明とは異なります。",
          "入力行ごとに予測と特徴量の寄与を取得できます。寄与は因果関係を証明するものではありません。",
          "学習の反復ごとの情報を返し、特定の店舗の予測は説明しません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-explain-predict"
      },
      {
        "number": 2,
        "category": "ローコードAIソリューションの設計",
        "prompt": "宅配店が注文頻度と平均注文額を使い、似た利用傾向の顧客を四つのグループに分けます。正解ラベルはありません。BigQuery MLで使うモデルは？",
        "choices": [
          "K-means",
          "線形回帰",
          "ロジスティック回帰",
          "ARIMA_PLUS"
        ],
        "correct": 0,
        "reasons": [
          "特徴量の近さを基に、指定した数のクラスタに分けられます。",
          "数値の目的変数を予測するには教師となる値が必要です。",
          "既知の分類ラベルを学習に使います。",
          "時系列の将来値を予測する用途です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-kmeans"
      },
      {
        "number": 3,
        "category": "ローコードAIソリューションの設計",
        "prompt": "パン屋の日別販売個数と日付だけを使い、曜日ごとの季節性を自動的に扱って来週の需要を予測します。BigQuery MLで目的に合う時系列モデルは？",
        "choices": [
          "K-means",
          "ロジスティック回帰",
          "主成分分析",
          "ARIMA_PLUS"
        ],
        "correct": 3,
        "reasons": [
          "似たデータのグループ化が目的です。",
          "分類用で販売個数そのものは予測しません。",
          "特徴量を少数の軸にまとめる手法です。",
          "過去の推移や季節性を考慮して将来の販売数を予測できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-time-series"
      },
      {
        "number": 4,
        "category": "ローコードAIソリューションの設計",
        "prompt": "予約時点の情報から来店する確率を出し、しきい値を変えて連絡対象を調整します。来店の有無が記録済みです。BigQuery MLの一般化線形モデルでどれを使いますか？",
        "choices": [
          "ARIMA_PLUS",
          "ロジスティック回帰",
          "線形回帰",
          "K-means"
        ],
        "correct": 1,
        "reasons": [
          "時系列の予測が目的で、予約ごとの二値分類には合いません。",
          "二つのクラスの確率を推定でき、判断基準を後から変えられます。",
          "出力を0から1の確率に制限する仕組みがありません。",
          "正解ラベルから来店確率を学習するモデルではありません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-glm"
      },
      {
        "number": 5,
        "category": "データとモデルの共同管理",
        "prompt": "店舗の客数を予測するモデルに、来店距離と過去の注文金額を入力します。両方とも極端な外れ値はなく、学習用データで各列の平均を0、標準偏差を1にそろえたい。どの変換を使いますか？",
        "choices": [
          "金額だけを千円単位に変える",
          "各値から列の平均を引き、列の標準偏差で割る",
          "最小値と最大値を使い0から1に収める",
          "各値から平均を引くだけ"
        ],
        "correct": 1,
        "reasons": [
          "単位を変えるだけでは各列の平均と標準偏差を指定できません。",
          "標準偏差が0でない列を指定の尺度に標準化できます。",
          "範囲はそろいますが平均が0になるとは限りません。",
          "中心は移りますが標準偏差は変わりません。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/numerical-data/normalization"
      },
      {
        "number": 6,
        "category": "データとモデルの共同管理",
        "prompt": "家具の配達時間を予測する候補を何度も比較します。最終的な性能を公平に報告するため、学習用以外のデータをどう扱いますか？",
        "choices": [
          "テスト用で毎回順位を決め、その最高値を報告する",
          "学習に使った行だけで比較する",
          "検証用とテスト用に同じ行を複製する",
          "候補の選択には検証用を使い、最後に未使用のテスト用で評価する"
        ],
        "correct": 3,
        "reasons": [
          "選択を繰り返すうちにテスト用に合わせた結果になり得ます。",
          "見たことのない配達への性能を判断できません。",
          "名前を変えても独立した評価にはなりません。",
          "選択に影響していない例で最終性能を確認できます。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets"
      },
      {
        "number": 7,
        "category": "データとモデルの共同管理",
        "prompt": "複数の担当者が同じデータで学習率を変えて実験します。後から、どの設定でどの評価値になったかを一覧で比較するには？",
        "choices": [
          "実験の実行ごとにパラメータと評価指標を記録する",
          "最後の実行の結果だけを残す",
          "全実行の平均精度だけを記録する",
          "担当者ごとの実行回数を記録する"
        ],
        "correct": 0,
        "reasons": [
          "各設定と結果を同じ実行単位で対応付けられます。",
          "以前の候補との比較ができません。",
          "個別の設定との対応が失われます。",
          "回数から設定や予測性能は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/experiments/intro-vertex-ai-experiments"
      },
      {
        "number": 8,
        "category": "モデルの開発と学習",
        "prompt": "工場で実際に傷のある製品が50個あり、モデルはそのうち45個を検出しました。正常品も15個、傷ありと判定しました。傷のある製品をどれだけ拾えたかを示す再現率は？",
        "choices": [
          "10%",
          "25%",
          "90%",
          "75%"
        ],
        "correct": 2,
        "reasons": [
          "見逃した5個の割合です。",
          "傷ありと判定した60個のうち誤検出した15個の割合です。",
          "実際に傷のある50個のうち45個を検出したので45÷50です。",
          "45÷60は傷ありと判定した中での適合率です。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall"
      },
      {
        "number": 9,
        "category": "モデルの開発と学習",
        "prompt": "花の分類モデルを同じデータで学習させ続けると、学習用の損失は下がる一方、検証用の損失は途中から上がり続けました。まず疑うべき現象は？",
        "choices": [
          "過学習",
          "両方のデータで一様に性能が改善",
          "学習パラメータが全く更新されていない",
          "本番データの分布の変化"
        ],
        "correct": 0,
        "reasons": [
          "学習例への当てはまりが改善しても未知の例への性能は悪化しています。",
          "検証用の損失が増えている点と矛盾します。",
          "学習用の損失が下がり続ける状況とは合いません。",
          "この観測に本番データは含まれていません。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/overfitting/overfitting"
      },
      {
        "number": 10,
        "category": "モデルの開発と学習",
        "prompt": "予測誤差の小さい商品需要モデルを探します。学習率と木の深さの候補範囲を指定して複数の試行を自動比較するとき、最適化の目標は？",
        "choices": [
          "検証用データの平均絶対誤差を最大にする",
          "試行ごとの学習時間だけを最小にする",
          "木の深さを最大にする",
          "検証用データの平均絶対誤差を最小にする"
        ],
        "correct": 3,
        "reasons": [
          "誤差が大きい候補を優先してしまいます。",
          "速度の改善と精度の改善は別です。",
          "探索する設定自体を大きくしても精度は保証されません。",
          "予測と実績のずれの大きさを、学習に使わない例で比べられます。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/training/hyperparameter-tuning-overview"
      },
      {
        "number": 11,
        "category": "モデルの開発と学習",
        "prompt": "TensorFlowで1台のマシンに搭載された4枚のGPUを使います。モデル全体は1枚に収まり、同じモデルを各GPUに置いて異なるデータを処理し、毎ステップ同期したい。適した方式は？",
        "choices": [
          "TPUStrategy",
          "GPUごとに独立した学習を行い最後に一つだけ採用",
          "MirroredStrategy",
          "OneDeviceStrategy"
        ],
        "correct": 2,
        "reasons": [
          "想定する計算資源がTPUです。",
          "ステップごとに更新を共有する条件に合いません。",
          "単一マシンの複数GPUで同期型のデータ並列学習ができます。",
          "一つのデバイスで処理するため4枚を使えません。"
        ],
        "reference": "https://www.tensorflow.org/guide/distributed_training"
      },
      {
        "number": 12,
        "category": "推論の提供とスケーリング",
        "prompt": "毎晩、全店舗の翌日の発注数をまとめて予測します。入力は保存済みで、朝までに結果をファイルで受け取れれば十分です。常設の推論エンドポイントを管理しない方法は？",
        "choices": [
          "過去の正解率をそのまま発注数に使う",
          "バッチ推論ジョブに入力元と出力先を指定する",
          "常設エンドポイントへ各行を個別送信する",
          "店舗ごとにモデルを再学習するだけ"
        ],
        "correct": 1,
        "reasons": [
          "評価指標は店舗別の予測値ではありません。",
          "保存された多数の行を非同期で処理できます。",
          "常設の配信先を持たない条件に反します。",
          "学習だけでは翌日の予測値を出力しません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/get-batch-predictions"
      },
      {
        "number": 13,
        "category": "推論の提供とスケーリング",
        "prompt": "見積画面で利用者が条件を変更するたびに、最新の入力に対する予測額をその場で表示します。学習済みのカスタムモデルをどのように使いますか？",
        "choices": [
          "入力を翌日の一括処理まで保存する",
          "学習済みモデルを登録するだけ",
          "入力のたびに学習ジョブを起動する",
          "モデルをエンドポイントへ配置してオンライン推論を呼び出す"
        ],
        "correct": 3,
        "reasons": [
          "画面操作中に結果が戻りません。",
          "登録だけではオンラインの要求を処理できません。",
          "既存モデルで予測すればよく、毎回の学習は応答を遅らせます。",
          "個々のリクエストに予測結果を同期的に返せます。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/get-online-predictions"
      },
      {
        "number": 14,
        "category": "推論の提供とスケーリング",
        "prompt": "昼休みだけオンライン推論の負荷が増えます。通常時も最低2台分を確保し、高負荷時は最大8台まで負荷に合わせて増減したい。推論用レプリカをどう設定しますか？",
        "choices": [
          "最小8、最大8",
          "最小1、最大8",
          "最小2、最大8で自動スケーリング",
          "最小2、最大2"
        ],
        "correct": 2,
        "reasons": [
          "通常時にも8台分が残ります。",
          "通常時に2台を下回る可能性があります。",
          "下限と上限の間で負荷に応じて台数を調整できます。",
          "混雑しても2台を超えられません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/autoscaling"
      },
      {
        "number": 15,
        "category": "推論の提供とスケーリング",
        "prompt": "対応するオンライン推論環境で、旧モデルが使うレプリカを少しずつ新版へ置き換えます。旧版と同規模の別環境を丸ごと先に準備する負担を抑える方式は？",
        "choices": [
          "新版を登録して配信先を変更しない",
          "ローリングデプロイ",
          "同規模の環境を別に完成させて一斉切り替え",
          "旧版をすべて停止してから新版を配置"
        ],
        "correct": 1,
        "reasons": [
          "登録しただけでは旧レプリカは置き換わりません。",
          "旧レプリカを段階的に新版のレプリカへ置き換えます。",
          "新旧両方の環境を準備する必要があります。",
          "段階的に入れ替える要件を満たしません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/rolling-deployment"
      },
      {
        "number": 16,
        "category": "MLパイプラインの自動化",
        "prompt": "毎月の学習処理で前処理が完了したら二つの候補を並行学習し、両方の評価が終わってから比較します。パイプラインでどう表現しますか？",
        "choices": [
          "前処理から二つの経路に分け、比較処理は両評価の出力を受け取る",
          "前処理から比較まですべて直列につなぐ",
          "比較処理は一つ目の評価だけを待つ",
          "すべての工程を独立して同時に開始する"
        ],
        "correct": 0,
        "reasons": [
          "データの依存関係で並行できる部分と待つ部分を表せます。",
          "候補同士も順番待ちになり並行できません。",
          "二つ目が未完了でも比較が始まり得ます。",
          "前処理の結果が間に合わない可能性があります。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/pipelines/introduction"
      },
      {
        "number": 17,
        "category": "MLパイプラインの自動化",
        "prompt": "同じパイプラインで、外部の最新価格を読む工程だけが、入力引数を変えずに再実行すると前回の結果を再利用してしまいます。この工程は毎回実行し、ほかの工程のキャッシュは残すには？",
        "choices": [
          "価格取得の出力だけを前回値に固定する",
          "実行時刻だけを後ろにずらす",
          "価格取得のステップだけキャッシュを無効にする",
          "パイプライン全体のキャッシュを無効にする"
        ],
        "correct": 2,
        "reasons": [
          "最新の価格を取り込めません。",
          "キャッシュの判定に使う入力が同じままです。",
          "該当工程を実行しつつ、ほかの工程では条件が合えば結果を再利用できます。",
          "再利用したい工程まで再実行されます。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/pipelines/configure-caching"
      },
      {
        "number": 18,
        "category": "MLパイプラインの自動化",
        "prompt": "毎週月曜日の朝、新しい販売実績を使って既存の学習パイプラインを起動します。ファイルの到着時刻は不規則ですが、起動は週1回に固定するには？",
        "choices": [
          "パイプラインの実行スケジュールに曜日と時刻を登録する",
          "ファイルが届くたびに起動する",
          "推論レプリカの上限を1にする",
          "毎回前の処理の完了直後に起動する"
        ],
        "correct": 0,
        "reasons": [
          "ファイル数に左右されず指定の周期で開始できます。",
          "到着のたびに実行され週1回には限られません。",
          "推論の台数は学習の起動周期を決めません。",
          "処理時間によって起動時刻が変わります。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/pipelines/schedule-pipeline-run"
      },
      {
        "number": 19,
        "category": "AIの運用監視",
        "prompt": "店舗の需要予測モデルで、学習時より本番で高額注文が増えました。正解ラベルの到着には1か月かかります。今すぐこの変化を検知するには？",
        "choices": [
          "今月分の正解率を確定する",
          "サーバーの応答時間だけを見る",
          "受け付けた注文の総件数だけを見る",
          "注文金額の入力分布を学習時の分布と比べる"
        ],
        "correct": 3,
        "reasons": [
          "正解がまだ届いていません。",
          "入力金額の構成が変わっても応答時間は変わらない場合があります。",
          "総数が同じでも金額帯の構成は変わります。",
          "入力の偏りは正解ラベルなしで検出できます。精度への影響は別に評価します。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/model-monitoring/overview"
      },
      {
        "number": 20,
        "category": "AIの運用監視",
        "prompt": "配送遅延の予測で全体の精度は維持されていますが、離島の店舗だけ予測が外れるという報告があります。実績データを入手した後、最初に何を確認しますか？",
        "choices": [
          "推論の平均応答時間だけを比較する",
          "離島とその他に分けて件数と予測誤差を比較する",
          "全国平均だけをもう一度計算する",
          "離島を評価対象から除く"
        ],
        "correct": 1,
        "reasons": [
          "応答の速さと予測の正しさは別です。",
          "少数の地域の悪化が全体に埋もれていないか、件数も含めて調べられます。",
          "地域を区別しないと同じ問題を見落とします。",
          "調べたい店舗の結果が失われます。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring"
      },
      {
        "number": 21,
        "category": "AIの運用監視",
        "prompt": "配達時間モデルの同じ注文を学習用と本番用の処理に通すと、移動距離の特徴量が学習時は2.5、本番では2500になりました。学習時はキロメートル、本番ではメートルを使っています。最初に直すべき点は？",
        "choices": [
          "本番用の計算資源を増やす",
          "学習回数を増やす",
          "注文の件数だけを比較する",
          "距離の単位変換を共通化し、同じ注文で特徴量の一致を確かめる"
        ],
        "correct": 3,
        "reasons": [
          "処理能力を上げても入力値の違いは残ります。",
          "単位が異なるままでは学習と推論の前提が一致しません。",
          "件数が同じでも各入力の尺度は異なります。",
          "前処理の不一致を解消し、同じ入力で再発を検知できます。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring"
      },
      {
        "number": 22,
        "category": "ローコードAIソリューションの設計",
        "prompt": "BigQuery MLの線形回帰モデルで、学習後にML.GLOBAL_EXPLAINを使って全体の特徴量の重要度を調べます。モデル作成時の準備は？",
        "choices": [
          "学習回数を増やすだけ",
          "ENABLE_GLOBAL_EXPLAINをTRUEにして学習する",
          "学習後にモデル名に説明用と付ける",
          "予測結果を1件だけ保存する"
        ],
        "correct": 1,
        "reasons": [
          "反復回数と説明機能の有効化は別の設定です。",
          "全体の説明に必要な情報を学習時に用意できます。",
          "名前を変えても説明に必要な情報は生成されません。",
          "個別の結果はモデル全体の説明情報ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-global-explain"
      },
      {
        "number": 23,
        "category": "データとモデルの共同管理",
        "prompt": "送料が重量1kg未満、1kg以上5kg未満、5kg以上で段階的に変わります。線形モデルにこの境界を明示する特徴量を作るには？",
        "choices": [
          "指定の境界で重量を区間に分け、該当区間を示す",
          "グラムをキログラムに直すだけ",
          "全重量から平均を引くだけ",
          "重量を昇順に並べるだけ"
        ],
        "correct": 0,
        "reasons": [
          "区間ごとに別の効果を学べます。",
          "単位が変わっても料金の境界は表現されません。",
          "中心が移るだけで段差は生まれません。",
          "並び順は各行の区間を示す特徴量になりません。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/numerical-data/binning"
      },
      {
        "number": 24,
        "category": "データとモデルの共同管理",
        "prompt": "配送方法は店頭受取、宅配、ロッカーの3種類で、大小関係はありません。線形モデルで不自然な順序を持ち込まず区別する方法は？",
        "choices": [
          "3種類すべてを同じ値にする",
          "名前の文字数だけを使う",
          "各方法に列を設け、該当する列だけを1にする",
          "1、2、3を割り当て一つの連続値として扱う"
        ],
        "correct": 2,
        "reasons": [
          "配送方法を区別できません。",
          "文字数は方法を表すための安定した区分ではありません。",
          "ワンホット表現で各方法を独立に示せます。",
          "数の大小や間隔が予測に影響します。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/categorical-data/one-hot-encoding"
      },
      {
        "number": 25,
        "category": "データとモデルの共同管理",
        "prompt": "受注データの結合ミスで同じ注文が複数行に増え、学習用とテスト用の両方に入りました。未知の注文に対する性能を測り直すには？",
        "choices": [
          "全行を並べ替えて行単位で再分割するだけ",
          "テスト用に入った注文もすべて学習に使う",
          "評価結果の小数点以下を丸める",
          "重複を解消して注文単位で分割し直し、再学習して評価する"
        ],
        "correct": 3,
        "reasons": [
          "同じ注文が両方に残る可能性があります。",
          "評価の独立性が失われます。",
          "データの重複は解消されません。",
          "同じ注文を覚えた効果がテストに混ざるのを防げます。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets"
      },
      {
        "number": 26,
        "category": "モデルの開発と学習",
        "prompt": "返品確率がしきい値以上の注文を要確認にします。予測値が0.35、0.55、0.70、0.90の4件で、しきい値を0.50から0.70に上げると、要確認から外れるのは？",
        "choices": [
          "0.90の注文だけ",
          "0.55の注文だけ",
          "0.35の注文だけ",
          "0.55と0.70の注文"
        ],
        "correct": 1,
        "reasons": [
          "どちらの基準でも対象です。",
          "元の基準を満たし、新しい基準を下回る唯一の注文です。",
          "元から要確認ではありません。",
          "しきい値と等しい0.70は対象に残ります。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/classification/thresholding"
      },
      {
        "number": 27,
        "category": "モデルの開発と学習",
        "prompt": "一日に届く1万件のうち誤配送は10件です。すべて正常と判定すると正解率は99.9%です。誤配送を拾えていないことを直接示す数値は？",
        "choices": [
          "誤配送の適合率100%",
          "正常配送の再現率0%",
          "誤配送の再現率0%",
          "誤配送の再現率99.9%"
        ],
        "correct": 2,
        "reasons": [
          "誤配送と予測した件数がゼロなので、この比率から100%とは言えません。",
          "正常な配送はすべて正常と判定されています。",
          "実際の誤配送10件のうち検出できたのは0件です。",
          "全体の正解率と取り違えています。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall"
      },
      {
        "number": 28,
        "category": "モデルの開発と学習",
        "prompt": "配達時間の予測で、大きな誤差を特に重く扱いたい。誤差の絶対値が2分から6分になると、その1件の損失が9倍になるのは？",
        "choices": [
          "二乗誤差",
          "絶対誤差",
          "誤差があるかどうかだけを数える方法",
          "誤差を分から秒に直した絶対誤差"
        ],
        "correct": 0,
        "reasons": [
          "4から36へ増えるので9倍です。",
          "2から6へ増えるので3倍です。",
          "どちらも1件で、差の大きさを反映しません。",
          "120秒と360秒でも比率は3倍です。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/linear-regression/loss"
      },
      {
        "number": 29,
        "category": "モデルの開発と学習",
        "prompt": "単純な線形回帰を勾配降下法で学習しています。更新のたびに最小点を飛び越え、損失が交互に大きくなります。まず比較する設定は？",
        "choices": [
          "学習率を下げて更新幅を小さくする",
          "学習率をさらに上げる",
          "学習率をゼロに固定する",
          "同じ条件で更新回数だけを増やす"
        ],
        "correct": 0,
        "reasons": [
          "大きすぎる更新による発散を抑えられるか確認できます。",
          "最小点を飛び越える幅がさらに広がり得ます。",
          "更新が止まり最小点へ進めません。",
          "更新幅が原因なら発散を解決できません。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent"
      },
      {
        "number": 30,
        "category": "推論の提供とスケーリング",
        "prompt": "推論用のカスタムコンテナはHTTPサーバーの起動後、モデルの読み込みに時間がかかります。準備前に推論を受けないため、ヘルスチェックをどう設計しますか？",
        "choices": [
          "ポートを開いた直後から常に正常を返す",
          "準備後も常に異常を返す",
          "リクエストのログを増やすだけ",
          "モデルの準備が完了してから正常を返す"
        ],
        "correct": 3,
        "reasons": [
          "通信できても予測できるとは限りません。",
          "利用可能になったことが伝わりません。",
          "記録だけでは準備状態を通知できません。",
          "推論可能な状態と正常応答を一致させられます。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/custom-container-requirements"
      },
      {
        "number": 31,
        "category": "推論の提供とスケーリング",
        "prompt": "同じエンドポイントに新旧2モデルがあります。新モデルに約5%のリクエストだけを送り、残りは旧モデルに任せたい。何を設定しますか？",
        "choices": [
          "新旧両方へ全件を送る",
          "配信トラフィックを旧95%、新5%に分ける",
          "新版の学習データを5%にする",
          "新版のレプリカ数だけを旧版の5%にする"
        ],
        "correct": 1,
        "reasons": [
          "新版も100%の要求を処理することになります。",
          "各版に送るリクエストの割合を指定できます。",
          "学習量は配信割合を決めません。",
          "処理能力の比率はリクエストの振り分け設定ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/deploy-model-console"
      },
      {
        "number": 32,
        "category": "推論の提供とスケーリング",
        "prompt": "バッチ推論の入力にJSON Linesを指定しました。1件の入力は一つのJSONオブジェクトです。3件を渡す正しいファイル構成は？",
        "choices": [
          "1件を複数行に整形して3件並べる",
          "最初の行にCSVの列名を置く",
          "1行に1件ずつ、計3行のJSONオブジェクト",
          "3件を一つの配列にまとめて1行にする"
        ],
        "correct": 2,
        "reasons": [
          "各行が完全なJSONになりません。",
          "見出し行がJSONオブジェクトとして読めません。",
          "各行を独立した入力として読み取れます。",
          "この形式では行ごとに3件を区別できません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/get-batch-predictions"
      },
      {
        "number": 33,
        "category": "推論の提供とスケーリング",
        "prompt": "オンライン推論が1件あたり4個の数値を持つベクトルを期待しています。2件分の8個を連結して1件として送ると入力形状のエラーになりました。何を直しますか？",
        "choices": [
          "8個の並び順だけ変える",
          "8個の平均値だけ送る",
          "予測応答の待ち時間を延ばす",
          "4個ずつのベクトルを二つの入力例として送る"
        ],
        "correct": 3,
        "reasons": [
          "1件の長さが8のままです。",
          "1個の数値では4次元を満たしません。",
          "入力の形状は変わりません。",
          "各入力の次元を保ちながら2件を区別できます。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/get-online-predictions"
      },
      {
        "number": 34,
        "category": "MLパイプラインの自動化",
        "prompt": "前処理、学習、評価の順に進むパイプラインが失敗しました。全工程を再実行する前に、どこまで成功したかを画面で切り分けるには？",
        "choices": [
          "次回の起動予定だけを見る",
          "他の成功した実行だけを開く",
          "該当実行のグラフで各ステップの状態と失敗箇所を開く",
          "最新モデルの表示名だけを見る"
        ],
        "correct": 2,
        "reasons": [
          "実行済みの工程の状態は分かりません。",
          "対象の失敗箇所を特定できません。",
          "依存関係に沿って失敗した工程と未実行の後続を区別できます。",
          "今回のどこで止まったか分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/pipelines/visualize-pipeline"
      },
      {
        "number": 35,
        "category": "MLパイプラインの自動化",
        "prompt": "あるデータセットに集計ミスが見つかりました。過去のどのモデルがそのデータセットを使用したか、記録済みの情報から絞り込むには？",
        "choices": [
          "MLメタデータでデータセットから学習実行と出力モデルへの系譜をたどる",
          "同じ担当者のモデルをすべて選ぶ",
          "ファイルサイズが同じモデルを選ぶ",
          "現在稼働中のモデルだけを選ぶ"
        ],
        "correct": 0,
        "reasons": [
          "入力と実行と成果物のつながりから影響範囲を特定できます。",
          "別のデータを使ったモデルまで含まれます。",
          "サイズと学習元の関係は保証されません。",
          "停止中や未配布の対象が漏れます。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/ml-metadata/introduction"
      },
      {
        "number": 36,
        "category": "MLパイプラインの自動化",
        "prompt": "前処理コンポーネントが実行ごとに異なる保存先へ学習データを出力します。学習工程で今回の成果物を確実に使うには？",
        "choices": [
          "学習開始を毎回5分遅らせる",
          "前処理の出力を学習コンポーネントの入力として接続する",
          "共有フォルダで更新日が最も新しいものを選ぶ",
          "前回成功時の保存先に固定する"
        ],
        "correct": 1,
        "reasons": [
          "待つだけでは対象ファイルは指定できません。",
          "今回のデータの受け渡しと依存関係を定義できます。",
          "別の実行が同時に出力したものを拾う可能性があります。",
          "今回の前処理結果が反映されません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/pipelines/build-pipeline"
      },
      {
        "number": 37,
        "category": "MLパイプラインの自動化",
        "prompt": "毎週更新する需要予測モデルの過去版を保持し、同じモデルの版として一覧から選べるようにします。どう登録しますか？",
        "choices": [
          "毎回別名の独立モデルとして登録",
          "古いファイルを毎回上書きして履歴を残さない",
          "最新の評価値だけを記録する",
          "Model Registryで既存モデルの新しいバージョンとして登録"
        ],
        "correct": 3,
        "reasons": [
          "同じモデルのバージョン一覧にはまとまりません。",
          "過去の版を選べなくなります。",
          "予測に使うモデル本体を保持できません。",
          "一つのモデルの下で複数の版を整理できます。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/model-registry/introduction"
      },
      {
        "number": 38,
        "category": "AIの運用監視",
        "prompt": "モデルの予測する配送日数が、以前は1〜2日中心だったのに今週は5日以上に偏っています。この変化を検知する監視対象は？",
        "choices": [
          "モデルの保存容量",
          "推論の出力分布と基準期間の出力分布との差",
          "入力ファイルの行数",
          "推論用CPUの使用率"
        ],
        "correct": 1,
        "reasons": [
          "ファイルサイズが同じでも出力は変わります。",
          "予測値そのものの偏りを直接測定します。",
          "同じ行数でも予測の分布は変わります。",
          "計算負荷から予測日数の構成は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/model-monitoring/overview"
      },
      {
        "number": 39,
        "category": "AIの運用監視",
        "prompt": "本番の入力で、必須の地域コードが空欄の注文だけ急増しています。全件数は通常どおりです。毎日の監視で最も直接的な指標は？",
        "choices": [
          "入力ファイルの作成時刻",
          "入力全体の行数",
          "地域コードが欠けた件数を全注文数で割った値",
          "重複を除いた地域名の数"
        ],
        "correct": 2,
        "reasons": [
          "時間どおりでも空欄は発生します。",
          "欠損した列を含む行も件数に入ります。",
          "欠損の割合を日ごとに比較できます。",
          "同じ地域の種類が残っていても空欄は増えます。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring"
      },
      {
        "number": 40,
        "category": "AIの運用監視",
        "prompt": "申込書の記入漏れを指摘するモデルを評価します。実際には記入漏れがない人が誤って再提出を求められる割合を、窓口ごとに比較したい。各窓口で何を計算しますか？",
        "choices": [
          "誤って再提出を求めた件数を、記入漏れのない件数で割る",
          "誤って再提出を求めた件数を、再提出を求めた全件数で割る",
          "見逃した件数を、実際に記入漏れがある件数で割る",
          "正しく判定した件数を全件数で割る"
        ],
        "correct": 0,
        "reasons": [
          "問題のない人のうち誤判定された割合で、偽陽性率に当たります。",
          "分母がモデルの判定で決まり、問題のない人全体を基準にできません。",
          "記入漏れを見逃す偽陰性率です。",
          "全体の正解率では特定の誤りの割合を区別できません。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/fairness/evaluating-for-bias"
      },
      {
        "number": 41,
        "category": "データとモデルの共同管理",
        "prompt": "商品ごとの累計閲覧数はすべて正で、10回、100回、1000回のように桁が大きく異なります。同じ10倍の変化を変換後に同じ差として表すには？",
        "choices": [
          "閲覧数から平均を引く",
          "閲覧数の対数をとる",
          "閲覧数を最大値で割る",
          "閲覧数を二乗する"
        ],
        "correct": 1,
        "reasons": [
          "同じ値を引いても差は90と900のままです。",
          "常用対数なら1、2、3となり、10倍ごとに1増えます。",
          "一定値で割っても二つの差の比は変わりません。",
          "大きい値の差がさらに広がります。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/numerical-data/normalization"
      },
      {
        "number": 42,
        "category": "ローコードAIソリューションの設計",
        "prompt": "工場のセンサー100項目には互いに強い相関があります。正解ラベルを使わず、ばらつきをなるべく残して少数の直交する軸にまとめるBigQuery MLのモデルは？",
        "choices": [
          "ロジスティック回帰",
          "ARIMA_PLUS",
          "主成分分析（PCA）",
          "K-means"
        ],
        "correct": 2,
        "reasons": [
          "分類ラベルを予測する手法です。",
          "時系列の将来値を予測するモデルです。",
          "分散の大きい方向から主成分を選び、低次元で表現できます。",
          "似た行をグループ化する手法で、分散を残す直交軸を求めません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-pca"
      },
      {
        "number": 43,
        "category": "ローコードAIソリューションの設計",
        "prompt": "問い合わせと意味の近いFAQを検索します。BigQueryに登録した対応するテキスト埋め込みモデルで、各文章を比較用の数値ベクトルに変換する関数は？",
        "choices": [
          "ML.GENERATE_EMBEDDING",
          "ML.EVALUATE",
          "ML.FORECAST",
          "ML.GLOBAL_EXPLAIN"
        ],
        "correct": 0,
        "reasons": [
          "入力の意味を数値ベクトルとして表現できます。",
          "評価指標を求める関数です。",
          "時系列の将来値を予測します。",
          "モデル全体での特徴量の重要度を調べます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-generate-embedding"
      },
      {
        "number": 44,
        "category": "ローコードAIソリューションの設計",
        "prompt": "日次販売数を学習したARIMA_PLUSモデルで、最後の観測日の翌日から14日分の予測値を取り出します。ML.FORECASTで指定する予測ステップ数は？",
        "choices": [
          "2",
          "13",
          "336",
          "14"
        ],
        "correct": 3,
        "reasons": [
          "2週間ですが、データの間隔は週単位ではありません。",
          "最終観測日は予測対象に含めないため、1日不足します。",
          "14日を時間に換算した値で、日次モデルでは長すぎます。",
          "1ステップが1日なので14日分は14ステップです。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-forecast"
      },
      {
        "number": 45,
        "category": "データとモデルの共同管理",
        "prompt": "商品の購入点数はごく一部だけ極端に大きくなります。分析方針として100点以下はそのまま使い、100点を超える値は100として、行を残します。どの変換ですか？",
        "choices": [
          "すべての値を順位に変換",
          "上限100でクリッピング",
          "100点を超える行を削除",
          "全行の点数を100で割る"
        ],
        "correct": 1,
        "reasons": [
          "元の点数が残りません。",
          "上限より大きい値だけを境界値に置き換えます。",
          "大口注文の行も残す条件に反します。",
          "100点以下の値まで変わります。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/numerical-data/normalization"
      },
      {
        "number": 46,
        "category": "データとモデルの共同管理",
        "prompt": "平日は駅前店、休日は郊外店で需要が特に高くなります。線形モデルで、曜日区分によって立地の効果が変わることを直接表すには？",
        "choices": [
          "曜日区分と立地を組み合わせた交差特徴量を作る",
          "曜日区分と立地を別々の加算項だけで表す",
          "曜日区分だけを残す",
          "全店舗に共通の定数を足す"
        ],
        "correct": 0,
        "reasons": [
          "平日と駅前などの組み合わせごとに重みを持てます。",
          "立地の効果が曜日で逆転する関係を表せません。",
          "店舗の立地の違いが消えます。",
          "全件が同じだけ変わり、組み合わせの差は表せません。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/categorical-data/feature-crosses"
      },
      {
        "number": 47,
        "category": "データとモデルの共同管理",
        "prompt": "在庫日数は0以上の整数という入力仕様なのに、一部の記録でマイナス1が見つかりました。欠損を示す値かどうかは未確認です。最初に何をしますか？",
        "choices": [
          "全件に1を足す",
          "実際の在庫日数としてそのまま使う",
          "該当行を分けて発生元と値の意味を確認する",
          "すべて絶対値に変える"
        ],
        "correct": 2,
        "reasons": [
          "正しい記録まで変えてしまいます。",
          "定義に合わない値を学習に混ぜてしまいます。",
          "欠損記号と入力ミスでは適切な処理が異なります。",
          "根拠なく在庫1日という意味に変えます。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/numerical-data/scrubbing"
      },
      {
        "number": 48,
        "category": "モデルの開発と学習",
        "prompt": "解約予測モデルのROC曲線を見ます。判定のしきい値を変えたとき、横軸と縦軸で何を比較しますか？",
        "choices": [
          "横軸は再現率、縦軸は適合率",
          "横軸は学習回数、縦軸は損失",
          "横軸は予測値、縦軸は実測値",
          "横軸は偽陽性率、縦軸は真陽性率"
        ],
        "correct": 3,
        "reasons": [
          "これはPR曲線です。",
          "学習過程の変化を示すグラフです。",
          "個別の値の対応であり、しきい値ごとの率ではありません。",
          "誤って解約とした割合と実際の解約を拾えた割合を比較します。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc"
      },
      {
        "number": 49,
        "category": "モデルの開発と学習",
        "prompt": "学習データが1200件、ミニバッチは30件です。全件を重複なく3エポック学習し、各バッチで1回更新すると、更新は合計何回ですか？",
        "choices": [
          "40回",
          "90回",
          "3600回",
          "120回"
        ],
        "correct": 3,
        "reasons": [
          "1エポック分しか数えていません。",
          "バッチ内の件数に周回数を掛けています。",
          "延べ処理件数であり、更新回数ではありません。",
          "1周は1200÷30で40回、3周で120回です。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters"
      },
      {
        "number": 50,
        "category": "モデルの開発と学習",
        "prompt": "数値を入力するニューラルネットワークで、隠れ層を何層重ねても、各層が重み付き和とバイアスだけです。曲がった境界を表現するために追加するものは？",
        "choices": [
          "隠れ層にReLUなどの非線形な活性化関数",
          "同じ形式の線形層を追加",
          "バイアスだけを大きくする",
          "各層の出力を定数倍する"
        ],
        "correct": 0,
        "reasons": [
          "非線形な変換を組み合わせて複雑な境界を表現できます。",
          "線形変換と平行移動の合成は一つの同形式の変換にまとめられます。",
          "境界の位置は変わっても非線形にはなりません。",
          "定数倍も線形な操作です。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions"
      },
      {
        "number": 51,
        "category": "モデルの開発と学習",
        "prompt": "花の写真が少数しかありません。学習済み画像モデルの特徴抽出部分を最初は変えずに、新しい花の分類だけを学ばせるには？",
        "choices": [
          "最初から全層の重みを更新する",
          "特徴抽出部分を凍結し、新しい分類層を学習する",
          "全層をランダムに初期化する",
          "新しい分類層も含め全層を凍結する"
        ],
        "correct": 1,
        "reasons": [
          "特徴抽出部分を固定する条件に合いません。",
          "既存の視覚特徴を保ったまま目的に合う出力を学べます。",
          "既存の特徴を失います。",
          "新しい分類を学べません。"
        ],
        "reference": "https://www.tensorflow.org/tutorials/images/transfer_learning"
      },
      {
        "number": 52,
        "category": "推論の提供とスケーリング",
        "prompt": "同じエンドポイントでモデルAが70%、Bが30%を担当しています。対応環境でAだけをA2へローリング更新し、ほかの変更はしません。完了時に以前のAの配分を引き継ぐとどうなりますか？",
        "choices": [
          "A2とBが50%ずつ",
          "Aが35%、A2が35%、Bが30%",
          "A2が70%、Bが30%",
          "A2が100%、Bが0%"
        ],
        "correct": 2,
        "reasons": [
          "モデル数で均等に再配分されるわけではありません。",
          "置き換え完了後に旧版を半分残す設定ではありません。",
          "置き換え対象の持ち分だけが新版に移ります。",
          "Bの分まで移す更新ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/rolling-deployment"
      },
      {
        "number": 53,
        "category": "推論の提供とスケーリング",
        "prompt": "カスタム推論コンテナは正常に起動しますが、サーバーが待ち受けるポートと配信基盤が接続するポートが違います。最初にそろえる設定は？",
        "choices": [
          "HTTPサーバーの待受ポートと指定したコンテナポート",
          "学習時のバッチサイズと推論件数",
          "モデルの表示名とデータセット名",
          "推論の最小台数と最大台数"
        ],
        "correct": 0,
        "reasons": [
          "配信基盤が実際のサーバーへ接続できる必要があります。",
          "通信先の不一致は解消しません。",
          "表示用の名前は接続先を決めません。",
          "台数を固定しても各台で同じ接続問題が残ります。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/custom-container-requirements"
      },
      {
        "number": 54,
        "category": "推論の提供とスケーリング",
        "prompt": "CPU使用率だけを基準に推論を自動拡張しています。8コアの各レプリカでワーカーが一つのコアしか使わず、待ち行列が伸びても平均使用率は低いままです。独立した要求を並行処理できる場合の改善案は？",
        "choices": [
          "最大台数だけを増やす",
          "ワーカー数を増やし、コアの利用状況と応答時間を再測定する",
          "ワーカー数を変えずにコア数だけ倍にする",
          "拡張を始めるCPUの目標値を上げる"
        ],
        "correct": 1,
        "reasons": [
          "現状は上限に届く前の判断が問題です。",
          "各レプリカで複数コアを使えるか検証できます。",
          "使われないコアが増え、平均使用率はさらに低くなり得ます。",
          "今より高い負荷まで拡張しにくくなります。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/autoscaling"
      },
      {
        "number": 55,
        "category": "推論の提供とスケーリング",
        "prompt": "BigQueryを入力元とする対応バッチ推論で、商品カテゴリのコードを一つの列に繰り返し型で保存しています。この列はJSONへどのように変換されますか？",
        "choices": [
          "先頭の値だけ",
          "カンマ区切りの文字列",
          "要素数を表す整数",
          "配列"
        ],
        "correct": 3,
        "reasons": [
          "複数の値が保持されます。",
          "値を一つの文字列には連結しません。",
          "件数ではなく各値を渡します。",
          "繰り返し型の複数の値は配列として表現されます。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/get-batch-predictions"
      },
      {
        "number": 56,
        "category": "MLパイプラインの自動化",
        "prompt": "学習パイプラインで一つのタスクが失敗したら、これ以上新しいタスクを起動せず、すでに動いているタスクは完了させたい。どの失敗ポリシーが合いますか？",
        "choices": [
          "全タスクを即座に強制終了",
          "キャッシュの無効化",
          "Fail fast",
          "実行可能なタスクを継続する方式"
        ],
        "correct": 2,
        "reasons": [
          "実行中の処理を完了させる条件に反します。",
          "再利用の設定は失敗後の起動方針を決めません。",
          "失敗後に新たなタスクをスケジュールせず、実行中のものは完了を待ちます。",
          "独立した後続タスクが新たに始まる可能性があります。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/pipelines/configure-failure-policy"
      },
      {
        "number": 57,
        "category": "MLパイプラインの自動化",
        "prompt": "朝の学習パイプラインで、成功時にも途中失敗時にも結果を担当者へメールで知らせたい。通知タスクはどこに置きますか？",
        "choices": [
          "翌日の学習が始まったときだけ実行",
          "処理全体を囲む終了ハンドラに設定",
          "最後の学習タスクが成功したときだけ実行",
          "学習前の入力確認より先に実行"
        ],
        "correct": 1,
        "reasons": [
          "当日の終了時に結果が届きません。",
          "正常終了だけでなく失敗時にも通知処理を実行できます。",
          "そこに到達しなかった失敗を通知できません。",
          "その時点では実行結果が分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/pipelines/email-notifications"
      },
      {
        "number": 58,
        "category": "MLパイプラインの自動化",
        "prompt": "月次の予測で使うモデルの版を、処理側では毎回同じ名前で参照したい。承認が済んだ後にだけ、その名前が指す版を切り替えるには？",
        "choices": [
          "処理側に古い版の番号を固定する",
          "作成日時が最新の版を無条件で使う",
          "評価結果のファイル名だけを変更する",
          "Model Registryのバージョンエイリアスを承認済みの版へ付け替える"
        ],
        "correct": 3,
        "reasons": [
          "別の版を参照するには処理側の修正が必要です。",
          "未承認の候補も選ばれます。",
          "モデルの参照先は変わりません。",
          "固定の別名を通して選ぶ版を変更できます。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring"
      },
      {
        "number": 59,
        "category": "AIの運用監視",
        "prompt": "元の時刻データは正しいのに、前処理の変更後、午前0時の時間帯コードが想定と異なります。前処理だけを切り分けて再発を検知するには？",
        "choices": [
          "午前0時など境界の入力例と期待する変換結果で単体テストを作る",
          "元の時刻の形式だけを検査する",
          "処理前後の行数だけを比較する",
          "最終的な予測の平均だけを見る"
        ],
        "correct": 0,
        "reasons": [
          "変換の仕様を固定した例で前処理の出力を直接確認できます。",
          "入力が正しくても変換時に誤ることがあります。",
          "行数は変わらずにコードだけが変わる場合があります。",
          "最終結果だけではどの処理が原因か判別できません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/model-registry/model-alias"
      },
      {
        "number": 60,
        "category": "AIの運用監視",
        "prompt": "対応する説明可能なモデルで、入力値の分布は安定していますが、予測への寄与が特定の特徴量に偏り始めた疑いがあります。直接確認すべき変化は？",
        "choices": [
          "推論サーバーの台数だけの変化",
          "予測結果全体の平均値だけの変化",
          "基準期間と比べた特徴量の寄与度の変化",
          "入力の件数だけの変化"
        ],
        "correct": 2,
        "reasons": [
          "計算資源の量は各特徴の影響を示しません。",
          "平均値だけでは予測に使われた要因を区別できません。",
          "どの特徴量が予測に強く影響するようになったかを調べられます。",
          "件数が同じでも寄与度は変わり得ます。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/model-monitoring/overview"
      },
      {
        "number": 61,
        "category": "モデルの開発と学習",
        "prompt": "TensorFlowの学習で、次のバッチの準備中はGPUが待ち、GPUの計算中は入力処理が止まります。準備と計算を重ねて待ち時間を減らすには？",
        "choices": [
          "学習率を下げる",
          "データを並べ替えるだけにする",
          "入力パイプラインの末尾でprefetchを使う",
          "エポック数を増やす"
        ],
        "correct": 2,
        "reasons": [
          "重みの更新幅を変えても入力の待ち方は変わりません。",
          "順番の変更だけでは次のバッチを先に用意できません。",
          "現在の計算中に次の入力を準備し、バッファに置けます。",
          "周回数を増やしてもバッチごとの待ち時間は減りません。"
        ],
        "reference": "https://www.tensorflow.org/guide/data_performance"
      },
      {
        "number": 62,
        "category": "ローコードAIソリューションの設計",
        "prompt": "BigQuery MLで作った回帰モデルを、別に残した検証表で評価します。平均絶対誤差などをまとめて返す関数は？",
        "choices": [
          "ML.PREDICT",
          "ML.EVALUATE",
          "ML.FEATURE_INFO",
          "ML.EXPLAIN_PREDICT"
        ],
        "correct": 1,
        "reasons": [
          "行ごとの予測値を返します。",
          "指定したデータで回帰の評価指標を計算します。",
          "学習に使った特徴量の統計を返します。",
          "個々の予測への寄与を示します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-evaluate"
      },
      {
        "number": 63,
        "category": "ローコードAIソリューションの設計",
        "prompt": "配送先を東・西・南の3区分に予測するBigQuery MLモデルで、実際は東なのに西と判定した件数を読みたい。どの出力を使いますか？",
        "choices": [
          "全体の正解率",
          "予測区分だけの件数表",
          "特徴量の相関表",
          "ML.CONFUSION_MATRIXの表"
        ],
        "correct": 3,
        "reasons": [
          "誤りの方向までは残りません。",
          "実際の区分が抜けています。",
          "入力同士の関係を示す表です。",
          "実際の区分と予測区分が交わるセルで件数を読めます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-confusion"
      },
      {
        "number": 64,
        "category": "データとモデルの共同管理",
        "prompt": "引き継いだBigQuery MLモデルで、学習時の「面積」列に欠損が何件あったか調べます。ML.FEATURE_INFOで見る項目は？",
        "choices": [
          "null_count",
          "mean",
          "min",
          "stddev"
        ],
        "correct": 0,
        "reasons": [
          "学習入力のNULL件数です。",
          "数値の平均です。",
          "最小値であり欠損件数ではありません。",
          "値のばらつきの指標です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-feature"
      },
      {
        "number": 65,
        "category": "データとモデルの共同管理",
        "prompt": "研究チームで長さの違う文章を整数列にしました。切り捨てずに、各バッチ内の最長の列に合わせて短い列の末尾を埋めるtf.dataの処理は？",
        "choices": [
          "unbatch",
          "shuffle",
          "padded_batch",
          "repeat"
        ],
        "correct": 2,
        "reasons": [
          "バッチを個々の要素に戻します。",
          "要素の順番を変えます。",
          "可変長の要素を埋めてバッチにまとめられます。",
          "同じデータセットを繰り返します。"
        ],
        "reference": "https://www.tensorflow.org/guide/data"
      },
      {
        "number": 66,
        "category": "データとモデルの共同管理",
        "prompt": "画像とラベルを別々のDatasetで受け取りました。件数と順序は一致しています。先頭同士、次の要素同士という組で学習担当に渡す操作は？",
        "choices": [
          "concatenate",
          "個別にshuffle",
          "両方にtakeだけを使う",
          "zip"
        ],
        "correct": 3,
        "reasons": [
          "一方の末尾に他方をつなげます。",
          "画像とラベルの対応が崩れ得ます。",
          "先頭から件数を絞っても組にはなりません。",
          "対応する位置の要素を組にします。"
        ],
        "reference": "https://www.tensorflow.org/guide/data"
      },
      {
        "number": 67,
        "category": "モデルの開発と学習",
        "prompt": "Kerasで検証損失が改善しない状態が5エポック続いたら学習を終了したい。どのコールバックで待つ期間を指定しますか？",
        "choices": [
          "CSVLogger",
          "EarlyStopping",
          "ReduceLROnPlateau",
          "ModelCheckpoint"
        ],
        "correct": 1,
        "reasons": [
          "学習履歴をファイルに記録します。",
          "監視値とpatienceで終了を判断します。",
          "改善が止まると学習率を下げます。",
          "学習途中のモデルなどを保存します。"
        ],
        "reference": "https://www.tensorflow.org/api_docs/python/tf/keras/callbacks"
      },
      {
        "number": 68,
        "category": "モデルの開発と学習",
        "prompt": "毎周回の画像復号が重く、復号済みデータはメモリに収まります。ランダムな色変更は毎回やり直したい。tf.dataでcacheを入れる位置は？",
        "choices": [
          "復号の後、色変更の前",
          "復号の前",
          "色変更の後",
          "色変更後にバッチ化した直後"
        ],
        "correct": 0,
        "reasons": [
          "復号結果を再利用し、色は毎回変えられます。",
          "重い復号を毎回実行します。",
          "最初に変えた色まで保存します。",
          "まとめても変更済みの色が固定されます。"
        ],
        "reference": "https://www.tensorflow.org/guide/data_performance"
      },
      {
        "number": 69,
        "category": "モデルの開発と学習",
        "prompt": "独立した画像ごとに同じ変換を行います。CPUに余裕があり、mapで1枚ずつ処理する部分が遅い場合に複数枚の変換を並行させる指定は？",
        "choices": [
          "shuffleのbuffer_size",
          "mapのnum_parallel_calls",
          "batchのdrop_remainder",
          "repeatの回数"
        ],
        "correct": 1,
        "reasons": [
          "並べ替えの候補数を変えます。",
          "複数要素の変換を同時に実行できます。",
          "端数のバッチを残すか決めます。",
          "データを読む周回数です。"
        ],
        "reference": "https://www.tensorflow.org/guide/data_performance"
      },
      {
        "number": 70,
        "category": "推論の提供とスケーリング",
        "prompt": "外部の正規クライアントから生成モデルを利用します。公開型の推論先で、gRPCと応答のストリーミングが必要です。対応する接続先は？",
        "choices": [
          "専用パブリックエンドポイント",
          "バッチ予測の出力バケット",
          "モデルの登録先",
          "学習ジョブのログ"
        ],
        "correct": 0,
        "reasons": [
          "両方の通信機能に対応します。",
          "結果の保存場所です。",
          "モデルの版を管理する場所です。",
          "学習の記録であり推論を受け付けません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/using-dedicated-endpoints"
      },
      {
        "number": 71,
        "category": "推論の提供とスケーリング",
        "prompt": "オンライン推論が昼休みだけ遅いという報告です。入力本文を記録せず、リクエストごとの時刻と所要時間を調べるログは？",
        "choices": [
          "学習時の損失ログ",
          "日別の総リクエスト数",
          "モデルの版一覧",
          "アクセスログ"
        ],
        "correct": 3,
        "reasons": [
          "学習の進み方を示します。",
          "個々の所要時間を追えません。",
          "配備候補の情報であり処理時間は含みません。",
          "各リクエストの時刻やレイテンシを記録します。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/online-prediction-logging"
      },
      {
        "number": 72,
        "category": "推論の提供とスケーリング",
        "prompt": "推論コンテナが起動時に標準エラーへ出した初期化メッセージをCloud Loggingで確認したい。対象は？",
        "choices": [
          "アクセスログだけ",
          "リクエストと応答の記録だけ",
          "コンテナログ",
          "学習データの統計"
        ],
        "correct": 2,
        "reasons": [
          "通信の記録から内部の初期化メッセージは読めません。",
          "起動中はまだ推論要求がない場合があります。",
          "推論ノードの標準出力と標準エラーを収集します。",
          "配備時の出力を含みません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/online-prediction-logging"
      },
      {
        "number": 73,
        "category": "推論の提供とスケーリング",
        "prompt": "合成データだけを使う評価用の推論先で、許可済みの入力と応答の組を一部抽出してBigQueryで比較したい。適した機能は？",
        "choices": [
          "リクエストと応答のロギング",
          "アクセスログの時間集計",
          "CPU使用率のグラフ",
          "モデル名の一覧取得"
        ],
        "correct": 0,
        "reasons": [
          "サンプリングして入出力をBigQueryに保存できます。",
          "速さを集計しても入出力の組は残りません。",
          "処理負荷を示します。",
          "利用時の入力と応答は取得できません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/online-prediction-logging"
      },
      {
        "number": 74,
        "category": "MLパイプラインの自動化",
        "prompt": "Kubeflow Pipelinesで評価ステップが返した精度が0.9以上のときだけ配備処理を実行します。条件を表す構文は？",
        "choices": [
          "dsl.ParallelFor",
          "dsl.Collected",
          "dsl.If",
          "dsl.ExitHandler"
        ],
        "correct": 2,
        "reasons": [
          "リストの要素ごとに処理を繰り返します。",
          "反復結果をまとめます。",
          "実行中の出力値を条件に後続処理を選べます。",
          "失敗時も含めた終了処理に使います。"
        ],
        "reference": "https://www.kubeflow.org/docs/components/pipelines/user-guides/core-functions/control-flow/"
      },
      {
        "number": 75,
        "category": "MLパイプラインの自動化",
        "prompt": "地域コードの一覧を受け取り、地域ごとに独立したモデルを並列学習するKFPの構文は？",
        "choices": [
          "dsl.Ifだけ",
          "dsl.ParallelFor",
          "dsl.OneOf",
          "dsl.ExitHandler"
        ],
        "correct": 1,
        "reasons": [
          "条件で分岐しても一覧の反復は行いません。",
          "各コードに同じ学習処理を展開できます。",
          "排他的な分岐の出力を受け取ります。",
          "終了時の処理を指定します。"
        ],
        "reference": "https://www.kubeflow.org/docs/components/pipelines/user-guides/core-functions/control-flow/"
      },
      {
        "number": 76,
        "category": "MLパイプラインの自動化",
        "prompt": "KFPで並列に学習した全地域のモデルを、後続の比較処理がリストで受け取ります。ループ出力を束ねる機能は？",
        "choices": [
          "dsl.OneOf",
          "dsl.Else",
          "並列数を1にする",
          "dsl.Collected"
        ],
        "correct": 3,
        "reasons": [
          "排他的な経路のうち一つの出力を選びます。",
          "条件を満たさない場合の経路です。",
          "同時実行数を変えても出力は束ねられません。",
          "各反復の出力を後続にまとめて渡します。"
        ],
        "reference": "https://www.kubeflow.org/docs/components/pipelines/user-guides/core-functions/control-flow/"
      },
      {
        "number": 77,
        "category": "MLパイプラインの自動化",
        "prompt": "KFPで条件に応じて新規学習と既存モデルの読込のどちらか一方を必ず実行します。同じ型のモデル出力を分岐後の評価へ一本化するには？",
        "choices": [
          "両方のモデルの平均を取る",
          "dsl.OneOf",
          "dsl.Collected",
          "新規学習の出力だけを参照する"
        ],
        "correct": 1,
        "reasons": [
          "実行しない側に出力はありません。",
          "排他的な分岐で実際に生成された出力を渡せます。",
          "並列ループの結果を集める用途です。",
          "既存モデルを使う経路で入力が欠けます。"
        ],
        "reference": "https://www.kubeflow.org/docs/components/pipelines/user-guides/core-functions/control-flow/"
      },
      {
        "number": 78,
        "category": "AIの運用監視",
        "prompt": "要点検と予測した機器50台を調べると、本当に点検が必要なのは35台でした。実際に要点検の機器は全体で70台です。通知の適合率は？",
        "choices": [
          "50%",
          "30%",
          "100%",
          "70%"
        ],
        "correct": 3,
        "reasons": [
          "35÷70は再現率です。",
          "通知中の誤報15台の割合です。",
          "通知には誤報も含まれています。",
          "通知50台のうち35台が正しく、35÷50です。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall"
      },
      {
        "number": 79,
        "category": "AIの運用監視",
        "prompt": "監視レポートで適合率は80%、再現率は20%でした。両者の調和平均を取るF1スコアは？",
        "choices": [
          "32%",
          "50%",
          "16%",
          "60%"
        ],
        "correct": 0,
        "reasons": [
          "2×0.8×0.2÷(0.8+0.2)で0.32です。",
          "これは算術平均です。",
          "二つの率を掛けただけの値です。",
          "二つの率の差です。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall"
      },
      {
        "number": 80,
        "category": "AIの運用監視",
        "prompt": "同じ検証データで、スコアがしきい値以上なら要確認とします。しきい値を0.6から0.8に上げた場合、必ず成り立つのは？",
        "choices": [
          "適合率は必ず上がる",
          "見逃しが必ず減る",
          "要確認の件数は増えない",
          "誤報が必ずゼロになる"
        ],
        "correct": 2,
        "reasons": [
          "対象が変わらない場合もあります。",
          "以前の見逃しは新たに拾えません。",
          "新しい対象は以前の対象の部分集合です。",
          "高得点の誤報が残る場合があります。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall"
      },
      {
        "number": 81,
        "category": "モデルの開発と学習",
        "prompt": "検証損失が最小だったエポックのモデルだけを学習中にファイルへ残したい。後のエポックで悪化しても上書きしない設定は？",
        "choices": [
          "CSVLoggerで損失を記録",
          "ModelCheckpointでval_lossを監視し、最小化とsave_best_onlyを指定",
          "毎エポック同じパスに無条件で保存",
          "ReduceLROnPlateauで学習率を調整"
        ],
        "correct": 1,
        "reasons": [
          "損失の履歴からモデル自体は復元できません。",
          "監視値が改善した場合だけ保存します。",
          "最後の状態が最良とは限りません。",
          "学習率の調整だけではモデルは保存されません。"
        ],
        "reference": "https://www.tensorflow.org/api_docs/python/tf/keras/callbacks/ModelCheckpoint"
      },
      {
        "number": 82,
        "category": "ローコードAIソリューションの設計",
        "prompt": "店舗の電力使用量を学習したBigQuery MLのK-meansモデルがあります。新しい観測値が普段のまとまりから外れるか、異常フラグで確認する関数は？",
        "choices": [
          "ML.RECOMMEND",
          "ML.FEATURE_INFO",
          "ML.DETECT_ANOMALIES",
          "ML.FORECAST"
        ],
        "correct": 2,
        "reasons": [
          "利用者と商品の組の評価を推定します。",
          "学習列の統計を示します。",
          "クラスタ中心との距離をもとに異常か判定できます。",
          "時系列の将来値を予測します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-detect-anomalies"
      },
      {
        "number": 83,
        "category": "ローコードAIソリューションの設計",
        "prompt": "書店が購入履歴で行列分解モデルを作りました。BigQuery内で会員ごとに候補の本の推定評価を得たいときは？",
        "choices": [
          "ML.CONFUSION_MATRIX",
          "ML.EVALUATE",
          "ML.FEATURE_INFO",
          "ML.RECOMMEND"
        ],
        "correct": 3,
        "reasons": [
          "分類の実績と予測を集計します。",
          "モデル全体の評価指標を求めます。",
          "入力の統計であり推薦順位は得られません。",
          "行列分解モデルで会員と本の組を評価できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-recommend"
      },
      {
        "number": 84,
        "category": "ローコードAIソリューションの設計",
        "prompt": "日次の来客数をARIMA_PLUSで学習しました。ML.FORECASTで翌日から7日分を返すため、予測する時点の数を指定する引数は？",
        "choices": [
          "horizon",
          "confidence_level",
          "予測値に掛ける係数",
          "結果の並べ替え方向"
        ],
        "correct": 0,
        "reasons": [
          "日単位の系列なら7で7日先までを指定できます。",
          "予測区間の信頼水準を指定します。",
          "値の大きさを変えても日数は変わりません。",
          "表示順を決めるだけです。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-forecast"
      },
      {
        "number": 85,
        "category": "データとモデルの共同管理",
        "prompt": "配達時間の予測で実際の到着時刻は学習時だけ必要です。TFDVで本番入力に到着時刻がないことだけを許容するには？",
        "choices": [
          "全環境から到着時刻の検査を外す",
          "配信時に架空の到着時刻を入れる",
          "到着時刻を配信環境の対象外にする",
          "本番入力の検証を止める"
        ],
        "correct": 2,
        "reasons": [
          "学習時の欠損も見逃します。",
          "未確定の値を作る必要はありません。",
          "環境ごとに必須項目を区別できます。",
          "他の必須項目も確認できなくなります。"
        ],
        "reference": "https://www.tensorflow.org/tfx/data_validation/get_started"
      },
      {
        "number": 86,
        "category": "データとモデルの共同管理",
        "prompt": "共有データのスキーマをTFDVで推定しました。初日の標本には平日の注文しかなく、曜日の許容値に土日がありません。定義を確定する前に何をしますか？",
        "choices": [
          "土日を月曜日に置換する",
          "同じ初日分を複製して推定する",
          "曜日の許容値を毎回無条件に上書きする",
          "業務上の曜日一覧と照合し土日を追加する"
        ],
        "correct": 3,
        "reasons": [
          "曜日の意味が変わります。",
          "土日の例は増えません。",
          "入力ミスまで許容しかねません。",
          "標本にない正当な値も定義に含められます。"
        ],
        "reference": "https://www.tensorflow.org/tfx/data_validation/get_started"
      },
      {
        "number": 87,
        "category": "データとモデルの共同管理",
        "prompt": "同じテストセットの点数を見ながら半年間モデルを選んできました。次の版の汎化性能を公平に報告する方法は？",
        "choices": [
          "同じテスト表の行順だけ変える",
          "選定に使っていない代表的な標本で最終評価する",
          "学習精度を報告する",
          "過去最高のテスト点を使う"
        ],
        "correct": 1,
        "reasons": [
          "選定に使った例は残ります。",
          "過去の選定が結果に及ぼす影響を抑えます。",
          "未知の例での性能を測れません。",
          "今回の版の独立した評価ではありません。"
        ],
        "reference": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets"
      },
      {
        "number": 88,
        "category": "モデルの開発と学習",
        "prompt": "TensorFlowのmixed_float16で、層の計算を軽くしながら重み更新の精度を保つ標準的な組み合わせは？",
        "choices": [
          "計算はfloat16、変数はfloat32",
          "計算も変数もfloat16",
          "計算はfloat32、変数はfloat16",
          "計算も変数もfloat64"
        ],
        "correct": 0,
        "reasons": [
          "低精度の演算と高精度の変数保持を併用します。",
          "変数を高精度で残せません。",
          "通常の役割が逆です。",
          "半精度演算を利用しません。"
        ],
        "reference": "https://www.tensorflow.org/guide/mixed_precision"
      },
      {
        "number": 89,
        "category": "モデルの開発と学習",
        "prompt": "float16で勾配が小さすぎてゼロになりやすい学習で、損失スケーリングは何をしますか？",
        "choices": [
          "学習率を毎回ゼロにする",
          "損失を拡大し、更新前に勾配の倍率を戻す",
          "ラベルを整数に丸める",
          "勾配をさらに小さくしてから半精度にする"
        ],
        "correct": 1,
        "reasons": [
          "重みの更新が止まります。",
          "逆伝播で小さな値を表現しやすくします。",
          "勾配の表現範囲を改善できません。",
          "ゼロになりやすくなります。"
        ],
        "reference": "https://www.tensorflow.org/guide/mixed_precision"
      },
      {
        "number": 90,
        "category": "モデルの開発と学習",
        "prompt": "複数マシンで同じKerasモデルの複製を動かし、各ステップで勾配を同期したい。TensorFlowのどの方式が合いますか？",
        "choices": [
          "MultiWorkerMirroredStrategy",
          "単一マシンのMirroredStrategy",
          "OneDeviceStrategy",
          "モデルを別々に学習して最後に比較"
        ],
        "correct": 0,
        "reasons": [
          "複数ワーカーで同期学習します。",
          "マシンをまたぐ要件を満たしません。",
          "一つのデバイスを使います。",
          "各ステップで更新を共有しません。"
        ],
        "reference": "https://www.tensorflow.org/tutorials/distribute/multi_worker_with_keras"
      },
      {
        "number": 91,
        "category": "モデルの開発と学習",
        "prompt": "Kerasで学習を後日再開します。独自層のないモデルで、構造・重み・オプティマイザの状態を一つに保存する方法は？",
        "choices": [
          "構造のJSONだけ保存する",
          "学習曲線を画像で保存する",
          "検証用の予測値を保存する",
          "モデル全体を.keras形式で保存する"
        ],
        "correct": 3,
        "reasons": [
          "学習済みの重みが含まれません。",
          "内部の変数を復元できません。",
          "出力から更新状態は復元できません。",
          "構成と学習済み状態をまとめて保存できます。"
        ],
        "reference": "https://www.tensorflow.org/guide/keras/serialization_and_saving"
      },
      {
        "number": 92,
        "category": "推論の提供とスケーリング",
        "prompt": "オンライン推論の専用リソースでminReplicaCountは6、requiredReplicaCountは3です。正常なレプリカが3台になった時点の配備は？",
        "choices": [
          "3台で準備を終了する",
          "6台まで成功と判定しない",
          "成功と判定し、6台まで準備を続ける",
          "3台を超えると配備に失敗する"
        ],
        "correct": 2,
        "reasons": [
          "最小構成は6台のままです。",
          "成功条件を3台に変更しています。",
          "成功判定の台数と最小構成を分けています。",
          "成功条件は台数の上限ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/autoscaling"
      },
      {
        "number": 93,
        "category": "推論の提供とスケーリング",
        "prompt": "カスタムモデルのオンライン推論で1台にGPUが2個必要です。最大6台、現在2台のとき、この配備がリージョンの割り当てから予約するGPU数は？",
        "choices": [
          "12個",
          "4個",
          "6個",
          "8個"
        ],
        "correct": 0,
        "reasons": [
          "最大6台分に各2個を掛けます。",
          "現在稼働している台数分です。",
          "1台あたりのGPU数を掛けていません。",
          "追加可能な4台分だけを数えています。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/autoscaling"
      },
      {
        "number": 94,
        "category": "推論の提供とスケーリング",
        "prompt": "専用GPUを使うオンライン推論でCPU使用率20%、GPU使用率90%が続き、台数上限に余裕があります。既定の自動調整が増設に向かう理由は？",
        "choices": [
          "両者の平均が60%を超えるため",
          "CPUが60%を超えるため",
          "高い方のGPU使用率が目標を超えるため",
          "常に上限台数まで増設するため"
        ],
        "correct": 2,
        "reasons": [
          "平均は55%で、判定にも平均を使いません。",
          "CPUは20%です。",
          "既定ではCPUとGPUの高い方を目標60%に近づけます。",
          "負荷に応じて台数を調整します。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/autoscaling"
      },
      {
        "number": 95,
        "category": "推論の提供とスケーリング",
        "prompt": "バッチ推論で専用リソースのstartingReplicaCountを3、maxReplicaCountを9にしました。処理中に9台へ自動増設されない理由は？",
        "choices": [
          "最大台数が開始台数の倍数だから",
          "バッチ推論では開始台数を使用し最大台数を無視する",
          "入力が3件ずつに制限されるから",
          "開始台数と最大台数を足して12台になるから"
        ],
        "correct": 1,
        "reasons": [
          "倍数かどうかは条件ではありません。",
          "オンライン推論と異なり自動で台数を増減しません。",
          "台数は入力件数の制限ではありません。",
          "二つの値を合算しません。"
        ],
        "reference": "https://docs.cloud.google.com/vertex-ai/docs/predictions/autoscaling"
      },
      {
        "number": 96,
        "category": "MLパイプラインの自動化",
        "prompt": "TFXでExampleGenの取り込みが完了しました。後続のSchemaGenに渡す列ごとの統計を作る部品は？",
        "choices": [
          "SchemaGen",
          "Trainer",
          "Evaluator",
          "StatisticsGen"
        ],
        "correct": 3,
        "reasons": [
          "統計を受けてスキーマを推定します。",
          "モデルを学習します。",
          "学習後のモデルを評価します。",
          "取り込んだ例から統計を計算します。"
        ],
        "reference": "https://www.tensorflow.org/tfx/guide/understanding_tfx_pipelines"
      },
      {
        "number": 97,
        "category": "MLパイプラインの自動化",
        "prompt": "TFXで学習前に、今週の統計を承認済みスキーマと照合して異常を検出します。どの部品を置きますか？",
        "choices": [
          "ExampleGen",
          "ExampleValidator",
          "Trainer",
          "Evaluator"
        ],
        "correct": 1,
        "reasons": [
          "データの取り込みを担当します。",
          "統計とスキーマを使ってデータの異常を検出します。",
          "学習を実行する部品です。",
          "モデル性能を評価する部品です。"
        ],
        "reference": "https://www.tensorflow.org/tfx/guide/understanding_tfx_pipelines"
      },
      {
        "number": 98,
        "category": "MLパイプラインの自動化",
        "prompt": "TFXで生の金額を正規化する処理を定義し、学習と配信で同じ変換を再利用したい。変換グラフを作る部品は？",
        "choices": [
          "StatisticsGen",
          "SchemaGen",
          "ExampleGen",
          "Transform"
        ],
        "correct": 3,
        "reasons": [
          "分布を集計しても変換グラフは作りません。",
          "データの構造を推定します。",
          "学習例を取り込みます。",
          "特徴量変換をグラフとして出力します。"
        ],
        "reference": "https://www.tensorflow.org/tfx/guide/understanding_tfx_pipelines"
      },
      {
        "number": 99,
        "category": "AIの運用監視",
        "prompt": "昨日と今日で決済方法の構成比が現金60%・カード40%から現金45%・カード55%に変わりました。カテゴリ別の比率差の絶対値の最大を取るL∞距離は？",
        "choices": [
          "0.15",
          "0.30",
          "0",
          "0.55"
        ],
        "correct": 0,
        "reasons": [
          "両方とも差の絶対値は0.15なので最大も0.15です。",
          "二つの絶対差を合計した値です。",
          "符号付きの差を足すと相殺されます。",
          "今日のカード比率そのものです。"
        ],
        "reference": "https://www.tensorflow.org/tfx/data_validation/get_started"
      },
      {
        "number": 100,
        "category": "AIの運用監視",
        "prompt": "推薦モデルのオフライン評価は安定していますが、商品一覧の改修後にクリック率が下がりました。モデル変更と画面変更の影響を分ける比較は？",
        "choices": [
          "旧画面と旧モデルを新画面と新モデルに比較する",
          "新画面を常連だけに見せる",
          "同じモデルを使い、利用者を無作為に旧画面と新画面へ分ける",
          "新画面での学習損失だけを調べる"
        ],
        "correct": 2,
        "reasons": [
          "二つの要因が同時に変わります。",
          "利用者層の違いが混ざります。",
          "画面だけを変えるとその影響を評価できます。",
          "画面による実際のクリックの差を測れません。"
        ],
        "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
      }
    ]
  }
};
