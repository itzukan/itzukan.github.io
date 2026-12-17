window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "OpenTelemetry Collector",
        "prompt": "予約アプリが OTLP で送るトレースを OpenTelemetry Collector に取り込み、処理して保存先へ渡したい。Collector のパイプラインでアプリからのデータを最初に受け取る役割はどれか。",
        "choices": [
          "Exporter",
          "Receiver",
          "Processor",
          "Span"
        ],
        "correct": 1,
        "reasons": [
          "処理したデータを外部の送信先に渡します。",
          "入力を受け取り、後続の処理へ渡す構成要素です。",
          "受け取ったデータの加工やまとめ処理などを担います。",
          "トレースに含まれる個々の処理を表すデータで、受信役ではありません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/architecture/"
      },
      {
        "number": 2,
        "category": "オブザーバビリティの基礎",
        "prompt": "予約の確定が遅い。ある一件の要求を受け付けてから、空席照会、決済確認、予約登録のどこで時間がかかったかを呼び出し関係とともに調べたい。",
        "choices": [
          "一日分の予約件数",
          "各サーバーの平均 CPU 使用率",
          "サービスの起動時刻一覧",
          "分散トレース"
        ],
        "correct": 3,
        "reasons": [
          "全体量だけでは個別の処理経路が分かりません。",
          "負荷の傾向は見えますが、一件の呼び出し関係は示しません。",
          "起動後の要求の内訳は記録されていません。",
          "一つの要求に関係する処理を、時間と親子関係を持つスパンとして追えます。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
      },
      {
        "number": 3,
        "category": "オブザーバビリティの基礎",
        "prompt": "倉庫の発送待ち件数を朝から夕方まで定期的に観測し、混雑する時間帯を数値の推移から把握したい。最も直接的なシグナルはどれか。",
        "choices": [
          "メトリクス",
          "一件の発送のトレース",
          "起動時のログ一行",
          "サービス名の属性"
        ],
        "correct": 0,
        "reasons": [
          "実行中に測定した数値を時間の経過に沿って比較できます。",
          "一件の処理経路だけでは全体の待ち件数の推移は分かりません。",
          "その後の件数の変動が記録されません。",
          "どのサービスかは示しますが、待ち件数の測定値ではありません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/metrics/"
      },
      {
        "number": 4,
        "category": "オブザーバビリティの基礎",
        "prompt": "月次処理の失敗を調べている。失敗の発生時刻、重要度、アプリが出した具体的な理由の文章を一つの記録として残したい。何が適しているか。",
        "choices": [
          "失敗回数のカウンター",
          "処理時間のヒストグラム",
          "ログレコード",
          "トレース ID 単独"
        ],
        "correct": 2,
        "reasons": [
          "回数の累計だけでは一件ごとの文章は分かりません。",
          "所要時間の分布を記録するもので、失敗理由の文章は示しません。",
          "時刻や重要度、本文を一緒に持てます。",
          "関連付けに使う識別子であり、理由の文章ではありません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/logs/"
      },
      {
        "number": 5,
        "category": "オブザーバビリティの基礎",
        "prompt": "監視画面では予約失敗率の上昇が分かった。さらに、想定外の原因を調べられるようにするには、オブザーバビリティの観点からどの改善が有効か。",
        "choices": [
          "同じ失敗率を別の色でも表示する",
          "失敗した要求の経路と関連ログをたどれるよう計装する",
          "すべての処理結果を一日の総件数だけに集約する",
          "失敗時の記録だけを除外する"
        ],
        "correct": 1,
        "reasons": [
          "見た目を変えても原因を判断する情報は増えません。",
          "外部に出した観測データを手掛かりに、どの処理で異常が起きたかを掘り下げられます。",
          "失敗した状況や時間帯の違いを追いにくくなります。",
          "調査したい処理の手掛かりを失います。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/observability-primer/"
      },
      {
        "number": 6,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "複数のアプリで使う共通ライブラリにトレース計装を追加する。利用側が送信先や SDK の設定を自由に選べるようにするにはどうするか。",
        "choices": [
          "ライブラリが必ず特定の監視製品の送信先を設定する",
          "関数を呼ぶたびにアプリ全体の SDK を初期化し直す",
          "API を使わずログに固定のトレース ID を書く",
          "ライブラリは OpenTelemetry API を使い、SDK の設定は利用するアプリに任せる"
        ],
        "correct": 3,
        "reasons": [
          "利用するアプリが送信先を選べなくなります。",
          "共通設定の管理を妨げ、不要な初期化も生じます。",
          "異なる要求を正しく区別してスパンを作成できません。",
          "計装の呼び出しと、データを処理して出力する実装を分離できます。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/instrumentation/libraries/"
      },
      {
        "number": 7,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "同じ決済サービスから出るログ、メトリクス、トレースを、共通のサービス名で識別したい。発生元を表すどこに service.name を設定するか。",
        "choices": [
          "各要求のスパン ID",
          "ログの重要度",
          "Resource の属性",
          "ヒストグラムの境界"
        ],
        "correct": 2,
        "reasons": [
          "個々の処理を識別する値であり、サービス名を置く場所ではありません。",
          "出来事の重大さを表します。",
          "テレメトリーを生成する主体の情報を複数のシグナルに関連付けられます。",
          "数値をどの区間に集計するかを指定します。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/resources/"
      },
      {
        "number": 8,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "注文サービスから在庫サービスへ HTTP で処理を依頼する。両方の処理を同じトレースに関連付けるため、送信側と受信側は何を行うか。",
        "choices": [
          "両サービスで同じ名前のルートスパンを独立して開始する",
          "送信側でトレースコンテキストをヘッダーに注入し、受信側で抽出して引き継ぐ",
          "両サービスの時計を合わせるだけにする",
          "全要求で一つのスパン ID を共有する"
        ],
        "correct": 1,
        "reasons": [
          "同じ名前でも別々に開始したトレースは結合されません。",
          "通信をまたいでも呼び出し元の情報を使って後続のスパンを作れます。",
          "時刻の整合だけでは要求同士を関連付けられません。",
          "個別の処理を区別できなくなります。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/context-propagation/"
      },
      {
        "number": 9,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "一つのトレース内で、注文受付の親スパンから配送確認の子スパンを作った。通常の親子関係で ID はどうなるか。",
        "choices": [
          "トレース ID は共通で、スパン ID はそれぞれ異なる",
          "両方の ID が同じになる",
          "トレース ID だけが異なり、スパン ID は同じになる",
          "子スパンはトレース ID を持たない"
        ],
        "correct": 0,
        "reasons": [
          "一連の処理をまとめる ID と、各処理を区別する ID を使い分けます。",
          "親と子が別々の処理であることを表せません。",
          "共有する ID と区別する ID が逆です。",
          "子も同じトレースに属するためトレース ID を持ちます。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
      },
      {
        "number": 10,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "ファイル変換のスパン上に「先頭ページの生成完了」という時点を残したい。開始から終了までの区間を新たに作る必要はない。",
        "choices": [
          "スパンイベントを追加する",
          "サービス名を生成完了に変える",
          "変換の開始時に親スパンを終了する",
          "すべての変換で固定のスパン ID を使う"
        ],
        "correct": 0,
        "reasons": [
          "時刻のある出来事を既存のスパンに記録できます。",
          "発生元の名前を変更しても処理中の時点は示せません。",
          "本来の変換時間を正しく残せません。",
          "識別子を使い回しても出来事の時刻は記録されません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
      },
      {
        "number": 11,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "処理中の注文が始まったら1を加え、終了したら1を引く。現在値を読み取るコールバックを使わず、増減量を同期的に記録する計器はどれか。",
        "choices": [
          "Counter",
          "Histogram",
          "UpDownCounter",
          "ObservableGauge"
        ],
        "correct": 2,
        "reasons": [
          "負の増減量を記録する用途には使えません。",
          "観測した数値の分布を集計する計器です。",
          "正と負の増減量を記録できます。",
          "観測時に現在値を返す方式で、処理の開始と終了で差分を加える方式とは異なります。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/metrics/"
      },
      {
        "number": 12,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "画像処理の所要時間を一件ずつ測り、短い処理と極端に長い処理がどの程度混在するかを分布で見たい。どの計器を選ぶか。",
        "choices": [
          "処理回数だけの Counter",
          "現在の処理中件数を示す UpDownCounter",
          "最後の一件の所要時間だけを返す Gauge",
          "Histogram"
        ],
        "correct": 3,
        "reasons": [
          "件数からは時間のばらつきが分かりません。",
          "同時実行数と所要時間の分布は異なります。",
          "直前の値だけでは過去の分布が残りません。",
          "測定値を分布として集計する用途に向きます。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/metrics/"
      },
      {
        "number": 13,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "要求が始まった時点でトレースを記録するか決める方式を採用した。後から分かる最終結果を理由に「失敗したものを必ず残す」とは言えないのはなぜか。",
        "choices": [
          "失敗したスパンには ID が付かないから",
          "ヘッドサンプリングの判断時には後続の失敗が未確定だから",
          "トレースは数値しか記録できないから",
          "成功した要求しか計装できないから"
        ],
        "correct": 1,
        "reasons": [
          "エラーの有無でスパンの識別子が消えるわけではありません。",
          "最初の判断では、後から生じるエラーを使って選別できません。",
          "属性やイベントなども記録できます。",
          "失敗した処理も計装できます。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/sampling/"
      },
      {
        "number": 14,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "複数言語のサービスが同じ HTTP 情報に別々の属性名を使い、横断集計が難しくなった。計装で属性の名前と意味をそろえるために参照するものはどれか。",
        "choices": [
          "サンプリング率",
          "スパンの開始時刻",
          "Semantic Conventions",
          "送信先のアドレス"
        ],
        "correct": 2,
        "reasons": [
          "保持するデータの割合を変えても名前は統一されません。",
          "時系列の比較には使えますが、属性の命名規則ではありません。",
          "一般的な操作やリソースに対して共通の表現を定めています。",
          "同じ場所に送っても異なる名前が自動的にそろうとは限りません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/semantic-conventions/"
      },
      {
        "number": 15,
        "category": "OpenTelemetry Collector",
        "prompt": "Collector で受け取ったスパンを、送信前にまとめてバッチにしたい。パイプラインのどの役割に処理を置くか。",
        "choices": [
          "Processor",
          "Receiver",
          "Exporter",
          "Resource"
        ],
        "correct": 0,
        "reasons": [
          "受信後、出力前のデータを加工したりまとめたりします。",
          "データをパイプラインへ受け入れる入り口です。",
          "処理されたデータを送信先へ出力する部分です。",
          "発生元に関する情報であり、バッチ処理の実行役ではありません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/architecture/"
      },
      {
        "number": 16,
        "category": "OpenTelemetry Collector",
        "prompt": "Collector で加工済みの同じトレースを、許可された二つの保存先へ送る。両方の送信先に対応する出力コンポーネントは用意済みである。どう構成するか。",
        "choices": [
          "Receiver を二つ定義するだけにする",
          "ログのパイプラインにだけ二つの送信先を指定する",
          "Processor を二つ直列につなぐだけにする",
          "トレースのパイプラインに二つの Exporter を指定する"
        ],
        "correct": 3,
        "reasons": [
          "受け口を増やしても送信先は増えません。",
          "対象のトレースはログ用の経路を通りません。",
          "処理段階を増やしても出力先を指定したことにはなりません。",
          "同じ処理結果を複数の送信先へ渡せます。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/architecture/"
      },
      {
        "number": 17,
        "category": "OpenTelemetry Collector",
        "prompt": "Collector の設定でバッチ処理用の Processor を定義したが、既存のメトリクス経路では使われていない。処理をその経路で有効にするにはどうするか。",
        "choices": [
          "定義のコメントに経路名を書く",
          "送信先アドレスの末尾に処理名を足す",
          "別のトレース経路からだけ参照する",
          "service.pipelines の対象経路の processors に定義した名前を追加する"
        ],
        "correct": 3,
        "reasons": [
          "コメントは実行設定に含まれません。",
          "アドレスを変更しても処理段階は追加されません。",
          "別のシグナルの経路で有効にしてもメトリクスには適用されません。",
          "定義したコンポーネントを使用する経路から参照します。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/configuration/"
      },
      {
        "number": 18,
        "category": "OpenTelemetry Collector",
        "prompt": "一つの Collector で同じ種類の OTLP Exporter を送信先別に二つ定義したい。設定内でそれぞれを識別する名前の付け方はどれか。",
        "choices": [
          "両方とも同一キーの otlp とする",
          "otlp/east と otlp/west",
          "east と west だけを種類として書く",
          "同じキーを使いコメントだけ変える"
        ],
        "correct": 1,
        "reasons": [
          "同じキーでは二つの設定を個別に参照できません。",
          "種類の後ろにスラッシュと異なる名前を付け、同じ種類の構成を区別できます。",
          "OTLP というコンポーネントの種類が指定されていません。",
          "コメントは構成の識別子になりません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/configuration/"
      },
      {
        "number": 19,
        "category": "パイプラインの保守とデバッグ",
        "prompt": "隔離した検証環境で、架空のトレースが Collector の処理を通過しているか確認したい。外部の保存先には送らず、出力内容をローカルで直接確認する方法はどれか。",
        "choices": [
          "本番の保存先へ送り検索する",
          "Collector のプロセスが存在するかだけを見る",
          "テスト用のトレース経路で debug Exporter を使う",
          "サービス名を変更するだけにする"
        ],
        "correct": 2,
        "reasons": [
          "外部送信を行わないという条件に反します。",
          "起動していても目的のデータが通過したかは確認できません。",
          "出力されるデータを Collector のログで確認できます。検証には機密情報を含まないデータを使います。",
          "名前を変えても処理結果の確認にはなりません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/troubleshooting/"
      },
      {
        "number": 20,
        "category": "パイプラインの保守とデバッグ",
        "prompt": "Collector が受信したスパン数と、送信に失敗したスパン数の推移を比較したい。アプリの処理件数と区別して、どのデータを確認するか。",
        "choices": [
          "Collector 自身の内部メトリクス",
          "アプリの売上合計",
          "アプリの一件のトレース ID",
          "設定ファイルの最終更新時刻"
        ],
        "correct": 0,
        "reasons": [
          "受信や送信の成否など、Collector の動作状況を追えます。",
          "業務の集計値からスパンの送信失敗数は分かりません。",
          "個々の関連付けに使う値で、件数の推移は示しません。",
          "設定が変更された時刻だけではデータ処理の成否は判断できません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/internal-telemetry/"
      },
      {
        "number": 21,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "社内の検証用サービスで、機密情報を含まない地域コードを Baggage で後続サービスへ渡した。受信側で値は読めるが、スパンの属性には表示されない。地域コードを属性として記録したい場合、どの対応が適切か。",
        "choices": [
          "すべてのスパンの開始時刻をそろえる",
          "サンプリング率を上げるだけにする",
          "記録を許可した地域コードを読み取り、スパン属性に明示的に追加する",
          "地域コードをスパン ID として使う"
        ],
        "correct": 2,
        "reasons": [
          "時刻は属性への変換に関係しません。",
          "記録対象を増やしても属性は追加されません。",
          "Baggage とスパン属性は別の仕組みです。必要な項目だけを選んで記録します。",
          "個別の処理を識別する ID は地域を記録する欄ではありません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/baggage/"
      },
      {
        "number": 22,
        "category": "OpenTelemetry Collector",
        "prompt": "各ノードで動く複数のアプリが、同じノード上の Collector を共有する。対象ノードを増やすと Collector も一つずつ増える Kubernetes の配置方式はどれか。",
        "choices": [
          "DaemonSet",
          "各アプリの Pod ごとのサイドカー",
          "全体で一つの固定ゲートウェイ",
          "集計時だけ起動する Job"
        ],
        "correct": 0,
        "reasons": [
          "対象ノード単位でエージェントを配置できます。",
          "アプリの Pod ごとに別々のインスタンスが動きます。",
          "一か所への集約で、ノード単位の配置にはなりません。",
          "常時受け取るエージェントになりません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/deployment/agent/"
      },
      {
        "number": 23,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "複数の独立した注文トレースから届いたメッセージを、一つの集計スパンでまとめて処理する。各元スパンとの因果関係を、親を一つに決めずに表すにはどれか。",
        "choices": [
          "全注文に同じスパン ID を付け直す",
          "集計スパンに元スパンへのリンクを複数追加する",
          "集計スパンの開始時刻だけを合わせる",
          "注文数のカウンターだけを増やす"
        ],
        "correct": 1,
        "reasons": [
          "元の処理を識別できなくなります。",
          "Span Links なら異なるトレースを含む複数の関連先を記録できます。",
          "時刻の一致だけではどの処理が関係したか分かりません。",
          "件数には関連先の識別情報がありません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
      },
      {
        "number": 24,
        "category": "OpenTelemetry Collector",
        "prompt": "Collector の同じ経路で、属性を追加する処理と、その属性を使う絞り込みを順に行いたい。実行順を決めるのはどれか。",
        "choices": [
          "設定ファイルの冒頭で各処理を定義した順",
          "処理名のアルファベット順",
          "Exporter の並び順",
          "対象パイプラインの processors に列挙した順"
        ],
        "correct": 3,
        "reasons": [
          "定義だけでは経路上の適用順を指定できません。",
          "名前で自動的に並べ替える仕組みではありません。",
          "送信先の並びは前段の処理順を決めません。",
          "パイプラインに指定した順に処理するため、属性追加を先に置きます。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/architecture/"
      },
      {
        "number": 25,
        "category": "オブザーバビリティの基礎",
        "prompt": "店舗の予約サイトに OpenTelemetry を導入する。半年分のトレースを保存し、後から検索して画面で見たい。導入時に別途決めるべきものはどれか。",
        "choices": [
          "スパン名に付ける年月だけ",
          "Collector の受信ポートだけ",
          "トレース ID の表示順だけ",
          "保存と検索に対応したバックエンドとその保持期間"
        ],
        "correct": 3,
        "reasons": [
          "名前に年月を付けてもデータを保存する機能は増えません。",
          "通信の入り口を選んでも半年分の検索環境は整いません。",
          "識別子の表示方法はデータの保持期間に影響しません。",
          "OpenTelemetry は計装や収集、出力を担い、長期保存と検索の仕組みは利用側が選びます。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/what-is-opentelemetry/"
      },
      {
        "number": 26,
        "category": "オブザーバビリティの基礎",
        "prompt": "自動計装で HTTP 呼び出しは見えるが、アプリ独自の送料計算に何秒かかったか分からない。既存の自動計装を残して計算部分の所要時間を区別したい。",
        "choices": [
          "送料計算の開始と終了に合わせて独自のスパンを作る",
          "HTTP のスパン名を送料計算に変える",
          "アプリの起動時刻だけを記録する",
          "同じトレースを二つの保存先に送る"
        ],
        "correct": 0,
        "reasons": [
          "業務処理の区間をコードで指定すれば、通信処理とは別に時間を記録できます。",
          "名前を変えても測定区間は通信のままです。",
          "個々の計算の開始と終了は分かりません。",
          "出力先を増やしても未計装の区間は追加されません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/instrumentation/"
      },
      {
        "number": 27,
        "category": "オブザーバビリティの基礎",
        "prompt": "同時刻に複数の利用者が注文し、同じサービスから似た警告ログが出た。ある注文の特定のスパンに対応するログを絞り込むには、何を記録しておくとよいか。",
        "choices": [
          "サービス名だけ",
          "その処理のトレース ID とスパン ID",
          "ログの重要度だけ",
          "秒単位の時刻だけ"
        ],
        "correct": 1,
        "reasons": [
          "同じサービスの別の要求も該当します。",
          "同じ一連の要求の中で、どの処理から出たログかを関連付けられます。",
          "同じ警告レベルの記録を区別できません。",
          "同じ秒に並行する別の処理が含まれます。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/logs/"
      },
      {
        "number": 28,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "受付サービスが在庫 API から同期的に応答を待つ。受付側の送信操作と在庫側の受信処理を記録するスパンの種類はどの組み合わせか。",
        "choices": [
          "受付側が SERVER、在庫側が CLIENT",
          "両方とも INTERNAL",
          "受付側が CLIENT、在庫側が SERVER",
          "受付側が PRODUCER、在庫側が CONSUMER"
        ],
        "correct": 2,
        "reasons": [
          "この呼び出しにおける送信側と受信側が逆です。",
          "サービスをまたぐ要求と応答の役割が表現されません。",
          "要求を送る側と受けて処理する側の役割を表します。",
          "メッセージの生成と後続処理を区別する場合の組み合わせです。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
      },
      {
        "number": 29,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "一つのスパンに「配送方法は店頭受取」という分類を持たせたい。処理の途中で起きた出来事ではなく、スパン全体の性質として記録する欄はどれか。",
        "choices": [
          "スパンの終了時刻",
          "親スパン ID",
          "スパン属性",
          "スパンのステータス"
        ],
        "correct": 2,
        "reasons": [
          "処理が終わった時点を表す欄です。",
          "呼び出し関係を示す識別子です。",
          "処理を説明するキーと値を持たせられます。",
          "処理の成否を表し、配送方法の分類には向きません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
      },
      {
        "number": 30,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "アプリ内でメトリクスの計装を始める。MeterProvider から取得し、Counter や Histogram の作成に使うものはどれか。",
        "choices": [
          "Tracer",
          "SpanContext",
          "Resource",
          "Meter"
        ],
        "correct": 3,
        "reasons": [
          "トレースのスパンを作るために使います。",
          "スパンの識別情報などを伝えます。",
          "データの発生元を記述します。",
          "計測用の各種計器を作成する窓口です。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/metrics/"
      },
      {
        "number": 31,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "外部ライブラリが現在の接続数を返す関数を提供している。接続の開始や終了には割り込めないため、収集時にその関数を呼び、その時点の値を報告したい。",
        "choices": [
          "ObservableGauge",
          "同期 Counter に現在値を毎回加算する",
          "同期 UpDownCounter に現在値を毎回加算する",
          "要求時間の Histogram"
        ],
        "correct": 0,
        "reasons": [
          "コールバックを通して現在の値を観測できます。",
          "同じ接続が残るたびに繰り返し足してしまいます。",
          "現在値をそのまま増減量として扱うと累積してしまいます。",
          "接続数の現在値と処理時間の分布は別の情報です。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/metrics/"
      },
      {
        "number": 32,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "処理が終わるまで分からない合計時間やエラーの有無でトレースの採否を判断したい。判断に必要なスパンは収集できている。どの方式が適しているか。",
        "choices": [
          "ルートスパン開始時の固定確率サンプリング",
          "テールサンプリング",
          "送信先のラウンドロビン振り分け",
          "計装コードを取り除く"
        ],
        "correct": 1,
        "reasons": [
          "開始時点では最終的な所要時間を評価できません。",
          "処理の結果を見てから選べますが、判断までのデータ保持が必要です。",
          "送信先を分けるだけでは処理結果による選別になりません。",
          "判断に必要なスパン自体が得られなくなります。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/sampling/"
      },
      {
        "number": 33,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "同じアプリの中で二つの計装ライブラリがスパンを生成している。どのライブラリのどのバージョンが生成したかを表す仕組みはどれか。",
        "choices": [
          "サービスのインスタンス ID",
          "Instrumentation Scope",
          "トレース ID",
          "スパンの所要時間"
        ],
        "correct": 1,
        "reasons": [
          "アプリの実行個体を識別しても、内部の計装ライブラリは区別できません。",
          "計装を行うコードの名前やバージョンを識別できます。",
          "一連の処理を識別するための値です。",
          "生成元のライブラリの情報は含まれません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/instrumentation-scope/"
      },
      {
        "number": 34,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "複数の言語で予約処理のトレースを実装する。TracerProvider から取得し、個々の処理を表すスパンを開始する API の役割はどれか。",
        "choices": [
          "Tracer",
          "Meter",
          "SpanExporter",
          "Propagator"
        ],
        "correct": 0,
        "reasons": [
          "アプリがスパンを作成するためのインターフェースです。",
          "メトリクスの計器を作成します。",
          "記録されたスパンを出力する役割です。",
          "通信をまたぐコンテキストの注入や抽出を担います。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
      },
      {
        "number": 35,
        "category": "OpenTelemetry Collector",
        "prompt": "各アプリが共通の送信先にテレメトリーを送り、集約した場所で変換して保存先へ転送する。各ホストへの配置を必須にせず、独立した Collector 群を運用する方式はどれか。",
        "choices": [
          "アプリごとのサイドカーだけで直接保存先へ送る方式",
          "各ホストのエージェントから個別に保存先へ直送する方式",
          "アプリからバックエンドへ直接送る方式",
          "ゲートウェイ方式"
        ],
        "correct": 3,
        "reasons": [
          "各アプリに隣接する構成で、共通の集約層がありません。",
          "ホストごとに処理が分かれ、独立した集約層を通りません。",
          "共通の Collector で変換する要件を満たしません。",
          "複数の送信元から独立した Collector のサービスへ集約できます。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/deployment/gateway/"
      },
      {
        "number": 36,
        "category": "OpenTelemetry Collector",
        "prompt": "Collector の稼働確認用に、使用中の配布版が対応する health_check 拡張を定義した。どこでこの拡張を有効にするか。",
        "choices": [
          "メトリクス経路の processors",
          "トレース経路の exporters",
          "service.extensions",
          "ログ経路の receivers"
        ],
        "correct": 2,
        "reasons": [
          "テレメトリーの処理段階であり、拡張の有効化欄ではありません。",
          "トレースの送信先を指定する欄です。",
          "拡張の定義をサービスから参照して有効にします。",
          "ログを取り込む受け口を選ぶ欄です。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/configuration/"
      },
      {
        "number": 37,
        "category": "OpenTelemetry Collector",
        "prompt": "同じ Collector がトレースとメトリクスを受信する。トレースだけ加工し、メトリクスは加工せずに送るにはどうするか。",
        "choices": [
          "一つのトレース経路に両方の種類を混ぜる",
          "両方の経路に同じ全件加工処理を置く",
          "シグナル別に経路を分け、トレース経路だけに加工用 Processor を置く",
          "メトリクスの受信を無効にする"
        ],
        "correct": 2,
        "reasons": [
          "各パイプラインが扱うシグナルの種類は一つです。",
          "加工しないはずのメトリクスにも適用されます。",
          "経路ごとに対象シグナルと処理段階を指定できます。",
          "加工せずに送るべきデータまで届きません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/architecture/"
      },
      {
        "number": 38,
        "category": "OpenTelemetry Collector",
        "prompt": "テールサンプリングを行う Collector を複数台に増やす。同じトレースのスパンを別々の台に送ると判断に必要な情報が分散する。適した振り分けの基準はどれか。",
        "choices": [
          "スパン ID",
          "到着した時刻の秒数",
          "スパンごとに独立した乱数",
          "トレース ID"
        ],
        "correct": 3,
        "reasons": [
          "同じトレースでもスパンごとに ID が異なります。",
          "秒をまたぐ処理のスパンが分散します。",
          "関連するスパンが同じ受け手に届く保証がありません。",
          "同じトレースのスパンを同じ判断先に集められます。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/scaling/"
      },
      {
        "number": 39,
        "category": "パイプラインの保守とデバッグ",
        "prompt": "Collector の受信件数は通常どおりだが、送信キューが増え、送信失敗も続く。最初に確認する内容はどれか。",
        "choices": [
          "アプリのスパン名の文字数だけ",
          "Exporter のエラー記録と送信先の受け入れ状況",
          "ダッシュボードの表示期間だけ",
          "受信件数だけを再確認し正常と判断する"
        ],
        "correct": 1,
        "reasons": [
          "キューの増加と送信失敗の理由を直接確認できません。",
          "受信後の送信段階で滞っている可能性があり、宛先の応答などが手掛かりになります。",
          "表示期間を変えるだけでは送信失敗の原因を特定できません。",
          "受信に成功しても保存先まで届いたとは限りません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/troubleshooting/"
      },
      {
        "number": 40,
        "category": "パイプラインの保守とデバッグ",
        "prompt": "同じ HTTP 要求がサービス境界で二つの独立したトレースに分かれた。両側とも W3C Trace Context を使う想定である。検証用の要求で最初に照合する箇所はどれか。",
        "choices": [
          "送信側が注入した traceparent と、受信側が取り出したトレース ID",
          "二つのサービスの表示名が同じか",
          "両側で記録した処理時間が等しいか",
          "メトリクスの集計周期が同じか"
        ],
        "correct": 0,
        "reasons": [
          "伝搬情報が境界で失われたか、受信側で引き継げたかを切り分けられます。",
          "異なるサービス名でも一つのトレースにできます。",
          "通信などが含まれるため時間が異なっても正常です。",
          "数値の集計間隔はトレースの親子関係を決めません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/context-propagation/"
      },
      {
        "number": 41,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "短時間の処理が終わると実行環境が一時停止される。再利用する TracerProvider は終了させず、すでに終了したスパンの保留中の出力を、停止前にできるだけ進めたい。どの操作が適切か。",
        "choices": [
          "ForceFlush",
          "Shutdown",
          "新しいルートスパンの開始",
          "サービス名の変更"
        ],
        "correct": 0,
        "reasons": [
          "保留中の処理を速やかに進めるよう要求します。タイムアウトや送信失敗はあり得ます。",
          "プロバイダーの終了処理なので、再利用する前提に合いません。",
          "新しい計測区間を作っても、既存の送信待ちを解消する要求にはなりません。",
          "発生元の識別に使う設定で、送信を促す処理ではありません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/sdk/"
      },
      {
        "number": 42,
        "category": "オブザーバビリティの基礎",
        "prompt": "座席予約の品質目標を「対象の予約要求の99%以上が成功すること」と決めた。目標の達成度を測る SLI として最も直接的な値はどれか。",
        "choices": [
          "目標として決めた99%",
          "サーバーの台数",
          "担当者の人数",
          "対象期間に成功した予約要求の割合"
        ],
        "correct": 3,
        "reasons": [
          "これは目指す水準で、実際に測った値とは異なります。",
          "台数から予約の成否は判断できません。",
          "運営体制の規模であり、利用者が得た結果は示しません。",
          "実際に利用者の要求が成功した割合を目標値と比較できます。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/observability-primer/"
      },
      {
        "number": 43,
        "category": "オブザーバビリティの基礎",
        "prompt": "通販の注文処理のトレースで、受付スパンから在庫確認と配送見積もりの二つの子スパンが同時に開始された。二つとも同じ時刻に始まり、それぞれ200ミリ秒と300ミリ秒で終了した。両方の開始から最後の終了までの経過時間はどれか。",
        "choices": [
          "500ミリ秒",
          "300ミリ秒",
          "250ミリ秒",
          "100ミリ秒"
        ],
        "correct": 1,
        "reasons": [
          "二つを順番に実行した場合の合計です。",
          "同時に始まったので、長い方が終わった時点で両方が完了します。",
          "各処理時間の平均は経過時間とは異なります。",
          "二つの終了時刻の差だけを計算しています。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
      },
      {
        "number": 44,
        "category": "オブザーバビリティの基礎",
        "prompt": "商品番号だけが異なる /items/123 と /items/456 を同じ経路として観測したい。フレームワークが一致したテンプレート /items/{id} を提供する場合、http.route には何を入れるか。",
        "choices": [
          "毎回の実際のパス",
          "商品番号だけ",
          "/items/{id}",
          "HTTP の応答コード"
        ],
        "correct": 2,
        "reasons": [
          "番号ごとに異なる値になり、経路の種類を表せません。",
          "経路の構造が失われ、番号の数だけ値が増えます。",
          "一致した経路のテンプレートを使えば、商品番号ごとに値が増えるのを防げます。",
          "処理結果を表す値で、経路ではありません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/semconv/registry/attributes/http/"
      },
      {
        "number": 45,
        "category": "オブザーバビリティの基礎",
        "prompt": "ソースコードを変更できない既存アプリで、対応済みの HTTP ライブラリの呼び出しをまず観測したい。実行環境へのエージェント導入と再起動は可能である。",
        "choices": [
          "対応言語のゼロコード計装を導入する",
          "業務関数の中に手作業でスパンを追加する",
          "未計装のまま Collector の出力先だけを増やす",
          "ログの保存期間だけを延ばす"
        ],
        "correct": 0,
        "reasons": [
          "対応ライブラリを自動で計装できます。独自の業務処理まで自動で記録されるとは限りません。",
          "ソースコードの変更が必要です。",
          "アプリ側で生成されていない呼び出し情報は増えません。",
          "既存ログの保管期間を変えても HTTP の計装は追加されません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/instrumentation/zero-code/"
      },
      {
        "number": 46,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "店舗端末で10時に発生したログを収集システムが10時3分に初めて観測した。時計は同期済みで、元の発生時刻も分かる。ログデータモデルの時刻の対応はどれか。",
        "choices": [
          "Timestamp は10時3分、ObservedTimestamp は10時",
          "両方とも10時3分",
          "両方とも10時",
          "Timestamp は10時、ObservedTimestamp は10時3分"
        ],
        "correct": 3,
        "reasons": [
          "二つの時刻の役割が逆です。",
          "既知の発生時刻を失います。",
          "収集側が遅れて観測した情報を表現できません。",
          "出来事が発生した時刻と、収集側が観測した時刻を区別します。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/logs/data-model/"
      },
      {
        "number": 47,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "二つのシステムが警告を WARN と WARNING という別の文字列で出す。元の表記を残しつつ共通の尺度で重大さを比較したい。",
        "choices": [
          "SeverityNumber に元の文字列を入れる",
          "TraceId に警告の文字列を入れる",
          "SeverityText に元の文字列、SeverityNumber に対応する共通の数値を入れる",
          "ObservedTimestamp の値を重大さに応じて変える"
        ],
        "correct": 2,
        "reasons": [
          "SeverityNumber は数値を格納する欄です。",
          "トレースとの関連を表す識別子であり、重要度を表しません。",
          "元の表現と正規化した重要度を同時に保持できます。",
          "観測時刻の意味が失われ、重大さの比較にも使えません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/logs/data-model/"
      },
      {
        "number": 48,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "診断用の属性を計算する処理が重い。現在のスパンが属性などを記録しない場合は計算を省きたい。計算直前に確認する API はどれか。",
        "choices": [
          "スパン名の文字数",
          "IsRecording",
          "トレース ID が存在するかだけ",
          "サービスのバージョン"
        ],
        "correct": 1,
        "reasons": [
          "名前の長さと記録状態に対応関係はありません。",
          "スパンが情報を記録しているか確認し、不要な属性の計算を避けられます。",
          "記録しないスパンでも有効なコンテキストを持つ場合があります。",
          "配布版の情報だけでは個別のスパンの記録状態を判断できません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/api/"
      },
      {
        "number": 49,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "終了したスパンを一件ずつ直ちに Exporter に渡す処理を、複数件まとめて渡す方式に切り替えたい。トレース SDK のどの構成要素を使うか。",
        "choices": [
          "BatchSpanProcessor",
          "SimpleSpanProcessor",
          "Sampler",
          "ID Generator"
        ],
        "correct": 0,
        "reasons": [
          "終了したスパンをキューに入れ、件数や時間などに応じてまとめて渡します。",
          "終了したスパンを個別に渡す方式です。",
          "どのスパンを記録するかを判断し、送信単位は決めません。",
          "識別子を生成する役割です。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/sdk/"
      },
      {
        "number": 50,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "親スパンがある通常の呼び出しでは親のサンプリング判断に従い、親のない要求だけ別の確率で選びたい。SDK のどの構成が適切か。",
        "choices": [
          "すべてに AlwaysOn を指定する",
          "すべてに AlwaysOff を指定する",
          "親を見ずに各スパンで独立に抽選する",
          "ParentBased にルート用の比率サンプラーを指定する"
        ],
        "correct": 3,
        "reasons": [
          "親が選ばれていない場合も記録対象とします。",
          "親が選ばれている場合も記録しません。",
          "親子の採否が一致するとは限りません。",
          "既定の親ありの判断を利用し、ルートの判断を委ねられます。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/sdk/"
      },
      {
        "number": 51,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "共通ライブラリが記録するメトリクスに、支店と端末の属性がある。呼び出し側のコードを変えずに、SDK で集計に残す属性を支店だけにしたい。",
        "choices": [
          "トレースのサンプリング率を下げる",
          "ログの重要度を変更する",
          "対象の計器に一致する View で属性キーを選ぶ",
          "サービス名だけを変更する"
        ],
        "correct": 2,
        "reasons": [
          "スパンの採否とメトリクスの集計キーは別です。",
          "ログの分類はメトリクスの属性を変更しません。",
          "メトリクスの出力ストリームに残す属性を SDK で指定できます。",
          "発生元の名前を変えても端末属性は残ります。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/metrics/sdk/"
      },
      {
        "number": 52,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "起動時に0だった累積カウンターが、10時に120、10時5分に155になった。リセットも欠測もない。10時から10時5分のデルタとして出力する値はどれか。",
        "choices": [
          "155",
          "35",
          "120",
          "7"
        ],
        "correct": 1,
        "reasons": [
          "起動時からの累積値です。",
          "区間内の増加分なので155から120を引きます。",
          "区間の開始時にあった累積値です。",
          "1分当たりの平均増加量であり、区間の増加量そのものではありません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/metrics/data-model/"
      },
      {
        "number": 53,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "応答時間の分布で極端に遅い一件を見つけた。対応するトレースが保存されている場合に、観測値の例からトレースへ移る手掛かりを持たせたい。",
        "choices": [
          "全要求の ID を通常の集計属性に追加する",
          "計器の単位を秒からミリ秒にする",
          "合計値だけを保存する",
          "トレース ID などを持つ Exemplar を記録する"
        ],
        "correct": 3,
        "reasons": [
          "要求ごとに系列が分かれ、少数の観測例を添える目的に合いません。",
          "表示する数値の尺度を変えても関連先は分かりません。",
          "個々の観測に対応するトレースの情報が残りません。",
          "集計に含まれる個別の観測例を関連する処理に結び付けられます。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/metrics/data-model/"
      },
      {
        "number": 54,
        "category": "OpenTelemetry Collector",
        "prompt": "検証環境と本番環境で同じ Collector 設定ファイルを使い、送信先のホスト名だけ環境変数 BACKEND_HOST から読みたい。設定値として使う参照表記はどれか。",
        "choices": [
          "${env:BACKEND_HOST}",
          "BACKEND_HOST という通常の文字列",
          "# BACKEND_HOST",
          "service.name"
        ],
        "correct": 0,
        "reasons": [
          "env プロバイダーを使って環境変数の値を展開する表記です。",
          "文字列のままでは環境変数を参照する指定になりません。",
          "YAML のコメントとして扱われます。",
          "テレメトリーの発生元を識別する属性名です。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/configuration/"
      },
      {
        "number": 55,
        "category": "OpenTelemetry Collector",
        "prompt": "Collector の受信、処理、出力で異なる担当者が設定を管理する。一つの Collector プロセスで複数の設定ファイルを統合して読み込む方法はどれか。",
        "choices": [
          "同じフォルダーに置くだけですべての YAML を自動で統合させる",
          "起動時に複数の設定元をそれぞれ --config で指定する",
          "ファイルごとに別々の Collector プロセスを起動する",
          "ファイル名を Exporter の名前にする"
        ],
        "correct": 1,
        "reasons": [
          "読み込む設定元を指定する必要があります。",
          "Collector は複数の設定元を読み、一つの構成に統合できます。",
          "一つのプロセスの構成に統合する要件を満たしません。",
          "コンポーネントの識別名は設定ファイルの読み込み指定ではありません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/configuration/"
      },
      {
        "number": 56,
        "category": "OpenTelemetry Collector",
        "prompt": "一時的に保存先へ接続できない間、送信を待っているデータがある。Collector の再起動後にも待機データを保持したい。永続ディスクが使える場合の改善はどれか。",
        "choices": [
          "メモリー上のキューだけを大きくする",
          "再試行の間隔だけを短くする",
          "対応する送信キューで file_storage を使い、永続領域を指定する",
          "送信先の名前だけを短くする"
        ],
        "correct": 2,
        "reasons": [
          "再起動するとメモリー上の内容は失われます。",
          "再試行の頻度を変えてもデータは永続化されません。",
          "ディスクに記録すればプロセス再起動後にも再送できる可能性があります。容量管理も必要です。",
          "待機データの保存場所は変わりません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/resiliency/"
      },
      {
        "number": 57,
        "category": "OpenTelemetry Collector",
        "prompt": "保存先の一時的な停止中に送信を再試行している。流入が続く一方、送信キューの容量も再試行期間も有限である。運用上、どの見込みが適切か。",
        "choices": [
          "再試行を有効にすれば必ず全件届く",
          "保存先が停止すると受信済みデータは直ちにすべて消える",
          "流入が増えるとキューの容量も必ず自動拡張される",
          "停止が長引くと未送信データが失われ得る"
        ],
        "correct": 3,
        "reasons": [
          "有限の保持条件があるため、無条件の配信保証はありません。",
          "キューと再試行で一時的な停止を吸収できる場合があります。",
          "設定された上限を超えて無制限に拡張される想定はできません。",
          "キューの満杯や再試行期限切れに備え、容量と失敗状況を監視します。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/resiliency/"
      },
      {
        "number": 58,
        "category": "OpenTelemetry Collector",
        "prompt": "同じ Receiver を二つのパイプラインで共有している。片方の同期的な処理が長時間戻らなくなった。もう片方の受信にも遅れが出る理由はどれか。",
        "choices": [
          "共有 Receiver からの同期的な引き渡しが一方で止まり得るため",
          "異なる経路では同じ Receiver を参照できないため",
          "別の経路では必ず別プロセスが起動するため",
          "すべての経路に同じ Exporter が必須だから"
        ],
        "correct": 0,
        "reasons": [
          "パイプラインが別でも、共有する受信処理を通じて待ちが伝わる場合があります。",
          "一つの Receiver を複数の経路で参照できます。",
          "一つの Collector 内で複数の経路を構成できます。",
          "送信先は経路ごとに選べます。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/architecture/"
      },
      {
        "number": 59,
        "category": "パイプラインの保守とデバッグ",
        "prompt": "アプリは OTLP/HTTP でトレースを送っている。テスト環境の Collector は OTLP/gRPC だけを有効にしており、接続先ホストには到達できる。最初に見直す組み合わせはどれか。",
        "choices": [
          "スパンの表示色と画面の並び順",
          "アプリのバージョン属性とサービス名",
          "送信側と受信側のプロトコル、および対応するエンドポイント",
          "保存済みトレースの保持期間と件数"
        ],
        "correct": 2,
        "reasons": [
          "表示を調整しても通信方式の違いは解消されません。",
          "識別情報が正しくても、受信側が未対応の方式では通信できません。",
          "同じ OTLP でも通信方式と受け口が合っている必要があります。",
          "受信より後の設定なので、受け口の不一致を解消できません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/troubleshooting/"
      },
      {
        "number": 60,
        "category": "パイプラインの保守とデバッグ",
        "prompt": "架空のログを使った検証で、受信直後の確認経路には全件届くが、フィルターを通る経路では警告ログだけが消える。両方とも同じ受信元を使う。次にどこを比較するか。",
        "choices": [
          "送信元が起動しているかだけを調べる",
          "フィルターの除外条件と、その前後の警告ログの有無",
          "全ログの保持期間だけを延ばす",
          "テストの実行回数だけを増やす"
        ],
        "correct": 1,
        "reasons": [
          "受信直後には警告も届いており、経路間の差を説明できません。",
          "特定の処理段階で条件に一致した記録が除かれていないかを切り分けられます。",
          "経路の途中で除外された記録は保存期間を変えても戻りません。",
          "比較箇所を増やさなければ、どこで消えたかを特定できません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/troubleshooting/"
      },
      {
        "number": 61,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "並行して動く子スパンがまだ処理中に、親スパン側で End を呼んだ。子スパンの終了処理について正しい説明はどれか。",
        "choices": [
          "親の End で全子スパンも終了する",
          "子スパンには親と同じ終了時刻が必ず入る",
          "すべての子スパンが終了するまで親の End が待機する",
          "子スパンは自身の処理が終わったときに個別に終了する"
        ],
        "correct": 3,
        "reasons": [
          "親の終了は子の終了操作を兼ねません。",
          "子の終了時刻は独立しており、親より遅くなり得ます。",
          "親スパンの終了は子の完了を待ち合わせる仕組みではありません。",
          "親子関係と終了の管理は別で、各スパンの担当が終了処理を行います。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/api/"
      },
      {
        "number": 62,
        "category": "オブザーバビリティの基礎",
        "prompt": "同じ在庫サービスの複製が同時に3台動いている。論理的なサービス名を共通にしたまま、どの実行個体が遅いかを区別する標準属性はどれか。",
        "choices": [
          "service.version",
          "service.instance.id",
          "service.name",
          "service.namespace"
        ],
        "correct": 1,
        "reasons": [
          "同じ版を使う3台の区別にはなりません。",
          "同一サービスで並行して動く個々のインスタンスを識別できます。",
          "複製間で共有する論理的な名前です。",
          "サービス群の名前を区別するための属性で、個体の識別子ではありません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/semconv/resource/service/"
      },
      {
        "number": 63,
        "category": "オブザーバビリティの基礎",
        "prompt": "同じ版の受注サービスを検証環境と本番環境に配置した。サービス名と版を共通にしたまま、データを環境別に分類する標準属性はどれか。",
        "choices": [
          "deployment.environment.name",
          "service.version",
          "service.name",
          "http.request.method"
        ],
        "correct": 0,
        "reasons": [
          "デプロイした環境を production や staging などの名前で表せます。",
          "ソフトウェアの版が同じなら区別できません。",
          "同じ論理サービスの名前を維持する要件に合いません。",
          "HTTP の操作種別であり、配置環境は示しません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/semconv/resource/deployment-environment/"
      },
      {
        "number": 64,
        "category": "オブザーバビリティの基礎",
        "prompt": "独立した1万件のトレースを、それぞれ等しい10%の確率で無作為に抽出する。残る件数について最も適切な見込みはどれか。",
        "choices": [
          "必ず1000件ちょうどになる",
          "遅い順に1000件が選ばれる",
          "期待値は1000件で、実際の件数は変動する",
          "必ず10件に1件の順番で選ばれる"
        ],
        "correct": 2,
        "reasons": [
          "確率による抽出は固定件数の割り当てではありません。",
          "所要時間に基づいて選ぶ条件はありません。",
          "1万件に0.1を掛けた値が期待値です。抽出のたびに同じ件数になる保証はありません。",
          "無作為抽出では特定の順番は保証されません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/sampling/"
      },
      {
        "number": 65,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "決済照会のスパンを開始した。計装コードがステータスを明示的に設定しておらず、自動設定もない。初期状態のステータスコードはどれか。",
        "choices": [
          "Ok",
          "Unset",
          "Error",
          "CLIENT"
        ],
        "correct": 1,
        "reasons": [
          "明示的に成功を示す値で、初期値ではありません。",
          "初期値で、正常と明示する Ok とは区別されます。",
          "失敗と判定された場合に使う値です。",
          "呼び出し側を表すスパンの種類です。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/api/"
      },
      {
        "number": 66,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "一つのスパンで配送方法が仮決定から確定へ変わった。同じ属性キーに仮の値、次に確定値を設定した。上限による破棄がなく、両方とも終了前なら属性はどうなるか。",
        "choices": [
          "仮の値だけが残る",
          "履歴が自動で二つのイベントになる",
          "スパンが二つに分かれる",
          "最後の確定値が残る"
        ],
        "correct": 3,
        "reasons": [
          "最初に設定した値が固定されるわけではありません。",
          "変更履歴として残すにはイベントなどを別に記録します。",
          "属性の更新だけでは新しいスパンは始まりません。",
          "同じキーへの再設定は以前の値を上書きします。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/api/"
      },
      {
        "number": 67,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "トレース SDK のサンプラーが RECORD_ONLY を返した。記録の有無とサンプリング済みフラグの組み合わせはどれか。",
        "choices": [
          "記録せずフラグも立てない",
          "記録してフラグも立てる",
          "記録するが Sampled フラグは立てない",
          "記録せずフラグだけ立てる"
        ],
        "correct": 2,
        "reasons": [
          "これは DROP に対応します。",
          "これは RECORD_AND_SAMPLE に対応します。",
          "スパンに情報を記録する判断と、サンプリング済みの印は区別されます。",
          "RECORD_ONLY は記録を有効にします。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/sdk/"
      },
      {
        "number": 68,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "集計処理のスパンを作る。担当部署の属性をヘッドサンプラーの判断材料に使いたい。属性値が開始時に分かっている場合、いつ渡すか。",
        "choices": [
          "開始直後に属性を後付けする",
          "スパンの作成時に初期属性として渡す",
          "スパン終了の直前にイベントとして加える",
          "送信時に Collector で属性を足す"
        ],
        "correct": 1,
        "reasons": [
          "そのスパンの開始時の判断は既に済んでいます。",
          "作成時に行うサンプリングの判断に利用できます。",
          "開始時の判断には間に合いません。",
          "SDK の開始時の判断よりも後の段階です。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/sdk/"
      },
      {
        "number": 69,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "一つの処理から二つの並行処理を始める。一方だけに追加情報を持たせ、元の Context をもう一方で引き続き使いたい。OpenTelemetry の Context の性質に沿う方法はどれか。",
        "choices": [
          "値を設定して得た新しい Context を一方にだけ渡す",
          "元の Context の中身を直接書き換える",
          "両方に追加後の Context を渡す",
          "プロセス全体の共通設定に値を追加する"
        ],
        "correct": 0,
        "reasons": [
          "Context は不変で、値の追加から新しい Context が得られます。",
          "元の内容をその場で変更する前提が不変性に反します。",
          "もう一方にも新しい値が見える構成になります。",
          "対象の処理だけに値を限定できません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/context/"
      },
      {
        "number": 70,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "外部機器の読み取り関数が、起動後の累積通過人数を返す。数値は再起動まで減らず、収集のたびに関数から絶対値を読み取る。単調増加する合計として記録する計器はどれか。",
        "choices": [
          "ObservableCounter",
          "同期 Counter に毎回累積値を加える",
          "Histogram に累積値を記録する",
          "ObservableGauge"
        ],
        "correct": 0,
        "reasons": [
          "コールバックで累積値を観測し、単調増加する合計として扱います。",
          "過去の通過分を繰り返し加算してしまいます。",
          "読み取った値の分布になり、通過人数の合計を表しません。",
          "現在値は取得できますが、単調増加する合計という性質を示しません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/metrics/api/"
      },
      {
        "number": 71,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "メトリクス SDK 内で一定間隔ごとに集計結果を収集し、プッシュ型の Exporter へ渡したい。どれがこの定期収集を担当するか。",
        "choices": [
          "Meter",
          "View",
          "PeriodicExportingMetricReader",
          "BatchSpanProcessor"
        ],
        "correct": 2,
        "reasons": [
          "計器を作る窓口で、定期収集を実行する役割ではありません。",
          "どの集計方法や属性を使うかを調整します。",
          "設定した間隔でメトリクスを収集して出力処理へ渡します。",
          "トレースのスパンをまとめる処理です。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/metrics/sdk/"
      },
      {
        "number": 72,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "在庫調整のログの主要な内容が、品目と変更数を持つ構造化されたオブジェクトである。文字列に変換せず、主たるログ本文として格納する標準フィールドはどれか。",
        "choices": [
          "SeverityNumber",
          "SpanId",
          "ObservedTimestamp",
          "Body"
        ],
        "correct": 3,
        "reasons": [
          "ログの重要度を表す数値です。",
          "関連するスパンを識別します。",
          "収集側がログを観測した時刻です。",
          "文字列だけでなく構造化された値も本文として扱えます。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/logs/data-model/"
      },
      {
        "number": 73,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "メッセージキューで注文を非同期に処理する。投入側は処理の完了を待たず、後で別の処理がメッセージを取り出して実行する。投入と処理の役割を表すスパンの種類はどれか。",
        "choices": [
          "CLIENT と SERVER",
          "PRODUCER と CONSUMER",
          "両方とも INTERNAL",
          "両方とも CONSUMER"
        ],
        "correct": 1,
        "reasons": [
          "要求側が応答を待つ同期的な呼び出しの表現に向きます。",
          "後続処理を開始させる側と、メッセージを処理する側を表します。",
          "プロセスをまたぐメッセージの役割を区別できません。",
          "投入する側と処理する側の違いが表れません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/api/"
      },
      {
        "number": 74,
        "category": "OpenTelemetry Collector",
        "prompt": "Collector でトレースを受け取り、そこから作成した件数メトリクスを別のメトリクス経路へ渡したい。対応するコンポーネントが使える場合、二つの経路を接続する役割はどれか。",
        "choices": [
          "通常のバッチ処理だけ",
          "稼働確認用の拡張だけ",
          "Connector",
          "アプリの Resource 属性だけ"
        ],
        "correct": 2,
        "reasons": [
          "送信単位をまとめるだけで、別のシグナル経路を作りません。",
          "Collector の状態を確認する機能で、データを別経路へ渡しません。",
          "一方の経路の出力と、もう一方の経路の入力を兼ね、対応する変換を行えます。",
          "発生元の情報であり、経路の接続処理は行いません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/configuration/"
      },
      {
        "number": 75,
        "category": "OpenTelemetry Collector",
        "prompt": "Collector で共通の受信設定を別ファイルに分けた。ファイルプロバイダーを利用して設定の一部としてローカルの receivers.yaml を読み込む表記はどれか。",
        "choices": [
          "${file:receivers.yaml}",
          "${env:RECEIVERS}",
          "# receivers.yaml",
          "receivers.yaml という文字列だけ"
        ],
        "correct": 0,
        "reasons": [
          "file プロバイダーを明示し、指定ファイルの内容を参照します。",
          "env は環境変数の参照です。",
          "コメントなので読み込みは行われません。",
          "単に名前を書いてもファイルの内容には展開されません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/configuration/"
      },
      {
        "number": 76,
        "category": "OpenTelemetry Collector",
        "prompt": "Prometheus Receiver を持つ Collector を3台に増やした。全台に同じ取得先一覧を設定したため、各対象に3台から取得要求が届く。重複収集を防ぎつつ負荷を分散するにはどうするか。",
        "choices": [
          "全台で取得間隔だけを短くする",
          "全台の送信キューを大きくする",
          "出力先の名前を全台で統一する",
          "Target Allocator などで対象を各 Collector に分担させる"
        ],
        "correct": 3,
        "reasons": [
          "同じ対象への要求がさらに増えます。",
          "取得先の重複は解消しません。",
          "収集先への要求は送信先の名前では変わりません。",
          "どのインスタンスがどの対象を取得するかを割り当てられます。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/scaling/"
      },
      {
        "number": 77,
        "category": "OpenTelemetry Collector",
        "prompt": "各ノードでローカルのデータを集め、共通の変換規則は中央の Collector 群で管理したい。役割分担として最も適切な構成はどれか。",
        "choices": [
          "各アプリの中だけで変換し保存先に直送する",
          "各ノードのエージェントだけで変換して直接保存する",
          "全ノードの収集をやめて中央ノードのローカルデータだけを読む",
          "ノード上のエージェントから中央のゲートウェイへ送る"
        ],
        "correct": 3,
        "reasons": [
          "中央の Collector 群で共通処理を管理できません。",
          "中央で変換を集約する要件が満たせません。",
          "ほかのノードのローカルデータが収集対象から外れます。",
          "発生元に近い収集と、共通の処理を行う集約層を分けられます。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/deployment/"
      },
      {
        "number": 78,
        "category": "OpenTelemetry Collector",
        "prompt": "二つの拠点間で長時間のネットワーク断に備えたい。Collector のローカルキューだけに依存せず、送受信側を分離した永続的な中継層を用意できる。どの構成が合うか。",
        "choices": [
          "送信側のメモリーだけを追加する",
          "永続化を設定したメッセージキューを拠点間の経路に挟む",
          "再試行を無効にして直送する",
          "すべての送信先の名前を同じにする"
        ],
        "correct": 1,
        "reasons": [
          "独立した永続的な中継層にはなりません。",
          "受け渡しを分離でき、保存容量や保持期間の範囲で後から処理できます。",
          "通信断の間にデータを保つための層がありません。",
          "識別名をそろえても未送信データは保持されません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/resiliency/"
      },
      {
        "number": 79,
        "category": "パイプラインの保守とデバッグ",
        "prompt": "Collector を別の配布版へ移したところ、起動時に指定した Processor の種類が不明だと表示された。設定の書式は同じである。最初に照合するのはどれか。",
        "choices": [
          "アプリが生成したスパン数",
          "送信先の時系列データの保存日数",
          "移行先の配布版に含まれるコンポーネントと設定の種類名",
          "ログの発生時刻と収集時刻の差"
        ],
        "correct": 2,
        "reasons": [
          "起動時のコンポーネント認識には関係しません。",
          "保存側の期間設定は Collector に処理機能を追加しません。",
          "配布版により組み込み済みの種類が異なるため、対応の有無と名前を確認します。",
          "時刻差から利用可能な Processor の種類は分かりません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/troubleshooting/"
      },
      {
        "number": 80,
        "category": "パイプラインの保守とデバッグ",
        "prompt": "計装ライブラリの更新で標準属性の名前が変わり、旧名を使う集計から一部のデータが漏れた。新旧データがそれぞれ対応するテレメトリースキーマを明示している。変換規則の確認に最も役立つものはどれか。",
        "choices": [
          "Schema URL が示すバージョンとスキーマの変更定義",
          "スパンの開始時刻だけ",
          "各スパンの処理時間だけ",
          "トレースのサンプリング率だけ"
        ],
        "correct": 0,
        "reasons": [
          "どの規約に基づくデータかを確認し、定義された属性名の変更を追えます。",
          "更新時期は推測できても属性名の対応は分かりません。",
          "処理時間は属性の命名規則を表しません。",
          "記録する割合を変えても属性の新旧対応は分かりません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/schemas/"
      },
      {
        "number": 81,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "別プロセスから届いた有効な親の SpanContext を Propagator で抽出し、受信側で子スパンを作った。抽出した親と、新しい子自身の SpanContext の IsRemote はそれぞれどうなるか。",
        "choices": [
          "親も子も true",
          "親は true、子は false",
          "親は false、子は true",
          "親も子も false"
        ],
        "correct": 1,
        "reasons": [
          "受信側で作った子自身にはリモートの印は引き継がれません。",
          "抽出した親はリモート由来で、子自身のコンテキストはローカルで生成されます。",
          "抽出された側とローカル生成の側が逆です。",
          "別プロセスから伝搬して抽出された親の値は true です。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/api/"
      },
      {
        "number": 82,
        "category": "オブザーバビリティの基礎",
        "prompt": "決済画面で「月間の表示のうち、2秒以内に完了する割合を99%以上にする」と決めた。この目標全体を何と呼ぶか。",
        "choices": [
          "SLI",
          "Span",
          "Trace ID",
          "SLO"
        ],
        "correct": 3,
        "reasons": [
          "実測する割合が指標で、達成目標とは区別します。",
          "個別処理の作業単位です。",
          "一連の処理を識別する値です。",
          "指標に期間と達成水準を定めたサービス目標です。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/observability-primer/"
      },
      {
        "number": 83,
        "category": "オブザーバビリティの基礎",
        "prompt": "注文処理で二つの子スパンが同時に始まり、各80ミリ秒、親は開始から終了まで100ミリ秒だった。利用者の待ち時間に最も近い、親の処理時間はどれか。",
        "choices": [
          "100ミリ秒",
          "160ミリ秒",
          "260ミリ秒",
          "20ミリ秒"
        ],
        "correct": 0,
        "reasons": [
          "親自身の開始から終了までを使います。",
          "子が並行する時間を二重に数えています。",
          "親に含まれる子の時間をさらに加えています。",
          "子が動いていない時間だけを求めています。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
      },
      {
        "number": 84,
        "category": "オブザーバビリティの基礎",
        "prompt": "注文ごとに異なる番号をメトリクスの属性にすると系列数が急増した。配送方法別の件数だけが必要な場合、適した属性はどれか。",
        "choices": [
          "注文番号",
          "トレースID",
          "宅配・店頭受取などの配送方法",
          "注文の正確な発生時刻"
        ],
        "correct": 2,
        "reasons": [
          "注文単位の系列が増え続けます。",
          "処理ごとに異なる値で分割されます。",
          "少数の区分に集約でき、必要な比較ができます。",
          "時刻ごとに分かれ、配送方法も判別できません。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/metrics/"
      },
      {
        "number": 85,
        "category": "オブザーバビリティの基礎",
        "prompt": "外部通信を伴わず同一プロセスで動く画像の縮小処理をスパンにする。適切な SpanKind はどれか。",
        "choices": [
          "CLIENT",
          "INTERNAL",
          "SERVER",
          "CONSUMER"
        ],
        "correct": 1,
        "reasons": [
          "別のサービスに要求する側を表します。",
          "プロセス境界を越えない内部処理です。",
          "外部からの要求を受ける側です。",
          "配送されたメッセージなどを受け取る処理です。"
        ],
        "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
      },
      {
        "number": 86,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "スパン開始後に処理の正式名称が確定した。記録中のスパンを維持したまま名前だけを改める操作はどれか。",
        "choices": [
          "AddEvent",
          "SetStatus",
          "End",
          "UpdateName"
        ],
        "correct": 3,
        "reasons": [
          "時点を示す記録が追加され、名前は変わりません。",
          "結果の状態を設定する操作です。",
          "スパンの記録を終了します。",
          "既存スパンの操作名を更新します。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/api/"
      },
      {
        "number": 87,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "一時的な Context を Attach した後、同じ実行単位で以前の Context に戻したい。Detach に渡すものはどれか。",
        "choices": [
          "現在の Trace ID",
          "以前のスパン名",
          "対応する Attach が返した Token",
          "新しい属性キー"
        ],
        "correct": 2,
        "reasons": [
          "トレース識別子に切り替えの履歴はありません。",
          "名前は復元のための識別子ではありません。",
          "切り替えと復元を対応付けます。",
          "値の検索用で、切り替えを取り消せません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/context/"
      },
      {
        "number": 88,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "二つのモジュールで Context に保存した同じ値を読み書きする。キー名を同じにしても値が取れない。言語に依存しにくい設計はどれか。",
        "choices": [
          "読むたびに同名のキーを生成する",
          "一度生成したキーを両方で共有する",
          "名前を大文字に統一して毎回生成する",
          "値を読む前に空の Context に置き換える"
        ],
        "correct": 1,
        "reasons": [
          "同名でも別のキーになり得ます。",
          "同じキーで保存と検索を行えます。",
          "表記を統一してもキーの同一性は保証されません。",
          "保存先の Context を参照できなくなります。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/context/"
      },
      {
        "number": 89,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "単位は別途指定する。OpenTelemetry の計器名の構文に合うのはどれか。",
        "choices": [
          "cart.items_2",
          "2cart.items",
          "cart items",
          "_cart.items"
        ],
        "correct": 0,
        "reasons": [
          "英字で始まり、ピリオドや下線、数字を含められます。",
          "先頭が数字です。",
          "途中に空白があります。",
          "先頭が英字ではありません。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/metrics/api/"
      },
      {
        "number": 90,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "同じ Meter に Requests と requests という名前だけが違う計器を用意した。別々の計器名として扱えるか。",
        "choices": [
          "大文字と小文字だけでは区別できない",
          "先頭の文字だけは区別できる",
          "常に二つの異なる名前になる",
          "どちらも構文上無効になる"
        ],
        "correct": 0,
        "reasons": [
          "計器名の比較は大文字小文字を区別しません。",
          "先頭にも同じ比較規則が適用されます。",
          "表記差だけで別名にすることはできません。",
          "英字で始まる両方の表記は有効です。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/metrics/api/"
      },
      {
        "number": 91,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "在庫切れ通知を構造化ログにする。商品ごとに本文が違っても、同種のイベントを共通の型名で識別する専用フィールドはどれか。",
        "choices": [
          "Body",
          "SeverityNumber",
          "EventName",
          "SpanId"
        ],
        "correct": 2,
        "reasons": [
          "ログの本文や構造化された内容です。",
          "重大度の数値です。",
          "イベントの種類を示す名前を記録できます。",
          "個別処理を表す識別子です。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/logs/data-model/"
      },
      {
        "number": 92,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "開始時刻が12時00分00秒250、終了時刻が同じ秒の910ミリ秒だった。スパンの Duration に相当する値はどれか。",
        "choices": [
          "910ミリ秒",
          "250ミリ秒",
          "1160ミリ秒",
          "660ミリ秒"
        ],
        "correct": 3,
        "reasons": [
          "秒の先頭から終了までの時間です。",
          "秒の先頭から開始までの時間です。",
          "時刻の端数を足しても経過時間にはなりません。",
          "終了時刻から開始時刻を引きます。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/trace/api/"
      },
      {
        "number": 93,
        "category": "OpenTelemetry APIとSDK",
        "prompt": "完了した注文の累計を記録する。アプリが注文の完了ごとにその場で1を加算し、返品は別集計にする。適した同期計器はどれか。",
        "choices": [
          "ObservableCounter",
          "Counter",
          "Gauge",
          "Histogram"
        ],
        "correct": 1,
        "reasons": [
          "収集時に累計を観測する非同期型です。",
          "減少しない増分を事象ごとに記録します。",
          "その時点の値を記録するため、1の記録を累積しません。",
          "値の分布を調べる計器で、単純な累計には余分な集計を伴います。"
        ],
        "reference": "https://opentelemetry.io/docs/specs/otel/metrics/api/"
      },
      {
        "number": 94,
        "category": "OpenTelemetry Collector",
        "prompt": "配布予定の Collector 設定を、受信を開始せずに構成として検査したい。適切な機能はどれか。",
        "choices": [
          "debug Exporter",
          "batch Processor",
          "validate サブコマンド",
          "OTLP Receiver"
        ],
        "correct": 2,
        "reasons": [
          "実際に流れるテレメトリーを確認するための出力先です。",
          "データをまとめる処理です。",
          "指定した設定ファイルの妥当性を検査します。",
          "送信元からデータを受信します。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/configuration/"
      },
      {
        "number": 95,
        "category": "OpenTelemetry Collector",
        "prompt": "アプリと Collector を一対一で配置している。アプリの複製数を大幅に増やすときに見積もるべき、この構成固有の負担はどれか。",
        "choices": [
          "複製に伴って増える Collector のメモリ使用量",
          "全アプリが一台の中央 Collector に集中する負荷",
          "必ず必要になる外部負荷分散装置の数",
          "複製ごとに必要な別形式の計装API"
        ],
        "correct": 0,
        "reasons": [
          "各複製に付随するプロセスの資源も必要です。",
          "一対一配置だけでは中央への集中は決まりません。",
          "同居する Collector への転送に外部装置は必須ではありません。",
          "同じアプリの複製でAPIを変える必要はありません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/deployment/agent/"
      },
      {
        "number": 96,
        "category": "OpenTelemetry Collector",
        "prompt": "同じ名前と属性の累積メトリクスを独立した二つのゲートウェイが別々に集計し、同一系列に書き込んでいる。単一書き手の原則に沿う変更はどれか。",
        "choices": [
          "両方の送信間隔を同じにする",
          "両方の送信を圧縮する",
          "両方のバッチを小さくする",
          "系列ごとに集計を担当するゲートウェイを一つに決める"
        ],
        "correct": 3,
        "reasons": [
          "同じ時刻でも書き手は二つです。",
          "転送量が変わるだけです。",
          "送信単位を変えても集計元は分かれたままです。",
          "一つの系列の累積値を一か所で管理できます。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/deployment/gateway/"
      },
      {
        "number": 97,
        "category": "OpenTelemetry Collector",
        "prompt": "アプリのログの重大度は変えず、Collector 自身の内部ログだけを詳細化したい。変更対象はどれか。",
        "choices": [
          "アプリの SeverityText",
          "service.telemetry.metrics の level",
          "traces 経路のサンプリング率",
          "service.telemetry.logs の level"
        ],
        "correct": 3,
        "reasons": [
          "転送対象のログに含まれる値です。",
          "内部メトリクスの出力量に関する設定です。",
          "トレースの記録割合を調整するものです。",
          "Collector が自ら出力するログの粒度を調整します。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/internal-telemetry/"
      },
      {
        "number": 98,
        "category": "OpenTelemetry Collector",
        "prompt": "Collector の内部メトリクスは取得できているが、詳細レベルでのみ提供される統計も収集したい。何を変更するか。",
        "choices": [
          "内部ログの level を debug にする",
          "内部メトリクスの level を detailed にする",
          "メトリクスの収集間隔だけを短くする",
          "アプリのトレースを全件記録する"
        ],
        "correct": 1,
        "reasons": [
          "ログの詳細度だけが変わります。",
          "出力する内部指標の範囲を広げます。",
          "出力されていない指標は増えません。",
          "アプリの記録率では内部指標を選べません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/internal-telemetry/"
      },
      {
        "number": 99,
        "category": "パイプラインの保守とデバッグ",
        "prompt": "設定ファイルを順に合成したところ、先のファイルにあった processors の定義が消えた。後のファイルでは processors キーの値が空欄だった。上書きを避ける確実な修正はどれか。",
        "choices": [
          "空欄を明示的な null にする",
          "キーの直後にコメントだけを入れる",
          "後のファイルから不要な processors キーを省く",
          "先の定義を名前順に並べる"
        ],
        "correct": 2,
        "reasons": [
          "同じく前の定義を消し得ます。",
          "コメントは設定値にならず空欄のままです。",
          "空欄が null と解釈されて前の値を消すのを防ぎます。",
          "後からの上書きには影響しません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/troubleshooting/"
      },
      {
        "number": 100,
        "category": "パイプラインの保守とデバッグ",
        "prompt": "検証環境で Collector 内の処理を調べている。通常ログに出ていない内部スパンのエラーを診断用ページで確認できる拡張はどれか。",
        "choices": [
          "zPages",
          "debug Exporter",
          "batch Processor",
          "OTLP Receiver"
        ],
        "correct": 0,
        "reasons": [
          "実行中の内部トレースやエラーを調べられます。",
          "経路を流れる受信データの出力用です。",
          "送信前の取りまとめを行います。",
          "データ受信用で、診断ページは提供しません。"
        ],
        "reference": "https://opentelemetry.io/docs/collector/troubleshooting/"
      }
    ]
  }
};
