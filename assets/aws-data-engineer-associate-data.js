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
      }
    ]
  }
};
