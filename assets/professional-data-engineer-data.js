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
      }
    ]
  }
};
