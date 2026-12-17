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
      },
      {
        "number": 21,
        "category": "アラートとダッシュボード",
        "prompt": "支店の回線断アラートが発火している間だけ、同じ支店の各端末の通信断通知を抑えたい。回線断の通知と他店の通知は残す。Alertmanager のどの機能を使うか。",
        "choices": [
          "Grouping",
          "Silence",
          "Inhibition",
          "通知先の変更"
        ],
        "correct": 2,
        "reasons": [
          "複数の通知をまとめても、別の発火を条件に通知を抑えることはできません。",
          "指定期間の抑制で、回線断の発火や解消には自動連動しません。",
          "回線断を抑制元、端末の通信断を対象にし、支店ラベルの一致を条件にできます。",
          "送信先の変更だけでは発火中に限った抑制にはなりません。"
        ],
        "reference": "https://prometheus.io/docs/alerting/latest/alertmanager/"
      },
      {
        "number": 22,
        "category": "オブザーバビリティの概念",
        "prompt": "貸出サービスで、障害傾向の監視と、すべての貸出を漏れなく照合する台帳の両方が必要になった。Prometheus の特性に合う分担はどれか。",
        "choices": [
          "収集間隔を短くして台帳を廃止する",
          "グラフの解像度を上げて個々の取引を復元する",
          "アラート通知を取引の全件記録にする",
          "集計値を監視し、個別の取引は業務台帳で管理する"
        ],
        "correct": 3,
        "reasons": [
          "頻度を上げてもすべての取引の記録は保証できません。",
          "集計値に含まれない取引の詳細は復元できません。",
          "通知は定めた条件の成立を知らせる用途です。",
          "時系列から傾向を追えますが、収集に欠落がないことまで保証する仕組みではありません。"
        ],
        "reference": "https://prometheus.io/docs/introduction/overview/"
      },
      {
        "number": 23,
        "category": "オブザーバビリティの概念",
        "prompt": "店舗サーバーの増減を管理システムが把握し、対応形式の対象一覧ファイルを更新する。変更のたびに Prometheus の主設定を書き換えず、対象を追随させたい。",
        "choices": [
          "ファイルベースのサービスディスカバリーを使う",
          "static_configs に初回の一覧だけを書く",
          "ダッシュボードの一覧を更新する",
          "収集のタイムアウトを延ばす"
        ],
        "correct": 0,
        "reasons": [
          "file_sd_configs で参照した対象ファイルの変更を検出できます。",
          "固定リストには後から追加された対象が反映されません。",
          "表示対象を変えても収集先は登録されません。",
          "待ち時間を変えても新しい対象は見つかりません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/configuration/"
      },
      {
        "number": 24,
        "category": "オブザーバビリティの概念",
        "prompt": "毎晩の集計が、本来の時刻に起動すらしなかった場合にも気付きたい。過去の成功記録が保持されているとき、特に役立つ指標はどれか。",
        "choices": [
          "最後に成功した処理の所要時間だけ",
          "最後に正常終了した時刻",
          "失敗した実行の累計だけ",
          "直近の処理対象件数だけ"
        ],
        "correct": 1,
        "reasons": [
          "前回の処理が短くても今回の実行有無は分かりません。",
          "成功が途切れた期間が分かり、失敗の記録が出ない未起動も検知できます。",
          "起動しなければ失敗件数も増えない場合があります。",
          "件数の値だけでは記録が古いか判断できません。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 25,
        "category": "Prometheusの基礎",
        "prompt": "受注 API の3台を一つの収集ジョブに登録した。既定の付与ラベルを変更していない場合、3台に共通する収集ジョブ名と各対象のアドレスを示す組み合わせはどれか。",
        "choices": [
          "instance が共通名、job が対象アドレス",
          "job が共通名、instance が対象アドレス",
          "job が共通名、up が対象アドレス",
          "instance が共通名、port が対象アドレス"
        ],
        "correct": 1,
        "reasons": [
          "二つの役割が逆です。",
          "通常、instance は取得先のホストとポートで個々の対象を表します。",
          "up は取得の成否を表すメトリクスです。",
          "instance は対象ごとに異なり、port は標準の対象識別ラベルではありません。"
        ],
        "reference": "https://prometheus.io/docs/concepts/jobs_instances/"
      },
      {
        "number": 26,
        "category": "Prometheusの基礎",
        "prompt": "あるジョブだけが標準の /metrics ではなく /stats でメトリクスを公開している。ホスト、ポート、通信方式は変えず、取得パスを指定する設定はどれか。",
        "choices": [
          "scheme",
          "scrape_timeout",
          "job_name",
          "metrics_path"
        ],
        "correct": 3,
        "reasons": [
          "HTTP と HTTPS などの方式を指定します。",
          "一回の取得で待つ時間です。",
          "収集ジョブの識別名を指定します。",
          "取得先 URL のパス部分を指定します。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/configuration/"
      },
      {
        "number": 27,
        "category": "Prometheusの基礎",
        "prompt": "Prometheus の従来のテキスト公開形式で、requests_total がカウンターであることを機械が判別できるよう明示したい。正しい行はどれか。",
        "choices": [
          "# HELP requests_total counter",
          "requests_total 1",
          "# TYPE requests_total counter",
          "# requests_total counter"
        ],
        "correct": 2,
        "reasons": [
          "説明文として扱われ、型の宣言にはなりません。",
          "サンプルの値が1であることを示す行です。",
          "最初のサンプルより前にメトリクス名と型を宣言します。",
          "通常のコメントとして扱われます。"
        ],
        "reference": "https://prometheus.io/docs/instrumenting/exposition_formats/"
      },
      {
        "number": 28,
        "category": "Prometheusの基礎",
        "prompt": "多くの画面が同じ重い集計式を使う。結果を定期的に計算し、新しい時系列として保存して表示に再利用したい。",
        "choices": [
          "アラートの通知先を追加する",
          "記録ルールを定義する",
          "画面を開くたびに元の式を実行する",
          "取得間隔だけを短縮する"
        ],
        "correct": 1,
        "reasons": [
          "通知先を増やしても集計結果の再利用にはなりません。",
          "指定した式を定期評価し、結果を新しいメトリクス名で保存できます。",
          "同じ計算が繰り返されます。",
          "収集頻度を上げても事前集計は行われません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/recording_rules/"
      },
      {
        "number": 29,
        "category": "PromQL",
        "prompt": "現在と1週間前の在庫を比較する。評価時刻を変えず、1週間前の時点の値を参照するセレクターはどれか。",
        "choices": [
          "stock_items offset 1w",
          "stock_items[1w]",
          "stock_items - 7",
          "max_over_time(stock_items[1w])"
        ],
        "correct": 0,
        "reasons": [
          "評価時刻から参照する時点を1週間前にずらします。",
          "直近1週間のサンプル範囲を返します。",
          "時刻ではなく在庫数から7を引きます。",
          "1週間の最大値であり、特定時点の値とは限りません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
      },
      {
        "number": 30,
        "category": "PromQL",
        "prompt": "温度センサーの系列 room_temp が一本も存在しないときだけ、値1の要素を返したい。温度が0度で観測されている場合は対象外とする。",
        "choices": [
          "absent(room_temp)",
          "room_temp == 0",
          "room_temp == bool 0",
          "sum(room_temp)"
        ],
        "correct": 0,
        "reasons": [
          "入力が空のときだけ値1の要素を返します。",
          "観測値が0度の系列が対象になります。",
          "存在する系列ごとに比較し、系列自体がなければ結果も空です。",
          "存在する系列を合計する式で、欠落を1として返しません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 31,
        "category": "PromQL",
        "prompt": "全店舗の現在の待ち件数を、店舗ごとに一つの系列で保持している。値はすべて異なる。件数の多い3店舗のラベルと値を残したい。",
        "choices": [
          "max(queue_size)",
          "bottomk(3, queue_size)",
          "topk(3, queue_size)",
          "sort_desc(queue_size)"
        ],
        "correct": 2,
        "reasons": [
          "最大の値一つに集約されます。",
          "件数が少ない側の3系列です。",
          "上位3系列を元のラベル付きで返します。",
          "降順になりますが4位以下も残ります。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/operators/"
      },
      {
        "number": 32,
        "category": "PromQL",
        "prompt": "累積カウンター jobs_total が直近の観測で100、108、3、9、1と推移した。resets(jobs_total[10m]) の対象がこの5点だけなら結果はいくつか。",
        "choices": [
          "0",
          "1",
          "5",
          "2"
        ],
        "correct": 3,
        "reasons": [
          "ゼロまで戻った観測値がなくても減少を検出できます。",
          "最後の減少だけでなく区間全体を確認します。",
          "サンプル数そのものではありません。",
          "108から3、9から1の二度の減少をリセットと数えます。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 33,
        "category": "PromQL",
        "prompt": "給水タンクの残量を表すゲージ water_liters が10分前から減っている。範囲の先頭と末尾の差を区間全体へ外挿し、減少なら負の値で得たい。",
        "choices": [
          "increase(water_liters[10m])",
          "delta(water_liters[10m])",
          "idelta(water_liters[10m])",
          "deriv(water_liters[10m])"
        ],
        "correct": 1,
        "reasons": [
          "カウンター向けで、減少をリセットとして扱います。",
          "ゲージの差を指定区間に合わせて外挿します。",
          "末尾の2点だけの差を使います。",
          "線形回帰による毎秒の変化率を求めます。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 34,
        "category": "計装とエクスポーター",
        "prompt": "配送 API の処理時間を秒で記録する。推奨される基本単位と接尾辞を使い、名前から対象と単位が分かるものはどれか。",
        "choices": [
          "delivery_request_duration_ms",
          "delivery_request_duration",
          "delivery_request_duration_seconds",
          "delivery_request_duration_bytes"
        ],
        "correct": 2,
        "reasons": [
          "ミリ秒を示唆し、記録する秒と一致しません。",
          "単位が分かりません。",
          "対象を示す名前の末尾に基本単位の秒を付けています。",
          "バイトはデータ量の単位です。"
        ],
        "reference": "https://prometheus.io/docs/practices/naming/"
      },
      {
        "number": 35,
        "category": "計装とエクスポーター",
        "prompt": "画像変換の処理中件数をゲージで公開する。失敗して途中終了する場合も含め、実際の処理中件数に戻す計装はどれか。",
        "choices": [
          "開始時に1増やし、成否を問わず終了時に1減らす",
          "開始時にだけ1増やす",
          "成功した場合だけ1減らすようにして開始時に1増やす",
          "一件完了するたびに必ず0にする"
        ],
        "correct": 0,
        "reasons": [
          "処理に入った数から終了済みの数を差し引けます。",
          "完了しても値が減りません。",
          "失敗した処理が残り続けます。",
          "並行して動作中のほかの処理も消えてしまいます。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 36,
        "category": "計装とエクスポーター",
        "prompt": "複数のサーバーを合わせた応答時間の95パーセンタイルを後から推定したい。従来型ヒストグラムとクライアント側で分位数を計算する Summary を比較する。",
        "choices": [
          "各サーバーの95パーセンタイルを単純平均する",
          "個別の95パーセンタイルを足し合わせる",
          "各サーバーの合計時間と件数だけを保存する",
          "共通の境界でヒストグラムを記録し、境界ごとの分布を集計する"
        ],
        "correct": 3,
        "reasons": [
          "個別の分位数の平均は全リクエストを合わせた分位数とは限りません。",
          "分位数は件数のように加算できません。",
          "平均は求められますが、分布の形は分かりません。",
          "分布を合算すれば、全体の分位数をサーバー側で推定できます。"
        ],
        "reference": "https://prometheus.io/docs/practices/histograms/"
      },
      {
        "number": 37,
        "category": "計装とエクスポーター",
        "prompt": "自社開発アプリの関数内部でしか分からない再計算回数を記録する。対応言語の公式ライブラリが利用できる。アプリ側で指標を定義して更新するために使うものはどれか。",
        "choices": [
          "Alertmanager の通知テンプレート",
          "ダッシュボードの凡例",
          "収集対象の自動検出",
          "Prometheus クライアントライブラリ"
        ],
        "correct": 3,
        "reasons": [
          "通知の表示内容を組み立てる機能です。",
          "既存データの表示を整える機能です。",
          "取得先を見つけますが、関数内部の出来事を数える機能ではありません。",
          "アプリ内でメトリクスを定義し、処理に合わせて更新できます。"
        ],
        "reference": "https://prometheus.io/docs/instrumenting/clientlibs/"
      },
      {
        "number": 38,
        "category": "アラートとダッシュボード",
        "prompt": "アラートに担当者向けの説明文と手順書の URL を添えたい。通知の振り分けやアラートの識別には使わない。どこに記載するか。",
        "choices": [
          "labels",
          "annotations",
          "expr",
          "for"
        ],
        "correct": 1,
        "reasons": [
          "アラートの識別や振り分けに使うため、変化する説明文には不向きです。",
          "説明や手順書のリンクなどの補足情報に適しています。",
          "発火を判定する式の欄です。",
          "条件の継続時間を指定する欄です。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/"
      },
      {
        "number": 39,
        "category": "アラートとダッシュボード",
        "prompt": "同じ内容のアラートが未解決のまま続く。初回の通知に成功した後、内容に変化がない場合の再通知間隔を決める Alertmanager の設定はどれか。",
        "choices": [
          "group_wait",
          "group_by",
          "repeat_interval",
          "receiver"
        ],
        "correct": 2,
        "reasons": [
          "新しいグループの初回通知を待つ時間です。",
          "まとめる基準となるラベルを指定します。",
          "同じ通知を繰り返すまでの間隔です。実際の判定はグループの通知周期にも依存します。",
          "通知の宛先を指定します。"
        ],
        "reference": "https://prometheus.io/docs/alerting/latest/configuration/"
      },
      {
        "number": 40,
        "category": "アラートとダッシュボード",
        "prompt": "夜間に担当者を呼び出す通知を見直す。利用者への影響があり、すぐ対処できる症状に絞る方針に最も合うのはどれか。",
        "choices": [
          "決済失敗率が基準を超えて続き、当番が切り戻しを判断できる",
          "予定された集計の間だけ CPU 使用率が高いが応答は正常",
          "定時バックアップが予定どおり成功した",
          "翌月の容量計画に使う週次統計が完成した"
        ],
        "correct": 0,
        "reasons": [
          "サービスの異常と当番が実行できる対応が結び付いています。",
          "想定内の負荷だけでは緊急対応の根拠が弱いです。",
          "正常完了の記録であり、呼び出しは不要です。",
          "計画作業向けの情報で、即時対応を求める症状ではありません。"
        ],
        "reference": "https://prometheus.io/docs/practices/alerting/"
      },
      {
        "number": 41,
        "category": "PromQL",
        "prompt": "空き容量を表すゲージ free_bytes に直近6時間の十分な観測値がある。同じ傾向が続くと仮定し、線形回帰で1時間後の空き容量を推定する式はどれか。",
        "choices": [
          "deriv(free_bytes[6h])",
          "predict_linear(free_bytes[6h], 3600)",
          "avg_over_time(free_bytes[6h])",
          "free_bytes offset 1h"
        ],
        "correct": 1,
        "reasons": [
          "毎秒の変化率を求めます。",
          "過去6時間を使い、3600秒先の値を推定します。傾向が変わると予測は外れます。",
          "過去の観測値の平均です。",
          "1時間前の値を参照します。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 42,
        "category": "オブザーバビリティの概念",
        "prompt": "画像キャッシュの効果を調べる。一定期間の検索のうちキャッシュから返せた割合を求めるには、同じ期間のヒット数を何で割るか。",
        "choices": [
          "キャッシュのミス数",
          "キャッシュ内の画像数",
          "キャッシュの容量",
          "キャッシュ検索の総数"
        ],
        "correct": 3,
        "reasons": [
          "ヒットとミスの比になり、全体に占める割合ではありません。",
          "画像一枚が複数回使われるため、検索回数とは一致しません。",
          "保存できる量は検索の試行回数を示しません。",
          "ヒットとミスを含む全検索が分母です。検索がない期間は別に扱います。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 43,
        "category": "オブザーバビリティの概念",
        "prompt": "注文を受け付けてから処理を終えるまで時間がかかる。成功・失敗別の件数と処理時間を同じ完了集団で比較するには、どの時点で一件として数えるとよいか。",
        "choices": [
          "処理の終了時に結果と所要時間を記録する",
          "受付時に成功件数を増やす",
          "開始と終了で同じ完了カウンターを増やす",
          "長時間かかった処理だけを終了時に数える"
        ],
        "correct": 0,
        "reasons": [
          "終了時なら成否が分かり、所要時間も確定した同じ処理を数えられます。",
          "処理中に失敗する可能性があります。",
          "一件の処理を二重に数えてしまいます。",
          "短時間の処理が欠け、全体を比較できません。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 44,
        "category": "オブザーバビリティの概念",
        "prompt": "問い合わせ窓口で、ある時刻の注文失敗件数の急増をグラフで発見した。次に個々の失敗で出たエラー文を読みたい。文面を別途記録している場合、何を見るか。",
        "choices": [
          "失敗件数の移動平均",
          "応答時間の中央値",
          "その時間帯のアプリケーションログ",
          "監視対象の総数"
        ],
        "correct": 2,
        "reasons": [
          "数の変化は分かりますが、元のエラー文は含まれません。",
          "待ち時間の代表値であり、個別の失敗内容は示しません。",
          "個別の出来事に伴う具体的な文面を追えます。",
          "監視規模を示す数値で、エラー文は記録されません。"
        ],
        "reference": "https://prometheus.io/docs/introduction/overview/"
      },
      {
        "number": 45,
        "category": "オブザーバビリティの概念",
        "prompt": "配送データが受付、仕分け、配車の順に流れる。新しい注文がない時間帯にも、途中で流れが止まっていないか確かめたい。何を観測するか。",
        "choices": [
          "実注文の完了数だけを数える",
          "定期的な確認用データを流し、各段階で最後に届いた確認データの発生時刻を記録する",
          "受付サーバーの稼働時間だけを見る",
          "登録済みの配送先の数を記録する"
        ],
        "correct": 1,
        "reasons": [
          "注文がない状態と処理停止を区別できません。",
          "実注文がなくても、確認用データの通過がどの段階まで進んだか比較できます。",
          "仕分け以降が動作しているか判断できません。",
          "登録数から処理経路の動作状況は分かりません。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 46,
        "category": "Prometheusの基礎",
        "prompt": "自動検出したサーバーのうち、本番環境の対象だけに収集要求を送りたい。環境は検出時のラベルで識別できる。どの段階で選ぶか。",
        "choices": [
          "metric_relabel_configs で取得したサンプルを除外する",
          "グラフの式で本番に絞る",
          "通知の対象から開発環境を外す",
          "relabel_configs で収集対象を選別する"
        ],
        "correct": 3,
        "reasons": [
          "取得後の処理なので対象への要求は既に発生しています。",
          "画面で絞っても収集先は変わりません。",
          "通知の条件を変えても取得要求は止まりません。",
          "取得前に対象のラベルを評価し、残す対象を決められます。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/configuration/"
      },
      {
        "number": 47,
        "category": "Prometheusの基礎",
        "prompt": "監視対象を減らさず、各対象が返す多数の系列のうち特定の不要なメトリクスだけをローカル保存の直前に除外したい。",
        "choices": [
          "relabel_configs で対象を丸ごと除外",
          "write_relabel_configs",
          "metric_relabel_configs",
          "ダッシュボードで系列を非表示にする"
        ],
        "correct": 2,
        "reasons": [
          "同じ対象の必要な指標まで取得できなくなります。",
          "リモートへの書き出しに関する設定で、ローカルの取り込みは減りません。",
          "取得したサンプルを取り込み前に選別できます。",
          "表示されなくてもデータは保存されます。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/configuration/"
      },
      {
        "number": 48,
        "category": "Prometheusの基礎",
        "prompt": "特定の監視先について、Prometheus が一回の取得に要した秒数を確認したい。自動で付加されるどのメトリクスを見るか。",
        "choices": [
          "up",
          "scrape_duration_seconds",
          "scrape_samples_scraped",
          "scrape_series_added"
        ],
        "correct": 1,
        "reasons": [
          "成否を表す値で所要時間ではありません。",
          "取得処理に要した時間を秒で示します。",
          "取得したサンプルの個数を表します。",
          "新たに加わった系列数の概算です。"
        ],
        "reference": "https://prometheus.io/docs/concepts/jobs_instances/"
      },
      {
        "number": 49,
        "category": "Prometheusの基礎",
        "prompt": "従来のテキスト公開形式で、倉庫の在庫指標に「返品処理中を除く」という意味を添えたい。新しいラベルや系列を作らず説明文を公開するにはどれか。",
        "choices": [
          "# HELP stock_items 返品処理中を除く在庫数",
          "# TYPE stock_items 返品処理中を除く在庫数",
          "説明文を毎回ラベル値として付ける",
          "サンプルの数値の代わりに説明文を書く"
        ],
        "correct": 0,
        "reasons": [
          "HELP 行には指標の意味を説明する文章を記載できます。",
          "TYPE 行には gauge などの型を指定します。",
          "ラベルは系列の識別に使われ、説明の変更も系列に影響します。",
          "サンプル値は数値で表します。"
        ],
        "reference": "https://prometheus.io/docs/instrumenting/exposition_formats/"
      },
      {
        "number": 50,
        "category": "PromQL",
        "prompt": "複数台の API で同じ境界の従来型ヒストグラムを収集する。全体の直近5分の応答時間の95パーセンタイルを推定する式はどれか。",
        "choices": [
          "histogram_quantile(0.95, sum by (le) (rate(api_seconds_bucket[5m])))",
          "histogram_quantile(0.95, sum(rate(api_seconds_bucket[5m])))",
          "avg(rate(api_seconds_sum[5m]))",
          "sum(rate(api_seconds_count[5m]))"
        ],
        "correct": 0,
        "reasons": [
          "系列ごとに増加率を計算し、境界 le を残して合算した分布から推定します。",
          "上限を示す le が消え、従来型のバケットを判別できません。",
          "合計時間の増加率を平均しても分位数は得られません。",
          "応答の件数を毎秒で表し、時間の分布は分かりません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 51,
        "category": "PromQL",
        "prompt": "支店ごとに現在の使用量 used と容量 capacity が一系列ずつある。支店以外のラベルは異なり、容量は正である。支店コード shop だけで対応付けて使用割合を求める式はどれか。",
        "choices": [
          "used / ignoring(shop) capacity",
          "capacity / on(shop) used",
          "used / on(shop) capacity",
          "sum(used) / sum(capacity)"
        ],
        "correct": 2,
        "reasons": [
          "対応させたい支店ラベルを照合から外しています。",
          "分子と分母が逆になります。",
          "shop が一致する左右の系列同士で使用量を容量で割ります。",
          "全支店をまとめた比率になり、支店別の結果が残りません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/operators/"
      },
      {
        "number": 52,
        "category": "PromQL",
        "prompt": "配送地域のラベル area が east または west と完全に一致する系列だけを選びたい。east2 は含めない。",
        "choices": [
          "orders{area=\"east,west\"}",
          "orders{area=~\"east.*\"}",
          "orders{area!=\"west\"}",
          "orders{area=~\"east|west\"}"
        ],
        "correct": 3,
        "reasons": [
          "コンマを含む一つの文字列との完全一致になります。",
          "east2 も含まれ、west は選ばれません。",
          "必要な west を除いてしまいます。",
          "正規表現の選択肢を使います。ラベル照合は値全体に適用されます。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
      },
      {
        "number": 53,
        "category": "PromQL",
        "prompt": "室温のゲージに直近10分で20、22、24の3点だけがある。観測間隔が不均等なとき、avg_over_time の結果はどれか。",
        "choices": [
          "24",
          "22",
          "66",
          "観測間隔が不明なので計算できない"
        ],
        "correct": 1,
        "reasons": [
          "最後の値であり、平均ではありません。",
          "各サンプルを等しく扱い、合計66を3で割ります。",
          "サンプルの合計です。",
          "この関数は観測間隔による時間加重を行いません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 54,
        "category": "PromQL",
        "prompt": "午前中のサンプルが順に2、2、5、5、3のとき、対象をこの5点に限定した changes の結果はどれか。",
        "choices": [
          "3",
          "1",
          "2",
          "5"
        ],
        "correct": 2,
        "reasons": [
          "異なる値の種類数を数えた結果です。",
          "減少した回数だけではありません。",
          "2から5、5から3と、直前の観測値から二度変わっています。",
          "取得した点の総数です。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 55,
        "category": "計装とエクスポーター",
        "prompt": "エラーがまだ一度も発生していない新しいサービスで、既知のエラー種別ごとのカウンターを最初からグラフに0と表示したい。",
        "choices": [
          "起動時に既知のラベル値の組み合わせを0で初期化する",
          "最初のエラーが発生するまで系列を作らない",
          "初回だけ1を加えて系列を作る",
          "収集間隔を短くするだけ"
        ],
        "correct": 0,
        "reasons": [
          "事象が起こる前から系列が存在し、未発生の0を公開できます。",
          "発生前は値が0ではなく系列が存在しない状態です。",
          "実際には起きていない事象を記録してしまいます。",
          "アプリが公開していない系列は取得できません。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 56,
        "category": "計装とエクスポーター",
        "prompt": "入出庫の通信量を同一のメトリクスで方向別に集計する。すべての系列を足しても合計バイト数として意味が通る設計はどれか。",
        "choices": [
          "受信はバイト数、送信は件数を同じ名前で記録する",
          "受信は秒、送信はバイトで記録する",
          "受信だけメガバイト、送信はバイトで保存する",
          "転送バイト数に direction ラベルを付け、受信と送信を分ける"
        ],
        "correct": 3,
        "reasons": [
          "単位が異なり合計に意味がありません。",
          "所要時間と転送量を合算できません。",
          "単位を揃えないと単純合算で正しい総量になりません。",
          "同じ単位、同じ種類の量なので合算しても転送量を表せます。"
        ],
        "reference": "https://prometheus.io/docs/practices/naming/"
      },
      {
        "number": 57,
        "category": "アラートとダッシュボード",
        "prompt": "通知経路の同じ階層に、支店担当と全社当番の順で条件が並ぶ。両方に一致する通知を最初の一致で止めず、次の経路でも評価したい。",
        "choices": [
          "全社当番の経路だけで continue を true にする",
          "支店担当の group_wait を短くする",
          "両方の repeat_interval を揃える",
          "支店担当の経路で continue を true にする"
        ],
        "correct": 3,
        "reasons": [
          "最初の一致で止まると二番目の設定は評価されません。",
          "通知までの待ち時間が変わるだけです。",
          "再通知間隔を揃えても経路の探索方法は変わりません。",
          "一致後も後続の兄弟経路を評価できます。"
        ],
        "reference": "https://prometheus.io/docs/alerting/latest/configuration/"
      },
      {
        "number": 58,
        "category": "アラートとダッシュボード",
        "prompt": "一つの通知グループで初回通知が済んだ後、新しい端末のアラートが同じグループに加わった。グループの変化を次に通知する周期はどれか。",
        "choices": [
          "group_wait",
          "group_interval",
          "repeat_interval",
          "resolve_timeout"
        ],
        "correct": 1,
        "reasons": [
          "新しいグループの初回通知を待つ時間です。",
          "既に通知したグループの変化を次に確認する間隔です。",
          "内容が変わらない場合の再通知に関係します。",
          "終了時刻がないアラートの解消判定に関する設定です。"
        ],
        "reference": "https://prometheus.io/docs/alerting/latest/configuration/"
      },
      {
        "number": 59,
        "category": "アラートとダッシュボード",
        "prompt": "既に発火したアラートが、短いデータ欠落ですぐに解消扱いになることを防ぎたい。条件が最後に成立した後も一定時間だけ発火状態を維持する指定はどれか。",
        "choices": [
          "for",
          "annotations",
          "keep_firing_for",
          "labels"
        ],
        "correct": 2,
        "reasons": [
          "最初に発火するまでの継続時間です。",
          "説明や関連リンクを記載する欄です。",
          "条件が消えた直後も指定時間は発火状態を保てます。",
          "識別や振り分けに用いる情報です。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/"
      },
      {
        "number": 60,
        "category": "アラートとダッシュボード",
        "prompt": "ダッシュボードに「昨日の9時から10時まで、1分間隔で計算した直近5分間の毎秒注文数」を折れ線で示したい。どの問い合わせ方が合うか。",
        "choices": [
          "rate(orders_total[5m]) を開始・終了時刻と1分のステップを指定して範囲クエリで評価する",
          "10時に一度だけ rate(orders_total[5m]) を評価する",
          "累積値 orders_total を1分間隔で表示する",
          "rate(orders_total[1h]) を1分間隔で評価する"
        ],
        "correct": 0,
        "reasons": [
          "各評価時点で過去5分の増加率を求め、時間順に並べられます。",
          "最後の評価時点の結果しか得られません。",
          "累計の推移であり毎秒の注文数にはなりません。",
          "平均を計算する窓が5分ではなく1時間になります。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
      },
      {
        "number": 61,
        "category": "PromQL",
        "prompt": "予測値 remaining_items が支店ごとに -3、0、8 になった。元データを変えず、ダッシュボード上で負の値だけを0に置き換え、全支店を残す式はどれか。",
        "choices": [
          "remaining_items >= 0",
          "abs(remaining_items)",
          "clamp_max(remaining_items, 0)",
          "clamp_min(remaining_items, 0)"
        ],
        "correct": 3,
        "reasons": [
          "条件に合わない系列が消えます。",
          "-3 は3になり0にはなりません。",
          "上限が0になり、8が0になります。",
          "下限を0にするので結果は0、0、8です。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 62,
        "category": "オブザーバビリティの概念",
        "prompt": "印刷サーバーの作業スレッドは最大8本である。処理能力が足りず、仕事が開始待ちになっている状況を最も直接示す組み合わせはどれか。",
        "choices": [
          "8本すべてが稼働し、待ちは常に0件",
          "8本すべてが稼働し、待ち行列が伸び続ける",
          "完了件数の累計が増え続ける",
          "最大数の設定が8本のまま変わらない"
        ],
        "correct": 1,
        "reasons": [
          "稼働率は高くても、仕事の滞留は確認できません。",
          "稼働枠を使い切り、未着手の仕事が積み上がっています。",
          "正常に処理できているときも増加します。",
          "設定値だけでは使用状況は分かりません。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 63,
        "category": "オブザーバビリティの概念",
        "prompt": "図書検索の目標は「対象の検索の95%以上が0.3秒以内に完了」である。1時間で対象が2000件、0.3秒以内が1910件だった。目標に対する判断はどれか。",
        "choices": [
          "95.5%なので達成した",
          "4.5%なので未達だった",
          "90件超過したため必ず未達だった",
          "平均時間が分からないため判定できない"
        ],
        "correct": 0,
        "reasons": [
          "1910を2000で割ると0.955で、目標値以上です。",
          "4.5%は時間を超過した側の割合です。",
          "目標は全件ではなく95%以上です。",
          "指定した時間以内に完了した件数の割合で判定できます。"
        ],
        "reference": "https://prometheus.io/docs/practices/histograms/"
      },
      {
        "number": 64,
        "category": "オブザーバビリティの概念",
        "prompt": "商品検索の利用者側では応答が遅いが、サーバー内で記録した処理時間は短い。利用者側の待ち時間とのずれを継続的に把握するにはどうするか。",
        "choices": [
          "サーバーの処理時間だけをより細かい単位に変える",
          "検索結果の件数だけを記録する",
          "クライアント側でも要求開始から応答までを計測し、サーバー側と比較する",
          "サーバーの稼働日数だけで判断する"
        ],
        "correct": 2,
        "reasons": [
          "測定区間の外にある待ち時間は含まれません。",
          "返却件数は経過時間を表しません。",
          "通信やサーバー到着前の待ちを含む時間と内部処理の違いを調べられます。",
          "長く稼働していても応答が速いとは限りません。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 65,
        "category": "Prometheusの基礎",
        "prompt": "収集対象が自分のメトリクスに job=\"worker\" を付けている。収集設定の job は east で、honor_labels は既定の false とする。ほかに衝突がないとき保存されるラベルはどれか。",
        "choices": [
          "job=\"worker\" だけ",
          "job=\"east\" と exported_job=\"worker\"",
          "job=\"east\" だけ",
          "job=\"worker\" と exported_job=\"east\""
        ],
        "correct": 1,
        "reasons": [
          "公開側を優先するのは honor_labels が true の場合です。",
          "収集側のラベルを使い、衝突した公開側のラベルは名前を変えて保持します。",
          "衝突した値は単に捨てられるわけではありません。",
          "名前を変える側が逆です。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/configuration/"
      },
      {
        "number": 66,
        "category": "Prometheusの基礎",
        "prompt": "ある収集先に sample_limit を1000と設定した。取り込み前のメトリクスのラベル処理を終えても、今回のサンプル数は1001だった。結果はどうなるか。",
        "choices": [
          "先頭の1000件だけが必ず採用される",
          "余った1件だけが次回に回される",
          "収集間隔が自動的に2倍になる",
          "その回の収集全体が失敗として扱われる"
        ],
        "correct": 3,
        "reasons": [
          "件数の上限は切り詰めて保存する指定ではありません。",
          "未処理分を次回へ持ち越す仕組みではありません。",
          "件数制限は収集の頻度を変更しません。",
          "処理後の件数が設定上限を超えると、その収集は失敗になります。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/configuration/"
      },
      {
        "number": 67,
        "category": "Prometheusの基礎",
        "prompt": "ローカルの時系列データに保持期間30日と保持サイズ上限を同時に設定した。容量の条件に先に達する運用で、保持期間をどう見積もるべきか。",
        "choices": [
          "必ず30日分が残る",
          "両方の条件を超えるまで削除されない",
          "30日より短くなる可能性がある",
          "古いデータが自動的に外部へ移される"
        ],
        "correct": 2,
        "reasons": [
          "時間の指定は最低保存期間を保証しません。",
          "二つの条件がそろうのを待つ方式ではありません。",
          "先に成立した条件が効くため、サイズの制限で古いブロックが削除され得ます。",
          "保持の制限だけでは外部保存先は作られません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/storage/"
      },
      {
        "number": 68,
        "category": "Prometheusの基礎",
        "prompt": "各地域の Prometheus には店舗別の詳細を残し、本部の Prometheus には地域別の集計済み系列だけを集めたい。階層型の構成に適した方法はどれか。",
        "choices": [
          "全店舗のすべての指標を本部でも直接取得する",
          "本部から各地域の /federate で必要な系列を選んで取得する",
          "各地域の通知を同じ宛先へ送る",
          "本部の保存期間だけを延ばす"
        ],
        "correct": 1,
        "reasons": [
          "本部に集計済み系列だけを置く要件を満たしません。",
          "地域で記録した集計結果を上位のサーバーに選択的に集められます。",
          "通知先を統一しても本部に時系列は保存されません。",
          "保持する日数を変えても地域からデータは届きません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/federation/"
      },
      {
        "number": 69,
        "category": "PromQL",
        "prompt": "12時ちょうどに room_temp[5m] を評価する。サンプルが11時55分、11時58分、12時ちょうどの3点だけにある。範囲に含まれるのはどれか。",
        "choices": [
          "11時58分と12時",
          "11時55分と11時58分",
          "3点すべて",
          "11時58分だけ"
        ],
        "correct": 0,
        "reasons": [
          "範囲の左端は含まず、評価時刻である右端は含みます。",
          "含める境界が逆です。",
          "開始境界の11時55分は除外されます。",
          "終了境界の12時も含まれます。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
      },
      {
        "number": 70,
        "category": "PromQL",
        "prompt": "稼働予定の店舗を表す expected と、直近で報告のあった店舗だけを表す reported がある。shop ラベルで照合し、予定にあるのに報告のない系列だけを残す式はどれか。",
        "choices": [
          "expected unless on(shop) reported",
          "expected and on(shop) reported",
          "expected or on(shop) reported",
          "reported unless on(shop) expected"
        ],
        "correct": 0,
        "reasons": [
          "左側にあって右側に一致しない系列を残します。",
          "両方にある店舗を残します。",
          "少なくとも片方にある店舗をまとめます。",
          "予定にない報告を探す逆向きの式です。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/operators/"
      },
      {
        "number": 71,
        "category": "PromQL",
        "prompt": "短い負荷の変動をグラフで追うため、カウンター hits_total の直近5分にある最後の2点だけから毎秒の増加率を求めたい。",
        "choices": [
          "rate(hits_total[5m])",
          "idelta(hits_total[5m])",
          "irate(hits_total[5m])",
          "increase(hits_total[5m])"
        ],
        "correct": 2,
        "reasons": [
          "範囲全体に対する平均増加率を求めます。",
          "最後の2点の差であり、毎秒への換算は行いません。",
          "末尾の2点を使い、カウンターのリセットを考慮した毎秒の増加率を返します。",
          "区間全体の増加量を返します。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 72,
        "category": "PromQL",
        "prompt": "機器ごとの測定値が直近15分に一度でも届けば、その機器の系列に値1を返したい。観測値が0でも受信とみなす。どの式が合うか。",
        "choices": [
          "count_over_time(sensor_value[15m])",
          "max_over_time(sensor_value[15m])",
          "absent_over_time(sensor_value[15m])",
          "present_over_time(sensor_value[15m])"
        ],
        "correct": 3,
        "reasons": [
          "受信が複数回なら1より大きくなります。",
          "最大の観測値であり、0だけなら0です。",
          "入力にサンプルがない場合を調べる関数です。",
          "範囲内にサンプルが存在する各系列に1を返します。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 73,
        "category": "PromQL",
        "prompt": "配送時間の秒数を表すゲージ delay_seconds に値2、9、4の3点がある。last_over_time でこの範囲を評価すると何が返るか。",
        "choices": [
          "9",
          "4",
          "3",
          "5"
        ],
        "correct": 1,
        "reasons": [
          "最大値であり、最新の値ではありません。",
          "時間順で最後にある観測値を選びます。",
          "範囲内のサンプル数です。",
          "3点の平均値です。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/operators/"
      },
      {
        "number": 74,
        "category": "計装とエクスポーター",
        "prompt": "社内の注文処理では、失敗した回数しか記録していない。注文量が変動しても失敗率を比較できるようにするには、何を追加するか。",
        "choices": [
          "失敗した要求の最大処理時間",
          "担当サーバーの台数",
          "同じ対象範囲で成功と失敗を含む試行総数",
          "最後に失敗した時刻"
        ],
        "correct": 2,
        "reasons": [
          "失敗時の遅さは分かりますが、試行の総数は分かりません。",
          "一台当たりの失敗数と試行当たりの失敗率は異なります。",
          "同じ期間の失敗数を全試行数で割るための分母が得られます。",
          "新しさは分かっても割合は計算できません。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 75,
        "category": "計装とエクスポーター",
        "prompt": "夜間集計の最終成功からの経過時間を表示したい。アプリ側で毎秒増やす更新処理が止まっても、照会時に正しい経過時間を計算できる設計はどれか。",
        "choices": [
          "成功した時点の Unix 秒をゲージに保存する",
          "成功後の秒数を毎秒1ずつ増やす",
          "集計処理の実行秒数を保存する",
          "成功回数だけを保存する"
        ],
        "correct": 0,
        "reasons": [
          "成功時刻が保持されていれば、照会時に現在時刻との差を求められます。",
          "増加処理が停止すると値が古いままになります。",
          "処理の長さと成功した時刻は異なります。",
          "合計回数から最後の成功時刻は分かりません。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 76,
        "category": "計装とエクスポーター",
        "prompt": "従来型ヒストグラムで、応答時間が0.25秒以下だった件数を補間せずに集計したい。計装時にどのようなバケット境界を用意するか。",
        "choices": [
          "0.2秒と0.3秒だけで0.25秒を挟む",
          "上限が0.24秒の境界までしか設けない",
          "正の無限大の境界だけにする",
          "上限が0.25秒の境界を含める"
        ],
        "correct": 3,
        "reasons": [
          "二つの境界の間でどう分布したかは分かりません。",
          "0.24秒を超えて0.25秒以下の観測を区別できません。",
          "全観測数しか分かりません。",
          "その累積バケットを使えば、しきい値以下の観測を直接数えられます。"
        ],
        "reference": "https://prometheus.io/docs/practices/histograms/"
      },
      {
        "number": 77,
        "category": "計装とエクスポーター",
        "prompt": "短命な集計から Pushgateway に結果を送る際、実行ごとの識別子でグループを増やし続けた。古い実行の結果も収集され続ける原因はどれか。",
        "choices": [
          "送信元の終了と同時に必ず削除される",
          "収集に成功すると必ず一度で消える",
          "グラフの期間が自動で延長される",
          "送信元が終了しても保存済みのグループは自動では消えない"
        ],
        "correct": 3,
        "reasons": [
          "送信元と保存済みメトリクスの寿命は連動しません。",
          "取得は読み取りであり、結果を消費して取り除く方式ではありません。",
          "表示期間はゲートウェイが公開する系列を変更しません。",
          "安定したグループキーの利用や不要なグループの削除管理が必要です。"
        ],
        "reference": "https://prometheus.io/docs/practices/pushing/"
      },
      {
        "number": 78,
        "category": "アラートとダッシュボード",
        "prompt": "Alertmanager の最上位の経路に共通の通知先を指定し、子経路には店舗ごとの条件を設定した。どの子経路にも一致しないアラートは、ほかの抑制条件がなければどこで扱われるか。",
        "choices": [
          "必ず最初の子経路",
          "最上位の経路の共通通知先",
          "すべての子経路",
          "通知先なしとして破棄"
        ],
        "correct": 1,
        "reasons": [
          "先頭でも条件に一致する必要があります。",
          "子に一致しなければ現在の経路で処理されます。",
          "条件に一致しない子には一斉配信されません。",
          "親の経路に通知先があります。"
        ],
        "reference": "https://prometheus.io/docs/alerting/latest/configuration/"
      },
      {
        "number": 79,
        "category": "アラートとダッシュボード",
        "prompt": "アラートルールの条件は成立したが、指定した継続時間にはまだ達していない。Prometheus の ALERTS 系列で、この状態を表す alertstate の値はどれか。",
        "choices": [
          "firing",
          "silenced",
          "pending",
          "resolved"
        ],
        "correct": 2,
        "reasons": [
          "継続条件を満たして発火した段階です。",
          "通知の抑制に関する概念で、ルールの待機状態ではありません。",
          "条件が成立して発火を待っている段階です。",
          "条件が解消された場合を指し、成立中の待機とは異なります。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/"
      },
      {
        "number": 80,
        "category": "アラートとダッシュボード",
        "prompt": "監視基盤の停止で、障害時に通知が届かない事態を検知したい。監視対象から担当者の通知経路までをまとめて点検する考え方はどれか。",
        "choices": [
          "定期的な確認用信号が通知経路を通って届くことを独立した仕組みで確認する",
          "監視サーバー自身の CPU だけを記録する",
          "通知先の設定ファイルが存在するかだけを見る",
          "ダッシュボードの色を変更する"
        ],
        "correct": 0,
        "reasons": [
          "経路の途中で信号が止まれば、外側から未着を検知できます。",
          "そのサーバーが止まると自身の記録だけでは通知できません。",
          "実際に通知が配信されるかまでは分かりません。",
          "経路が動いているかを検査できません。"
        ],
        "reference": "https://prometheus.io/docs/practices/alerting/"
      },
      {
        "number": 81,
        "category": "PromQL",
        "prompt": "未処理の荷物が21個あり、台車1台に10個まで載る。荷物数を示すゲージ parcels から、必要な台車の最小台数を整数で表示する式はどれか。",
        "choices": [
          "ceil(parcels / 10)",
          "floor(parcels / 10)",
          "round(parcels / 10)",
          "parcels % 10"
        ],
        "correct": 0,
        "reasons": [
          "2.1を切り上げると3台です。",
          "切り捨てると2台になり1個残ります。",
          "最も近い整数は2で、全量を載せられません。",
          "余りの1を返し、必要な台数ではありません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 82,
        "category": "オブザーバビリティの概念",
        "prompt": "伝票の取り込みと照合が別々に動く。取り込みは毎分120件、照合は毎分90件で、取り込んだ伝票は必ず一度だけ照合する。この状態が10分続いた場合、未照合の件数はどう変わるか。",
        "choices": [
          "30件増える",
          "900件増える",
          "1200件増える",
          "300件増える"
        ],
        "correct": 3,
        "reasons": [
          "1分間の差しか計算していません。",
          "照合が完了した件数であり、未照合の増加分ではありません。",
          "取り込みの総数から照合済みの件数を引く必要があります。",
          "流入と処理完了の差は毎分30件で、10分では300件増えます。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 83,
        "category": "オブザーバビリティの概念",
        "prompt": "二つの窓口の平均処理時間をまとめる。窓口Aは90件で合計180秒、窓口Bは10件で合計60秒だった。全件の平均処理時間はどれか。",
        "choices": [
          "4秒",
          "2.4秒",
          "2秒",
          "6秒"
        ],
        "correct": 1,
        "reasons": [
          "窓口別平均を単純平均すると件数の違いを反映できません。",
          "合計240秒を100件で割ります。",
          "窓口Aだけの平均です。",
          "窓口Bだけの平均です。"
        ],
        "reference": "https://prometheus.io/docs/practices/histograms/"
      },
      {
        "number": 84,
        "category": "オブザーバビリティの概念",
        "prompt": "帳票を順に処理するキューで、毎分の完了件数は安定しているが、一部の古い帳票が取り残されている疑いがある。待ち時間の長い未処理分を把握するにはどれを見るか。",
        "choices": [
          "直近で完了した帳票の数だけ",
          "最後に追加した帳票のサイズ",
          "未処理で最も古い帳票の投入時刻と現在時刻の差",
          "キューに格納できる最大件数"
        ],
        "correct": 2,
        "reasons": [
          "完了した分だけでは取り残された帳票の古さは分かりません。",
          "データ量は待ち始めた時刻を表しません。",
          "残っている帳票の待ち時間の最大値を直接確認できます。",
          "設定上の容量と個々の待ち時間は別です。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 85,
        "category": "オブザーバビリティの概念",
        "prompt": "商品検索は内部で複数回の再試行を行う。利用者が受け取った最終結果の成功率を知りたい。どの単位で集計するか。",
        "choices": [
          "利用者の要求ごとに最終結果を一度だけ数える",
          "内部の試行ごとに成功と失敗を数える",
          "最後の内部試行に要した時間だけを記録する",
          "再試行がなかった要求だけを分母にする"
        ],
        "correct": 0,
        "reasons": [
          "再試行で成功した場合も、一つの要求に対する成功として扱えます。",
          "内部処理の成功率になり、再試行の多い要求が重くなります。",
          "時間の値から成功した要求の割合は求められません。",
          "再試行後の成功や失敗を含む全体の結果になりません。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 86,
        "category": "Prometheusの基礎",
        "prompt": "Prometheus が予期せず停止した。ローカルでまだ永続ブロックにまとめられていない直近のサンプルを、再起動時に再生するための記録はどれか。",
        "choices": [
          "アラートの通知履歴",
          "サービスディスカバリーの対象一覧",
          "記録ルールの定義ファイル",
          "WAL（先行書き込みログ）"
        ],
        "correct": 3,
        "reasons": [
          "通知結果から元の全サンプルを再構成することはできません。",
          "収集先の情報であり、測定値の履歴ではありません。",
          "計算式を保存しますが、計算に使ったサンプルそのものは含みません。",
          "メモリー上の直近のデータを保護し、再起動時に読み直せます。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/storage/"
      },
      {
        "number": 87,
        "category": "Prometheusの基礎",
        "prompt": "大阪と東京で別々の Prometheus を運用し、外部保存先へ送る系列に送信元の地域を付けたい。既存の系列に region はなく、ローカルの系列自体には追加しない。どの設定が合うか。",
        "choices": [
          "全収集対象の静的ラベルに region を追加する",
          "ルールの評価間隔を地域別に変える",
          "各サーバーの external_labels に region を設定する",
          "通知テンプレートに地域名を書く"
        ],
        "correct": 2,
        "reasons": [
          "収集段階で付くため、ローカルの系列も変わります。",
          "評価頻度を変えても地域のラベルは付きません。",
          "外部システムと通信するときに、既存の同名ラベルがなければ追加されます。",
          "通知文だけが変わり、保存先に送る系列は変わりません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/configuration/"
      },
      {
        "number": 88,
        "category": "Prometheusの基礎",
        "prompt": "本番用の収集間隔が10秒のジョブで、scrape_timeout を15秒にする案が出た。設定の整合性について正しい判断はどれか。",
        "choices": [
          "15秒のまま設定でき、毎回5秒ずつ遅れる",
          "タイムアウトを10秒以下にする必要がある",
          "ルールの評価間隔が15秒なら有効になる",
          "対象が一台なら制限はない"
        ],
        "correct": 1,
        "reasons": [
          "間隔を超す指定が有効であるという前提が誤りです。",
          "取得タイムアウトはそのジョブの収集間隔を超えられません。",
          "比較対象はルール評価ではなく収集間隔です。",
          "対象数にかかわらず間隔との関係を満たす必要があります。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/configuration/"
      },
      {
        "number": 89,
        "category": "Prometheusの基礎",
        "prompt": "同じメトリクス名でほかのラベルも同じ二つのサンプルがある。一方は備考ラベル note がなく、もう一方は note=\"\" である。データモデル上の扱いはどれか。",
        "choices": [
          "空文字のラベルは存在しない場合と同等になる",
          "ラベルの個数が違うので必ず別系列になる",
          "note がない方のサンプルだけが無効になる",
          "空文字は自動的に数値の0になる"
        ],
        "correct": 0,
        "reasons": [
          "この違いだけでは別の時系列を識別できません。",
          "値が空文字の場合には、ラベルがない状態と同じ扱いです。",
          "全系列に note を付ける必要はありません。",
          "ラベル値は文字列で、サンプル値の0には変換されません。"
        ],
        "reference": "https://prometheus.io/docs/concepts/data_model/"
      },
      {
        "number": 90,
        "category": "PromQL",
        "prompt": "複数のサーバーの累積要求数から全体の毎秒増加率を求めたい。個別サーバーの再起動によるカウンターのリセットを見落としにくい順序はどれか。",
        "choices": [
          "カウンターを先に合計して保存し、その合計だけに rate を適用する",
          "全系列の現在値を足して稼働台数で割る",
          "各系列の rate の最大値だけを取る",
          "系列ごとに rate を適用してから sum で合計する"
        ],
        "correct": 3,
        "reasons": [
          "別のサーバーの増加で個別のリセットが隠れることがあります。",
          "各台の平均累積値であり、毎秒の変化ではありません。",
          "最も高い一台の値となり、全体の合計ではありません。",
          "各系列の減少を検出した上で増加率を足せます。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
      },
      {
        "number": 91,
        "category": "PromQL",
        "prompt": "倉庫在庫 stock は region、product、shelf のラベルを持つ。棚だけを集計から外し、今後ほかのラベルが加わってもそのラベルを残す式はどれか。",
        "choices": [
          "sum by (region, product) (stock)",
          "sum by (shelf) (stock)",
          "sum without (shelf) (stock)",
          "sum(stock)"
        ],
        "correct": 2,
        "reasons": [
          "現在の内訳には合いますが、後から追加されたラベルは残りません。",
          "棚だけが集計の軸に残ります。",
          "指定した棚ラベルだけを除き、残りのラベルの組み合わせで合計します。",
          "すべての倉庫と商品をまとめます。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/operators/"
      },
      {
        "number": 92,
        "category": "PromQL",
        "prompt": "配送失敗数 failed と全配送数 total を店舗ごとに割る。ラベルは shop だけで、店舗Aには両方、店舗Bには total だけが存在する。値はすべて正である。failed / total の結果はどうなるか。",
        "choices": [
          "店舗Bの失敗率は自動的に0になる",
          "店舗Aだけが返る",
          "店舗Bの失敗率は自動的に1になる",
          "店舗AとBの合計失敗率が返る"
        ],
        "correct": 1,
        "reasons": [
          "分子の欠落は数値0で補われません。",
          "両側に対応する系列がある店舗だけで演算されます。",
          "対応しない系列には既定の比率が付きません。",
          "店舗をまたぐ集計は指定されていません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/operators/"
      },
      {
        "number": 93,
        "category": "PromQL",
        "prompt": "昨日の障害発生時刻を Unix 秒で記録した。調査画面で評価時刻を動かしても、セレクターの参照時刻をその固定値にしたい。どの修飾子を使うか。",
        "choices": [
          "offset に1日を指定する",
          "範囲を [1d] にする",
          "比較に bool を付ける",
          "@ に記録した時刻を指定する"
        ],
        "correct": 3,
        "reasons": [
          "評価時刻が動くと参照時刻も同じだけ動きます。",
          "過去1日分の範囲であり、特定の時刻への固定ではありません。",
          "比較結果を0か1にする指定で、時刻は変えません。",
          "セレクターを指定したタイムスタンプで評価できます。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
      },
      {
        "number": 94,
        "category": "計装とエクスポーター",
        "prompt": "成功割合を直接表すメトリクスを設計する。成功率が98%のとき、Prometheus の推奨する比率の表し方はどれか。",
        "choices": [
          "success_ratio に 0.98 を記録する",
          "success_ratio に 98 を記録する",
          "success_total に 0.98 を記録する",
          "成功率をラベル名にして値を常に1にする"
        ],
        "correct": 0,
        "reasons": [
          "比率は0から1で記録し、必要なら画面で百分率に変換します。",
          "百分率の数値をそのまま比率として扱うと100倍のずれが生じます。",
          "total は累積量を示す用途で、変動する割合と区別できません。",
          "率が変わるたびに異なる系列となり、数値として比較しにくくなります。"
        ],
        "reference": "https://prometheus.io/docs/practices/naming/"
      },
      {
        "number": 95,
        "category": "計装とエクスポーター",
        "prompt": "一つのサービスで三つの外部処理を呼び出している。処理別の呼び出し回数を集計しやすく、処理が増えても同じ集計式を使える設計はどれか。",
        "choices": [
          "処理名ごとに別のメトリクス名を組み立てる",
          "共通の呼び出しカウンターに処理種別のラベルを付ける",
          "呼び出し総数だけを一つの値にする",
          "呼び出しごとに一意な番号だけをラベルにする"
        ],
        "correct": 1,
        "reasons": [
          "共通の式で処理種別ごとに集計するには名前の解析などが必要になります。",
          "限られた種類の同じ量を一つの名前で記録し、ラベルで分類できます。",
          "処理別の内訳を失います。",
          "処理種別が分からず、系列数も増え続けます。"
        ],
        "reference": "https://prometheus.io/docs/practices/instrumentation/"
      },
      {
        "number": 96,
        "category": "計装とエクスポーター",
        "prompt": "従来型ヒストグラムで応答時間の累積バケットが、0.2秒以下で70件、0.5秒以下で95件、全体で100件だった。0.2秒を超え0.5秒以下だった件数はどれか。",
        "choices": [
          "95件",
          "30件",
          "25件",
          "5件"
        ],
        "correct": 2,
        "reasons": [
          "0.2秒以下の応答も含まれています。",
          "0.5秒を超える5件も含む数です。",
          "95件から短い側の70件を引きます。",
          "0.5秒を超えた件数です。"
        ],
        "reference": "https://prometheus.io/docs/practices/histograms/"
      },
      {
        "number": 97,
        "category": "アラートとダッシュボード",
        "prompt": "初めて障害を検出したとき、関連アラートを少し待って最初の通知にまとめたい。既に発火したルールを変えず、Alertmanager 側で何を調整するか。",
        "choices": [
          "group_interval",
          "repeat_interval",
          "ルールの for",
          "group_wait"
        ],
        "correct": 3,
        "reasons": [
          "最初の通知後にグループ内の変化を確認する間隔です。",
          "内容が変わらない通知を再送する間隔です。",
          "発火する前の条件継続時間であり、通知側の待機ではありません。",
          "新しいグループで初回の通知まで待つ時間です。"
        ],
        "reference": "https://prometheus.io/docs/alerting/latest/configuration/"
      },
      {
        "number": 98,
        "category": "アラートとダッシュボード",
        "prompt": "同じ支店のアラートを一通にまとめた。全件のラベルに同じ branch と severity があるが、instance はそれぞれ異なる。グループ化に使ったのは branch だけである。通知テンプレートで共通の branch と severity をまとめて参照するにはどれを使うか。",
        "choices": [
          "CommonLabels",
          "GroupLabels",
          "CommonAnnotations",
          "Receiver"
        ],
        "correct": 0,
        "reasons": [
          "同じ値で全件に共通するラベルを含みます。",
          "グループ化に使った branch だけが対象です。",
          "ラベルではなく共通の注釈です。",
          "通知の受信先名を表します。"
        ],
        "reference": "https://prometheus.io/docs/alerting/latest/notifications/"
      },
      {
        "number": 99,
        "category": "アラートとダッシュボード",
        "prompt": "アラートルールを公開する前に、人工的な入力系列と指定時刻での期待アラートを照合したい。実際の通知は送らない。何が適切か。",
        "choices": [
          "設定ファイルの構文だけを検査する",
          "通知先の一覧だけを確認する",
          "promtool のルール単体テスト",
          "収集先の稼働状態だけを調べる"
        ],
        "correct": 2,
        "reasons": [
          "正しい構文でも意図した時刻に発火するとは限りません。",
          "条件式や継続時間の動作を検証できません。",
          "入力値と評価時刻、期待するアラートを用意して判定を検証できます。",
          "人工的な系列での期待結果と照合できません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/unit_testing_rules/"
      },
      {
        "number": 100,
        "category": "アラートとダッシュボード",
        "prompt": "アラート式の出力に branch=\"west\" と severity=\"info\" が含まれる。ルールの labels で severity=\"warning\" を明示した。ほかに変更がなければ、発火したアラートのラベルはどうなるか。",
        "choices": [
          "severity は info のまま",
          "branch は west のまま、severity は warning",
          "branch が消えて severity だけが残る",
          "severity が二つの値を同時に持つ"
        ],
        "correct": 1,
        "reasons": [
          "同名の出力ラベルよりルールの指定が優先されます。",
          "同名のラベルはルール側の指定で上書きされ、別のラベルは残ります。",
          "指定していない別のラベルまで削除されません。",
          "同じキーに二つの値は保持されません。"
        ],
        "reference": "https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/"
      }
    ]
  }
};
