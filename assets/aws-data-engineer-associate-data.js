window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "データの取り込みと変換",
        "prompt": "毎朝、各店舗が S3 に新しい売上CSVを追加する。過去のファイルは更新しない。AWS Glue の同じ ETL ジョブで前回の処理状態を引き継ぎ、処理済みのファイルを読み直さないための機能はどれか。",
        "choices": [
          "ジョブブックマーク",
          "Glue クローラー",
          "S3 バージョニング",
          "ジョブの同時実行数の上限"
        ],
        "correct": 0,
        "reasons": [
          "ブックマークは処理状態を保存し、S3 ではオブジェクトの最終更新時刻を基に処理対象を判定する。",
          "クローラーはデータの構造を調べてカタログを更新するが、ETL ジョブの処理済みファイルを管理しない。",
          "オブジェクトの過去の版を残す機能で、読み込みの進捗は保存しない。",
          "並列に動くジョブ数を制御しても、前回処理した入力は識別できない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html"
      },
      {
        "number": 2,
        "category": "データの取り込みと変換",
        "prompt": "受注DBを移行する。既存行をすべて取り込んだ後も、切り替えまで元DBに届く追加・更新・削除を反映したい。AWS DMS のタスクはどれか。",
        "choices": [
          "フルロードのみ",
          "今日からの CDC のみ",
          "フルロードと継続的な変更のレプリケーション",
          "テーブル構造の変換のみ"
        ],
        "correct": 2,
        "reasons": [
          "初期コピーが終わった後の変更を追跡しない。",
          "以前から存在し変更されていない行が移行されない。",
          "既存データを読み込み、変更データキャプチャ（CDC）でその間と以降の変更も反映できる。",
          "列などの定義を変換しても注文データは移らない。"
        ],
        "reference": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html"
      },
      {
        "number": 3,
        "category": "データの取り込みと変換",
        "prompt": "センサーの小さな記録を Amazon Data Firehose で S3 に配信する。低負荷時にファイルが細かく分かれるため、多少の遅延を許容してより多くまとめたい。何を調整するか。",
        "choices": [
          "時間間隔を短くする",
          "サイズの目安を小さくする",
          "S3 の保存期間を延ばす",
          "バッファの時間間隔を延ばし、サイズの上限にも余裕を持たせる"
        ],
        "correct": 3,
        "reasons": [
          "サイズに届かないときも早く配信され、小分けになりやすい。",
          "少ない量でもサイズ条件に達してしまう。",
          "配信済みファイルの保管を変えても書き出し単位は変わらない。",
          "時間かサイズが目安に達すると配信されるため、両方を考慮してまとめる量を調整できる。"
        ],
        "reference": "https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html"
      },
      {
        "number": 4,
        "category": "データの取り込みと変換",
        "prompt": "Kinesis Data Streams で端末のイベントを受ける。シャード構成は固定し、ハッシュ値の上書きは行わない。同じ端末の記録を同じシャードへ送るには何をパーティションキーにするか。",
        "choices": [
          "イベントごとの固有ID",
          "端末ごとに固定の端末ID",
          "ミリ秒単位の発生時刻",
          "送信ごとに生成する乱数"
        ],
        "correct": 1,
        "reasons": [
          "同じ端末でも毎回異なる値になり得る。",
          "同じキーは同じハッシュ値に対応し、同じシャードへ振り分けられる。",
          "時刻が変わると振り分け先も変わり得る。",
          "端末との対応が保たれない。"
        ],
        "reference": "https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html"
      },
      {
        "number": 5,
        "category": "データの取り込みと変換",
        "prompt": "AWS Glue Studio で注文CSVを整形する。再送で全列が同一の行だけが重複した。同じ注文IDでも明細が違う行は残す。どの変換を使うか。",
        "choices": [
          "Drop Duplicates で全列を比較する",
          "注文IDだけで重複を除く",
          "注文IDで並べ替える",
          "注文ID列を削除する"
        ],
        "correct": 0,
        "reasons": [
          "すべての値が一致する行を一つにまとめ、異なる明細は残す。",
          "同じ注文の別明細まで削除される。",
          "順序が変わるだけで行数は減らない。",
          "列を落としても重複行は残り、注文の識別も難しくなる。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/transforms-drop-duplicates.html"
      },
      {
        "number": 6,
        "category": "データの取り込みと変換",
        "prompt": "Step Functions で集計処理が一時的なエラーになった。指定したエラーだけ間隔を広げながら最大3回再試行し、解消しなければ通知処理に進めたい。",
        "choices": [
          "Catch だけで直ちに通知する",
          "Wait を処理の前に一度置く",
          "すべての処理を並列実行する",
          "Retry に再試行条件を設定し、失敗時の通知先を Catch に指定する"
        ],
        "correct": 3,
        "reasons": [
          "最初の失敗で通知へ進み、再試行を行わない。",
          "初回実行を遅らせるだけで失敗後の再試行を制御できない。",
          "同時実行は特定のエラーを受けた再試行とは異なる。",
          "再試行の間隔と回数を制御し、使い切った後に一致するエラーを通知処理へ渡せる。"
        ],
        "reference": "https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html"
      },
      {
        "number": 7,
        "category": "データの取り込みと変換",
        "prompt": "Athena で生のCSVから必要な列だけを選び、結果を S3 に Parquet 形式で保存して新しいテーブルとして繰り返し使いたい。一つの文で行う方法はどれか。",
        "choices": [
          "通常のビューを作成する",
          "CREATE TABLE AS SELECT（CTAS）",
          "元テーブルの名前を変更する",
          "SELECT で列を選ぶだけ"
        ],
        "correct": 1,
        "reasons": [
          "クエリ定義を保存するが結果を Parquet に実体化しない。",
          "選択結果を指定形式で書き出し、新しいテーブルを作成できる。",
          "名前だけではデータ形式も列の内容も変わらない。",
          "結果を取得できても再利用する新しいテーブルは定義されない。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/ctas.html"
      },
      {
        "number": 8,
        "category": "データストア管理",
        "prompt": "S3 に3年分の出荷記録があり、Athena では出荷日を指定して1日分だけ調べる。読み取り量を減らす構成はどれか。",
        "choices": [
          "全日分をまとめて結果だけ日付順にする",
          "結果の行数だけを集計する",
          "出荷日でパーティションを分け、検索条件にそのキーを指定する",
          "日付と無関係な乱数で分割する"
        ],
        "correct": 2,
        "reasons": [
          "並べ替えは読み取り対象を限定しない。",
          "出力が1行でも目的の日付を探す読み込みは必要になる。",
          "対象日のパーティションだけを読み取り対象にできる。",
          "対象日のデータが各区画に散らばるため日付で絞り込めない。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/partitions.html"
      },
      {
        "number": 9,
        "category": "データストア管理",
        "prompt": "Redshift で二つの大きな表を頻繁に会員IDで等価結合する。IDの分布は均等である。結合時のデータ移動を減らすにはどうするか。",
        "choices": [
          "両方の分散キーを同じ型の会員IDにする",
          "両方を EVEN 分散に固定する",
          "会員IDをソートキーにするだけ",
          "両方を無関係な列で分散する"
        ],
        "correct": 0,
        "reasons": [
          "同じ会員の行が同じスライスに配置され、結合時の再分散を抑えられる。",
          "均等に置いても同じ会員の行が同じ場所になる保証はない。",
          "格納順を変えてもスライスへの配置はそろわない。",
          "結合する行が別の場所に配置され得る。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/c_choosing_dist_sort.html"
      },
      {
        "number": 10,
        "category": "データストア管理",
        "prompt": "DynamoDB の注文表は注文IDがパーティションキーで、ソートキーはない。顧客IDで絞り注文日時順に Query したい。既存キーは変えず、結果整合性でよい。",
        "choices": [
          "注文日時だけのローカルセカンダリインデックス",
          "元の表に属性を追加するだけ",
          "顧客IDと注文日時をキーにしたグローバルセカンダリインデックス",
          "全件を Scan して顧客IDで絞る"
        ],
        "correct": 2,
        "reasons": [
          "元のパーティションキーを共有するため顧客IDを起点にできない。",
          "通常の属性を追加しても Query のキー条件には使えない。",
          "元の表とは別のパーティションキーとソートキーで検索できる。",
          "全表の読み取りが必要で、指定されたキーによる Query にならない。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html"
      },
      {
        "number": 11,
        "category": "データストア管理",
        "prompt": "S3 の専用バケットにあるバージョニング無効の集計ファイルを、作成90日後に低頻度アクセス用のクラスへ移し、365日後に削除したい。",
        "choices": [
          "レプリケーションを設定する",
          "S3 Inventory を毎日作る",
          "デフォルト暗号化を変更する",
          "ライフサイクルルールで移行と有効期限を設定する"
        ],
        "correct": 3,
        "reasons": [
          "別の場所に複製するだけでは元のファイルの期限を管理できない。",
          "一覧で確認できても移行や削除は実行しない。",
          "保護の方法は変わるが保存クラスや期限は変わらない。",
          "作成後の日数に応じた保存クラスの変更と削除を定義できる。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html"
      },
      {
        "number": 12,
        "category": "データストア管理",
        "prompt": "新しい S3 データセットを調査し、ファイルから列の型を推定して Glue Data Catalog にテーブル定義を登録したい。どれを実行するか。",
        "choices": [
          "Athena のワークグループ作成",
          "AWS Glue クローラー",
          "S3 バケットのタグ付け",
          "Glue ジョブブックマークの有効化"
        ],
        "correct": 1,
        "reasons": [
          "クエリ実行の管理単位で、ファイルを調べてスキーマを登録しない。",
          "データを分類し、推定したスキーマをカタログに登録する。",
          "管理用の属性を付けても列定義は作成されない。",
          "処理の進捗を管理する機能でスキーマの探索は行わない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html"
      },
      {
        "number": 13,
        "category": "データ運用とサポート",
        "prompt": "日次の顧客データで顧客IDに欠損がなく重複もないことを毎回検査し、ルールごとの合否を記録したい。",
        "choices": [
          "AWS Glue Data Quality",
          "Glue クローラーの型推定だけ",
          "S3 のオブジェクト数の監視",
          "ジョブの実行時間の記録"
        ],
        "correct": 0,
        "reasons": [
          "完全性や一意性をルールにしてデータを評価できる。",
          "文字列型と判定されても値の欠損や重複がない保証にはならない。",
          "ファイル数から列の品質は判定できない。",
          "短時間で終わっても入力データが正しいとは限らない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html"
      },
      {
        "number": 14,
        "category": "データ運用とサポート",
        "prompt": "Athena の分析用ワークグループで、1本のクエリが指定量を超えてデータをスキャンしたら自動でキャンセルしたい。",
        "choices": [
          "ワークグループ全体の使用量通知だけを設定する",
          "結果ファイルの保存期間を短くする",
          "ダッシュボードの表示期間を短くする",
          "クエリ単位のスキャン量上限を設定する"
        ],
        "correct": 3,
        "reasons": [
          "合計量の通知だけでは個別のクエリは停止されない。",
          "実行後の保管を変えてもスキャンは止まらない。",
          "表示範囲は実行の制限ではない。",
          "個々のクエリが上限を超えたときに停止される。停止までに読んだ分は課金対象になり得る。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/workgroups-setting-control-limits-cloudwatch.html"
      },
      {
        "number": 15,
        "category": "データ運用とサポート",
        "prompt": "Redshift のプロビジョニング済みメインクラスターで、COPY によるCSVの読み込みが列の形式エラーで失敗した。ファイル名やエラー理由を調べるにはどのシステムテーブルを見るか。",
        "choices": [
          "STL_CONNECTION_LOG",
          "STL_VACUUM",
          "STL_LOAD_ERRORS",
          "STL_ALERT_EVENT_LOG"
        ],
        "correct": 2,
        "reasons": [
          "接続の履歴が中心でCSVの変換エラーの詳細ではない。",
          "テーブルの整理処理に関する記録である。",
          "ロード時のエラー情報が記録され、原因となった列や理由を調べられる。",
          "クエリ実行時の性能上の注意点を調べるもので、ロードエラーの専用記録ではない。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/r_STL_LOAD_ERRORS.html"
      },
      {
        "number": 16,
        "category": "データ運用とサポート",
        "prompt": "Glue の Spark ジョブで一つのステージだけ遅い。タスクごとの所要時間やシャッフル量を見比べ、処理の偏りを調べたい。",
        "choices": [
          "Data Catalog の列一覧",
          "Spark UI のステージ詳細",
          "ジョブ全体の終了時刻だけ",
          "S3 のバケットポリシー"
        ],
        "correct": 1,
        "reasons": [
          "スキーマだけでは実行中の負荷分布は分からない。",
          "イベントログを基に各タスクの実行状況やデータ移動を比較できる。",
          "個々のタスクのばらつきが見えない。",
          "アクセス許可を定めるものでタスクごとの処理統計は含まれない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/monitor-spark-ui.html"
      },
      {
        "number": 17,
        "category": "データセキュリティとガバナンス",
        "prompt": "Lake Formation 管理下の売上表を対応する分析サービスから利用する。東日本担当には東日本の行だけを見せ、電話番号列は除きたい。表のコピーを増やさずにどうするか。",
        "choices": [
          "電話番号列だけを除外する",
          "地域の行条件だけを付ける",
          "分析者に表示順を変更してもらう",
          "データフィルターに行条件と公開する列を指定して権限を付与する"
        ],
        "correct": 3,
        "reasons": [
          "他地域の行も読み取れてしまう。",
          "対象地域の電話番号列が残る。",
          "表示の並べ替えではアクセスできる範囲は変わらない。",
          "行と列の両方を制限した読み取り権限を設定できる。"
        ],
        "reference": "https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html"
      },
      {
        "number": 18,
        "category": "データセキュリティとガバナンス",
        "prompt": "S3 の汎用バケットに新しく保存する分析結果を、管理チーム指定のカスタマーマネージド KMS キーでサーバー側暗号化したい。書き込み側は暗号化方式を指定しない。",
        "choices": [
          "デフォルト暗号化で SSE-KMS と指定キーを選ぶ",
          "SSE-S3 だけを選ぶ",
          "転送時の HTTPS だけを使う",
          "バージョニングだけを有効にする"
        ],
        "correct": 0,
        "reasons": [
          "個別に暗号化設定を送らない新規書き込みに指定した KMS キーを使える。",
          "S3 が管理するキーを使うため、指定の KMS キーは選べない。",
          "通信経路は保護するが保存時のキーは指定できない。",
          "版の管理と暗号化キーの選択は別の設定である。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html"
      },
      {
        "number": 19,
        "category": "データセキュリティとガバナンス",
        "prompt": "複数の S3 バケットに保管した文書について、個人情報などの機密データが含まれる可能性のあるファイルを検出し、調査対象を絞りたい。",
        "choices": [
          "AWS CloudTrail",
          "Amazon Macie",
          "S3 Storage Lens",
          "AWS Budgets"
        ],
        "correct": 1,
        "reasons": [
          "API 操作の履歴から文書の中身までは分類できない。",
          "対応する S3 オブジェクトの内容を分析し、機密データの検出結果を作成する。",
          "保存容量や利用状況の把握が中心で、文書内の個人情報を分類しない。",
          "予算と利用額の管理に使い、ファイルの内容は検査しない。"
        ],
        "reference": "https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html"
      },
      {
        "number": 20,
        "category": "データセキュリティとガバナンス",
        "prompt": "Redshift の会員表で、一般の担当者には会員番号の末尾だけを表示し、権限を持つ担当者は元の値を参照できるようにしたい。保存済みの値は変えない。",
        "choices": [
          "会員番号を全行で末尾だけに更新する",
          "一般担当者には列全体の参照を禁止する",
          "ロールに応じて動的データマスキングを適用する",
          "保存時の暗号化だけを使う"
        ],
        "correct": 2,
        "reasons": [
          "元の値が失われ、権限を持つ担当者も参照できない。",
          "番号の末尾も確認できなくなる。",
          "クエリ結果に対して値を加工し、元データを変更せずに表示を分けられる。",
          "読み取りを許可した人ごとに表示する桁数を変えられない。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/t_ddm.html"
      }
    ]
  }
};
