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
      }
    ]
  }
};
