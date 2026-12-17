window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "分析用データの準備",
        "prompt": "BigQuery の売上表には注文が追記されます。複数のダッシュボードで毎回同じ店舗別の日次合計を計算しています。対応する集計結果を事前に保存し、BigQuery に差分更新を任せたい。何を使いますか？",
        "choices": [
          "論理ビュー",
          "マテリアライズド ビュー",
          "テーブル スナップショット",
          "外部テーブル"
        ],
        "correct": 1,
        "reasons": [
          "クエリの定義を共有できますが、集計結果自体を保存しません。",
          "対応する集計を事前計算し、追記分を使った増分更新が可能です。",
          "特定時点の状態を残すため、新しい注文が自動で反映されません。",
          "外部のデータを参照する仕組みで、集計結果の差分更新を担いません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/materialized-views-intro"
      },
      {
        "number": 2,
        "category": "データ処理システムの設計",
        "prompt": "受注基盤の復旧訓練で、停止から45分で業務を再開しました。復元できたのは停止12分前までのデータです。目標が RTO 60分、RPO 5分なら、どの評価が正しいですか？",
        "choices": [
          "RPO のみ達成",
          "両方達成",
          "両方未達",
          "RTO のみ達成"
        ],
        "correct": 3,
        "reasons": [
          "RPO と比較するのは復旧時間ではなく失ったデータの時間幅です。",
          "復元時点が目標より古過ぎます。",
          "業務再開までの45分は目標内です。",
          "停止時間は60分以内ですが、失われた12分は許容する5分を超えます。"
        ],
        "reference": "https://docs.cloud.google.com/architecture/dr-scenarios-planning-guide"
      },
      {
        "number": 3,
        "category": "データ処理システムの設計",
        "prompt": "BigQuery の東京リージョンにある売上表と、大阪にある商品表を通常の単一リージョンのクエリで毎日結合します。商品表は小さく、東京への複製が許可されています。売上表を動かさない設計は？",
        "choices": [
          "商品表のコピーを東京に同期し、東京で結合",
          "東京で大阪の表を直接参照",
          "商品表のプロジェクト名を変更",
          "両方に同じラベルを付ける"
        ],
        "correct": 0,
        "reasons": [
          "参照する両データセットのロケーションをそろえられます。",
          "ジョブの場所を指定するだけでは表の場所は変わりません。",
          "識別名は保存場所に影響しません。",
          "分類用の情報ではロケーションの違いを解消できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/locations"
      },
      {
        "number": 4,
        "category": "データ処理システムの設計",
        "prompt": "同じロケーションにある BigQuery の専用データセットに、管理者だけが集計ビューを追加します。元表を利用者に開放せず、今後追加するビューにもまとめて元表の参照を認めるには？",
        "choices": [
          "現在のビューだけを個別に承認する",
          "利用者に元表の閲覧権限を付与する",
          "ビューを置くデータセットを元データ側で承認する",
          "元表を毎朝全件配布する"
        ],
        "correct": 2,
        "reasons": [
          "将来のビューは改めて承認が必要です。",
          "集計前の明細まで読めます。",
          "承認済みデータセット内のビューにまとめて参照を認められます。",
          "明細を非公開にする条件を満たしません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/authorized-datasets"
      },
      {
        "number": 5,
        "category": "データ処理システムの設計",
        "prompt": "店舗アプリから届く注文を一時的に受け止め、集計サービスが保守中でも送信側を待たせたくありません。保守は保存期間内に終わります。どの構成が合いますか？",
        "choices": [
          "集計 API の完了までアプリを待機させる",
          "集計完了時だけ注文を記録する",
          "Pub/Sub に発行し、事前に用意した購読から復帰後も処理する",
          "アプリから最新の注文1件だけを上書きする"
        ],
        "correct": 2,
        "reasons": [
          "保守中の処理待ちが送信側に及びます。",
          "保守中の注文が残りません。",
          "受信側が停止中でも未確認メッセージを保持できます。",
          "先に届いた注文を後で処理できません。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/overview"
      },
      {
        "number": 6,
        "category": "データの取り込みと処理",
        "prompt": "稼働中の対応済み MySQL から BigQuery に既存データを移し、その後の更新や削除も継続的に反映します。独自の差分抽出処理を減らすには？",
        "choices": [
          "Datastream で初期バックフィルと変更データキャプチャを行う",
          "初回に CSV を一度だけ読み込む",
          "最大の注文 ID より大きな行だけ読む",
          "BigQuery に空の表だけ作成する"
        ],
        "correct": 0,
        "reasons": [
          "既存行のコピーと後続の変更の取り込みを組み合わせられます。",
          "移行後の変更が反映されません。",
          "古い注文の修正や削除を見落とします。",
          "元データの変更を受け取る経路がありません。"
        ],
        "reference": "https://docs.cloud.google.com/datastream/docs/overview"
      },
      {
        "number": 7,
        "category": "データの取り込みと処理",
        "prompt": "電波状況により配送記録が数分遅れて届きます。Dataflow で配達した時刻ごとに重ならない10分単位で集計し、遅延分も一定時間反映したい。どう設計しますか？",
        "choices": [
          "受信時刻だけで10分に区切る",
          "イベント時刻の固定窓と許容遅延、遅着時の再出力を設定",
          "全期間を一つの窓にする",
          "ウォーターマーク通過後の記録を全て破棄する"
        ],
        "correct": 1,
        "reasons": [
          "遅れた記録が別の配達区間に入ります。",
          "配達した時刻に対応する区間に遅着分を加えられます。",
          "10分単位の境界がありません。",
          "反映したい遅着分も失います。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/concepts/streaming-pipelines"
      },
      {
        "number": 8,
        "category": "データの取り込みと処理",
        "prompt": "Cloud Storage のテキストを1行ずつ整形して BigQuery に一括投入します。既存の JavaScript 変換関数と出力スキーマを渡し、独自の Beam プログラムを書かずに済ませるには？",
        "choices": [
          "Cloud Storage の保存クラス変更",
          "元ファイルの単純コピー",
          "BigQuery のテーブル説明の変更",
          "Dataflow の Cloud Storage Text to BigQuery テンプレート"
        ],
        "correct": 3,
        "reasons": [
          "行の内容は変換されません。",
          "指定関数が実行されません。",
          "入出力処理は始まりません。",
          "行単位の変換関数とスキーマを指定できます。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/guides/templates/provided/cloud-storage-to-bigquery"
      },
      {
        "number": 9,
        "category": "データの取り込みと処理",
        "prompt": "Dataform で日次売上表の作成後に検査を行います。検査は別のアクションで、後続の集計 SQL は検査結果を読みません。検査成功後だけ集計へ進むには？",
        "choices": [
          "集計側の dependencies に検査アクションを明示する",
          "集計で日次売上表だけを参照する",
          "検査のファイル名を先頭順に変える",
          "集計を毎回5分遅らせる"
        ],
        "correct": 0,
        "reasons": [
          "SQL 内で参照しない処理にも依存関係を設定できます。",
          "検査と集計が並行する可能性があります。",
          "実行順はファイル名では保証されません。",
          "検査完了や成功の保証がありません。"
        ],
        "reference": "https://docs.cloud.google.com/dataform/docs/dependencies"
      },
      {
        "number": 10,
        "category": "データの取り込みと処理",
        "prompt": "注文明細は同じ注文に複数の行があり、行番号は注文ごとに1から始まります。両列に欠損はありません。Dataform で重複行だけを検知する一意性検査のキーは？",
        "choices": [
          "注文番号だけ",
          "注文番号と行番号の組",
          "行番号だけ",
          "商品名だけ"
        ],
        "correct": 1,
        "reasons": [
          "正常な複数明細も違反になります。",
          "同じ注文内で同じ行番号が再登場した場合に検知できます。",
          "異なる注文の1行目が衝突します。",
          "同じ商品を別の注文に含められなくなります。"
        ],
        "reference": "https://docs.cloud.google.com/dataform/docs/assertions"
      },
      {
        "number": 11,
        "category": "データの保存",
        "prompt": "Bigtable に多数の計測器から毎秒同程度の記録が届きます。計測器 ID はランダムに分散しています。1台の指定期間を範囲検索しやすくし、時刻の先頭集中も避ける行キーは？",
        "choices": [
          "現在時刻の後に計測器 ID",
          "行ごとに無関係な乱数だけ",
          "計測器 ID だけ",
          "計測器 ID の後に固定長の時刻"
        ],
        "correct": 3,
        "reasons": [
          "同時刻の書き込みが狭い範囲に集まります。",
          "1台の期間を連続範囲で読めません。",
          "同じ機器の各時刻を別々の行にできません。",
          "機器ごとに時系列で並び、書き込み先も機器間で分散します。"
        ],
        "reference": "https://docs.cloud.google.com/bigtable/docs/schema-design"
      },
      {
        "number": 12,
        "category": "データの保存",
        "prompt": "各地の店舗が同時に座席を予約します。複数リージョンにまたがり、リレーショナルな表と強い整合性を持つトランザクション、水平拡張を必要とします。主な保存先は？",
        "choices": [
          "Bigtable",
          "Cloud Storage",
          "Spanner",
          "Pub/Sub"
        ],
        "correct": 2,
        "reasons": [
          "行をまたぐリレーショナルな取引処理に適しません。",
          "オブジェクト保存が中心です。",
          "分散したリレーショナルデータに強い整合性のあるトランザクションを提供します。",
          "イベントの配送が目的で、予約台帳の管理には使いません。"
        ],
        "reference": "https://docs.cloud.google.com/spanner/docs/overview"
      },
      {
        "number": 13,
        "category": "データの保存",
        "prompt": "BigQuery の大きな表を地域コード、店舗番号の順でクラスタ化しました。最初のクラスタ列を生かし、読み取るブロックを絞りやすい条件は？",
        "choices": [
          "店舗番号だけを指定",
          "結果を地域コード順に並べるだけ",
          "全件の金額を合計して1行にする",
          "地域コードを指定し、その地域の店舗番号も指定"
        ],
        "correct": 3,
        "reasons": [
          "先頭列を使わず、同じ効果を見込みにくくなります。",
          "並び替えは読み取り対象を限定しません。",
          "結果が1行でも入力範囲は縮まりません。",
          "列の並びの先頭から直接絞り込めます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/clustered-tables"
      },
      {
        "number": 14,
        "category": "データの保存",
        "prompt": "検証用ファイルは Cloud Storage に45日間だけ保管し、期間中に1回程度読みます。Standard 以外で、45日後の削除が最低保存期間を下回らないクラスは？",
        "choices": [
          "Coldline",
          "Archive",
          "Nearline",
          "該当なし"
        ],
        "correct": 2,
        "reasons": [
          "最低保存期間は90日です。",
          "最低保存期間は365日です。",
          "最低保存期間は30日です。",
          "45日より短い最低保存期間のクラスがあります。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/storage-classes"
      },
      {
        "number": 15,
        "category": "分析用データの準備",
        "prompt": "BigQuery のダッシュボードで利用者が毎回異なる条件を指定します。対応クエリの頻繁に読むデータをメモリに載せて高速化したい。容量を確保する機能は？",
        "choices": [
          "クエリ結果キャッシュだけ",
          "BI Engine",
          "テーブルの有効期限",
          "Cloud Storage へのエクスポート"
        ],
        "correct": 1,
        "reasons": [
          "異なる条件の結果はそのまま再利用できません。",
          "インメモリの分析エンジンで対応するクエリを高速化します。",
          "保存期間を管理します。",
          "外部ファイルを作るだけで分析用メモリは確保されません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/bi-engine-intro"
      },
      {
        "number": 16,
        "category": "分析用データの準備",
        "prompt": "BigQuery で注文と少数の明細を常に一緒に分析します。注文を1行に保ち、各商品の数量と単価の対応も崩さず、別表との結合を減らすには？",
        "choices": [
          "明細を STRUCT の配列として注文に持たせる",
          "数量と単価の最大値だけ保存する",
          "注文と明細を独立した表に分ける",
          "商品ごとに注文を別の行にする"
        ],
        "correct": 0,
        "reasons": [
          "各明細の項目をまとめたまま複数保持できます。",
          "各商品の内訳が消えます。",
          "両方を見るたびに結合が必要です。",
          "注文を1行に保てません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/best-practices-performance-nested"
      },
      {
        "number": 17,
        "category": "運用と自動化",
        "prompt": "BigQuery のオンデマンド課金で、担当者が実行するクエリの処理量が指定上限を超える見込みなら実行前に止めたい。ジョブごとに使う設定は？",
        "choices": [
          "予算通知",
          "結果の行数制限",
          "最大課金バイト数",
          "実行後の料金レポート"
        ],
        "correct": 2,
        "reasons": [
          "通知だけではクエリを止めません。",
          "読み取る量の上限にはなりません。",
          "推定量が上限を超えれば実行前にエラーになります。",
          "処理前の制御には間に合いません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/best-practices-costs"
      },
      {
        "number": 18,
        "category": "運用と自動化",
        "prompt": "Dataflow で未処理データ量が増えています。特定の変換だけが処理の遅れを生んでいるか、工程ごとに切り分けたい。最初に見るのは？",
        "choices": [
          "月ごとの請求総額",
          "各ステージのシステム レイテンシの推移",
          "入力ファイルの作成者一覧",
          "ジョブの開始日時だけ"
        ],
        "correct": 1,
        "reasons": [
          "処理工程別の遅れは分かりません。",
          "どの段階に長く滞留しているか比較できます。",
          "処理時間の比較には使えません。",
          "途中のどこで遅れているか分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/guides/using-monitoring-intf"
      },
      {
        "number": 19,
        "category": "運用と自動化",
        "prompt": "BigQuery の容量ベースの料金体系で、夜間バッチと対話型分析が同じ計算枠を取り合っています。プロジェクトは別です。用途別に基本容量を確保するには？",
        "choices": [
          "予約を用途別に作り各プロジェクトを割り当てる",
          "予約を一つにまとめてラベルだけ変える",
          "データセット名を用途別に変える",
          "結果を保存する表を分ける"
        ],
        "correct": 0,
        "reasons": [
          "予約ごとに基準のスロット数を設計できます。",
          "計算枠は分かれません。",
          "計算容量の割り当ては変わりません。",
          "出力先を分けても計算枠は共有されたままです。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reservations-intro"
      },
      {
        "number": 20,
        "category": "運用と自動化",
        "prompt": "Airflow の日次ワークフローを数日停止しました。過去の各対象日を順に補うため、再開時に未実行の完了済み区間ごとに実行を作りたい。各処理は対象区間に限定済みです。どの設定が適切ですか？",
        "choices": [
          "catchup を無効にして最新分だけ動かす",
          "失敗時の再試行回数だけ増やす",
          "次の実行開始を翌月に延ばす",
          "catchup を有効にし、同時実行を1に制限する"
        ],
        "correct": 3,
        "reasons": [
          "古い区間が残ります。",
          "まだ作られていない実行は補えません。",
          "再開時の不足を解消できません。",
          "欠けた対象区間を補い、並行処理を抑えられます。"
        ],
        "reference": "https://docs.cloud.google.com/composer/docs/composer-3/schedule-and-trigger-dags"
      },
      {
        "number": 21,
        "category": "分析用データの準備",
        "prompt": "BigQuery の既存表 sales_202601、sales_202602 などを sales_* で参照します。表の構成は同じです。2026年1月と2月の2表だけに読み取りを絞りたい。どの条件を使いますか？",
        "choices": [
          "_TABLE_SUFFIX を固定値 202601 と 202602 の文字列に限定する",
          "結果を2行に制限する",
          "売上日で並べ替える",
          "全表の金額を合計してから2か月分の行だけ表示する"
        ],
        "correct": 0,
        "reasons": [
          "ワイルドカード部分の文字列に定数条件を指定すると対象の表を限定できます。",
          "返す行数を減らしても読む表は限定されません。",
          "並べ替えは表の選別になりません。",
          "集計前に読む表が絞られていません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/querying-wildcard-tables"
      },
      {
        "number": 22,
        "category": "データ処理システムの設計",
        "prompt": "同じ BigQuery 表を使い、配送担当には電話番号全体、集計担当には下4桁だけを返したい。元の値は残し、表の複製は避けます。どの設計が適切ですか？",
        "choices": [
          "元表の番号を下4桁に更新する",
          "行アクセスポリシーだけで配送行を絞る",
          "列の説明に閲覧条件を書く",
          "動的データマスキングで閲覧者別に値を変える"
        ],
        "correct": 3,
        "reasons": [
          "配送担当も元の番号を読めません。",
          "行を選別しても列の一部だけを隠せません。",
          "注記では取得できる値を制御できません。",
          "列のデータポリシーと権限によって元の値とマスク値を出し分けられます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/column-data-masking-intro"
      },
      {
        "number": 23,
        "category": "データ処理システムの設計",
        "prompt": "BigQuery の受注表で地域ごとに担当グループが異なります。全員が同じ表を直接問い合わせ、担当する地域の行だけを取得するには？",
        "choices": [
          "地域でクラスタ化する",
          "地域条件と担当グループを指定した行アクセスポリシー",
          "地域列だけを非表示にする",
          "地域別の集計例を配る"
        ],
        "correct": 1,
        "reasons": [
          "読み取りの効率化であり閲覧制御ではありません。",
          "利用者に応じた行の絞り込みを表側で適用できます。",
          "ほかの地域の受注額が残ります。",
          "利用者のクエリに制限は掛かりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/row-level-security-intro"
      },
      {
        "number": 24,
        "category": "データ処理システムの設計",
        "prompt": "別々の調査表を会員番号で照合します。元の番号は分析者に渡さず、同じ番号を同じ仮名に変え、管理者だけが後で復元できる設計は？",
        "choices": [
          "番号ごとに末尾2桁だけ残す",
          "番号を一方向ハッシュだけで置き換える",
          "同じ鍵と同じ条件で決定的暗号化を適用する",
          "表ごとに独立した乱数で置換し対応表を捨てる"
        ],
        "correct": 2,
        "reasons": [
          "異なる会員が同じ値になり得ます。",
          "復号して元に戻す要件に合いません。",
          "同じ入力を照合でき、復元には管理された鍵が必要です。",
          "表をまたいだ一致判定ができません。"
        ],
        "reference": "https://docs.cloud.google.com/sensitive-data-protection/docs/pseudonymization"
      },
      {
        "number": 25,
        "category": "データ処理システムの設計",
        "prompt": "BigQuery のリージョン障害に備えます。データの複製に加えて、切り替え先の計算容量もあらかじめ確保する必要があります。対応エディションで検討するのは？",
        "choices": [
          "データセットのリージョン間複製だけを設定",
          "同一リージョン内で表を複製",
          "マネージド障害復旧でデータセットとフェイルオーバー予約を構成",
          "クエリ結果のキャッシュを使う"
        ],
        "correct": 2,
        "reasons": [
          "計算容量まで確保したことにはなりません。",
          "その地域全体の停止に備えられません。",
          "データと処理容量を組み合わせて復旧に備えられます。",
          "切り替え先の計算枠を準備する機能ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/managed-disaster-recovery"
      },
      {
        "number": 26,
        "category": "データ処理システムの設計",
        "prompt": "同一リージョンから発行する配送イベントを、荷物ごとには発行順に届け、別の荷物は並行して処理します。順序指定に対応した Pub/Sub の設計は？",
        "choices": [
          "荷物番号を順序キーにして購読で順序指定を有効化",
          "全ての荷物で同一キーを使う",
          "イベントごとに新しいキーを作る",
          "本文に日時を書くだけにする"
        ],
        "correct": 0,
        "reasons": [
          "同じ荷物のイベントをまとめ、ほかの荷物とは独立に配信できます。",
          "無関係な荷物まで同じ順序に拘束します。",
          "同じ荷物でも順序が引き継がれません。",
          "本文の時刻は配信順を指定しません。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/ordering"
      },
      {
        "number": 27,
        "category": "データの取り込みと処理",
        "prompt": "BigQuery Storage Write API で複数のワーカーが別々のストリームに書き込みます。全員の成功を確認するまで公開せず、一括で同じ表に反映する方法は？",
        "choices": [
          "既定のストリームへ逐次書き込む",
          "保留中のストリームを確定して一括コミット",
          "ワーカーごとに独立してコミット",
          "読み取り側の更新間隔を延ばす"
        ],
        "correct": 1,
        "reasons": [
          "書き込み済みの部分が先に見えます。",
          "複数の保留ストリームをまとめて不可分に反映できます。",
          "失敗時に一部だけ公開されます。",
          "書き込み全体の一括反映は保証されません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/write-api"
      },
      {
        "number": 28,
        "category": "データの取り込みと処理",
        "prompt": "BigQuery で、列名や型をファイル自身から読み取りながら、ネストされたレコードを列指向形式のまま取り込みたい。どの入力形式が合いますか？",
        "choices": [
          "CSV",
          "改行区切り JSON",
          "Avro のオブジェクトコンテナ",
          "Parquet"
        ],
        "correct": 3,
        "reasons": [
          "区切り文字で値を並べる形式で、ネストされた列型は保持しません。",
          "階層は表せますが列指向のファイルではありません。",
          "スキーマを含みますがレコード単位で格納します。",
          "スキーマ情報とネスト構造を扱える列指向形式です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-parquet"
      },
      {
        "number": 29,
        "category": "データの取り込みと処理",
        "prompt": "Dataflow のストリーミング処理を新しい互換ジョブへ移します。ウィンドウ内で計算中の集計状態を引き継ぐ目的で保存するのは？",
        "choices": [
          "Dataflow スナップショット",
          "ジョブの実行グラフの画像",
          "パイプラインのテンプレートだけ",
          "出力表のスキーマ"
        ],
        "correct": 0,
        "reasons": [
          "処理中の状態を保存し、新しいジョブの初期状態として利用できます。",
          "処理の構造しか残りません。",
          "実行中の集計値は含みません。",
          "出力形式から途中の集計状態は戻せません。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/guides/using-snapshots"
      },
      {
        "number": 30,
        "category": "データの取り込みと処理",
        "prompt": "Pub/Sub で集計ロジック修正後に、昨日の正午からの確認応答済みメッセージも再処理します。対象期間は保持済みで、スナップショットはありません。どの操作が合いますか？",
        "choices": [
          "確認応答期限を延ばす",
          "購読のシーク先に昨日の正午を指定",
          "受信ワーカーを増やす",
          "順序キーを変更する"
        ],
        "correct": 1,
        "reasons": [
          "既に応答した分は戻りません。",
          "保持しているデータを指定時刻から再配信できます。",
          "処理能力は増えても配信位置は変わりません。",
          "過去の確認応答状態は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/replay-overview"
      },
      {
        "number": 31,
        "category": "データの取り込みと処理",
        "prompt": "Dataform の増分テーブルで、直近3日間を再取得します。注文ごとに入力は1行で、既存の注文は更新し新規分だけ追加したい。どの設定を使いますか？",
        "choices": [
          "常にそのまま追記する",
          "注文日だけをキーにする",
          "出力を注文 ID 順に並べる",
          "増分テーブルの uniqueKey に注文 ID を指定"
        ],
        "correct": 3,
        "reasons": [
          "再取得した注文が重複します。",
          "同日の別注文を識別できません。",
          "並べ替えだけでは既存行を更新できません。",
          "一致する行をマージの対象にできます。"
        ],
        "reference": "https://docs.cloud.google.com/dataform/docs/create-tables"
      },
      {
        "number": 32,
        "category": "データの保存",
        "prompt": "Bigtable のセンサー値はセルごとに最新3版だけを残すようガベージコレクションを設定しました。古い版が物理削除される前も読み取りを最新3版に限るには？",
        "choices": [
          "削除設定だけに依存する",
          "行数を3に制限する",
          "読み取り時にもセルごとの版数を3に制限する",
          "列ファミリー名を変える"
        ],
        "correct": 2,
        "reasons": [
          "処理が終わるまで古い版が読める場合があります。",
          "行数とセルの版数は違います。",
          "削除処理が非同期でも必要な版だけを返せます。",
          "読み取る版数を指定できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigtable/docs/garbage-collection"
      },
      {
        "number": 33,
        "category": "データの保存",
        "prompt": "日付で分割した BigQuery の巨大な表で、利用者が日付条件を忘れたクエリを送る事故を減らしたい。パーティションの絞り込みに使える条件を必須にする設定は？",
        "choices": [
          "古い区画に有効期限を設定する",
          "顧客 ID でクラスタ化する",
          "結果の表示を100行に制限する",
          "パーティション フィルタを必須にする"
        ],
        "correct": 3,
        "reasons": [
          "残った全期間の走査は防げません。",
          "日付条件の指定は強制されません。",
          "入力範囲の制限にはなりません。",
          "対象区画の選別に使える条件のないクエリを拒否します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/partitioned-tables"
      },
      {
        "number": 34,
        "category": "データの保存",
        "prompt": "BigQuery の元表と同じリージョン・組織内で、検証用に独立して更新できる表をすぐに用意します。作成時の全件コピーを省きたい。どれが適切ですか？",
        "choices": [
          "テーブル スナップショット",
          "論理ビュー",
          "テーブル クローン",
          "全行を別表に書き出す"
        ],
        "correct": 2,
        "reasons": [
          "保存した時点の内容は読み取り専用です。",
          "クエリ結果の参照であり、独立した更新用コピーではありません。",
          "変更が生じるまで元表のデータを共有し、独立して編集できます。",
          "最初に全件を複製します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/table-clones-intro"
      },
      {
        "number": 35,
        "category": "データの保存",
        "prompt": "Cloud Storage で保持ポリシーのないバケットのうち、調査中の1ファイルだけを担当者が解除するまで削除や置換から保護します。何を設定しますか？",
        "choices": [
          "バケット全体の保持期間",
          "対象オブジェクトの一時保留",
          "ストレージクラスを Archive に変更",
          "ファイルの説明に調査中と記載"
        ],
        "correct": 1,
        "reasons": [
          "関係のないファイルにも影響します。",
          "保留中はそのオブジェクトの削除や置換を防ぎます。",
          "長期保存向けでも削除操作は止まりません。",
          "注記だけでは保護されません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/object-holds"
      },
      {
        "number": 36,
        "category": "分析用データの準備",
        "prompt": "BigQuery で数十億行の明細から顧客別の合計金額を出し、顧客表から氏名を付けます。顧客表は ID ごとに1行です。結合に渡す明細側の行数を減らすには？",
        "choices": [
          "明細を顧客 ID 別に合計してから顧客表と結合",
          "全明細を結合してから合計",
          "明細の金額だけで重複を除く",
          "明細の先頭1万行を使う"
        ],
        "correct": 0,
        "reasons": [
          "必要な金額を保ったまま顧客単位に縮められます。",
          "結合時点ではまだ全行です。",
          "同額の別売上まで消えます。",
          "全期間の合計になりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/best-practices-performance-compute"
      },
      {
        "number": 37,
        "category": "分析用データの準備",
        "prompt": "BigQuery の複数ステートメントの処理で、重い中間集計を後続の3文から参照します。再計算を避け、長期保存用の表も作りたくありません。何を使いますか？",
        "choices": [
          "各文の中で同じ集計を繰り返す",
          "最初の文だけに共通テーブル式を定義",
          "一時テーブルに集計結果を保存",
          "結果の列名をそろえる"
        ],
        "correct": 2,
        "reasons": [
          "文をまたいだ再利用を保証できません。",
          "その文の外では参照できません。",
          "同じ処理の後続文で計算済みの結果を再利用できます。",
          "列名をそろえても結果は共有されません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/multi-statement-queries"
      },
      {
        "number": 38,
        "category": "運用と自動化",
        "prompt": "BigQuery のあるプロジェクトで昨日実行したクエリを、消費したスロット時間の大きい順に調べます。同じリージョンの JOBS ビューで比較する列は？",
        "choices": [
          "total_bytes_processed",
          "total_slot_ms",
          "creation_time",
          "end_time"
        ],
        "correct": 1,
        "reasons": [
          "処理したデータ量です。",
          "ジョブが消費したスロット時間の合計をミリ秒単位で示します。",
          "ジョブを作成した時刻です。",
          "終了の時刻だけでは並列計算の量は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/information-schema-jobs"
      },
      {
        "number": 39,
        "category": "運用と自動化",
        "prompt": "Dataflow のストリーミングジョブを計画停止します。新たな入力を止め、受け取ったデータを処理してから終了したい。窓が早く閉じる影響は確認済みです。どの操作が合いますか？",
        "choices": [
          "ドレイン",
          "キャンセル",
          "ワーカーの上限を増やす",
          "画面の自動更新を止める"
        ],
        "correct": 0,
        "reasons": [
          "新しい入力の受け付けを止め、処理中のデータを完了させます。",
          "処理途中のデータが残る可能性があります。",
          "入力を停止する操作ではありません。",
          "ジョブ自体は動き続けます。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/guides/stopping-a-pipeline"
      },
      {
        "number": 40,
        "category": "運用と自動化",
        "prompt": "Cloud Composer で複数の DAG が一斉に予定時刻を過ぎても起動しません。スケジューラが定期的に動作を知らせているかを直接調べる指標は？",
        "choices": [
          "出力表の列数",
          "ワーカーのディスク容量だけ",
          "完了済みタスクの平均所要時間",
          "スケジューラのハートビート"
        ],
        "correct": 3,
        "reasons": [
          "処理先の構造しか分かりません。",
          "スケジューラの動作通知は確認できません。",
          "未起動の原因を直接確認できません。",
          "定期的な動作通知が途絶えていないか確認できます。"
        ],
        "reference": "https://docs.cloud.google.com/composer/docs/composer-3/monitor-environments"
      }
    ]
  }
};
