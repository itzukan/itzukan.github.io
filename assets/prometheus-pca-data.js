window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "Prometheusの基礎",
        "prompt": "通販サイトの発送待ち件数が、注文の受付と出荷に伴って12件、18件、7件と変化した。現在の待ち件数そのものを一つの値で公開するメトリクス型はどれか。",
        "choices": [
          "Counter",
          "Gauge",
          "Histogram",
          "Summary"
        ],
        "correct": 1,
        "reasons": [
          "リセットを除き単調に増加する累計に適し、出荷で減る現在値には向きません。",
          "増減する時点ごとの値を直接表現できます。",
          "観測値の分布を扱うため、最新の待ち件数そのものとは異なります。",
          "観測の合計や件数、設定に応じた分位数を扱い、現在の待ち件数を直接表す型ではありません。"
        ],
        "reference": "https://prometheus.io/docs/concepts/metric_types/"
      },
      {
        "number": 2,
        "category": "Prometheusの基礎",
        "prompt": "同じ名前の売上メトリクスで、支店を表すラベルの値だけを東京から大阪に変えた。保存される時系列はどうなるか。",
        "choices": [
          "東京の過去データも大阪に書き換わる",
          "東京と大阪の値が自動で合算される",
          "メトリクス名も自動で変更される",
          "別の時系列になる"
        ],
        "correct": 3,
        "reasons": [
          "新しいサンプルのラベルは過去の記録を変更しません。",
          "合算には集計処理が必要です。",
          "ラベルとメトリクス名は別に管理されます。",
          "名前とラベルの組み合わせで識別するため、値の変更で別系列になります。"
        ],
        "reference": "https://prometheus.io/docs/concepts/data_model/"
      },
      {
        "number": 3,
        "category": "Prometheusの基礎",
        "prompt": "社内アプリが HTTP でメトリクスを公開している。通常のプル方式で定期的にデータを取得するのはどれか。",
        "choices": [
          "Prometheus サーバー",
          "Alertmanager",
          "アプリからの定期送信処理",
          "グラフを見る利用者のブラウザー"
        ],
        "correct": 0,
        "reasons": [
          "設定したターゲットの公開先を定期的に読み取ります。",
          "受け取ったアラートの通知を整理します。",
          "送信側が起点となるプッシュ方式の説明です。",
          "画面を閉じてもサーバー側の収集は継続します。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/getting_started/"
      },
      {
        "number": 4,
        "category": "Prometheusの基礎",
        "prompt": "全体の収集間隔は1分のまま、注文 API のジョブだけ15秒ごとにデータを集めたい。取得のタイムアウトは10秒である。",
        "choices": [
          "全体の evaluation_interval を15秒にする",
          "対象ジョブの scrape_timeout を15秒にする",
          "対象ジョブの scrape_interval を15秒にする",
          "ダッシュボードを15秒ごとに更新する"
        ],
        "correct": 2,
        "reasons": [
          "ルールの評価頻度であり、収集間隔は変わりません。",
          "一度の取得を待つ上限であり、次回の開始間隔ではありません。",
          "ジョブ単位で全体の既定値を上書きできます。",
          "画面の再表示とサンプルの収集は別です。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/configuration/"
      },
      {
        "number": 5,
        "category": "オブザーバビリティの概念",
        "prompt": "アプリが起動してから受け付けた注文の総数を、注文ごとに1ずつ増やす。再起動でゼロに戻ることがある。用途に最も合う型はどれか。",
        "choices": [
          "Gauge",
          "Counter",
          "Histogram",
          "Summary"
        ],
        "correct": 1,
        "reasons": [
          "現在の在庫など、通常の動作で減る値にも使う型です。累計の性質は表しません。",
          "累計を表し、再起動によるリセットを想定しています。",
          "観測値を区間ごとに集計したい場面に向きます。",
          "処理時間などの分布を要約する用途で、単純な累計には過剰です。"
        ],
        "reference": "https://prometheus.io/docs/concepts/metric_types/"
      },
      {
        "number": 6,
        "category": "オブザーバビリティの概念",
        "prompt": "応答時間を従来型ヒストグラムで記録した。観測は0.1秒、0.3秒、0.8秒の3回だけである。上限0.5秒の累積バケットの値はどれか。",
        "choices": [
          "1",
          "3",
          "0.4",
          "2"
        ],
        "correct": 3,
        "reasons": [
          "直前の区間だけを数える方式ではなく、より短い時間も含みます。",
          "0.8秒は上限を超えます。",
          "対象時間の合計ではなく回数を記録します。",
          "上限以下の0.1秒と0.3秒の2回を数えます。"
        ],
        "reference": "https://prometheus.io/docs/practices/histograms/"
      },
      {
        "number": 7,
        "category": "オブザーバビリティの概念",
        "prompt": "利用者から「検索結果が出るまで遅い」と言われた。要求数は変わっていない。応答の遅さを直接追うため、まず何を計測するか。",
        "choices": [
          "検索要求の累計",
          "アプリの起動回数",
          "要求の受け付けから応答完了までの時間",
          "実行中のサーバー台数"
        ],
        "correct": 2,
        "reasons": [
          "利用量は分かりますが、待ち時間は分かりません。",
          "再起動の頻度だけでは個々の処理時間は分かりません。",
          "利用者を待たせている処理時間の変化を観測できます。",
          "処理能力の目安にはなりますが、応答にかかった時間ではありません。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 8,
        "category": "オブザーバビリティの概念",
        "prompt": "監視対象の一つで直近の up が0になった。この値だけで判断できることはどれか。",
        "choices": [
          "業務アプリのプロセスが必ず停止した",
          "その対象からのメトリクス取得に失敗した",
          "利用者のアクセスが0件だった",
          "監視対象の台数が0台になった"
        ],
        "correct": 1,
        "reasons": [
          "経路の問題やタイムアウトでも取得は失敗します。",
          "収集の成否を表す値であり、原因は別途調べます。",
          "業務上の要求数を示す値ではありません。",
          "個別の収集結果であり、台数の集計ではありません。"
        ],
        "reference": "https://prometheus.io/docs/concepts/jobs_instances/"
      },
      {
        "number": 9,
        "category": "PromQL",
        "prompt": "在庫数 stock_items から、支店ラベル branch が east の系列だけを現在時点で取り出す式はどれか。",
        "choices": [
          "stock_items{branch=\"east\"}",
          "stock_items{branch!=\"east\"}",
          "stock_items{branch=\"east\"}[5m]",
          "stock_items"
        ],
        "correct": 0,
        "reasons": [
          "完全一致するラベル条件で系列を絞ります。",
          "east を除く条件です。",
          "直近5分間のサンプルを含む範囲ベクトルです。",
          "支店の絞り込みがありません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
      },
      {
        "number": 10,
        "category": "PromQL",
        "prompt": "累積カウンター orders_total から、再起動によるリセットを考慮した直近5分の毎秒平均注文数を系列ごとに求めたい。",
        "choices": [
          "rate(orders_total[5m])",
          "increase(orders_total[5m])",
          "avg_over_time(orders_total[5m])",
          "orders_total / 300"
        ],
        "correct": 0,
        "reasons": [
          "リセットを補正し、区間の平均増加率を毎秒で返します。",
          "区間全体の増加量です。",
          "累積値そのものの平均であり、毎秒の増加率とは異なります。",
          "開始時の累積値や途中のリセットが考慮されません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 11,
        "category": "PromQL",
        "prompt": "現在の待ち件数 queue_size は支店 branch と窓口 desk ごとに別系列である。支店ごとに全窓口の待ち件数を合計したい。",
        "choices": [
          "sum by (desk) (queue_size)",
          "count by (branch) (queue_size)",
          "sum by (branch) (queue_size)",
          "sum(queue_size)"
        ],
        "correct": 2,
        "reasons": [
          "窓口別の集計になります。",
          "支店内の系列数を数え、待ち件数は足しません。",
          "支店を残し、同じ支店の各窓口の値を足します。",
          "全支店で一つの合計になります。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/operators/"
      },
      {
        "number": 12,
        "category": "PromQL",
        "prompt": "倉庫ごとの温度 temperature_celsius について、各倉庫の直近1時間の観測値のうち最大の値を求める式はどれか。",
        "choices": [
          "max(temperature_celsius)",
          "avg_over_time(temperature_celsius[1h])",
          "count_over_time(temperature_celsius[1h])",
          "max_over_time(temperature_celsius[1h])"
        ],
        "correct": 3,
        "reasons": [
          "現在時点で倉庫をまたいだ最大値です。",
          "時間方向の平均値です。",
          "サンプルの個数を数えます。",
          "系列ごとに時間方向の最大値を求めます。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 13,
        "category": "PromQL",
        "prompt": "在庫数が順に3、8、12の三つの系列に stock_items < 5 を適用する。bool 修飾子は付けない。どの値が結果に残るか。",
        "choices": [
          "1、0、0",
          "3だけ",
          "8と12",
          "5だけ"
        ],
        "correct": 1,
        "reasons": [
          "比較に bool を付けた場合の結果です。",
          "比較がフィルターとして働き、条件を満たす元の値を残します。",
          "条件を満たさない側の値です。",
          "しきい値がサンプル値に置き換わることはありません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/operators/"
      },
      {
        "number": 14,
        "category": "PromQL",
        "prompt": "最終成功時刻を Unix 秒で持つ last_success_seconds がある。評価時刻から見て前回の成功から何秒たったかを求めたい。",
        "choices": [
          "timestamp(last_success_seconds)",
          "last_success_seconds - time()",
          "time() - last_success_seconds",
          "time()"
        ],
        "correct": 2,
        "reasons": [
          "サンプルの時刻を返し、値に記録した成功時刻との差は取りません。",
          "引き算が逆で、過去の成功なら負の値です。",
          "評価時刻と記録された成功時刻の差が経過秒数です。",
          "評価時刻そのもので、前回の成功を考慮しません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 15,
        "category": "計装とエクスポーター",
        "prompt": "既存のデータベースは独自の統計情報を提供しているが、Prometheus 形式には対応していない。本体を改修せず、対応した変換用ソフトがある場合に使うのはどれか。",
        "choices": [
          "Exporter",
          "Alertmanager",
          "記録ルール",
          "グラフの凡例"
        ],
        "correct": 0,
        "reasons": [
          "既存の統計を読み取り、Prometheus が収集できる形式で公開します。",
          "通知先の選択や重複抑制を担当します。",
          "既に取得したデータから新しい系列を作る機能です。",
          "画面上の表示名を調整してもデータ形式は変わりません。"
        ],
        "reference": "https://prometheus.io/docs/instrumenting/exporters/"
      },
      {
        "number": 16,
        "category": "計装とエクスポーター",
        "prompt": "実行ホストに依存しないサービス全体の夜間集計が数秒で終了し、通常の収集間隔では完了結果を取得できない。処理側から結果を渡し、後で Prometheus が取得できるようにしたい。",
        "choices": [
          "終了したプロセスを翌朝に直接収集する",
          "すべての常駐サービスも必ずプッシュ方式にする",
          "ルールの評価間隔だけを短くする",
          "Pushgateway に結果のメトリクスを送る"
        ],
        "correct": 3,
        "reasons": [
          "プロセスが既に終了し、取得先が残りません。",
          "短命な集計のためにほかの収集方式まで変える必要はありません。",
          "未収集の結果を取得する仕組みは増えません。",
          "短命なサービス単位のバッチに適します。不要な系列の削除も管理します。"
        ],
        "reference": "https://prometheus.io/docs/practices/pushing/"
      },
      {
        "number": 17,
        "category": "計装とエクスポーター",
        "prompt": "配送処理の件数を成功と失敗の別に集計する。ラベル値の種類が増え続けることを避け、必要な内訳だけを残すにはどのラベルが適切か。",
        "choices": [
          "配送ごとの一意な番号",
          "処理開始時刻の文字列",
          "処理ごとの詳細メッセージ全文",
          "result に success または failure"
        ],
        "correct": 3,
        "reasons": [
          "配送件数に応じて系列が増え続けます。",
          "時刻の違いで系列が分かれ、成否も分かりません。",
          "変化する文章が多数の系列を生むおそれがあります。",
          "値を二種類に限定して目的の内訳を表せます。"
        ],
        "reference": "https://prometheus.io/docs/practices/naming/"
      },
      {
        "number": 18,
        "category": "アラートとダッシュボード",
        "prompt": "一時的な混雑では通知せず、同じ系列で待ち件数が100を超える状態が5分続いてからアラートを発火させたい。",
        "choices": [
          "収集間隔を5分にする",
          "アラートルールで for を5分にする",
          "通知の再送間隔を5分にする",
          "グラフの表示範囲を5分にする"
        ],
        "correct": 1,
        "reasons": [
          "単発の観測では継続を判定できません。",
          "条件が継続して成立した後に発火状態へ移ります。",
          "既に出した通知を繰り返す間隔です。",
          "画面の表示期間は発火条件を変えません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/"
      },
      {
        "number": 19,
        "category": "アラートとダッシュボード",
        "prompt": "同じ支店の複数の端末から同種のアラートが一斉に届く。端末ごとの情報を残して支店単位の一つの通知にまとめたい。",
        "choices": [
          "支店の通知をすべて無期限に停止する",
          "収集対象から端末を外す",
          "Alertmanager で支店ラベルを基準にグループ化する",
          "発火までの待ち時間だけを延ばす"
        ],
        "correct": 2,
        "reasons": [
          "必要な通知も受け取れません。",
          "端末別の監視データが得られなくなります。",
          "関連するアラートを一つの通知にまとめられます。",
          "同時に条件を満たせば個別通知の問題が残ります。"
        ],
        "reference": "https://prometheus.io/docs/alerting/latest/alertmanager/"
      },
      {
        "number": 20,
        "category": "アラートとダッシュボード",
        "prompt": "定期保守の2時間だけ、対象支店のアラート通知を抑えたい。監視とルール評価は継続し、終了後は自動で通知対象に戻したい。",
        "choices": [
          "Alertmanager で支店を指定した期限付きの Silence を作る",
          "対象支店の収集を止める",
          "全支店のアラートルールを削除する",
          "通知を支店ごとにグループ化する"
        ],
        "correct": 0,
        "reasons": [
          "指定したラベルと期間に一致する通知だけを抑えます。",
          "保守中のデータが残りません。",
          "対象外の支店でも評価されなくなります。",
          "まとめて通知する設定であり、期間を指定した抑制にはなりません。"
        ],
        "reference": "https://prometheus.io/docs/alerting/latest/alertmanager/"
      }
    ]
  }
};
