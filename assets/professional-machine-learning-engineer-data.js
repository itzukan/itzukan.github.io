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
      }
    ]
  }
};
