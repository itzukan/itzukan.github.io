window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "データ分析",
        "prompt": "BigQueryの売上表は注文日で日ごとにパーティション分割されています。昨日の店舗別売上だけを集計します。全店舗の結果を残しながら、読み取るパーティションを減らすには？",
        "choices": [
          "全期間を集計して結果を10行に制限する",
          "注文日列を昨日の日付に限定してから店舗別に集計する",
          "店舗名順に結果を並べ替える",
          "全期間を集計してから列の表示名を変える"
        ],
        "correct": 1,
        "reasons": [
          "結果の行数を制限しても読み取り対象の日付は絞れません。",
          "パーティション列を対象日に限定すれば、対象外の日の読み取りを省けます。",
          "並べ替えだけでは読み取る期間は変わりません。",
          "表示名は読み取り範囲に影響しません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/best-practices-performance-compute"
      },
      {
        "number": 2,
        "category": "データ準備と取り込み",
        "prompt": "顧客CSVの会員番号「00042」をBigQueryに読み込みます。桁数は会員によって異なり、先頭のゼロも識別に必要です。取り込み時に列をどう定義しますか？",
        "choices": [
          "INT64と明示する",
          "FLOAT64と明示する",
          "STRINGと明示する",
          "全行を数値にしてから文字列に戻す"
        ],
        "correct": 2,
        "reasons": [
          "数値の42になり、元の桁数が失われます。",
          "浮動小数点数でも元の表記は保持できません。",
          "文字列なら元の桁とゼロを保てます。",
          "失ったゼロの数は復元できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-csv"
      },
      {
        "number": 3,
        "category": "データ準備と取り込み",
        "prompt": "注文をBigQueryの改行区切りJSON形式で読み込みます。各注文に複数の明細があり、1注文を1レコードにしたい。どんなファイルを用意しますか？",
        "choices": [
          "明細の配列を含む注文オブジェクトを1行に1件ずつ置く",
          "全注文を一つの巨大な配列で囲む",
          "注文ごとに整形し複数行に改行する",
          "先頭行に列名をカンマ区切りで加える"
        ],
        "correct": 0,
        "reasons": [
          "各行が独立したJSONになり、明細を繰り返し項目として扱えます。",
          "各行が独立した注文オブジェクトになりません。",
          "物理行の途中でオブジェクトが切れます。",
          "JSONオブジェクトでない行が混ざります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-json"
      },
      {
        "number": 4,
        "category": "データ準備と取り込み",
        "prompt": "仕入先から、型情報をファイルに持つ列指向の形式で受け取り、BigQueryに直接ロードしたい。どれが条件に合いますか？",
        "choices": [
          "CSV",
          "改行区切りJSON",
          "Avro",
          "Parquet"
        ],
        "correct": 3,
        "reasons": [
          "区切り文字で値を並べる形式で型定義を持ちません。",
          "行単位のオブジェクトで、列指向ではありません。",
          "スキーマを持ちますがレコード単位の行指向です。",
          "列指向でスキーマを持ち、BigQueryが読み取れます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-parquet"
      },
      {
        "number": 5,
        "category": "データ準備と取り込み",
        "prompt": "アンケートの年齢欄に「回答なし」が混ざります。BigQueryで整数に変換できない文字列だけをNULLにし、他の行は処理するには？",
        "choices": [
          "通常のCASTで全件を整数にする",
          "SAFE_CASTでINT64へ変換する",
          "不明な値をすべて0歳に置き換える",
          "空白だけを除去する"
        ],
        "correct": 1,
        "reasons": [
          "変換できない値があるとクエリが失敗します。",
          "値の変換時に起きるエラーをNULLにできます。",
          "不明と実際の0歳を区別できません。",
          "「回答なし」は空白を除いても整数になりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/conversion_functions"
      },
      {
        "number": 6,
        "category": "データ準備と取り込み",
        "prompt": "住所変更履歴から顧客ごとの最新の1行だけを抽出します。同時刻なら大きい履歴IDを優先し、IDは一意です。どの方法なら確実ですか？",
        "choices": [
          "全顧客を更新時刻順にして先頭1行だけ選ぶ",
          "顧客ごとに更新時刻だけで順位を決める",
          "顧客ごとに住所文字列の最大値を取る",
          "顧客ごとに更新時刻、履歴IDの順で両方を降順にし、ROW_NUMBERが1の行を選ぶ"
        ],
        "correct": 3,
        "reasons": [
          "表全体で1人しか残りません。",
          "同時刻にどちらを選ぶか決まりません。",
          "文字の並びと更新順は一致しません。",
          "同時刻の優先順位も決まり、顧客別に1行を選べます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/numbering_functions"
      },
      {
        "number": 7,
        "category": "データ準備と取り込み",
        "prompt": "広告チームがGoogle AdsのレポートをBigQueryへ毎日取り込みます。対応する転送元を選び、独自の取得プログラムを持たずに定期実行したい。何を使いますか？",
        "choices": [
          "BigQueryの論理ビュー",
          "Lookerの表示フィルタ",
          "BigQuery Data Transfer Service",
          "Cloud Storageの保持ポリシー"
        ],
        "correct": 2,
        "reasons": [
          "利用できるデータに対するクエリを定義するもので、広告データを定期取得しません。",
          "表示範囲を絞る機能です。",
          "対応する外部サービスからの定期転送を設定できます。",
          "ファイルの削除を制限する機能です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/transfer-service-overview"
      },
      {
        "number": 8,
        "category": "データ分析",
        "prompt": "購買明細に同じ会員が何度も登場し、ゲストの会員IDはNULLです。購入した会員の実人数だけを正確に数えるには？",
        "choices": [
          "COUNT(*)",
          "COUNT(DISTINCT 会員ID)",
          "COUNT(会員ID)",
          "MAX(会員ID)"
        ],
        "correct": 1,
        "reasons": [
          "ゲストも含めた全明細の行数です。",
          "NULLを除外し、同じ会員を1回だけ数えます。",
          "NULLは除きますが、リピート購入を重複して数えます。",
          "最大のIDから購入人数は求まりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/aggregate_functions"
      },
      {
        "number": 9,
        "category": "データ分析",
        "prompt": "Lookerの同じダッシュボードで、地域を選ぶと売上と返品の両グラフを切り替え、全国目標だけは固定したい。どう構成しますか？",
        "choices": [
          "地域フィルタの適用先を売上と返品のタイルに限定する",
          "全タイルに地域フィルタを適用する",
          "売上だけに地域条件を固定する",
          "タイルの配置だけを変える"
        ],
        "correct": 0,
        "reasons": [
          "連動するタイルを指定でき、全国目標は影響を受けません。",
          "全国目標まで地域で絞られます。",
          "返品が切り替わらず、地域も選び直せません。",
          "配置はデータの絞り込みに影響しません。"
        ],
        "reference": "https://docs.cloud.google.com/looker/docs/filters-user-defined-dashboards"
      },
      {
        "number": 10,
        "category": "データ分析",
        "prompt": "BigQuery MLで翌週の販売個数を予測します。未使用の評価データで「実績と平均何個ずれるか」を、正負で相殺せず同じ個数の単位で説明する指標は？",
        "choices": [
          "平均二乗誤差（MSE）",
          "平均絶対誤差（MAE）",
          "符号付き誤差の平均",
          "決定係数"
        ],
        "correct": 1,
        "reasons": [
          "二乗するので単位も個数の二乗になります。",
          "誤差の絶対値を平均するので個数のまま説明できます。",
          "過大予測と過小予測が打ち消し合います。",
          "説明できた変動の程度を表し、個数の単位ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/evaluate-overview"
      },
      {
        "number": 11,
        "category": "データ分析",
        "prompt": "各店舗の営業日別売上が1日1行ずつあります。休業日の行はありません。各行に同じ店舗の直前の営業日の売上を添えるには？",
        "choices": [
          "全店舗をまとめて日付昇順で1行前を見る",
          "必ず暦の前日と結合する",
          "店舗ごとに日付昇順でLEADを使い1行後を見る",
          "店舗ごとに日付昇順でLAGを使い1行前を参照する"
        ],
        "correct": 3,
        "reasons": [
          "別店舗の値が混ざります。",
          "休業日の翌日には前日の行がありません。",
          "次の営業日を参照します。",
          "休業日を飛ばして前の営業日を参照できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/navigation_functions"
      },
      {
        "number": 12,
        "category": "パイプライン管理",
        "prompt": "毎朝6時にBigQuery内の前日分を集計し、結果を別テーブルに保存します。処理は単独のクエリで完結し、追加の実行基盤を持ちたくありません。最も簡単な構成は？",
        "choices": [
          "BigQueryのスケジュールされたクエリ",
          "通常のビューを作るだけ",
          "手元のPCから毎朝手動実行",
          "専用VMを作って定期実行"
        ],
        "correct": 0,
        "reasons": [
          "時刻と出力先を指定して定期実行できます。",
          "参照時に計算され、朝6時に結果を保存する設定はありません。",
          "担当者の操作が必要です。",
          "実現はできますが追加の実行基盤が必要です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/scheduling-queries"
      },
      {
        "number": 13,
        "category": "パイプライン管理",
        "prompt": "Dataformで、売上の整形が完了してから集計を開始します。整形時間が日によって変わります。集計の定義で整形済みテーブルをどう参照しますか？",
        "choices": [
          "整形開始の10分後に固定する",
          "ファイル名を実行したい順に並べる",
          "refを使って上流テーブルへの依存関係を定義する",
          "集計と整形を無条件に同時開始する"
        ],
        "correct": 2,
        "reasons": [
          "10分を超えると完了前に集計を始めてしまいます。",
          "名前の順序だけでは依存関係を定義できません。",
          "依存先を先に実行する順序をDataformに伝えられます。",
          "最新の整形結果を使える保証がありません。"
        ],
        "reference": "https://docs.cloud.google.com/dataform/docs/dependencies"
      },
      {
        "number": 14,
        "category": "パイプライン管理",
        "prompt": "Dataformで請求書テーブルを毎晩更新します。請求書番号が重複したら品質テストを失敗させ、原因を調べたい。どの組み込みアサーションを使いますか？",
        "choices": [
          "請求書番号にuniqueKeyを指定",
          "請求書番号にnonNullだけを指定",
          "金額が正の値か確認",
          "発行日が過去か確認"
        ],
        "correct": 0,
        "reasons": [
          "同じキーの行が複数ある場合に検出します。",
          "空でない番号同士の重複は見つかりません。",
          "金額の妥当性と番号の一意性は別です。",
          "同じ番号が複数あっても発行日は正しい場合があります。"
        ],
        "reference": "https://docs.cloud.google.com/dataform/docs/assertions"
      },
      {
        "number": 15,
        "category": "パイプライン管理",
        "prompt": "Dataflowで店舗ログを処理中です。完了が遅いため、どの変換で処理が滞っているか稼働中の状況を確認します。最初にどこを見ますか？",
        "choices": [
          "請求先アカウントの月次総額",
          "出力先のテーブル名だけ",
          "対象ジョブの実行グラフとステップ別の指標",
          "利用者のグループ一覧"
        ],
        "correct": 2,
        "reasons": [
          "個々のステップの進み具合は分かりません。",
          "出力先の識別情報で、処理状況は含みません。",
          "処理段階ごとの入出力や処理量を比較し、調査箇所を絞れます。",
          "アクセス管理用の情報です。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/guides/using-monitoring-intf"
      },
      {
        "number": 16,
        "category": "データ管理",
        "prompt": "取引先にBigQueryの月別集計だけを共有します。元の売上明細には直接アクセスさせず、参照時点の値を見せたい。どの方法が適切ですか？",
        "choices": [
          "元テーブル全体の閲覧権限を付ける",
          "集計用の承認済みビューを別データセットに置き、取引先にはビューの参照を許可",
          "集計クエリの文章だけを渡す",
          "初回だけ集計したファイルを渡す"
        ],
        "correct": 1,
        "reasons": [
          "個別明細まで読めるため過剰です。",
          "ビューに元データの読み取りを認め、利用者には集計結果だけを公開できます。",
          "元データへの権限がないため実行できません。",
          "参照時点の変更が反映されません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/authorized-views"
      },
      {
        "number": 17,
        "category": "データ管理",
        "prompt": "同じBigQuery売上表を東西の営業チームが使います。列は同じまま、所属グループに応じて自分の地域の行だけを読めるようにします。どの仕組みが適切ですか？",
        "choices": [
          "地域列の値だけをマスキング",
          "閲覧画面の初期フィルタだけ設定",
          "テーブルを日付で分割",
          "地域条件と対象グループを設定した行アクセスポリシー"
        ],
        "correct": 3,
        "reasons": [
          "地域名が隠れても他地域の売上行が残ります。",
          "初期表示の指定はデータへのアクセス制御ではありません。",
          "日付による物理的な分割は地域ごとの権限設定になりません。",
          "同じ表でも利用者ごとに対象行を制限できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/row-level-security-intro"
      },
      {
        "number": 18,
        "category": "データ管理",
        "prompt": "研修用のBigQueryテーブルを作成から7日後に自動削除します。同じデータセットにある本番テーブルは残します。どこに期限を設定しますか？",
        "choices": [
          "データセット内の全テーブルに一括設定",
          "研修担当の閲覧権限に期限を設定",
          "研修用テーブル自体の有効期限",
          "テーブルの説明欄に削除日を書くだけ"
        ],
        "correct": 2,
        "reasons": [
          "本番テーブルまで対象になります。",
          "閲覧は終了してもテーブルは残ります。",
          "そのテーブルにだけ削除時刻を設定できます。",
          "説明欄は自動削除を実行しません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/managing-tables"
      },
      {
        "number": 19,
        "category": "データ管理",
        "prompt": "BigQueryの通常テーブルを今朝誤って更新しました。変更前の時刻は分かり、タイムトラベルの対象期間内です。現在の表を残して変更前と比較するには？",
        "choices": [
          "現在の表をそのまま複製する",
          "次回更新まで待つ",
          "表示順を更新日時の古い順にする",
          "タイムトラベルで変更前の時点を指定して読み取る"
        ],
        "correct": 3,
        "reasons": [
          "変更後の値が複製されます。",
          "待つだけでは過去の値に戻りません。",
          "上書き前の値は現在の行の並べ替えでは取得できません。",
          "保持期間内にある過去の状態を参照できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/time-travel"
      },
      {
        "number": 20,
        "category": "データ管理",
        "prompt": "分析担当には顧客表の全行を見せますが、電話番号列は末尾4桁だけを表示します。権限のあるサポート担当は元の番号を確認します。元テーブルを複製しない方法は？",
        "choices": [
          "電話番号列に動的データマスキングを設定し、役割別に権限を与える",
          "元の電話番号を末尾4桁で上書きする",
          "行アクセスポリシーで対象顧客を減らす",
          "番号列を全員の参照対象から外す"
        ],
        "correct": 0,
        "reasons": [
          "利用者の権限に応じ、末尾4桁の表示と元の値の参照を分けられます。",
          "サポート担当も元の番号を参照できません。",
          "全行を見せながら一部の桁だけを隠す要件を満たしません。",
          "分析担当が必要な末尾4桁も確認できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/column-data-masking-intro"
      },
      {
        "number": 21,
        "category": "パイプライン管理",
        "prompt": "各店舗のレジがPub/Subに送った販売イベントを、変換せず既存のBigQueryテーブルへ継続的に保存します。形式と権限は確認済みです。受信用のプログラムや別の処理基盤を運用せずに済む方法は？",
        "choices": [
          "通常のプル型サブスクリプションを作るだけ",
          "BigQueryの論理ビューだけを作る",
          "Pub/SubのBigQueryサブスクリプションで保存先を指定する",
          "自社VMで受信用プログラムを常時動かす"
        ],
        "correct": 2,
        "reasons": [
          "プル型ではメッセージを受け取って保存する処理が必要です。",
          "ビューはクエリの定義で、メッセージを受信して保存しません。",
          "Pub/Subが指定したテーブルへ直接書き込むため、独自の受信処理を管理せずに済みます。",
          "実現できますが、VMと受信用プログラムの運用が必要になります。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/bigquery"
      },
      {
        "number": 22,
        "category": "データ準備と取り込み",
        "prompt": "問い合わせCSVをBigQueryに読み込みます。備考欄は二重引用符で正しく囲まれていますが、欄内に改行があるレコードだけ失敗します。本文を変えずに取り込む設定は？",
        "choices": [
          "先頭行のスキップ数を増やす",
          "引用符内の改行を許可する",
          "不正なレコードの許容数を増やす",
          "区切り文字をタブに変更する"
        ],
        "correct": 1,
        "reasons": [
          "ファイル途中にある改行の扱いは変わりません。",
          "囲まれた改行を含めて一つのフィールドとして扱えます。",
          "該当する問い合わせが欠落する可能性があります。",
          "カンマ区切りの列まで正しく分割できなくなります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-csv"
      },
      {
        "number": 23,
        "category": "データ準備と取り込み",
        "prompt": "仕入先のAmazon S3に毎日届く写真を、ファイルのままCloud Storageに定期転送します。両側の許可は取得済みです。独自サーバーを運用せず転送スケジュールを管理するサービスは？",
        "choices": [
          "BigQuery Data Transfer Serviceでテーブルに取り込む",
          "Database Migration Service",
          "Cloud Storageのライフサイクル管理",
          "Storage Transfer Service"
        ],
        "correct": 3,
        "reasons": [
          "目的の保存先はテーブルではなくバケットです。",
          "データベースの移行を扱います。",
          "既存オブジェクトの削除やクラス変更が中心で、外部からの取得は行いません。",
          "対応するオブジェクトストレージ間の転送を定期実行できます。"
        ],
        "reference": "https://docs.cloud.google.com/storage-transfer/docs/overview"
      },
      {
        "number": 24,
        "category": "データ準備と取り込み",
        "prompt": "稼働中の対応バージョンのMySQLをCloud SQL for MySQLに移します。最初のコピー中も注文が入り、切り替え直前まで変更を反映したい。どの構成が適切ですか？",
        "choices": [
          "Database Migration Serviceの継続移行",
          "移行開始時の一度だけのエクスポート",
          "空のテーブル定義だけを移す",
          "注文数を集計した表だけを転送する"
        ],
        "correct": 0,
        "reasons": [
          "初期コピー後も変更を反映し、差分を減らして切り替えられます。",
          "後から入る注文が含まれません。",
          "既存の注文データが移りません。",
          "個別注文の内容や更新履歴を引き継げません。"
        ],
        "reference": "https://docs.cloud.google.com/database-migration/docs/overview"
      },
      {
        "number": 25,
        "category": "データ準備と取り込み",
        "prompt": "店舗コードの両端に余分な空白が混ざっています。途中の空白と英字の大小は区別して残したい。BigQueryで両端だけを整える関数は？",
        "choices": [
          "REPLACEで全ての空白を除く",
          "LOWER",
          "TRIM",
          "LTRIM"
        ],
        "correct": 2,
        "reasons": [
          "コード途中の必要な空白も消えます。",
          "英字を小文字に変えるため元の区別が失われます。",
          "文字を指定しない場合は両端の空白を除きます。",
          "左端だけが対象で、右端に空白が残ります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/string_functions"
      },
      {
        "number": 26,
        "category": "データ準備と取り込み",
        "prompt": "取引先のシステムがAvroのオブジェクトコンテナファイルを出力します。ファイル内の型情報を利用してBigQueryの新規テーブルに読み込むには？",
        "choices": [
          "ソース形式にAvroを指定して直接ロードする",
          "拡張子だけCSVに変更する",
          "ファイル全体を文字列として1列に入れる",
          "改行区切りJSONとして読む"
        ],
        "correct": 0,
        "reasons": [
          "Avroは内部にスキーマを持ち、ロード時に利用できます。",
          "中身はバイナリのままでCSVにはなりません。",
          "元のフィールドの型を生かせません。",
          "Avroとはレコードの表現が異なります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-avro"
      },
      {
        "number": 27,
        "category": "データ準備と取り込み",
        "prompt": "店舗ごとの売上日を集計します。注文時刻はTIMESTAMPで保存され、日本時間の午前0時を日付の境界にします。日付の取り出し方は？",
        "choices": [
          "UTCの日付をそのまま使う",
          "DATE関数でAsia/Tokyoを指定する",
          "時刻をすべて時間単位で切り捨てる",
          "注文時刻を日付に変換した後で一律に1日足す"
        ],
        "correct": 1,
        "reasons": [
          "日本の午前0時はUTCで前日です。",
          "日本時間の暦日に変換でき、深夜の注文も正しい日に入ります。",
          "時間を丸めても集計日の基準は指定できません。",
          "日本とUTCで同日になる時間帯までずれます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/date_functions"
      },
      {
        "number": 28,
        "category": "データ分析",
        "prompt": "全店舗の一覧と今月の店舗別売上表があります。売上表に行のない店舗も一覧に残し、金額は0で表示したい。どう結合しますか？",
        "choices": [
          "店舗IDのINNER JOINにする",
          "売上表を左にしたLEFT JOINにする",
          "両表をCROSS JOINにする",
          "店舗一覧を左にしたLEFT JOINで結合し、金額のNULLを0にする"
        ],
        "correct": 3,
        "reasons": [
          "売上表にない店舗が消えます。",
          "売上のある店舗しか起点にできません。",
          "全ての組み合わせができ、別店舗の金額も組み合わさります。",
          "左の全店舗が残り、売上が一致しない行にも0を表示できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax"
      },
      {
        "number": 29,
        "category": "データ分析",
        "prompt": "来店数に対する購入件数の比率をBigQueryで求めます。臨時休業で来店数が0の日は、比率が未定義なのでNULLを返したい。どうしますか？",
        "choices": [
          "購入件数を来店数でSAFE_DIVIDEする",
          "来店数0を1に置き換えて割る",
          "来店数0の日を集計から除く",
          "来店数を購入件数で割る"
        ],
        "correct": 0,
        "reasons": [
          "ゼロ除算のときにNULLを返し、他の日の計算を続けられます。",
          "存在しない来店を仮定した数値になります。",
          "休業日の行を残せません。",
          "求めたい比率の分子と分母が逆です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/mathematical_functions"
      },
      {
        "number": 30,
        "category": "データ分析",
        "prompt": "BigQuery MLで学習済みの解約予測モデルがあります。今月の会員データに対し、会員ごとの予測結果を取得する関数は？",
        "choices": [
          "ML.EVALUATE",
          "ML.PREDICT",
          "ML.TRAINING_INFO",
          "ML.FEATURE_INFO"
        ],
        "correct": 1,
        "reasons": [
          "モデルの評価指標を求める関数です。",
          "学習済みモデルを入力データに適用し、行ごとの予測を返します。",
          "学習中の反復ごとの情報を確認します。",
          "学習に使った特徴量の統計を確認します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-predict"
      },
      {
        "number": 31,
        "category": "データ分析",
        "prompt": "返品予測モデルが「返品あり」と予測した50件のうち、本当に返品されたのは40件でした。実際の返品総数は80件です。返品ありを陽性とした適合率は？",
        "choices": [
          "50%",
          "20%",
          "80%",
          "100%"
        ],
        "correct": 2,
        "reasons": [
          "40÷80は実際の返品をどれだけ拾ったかを示す再現率です。",
          "予測した50件のうち外れた10件の割合です。",
          "陽性と予測した50件のうち40件が当たりなので40÷50です。",
          "陽性と予測した中に誤りが10件あります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-evaluate"
      },
      {
        "number": 32,
        "category": "データ分析",
        "prompt": "店舗別の売上ダッシュボードで、直近90日間のどこから客数が減り始めたかを日ごとに追いたい。どの表示が適切ですか？",
        "choices": [
          "90日間の合計客数だけを示すカード",
          "店舗別の構成比を示す円グラフ",
          "客数の多い順に日付を並べた棒グラフ",
          "日付を横軸、日別客数を縦軸にした時系列グラフ"
        ],
        "correct": 3,
        "reasons": [
          "日別の変化が消えます。",
          "店舗間の比率は見えても日付の流れは分かりません。",
          "日付の前後関係が崩れます。",
          "日付の順に変化をたどり、減り始めた時期を確認できます。"
        ],
        "reference": "https://docs.cloud.google.com/data-studio/time-series-reference"
      },
      {
        "number": 33,
        "category": "データ分析",
        "prompt": "企画部はGoogleスプレッドシート上でピボット分析をしたい一方、指標はLookerの管理済みExploreを利用したい。接続が許可された環境で、手動の書き出しを避けるには？",
        "choices": [
          "CSVを一度だけ貼り付ける",
          "グラフの画像を貼る",
          "Looker用のConnected SheetsでExploreに接続する",
          "シートで指標を独自に定義し直す"
        ],
        "correct": 2,
        "reasons": [
          "集計元の更新時に手動作業が必要です。",
          "ピボット分析に使う値を取得できません。",
          "管理された指標をスプレッドシートから参照し、更新できます。",
          "管理済みの定義とずれる可能性があります。"
        ],
        "reference": "https://docs.cloud.google.com/looker/docs/connected-sheets"
      },
      {
        "number": 34,
        "category": "パイプライン管理",
        "prompt": "Cloud Storageに検査ファイルが届くたびに、保存完了後すぐCloud Runの検証サービスへ通知したい。ファイルの追加と上書きの両方が対象です。どの仕組みを使いますか？",
        "choices": [
          "Eventarcでオブジェクトの確定イベントを受ける",
          "削除イベントだけを受ける",
          "メタデータの更新イベントだけを受ける",
          "毎日深夜に一覧を確認する"
        ],
        "correct": 0,
        "reasons": [
          "新しいオブジェクトや新しい世代が保存されたときに処理を起動できます。",
          "新規保存を検知できません。",
          "内容の新規保存と既存メタデータの変更は異なります。",
          "到着時に処理を始める要件を満たせません。"
        ],
        "reference": "https://docs.cloud.google.com/run/docs/triggering/storage-triggers"
      },
      {
        "number": 35,
        "category": "パイプライン管理",
        "prompt": "入力データをそのままBigQueryの原本テーブルに読み込み、後からSQLで整形して分析用テーブルを作ります。整形ルールが変われば原本からやり直せます。この処理順の呼び方は？",
        "choices": [
          "ETL",
          "単純な複製だけ",
          "可視化だけ",
          "ELT"
        ],
        "correct": 3,
        "reasons": [
          "変換を済ませてから保存先へ読み込む順です。",
          "例では読み込んだ後に変換も行います。",
          "グラフを作る前のデータ準備を扱っています。",
          "抽出、読み込み、変換の順で、保存先の計算機能を使います。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/load-transform-export-intro"
      },
      {
        "number": 36,
        "category": "データ管理",
        "prompt": "監査用の大容量ファイルをCloud Storageに保存し、通常は数年間読み出しません。訓練時にはすぐ読み出せる必要があり、取り出し料金は許容します。保管単価を最優先するクラスは？",
        "choices": [
          "Standard",
          "Archive",
          "Nearline",
          "Coldline"
        ],
        "correct": 1,
        "reasons": [
          "頻繁に使うデータ向けで、長期保管の単価を最優先する条件には合いません。",
          "長期間ほとんど使わないデータ向けで、読み出す前の復元待ちも不要です。",
          "月に1回程度のアクセスを想定した選択肢です。",
          "四半期に1回程度の利用向けで、さらに低頻度の今回はArchiveが適します。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/storage-classes"
      },
      {
        "number": 37,
        "category": "データ管理",
        "prompt": "一時ファイル専用のCloud Storageバケットで、各オブジェクトを作成から30日経過後に自動で削除対象にしたい。期限までの削除禁止は不要です。どの設定を選びますか？",
        "choices": [
          "保持ポリシーを30日にするだけ",
          "保存クラスをNearlineに変更するだけ",
          "ライフサイクルルールでAgeを30、処理をDeleteにする",
          "読み取り権限を30日で失効させる"
        ],
        "correct": 2,
        "reasons": [
          "早期削除を防ぐ仕組みで、期限後の自動削除を指示しません。",
          "最低保存期間は自動削除の期限ではありません。",
          "オブジェクトごとに経過日数を判定して削除します。実行は非同期です。",
          "ファイル自体は残ります。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/lifecycle"
      },
      {
        "number": 38,
        "category": "データ管理",
        "prompt": "受注DBにCloud SQL for MySQLを使っています。単一ゾーンの障害時に、同じリージョンの別ゾーンへ自動で切り替えるには？",
        "choices": [
          "同じゾーン内でCPUを増やす",
          "リージョン高可用性構成で別ゾーンに待機系を置く",
          "バックアップを毎晩取得するだけ",
          "通常の読み取りレプリカを作成するだけ"
        ],
        "correct": 1,
        "reasons": [
          "ゾーンの停止には対応できません。",
          "障害時は待機系へ自動で切り替えられます。アプリは再接続に備えます。",
          "復元には役立ちますが自動切り替えではありません。",
          "読み取り負荷を分散しても高可用性構成の自動切り替えにはなりません。"
        ],
        "reference": "https://docs.cloud.google.com/sql/docs/mysql/high-availability"
      },
      {
        "number": 39,
        "category": "データ管理",
        "prompt": "Cloud Storageの保管データについて、自社がCloud KMSで鍵のローテーションを管理したい。毎回のリクエストに鍵そのものを添付する運用は避けます。適切な方式は？",
        "choices": [
          "顧客管理の暗号鍵（CMEK）",
          "Google管理の暗号鍵だけ",
          "顧客指定の暗号鍵（CSEK）",
          "通信の暗号化だけ"
        ],
        "correct": 0,
        "reasons": [
          "鍵の管理方針を自社で制御し、Cloud KMSと連携できます。",
          "鍵のローテーションを自社で管理する要件と異なります。",
          "対象操作で利用者側が鍵を提供する必要があります。",
          "保管時の鍵の管理方式は決まりません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/encryption/customer-managed-keys"
      },
      {
        "number": 40,
        "category": "データ管理",
        "prompt": "社内方針で、ファイルを指定した対応リージョン2か所の両方に冗長保存します。一つのCloud Storageバケットとして利用し、保存先の組を明示したい。どのロケーションが適切ですか？",
        "choices": [
          "単一リージョン",
          "広域のマルチリージョン",
          "単一リージョンでバージョニングを有効にする",
          "指定した2地域のデュアルリージョン"
        ],
        "correct": 3,
        "reasons": [
          "複数ゾーンに冗長化されても地域は一つです。",
          "具体的な2リージョンの組を利用者が指定する方式ではありません。",
          "過去の世代を保持しても配置地域は増えません。",
          "対応する2リージョンを組にして一つのバケットで扱えます。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/locations"
      },
      {
        "number": 41,
        "category": "データ分析",
        "prompt": "BigQueryの売上表は注文日で日別に分割済みです。1日分でも数百GBあり、毎回、特定の日と1店舗の店舗IDを条件に明細を調べます。日別の分割を維持して、同じ日の中で読み取るブロックを減らす設計は？",
        "choices": [
          "検索結果を店舗IDの昇順で表示する",
          "日別パーティション内を店舗IDでクラスタリングする",
          "抽出した明細を最後に10行だけ表示する",
          "店舗IDの列名を短くする"
        ],
        "correct": 1,
        "reasons": [
          "出力の並び順だけでは格納時のブロック配置を指定できません。",
          "店舗IDに基づいてブロックが整理され、条件に合わないブロックを読み飛ばせる場合があります。",
          "結果の件数を絞るだけでは、条件に合う明細を探すための読み取り量は制御できません。",
          "列名の長さは店舗ごとのデータ配置を変えません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/clustered-tables"
      },
      {
        "number": 42,
        "category": "データ準備と取り込み",
        "prompt": "商品CSVの先頭2行は作成日時と列見出しです。列の順番と型は指定済みです。BigQueryで3行目から商品として取り込む設定は？",
        "choices": [
          "不正レコードの許容数を2にする",
          "列の区切り文字を変える",
          "先頭のスキップ行数を2にする",
          "先頭の1行だけを飛ばす"
        ],
        "correct": 2,
        "reasons": [
          "エラーの許容数では行の位置を指定できません。",
          "列の境界が変わり、商品行も正しく読めなくなります。",
          "データの前にある2行を除外できます。",
          "列見出しが商品として残ります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-csv"
      },
      {
        "number": 43,
        "category": "データ準備と取り込み",
        "prompt": "入荷日の文字列「04/05/2026」は日・月・年の順です。BigQueryで5月4日を表すDATE値に変換する方法は？",
        "choices": [
          "PARSE_DATEで形式を%d/%m/%Yにする",
          "PARSE_DATEで%m/%d/%Yを使う",
          "FORMAT_DATEで表示を変える",
          "EXTRACTで月を取り出す"
        ],
        "correct": 0,
        "reasons": [
          "日、月、4桁の年の順で解釈します。",
          "4月5日と解釈されます。",
          "日付から文字列を作る逆方向の処理です。",
          "月だけでは日付全体を作れません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/date_functions"
      },
      {
        "number": 44,
        "category": "データ準備と取り込み",
        "prompt": "配送先がNULLなら会員住所、それもNULLなら店舗住所を使います。空文字は登録されません。BigQueryでこの優先順位を反映するのは？",
        "choices": [
          "店舗住所から逆順にCOALESCEに渡す",
          "配送先と店舗住所だけをIFNULLに渡す",
          "3列を連結する",
          "配送先、会員住所、店舗住所の順にCOALESCEに渡す"
        ],
        "correct": 3,
        "reasons": [
          "店舗住所があれば配送先より優先されます。",
          "会員住所がある場合も飛ばします。",
          "複数の住所を一つにしてしまいます。",
          "左から最初のNULLでない住所を採用します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/conditional_expressions"
      },
      {
        "number": 45,
        "category": "データ準備と取り込み",
        "prompt": "既存のBigQuery注文表に、来月から一部の注文だけで使う紹介コードを単一の文字列として追加します。既存行の値は不明のままにするには？",
        "choices": [
          "必須のSTRING列を直接追加する",
          "NULLABLEのSTRING列を追加する",
          "REPEATEDのSTRING列を追加する",
          "注文番号の列名を変更する"
        ],
        "correct": 1,
        "reasons": [
          "既存表の最上位に必須列は直接追加できません。",
          "既存行はNULLとなり、新しい注文も未入力にできます。",
          "複数値を扱う配列になり、単一値の要件と異なります。",
          "注文番号と紹介コードを別々に保持できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/managing-table-schemas"
      },
      {
        "number": 46,
        "category": "データ準備と取り込み",
        "prompt": "取引先のParquetファイルをCloud Storageに置いたまま、BigQueryから一時的にSQLで調べたい。データ本体を複製しない方法は？",
        "choices": [
          "ネイティブ表にロードする",
          "別バケットにコピーする",
          "表をParquetにエクスポートする",
          "ファイルを参照する外部テーブルを作る"
        ],
        "correct": 3,
        "reasons": [
          "BigQuery側にも実データを格納します。",
          "複製が生じ、SQLの参照先も別途必要です。",
          "既存表からファイルを書き出す処理です。",
          "外部のファイルを直接クエリの対象にできます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/external-tables"
      },
      {
        "number": 47,
        "category": "データ準備と取り込み",
        "prompt": "注文1行に商品IDの配列があり、同じIDが2回入ることもあります。配列の要素ごとに注文番号を付けた行を作り、空配列は除きたい。BigQueryでの処理は？",
        "choices": [
          "ARRAY_LENGTHを求める",
          "最初の要素だけを取得する",
          "注文行とその配列のUNNEST結果をCROSS JOINする",
          "展開後に注文番号と商品IDの重複を消す"
        ],
        "correct": 2,
        "reasons": [
          "要素数だけが得られます。",
          "2個目以降の商品を失います。",
          "要素の数だけ注文番号を伴う行ができ、空配列からは行が出ません。",
          "同じ商品が複数回入った記録をまとめてしまいます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/arrays"
      },
      {
        "number": 48,
        "category": "データ分析",
        "prompt": "東店と西店の販売表は列順も型も同じです。同じ金額・商品・日時でも別の販売として全行を縦にまとめたい。使うのは？",
        "choices": [
          "UNION DISTINCT",
          "UNION ALL",
          "INTERSECT DISTINCT",
          "CROSS JOIN"
        ],
        "correct": 1,
        "reasons": [
          "完全に一致する行が一つになります。",
          "同じ値の行も残して縦に追加します。",
          "両店に共通する行だけが残ります。",
          "両店の行の組合せができ、売上件数が変わります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax"
      },
      {
        "number": 49,
        "category": "データ分析",
        "prompt": "アンケート3件の点数が5、NULL、1でした。未回答は平均の分母から外し、回答件数も併記します。BigQueryで正しい組合せは？",
        "choices": [
          "AVG(点数)とCOUNT(点数)で3点、2件",
          "AVG(点数)とCOUNT(*)で3点、2件",
          "NULLを0にして平均し2点、3件",
          "合計を全行数で割って2点、2件"
        ],
        "correct": 0,
        "reasons": [
          "どちらもNULLの点数を除きます。",
          "COUNT(*)は未回答の行を含めて3件です。",
          "未回答を0点の回答として扱っています。",
          "回答数が2件でも平均の分母に3を使っています。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/aggregate_functions"
      },
      {
        "number": 50,
        "category": "データ分析",
        "prompt": "購買頻度と平均購入額の近い会員を4群に分けます。正解のグループを示す列はありません。BigQuery MLで適する方法は？",
        "choices": [
          "既知の会員区分を目的変数とする分類",
          "クラスタ数4のK平均法",
          "購入額を予測する線形回帰",
          "月別売上の時系列予測"
        ],
        "correct": 1,
        "reasons": [
          "学習に使う会員区分がありません。",
          "正解ラベルがなくても特徴の近さで分類できます。",
          "連続値の予測で、会員を4群には分けません。",
          "将来の売上が対象で、会員間の類似性は扱いません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/kmeans-tutorial"
      },
      {
        "number": 51,
        "category": "データ分析",
        "prompt": "店舗責任者が朝一番に昨日の売上総額を大きな数字で確認し、その下に前日比を添えたい。ダッシュボードの部品は？",
        "choices": [
          "金額分布のヒストグラム",
          "商品別の構成比を示す円グラフ",
          "店舗住所の地図",
          "比較期間を設定したスコアカード"
        ],
        "correct": 3,
        "reasons": [
          "金額帯ごとの頻度を見るグラフです。",
          "全体に占める割合が中心です。",
          "地理的な分布を示す部品です。",
          "代表値と比較期間からの変化を一緒に表示できます。"
        ],
        "reference": "https://docs.cloud.google.com/looker/docs/studio/scorecard-reference"
      },
      {
        "number": 52,
        "category": "パイプライン管理",
        "prompt": "Dataformで日次の在庫表を作ります。残数が負の行を削除せず、1件でもあれば品質検査を失敗にするには？",
        "choices": [
          "残数が0以上という行条件のアサーションを設ける",
          "残数列をNOT NULLだけで検査する",
          "商品番号の一意性だけを検査する",
          "負の行を出力から除く"
        ],
        "correct": 0,
        "reasons": [
          "条件を満たさない行が見つかると検査が失敗します。",
          "負の値もNULLではありません。",
          "番号の重複と負の残数は別の問題です。",
          "原因調査に必要な行まで消してしまいます。"
        ],
        "reference": "https://docs.cloud.google.com/dataform/docs/assertions"
      },
      {
        "number": 53,
        "category": "パイプライン管理",
        "prompt": "Pub/Subの購読で、集計処理を更新する直前の確認応答の状態を保存しました。修正後、その時点の未処理分から再配信を受けたい。保存したスナップショットは有効です。何を使いますか？",
        "choices": [
          "確認応答期限を延ばす",
          "配信の並び順を指定する",
          "購読を保存済みスナップショットにシークする",
          "新しい空のトピックを作る"
        ],
        "correct": 2,
        "reasons": [
          "処理中の待ち時間を変えても過去の状態には戻りません。",
          "順序の設定は確認応答の履歴を戻しません。",
          "その時点の確認応答状態を復元できます。再処理時は重複にも備えます。",
          "元のメッセージは自動移行されません。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/replay-overview"
      },
      {
        "number": 54,
        "category": "パイプライン管理",
        "prompt": "Cloud StorageのテキストをBigQueryに取り込むDataflow処理で、要件に合うGoogle提供のひな形があります。パイプライン本体を開発せず実行する方法は？",
        "choices": [
          "提供テンプレートに入出力などのパラメータを設定する",
          "Apache Beamで全処理を新規開発する",
          "実行済みジョブのログだけを保存する",
          "BigQueryの出力表だけ作る"
        ],
        "correct": 0,
        "reasons": [
          "既成の処理を利用し、環境ごとの値を指定できます。",
          "独自の実装が必要です。",
          "実行記録を残してもデータは移動しません。",
          "格納先だけでは読み込み処理が始まりません。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/guides/templates/provided-templates"
      },
      {
        "number": 55,
        "category": "パイプライン管理",
        "prompt": "社内で使っているApache AirflowのDAGを活かし、複数サービスの処理順や再試行を管理したい。Airflow基盤の保守負担を抑える選択は？",
        "choices": [
          "Compute Engineに自前でAirflowを構築",
          "Cloud Schedulerに時刻だけを登録",
          "Google CloudのマネージドAirflow環境",
          "Pub/Subに完了通知だけを保存"
        ],
        "correct": 2,
        "reasons": [
          "DAGは使えますが基盤の保守が残ります。",
          "時刻の指定だけでは既存DAGを実行管理できません。",
          "既存のDAGを軸に依存関係を管理し、基盤運用を委ねられます。",
          "通知だけではタスクの依存関係を制御できません。"
        ],
        "reference": "https://docs.cloud.google.com/composer/docs/composer-3/composer-overview"
      },
      {
        "number": 56,
        "category": "データ管理",
        "prompt": "共有バケットのアクセス管理をIAMに統一し、各ファイルのACLによる個別管理を廃止したい。必要な権限をIAMへ移した後の設定は？",
        "choices": [
          "公開アクセスの防止だけを設定する",
          "均一なバケットレベルのアクセスを有効にする",
          "デフォルトのストレージクラスを変更する",
          "オブジェクトの世代管理を有効にする"
        ],
        "correct": 1,
        "reasons": [
          "一般公開を制限しても個別ACLの仕組みは残ります。",
          "オブジェクトACLを無効にし、IAMで権限を管理します。",
          "保管方式の変更です。",
          "旧世代の保存と権限の統一は別です。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/uniform-bucket-level-access"
      },
      {
        "number": 57,
        "category": "データ管理",
        "prompt": "Cloud Storageで削除操作は可能にしつつ、誤って削除したオブジェクトを7日間は復元できるようにしたい。削除前から設定する機能は？",
        "choices": [
          "作成から7日間の削除を禁じる保持ポリシー",
          "7日後に削除するライフサイクルルール",
          "別ゾーンへの冗長化だけ",
          "保持期間7日のソフトデリート"
        ],
        "correct": 3,
        "reasons": [
          "削除後の復元期間を指定する機能ではありません。",
          "自動削除の時期を決める設定です。",
          "通常の削除操作も反映されます。",
          "削除後も指定期間は復元できます。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/soft-delete"
      },
      {
        "number": 58,
        "category": "データ管理",
        "prompt": "BigQueryの月末確定表を90日後にも当時の状態で参照したい。元表は毎日更新し、確定版は読み取り専用にしたい。どうしますか？",
        "choices": [
          "元表をそのまま参照する論理ビューを作る",
          "90日後にタイムトラベルだけを使う",
          "月末時点でテーブルスナップショットを作り90日を超えて保持",
          "元表の有効期限だけを延ばす"
        ],
        "correct": 2,
        "reasons": [
          "実行時の元表の内容が反映されます。",
          "標準の参照可能期間を超えます。",
          "元表が更新されても特定時点の状態を読み取り専用で残せます。",
          "表の存続期間を延ばしても更新前の状態は固定されません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/table-snapshots-intro"
      },
      {
        "number": 59,
        "category": "データ管理",
        "prompt": "Cloud Storageの保存規則を検討中です。設定を確定すると、後から保持期間を短縮したり規則を削除したりできなくなるため、事前承認が特に必要な操作は？",
        "choices": [
          "バケットに管理用ラベルを追加する",
          "オブジェクト一覧を名前順で表示する",
          "利用状況のレポートを閲覧する",
          "バケットの保持ポリシーをロックする"
        ],
        "correct": 3,
        "reasons": [
          "分類用の情報で保持規則は固定されません。",
          "表示順だけが変わります。",
          "閲覧では保存設定は変わりません。",
          "ロックは不可逆で、期間の延長は可能でも短縮や解除はできません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/bucket-lock"
      },
      {
        "number": 60,
        "category": "データ管理",
        "prompt": "BigQueryのデータセット内で、列ごとの型とNULLを許すかどうかを一覧化したい。業務データを読まずに調べる参照先は？",
        "choices": [
          "INFORMATION_SCHEMA.COLUMNS",
          "INFORMATION_SCHEMA.TABLES",
          "クエリのジョブ履歴",
          "各表の先頭10行"
        ],
        "correct": 0,
        "reasons": [
          "列単位でデータ型やNULL許可の情報を取得できます。",
          "表単位の情報が中心で、列ごとの行ではありません。",
          "実行記録であり、現在の全列の定義ではありません。",
          "業務データを読むうえ、NULLがない標本でも許可設定は判定できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/information-schema-columns"
      },
      {
        "number": 61,
        "category": "データ分析",
        "prompt": "BigQueryで店舗ごとの月間売上額を集計済みです。売上が100万円、100万円、80万円の3店に、売上額の降順で1位、1位、2位と順位を付けたい。どの関数を使いますか？",
        "choices": [
          "ROW_NUMBER",
          "RANK",
          "DENSE_RANK",
          "NTILE"
        ],
        "correct": 2,
        "reasons": [
          "同じ売上額にも異なる連番を割り当てます。",
          "同額は同じ順位ですが、1位が2店あると次は3位です。",
          "同額を同じ順位にし、次の異なる金額には一つだけ順位を進めて2位を付けます。",
          "行数がなるべく均等になるようにグループに分ける関数で、同額を必ず同じ順位にはしません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/numbering_functions"
      },
      {
        "number": 62,
        "category": "データ準備と取り込み",
        "prompt": "JSON経由でBigQueryのINT64列に取引番号9007199254740993を読み込みます。途中の処理はJSONの数値を倍精度浮動小数点で扱います。桁落ちを防ぐ渡し方は？",
        "choices": [
          "引用符なしのJSON数値で渡す",
          "番号を引用符で囲んだ10進の文字列として渡す",
          "下3桁を切り捨てる",
          "読み込み後に丸めた値を文字列にする"
        ],
        "correct": 1,
        "reasons": [
          "途中で隣の整数と区別できなくなる可能性があります。",
          "安全に表現できる整数の範囲を超える値を途中で丸めずに渡せます。",
          "別の取引と区別できなくなります。",
          "既に失われた桁は元に戻せません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-json"
      },
      {
        "number": 63,
        "category": "データ準備と取り込み",
        "prompt": "BigQueryに3列のCSVを読み込みます。最後の備考列は省略可能で、一部の行だけ末尾の区切り文字ごと省かれています。先頭2列を残し、欠けた備考をNULLにする設定は？",
        "choices": [
          "末尾の省略を許すallowJaggedRows",
          "余分な列を無視するignoreUnknownValues",
          "先頭の行を飛ばすskipLeadingRows",
          "不正行の許容件数を増やすだけ"
        ],
        "correct": 0,
        "reasons": [
          "不足した末尾の省略可能な列をNULLとして扱います。",
          "列が多い場合への対応です。",
          "途中にある短い行には対応できません。",
          "対象行が読み飛ばされると先頭2列も残りません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-csv"
      },
      {
        "number": 64,
        "category": "データ準備と取り込み",
        "prompt": "商品コードは必ず英字2文字、ハイフン、数字の順です。BigQueryで「AB-007」から数字部分を文字列の「007」として取り出すには？",
        "choices": [
          "数字部分を整数に変換する",
          "コード全体にLOWERを使う",
          "ハイフンだけを削除する",
          "ハイフンでSPLITし、2番目の要素を選ぶ"
        ],
        "correct": 3,
        "reasons": [
          "整数では007と7の区別がなくなります。",
          "英字の大文字と小文字が変わるだけです。",
          "英字も残りAB007になります。",
          "区切った後も文字列なので先頭のゼロを保てます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/string_functions"
      },
      {
        "number": 65,
        "category": "データ準備と取り込み",
        "prompt": "BigQueryのJSON列で配送情報のcityに「大阪」が文字列として入っています。引用符を含まないSQLのSTRINGとして取り出す関数は？",
        "choices": [
          "JSON_QUERY",
          "JSON_VALUE",
          "JSON_KEYS",
          "JSON_TYPE"
        ],
        "correct": 1,
        "reasons": [
          "JSON型の入力からはJSON値が返ります。",
          "指定したスカラー値をSQL文字列として返します。",
          "項目のキーを調べる関数です。",
          "値そのものではなく型を返します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/json_functions"
      },
      {
        "number": 66,
        "category": "データ準備と取り込み",
        "prompt": "BigQueryの商品表に日次の変更一覧を反映します。両表とも商品IDは一意で、一致すれば価格を更新し、新規なら追加します。一つの文で取り込みを表すのは？",
        "choices": [
          "変更一覧を全行INSERTする",
          "一致する商品だけUPDATEする",
          "変更一覧で表全体を置き換える",
          "MERGEで一致時と不一致時の処理を分ける"
        ],
        "correct": 3,
        "reasons": [
          "既存の商品が重複します。",
          "新商品の行が追加されません。",
          "変更のない商品が消えてしまいます。",
          "照合結果に応じた更新と挿入をまとめられます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/dml-syntax"
      },
      {
        "number": 67,
        "category": "データ準備と取り込み",
        "prompt": "昨日までの履歴があるBigQueryの表に、今日初めて届いた本日分だけをロードします。過去分と列構成は同じです。履歴を残す書き込み方法は？",
        "choices": [
          "表全体を上書き",
          "空の表だけに書き込む設定",
          "既存表への追記",
          "スキーマだけ作成する"
        ],
        "correct": 2,
        "reasons": [
          "本日分しかないので過去の行が失われます。",
          "既に履歴があるため条件を満たしません。",
          "既存の行を維持して今日の行を追加できます。",
          "列定義だけでは今日の行が入りません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/batch-loading-data"
      },
      {
        "number": 68,
        "category": "データ分析",
        "prompt": "売上明細から、返品を除いた後の合計が10万円以上の店舗だけを出します。BigQueryで集計前と集計後の条件をどう分けますか？",
        "choices": [
          "WHEREで1件10万円以上の明細だけを残す",
          "WHEREで返品を除き、HAVINGで店舗別合計を絞る",
          "返品も含めて合計し、HAVINGで金額だけを絞る",
          "合計の降順で先頭10店舗だけを返す"
        ],
        "correct": 1,
        "reasons": [
          "小さな注文の積み上げで達成した店舗を見落とします。",
          "明細の除外とグループの判定を順に行えます。",
          "返品を除いた金額になりません。",
          "店舗数と金額のしきい値は別です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax"
      },
      {
        "number": 69,
        "category": "データ分析",
        "prompt": "配送表は1行1件で、遅延フラグはTRUEが3件、FALSEが5件、NULLが2件です。BigQueryでCOUNTIFにこのフラグをそのまま渡した結果は？",
        "choices": [
          "3件",
          "8件",
          "10件",
          "5件"
        ],
        "correct": 0,
        "reasons": [
          "条件がTRUEの行だけを数えます。",
          "NULL以外のフラグをすべて数えた値です。",
          "全行数です。",
          "FALSEの件数です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/aggregate_functions"
      },
      {
        "number": 70,
        "category": "データ分析",
        "prompt": "BigQueryで店舗ごとに注文時刻の昇順に並べ、各注文に同じ店舗の初回注文額を添えます。時刻は重複せず、窓は店舗の先頭から現在行までです。使う関数は？",
        "choices": [
          "MIN",
          "FIRST_VALUE",
          "LAST_VALUE",
          "ROW_NUMBER"
        ],
        "correct": 1,
        "reasons": [
          "初回が最安とは限りません。",
          "各行の窓の先頭にある初回の金額を返します。",
          "この窓では現在行の金額になります。",
          "金額ではなく行の番号を返します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/navigation_functions"
      },
      {
        "number": 71,
        "category": "データ分析",
        "prompt": "BigQuery MLで二つの分類モデルを作りました。学習に使っていない正解ラベル付きの同じ検証データで、各モデルの評価指標を直接得るには？",
        "choices": [
          "ML.PREDICTで予測ラベルを出すだけ",
          "学習に使った行数だけを比べる",
          "検証データも学習に加えてから同じ行で測る",
          "各モデルに検証データを指定してML.EVALUATEを使う"
        ],
        "correct": 3,
        "reasons": [
          "各行の予測だけでは集計した評価指標になりません。",
          "件数は未知のデータへの予測性能を示しません。",
          "未学習のデータで測る条件が崩れます。",
          "同じデータに対する精度などの指標を比較できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-evaluate"
      },
      {
        "number": 72,
        "category": "データ分析",
        "prompt": "店舗ごとの売場面積と月間売上の関係を見て、同じ広さでも売上が大きく異なる店を探します。1店舗を1点として示すグラフは？",
        "choices": [
          "横軸を面積、縦軸を売上にした散布図",
          "売上構成比の円グラフ",
          "全店舗の合計売上のスコアカード",
          "面積のヒストグラム"
        ],
        "correct": 0,
        "reasons": [
          "二つの数値の組を位置で比較でき、離れた点に気付けます。",
          "面積との組合せは分かりません。",
          "店舗ごとの差が消えます。",
          "面積の分布だけで売上との関係は読み取れません。"
        ],
        "reference": "https://docs.cloud.google.com/looker/docs/studio/scatter-chart-reference"
      },
      {
        "number": 73,
        "category": "パイプライン管理",
        "prompt": "Pub/Subで一つの注文イベントを在庫更新と売上集計の両方に配り、それぞれ独立して受信確認したい。配信開始前に用意する構成は？",
        "choices": [
          "一つのサブスクリプションを二つの処理で取り合う",
          "トピックを二つ作り在庫用だけに発行する",
          "同じトピックに用途別の二つのサブスクリプション",
          "確認応答期限を2倍にする"
        ],
        "correct": 2,
        "reasons": [
          "同じ購読内では負荷分散され、両方への配信を保証できません。",
          "売上用のトピックには届きません。",
          "それぞれにイベントが配られ、確認応答も独立します。",
          "処理の猶予が延びても配信先は増えません。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/pubsub-basics"
      },
      {
        "number": 74,
        "category": "パイプライン管理",
        "prompt": "Pub/Subで形式不正の一部のメッセージだけが繰り返し処理に失敗します。必要な権限は設定済みです。再配信を何度か試した後で調査用に分ける仕組みは？",
        "choices": [
          "デッドレタートピックと確認用の購読を設ける",
          "メッセージの保持期間だけを延ばす",
          "全メッセージを処理前に確認応答する",
          "同じトピックの全件を別の購読で読むだけ"
        ],
        "correct": 0,
        "reasons": [
          "配信試行回数の目安を超えたメッセージを別の経路で調査できます。",
          "長く残すだけでは失敗分を分離できません。",
          "失敗したものを再配信で救えなくなります。",
          "正常なメッセージも届き、失敗分だけにはなりません。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/dead-letter-topics"
      },
      {
        "number": 75,
        "category": "パイプライン管理",
        "prompt": "Dataflowのストリーミングジョブを計画停止します。新たな読み取りを止め、既に受け取った処理中のデータはできる限り処理してから終了したい。選ぶ操作は？",
        "choices": [
          "キャンセル",
          "ワーカー数の上限を下げる",
          "ドレイン",
          "監視画面を閉じる"
        ],
        "correct": 2,
        "reasons": [
          "処理中のデータの完了を待つ停止方法ではありません。",
          "処理能力を変える設定で、正常終了の指示ではありません。",
          "新規入力を止め、処理中のデータを処理して終了します。窓が早く閉じる点にも注意します。",
          "実行中のジョブは停止しません。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/guides/stopping-a-pipeline"
      },
      {
        "number": 76,
        "category": "データ管理",
        "prompt": "BigQueryの大きな売上表を使い、検証用の表だけを更新します。元表とは独立して書き込めて、作成時に全データを物理コピーしない方法は？",
        "choices": [
          "読み取り専用のスナップショットを作る",
          "同じリージョン、同じ組織内でテーブルクローンを作る",
          "元表を参照する論理ビューだけを作る",
          "全行を抽出して新しい表に保存する"
        ],
        "correct": 1,
        "reasons": [
          "そのままでは検証用の行を更新できません。",
          "変更可能な軽量コピーで、元表とは独立して更新できます。",
          "独立して書き込めるデータのコピーにはなりません。",
          "最初に全データを書き出すことになります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/table-clones-intro"
      },
      {
        "number": 77,
        "category": "データ管理",
        "prompt": "BigQueryで日別のアクセス記録を一つの表に蓄積しています。表の定義は維持し、日付の古い区画から順に自動で削除する設定は？",
        "choices": [
          "表全体の有効期限だけ",
          "日付の降順で表示する",
          "利用者IDでクラスタリングする",
          "日別パーティションの有効期限"
        ],
        "correct": 3,
        "reasons": [
          "新しい行も含めた表全体が期限の対象です。",
          "並び替えでは保管量は減りません。",
          "配置の最適化であって削除期限ではありません。",
          "各区画の境界時刻を基準に期限を設定できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/partitioned-tables"
      },
      {
        "number": 78,
        "category": "データ管理",
        "prompt": "Cloud SQL for MySQLで、毎日の定期バックアップとは別に、大きなデータ移行の直前の状態を復旧用に確保します。移行開始前に何をしますか？",
        "choices": [
          "読み取りレプリカを追加するだけ",
          "移行後の定期バックアップを待つ",
          "オンデマンドバックアップを作成し成功を確認する",
          "接続数のグラフだけを保存する"
        ],
        "correct": 2,
        "reasons": [
          "変更も複製されるため直前の状態が固定されません。",
          "移行後のデータが含まれます。",
          "定期時刻を待たずに必要な時点で取得できます。",
          "性能記録からデータ本体は復元できません。"
        ],
        "reference": "https://docs.cloud.google.com/sql/docs/mysql/backup-recovery/backups"
      },
      {
        "number": 79,
        "category": "データ管理",
        "prompt": "Cloud Storageで同じオブジェクト名の原稿を毎日上書きします。過去の内容を非現行世代として残し、世代番号で選べるようにする機能は？",
        "choices": [
          "Autoclass",
          "公開アクセスの防止",
          "バケットのラベル",
          "オブジェクトのバージョニング"
        ],
        "correct": 3,
        "reasons": [
          "保存クラスを管理する機能です。",
          "公開範囲の制御で、変更履歴は保持しません。",
          "分類情報を付けても旧世代は残りません。",
          "置換された旧世代を非現行として保持できます。保管費用にも注意が必要です。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/object-versioning"
      },
      {
        "number": 80,
        "category": "データ管理",
        "prompt": "BigQueryで昨日のクエリごとにジョブID、開始時刻、処理バイト数を調べ、読み取り量が多かった処理を特定します。権限と対象リージョンを確認した後に参照するのは？",
        "choices": [
          "INFORMATION_SCHEMA.JOBS",
          "INFORMATION_SCHEMA.COLUMNS",
          "INFORMATION_SCHEMA.TABLES",
          "現在の表の行数だけ"
        ],
        "correct": 0,
        "reasons": [
          "プロジェクトのジョブ単位で実行時刻や処理量を確認できます。",
          "列の定義を確認するビューです。",
          "表単位のメタデータで、個々の実行記録ではありません。",
          "過去のクエリごとの処理量は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/information-schema-jobs"
      },
      {
        "number": 81,
        "category": "データ準備と取り込み",
        "prompt": "BigQuery の売上表には店舗ごとに1行あり、1月、2月、3月の売上が別々の列に入っています。欠損値はありません。店舗ごとに3行の「店舗・月・売上」に整える専用の演算子は？",
        "choices": [
          "PIVOT",
          "UNPIVOT",
          "DISTINCT",
          "ORDER BY"
        ],
        "correct": 1,
        "reasons": [
          "行の値を複数の列に広げる逆向きの操作です。",
          "月別の列を行に変換し、列名に対応する月と売上額を対にできます。",
          "重複する行を取り除く操作です。",
          "行の順番を変えても列の構成は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax#unpivot_operator"
      },
      {
        "number": 82,
        "category": "データ準備と取り込み",
        "prompt": "BigQuery で商品コード「A-20-B」から、すべてのハイフンだけを取り除いて「A20B」にしたい。使う処理は？",
        "choices": [
          "TRIM で両端のハイフンを除去",
          "LEFT で先頭4文字を取得",
          "LOWER で小文字化",
          "REPLACE でハイフンを空文字に置換"
        ],
        "correct": 3,
        "reasons": [
          "途中の記号は残ります。",
          "A-20 になり末尾の B が失われます。",
          "文字の大小が変わるだけです。",
          "途中にあるものも含めて全て置き換えます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/string_functions"
      },
      {
        "number": 83,
        "category": "データ準備と取り込み",
        "prompt": "返品データの空欄は空文字で、未入力を示す NULL に統一したい。理由が書いてある行はそのまま残します。BigQuery で使う式は？",
        "choices": [
          "NULLIF(理由, '')",
          "IFNULL(理由, '')",
          "理由 IS NULL",
          "LENGTH(理由)"
        ],
        "correct": 0,
        "reasons": [
          "空文字と一致した場合だけ NULL を返します。",
          "逆に NULL を空文字にします。",
          "真偽値になり理由の本文が残りません。",
          "文字数になり本文を失います。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/conditional_expressions"
      },
      {
        "number": 84,
        "category": "データ準備と取り込み",
        "prompt": "仕入先から届くファイルはタブ区切りで、商品名にカンマを含みます。BigQuery の CSV 取り込みで列を正しく分ける設定は？",
        "choices": [
          "区切り文字をカンマにする",
          "先頭行を1行飛ばす",
          "フィールド区切り文字をタブにする",
          "引用符の設定だけを外す"
        ],
        "correct": 2,
        "reasons": [
          "商品名の途中が境界になります。",
          "見出しを除いても区切りは変わりません。",
          "実際の列境界だけで分割できます。",
          "タブを区切り文字として指定できていません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-csv"
      },
      {
        "number": 85,
        "category": "データ準備と取り込み",
        "prompt": "BigQuery で文字列「1,250.75」を小数部まで正確な NUMERIC に変えたい。桁区切りを含む文字列をそのまま受け取れる関数は？",
        "choices": [
          "CAST で INT64 に変換",
          "FORMAT",
          "PARSE_NUMERIC",
          "PARSE_DATE"
        ],
        "correct": 2,
        "reasons": [
          "整数型では小数部を保持できません。",
          "書式を指定して文字列を作る処理です。",
          "整数部に桁区切りのカンマを含む文字列を解析できます。",
          "日付として解析する関数です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/conversion_functions"
      },
      {
        "number": 86,
        "category": "データ準備と取り込み",
        "prompt": "売上日が DATE 型で、毎月の集計キーも DATE 型にします。2026年5月のどの日も5月1日にそろえる式は？",
        "choices": [
          "DATE_TRUNC(売上日, MONTH)",
          "EXTRACT(MONTH FROM 売上日)",
          "LAST_DAY(売上日)",
          "DATE_TRUNC(売上日, YEAR)"
        ],
        "correct": 0,
        "reasons": [
          "その月の初日にそろえ、年も保持します。",
          "月番号だけになり年が消えます。",
          "月末の5月31日になります。",
          "年初の1月1日になります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/date_functions"
      },
      {
        "number": 87,
        "category": "データ分析",
        "prompt": "注文1件につき1行の表で、配送状態が順に「済」「未」「済」、最後の1行は NULL です。BigQuery の COUNTIF(配送状態 = '済') はいくつ？",
        "choices": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correct": 1,
        "reasons": [
          "同じ状態でも別々の行を数えます。",
          "条件が真になる2行だけを数えます。",
          "未配送の行は真になりません。",
          "全行を数えるのは COUNT(*) です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/aggregate_functions"
      },
      {
        "number": 88,
        "category": "データ分析",
        "prompt": "日付順に1日1行で売上が10、20、60と続きます。ウィンドウ関数の AVG で直前1行から現在行までを対象とすると、3日目の値は？",
        "choices": [
          "30",
          "60",
          "80",
          "40"
        ],
        "correct": 3,
        "reasons": [
          "3日分すべての平均です。",
          "当日だけの値です。",
          "対象2日分の合計で、平均ではありません。",
          "2日目と3日目の合計80を2で割ります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/window-function-calls"
      },
      {
        "number": 89,
        "category": "データ分析",
        "prompt": "BigQuery で会員ごとに購入額の高い順に ROW_NUMBER を付けました。同じ SELECT 内でこの計算結果を使い、各会員の上位2行だけに絞る句は？",
        "choices": [
          "QUALIFY",
          "WHERE",
          "LIMIT 2",
          "ORDER BY"
        ],
        "correct": 0,
        "reasons": [
          "ウィンドウ関数の結果で行を絞れます。",
          "行番号の計算より前に評価されます。",
          "全会員合わせて2行になります。",
          "並び替えるだけで行数は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax"
      },
      {
        "number": 90,
        "category": "データ分析",
        "prompt": "BigQuery ML で返品を陽性とします。実際の返品50件中40件を検出し、返品と予測したのは計100件でした。再現率は？",
        "choices": [
          "40%",
          "80%",
          "20%",
          "60%"
        ],
        "correct": 1,
        "reasons": [
          "予測した100件を分母にする適合率です。",
          "実際の返品50件を分母にして40件を割ります。",
          "見逃した10件の割合です。",
          "返品と予測した中で外れた割合です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-evaluate"
      },
      {
        "number": 91,
        "category": "データ分析",
        "prompt": "BigQuery ML で日別来客数の ARIMA_PLUS モデルを学習済みです。翌週7日分の予測値と予測区間を表で取り出す関数は？",
        "choices": [
          "ML.EVALUATE",
          "ML.TRAINING_INFO",
          "ML.FEATURE_INFO",
          "ML.FORECAST"
        ],
        "correct": 3,
        "reasons": [
          "モデルの評価指標を確認します。",
          "学習過程の情報を返します。",
          "入力特徴量の統計を確認します。",
          "予測期間を7にして日別の予測値と区間を取得できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-forecast"
      },
      {
        "number": 92,
        "category": "パイプライン管理",
        "prompt": "Dataform で顧客表を更新するたび、会員番号に NULL があれば検査を失敗させたい。重複は許します。使う組み込みの検査は？",
        "choices": [
          "uniqueKey",
          "行数が1以上かの確認",
          "nonNull",
          "番号の昇順ソート"
        ],
        "correct": 2,
        "reasons": [
          "重複も違反になるので条件が違います。",
          "行があっても番号が欠ける場合があります。",
          "指定列の NULL を検出できます。",
          "並び替えても検査は失敗しません。"
        ],
        "reference": "https://docs.cloud.google.com/dataform/docs/assertions"
      },
      {
        "number": 93,
        "category": "パイプライン管理",
        "prompt": "日次の BigQuery スケジュール クエリを翌月に再実行します。処理した日ではなく、元の予定日時を UTC の TIMESTAMP として取得するパラメータは？",
        "choices": [
          "@run_date",
          "CURRENT_TIMESTAMP()",
          "CURRENT_DATE()",
          "@run_time"
        ],
        "correct": 3,
        "reasons": [
          "日付だけで時刻を保持しません。",
          "実際にクエリを開始した時刻です。",
          "実際の処理日であり時刻も含みません。",
          "実行予定時刻を表すため、遅れて処理しても予定時刻を参照できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/scheduling-queries"
      },
      {
        "number": 94,
        "category": "パイプライン管理",
        "prompt": "Pub/Sub の注文メッセージには属性 region があり、本文には金額が入っています。新規の関西用サブスクリプションで配信前に直接絞れる条件は？",
        "choices": [
          "本文の金額が1万円以上",
          "本文の合計金額が昨日より多い",
          "属性 region が関西と一致",
          "顧客台帳の住所が大阪府"
        ],
        "correct": 2,
        "reasons": [
          "本文の値はこのフィルタから参照できません。",
          "本文の読み取りと期間集計が必要です。",
          "サブスクリプションのフィルタはメッセージ属性を参照できます。",
          "外部台帳との照合は行いません。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/subscription-message-filter"
      },
      {
        "number": 95,
        "category": "パイプライン管理",
        "prompt": "Dataflow のストリーミング処理で、最も長く処理を待っているデータが何秒遅れているか知りたい。まず見る指標は？",
        "choices": [
          "ワーカー数",
          "システム レイテンシ",
          "毎秒の出力件数",
          "CPU 使用率"
        ],
        "correct": 1,
        "reasons": [
          "処理資源の数で待ち時間ではありません。",
          "処理中や待機中の要素がどれだけ長く滞留しているかを示します。",
          "処理量が同じでも滞留時間は変わります。",
          "計算負荷から最長の遅れは直接読めません。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/guides/using-monitoring-intf"
      },
      {
        "number": 96,
        "category": "データ管理",
        "prompt": "BigQuery のデータセットに部門コードをキーと値で付け、管理画面で部門別に絞りたい。権限は変えません。何を使いますか？",
        "choices": [
          "ラベル",
          "パーティション",
          "クラスタリング",
          "行アクセスポリシー"
        ],
        "correct": 0,
        "reasons": [
          "管理用のキーと値でリソースを分類できます。",
          "テーブル内部のデータを分割します。",
          "列の値に基づきデータを整理します。",
          "閲覧できる行の制御に使います。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/labels-intro"
      },
      {
        "number": 97,
        "category": "データ管理",
        "prompt": "BigQuery の既存の売上表に「返品分は翌日反映」と利用者向けの注記を残します。表の詳細から読めて、行や列を増やさない方法は？",
        "choices": [
          "注記用に1行追加する",
          "注記列を追加する",
          "テーブルの説明を更新する",
          "自分のクエリにコメントを書く"
        ],
        "correct": 2,
        "reasons": [
          "売上件数の集計に混入します。",
          "スキーマの変更が必要です。",
          "表の用途や注意点をメタデータとして残せます。",
          "表の詳細を見ても共有されません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/managing-tables"
      },
      {
        "number": 98,
        "category": "データ管理",
        "prompt": "Cloud Storage に分析用ファイルを置きます。保存地域は東京リージョンだけと指定されています。適切なロケーションは？",
        "choices": [
          "東京と大阪のデュアルリージョン",
          "東京の単一リージョン asia-northeast1",
          "ASIA マルチリージョン",
          "大阪の単一リージョン asia-northeast2"
        ],
        "correct": 1,
        "reasons": [
          "大阪にも保存されます。",
          "指定された地域内に保存できます。",
          "東京だけに限定できません。",
          "指定先が異なります。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/locations"
      },
      {
        "number": 99,
        "category": "データ管理",
        "prompt": "BigQuery で担当者は売上列を読めますが、原価列は許可された経理担当だけが読めるようにします。同じ表の列単位で制御するには？",
        "choices": [
          "原価列にポリシータグを付けて列レベルのアクセス制御を有効化",
          "原価列の説明に社外秘と記載",
          "日付で行を制限",
          "原価でクラスタリング"
        ],
        "correct": 0,
        "reasons": [
          "表の読み取り権限に加え対象列の権限を確認できます。",
          "注意書きだけでは閲覧を制限できません。",
          "同じ行の売上と原価を区別できません。",
          "データ配置が変わるだけです。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/column-level-security-intro"
      },
      {
        "number": 100,
        "category": "データ管理",
        "prompt": "BigQuery の作業用データセットで、今後作る表は個別指定がない限り作成から14日で削除したい。既存表の期限は変えません。設定は？",
        "choices": [
          "すべての既存表に14日の期限を設定",
          "日別パーティションの期限を14日にする",
          "データセット全体を14日後に削除",
          "データセットの既定のテーブル有効期限を14日にする"
        ],
        "correct": 3,
        "reasons": [
          "変更対象が逆です。",
          "表そのものの期限ではなく、非分割表にも使えません。",
          "既存表まで削除され、各表の作成日も考慮できません。",
          "新しい表に適用され、既存表の期限は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/managing-datasets"
      }
    ]
  }
};
