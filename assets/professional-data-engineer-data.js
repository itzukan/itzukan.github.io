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
      },
      {
        "number": 41,
        "category": "運用と自動化",
        "prompt": "BigQuery の日付分割表で、特定の日だけ取り込み量が急増した疑いがあります。明細を全件読み取らずに、各パーティションの行数と論理バイト数を直接比較できるメタデータは？",
        "choices": [
          "INFORMATION_SCHEMA.JOBS",
          "INFORMATION_SCHEMA.PARTITIONS",
          "INFORMATION_SCHEMA.COLUMNS",
          "INFORMATION_SCHEMA.SCHEMATA"
        ],
        "correct": 1,
        "reasons": [
          "ジョブ単位の処理実績で、現在の区画別の保存量とは異なります。",
          "PARTITION_ID ごとに TOTAL_ROWS と TOTAL_LOGICAL_BYTES を確認できます。",
          "列名やデータ型などの定義です。",
          "データセット単位の情報で、個別の区画の行数は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/information-schema-partitions"
      },
      {
        "number": 42,
        "category": "データ処理システムの設計",
        "prompt": "Cloud Storage の Parquet を移動せず BigQuery から分析します。利用者にバケットの直接閲覧権限を配らず、表側でアクセスを管理する設計は？",
        "choices": [
          "利用者ごとにバケットの閲覧権限を付与",
          "毎晩全ファイルを BigQuery にコピー",
          "ファイル名だけを表に登録",
          "接続を使ってアクセスを委任する BigLake テーブル"
        ],
        "correct": 3,
        "reasons": [
          "直接閲覧させない条件に反します。",
          "データを複製せずに使う条件に合いません。",
          "ファイル内の列を分析できません。",
          "接続のサービスアカウントが元データを読み、利用者の表への権限と分離できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/biglake-intro"
      },
      {
        "number": 43,
        "category": "データ処理システムの設計",
        "prompt": "複数の取引先が、提供者の更新する BigQuery データを自分のプロジェクトから利用します。配布用コピーを増やさず、掲載と購読を管理する仕組みは？",
        "choices": [
          "BigQuery sharing の限定公開のデータ交換でリスティングを提供",
          "取引先ごとに表を複製",
          "毎月 CSV を送付",
          "各社に別々のスナップショットを配る"
        ],
        "correct": 0,
        "reasons": [
          "購読側はリンクされたデータセットを通じて参照できます。",
          "更新のたびに配布先との同期が必要です。",
          "提供元の最新データに直接つながりません。",
          "作成後の変更をそのまま参照できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/analytics-hub-introduction"
      },
      {
        "number": 44,
        "category": "データ処理システムの設計",
        "prompt": "複数の BigQuery 表に散在する給与列だけを同じ機密区分で管理します。権限のない人が給与列を明示して読むとエラーにしたい。値の置換は不要です。使う機能は？",
        "choices": [
          "行レベルの制御だけ",
          "給与をゼロにマスクする",
          "共通のポリシータグによる列レベルのアクセス制御",
          "テーブルに費用管理ラベルを付ける"
        ],
        "correct": 2,
        "reasons": [
          "行を絞っても同じ行の列を区別できません。",
          "読み取り拒否ではなく代替値を返します。",
          "複数の列に同じタグを割り当て、機密区分ごとに権限を設定できます。",
          "列ごとの閲覧権限を設定できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/column-level-security-intro"
      },
      {
        "number": 45,
        "category": "データ処理システムの設計",
        "prompt": "東京リージョンに作る BigQuery 表で、セキュリティ部門が管理する Cloud KMS の鍵を使います。サービスアカウントの権限は設定済みです。鍵の配置は？",
        "choices": [
          "大阪リージョン",
          "米国マルチリージョン",
          "データセットと同じ東京リージョン",
          "鍵の配置はどこでもよい"
        ],
        "correct": 2,
        "reasons": [
          "国内でもデータセットの場所とは異なります。",
          "東京のデータセットには対応しません。",
          "単一リージョンのデータセットに対応する場所の鍵を使います。",
          "権限だけでなく場所の要件があります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/customer-managed-encryption"
      },
      {
        "number": 46,
        "category": "データの取り込みと処理",
        "prompt": "Pub/Sub の一部のメッセージだけが形式不正で繰り返し失敗します。何度か配信を試した後に隔離し、後から調査できるようにするには？",
        "choices": [
          "配信不能トピックと調査用の購読を用意する",
          "受信処理の台数だけ増やす",
          "全てのエラーを確認応答して破棄",
          "タイムアウトを長くするだけ"
        ],
        "correct": 0,
        "reasons": [
          "必要な権限を設定すると、配信試行回数の目安に達したメッセージを転送できます。",
          "形式不正は直らず隔離もされません。",
          "後から調べる情報が残りません。",
          "再試行後の移送先がありません。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/dead-letter-topics"
      },
      {
        "number": 47,
        "category": "データの取り込みと処理",
        "prompt": "イベントの送信元が増えたので、Pub/Sub がメッセージ本文を受け入れる時点で必須項目や型を検査したい。どこに規約を設定しますか？",
        "choices": [
          "購読の属性フィルタ",
          "トピックに Avro または Protocol Buffers のスキーマを関連付ける",
          "受信先の表の説明",
          "配信順序の設定"
        ],
        "correct": 1,
        "reasons": [
          "本文の型は検証しません。",
          "発行時に本文が指定形式に合うか検証されます。",
          "発行時の検査に使われません。",
          "順番とデータ形式は別です。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/schemas"
      },
      {
        "number": 48,
        "category": "データの取り込みと処理",
        "prompt": "Dataflow の処理結果は重複なく確定する設定ですが、変換中に呼ぶ外部のポイント加算 API には再試行があり得ます。二重加算を防ぐ設計は？",
        "choices": [
          "呼び出すたびに別の ID を発行",
          "ワーカー数を1にする",
          "Dataflow の結果保証だけに任せる",
          "注文ごとに同じ処理 ID を送り、受信側で加算と処理済み記録を一体で確定"
        ],
        "correct": 3,
        "reasons": [
          "同じ注文の再試行か判別できません。",
          "単一ワーカーでも再試行は起こります。",
          "外部 API の副作用まで一度に制限されません。",
          "再試行でも同じ注文を識別し、一度だけ反映できます。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/concepts/exactly-once"
      },
      {
        "number": 49,
        "category": "データの取り込みと処理",
        "prompt": "BigQuery に読み込む CSV の備考欄には引用符で囲んだ複数行の文章があります。正常な備考の途中で行が切れる場合、引用符の指定が正しければ何を変更しますか？",
        "choices": [
          "引用符内の改行を許可する",
          "ヘッダーのスキップ行数を増やす",
          "末尾の列不足を許可する",
          "エラー行の許容数を増やす"
        ],
        "correct": 0,
        "reasons": [
          "囲まれた改行を一つのフィールドの一部として扱います。",
          "本文中の改行の解釈は変わりません。",
          "文章の途中で分割される原因は残ります。",
          "正常な備考が取り込まれずに失われるおそれがあります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-csv"
      },
      {
        "number": 50,
        "category": "データの取り込みと処理",
        "prompt": "日付分割表の昨日の区画だけを再作成します。新しい全件が別表に準備済みです。読み手に途中の空の状態を見せず、差し替え失敗時には元のデータを残すには？",
        "choices": [
          "削除を確定後に別ジョブで追加",
          "対象日の削除と再挿入を一つのトランザクションで確定",
          "新しい行を追記するだけ",
          "表全体を昨日分だけで上書き"
        ],
        "correct": 1,
        "reasons": [
          "追加まで空になり、失敗時に元に戻りません。",
          "両方をまとめて反映し、失敗時はロールバックできます。",
          "既存分と重複します。",
          "ほかの日付のデータまで消えます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/using-dml-with-partitioned-tables"
      },
      {
        "number": 51,
        "category": "データの保存",
        "prompt": "BigQuery の表を1時間前に誤更新しました。タイムトラベル期間内で、更新直前と現在の行を比較してから修正対象を決めます。今の表を変更せず、過去の内容を読むには？",
        "choices": [
          "今の表をそのままコピー",
          "ジョブの開始時刻だけを調べる",
          "表の有効期限を延ばす",
          "更新直前の時刻を FOR SYSTEM_TIME AS OF で指定"
        ],
        "correct": 3,
        "reasons": [
          "更新済みの値がコピーされます。",
          "変更前の行の内容は得られません。",
          "読み取る時点は変わりません。",
          "保持期間内の過去の状態を読み取れます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/time-travel"
      },
      {
        "number": 52,
        "category": "データの保存",
        "prompt": "月末の BigQuery 表を、元表のタイムトラベル期間を超えて半年間、読み取り専用の状態で残したい。作成時の全件コピーも避けるには？",
        "choices": [
          "現在の表を読む論理ビューを作る",
          "タイムトラベルだけを利用",
          "月末にテーブル スナップショットを作り必要な有効期限を指定",
          "CSV として全行を書き出す"
        ],
        "correct": 2,
        "reasons": [
          "元表の更新が結果に反映されます。",
          "半年間は参照できません。",
          "取得時点を固定し、元表と共通のデータを共有できます。",
          "最初に全件を複製します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/table-snapshots-intro"
      },
      {
        "number": 53,
        "category": "データの保存",
        "prompt": "複製された Bigtable の2クラスタで、日中は店舗用の読み書きを一方に、多少の遅延を許容する分析を他方に固定します。経路を分ける設定は？",
        "choices": [
          "両方とも同じ単一クラスタを指定",
          "両方とも全クラスタへの自動ルーティングを利用",
          "行キーに用途名を付けるだけ",
          "用途別のアプリ プロファイルで異なる単一クラスタを指定"
        ],
        "correct": 3,
        "reasons": [
          "分析の負荷が店舗処理と競合します。",
          "用途別の行き先が固定されません。",
          "リクエストを受けるクラスタは選択できません。",
          "各アプリの要求先を分けて負荷を隔離できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigtable/docs/routing"
      },
      {
        "number": 54,
        "category": "データの保存",
        "prompt": "Cloud Storage のバージョニングで旧世代の費用が増えました。現行版は残し、旧版になってから30日経過した世代だけを削除対象にする条件は？",
        "choices": [
          "全世代を作成から30日で削除",
          "旧版を作成から30日で削除",
          "非現行世代を対象に非現行になってからの日数を30日にする",
          "新しい世代を3個残す"
        ],
        "correct": 2,
        "reasons": [
          "現行版も対象になり得ます。",
          "長く現行だった版は上書き直後に対象になり得ます。",
          "上書きで旧版になった時点を基準にできます。",
          "世代数と経過日数は一致しません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/lifecycle"
      },
      {
        "number": 55,
        "category": "分析用データの準備",
        "prompt": "BigQuery で地域別、店舗別の売上に加えて、地域ごとの小計と全体合計を同じ集計で出します。店舗だけの横断合計は不要です。使うグループ化は？",
        "choices": [
          "地域と店舗の通常の GROUP BY",
          "ROLLUP(地域, 店舗)",
          "CUBE(地域, 店舗) を絞り込みなしで使う",
          "ROLLUP(店舗, 地域)"
        ],
        "correct": 1,
        "reasons": [
          "地域と店舗の組しか得られません。",
          "指定順に階層をたどり、地域別小計と総合計も作れます。",
          "店舗だけの集計も作られます。",
          "小計が店舗単位になります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax"
      },
      {
        "number": 56,
        "category": "分析用データの準備",
        "prompt": "数十億件のログから利用者 ID の種類数を概算し、集計に使うメモリを抑えたい。正確な請求には使いません。適した BigQuery 関数は？",
        "choices": [
          "APPROX_COUNT_DISTINCT",
          "COUNT(*)",
          "COUNT(DISTINCT 利用者ID)",
          "APPROX_TOP_COUNT"
        ],
        "correct": 0,
        "reasons": [
          "異なる値の数を近似して求めます。",
          "同じ人の複数行も全て数えます。",
          "正確な重複除去を求める処理です。",
          "頻出値とその概算件数を返します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/approximate_aggregate_functions"
      },
      {
        "number": 57,
        "category": "分析用データの準備",
        "prompt": "注文表で明細の配列が空の注文も、注文番号を残して一覧化します。BigQuery で明細を1行ずつ展開し、空のときは明細側が NULL の行を残すには？",
        "choices": [
          "INNER JOIN UNNEST",
          "CROSS JOIN UNNEST",
          "注文を左側にした LEFT JOIN UNNEST",
          "ARRAY_LENGTH だけを表示"
        ],
        "correct": 2,
        "reasons": [
          "空配列に対応する行は残りません。",
          "展開結果が0件の注文は消えます。",
          "対応する明細がなくても左側の注文が残ります。",
          "件数は得られますが個々の明細を展開できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/arrays"
      },
      {
        "number": 58,
        "category": "運用と自動化",
        "prompt": "BigQuery で2表を結合すると処理量が想定の数十倍になります。両表に同じキーの行が多数あることが原因か、どの工程で行数が膨らんだかをまず確かめるには？",
        "choices": [
          "最終結果の表示行数だけを見る",
          "実行グラフで結合ステージの入力行数と出力行数を比べる",
          "データセットの作成日を見る",
          "出力表の列数を調べる"
        ],
        "correct": 1,
        "reasons": [
          "途中で増えて再集計された行は見えません。",
          "結合時の行数増加を特定し、キーの重複調査につなげられます。",
          "工程ごとの処理量は分かりません。",
          "行数の変化は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/query-plan-explanation"
      },
      {
        "number": 59,
        "category": "運用と自動化",
        "prompt": "BigQuery の複数のジョブが同時に動いたとき、どの秒に計算資源の消費が集中したか調べたい。ジョブごとの合計だけでは不十分です。使うメタデータは？",
        "choices": [
          "JOBS_TIMELINE の period_slot_ms",
          "JOBS の total_slot_ms だけ",
          "PARTITIONS の total_rows",
          "TABLES の creation_time"
        ],
        "correct": 0,
        "reasons": [
          "1秒ごとのスロット使用量を集計できます。",
          "合計値からピークの秒は分かりません。",
          "保存した行数です。",
          "表の作成時刻です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/information-schema-jobs-timeline"
      },
      {
        "number": 60,
        "category": "運用と自動化",
        "prompt": "オンデマンド課金の BigQuery で、同じプロジェクトの各利用者に共通の日次クエリ処理量の上限を設けたい。厳密な金額の上限ではなく使い過ぎの抑制が目的です。どれを使いますか？",
        "choices": [
          "個別ジョブの最大課金バイト数だけ",
          "請求予算の通知だけ",
          "プロジェクト全体の日次上限だけ",
          "ユーザーごとの1日あたりのカスタム クエリ割り当て"
        ],
        "correct": 3,
        "reasons": [
          "複数ジョブの日次合計は制限できません。",
          "通知ではクエリ実行を制限できません。",
          "1人が枠を使い切る可能性があります。",
          "利用者単位の日次処理量を制限できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/custom-quotas"
      },
      {
        "number": 61,
        "category": "データの保存",
        "prompt": "BigQuery に同じ構造の売上表が日ごとに数千個あります。毎日増える表のメタデータや権限確認の負荷を抑え、売上日の範囲で読み取り対象も絞れる保存設計に変えたい。どれを選びますか？",
        "choices": [
          "店舗ごとにさらに表を分ける",
          "全表を参照する論理ビューだけを作る",
          "売上日でパーティション分割した一つの表に移行する",
          "日別の表名を短くする"
        ],
        "correct": 2,
        "reasons": [
          "表の数がさらに増えます。",
          "参照方法はまとめられますが、元表ごとの管理負荷が残ります。",
          "表の管理をまとめ、売上日の条件で必要な区画だけを読み取れます。",
          "名前を短くしても管理する表の個数は減りません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/best-practices-performance-compute"
      },
      {
        "number": 62,
        "category": "データ処理システムの設計",
        "prompt": "BigQuery の売上明細と Cloud SQL の最新の支店区分を月に一度だけ照合します。区分表は小さく、対応する接続と権限は設定済みです。区分表の常設コピーを作らずに照合するには？",
        "choices": [
          "区分表を毎朝全件転送する",
          "先月の区分を固定値にする",
          "売上明細の保存期間を延ばす",
          "EXTERNAL_QUERY で区分を取得し売上と結合"
        ],
        "correct": 3,
        "reasons": [
          "区分の常設コピーが残ります。",
          "最新の区分を反映できません。",
          "別のデータベースの情報は取得できません。",
          "連携クエリで外部データベースの結果を参照できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/federated-queries-intro"
      },
      {
        "number": 63,
        "category": "データ処理システムの設計",
        "prompt": "対応リージョンの Amazon S3 に大規模な履歴があります。元ファイルを Google Cloud に全件移動せず、BigQuery の SQL で保存先のクラウド内で処理して小さな集計結果を得たい。選ぶ機能は？",
        "choices": [
          "BigQuery Omni",
          "全ファイルを Cloud Storage に転送",
          "Cloud SQL の読み取りレプリカ",
          "BigQuery のローカル表だけを参照"
        ],
        "correct": 0,
        "reasons": [
          "データのあるクラウド側で対応するクエリを実行できます。",
          "先に全量を移動する必要があります。",
          "S3 のファイルを直接分析する機能ではありません。",
          "S3 にある未移行の履歴が対象外です。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/omni-introduction"
      },
      {
        "number": 64,
        "category": "データ処理システムの設計",
        "prompt": "社内のファイルサーバーに保存した数百万の画像を、ディレクトリ構成を保ちながら Cloud Storage へ定期転送したい。社内にエージェントを配置でき、個別のコピー処理の開発を避けたい。何を使いますか？",
        "choices": [
          "Datastream の変更データキャプチャ",
          "Storage Transfer Service のエージェント方式",
          "BigQuery の連携クエリ",
          "Cloud Scheduler だけ"
        ],
        "correct": 1,
        "reasons": [
          "データベースの変更を扱う仕組みです。",
          "ファイルシステムからの転送をスケジュールして管理できます。",
          "画像ファイルの定期コピーは行いません。",
          "起動のタイミングは指定できますが転送処理は別途必要です。"
        ],
        "reference": "https://docs.cloud.google.com/storage-transfer/docs/overview"
      },
      {
        "number": 65,
        "category": "データ処理システムの設計",
        "prompt": "センサーのイベントは既に BigQuery の表と互換性のある形式です。複雑な変換は不要で、Pub/Sub から自前の受信プログラムを常時動かさずに表へ書き込みたい。どの購読方式が適切ですか？",
        "choices": [
          "通常のプル購読だけ",
          "Cloud Storage サブスクリプションだけ",
          "BigQuery サブスクリプション",
          "HTTP プッシュ購読だけ"
        ],
        "correct": 2,
        "reasons": [
          "取得して書き込む処理が必要です。",
          "書き込み先はバケットです。",
          "指定した表にサービスが直接書き込みます。",
          "リクエストを受けて表に書く処理が必要です。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/bigquery"
      },
      {
        "number": 66,
        "category": "データ処理システムの設計",
        "prompt": "広告部門が Google 広告のレポートを毎日 BigQuery に取り込み、過去の対象日も再取得したい。独自の API 連携を保守せずに済む機能は？",
        "choices": [
          "BigQuery Data Transfer Service の Google 広告転送",
          "既存表に対する SQL の定期集計だけ",
          "Cloud Billing のエクスポート",
          "手作業での CSV 保存"
        ],
        "correct": 0,
        "reasons": [
          "対応するレポートの定期取り込みと過去分の転送を管理できます。",
          "元の広告レポートを取得できません。",
          "クラウド利用料金と広告の成果指標は別です。",
          "日次の自動取り込みになりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/dts-introduction"
      },
      {
        "number": 67,
        "category": "データの取り込みと処理",
        "prompt": "注文イベントの JSON 本文にだけ地域コードがあります。Pub/Sub の購読フィルタで配信前に地域別に分けたい。発行側で行う変更は？",
        "choices": [
          "本文の先頭に地域コードを移す",
          "地域コードをメッセージ属性にも設定する",
          "地域コードを順序キーだけに使う",
          "本文の文字コードを変更する"
        ],
        "correct": 1,
        "reasons": [
          "先頭でも本文はフィルタの対象外です。",
          "購読フィルタは属性を条件にできます。",
          "配信順を決めてもフィルタ用の属性にはなりません。",
          "属性がなければ地域で判定できません。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/subscription-message-filter"
      },
      {
        "number": 68,
        "category": "データの取り込みと処理",
        "prompt": "同じリージョンで受信する Pub/Sub の購読で、確認応答が成功した後に同じメッセージ ID が再配信されない保証を使いたい。どの設計が合いますか？",
        "choices": [
          "プッシュ購読に切り替えるだけ",
          "保持期間を短くする",
          "発行時に順序キーを指定する",
          "プル購読で exactly-once delivery を有効にする"
        ],
        "correct": 3,
        "reasons": [
          "この保証を利用できるのはプル方式です。",
          "確認応答の成功に基づく配信保証にはなりません。",
          "順序の制御と再配信防止は別です。",
          "同一リージョンで確認応答に成功したメッセージの再配信を防ぎます。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/exactly-once-delivery"
      },
      {
        "number": 69,
        "category": "データの取り込みと処理",
        "prompt": "複数チームが同じ Dataflow 処理を異なる入出力先で実行します。パイプラインと依存ライブラリをコンテナにまとめ、実行時パラメータで起動したい。何を配布しますか？",
        "choices": [
          "Flex テンプレートの仕様と対応するコンテナイメージ",
          "処理結果の CSV だけ",
          "ジョブの監視画面の URL",
          "入力スキーマだけ"
        ],
        "correct": 0,
        "reasons": [
          "実行環境をイメージ化し、起動時に設定値を渡せます。",
          "プログラムが含まれません。",
          "実行環境は再構築されません。",
          "処理ロジックとライブラリを渡せません。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/guides/templates/using-flex-templates"
      },
      {
        "number": 70,
        "category": "データの取り込みと処理",
        "prompt": "Cloud Storage の注文データを BigQuery の改行区切り JSON として一括ロードします。各注文は明細配列を持ちます。どのファイル構造が合いますか？",
        "choices": [
          "全注文を一つの巨大な配列で囲む",
          "1行に1注文の JSON オブジェクトを置き、明細はその中の配列にする",
          "注文を字下げして複数行に分ける",
          "先頭に CSV の見出し行を置く"
        ],
        "correct": 1,
        "reasons": [
          "行ごとの注文オブジェクトになりません。",
          "注文単位の行境界と明細の階層を保てます。",
          "1行1オブジェクトの要件を満たしません。",
          "先頭行が JSON オブジェクトになりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-json"
      },
      {
        "number": 71,
        "category": "データの取り込みと処理",
        "prompt": "毎日届く CSV で、商品コードの先頭のゼロが自動判定後に消えました。将来は英字も入ります。数値だけの日にも値を保つ方法は？",
        "choices": [
          "整数として保存し後で文字列に戻す",
          "自動判定を毎日やり直す",
          "小数型に変える",
          "スキーマで商品コードを STRING に固定する"
        ],
        "correct": 3,
        "reasons": [
          "失われたゼロの個数は復元できません。",
          "数字だけの日には再び数値と判定され得ます。",
          "英字を含むコードに対応できません。",
          "数値への変換を避け、先頭のゼロや英字を保持できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/schema-detect"
      },
      {
        "number": 72,
        "category": "データの保存",
        "prompt": "研究データの配布元は Cloud Storage の保存料を負担します。ダウンロードに伴うリクエスト料とデータ転送料は各利用機関が指定する課金プロジェクトに請求したい。必要な権限がある場合の設定は？",
        "choices": [
          "ファイルごとに研究機関のラベルを付与",
          "全機関に閲覧権限だけ付与",
          "Requester Pays を有効化",
          "保持ポリシーを設定"
        ],
        "correct": 2,
        "reasons": [
          "分類だけでは請求先は変わりません。",
          "閲覧できても料金負担は切り替わりません。",
          "リクエストに利用機関の課金プロジェクトを指定できます。",
          "削除の制限と請求先の指定は別です。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/requester-pays"
      },
      {
        "number": 73,
        "category": "データの保存",
        "prompt": "Bigtable でセルの旧版を片付けます。30日を過ぎ、かつ最新3版にも含まれない場合だけ削除対象にしたい。期間と版数のガベージコレクション規則をどう組み合わせますか？",
        "choices": [
          "和集合で結ぶ",
          "期間の規則だけ使う",
          "版数の規則だけ使う",
          "積集合で結ぶ"
        ],
        "correct": 3,
        "reasons": [
          "片方だけに当てはまる版も対象になります。",
          "更新の少ないセルで最新3版まで対象になり得ます。",
          "新しい4版目も対象になります。",
          "二つの削除条件を両方満たす版だけが対象です。"
        ],
        "reference": "https://docs.cloud.google.com/bigtable/docs/garbage-collection"
      },
      {
        "number": 74,
        "category": "データの保存",
        "prompt": "分析途中の BigQuery 表を1週間後の指定時刻に自動削除します。同じデータセットのほかの表は残します。最小の設定は？",
        "choices": [
          "データセットの既定の有効期限を今から変更",
          "ビューから対象表を外す",
          "対象テーブルの有効期限を指定",
          "表の説明欄に削除予定日を書く"
        ],
        "correct": 2,
        "reasons": [
          "作成済みの対象表には反映されません。",
          "表は保存されたままです。",
          "この表だけに削除予定時刻を設定できます。",
          "自動削除は実行されません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/managing-tables"
      },
      {
        "number": 75,
        "category": "分析用データの準備",
        "prompt": "支店ごとに最高売上の担当者を同率なら全員残します。BigQuery で支店別に売上降順の RANK を計算済みです。同じ SELECT 内で使う条件は？",
        "choices": [
          "WHERE で計算後の順位を指定",
          "QUALIFY で順位が1の行を残す",
          "全体に LIMIT 1 を指定",
          "ROW_NUMBER を使い1番だけを残す"
        ],
        "correct": 1,
        "reasons": [
          "ウィンドウ関数より先に評価されます。",
          "ウィンドウ関数の計算後に各支店の同率首位も抽出できます。",
          "支店ごとに全員は残りません。",
          "同率でも1人だけに絞られます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax"
      },
      {
        "number": 76,
        "category": "分析用データの準備",
        "prompt": "毎日1行ある売上表で、各日の直近7日間の平均を表示します。当日を含み、少なくとも7日分あるときの AVG の窓は？",
        "choices": [
          "日付昇順で6行前から現在行まで",
          "日付昇順で7行前から現在行まで",
          "日付昇順で7行前から1行前まで",
          "先頭行から現在行まで"
        ],
        "correct": 0,
        "reasons": [
          "過去6日と当日の計7日です。",
          "当日を含めると8日です。",
          "当日が含まれません。",
          "日数が増えると累積平均になります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/window-function-calls"
      },
      {
        "number": 77,
        "category": "分析用データの準備",
        "prompt": "日ごとの訪問者データから任意の期間のユニーク人数を概算します。同じ人が別の日にも訪れます。元の ID 一覧を毎回読み直さず、重複も考慮できる保存方法は？",
        "choices": [
          "日別の人数を単純合計",
          "日別人数の最大値を取る",
          "日ごとに HLL++ スケッチを作り期間分を統合",
          "日別の概算人数だけを足す"
        ],
        "correct": 2,
        "reasons": [
          "複数日来た人を重複して数えます。",
          "ほかの日だけ訪れた人を反映できません。",
          "集合を要約した情報をマージして異なる ID の数を推定できます。",
          "概算値だけでは日をまたぐ重複を扱えません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/hll_functions"
      },
      {
        "number": 78,
        "category": "運用と自動化",
        "prompt": "同じ BigQuery クエリの再実行だけが非常に速くなりました。結果キャッシュの利用有無をジョブ履歴から直接判定する列は？",
        "choices": [
          "creation_time",
          "cache_hit",
          "user_email",
          "statement_type"
        ],
        "correct": 1,
        "reasons": [
          "開始前の作成日時です。",
          "保存済みの結果が使われたかを示します。",
          "実行した主体を示します。",
          "SQL 文の種類を表します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/information-schema-jobs"
      },
      {
        "number": 79,
        "category": "運用と自動化",
        "prompt": "BigQuery のオンデマンド分析で、大きな結合を実行する前に SQL の妥当性と推定処理バイト数を調べたい。結果データは不要です。使う方法は？",
        "choices": [
          "ドライラン",
          "通常の実行後に履歴を調べる",
          "出力行数を10行に制限して実行",
          "バッチ優先度で投入"
        ],
        "correct": 0,
        "reasons": [
          "本処理を実行せずに検証と処理量の見積もりができます。",
          "処理が既に実行されます。",
          "実際の読み取りを伴い得ます。",
          "実行の優先度を変えても見積もり専用にはなりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/running-queries"
      },
      {
        "number": 80,
        "category": "運用と自動化",
        "prompt": "Dataflow の店舗別加算で全取引の8割が1店舗に集中しています。特定キーの処理が遅く、ワーカーを追加しても改善しません。加算は順序に依存しません。何を変えますか？",
        "choices": [
          "ワーカーの上限だけ増やし続ける",
          "最大店舗の取引を間引く",
          "店舗ごとの合計を平均に変える",
          "集中するキーを複数に分けて部分集計し、最後に店舗単位で合算"
        ],
        "correct": 3,
        "reasons": [
          "単一キーへの集中は解消されません。",
          "集計対象が減り正しい合計になりません。",
          "必要な指標が変わります。",
          "同じ店舗の処理を並列化しつつ合計を保てます。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/guides/troubleshoot-bottlenecks"
      },
      {
        "number": 81,
        "category": "分析用データの準備",
        "prompt": "BigQuery で同じ列名と型を持つ2拠点の売上結果を縦に連結します。列の順序が違っても列名で自動的に対応付け、同じ値の取引も省かずに残す演算子は？",
        "choices": [
          "UNION DISTINCT BY NAME",
          "UNION ALL BY NAME",
          "UNION ALL",
          "INTERSECT DISTINCT BY NAME"
        ],
        "correct": 1,
        "reasons": [
          "列名で対応しますが重複行を取り除きます。",
          "BY NAME で列名を照合し、ALL で重複を含む全行を残します。",
          "既定では列の位置で対応するため、順序が違うと別の列が対応します。",
          "共通する行だけを重複を除いて返します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax"
      },
      {
        "number": 82,
        "category": "データ処理システムの設計",
        "prompt": "取引明細への直接のアクセスを許可せず、利用者が指定した支店の集計値だけを BigQuery の関数から返します。関数は管理者が管理します。呼び出し元に元表の閲覧権限を配らない方法は？",
        "choices": [
          "元表の閲覧者に全員を追加する",
          "利用者に明細をコピーする",
          "関数の引数名を変更するだけ",
          "元データセットで対象のルーティンを承認する"
        ],
        "correct": 3,
        "reasons": [
          "明細の直接参照も可能になります。",
          "集計前の情報を渡してしまいます。",
          "引数の名称はアクセス権を変更しません。",
          "承認されたルーティンを通じて必要な結果を返せます。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/authorized-routines"
      },
      {
        "number": 83,
        "category": "データ処理システムの設計",
        "prompt": "単一リージョンの東京に BigQuery のデータセットを新設します。Cloud Storage から頻繁に一括読み込みを行う際、ロケーションの違いによる転送費を避ける最も明確な配置は？",
        "choices": [
          "バケットも東京の同じ単一リージョンにする",
          "大阪の単一リージョンに置く",
          "米国のバケットに置く",
          "場所を問わずプロジェクト名を統一する"
        ],
        "correct": 0,
        "reasons": [
          "読み込み元と保存先の場所が一致します。",
          "同じ国内でも別のリージョンです。",
          "大陸をまたぐ転送になります。",
          "プロジェクト名で物理的な配置は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/locations"
      },
      {
        "number": 84,
        "category": "データ処理システムの設計",
        "prompt": "BigQuery の対応する通常表で、変更履歴を事前に有効にしました。取得できる時間範囲内で、新規追加だけでなく更新や削除された行も確認するには？",
        "choices": [
          "APPENDS 関数だけ",
          "現在の表の件数だけを取得",
          "CHANGES 関数",
          "最終更新時刻だけを確認"
        ],
        "correct": 2,
        "reasons": [
          "追加行の確認に向き、削除履歴を網羅しません。",
          "削除した行の内容が分かりません。",
          "指定区間の変更の種類と行を取得できます。",
          "どの行が変わったか判別できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/change-history"
      },
      {
        "number": 85,
        "category": "データ処理システムの設計",
        "prompt": "BigQuery に追記されるセンサー値から、条件に一致した新着行を継続して Pub/Sub に送りたい。対応環境で一つの SQL を長時間動かし、定期的な再実行を避ける方法は？",
        "choices": [
          "論理ビューを作るだけ",
          "毎晩一度だけ集計する",
          "継続的クエリを使って結果をエクスポート",
          "クエリ結果を手動で保存する"
        ],
        "correct": 2,
        "reasons": [
          "新着行を自動配信しません。",
          "夜まで配信が遅れます。",
          "新たに届くデータを継続処理できます。",
          "常時処理にはなりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/continuous-queries-introduction"
      },
      {
        "number": 86,
        "category": "データの取り込みと処理",
        "prompt": "Avro の long 型に timestamp-micros が付いています。BigQuery の読み込み時に整数のままではなく時刻として扱いたい。確認する設定は？",
        "choices": [
          "Avro の論理型の使用を有効にする",
          "CSV の区切り文字を変更する",
          "テーブルの有効期限を指定する",
          "列名を timestamp にするだけ"
        ],
        "correct": 0,
        "reasons": [
          "対応する論理型を TIMESTAMP として取り込めます。",
          "Avro には適用されません。",
          "保存期間は型に影響しません。",
          "列名から論理型は決まりません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-avro"
      },
      {
        "number": 87,
        "category": "データの取り込みと処理",
        "prompt": "既存の BigQuery 表に新しい任意項目を加えたファイルを追記します。既存行の追加項目は NULL で構いません。対応するロードジョブで列の追加を許可する設定は？",
        "choices": [
          "ALLOW_FIELD_RELAXATION だけ",
          "ALLOW_FIELD_ADDITION",
          "未定義の項目を無視する",
          "WRITE_TRUNCATE で全体を置換"
        ],
        "correct": 1,
        "reasons": [
          "既存の必須列を任意に変更する設定です。",
          "新しい NULLABLE 列をスキーマに追加できます。",
          "新しい列の値が保存されません。",
          "既存行を残す条件に反します。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/managing-table-schemas"
      },
      {
        "number": 88,
        "category": "データの取り込みと処理",
        "prompt": "受信側は外部からの HTTP リクエストを受け付けません。アプリ自身が処理可能な量に合わせて Pub/Sub からメッセージを取得します。適切な方式は？",
        "choices": [
          "プッシュ購読",
          "BigQuery 購読",
          "Cloud Storage 購読",
          "プル購読"
        ],
        "correct": 3,
        "reasons": [
          "配信先の HTTP エンドポイントが必要です。",
          "表への直接書き込みでアプリが取得量を制御する方式ではありません。",
          "ファイルへの保存が目的です。",
          "受信アプリ側から取得を開始できます。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/subscriber"
      },
      {
        "number": 89,
        "category": "データの取り込みと処理",
        "prompt": "Pub/Sub のイベントを BigQuery へ書き込む前に、既存の JavaScript 関数で各メッセージを整形したい。対応する既製の Dataflow テンプレートで失敗行も分けるには？",
        "choices": [
          "Pub/Sub to BigQuery で変換関数とエラー出力先を設定",
          "BigQuery の表説明に関数名を書く",
          "購読の確認応答期限だけを変更",
          "出力表のクラスタ列だけを変更"
        ],
        "correct": 0,
        "reasons": [
          "正常な行と処理できない行を分けられます。",
          "変換は実行されません。",
          "入力内容はそのままです。",
          "書き込み前の整形にはなりません。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/guides/templates/provided/pubsub-to-bigquery"
      },
      {
        "number": 90,
        "category": "データの取り込みと処理",
        "prompt": "BigQuery から数十 GB の表を Cloud Storage に抽出します。単一ファイルへのエクスポート上限を超えている場合、出力先をどう指定しますか？",
        "choices": [
          "固定のファイル名を一つだけ指定",
          "オブジェクト名にワイルドカードを含める",
          "バケット名にワイルドカードを含める",
          "抽出する行数を少なくする"
        ],
        "correct": 1,
        "reasons": [
          "単一ファイルの上限に抵触します。",
          "出力を複数ファイルに分割できます。",
          "分割するのはバケットではなくオブジェクトです。",
          "必要な行を全て出力できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/exporting-data"
      },
      {
        "number": 91,
        "category": "データの保存",
        "prompt": "Bigtable で同じ利用者の二つの値を必ず同時に更新します。複数行の取引を追加せず、一度の行変更で不可分に更新できる設計は？",
        "choices": [
          "利用者ごとに別々の2行を用意する",
          "二つの表に分ける",
          "更新の間に待ち時間を入れる",
          "同じ行の別の列に格納する"
        ],
        "correct": 3,
        "reasons": [
          "単一行の保証は複数行に及びません。",
          "表をまたぐ一括更新にはなりません。",
          "片方だけ更新された状態が生じます。",
          "一つの行への変更をまとめて不可分に適用できます。"
        ],
        "reference": "https://docs.cloud.google.com/bigtable/docs/overview"
      },
      {
        "number": 92,
        "category": "データの保存",
        "prompt": "Cloud Storage でバージョニングが有効です。同じオブジェクト名で請求書を上書きした後、旧版も保持されています。旧版だけを正確に取得する指定は？",
        "choices": [
          "オブジェクト名だけで最新版を取得",
          "作成者のメールアドレスだけ",
          "バケット名、オブジェクト名、旧版の世代番号",
          "バケットの保存クラスだけ"
        ],
        "correct": 2,
        "reasons": [
          "上書き後の内容になります。",
          "複数の版を区別できません。",
          "世代番号で特定の版を識別できます。",
          "保存クラスは版の識別子ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/storage/docs/object-versioning"
      },
      {
        "number": 93,
        "category": "データの保存",
        "prompt": "BigQuery で整数の店舗番号を0以上1000未満とし、100刻みの整数範囲パーティションを作ります。店舗番号299が入る区間は？",
        "choices": [
          "100以上200未満",
          "300以上400未満",
          "範囲外の区画",
          "200以上300未満"
        ],
        "correct": 3,
        "reasons": [
          "299は上限を超えています。",
          "299は開始値に達していません。",
          "299は指定範囲の内側です。",
          "開始値を含み次の境界は含めません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/creating-column-partitions"
      },
      {
        "number": 94,
        "category": "データの保存",
        "prompt": "監査のために Cloud Storage のファイルを BigQuery の外部テーブルから参照しています。監査担当者がこの外部テーブルの定義だけを削除したとき、元ファイルはどうなりますか？",
        "choices": [
          "全ファイルが同時に削除される",
          "自動で BigQuery の通常表に変わる",
          "元のバケットに残る",
          "全て Archive に移る"
        ],
        "correct": 2,
        "reasons": [
          "定義の削除はファイルの削除ではありません。",
          "別途読み込みが必要です。",
          "参照定義と外部の実データは別に管理されます。",
          "保存クラスを変更する操作は行っていません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/external-tables"
      },
      {
        "number": 95,
        "category": "分析用データの準備",
        "prompt": "今月の全営業日だけを対象に、店舗ごとに日付昇順で、今月の最終営業日の売上を全行に表示します。各店舗の各日に1行あります。LAST_VALUE の窓をどう指定しますか？",
        "choices": [
          "店舗別に先頭から現在行までにする",
          "店舗別に先頭から最終行までを明示する",
          "店舗を分けず全体の最終行までにする",
          "店舗別に現在行だけを含める"
        ],
        "correct": 1,
        "reasons": [
          "各日の値で窓が終わります。",
          "現在行より後にある月末の値も参照できます。",
          "ほかの店舗の値が混ざります。",
          "その日の値しか参照できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/navigation_functions"
      },
      {
        "number": 96,
        "category": "分析用データの準備",
        "prompt": "BigQuery で不良数を検品数で割ります。検品数ゼロの行も残し、率を計算できない場合は NULL にしたい。適した式は？",
        "choices": [
          "SAFE_DIVIDE(不良数, 検品数)",
          "検品数がゼロの行を除く",
          "分母がゼロなら1に変更する",
          "計算不能な率を全て0に置き換える"
        ],
        "correct": 0,
        "reasons": [
          "ゼロ除算でエラーになる場合に NULL を返します。",
          "行を残す要件に反します。",
          "実際には測定していない率が出ます。",
          "未検品と不良ゼロを区別できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/mathematical_functions"
      },
      {
        "number": 97,
        "category": "運用と自動化",
        "prompt": "BigQuery のジョブ履歴で、複数ステートメントのスクリプト親ジョブと子ジョブが両方表示されます。単独クエリも含めてスロット時間を二重計上しない集計方法は？",
        "choices": [
          "親と子を全て合算",
          "子ジョブだけを集計",
          "SCRIPT の親行を除き子ジョブと単独クエリを集計",
          "同じスロット時間の行を一つにまとめる"
        ],
        "correct": 2,
        "reasons": [
          "子の使用量が重複します。",
          "単独クエリが漏れます。",
          "親には子の使用量が含まれるため重複を避けられます。",
          "別のジョブでも偶然同じ値になります。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/information-schema-jobs"
      },
      {
        "number": 98,
        "category": "運用と自動化",
        "prompt": "BigQuery のある表を先週どの主体が読み取ったか調べます。対象の監査ログは保存済みです。まず探す記録は？",
        "choices": [
          "現在の IAM 閲覧者一覧",
          "データアクセス監査ログの TableDataRead",
          "表の作成日時",
          "課金された合計バイト数"
        ],
        "correct": 1,
        "reasons": [
          "権限を持つことと利用実績は別です。",
          "対象表の読み取りイベントと呼び出し元を照合できます。",
          "読み取り主体は分かりません。",
          "誰が読んだかは識別できません。"
        ],
        "reference": "https://docs.cloud.google.com/bigquery/docs/reference/auditlogs"
      },
      {
        "number": 99,
        "category": "運用と自動化",
        "prompt": "Pub/Sub の未処理件数は少ないのに、一部の注文が長く放置されている可能性があります。確認応答のない最古の注文が何秒待っているかを知る指標は？",
        "choices": [
          "最古の未確認メッセージの経過時間",
          "未確認メッセージの総数",
          "新規発行の毎秒件数",
          "平均メッセージサイズ"
        ],
        "correct": 0,
        "reasons": [
          "長時間残る1件にも気付けます。",
          "件数だけでは待ち時間が分かりません。",
          "入力速度を示します。",
          "データ量と経過時間は別です。"
        ],
        "reference": "https://docs.cloud.google.com/pubsub/docs/monitoring"
      },
      {
        "number": 100,
        "category": "運用と自動化",
        "prompt": "Dataflow の並列化できるバッチで、入力規模によって必要な計算能力が変わります。ワーカー数を負荷に合わせて自動調整し、台数の上限も設けたい。適切な設定は？",
        "choices": [
          "大きなマシンを1台に固定",
          "ジョブ名を規模別に分ける",
          "ログの保存期間を短くする",
          "水平オートスケーリングと最大ワーカー数"
        ],
        "correct": 3,
        "reasons": [
          "台数の自動調整ができません。",
          "名称だけでは計算資源は変わりません。",
          "ワーカーの上限は設定されません。",
          "需要に応じて設定した上限内でワーカー台数を調整できます。"
        ],
        "reference": "https://docs.cloud.google.com/dataflow/docs/horizontal-autoscaling"
      }
    ]
  }
};
