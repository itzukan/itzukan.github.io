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
      }
    ]
  }
};
