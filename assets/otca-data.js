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
      }
    ]
  }
};
