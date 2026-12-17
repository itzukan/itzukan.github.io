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
      },
      {
        "number": 21,
        "category": "データストア管理",
        "prompt": "Athena 専用のアクセスログを S3 に毎時保存する。日付と時刻から保存先のパスが一意に決まり、欠ける時間帯はほぼない。新しい区画を毎時カタログへ登録せず、クエリ時に規則から候補を計算する機能はどれか。",
        "choices": [
          "Glue クローラーの毎時実行",
          "Athena のパーティションプロジェクション",
          "Athena のクエリ結果の再利用",
          "S3 Inventory の毎日出力"
        ],
        "correct": 1,
        "reasons": [
          "区画を検出して登録する方法で、登録処理が残る。",
          "テーブルのプロパティに範囲や形式を定義し、Athena が実行時にパーティションの値と場所を計算できる。",
          "既存のクエリ結果を使う機能で、新しいパスは計算しない。",
          "オブジェクトの一覧を定期作成するだけで、クエリ時の区画の計算は行わない。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html"
      },
      {
        "number": 22,
        "category": "データの取り込みと変換",
        "prompt": "同じ Kinesis データストリームを在庫更新と売上速報のアプリが読む。各アプリが全件を受け取りつつ、互いにシャードの読み取り帯域を奪い合わないようにしたい。",
        "choices": [
          "両方で標準の GetRecords を使う",
          "ストリームの保持期間を延ばす",
          "両方を拡張ファンアウトのコンシューマーにする",
          "書き込み側の送信をまとめる"
        ],
        "correct": 2,
        "reasons": [
          "同じシャードの標準読み取り帯域を共有する。",
          "過去のデータを読める期間は延びるが帯域は専用にならない。",
          "登録したコンシューマーごとにシャード単位の専用読み取り帯域を利用できる。",
          "送信回数を減らしても読み取り側の帯域は分離されない。"
        ],
        "reference": "https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html"
      },
      {
        "number": 23,
        "category": "データの取り込みと変換",
        "prompt": "各店舗の JSON が一つの Amazon Data Firehose 配信ストリームに届く。受信時に本文の店舗コードで S3 の出力先プレフィックスを分けたい。",
        "choices": [
          "バッファサイズを小さくする",
          "一つの固定プレフィックスを指定する",
          "配信後に Glue クローラーを動かす",
          "動的パーティショニングで店舗コードを抽出する"
        ],
        "correct": 3,
        "reasons": [
          "書き出す量は変わるが店舗を区別しない。",
          "全店のデータが同じ場所に入る。",
          "配置済みのデータをカタログ化するだけで書き込み先は決めない。",
          "レコードから得たキーの値ごとに配信先を分けられる。"
        ],
        "reference": "https://docs.aws.amazon.com/firehose/latest/dev/dynamic-partitioning.html"
      },
      {
        "number": 24,
        "category": "データの取り込みと変換",
        "prompt": "Glue の二つの DynamicFrame に注文と会員マスターがある。共通の会員IDが等しい行を対応付け、注文に会員ランクを加える操作はどれか。",
        "choices": [
          "join",
          "union",
          "select_fields",
          "rename_field"
        ],
        "correct": 0,
        "reasons": [
          "指定キーが一致する行を結合して両方の情報を取り出せる。",
          "行を縦に連結する処理で、同じ会員を横に対応付けない。",
          "既存の列を選ぶだけでは別の表の列を取得できない。",
          "列名を変えても会員ランクの値は追加されない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html"
      },
      {
        "number": 25,
        "category": "データの取り込みと変換",
        "prompt": "Glue の DynamicFrame に注文ごとに複数の商品を含む配列がある。注文本体と商品明細を後から結合できる複数の表に変換したい。",
        "choices": [
          "drop_fields で配列を削除する",
          "filter で商品数の多い注文を選ぶ",
          "repartition で分割数を増やす",
          "relationalize"
        ],
        "correct": 3,
        "reasons": [
          "明細を失うため後から復元できない。",
          "行数は絞れるが配列は明細表にならない。",
          "分散処理の区画を変えても論理的な表の構造は変わらない。",
          "入れ子を平坦化し、配列を親と対応付けられる別の表に展開する。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html"
      },
      {
        "number": 26,
        "category": "データの取り込みと変換",
        "prompt": "Step Functions の標準ワークフローで S3 の大きなCSVを行ごとに並列処理する。各行を独立した子ワークフローとして実行し、親の実行履歴を膨らませたくない。",
        "choices": [
          "Map のインラインモード",
          "Map の分散モード",
          "Choice",
          "Wait"
        ],
        "correct": 1,
        "reasons": [
          "反復の履歴が親の実行履歴に含まれる。",
          "S3 から入力を読み、子の実行履歴を親から分離できる。",
          "条件に従って進路を選ぶだけで全行を反復しない。",
          "待ち時間を設定する機能で行別の子実行を作らない。"
        ],
        "reference": "https://docs.aws.amazon.com/step-functions/latest/dg/state-map-distributed.html"
      },
      {
        "number": 27,
        "category": "データの取り込みと変換",
        "prompt": "S3 の同じフォルダーに確定分と再集計中のファイルが混在する。Redshift の COPY で、移動せずに承認済みの12ファイルだけを読み込みたい。",
        "choices": [
          "共通プレフィックスだけを指定する",
          "MAXERROR の値を大きくする",
          "対象ファイルの URL を列挙したマニフェストを指定する",
          "出力表にソートキーを設定する"
        ],
        "correct": 2,
        "reasons": [
          "対象外のファイルまで一致する。",
          "許容するエラー数を変えても承認状態は判別しない。",
          "読み込むオブジェクトを個別に指定できる。",
          "格納順を変えるだけで入力ファイルは選別しない。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/loading-data-files-using-manifest.html"
      },
      {
        "number": 28,
        "category": "データの取り込みと変換",
        "prompt": "Athena で抽出した明細を別システム向けに Parquet で空の S3 出力先へ書き出す。新しいテーブルは作成しない。",
        "choices": [
          "UNLOAD",
          "CTAS",
          "通常の SELECT の結果ファイルをそのまま渡す",
          "CREATE VIEW"
        ],
        "correct": 0,
        "reasons": [
          "SELECT の結果をテーブル作成なしで指定形式に書き出せる。",
          "結果の保存と同時に新しい表を作成する。",
          "通常の結果は CSV で、指定した Parquet 形式にならない。",
          "クエリの定義を保存するが明細ファイルは出力しない。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/unload.html"
      },
      {
        "number": 29,
        "category": "データストア管理",
        "prompt": "Redshift の時系列表で直近1週間の記録を日時の範囲条件で頻繁に検索する。読み飛ばせるブロックを増やすため、手動で選ぶ先頭ソートキーはどれか。",
        "choices": [
          "記録日時",
          "ランダムな注文ID",
          "全行で同じ固定値",
          "日時と無関係な担当者名"
        ],
        "correct": 0,
        "reasons": [
          "日時が近い行をまとめると、ブロックの最小値と最大値を使って範囲外を除外しやすい。",
          "記録日時が散らばり、各ブロックに広い期間が含まれやすい。",
          "値が同じなので日時による並びを作れない。",
          "担当者ごとの並びでは直近の記録が各所に分散し得る。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html"
      },
      {
        "number": 30,
        "category": "データストア管理",
        "prompt": "DynamoDB の一時集計に項目ごとに異なる有効期限がある。数日程度の削除遅延を許容し、独自の定期削除処理を省きたい。",
        "choices": [
          "期限を日付の文字列として TTL 属性に保存する",
          "期限をミリ秒の値のまま TTL 属性に入れる",
          "期限でインデックスを作るだけにする",
          "TTL 属性に有効期限を Unix 時刻の秒数で数値として保存する"
        ],
        "correct": 3,
        "reasons": [
          "TTL は数値のエポック秒を必要とする。",
          "秒として解釈されるため予定よりはるかに先の期限になる。",
          "検索には使えても自動削除は行われない。",
          "設定した属性を基に期限切れ項目を非同期に削除できる。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html"
      },
      {
        "number": 31,
        "category": "データストア管理",
        "prompt": "Redshift の画面で同じ重い店舗別集計を何度も使う。夜間ロード後に更新する前提で、集計結果を保存し日中の再計算を減らすにはどうするか。",
        "choices": [
          "通常のビューだけを作る",
          "マテリアライズドビューを作成しロード後に更新する",
          "SQL に別名を付ける",
          "接続数の上限を増やす"
        ],
        "correct": 1,
        "reasons": [
          "定義は保存するが、集計結果そのものは保持しない。",
          "計算済みの結果を保持し、更新時に元データの変更を取り込める。",
          "読みやすさは変わるが計算結果は保存されない。",
          "受け付けられる接続数を変えても集計処理は残る。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-overview.html"
      },
      {
        "number": 32,
        "category": "データストア管理",
        "prompt": "Athena で Iceberg テーブルの修正前後を照合する。修正前のスナップショットIDが分かり、その版は保持されている。現在の表を変更せず過去の版を指定するにはどうするか。",
        "choices": [
          "現在の表を登録日で絞り込む",
          "日付順に並べ替える",
          "FOR VERSION AS OF にスナップショットIDを指定する",
          "最新の表を別名のビューにする"
        ],
        "correct": 2,
        "reasons": [
          "登録後に修正された行は現在の値のままになる。",
          "並び順を変えても古い版には切り替わらない。",
          "保持されている特定の版を直接参照できる。",
          "ビュー名を変えただけでは参照する版を固定できない。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-time-travel-and-version-travel-queries.html"
      },
      {
        "number": 33,
        "category": "データ運用とサポート",
        "prompt": "Redshift に大量の行を追加した後、結合対象の件数見積もりが実態と合わない。自動更新を待たず、プランナーが使う列の統計情報を収集する操作はどれか。",
        "choices": [
          "EXPLAIN",
          "ANALYZE",
          "UNLOAD",
          "GRANT"
        ],
        "correct": 1,
        "reasons": [
          "実行計画を表示するが、その操作自体は統計の再収集ではない。",
          "値の分布などの統計情報を更新し、実行計画の作成に役立てる。",
          "検索結果を外部に書き出す処理である。",
          "アクセス権の付与であり件数の推定情報は変わらない。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/t_Analyzing_tables.html"
      },
      {
        "number": 34,
        "category": "データ運用とサポート",
        "prompt": "対応する AWS Glue Spark ジョブで、読み込み中と結合中に必要なワーカー数が大きく変わる。指定した最大数の範囲で処理の途中にもワーカー数を調整したい。",
        "choices": [
          "Glue Auto Scaling を有効にする",
          "同時ジョブ実行数の上限を増やす",
          "ジョブのタイムアウトを延ばす",
          "失敗時の再試行回数を増やす"
        ],
        "correct": 0,
        "reasons": [
          "処理段階の並列度などに応じて必要なワーカーを増減できる。",
          "複数の実行を許す設定で、実行中のワーカー数を調整しない。",
          "時間の上限だけが変わる。",
          "失敗後の再実行を増やしても通常実行中の負荷には追従しない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/auto-scaling.html"
      },
      {
        "number": 35,
        "category": "データ運用とサポート",
        "prompt": "Kinesis Data Streams の GetRecords で売上を読むアプリが、最新の記録から時間的にどれだけ遅れているか調べたい。どの CloudWatch メトリクスを確認するか。",
        "choices": [
          "IncomingBytes",
          "IncomingRecords",
          "GetRecords.Latency",
          "GetRecords.IteratorAgeMilliseconds"
        ],
        "correct": 3,
        "reasons": [
          "書き込まれたデータ量であり読み取りの遅れではない。",
          "流入件数だけでは古い記録を読んでいるか分からない。",
          "読み取り要求自体の処理時間であり、取得した記録の古さとは異なる。",
          "読み取ったバッチの最後の記録がストリームに書かれてからの経過時間を表す。"
        ],
        "reference": "https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html"
      },
      {
        "number": 36,
        "category": "データ運用とサポート",
        "prompt": "Athena の同じワークグループで、同一の集計を短時間に何度も実行する。対応クエリで結果の保存先にもアクセスでき、15分以内の結果なら再計算は不要。",
        "choices": [
          "S3 の結果ファイルを15分以上残すだけにする",
          "クエリのタイムアウトを15分にする",
          "クエリ結果の再利用を有効にし最大経過時間を15分にする",
          "表示する行数を15行にする"
        ],
        "correct": 2,
        "reasons": [
          "保存しているだけでは再利用の設定にならない。",
          "実行時間の制限で結果の鮮度を指定する設定ではない。",
          "再利用条件を満たす過去の結果があれば再スキャンを省ける。",
          "件数の制限では前回の結果を使う条件を指定できない。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/reusing-query-results.html"
      },
      {
        "number": 37,
        "category": "データ運用とサポート",
        "prompt": "同じ Glue ジョブを1日に複数回実行する。CloudWatch で JobRunId に対応するメトリクスを使い、遅かった午後の1回だけに絞りたい。",
        "choices": [
          "JobRunId に ALL を指定する",
          "ジョブ名だけを照合する",
          "グラフの単位を秒に変える",
          "JobName と該当実行の JobRunId を指定する"
        ],
        "correct": 3,
        "reasons": [
          "複数実行をまとめるため午後の1回に限定できない。",
          "同じ名前で何度も実行されている。",
          "単位を変えても対象の実行は選択されない。",
          "ジョブ名に加えて実行IDを選ぶと特定の実行を識別できる。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/monitoring-awsglue-with-cloudwatch-metrics.html"
      },
      {
        "number": 38,
        "category": "データセキュリティとガバナンス",
        "prompt": "Lake Formation で部門と機密区分の組み合わせに基づき、多数のテーブルの読み取り権限を一括管理したい。今後同じ分類を付ける表にも同じルールを適用したい。",
        "choices": [
          "LF タグを割り当て、タグ式に基づくアクセス許可を使う",
          "既存テーブル名を個別に指定して許可する",
          "テーブルの説明欄に部門を記載する",
          "S3 の保存クラスを部門ごとに変える"
        ],
        "correct": 0,
        "reasons": [
          "分類に一致するリソースをまとめて管理できる。",
          "追加した表への個別対応が必要になる。",
          "説明文だけではアクセス許可は変わらない。",
          "保管方法は Lake Formation の権限判定用タグではない。"
        ],
        "reference": "https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html"
      },
      {
        "number": 39,
        "category": "データセキュリティとガバナンス",
        "prompt": "集計アプリが使う対応データベースのパスワードを、ソースコードに含めず保管し、管理された仕組みで定期的に更新したい。",
        "choices": [
          "KMS キーのローテーションだけを設定する",
          "Secrets Manager に保存しローテーションを構成する",
          "Glue Data Catalog に列定義を登録する",
          "アプリの再起動を定期実行する"
        ],
        "correct": 1,
        "reasons": [
          "暗号鍵の更新はデータベースのパスワード変更とは異なる。",
          "権限のあるアプリが取得でき、接続先と連携した認証情報の更新を管理できる。",
          "スキーマ管理はパスワードの定期更新を行わない。",
          "起動し直すだけでは接続先のパスワードは更新されない。"
        ],
        "reference": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
      },
      {
        "number": 40,
        "category": "データセキュリティとガバナンス",
        "prompt": "監査対象の S3 バケットで今後の GetObject を記録し、どの IAM ロールが対象ファイルを取得したか調べられるようにしたい。",
        "choices": [
          "CloudTrail の管理イベントだけを記録する",
          "S3 Inventory でキー一覧を作る",
          "CloudTrail の S3 オブジェクトの読み取りデータイベントを記録する",
          "S3 のバージョニングを有効にする"
        ],
        "correct": 2,
        "reasons": [
          "オブジェクトの読み取りはデータイベントに該当する。",
          "ファイル一覧に個々の取得操作の実行主体は記録されない。",
          "対象の取得操作と実行主体をイベントとして追跡できる。",
          "オブジェクトの版は残るが読み取り履歴は残らない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-cloudtrail-logging-for-s3.html"
      },
      {
        "number": 41,
        "category": "データの取り込みと変換",
        "prompt": "取引先から届く CSV の形式が変わった。Redshift の COPY でファイルを解析し、列の変換エラーを実際のテーブルに行を追加する前に調べたい。どの指定を使うか。",
        "choices": [
          "NOLOAD",
          "MAXERROR",
          "MANIFEST",
          "COMPUPDATE"
        ],
        "correct": 0,
        "reasons": [
          "NOLOAD はファイルを解析してエラーを調べ、行はロードしない。",
          "許容するエラー数を指定するため、正常な行はロードされ得る。",
          "対象ファイルの一覧を指定するもので、読み込みを検査だけに限定しない。",
          "圧縮エンコードの自動更新に関する設定であり、データの追加を止めない。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/copy-parameters-data-load.html"
      },
      {
        "number": 42,
        "category": "データの取り込みと変換",
        "prompt": "Kinesis Data Streams への送信がタイムアウトし、同じ注文イベントを再送した。両方が受理されても売上を二重計上しないための設計はどれか。",
        "choices": [
          "受理されたレコードのシーケンス番号だけで判定する",
          "再送でも同じイベントIDを使い、保存先でそのIDによる重複登録を防ぐ",
          "再送のたびにイベントIDを作り直す",
          "ストリームの保持期間を延ばす"
        ],
        "correct": 1,
        "reasons": [
          "再送が別レコードとして受理されると異なる番号が付く。",
          "同一の業務イベントを識別でき、登録済みなら加算を繰り返さずに済む。",
          "同一の注文イベントとして照合できなくなる。",
          "記録の保存期間は変わるが重複は解消されない。"
        ],
        "reference": "https://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-duplicates.html"
      },
      {
        "number": 43,
        "category": "データの取り込みと変換",
        "prompt": "Glue の DynamicFrame で、金額列に数値の 120 と文字列の「120」が混在している。全件が整数に変換可能で、Choice 型を整数にそろえてから集計したい。",
        "choices": [
          "rename_field で列名を統一する",
          "select_fields で金額だけを選ぶ",
          "repartition で区画数を増やす",
          "resolveChoice で対象列の変換先を整数に指定する"
        ],
        "correct": 3,
        "reasons": [
          "列の名前を変えても値の型は変わらない。",
          "列を選択しても型の混在は残る。",
          "処理の分散方法を変えるだけで金額の型を統一しない。",
          "複数の候補型を持つ列の扱いを決め、同じ型へ変換できる。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-extensions-dynamic-frame.html"
      },
      {
        "number": 44,
        "category": "データの取り込みと変換",
        "prompt": "Redshift の複数スライスを使って S3 の大きな gzip 圧縮CSVを並列ロードしたい。ファイルは事前に作り直せる。どの準備が適切か。",
        "choices": [
          "一つの巨大な gzip ファイルにまとめる",
          "同じデータを複数ファイルに丸ごと複製して読む",
          "圧縮前にほぼ同じ大きさに分け、個別に gzip 圧縮した複数ファイルを一つの COPY で読む",
          "分割後のファイルを一つずつ順番に別の COPY で読む"
        ],
        "correct": 2,
        "reasons": [
          "この形式では単一ファイルを複数に分割して並列に読み込めない。",
          "処理対象が重複し、同じ行が複数回入る。",
          "独立した圧縮ファイルを複数のスライスで並行して処理できる。",
          "複数ファイルを同時に処理できる機会を失う。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-use-multiple-files.html"
      },
      {
        "number": 45,
        "category": "データの取り込みと変換",
        "prompt": "Step Functions の Choice で注文の種別を判定する。どの条件にも一致しないデータは必ず確認用の処理へ送りたい。何を指定するか。",
        "choices": [
          "Default に確認用ステートを指定する",
          "最後に書いた条件の Next だけを確認用にする",
          "条件の評価順だけを逆にする",
          "条件に一致しないと自動で次の定義に進むと考え省略する"
        ],
        "correct": 0,
        "reasons": [
          "すべての条件が不成立でも遷移先を確保できる。",
          "最後の条件が偽ならその遷移先には進まない。",
          "全条件が偽なら順序を変えても一致しない。",
          "該当条件も既定の遷移先もない場合は実行が失敗する。"
        ],
        "reference": "https://docs.aws.amazon.com/step-functions/latest/dg/state-choice.html"
      },
      {
        "number": 46,
        "category": "データの取り込みと変換",
        "prompt": "Amazon Data Firehose から S3 に配信する前に、店舗固有のコードを共通コードへ置換したい。独自の変換ロジックを配信処理の中で実行するにはどれを使うか。",
        "choices": [
          "S3 の出力先プレフィックスだけを変更する",
          "圧縮方式を変更する",
          "Firehose のデータ変換で Lambda を呼び出す",
          "バッファ間隔を調整する"
        ],
        "correct": 2,
        "reasons": [
          "保存場所は変わるが本文のコードは置き換わらない。",
          "圧縮を解くと元の値に戻るため業務コードは変換されない。",
          "配信前に関数がレコードを加工し、変換結果を Firehose に返せる。",
          "配信をまとめる時間を変えてもレコードの値は同じである。"
        ],
        "reference": "https://docs.aws.amazon.com/firehose/latest/dev/data-transformation.html"
      },
      {
        "number": 47,
        "category": "データストア管理",
        "prompt": "Athena で200列ある取引データのうち、主に3列だけを集計する。行の絞り込み条件がなくても不要な列の読み取りを減らせる保存方式はどれか。",
        "choices": [
          "CSV の列の順序だけを変える",
          "Parquet などの列指向形式",
          "同じCSVを別のバケットへ移す",
          "JSON の各行を長くする"
        ],
        "correct": 1,
        "reasons": [
          "行単位のテキストのままなので不要な列の読み込みを避けにくい。",
          "列ごとにデータを格納し、必要な列を選んで読み取れる。",
          "配置先を変えるだけでは格納形式が変わらない。",
          "行の長さを変えても列ごとに独立した格納にはならない。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html"
      },
      {
        "number": 48,
        "category": "データストア管理",
        "prompt": "空の Redshift テーブルへの初回ロードで、入力データを分析して列ごとに圧縮エンコードを自動選択したい。COPY のどの指定が目的に合うか。",
        "choices": [
          "COMPUPDATE OFF",
          "GZIP",
          "NOLOAD",
          "COMPUPDATE ON"
        ],
        "correct": 3,
        "reasons": [
          "ロード時の自動圧縮分析を行わない指定である。",
          "入力ファイルを解凍するための指定で、表の列の圧縮方式とは別である。",
          "ファイルを検査するだけで初回ロードを実行しない。",
          "空の表に対し入力サンプルを分析して圧縮方式を選択する。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-use-auto-compression.html"
      },
      {
        "number": 49,
        "category": "データストア管理",
        "prompt": "DynamoDB で数万台の端末がほぼ同頻度で測定値を送る。端末別の時系列検索を行い、書き込みの集中を避けたい。ソートキーを測定日時とするとパーティションキーはどれがよいか。",
        "choices": [
          "端末ID",
          "全台共通の会社名",
          "測定日の年月",
          "国内と海外の2区分"
        ],
        "correct": 0,
        "reasons": [
          "多数の値へ書き込みを分散し、端末単位の検索もできる。",
          "すべての書き込みが一つのキーに集中する。",
          "同時期の書き込みが同じ月に集中する。",
          "キーの種類が少なく、多数の端末を十分に分散しにくい。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html"
      },
      {
        "number": 50,
        "category": "データストア管理",
        "prompt": "S3 に保管した大量の画像について、キーとサイズ、ストレージクラスを毎週ファイルで受け取りたい。自前で一覧取得を繰り返さない方法はどれか。",
        "choices": [
          "S3 イベント通知だけを有効にする",
          "S3 の合計保存容量を監視する",
          "アクセスログを集計する",
          "S3 Inventory を週次で設定する"
        ],
        "correct": 3,
        "reasons": [
          "新たな操作の通知だけでは変更のない既存画像も含む一覧にならない。",
          "合計値から個別のキーやサイズは分からない。",
          "アクセスされなかった画像が一覧から漏れる可能性がある。",
          "対象のオブジェクトと選択したメタデータを定期レポートとして受け取れる。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-inventory.html"
      },
      {
        "number": 51,
        "category": "データストア管理",
        "prompt": "承認済みの Glue Data Catalog の列定義を維持したい。クローラーで既存表の型の変化を検出しても、自動更新せず記録だけにする設定はどれか。",
        "choices": [
          "UpdateBehavior を UPDATE_IN_DATABASE にする",
          "スケジュールを完全に停止する",
          "SchemaChangePolicy の UpdateBehavior を LOG にする",
          "出力先データベース名だけを変更する"
        ],
        "correct": 2,
        "reasons": [
          "検出した変更をカタログに反映する設定になる。",
          "検出そのものが行われず変更を記録できない。",
          "既存定義を自動更新せず変更をログに残せる。",
          "管理対象の既存表に対する更新方針は指定されない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/crawler-schema-changes-prevent.html"
      },
      {
        "number": 52,
        "category": "データストア管理",
        "prompt": "Athena で使う Iceberg テーブルに小さなデータファイルが増え、読み取り時のファイル処理が負担になった。表の内容を保ち、ファイルを大きくまとめたい。",
        "choices": [
          "OPTIMIZE でデータを BIN_PACK 方式で書き直す",
          "SELECT に LIMIT を加える",
          "列名だけを変更する",
          "過去のスナップショットを参照する"
        ],
        "correct": 0,
        "reasons": [
          "小さなデータファイルを統合し、読み取り対象のファイル数を減らせる。",
          "返す行数を制限するだけで保存済みファイルは統合されない。",
          "スキーマ上の名前を変えても物理ファイルはまとまらない。",
          "古い版を読むだけで現在のファイル配置は変わらない。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/optimize-statement.html"
      },
      {
        "number": 53,
        "category": "データ運用とサポート",
        "prompt": "Redshift の表で大量の行を削除した。自動処理を待たずに削除済み行の領域を回収し、今回は再ソートを省きたい。どの操作を選ぶか。",
        "choices": [
          "VACUUM SORT ONLY",
          "VACUUM DELETE ONLY",
          "ANALYZE",
          "VACUUM FULL"
        ],
        "correct": 1,
        "reasons": [
          "並べ替えを行う指定で、削除済み領域の回収が目的ではない。",
          "削除済みの行が占める領域を回収し、ソート処理は行わない。",
          "統計情報を更新しても削除済み領域は回収しない。",
          "領域回収に加え、必要に応じてソートも行うため今回の条件から外れる。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/r_VACUUM_command.html"
      },
      {
        "number": 54,
        "category": "データ運用とサポート",
        "prompt": "Athena で大規模な結合クエリを実行する前に、データを実際にスキャンせず実行計画を確認したい。何を使うか。",
        "choices": [
          "EXPLAIN ANALYZE",
          "通常の SELECT を最後まで実行する",
          "結果のダウンロード",
          "EXPLAIN"
        ],
        "correct": 3,
        "reasons": [
          "実行時の統計を得るために対象のクエリを実際に実行する。",
          "結果の取得には実データの読み取りが発生する。",
          "実行済みの結果を取得する操作で事前の計画確認には使えない。",
          "対象のクエリを実行せずに計画を確認できる。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/query-plans.html"
      },
      {
        "number": 55,
        "category": "データ運用とサポート",
        "prompt": "プロビジョンドモードの Kinesis Data Streams で一つのシャードの書き込み容量が不足した。多数の異なるキーに負荷が均等に分かれている。該当範囲を二つに分けて容量を増やす操作はどれか。",
        "choices": [
          "隣接シャードの結合",
          "シャードの分割",
          "保持期間の延長",
          "読み取り側の拡張ファンアウト"
        ],
        "correct": 1,
        "reasons": [
          "シャード数を減らすため容量を増やす目的に合わない。",
          "元のハッシュキー範囲を分けて複数のシャードに負荷を分散できる。",
          "履歴を残す期間は変わるが書き込み容量は増えない。",
          "コンシューマーの読み取り帯域に関する機能である。"
        ],
        "reference": "https://docs.aws.amazon.com/streams/latest/dev/kinesis-using-sdk-java-resharding-strategies.html"
      },
      {
        "number": 56,
        "category": "データ運用とサポート",
        "prompt": "Glue 内でクローラーの成功後に整形ジョブを開始し、さらにその成功後に集計ジョブを実行する。処理全体を一つの実行単位として追跡したい。",
        "choices": [
          "各処理に5分間隔の独立した時刻指定を行う",
          "ジョブ名に連番を付ける",
          "Glue ワークフローと条件付きトリガー",
          "三つの処理に同じタグを付ける"
        ],
        "correct": 2,
        "reasons": [
          "前の処理が遅れたり失敗したりしても後続が始まり得る。",
          "名称の順番では実行の依存関係は設定されない。",
          "ジョブとクローラーの依存関係を定義して一連の進行状況を確認できる。",
          "分類には使えるが前処理の成功を判定して起動しない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html"
      },
      {
        "number": 57,
        "category": "データセキュリティとガバナンス",
        "prompt": "Redshift の同じ売上表を複数の地域担当者が利用する。担当者には全列を見せるが、担当地区に一致する行だけをデータベース側で返したい。",
        "choices": [
          "行レベルセキュリティのポリシーを適用する",
          "列単位の参照権限だけを使う",
          "地域名の表示だけをマスクする",
          "集計用のソートキーを地区にする"
        ],
        "correct": 0,
        "reasons": [
          "利用者に応じた条件でアクセス可能な行を絞れる。",
          "列の選別だけでは同じ列に含まれる他地区の行を除外できない。",
          "他地区の金額などは残るため行の制限にならない。",
          "並び順は閲覧権限を制御しない。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/t_rls.html"
      },
      {
        "number": 58,
        "category": "データセキュリティとガバナンス",
        "prompt": "Athena の分析チームで、クライアント側の指定にかかわらず、クエリ結果の出力先と暗号化を統一したい。S3 に結果を保存する構成で何を設定するか。",
        "choices": [
          "各端末で既定値を案内するだけにする",
          "クエリ履歴の表示期間をそろえる",
          "ワークグループで結果設定を指定し、クライアント側設定の上書きを有効にする",
          "入力テーブルの場所だけを変更する"
        ],
        "correct": 2,
        "reasons": [
          "端末で異なる設定が指定されたときに統一を強制できない。",
          "履歴の表示は結果の保存先に影響しない。",
          "ワークグループの結果保存先や暗号化設定を優先できる。",
          "入力の場所とクエリ結果の保存先は独立している。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html"
      },
      {
        "number": 59,
        "category": "データセキュリティとガバナンス",
        "prompt": "S3 の監査ファイルについて、指定した保持期限までは管理者も対象バージョンを完全削除できず、保持期間も短縮できないようにする。どの設定が適切か。",
        "choices": [
          "ガバナンスモード",
          "バージョニングだけ",
          "ライフサイクルの有効期限だけ",
          "S3 Object Lock のコンプライアンスモード"
        ],
        "correct": 3,
        "reasons": [
          "特別な権限がある場合の例外を許すため、例外を認めない要件に合わない。",
          "履歴の保存はできるが、特定の版を期限まで保護する設定ではない。",
          "将来の削除時期を定めても期限前の削除禁止にはならない。",
          "保持期間中は対象バージョンの完全削除や保持期限の短縮ができない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html"
      },
      {
        "number": 60,
        "category": "データセキュリティとガバナンス",
        "prompt": "大きな集計ファイルをアプリ内で暗号化する。AWS KMS でデータキーを生成して使った後、復号に備えてファイルの暗号文と一緒に保管するものはどれか。",
        "choices": [
          "平文のデータキー",
          "KMS キーで暗号化されたデータキー",
          "データキーのハッシュ値だけ",
          "KMS キーの識別子だけ"
        ],
        "correct": 1,
        "reasons": [
          "暗号文と鍵が同時に読める状態になり保護の目的を損なう。",
          "権限のある処理が後でデータキーを復号できる。平文のデータキーは使用後に破棄する。",
          "ハッシュ値から復号に必要な元の鍵は復元できない。",
          "どの鍵で保護したかは分かっても生成したデータキー自体は取り戻せない。"
        ],
        "reference": "https://docs.aws.amazon.com/kms/latest/developerguide/data-keys.html"
      },
      {
        "number": 61,
        "category": "データストア管理",
        "prompt": "S3 の売上表に Hive 互換の区画を複数追加した。Athena の既存テーブルではパーティションプロジェクションを使わず、追加した区画名を個別に列挙せずにテーブル配下を走査して未登録の区画をカタログに追加したい。どれを使うか。",
        "choices": [
          "SHOW PARTITIONS",
          "MSCK REPAIR TABLE",
          "DROP TABLE",
          "SHOW CREATE TABLE"
        ],
        "correct": 1,
        "reasons": [
          "登録済みの区画を一覧表示する操作で、新しい区画は登録しない。",
          "S3 のテーブル配下から Hive 互換の区画を検出して追加する。削除済み区画の登録を消す操作ではない。",
          "既存の表定義が削除されるため、定義を維持したままの区画追加には使えない。",
          "表の作成文を確認するだけでカタログは更新されない。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/msck-repair-table.html"
      },
      {
        "number": 62,
        "category": "データの取り込みと変換",
        "prompt": "JSON の売上記録を Amazon Data Firehose から S3 に Parquet で配信したい。対応する列定義は Glue Data Catalog にある。独自コードを書かずに変換するにはどうするか。",
        "choices": [
          "出力ファイルの拡張子だけを変更する",
          "GZIP 圧縮だけを有効にする",
          "店舗コードで出力先を分けるだけにする",
          "レコード形式変換でカタログのスキーマと Parquet 出力を指定する"
        ],
        "correct": 3,
        "reasons": [
          "ファイル名を変えても中身は JSON のままである。",
          "圧縮してもデータ形式は変換されない。",
          "保存場所の選択とファイル形式の変換は別の設定である。",
          "入力の JSON を解釈し、指定したスキーマで列指向形式に変換できる。"
        ],
        "reference": "https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html"
      },
      {
        "number": 63,
        "category": "データの取り込みと変換",
        "prompt": "AWS DMS で sales スキーマの全表を移行するが、作業用の scratch 表だけは対象外にしたい。今後追加される表名の列挙も避けたい。",
        "choices": [
          "選択ルールで sales の全表を含め、scratch を除外する",
          "scratch の列名を変換する",
          "既知の業務表を一つずつ指定する",
          "sales 全体を除外する"
        ],
        "correct": 0,
        "reasons": [
          "対象を広く指定し、その中の特定表を除外できる。",
          "列名を変えても表は移行対象に残る。",
          "表が増えるたびに対象一覧の保守が必要になる。",
          "移行したい業務表まで除かれる。"
        ],
        "reference": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TableMapping.SelectionTransformation.Selections.html"
      },
      {
        "number": 64,
        "category": "データの取り込みと変換",
        "prompt": "Glue のジョブ定義で設定した引数を、個々の実行に渡す Arguments より常に優先したい。どこにその値を定義するか。",
        "choices": [
          "DefaultArguments",
          "実行ごとの Arguments のみ",
          "NonOverridableArguments",
          "ジョブの説明欄"
        ],
        "correct": 2,
        "reasons": [
          "既定値は実行時の指定で置き換えられる。",
          "呼び出し側ごとに値が変わり得る。",
          "ジョブ定義のこの値は実行時の同名引数より優先される。",
          "説明はジョブ引数として解決されない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html"
      },
      {
        "number": 65,
        "category": "データの取り込みと変換",
        "prompt": "Kinesis Producer Library で多数の小さい利用者レコードを送信する。API 呼び出しをまとめるだけでなく、一つの Kinesis Data Streams レコードに複数の利用者レコードを格納する機能はどれか。",
        "choices": [
          "Collection",
          "Aggregation",
          "シャード分割",
          "保持期間の延長"
        ],
        "correct": 1,
        "reasons": [
          "複数のストリームレコードを一つの PutRecords 要求にまとめる処理である。",
          "複数の利用者レコードを一つのストリームレコードにまとめる。",
          "書き込み先の区画数を増やすがレコードを統合しない。",
          "送信済みの記録を残す時間が変わるだけである。"
        ],
        "reference": "https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-concepts.html"
      },
      {
        "number": 66,
        "category": "データの取り込みと変換",
        "prompt": "Step Functions で売上集計と返品集計という別々の固定処理を並行して開始し、両方が成功してから日報を作る。どのステートが適切か。",
        "choices": [
          "Choice",
          "Wait",
          "Pass",
          "Parallel"
        ],
        "correct": 3,
        "reasons": [
          "条件に従って遷移先を一つ選ぶ。",
          "時間の経過を待つだけで二つの処理の完了は確認しない。",
          "入力の受け渡しや加工に使い、並行処理を開始しない。",
          "分岐ごとに異なる処理を定義でき、すべての分岐の終了を待って次へ進む。"
        ],
        "reference": "https://docs.aws.amazon.com/step-functions/latest/dg/state-parallel.html"
      },
      {
        "number": 67,
        "category": "データの取り込みと変換",
        "prompt": "Redshift の取込用テーブルに商品IDごとに1行の最新価格がある。本表で同じIDの価格を更新し、未登録のIDは追加したい。一つの文で行うにはどれか。",
        "choices": [
          "INSERT で全件を追加する",
          "UPDATE で一致する商品だけを更新する",
          "MERGE で一致時に UPDATE、不一致時に INSERT を指定する",
          "本表を空にして取込分だけを入れる"
        ],
        "correct": 2,
        "reasons": [
          "既存商品の行も追加され、元の価格を更新できない。",
          "未登録の商品は作成されない。",
          "照合結果によって既存行の更新と新規行の追加を分けられる。",
          "今回変更がなかった既存商品が失われる。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/r_MERGE.html"
      },
      {
        "number": 68,
        "category": "データの取り込みと変換",
        "prompt": "S3 で商品画像が作成されたイベントを既存の SQS FIFO キューへ送りたい。独自の中継コードを作らず、対応する配信経路を選ぶとどれか。",
        "choices": [
          "S3 の通知先に SQS FIFO キューを直接指定する",
          "S3 のイベントを EventBridge に送り、ルールのターゲットに FIFO キューを指定する",
          "S3 の直接通知先を SNS FIFO トピックにする",
          "S3 Inventory だけを有効にする"
        ],
        "correct": 1,
        "reasons": [
          "S3 の直接通知は SQS FIFO に対応しない。",
          "EventBridge を介すると FIFO キューを配信先にできる。",
          "S3 の直接通知でサポートされる SNS トピックは標準タイプである。",
          "定期的な一覧生成であり作成イベントをキューへ送らない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-event-types-and-destinations.html"
      },
      {
        "number": 69,
        "category": "データストア管理",
        "prompt": "単一リージョンの DynamoDB で注文更新の成功直後に、主キーで同じ注文の最新状態を読みたい。後続の書き込みはない。どの方法が適切か。",
        "choices": [
          "ベーステーブルで GetItem の ConsistentRead を true にする",
          "既定の結果整合性で GetItem を実行する",
          "グローバルセカンダリインデックスで強い整合性を指定する",
          "書き込み容量だけ増やす"
        ],
        "correct": 0,
        "reasons": [
          "強い整合性のある読み取りで、成功済みの書き込みを反映した値を取得できる。",
          "直後は以前の値を返す可能性がある。",
          "このインデックスは結果整合性の読み取りだけに対応する。",
          "容量設定は読み取りの整合性を切り替えない。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html"
      },
      {
        "number": 70,
        "category": "データストア管理",
        "prompt": "Redshift の新しい表で、利用される結合条件や検索条件がまだ分からない。実際のワークロードを基に分散方法とソートキーの両方を自動調整させたい。",
        "choices": [
          "DISTSTYLE と SORTKEY の両方を AUTO にする",
          "両方のキーを手動で固定する",
          "圧縮方式だけ自動選択する",
          "統計情報の更新だけを行う"
        ],
        "correct": 0,
        "reasons": [
          "自動テーブル最適化の対象とし、利用状況に応じた調整を任せられる。",
          "固定した指定は自動選択に任せる条件に合わない。",
          "列のエンコードと分散・並び順の選択は別の機能である。",
          "実行計画の見積もりには役立つが両キーの自動調整は指定できない。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/t_Creating_tables.html"
      },
      {
        "number": 71,
        "category": "データストア管理",
        "prompt": "Athena で複数の表を結合する長い SQL に名前を付け、元データを複製せずに各チームから表のように参照したい。",
        "choices": [
          "CTAS で結果表を作る",
          "UNLOAD で結果を書き出す",
          "通常のビューを作成する",
          "SQL を個人のメモに保存する"
        ],
        "correct": 2,
        "reasons": [
          "結果データが別に保存される。",
          "抽出時点のデータファイルが生成される。",
          "クエリの定義を論理的な表として再利用できる。",
          "他のクエリが表名として参照できない。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/views.html"
      },
      {
        "number": 72,
        "category": "データストア管理",
        "prompt": "S3 に保存する大きな分析ファイルは、頻繁に参照される時期がファイルごとに異なり、事前に予測できない。アクセス状況に応じて自動で階層を移したい。",
        "choices": [
          "S3 Standard に固定する",
          "作成30日後に一律移行する",
          "S3 のバージョニングを有効にする",
          "S3 Intelligent-Tiering"
        ],
        "correct": 3,
        "reasons": [
          "保存期間中にアクセス頻度が下がっても階層は固定される。",
          "最近も利用中のファイルまで日数だけで移行される。",
          "変更履歴の保持と利用頻度に応じた階層化は別である。",
          "オブジェクトのアクセスパターンに応じて自動的に階層を調整する。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
      },
      {
        "number": 73,
        "category": "データ運用とサポート",
        "prompt": "Redshift のワークロード管理で、実行時間の基準を超えたクエリを調査対象に記録したい。処理は中断せず、優先度も変えない。クエリモニタリングルールのどのアクションを使うか。",
        "choices": [
          "abort",
          "log",
          "hop",
          "change_query_priority"
        ],
        "correct": 1,
        "reasons": [
          "対象クエリを停止するため継続条件に合わない。",
          "ルールに一致した記録を残し、クエリは継続する。",
          "対象を別のキューに移すための処理で、記録だけにとどまらない。",
          "クエリの優先度を変更する目的のアクションである。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/cm-c-wlm-query-monitoring-rules.html"
      },
      {
        "number": 74,
        "category": "データ運用とサポート",
        "prompt": "毎晩の Glue ジョブが昨夜だけ失敗した。再実行する前に、その回のエラーメッセージと出力ログを確認したい。どこから調べるか。",
        "choices": [
          "最新のジョブ定義だけを確認する",
          "Data Catalog のテーブル数を調べる",
          "Glue のジョブ実行モニタリングで失敗した実行を選んでログを開く",
          "次回のスケジュールを確認する"
        ],
        "correct": 2,
        "reasons": [
          "設定は分かるが昨夜の実行ログは含まれない。",
          "定義の数から失敗時のメッセージは取得できない。",
          "実行単位で状態やエラー、該当するログを確認できる。",
          "起動予定では過去の実行中のエラーを確認できない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/view-job-runs.html"
      },
      {
        "number": 75,
        "category": "データ運用とサポート",
        "prompt": "Athena の処理完了までの時間が伸びた。クエリの実行開始前にキューで待った時間だけを調べたい。QueryExecutionStatistics のどの値を見るか。",
        "choices": [
          "QueryQueueTimeInMillis",
          "EngineExecutionTimeInMillis",
          "TotalExecutionTimeInMillis",
          "DataScannedInBytes"
        ],
        "correct": 0,
        "reasons": [
          "実行リソースを待ってキューにいた時間を表す。",
          "エンジンでの実行に要した時間を示す。",
          "待ち時間以外も含めた全体の時間である。",
          "読み取ったデータ量であり時間ではない。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/APIReference/API_QueryExecutionStatistics.html"
      },
      {
        "number": 76,
        "category": "データ運用とサポート",
        "prompt": "平日の昼に多く休日に少ない注文件数を CloudWatch に記録している。曜日や時間帯による通常の変動を考慮し、普段の範囲から外れたときだけ通知したい。",
        "choices": [
          "全時間帯で同じ固定しきい値を使う",
          "グラフの縦軸だけ自動調整する",
          "アラームの名前に曜日を加える",
          "異常検出モデルの予測範囲を使うアラーム"
        ],
        "correct": 3,
        "reasons": [
          "曜日ごとに変わる基準には追従しない。",
          "見た目が変わるだけで通知の判定には使われない。",
          "名前の変更で判定条件は変化しない。",
          "過去の傾向や周期性を考慮して通常の範囲を推定できる。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html"
      },
      {
        "number": 77,
        "category": "データ運用とサポート",
        "prompt": "AWS DMS で対応する二つのDB間を移行した。主キーがある対象表について、件数は同じでも各行の値が一致しているか確認したい。",
        "choices": [
          "移行先の行数だけ確認する",
          "レプリケーションの遅延値だけを確認する",
          "タスクの終了時刻だけを確認する",
          "DMS のデータ検証を有効にする"
        ],
        "correct": 3,
        "reasons": [
          "同じ件数でも列の値が異なる場合を見落とす。",
          "反映の遅れと値の一致は別の観点である。",
          "完了時刻は移行後の値が一致した証拠にならない。",
          "ソースとターゲットの対応する行を比較し、不一致を報告できる。"
        ],
        "reference": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html"
      },
      {
        "number": 78,
        "category": "データセキュリティとガバナンス",
        "prompt": "複数の分析チームが同じ S3 汎用バケットを使う。データのコピーは増やさず、チームごとに異なる名前の接続先とアクセス方針を持たせたい。",
        "choices": [
          "バケット内のフォルダー名だけ変える",
          "チーム別に S3 アクセスポイントを作り、それぞれにポリシーを設定する",
          "チーム別のタグを付けるだけにする",
          "チームごとにバケットを複製する"
        ],
        "correct": 1,
        "reasons": [
          "名前を変えるだけでは個別の接続先や許可条件にならない。",
          "同じバケットに対して個別のエンドポイントと許可条件を管理できる。バケット側の許可とも整合させる。",
          "タグだけではエンドポイントも権限も作成されない。",
          "データのコピーを増やさない条件に反する。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points.html"
      },
      {
        "number": 79,
        "category": "データセキュリティとガバナンス",
        "prompt": "Redshift のプロビジョニング済みクラスターから COPY で指定の S3 プレフィックスだけを読みたい。SQL に長期のアクセスキーを書かずに必要な権限を渡すにはどうするか。",
        "choices": [
          "DB の表に対する INSERT 権限だけを与える",
          "対象ファイル名をマニフェストに書くだけにする",
          "読み取り範囲を限定した IAM ロールをクラスターに関連付けて利用する",
          "クラスターの保存時暗号化だけを有効にする"
        ],
        "correct": 2,
        "reasons": [
          "表への書き込み権限は S3 を読み取る権限にならない。",
          "読み込む対象を指定してもアクセスの許可は付与されない。",
          "ロール経由で一時的な認証情報を利用でき、取得対象も限定できる。",
          "保存データの保護と S3 の読み取り権限は別である。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/copy-usage_notes-access-permissions.html"
      },
      {
        "number": 80,
        "category": "データセキュリティとガバナンス",
        "prompt": "Glue ジョブの S3 出力、CloudWatch Logs、ジョブブックマークの暗号化設定をひとまとめにし、複数のジョブで再利用したい。どれを使うか。",
        "choices": [
          "Glue セキュリティ設定を作成して各ジョブに関連付ける",
          "出力先の S3 バケットの既定の暗号化だけを設定する",
          "ロググループの保持日数を統一する",
          "クローラーのスキーマ変更方針を設定する"
        ],
        "correct": 0,
        "reasons": [
          "三つの保存先に対する暗号化オプションをまとめて管理できる。",
          "CloudWatch Logs やブックマークの設定は含まれない。",
          "保存期間と暗号化方式は別の設定である。",
          "テーブル定義の更新を扱い、ジョブの暗号化は指定しない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/encryption-security-configuration.html"
      },
      {
        "number": 81,
        "category": "データの取り込みと変換",
        "prompt": "DynamoDB の注文表でポイントインタイムリカバリが有効になっている。復元可能期間に含まれる昨日の正午時点の全件を、元の表の読み取り容量を消費せずに S3 へ出力したい。どれを使うか。",
        "choices": [
          "DynamoDB の S3 へのフルエクスポートで時点を指定する",
          "現在の表を並列 Scan する",
          "今日から DynamoDB Streams を有効にする",
          "昨日の正午以降の増分だけをエクスポートする"
        ],
        "correct": 0,
        "reasons": [
          "復元可能期間内の指定時点の全件を、テーブルの読み取り容量を消費せずに書き出せる。",
          "現在の表を読み取るため容量を消費し、昨日の状態にも戻らない。",
          "有効化前の全件の状態は得られない。",
          "変更のなかった項目が含まれず、指定時点の全件にはならない。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html"
      },
      {
        "number": 82,
        "category": "データの取り込みと変換",
        "prompt": "海外の撮影拠点から遠方の単一リージョンにある S3 汎用バケットへ大容量の動画を送る。既存の保存先は変えず、近くのエッジ拠点から AWS のネットワークを利用する方式を試したい。",
        "choices": [
          "S3 クロスリージョンレプリケーション",
          "S3 Transfer Acceleration",
          "S3 Intelligent-Tiering",
          "S3 バージョニング"
        ],
        "correct": 1,
        "reasons": [
          "格納済みのデータを別リージョンに複製するための機能である。",
          "専用の転送先を使い、最寄りのエッジロケーションを経由してバケットに転送できる。",
          "格納後のアクセス頻度に応じた階層管理で、アップロード経路は変わらない。",
          "過去の版を保持する機能であり転送経路は変更しない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html"
      },
      {
        "number": 83,
        "category": "データの取り込みと変換",
        "prompt": "社内の NFS ファイルサーバーから S3 に毎晩データを取り込みたい。エージェントを設置でき、転送のスケジュールと整合性検証をマネージドサービスに任せたい。",
        "choices": [
          "AWS DMS の変更データキャプチャ",
          "S3 Inventory",
          "AWS Glue クローラー",
          "AWS DataSync"
        ],
        "correct": 3,
        "reasons": [
          "データベース変更の取得を目的とし、一般の NFS ファイル同期とは異なる。",
          "既にバケットにあるオブジェクトの一覧を生成する。",
          "スキーマの調査が目的で、ファイルの定期コピーを管理しない。",
          "NFS と S3 の間の転送タスクを設定し、定期実行やデータの検証を行える。"
        ],
        "reference": "https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html"
      },
      {
        "number": 84,
        "category": "データの取り込みと変換",
        "prompt": "Glue Data Catalog に日付別のパーティションが登録済みである。Glue の Spark ジョブで前日分だけを読みたい。S3 の不要なファイルを読み込む前に対象を限定するにはどうするか。",
        "choices": [
          "全件をメモリに読み込んでから前日分を抽出する",
          "出力ファイルを日付別にする",
          "カタログから読む際に push_down_predicate で日付の条件を指定する",
          "変換後のデータを日付で並べ替える"
        ],
        "correct": 2,
        "reasons": [
          "不要なファイルの読み取りが先に発生する。",
          "保存先を分けても入力時の走査量は減らない。",
          "登録済みのパーティション情報を使って読み込み対象を絞れる。",
          "処理順は変わるが入力時の対象は変わらない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-pushdown.html"
      },
      {
        "number": 85,
        "category": "データの取り込みと変換",
        "prompt": "Redshift から UNLOAD で集計結果を S3 に分割出力する。後続の処理に、今回書き出したファイルの URL 一覧を出力時に渡したい。どのオプションを使うか。",
        "choices": [
          "MANIFEST",
          "HEADER",
          "DELIMITER",
          "GZIP"
        ],
        "correct": 0,
        "reasons": [
          "出力されたファイルを列挙したマニフェストを生成できる。",
          "各ファイルに列名の行を追加する設定である。",
          "出力する項目の区切り文字を指定する。",
          "出力データを圧縮するがファイルの一覧を生成しない。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/r_UNLOAD.html"
      },
      {
        "number": 86,
        "category": "データの取り込みと変換",
        "prompt": "Kinesis Data Streams の注文イベントを Redshift に低遅延で取り込みたい。S3 への中間ファイル出力を省き、Redshift 側でストリームを直接取り込む方法はどれか。",
        "choices": [
          "S3 の日次ファイルに対する COPY を予約する",
          "UNLOAD でイベントを書き出す",
          "ストリーミング取り込み用のマテリアライズドビューを作成する",
          "既存の売上表をデータ共有する"
        ],
        "correct": 2,
        "reasons": [
          "中間保存と日次処理が必要になる。",
          "Redshift から外部へ出力する方向の処理である。",
          "外部スキーマでストリームを参照し、ビューの更新によりイベントを取り込める。",
          "保存済みの表は共有できるが新しいイベントをストリームから取得しない。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html"
      },
      {
        "number": 87,
        "category": "データの取り込みと変換",
        "prompt": "Step Functions の JSONPath を使う処理で、タスクの応答から必要な集計件数だけを抜き出し、ResultPath で元の入力に結合する前に結果を整形したい。",
        "choices": [
          "InputPath",
          "ResultSelector",
          "Parameters",
          "OutputPath"
        ],
        "correct": 1,
        "reasons": [
          "タスク実行前の入力に作用するため、まだ応答は存在しない。",
          "タスク結果を選択・整形してから ResultPath の処理に渡せる。",
          "タスクへ渡す引数を組み立てるための指定である。",
          "結果と入力を結合した後に出力範囲を絞るため、指定した順序にならない。"
        ],
        "reference": "https://docs.aws.amazon.com/step-functions/latest/dg/input-output-inputpath-params.html"
      },
      {
        "number": 88,
        "category": "データストア管理",
        "prompt": "Athena の通常の Hive 外部表に INSERT INTO で毎分数行ずつ追記したところ、S3 に小さなファイルが急増した。原因と改善策の組み合わせはどれか。",
        "choices": [
          "既存ファイルの末尾に追記されるので、実行回数を増やす",
          "検索結果のキャッシュが原因なので再利用を無効にする",
          "テーブル名が短いため名前を長くする",
          "実行ごとに新しいファイルが作られるので、複数回分をまとめて追記する"
        ],
        "correct": 3,
        "reasons": [
          "新規ファイルの生成が増え、目的に反する。",
          "参照結果の再利用は対象表の追記ファイルをまとめない。",
          "テーブル名の長さと書き込みファイル数は関係しない。",
          "既存ファイルに直接書き足す方式ではないため、書き込み回数の削減が有効である。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/insert-into.html"
      },
      {
        "number": 89,
        "category": "データストア管理",
        "prompt": "稼働中の DynamoDB テーブルにグローバルセカンダリインデックスを追加した。既存データの取り込み中で状態は CREATING である。新しいインデックスを使う検索への切り替え時点はいつか。",
        "choices": [
          "インデックスの状態が ACTIVE になった後",
          "作成要求が受理された直後",
          "既存データの取り込みが始まった直後",
          "元テーブルの状態だけが ACTIVE になったとき"
        ],
        "correct": 0,
        "reasons": [
          "構築が完了し ACTIVE になればインデックスを検索できる。",
          "作成処理の受付は構築完了を意味しない。",
          "バックフィル中はまだインデックスに対して Query を実行できない。",
          "元テーブルとは別にインデックスの状態を確認する必要がある。"
        ],
        "reference": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.OnlineOps.html"
      },
      {
        "number": 90,
        "category": "データストア管理",
        "prompt": "同じリージョンの別アカウントの S3 バケットに、今後届く請求データを非同期で自動複製したい。両バケットのバージョニングと必要な権限は設定済みである。",
        "choices": [
          "クロスリージョンレプリケーション（CRR）",
          "S3 アクセスポイント",
          "ライフサイクルの移行ルール",
          "同一リージョンレプリケーション（SRR）"
        ],
        "correct": 3,
        "reasons": [
          "異なるリージョン間の複製に使う。",
          "同じデータへの入口を作るが別バケットにコピーは残らない。",
          "保存クラスを変更する設定で、別アカウントのバケットに複製しない。",
          "同じリージョン内の別バケットへ新規オブジェクトを複製できる。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html"
      },
      {
        "number": 91,
        "category": "データストア管理",
        "prompt": "同じリージョンの二つの Redshift クラスターで、集計チームが管理する最新の表を別の分析チームから参照したい。チームごとに計算資源を分け、定期コピーも省くにはどうするか。",
        "choices": [
          "毎晩スナップショットを復元する",
          "S3 に書き出して別クラスターへ再ロードする",
          "Redshift データ共有を使う",
          "全員が同じクラスターへ接続する"
        ],
        "correct": 2,
        "reasons": [
          "復元時点のコピーになるため以降の更新は反映されない。",
          "コピー処理とその実行管理が必要になる。",
          "データを複製せずに別のクラスターの計算資源から共有データを参照できる。",
          "データは共通になるが計算資源を分ける条件を満たさない。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html"
      },
      {
        "number": 92,
        "category": "データストア管理",
        "prompt": "Glue Data Catalog に膨大な数の区画がある。GetPartitions に地域と日付の条件を指定しても、区画メタデータの取得に時間がかかる。条件に合う区画の探索を速める仕組みはどれか。",
        "choices": [
          "よく使う条件に合わせたパーティションインデックス",
          "ファイル本文の圧縮率を上げる",
          "クローラーの実行を増やす",
          "出力先のバケットを変更する"
        ],
        "correct": 0,
        "reasons": [
          "索引を使って検索候補を絞り、全区画を取得してから選別する負担を減らせる。",
          "データファイルのサイズを変えてもカタログの区画探索は改善しない。",
          "登録頻度が上がっても検索用の索引は作られない。",
          "処理後の保存先は入力のメタデータ探索に影響しない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/partition-indexes.html"
      },
      {
        "number": 93,
        "category": "データ運用とサポート",
        "prompt": "Athena に同じ集計を誤って二重に送信した。後から送信した実行の ID は分かっており、まだ実行中である。先の集計を残し、後の実行だけを中止する API はどれか。",
        "choices": [
          "GetQueryExecution",
          "StopQueryExecution",
          "GetQueryResults",
          "ListQueryExecutions"
        ],
        "correct": 1,
        "reasons": [
          "実行の状態や統計を取得するだけで停止はしない。",
          "対象の QueryExecutionId を指定してその実行の停止を要求できる。",
          "結果を取得する操作で、実行の制御は行わない。",
          "実行IDの一覧を返す操作である。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/APIReference/API_StopQueryExecution.html"
      },
      {
        "number": 94,
        "category": "データ運用とサポート",
        "prompt": "Redshift のプロビジョニング済みメインクラスターで、現在実行中のクエリを調べたい。リーダーノードだけで完結する処理は対象外とする。どの表を見るか。",
        "choices": [
          "STL_LOAD_ERRORS",
          "STL_CONNECTION_LOG",
          "STL_VACUUM",
          "STV_INFLIGHT"
        ],
        "correct": 3,
        "reasons": [
          "過去のロードエラーの記録が対象である。",
          "接続の履歴であり、接続中でもクエリ実行中とは限らない。",
          "テーブル整理の記録で通常の実行中クエリの一覧ではない。",
          "クラスターで実行中のクエリを確認できる。リーダーノードだけの処理は含まない。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/dg/r_STV_INFLIGHT.html"
      },
      {
        "number": 95,
        "category": "データ運用とサポート",
        "prompt": "AWS Organizations の複数アカウントにまたがり、S3 の保存容量やオブジェクト数の推移をバケット別に比較したい。独自の集計基盤を作らずに使えるダッシュボードはどれか。",
        "choices": [
          "S3 Inventory の単一レポート",
          "S3 Storage Lens",
          "CloudTrail イベント履歴",
          "Glue ジョブ実行モニター"
        ],
        "correct": 1,
        "reasons": [
          "個別のオブジェクト一覧であり、組織全体の時系列ダッシュボードではない。",
          "組織を対象にストレージの利用状況を集計し、バケットなどの単位で分析できる。",
          "管理操作の記録が中心で、保管中の全データ量の推移は示さない。",
          "変換ジョブの実行状況が対象で、組織内の保管量は集計しない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html"
      },
      {
        "number": 96,
        "category": "データ運用とサポート",
        "prompt": "対応する Glue ジョブで、一時的な同時実行枠の不足時にすぐ失敗させず、空きが出るまでサービス側で待機させたい。どの設定を有効にするか。",
        "choices": [
          "ジョブブックマーク",
          "スクリプトのログ出力",
          "JobRunQueuingEnabled",
          "出力ファイルの圧縮"
        ],
        "correct": 2,
        "reasons": [
          "過去の入力処理の進捗を管理し、実行枠の待機は制御しない。",
          "診断情報は増えるが実行枠の割り当ては変わらない。",
          "ジョブ実行のキューイングを有効にする。待機には上限があり、必ず開始できる保証ではない。",
          "ジョブ開始後の書き込み方法で、開始待ちの設定ではない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-jobs-runs.html"
      },
      {
        "number": 97,
        "category": "データセキュリティとガバナンス",
        "prompt": "Athena の一時的な分析用ワークグループで、利用者がクエリ結果用の S3 バケットを管理せず、結果へのアクセスをワークグループ単位の IAM 権限で管理したい。",
        "choices": [
          "Athena のマネージドクエリ結果を利用する",
          "利用者ごとに結果用バケットを作成する",
          "入力データの列だけを制限する",
          "クエリ結果の再利用だけを有効にする"
        ],
        "correct": 0,
        "reasons": [
          "結果の保管を Athena に任せ、結果取得権限をワークグループ単位で制御できる。",
          "各バケットのアクセス管理と保管管理が必要になる。",
          "入力の参照範囲を変えても結果の保存方法は指定されない。",
          "以前の結果を再利用する機能で、保管をサービス管理に変更するものではない。"
        ],
        "reference": "https://docs.aws.amazon.com/athena/latest/ug/managed-results.html"
      },
      {
        "number": 98,
        "category": "データセキュリティとガバナンス",
        "prompt": "別アカウントの取引先が S3 汎用バケットに納品する。バケット所有者がすべてのオブジェクトを所有し、ACL を無効にしてポリシーで管理するにはどれを選ぶか。",
        "choices": [
          "バケット所有者優先（Bucket owner preferred）",
          "オブジェクトライター（Object writer）",
          "バケット所有者の強制（Bucket owner enforced）",
          "バケットのバージョニングだけを有効にする"
        ],
        "correct": 2,
        "reasons": [
          "ACL が有効で、書き込み時の指定によって所有者が変わる。",
          "書き込んだアカウントがオブジェクトを所有する。",
          "ACL が無効になり、他アカウントが書き込んだオブジェクトもバケット所有者が所有する。",
          "履歴を残す設定で所有権の方式は変更しない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html"
      },
      {
        "number": 99,
        "category": "データセキュリティとガバナンス",
        "prompt": "Redshift のデータベース監査で、接続の記録だけでなく利用者が実行しようとした SQL を実行前に記録したい。必要なパラメータも有効にする前提で、どのログを使うか。",
        "choices": [
          "接続ログ",
          "ユーザーログ",
          "VPC フローログ",
          "ユーザーアクティビティログ"
        ],
        "correct": 3,
        "reasons": [
          "接続や切断の記録で、各 SQL の本文は対象ではない。",
          "データベースユーザー定義の変更を記録する。",
          "通信のメタデータで、データベースの SQL は記録しない。",
          "各クエリを実行する前に記録する。ログには SQL が含まれるため閲覧先も制限する。"
        ],
        "reference": "https://docs.aws.amazon.com/redshift/latest/mgmt/db-auditing.html"
      },
      {
        "number": 100,
        "category": "データセキュリティとガバナンス",
        "prompt": "S3 のデータを指定 VPC のエンドポイント経由でのみ参照する方針がある。経路と読み取り権限は整備済みで、Glue クローラーにも同じ通信経路を使わせたい。",
        "choices": [
          "クローラーの実行時刻を変更する",
          "対象のサブネットとセキュリティグループを指定した Network 接続をクローラーに関連付ける",
          "カタログのデータベース名を変更する",
          "クローラーに追加の分類器を登録する"
        ],
        "correct": 1,
        "reasons": [
          "開始時刻ではネットワーク経路を選べない。",
          "指定した VPC 内のネットワーク設定で S3 にアクセスする構成にできる。",
          "メタデータの保存先名で通信経路は決まらない。",
          "ファイル形式の判定方法を変えても VPC の選択にはならない。"
        ],
        "reference": "https://docs.aws.amazon.com/glue/latest/dg/connection-S3-VPC.html"
      }
    ]
  }
};
