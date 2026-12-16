window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "データ基盤の実装と管理",
        "prompt": "Microsoft Fabricのパイプラインで、毎日届くファイル名の一覧を受け取り、各ファイルに同じ処理を1回ずつ実行します。日によって件数が違います。どのアクティビティで処理を囲みますか？",
        "choices": [
          "Wait",
          "ForEach",
          "If Conditionだけ",
          "Switchだけ"
        ],
        "correct": 1,
        "reasons": [
          "一定時間待機する機能で、一覧の各要素を処理しません。",
          "一覧の各要素に指定した処理を適用できます。逐次実行と並列実行を選べます。",
          "条件に応じて処理を分けますが、単独では一覧を繰り返し処理しません。",
          "値に応じて分岐先を選ぶだけで、全ファイルに対する反復にはなりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/foreach-activity"
      },
      {
        "number": 2,
        "category": "データ基盤の実装と管理",
        "prompt": "毎日届く売上ファイルの到着時刻は一定ではありません。対応するストレージにファイルが作成されたら、その都度Fabricのパイプラインを起動したい。何を使いますか？",
        "choices": [
          "毎朝6時の定期実行",
          "担当者による手動実行",
          "ファイル作成イベントを使ったトリガー",
          "パイプライン内の待機時間の延長"
        ],
        "correct": 2,
        "reasons": [
          "固定時刻では到着が遅い日のファイルを待てません。",
          "担当者が到着を確認して起動する必要があります。",
          "対象のファイル作成をきっかけに処理を開始できます。",
          "待機は既に始まった処理の進行を遅らせるもので、起動条件にはなりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/pipeline-runs"
      },
      {
        "number": 3,
        "category": "データ基盤の実装と管理",
        "prompt": "支店ごとに同じパイプラインを実行します。実行するたびに支店コードだけを外から渡し、処理の定義を共有したい。何を用意しますか？",
        "choices": [
          "全支店共通の固定値",
          "支店別に複製したパイプライン",
          "実行後のログの列",
          "パイプラインのパラメーター"
        ],
        "correct": 3,
        "reasons": [
          "支店ごとの値を区別できません。",
          "支店が増えるたびに管理する定義も増えます。",
          "実行後の記録は開始時の入力になりません。",
          "実行時に支店コードを指定して同じ処理を使えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/parameters"
      },
      {
        "number": 4,
        "category": "データ基盤の実装と管理",
        "prompt": "売上CSVのコピーが成功したときだけ、既存のFabricノートブックでPySparkの集計を実行します。パイプラインの次の処理は？",
        "choices": [
          "成功時の接続先にノートブックアクティビティを置く",
          "失敗時だけノートブックを呼ぶ",
          "集計を毎日同じ時刻に単独で実行する",
          "コピー後に一定時間待つだけ"
        ],
        "correct": 0,
        "reasons": [
          "コピーの成功を条件に指定のノートブックを実行できます。",
          "処理する条件が逆です。",
          "時刻だけではコピーの成否を判断できません。",
          "待機だけでは集計は始まりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/notebook-activity"
      },
      {
        "number": 5,
        "category": "データ基盤の実装と管理",
        "prompt": "Fabric Warehouseの問い合わせ画面で、閲覧担当者には電話番号の一部を伏せて表示します。元の番号は保存したまま、権限に応じてクエリ結果の見え方を変える機能は？",
        "choices": [
          "電話番号をすべて同じ値で上書きする",
          "元の列を削除する",
          "動的データマスク",
          "行を電話番号順に並べる"
        ],
        "correct": 2,
        "reasons": [
          "正規の担当者も元の番号を使えなくなります。",
          "元の番号を保持できません。",
          "元の値を変更せず表示を制限します。必要なアクセス権の管理も別途行います。",
          "表示順を変えても番号は見えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/dynamic-data-masking"
      },
      {
        "number": 6,
        "category": "データ基盤の実装と管理",
        "prompt": "人事、営業、物流の各部門に複数のFabricワークスペースがあります。ワークスペースを統合せず、業務分野ごとにまとめてデータを見つけやすくしたい。何を使いますか？",
        "choices": [
          "Fabricのドメイン",
          "1つのパイプラインの変数",
          "レポートのページ名",
          "ファイルの拡張子"
        ],
        "correct": 0,
        "reasons": [
          "部門などの単位でワークスペースを論理的に整理できます。",
          "実行中の値の管理に使います。",
          "1つのレポート内の表示名です。",
          "ファイルの形式では業務分野を管理できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/governance/domains"
      },
      {
        "number": 7,
        "category": "データの取り込みと変換",
        "prompt": "ExcelのPower Queryに慣れた担当者が、画面操作で列の分割や型変換を定義し、変換結果をレイクハウスに書き込みたい。最も適した機能は？",
        "choices": [
          "更新履歴",
          "データフロー Gen2",
          "レポートのスライサー",
          "デプロイパイプライン"
        ],
        "correct": 1,
        "reasons": [
          "過去の更新状況を調べる機能です。",
          "Power Queryの操作で変換を作り、出力先を指定できます。",
          "閲覧時にデータを絞り込みます。",
          "開発や本番などの環境間で項目を配置する仕組みです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-overview"
      },
      {
        "number": 8,
        "category": "データの取り込みと変換",
        "prompt": "対応する業務データベースの変更を継続的にOneLakeへ複製したい。差分抽出の処理を自前で組まず、分析用の複製を維持する仕組みは？",
        "choices": [
          "月次の手動コピー",
          "一度だけのCSV出力",
          "参照用のOneLakeショートカットだけ",
          "Fabricのミラーリング"
        ],
        "correct": 3,
        "reasons": [
          "更新間隔が長く、手作業も残ります。",
          "次回の変更は反映されません。",
          "別の格納先を参照する仕組みで、複製を維持する要件とは異なります。",
          "対応ソースから変更を継続的に反映します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/mirroring/overview"
      },
      {
        "number": 9,
        "category": "データの取り込みと変換",
        "prompt": "配送車から届く位置情報を、到着するたびに画面上で条件に応じて振り分け、複数の出力先へ送りたい。コードを書かずにストリームを処理する機能は？",
        "choices": [
          "ワークスペースのGit統合",
          "月次の集計用CSV",
          "静的なレポート画像",
          "Fabric Eventstream"
        ],
        "correct": 3,
        "reasons": [
          "項目のバージョン管理に使います。",
          "月次ファイルは到着ごとの振り分けに使えません。",
          "画像はデータの処理経路になりません。",
          "連続するイベントを取り込み、変換して出力先へ送れます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/overview"
      },
      {
        "number": 10,
        "category": "データの取り込みと変換",
        "prompt": "取引先のストレージから社内レイクハウスへ、毎晩ファイルを内容の加工なしで転送します。パイプラインで転送元と転送先を指定する処理は？",
        "choices": [
          "If Conditionだけ",
          "Waitアクティビティ",
          "コピーアクティビティ",
          "変数の設定だけ"
        ],
        "correct": 2,
        "reasons": [
          "処理を分けるだけでは転送を実行しません。",
          "一定時間待つだけです。",
          "指定したソースから宛先へデータを移す処理を定義できます。",
          "値を記録してもファイルは転送されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/copy-data-activity"
      },
      {
        "number": 11,
        "category": "データの取り込みと変換",
        "prompt": "追加専用の受注表で、前回正常に取り込んだ最大IDは500です。番号は増加し続け、遅れて入る行はありません。今回の上限は550です。重複や抜けを防ぐ抽出条件は？",
        "choices": [
          "500より大きく550以下",
          "500以上550以下",
          "500より大きく550未満",
          "550より大きい"
        ],
        "correct": 0,
        "reasons": [
          "取り込み済みの500を除き、今回対象の550まで含めます。",
          "前回の500が重複します。",
          "今回対象の550が抜けます。",
          "今回の範囲がすべて抜けます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/tutorial-incremental-copy-data-warehouse-lakehouse"
      },
      {
        "number": 12,
        "category": "データの取り込みと変換",
        "prompt": "KQLで店舗の来客時刻をbin関数で10分単位に切り下げます。14時27分の記録はどの開始時刻のグループに入りますか？",
        "choices": [
          "14時30分",
          "14時20分",
          "14時25分",
          "14時00分"
        ],
        "correct": 1,
        "reasons": [
          "四捨五入ではなく下側の境界を使います。",
          "14時20分以上14時30分未満の区間です。",
          "25分は10分刻みの境界ではありません。",
          "1時間単位で切り下げた場合の値です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/bin-function"
      },
      {
        "number": 13,
        "category": "データの取り込みと変換",
        "prompt": "駅の通過人数を、毎時00分から5分刻みで集計します。区間は重複せず、各記録は必ず1区間だけに入ります。適した時間窓は？",
        "choices": [
          "無通信の長さで区切るセッション窓",
          "10分間を5分ずつずらす窓",
          "タンブリングウィンドウ",
          "開業から現在までの累計"
        ],
        "correct": 2,
        "reasons": [
          "利用状況によって区間の長さが変わります。",
          "隣り合う窓が5分重複します。",
          "一定の長さで隙間なく重複せずに区切れます。",
          "5分ごとの独立した値になりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/stream-analytics-query/tumbling-window-azure-stream-analytics"
      },
      {
        "number": 14,
        "category": "監視と最適化",
        "prompt": "レイクハウスのDeltaテーブルに小さなファイルが多数でき、読み取りに時間がかかります。行を保持したままファイルをまとめる保守操作は？",
        "choices": [
          "VACUUMだけを実行する",
          "OPTIMIZEによる圧縮統合",
          "テーブル名を変更する",
          "表示する列の幅を変える"
        ],
        "correct": 1,
        "reasons": [
          "不要になった古いファイルの整理が目的で、現行ファイルの統合とは異なります。",
          "小さなファイルをまとめて読み取り時の負担を減らせます。",
          "保存ファイルの数は変わりません。",
          "表示設定は物理的な配置を変えません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-table-maintenance"
      },
      {
        "number": 15,
        "category": "監視と最適化",
        "prompt": "毎朝のパイプラインが今日は失敗しました。コピーと集計のどちらで止まったか、手動でやり直す前に何を確認しますか？",
        "choices": [
          "該当する実行のアクティビティ別の状態とエラー詳細",
          "次の実行予定だけ",
          "直近の成功回の合計時間だけ",
          "パイプラインの説明文だけ"
        ],
        "correct": 0,
        "reasons": [
          "失敗した処理と記録された理由を確認できます。",
          "過去の失敗箇所は分かりません。",
          "成功時の所要時間だけでは今回の失敗箇所を特定できません。",
          "処理の意図と実際の実行結果は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/monitoring-hub-pipeline-runs"
      },
      {
        "number": 16,
        "category": "監視と最適化",
        "prompt": "データフロー Gen2の更新が今朝から長くなりました。どの処理で時間が増えたかを昨日と比較するには？",
        "choices": [
          "レポートのページ数を比較する",
          "データフローの名前を変更する",
          "更新の予定時刻を早める",
          "更新履歴で両日の実行詳細を開き、テーブルや処理別の時間を比べる"
        ],
        "correct": 3,
        "reasons": [
          "ページ数は更新中の処理時間を示しません。",
          "名前から所要時間は分かりません。",
          "開始を早めても遅くなった処理は分かりません。",
          "実際の更新を単位として、時間の増えた処理を調べられます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-monitor"
      },
      {
        "number": 17,
        "category": "監視と最適化",
        "prompt": "FabricノートブックのSpark処理で、1つのステージだけが長くかかります。一部のタスクに処理が偏ったかを調べるには？",
        "choices": [
          "セルの行数だけを数える",
          "ノートブックのタイトルを比べる",
          "該当ステージのタスク別の実行時間や処理量を比較する",
          "ワークスペースの人数を数える"
        ],
        "correct": 2,
        "reasons": [
          "短い式でも大量のデータを処理する場合があります。",
          "タイトルは実行状態を表しません。",
          "一部だけ時間や処理量が突出しているかを確認できます。",
          "人数からタスク間の偏りは判断できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/spark-detail-monitoring"
      },
      {
        "number": 18,
        "category": "監視と最適化",
        "prompt": "Fabric Warehouseで、日中に何度も実行される遅いSQLの傾向を調べたい。過去の実行履歴やよく実行されたクエリを分析できる機能は？",
        "choices": [
          "OneLakeのショートカット",
          "レポートのブックマーク",
          "Power Queryの列の品質",
          "Query Insights"
        ],
        "correct": 3,
        "reasons": [
          "ほかの場所のデータを参照する仕組みです。",
          "表示状態を保存します。",
          "列のエラーや空値の確認に使います。",
          "Warehouseのクエリ履歴を基に頻度や所要時間を調べられます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/query-insights"
      },
      {
        "number": 19,
        "category": "監視と最適化",
        "prompt": "イベントストリームの出力が急に減りました。取り込み元から届く量が減ったのか、取り込み後に減ったのかをまず見分けるには？",
        "choices": [
          "出力先の名前だけを見る",
          "同じ時間帯の入力イベント数と出力イベント数の推移を見る",
          "先月の入力総数だけを見る",
          "ストリームを作成した日だけを見る"
        ],
        "correct": 1,
        "reasons": [
          "名称だけでは流量が分かりません。",
          "入口と出口の変化を比べられます。集計や絞り込みによる件数の違いも考慮します。",
          "今回の変化と期間が合いません。",
          "稼働開始日から現在の流量は分かりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/monitor"
      },
      {
        "number": 20,
        "category": "監視と最適化",
        "prompt": "夜間の取り込みが失敗したら、担当者が翌朝に画面を開く前に気づけるようにします。実行状態を条件に通知できる環境で何を設定しますか？",
        "choices": [
          "対象パイプラインの実行失敗を条件にしたアラート",
          "成功した場合だけの通知",
          "毎朝の開始時刻の変更",
          "パイプライン名に担当者名を追加する"
        ],
        "correct": 0,
        "reasons": [
          "失敗という事象を条件に通知を受けられます。",
          "成功通知が来ないだけでは失敗の発生を直接知らせられません。",
          "時刻の変更だけでは失敗時に通知されません。",
          "名前に記載しても通知は発生しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/create-alerts-for-pipeline-runs"
      }
    ]
  }
};
