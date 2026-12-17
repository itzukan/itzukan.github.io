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
      }
    ]
  }
};
