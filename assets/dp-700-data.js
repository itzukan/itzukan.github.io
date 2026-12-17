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
      },
      {
        "number": 21,
        "category": "データの取り込みと変換",
        "prompt": "FabricのSpark Structured Streamingで注文を集計しています。計画停止後、同じ処理を同じ入力元で再開します。前回までの処理位置と集計状態を引き継ぐには？",
        "choices": [
          "起動するたびに空の保存先を指定する",
          "別のストリームの保存先を共有する",
          "この処理専用の永続的なチェックポイントを引き続き使う",
          "前回の集計結果だけを画像で保存する"
        ],
        "correct": 2,
        "reasons": [
          "新しい保存先には前回の進捗がありません。",
          "独立した処理ごとに保存先を分け、状態の混在を防ぎます。",
          "同じ処理のチェックポイントから入力位置や集計に必要な状態を復元できます。",
          "結果の画像から処理位置や集計状態を復元することはできません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/structured-streaming-best-practices"
      },
      {
        "number": 22,
        "category": "データ基盤の実装と管理",
        "prompt": "注文ファイルが空なら担当者に知らせ、空でなければ取り込みます。件数の取得は終わっています。条件の真偽で後続処理を二つに分ける専用のアクティビティは？",
        "choices": [
          "If Condition",
          "ForEach",
          "Wait",
          "Set Variable"
        ],
        "correct": 0,
        "reasons": [
          "件数が0かどうかで二つの処理を選べます。",
          "一覧の各要素を繰り返し処理します。",
          "指定時間だけ待ちます。",
          "値を保存するだけでは処理を分けられません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/if-condition-activity"
      },
      {
        "number": 23,
        "category": "データ基盤の実装と管理",
        "prompt": "入荷データの地域コードが東、西、南ならそれぞれ別の処理へ進め、未登録なら共通の確認処理へ進めます。1つの値を複数のケースと既定の処理に振り分ける機能は？",
        "choices": [
          "Copy",
          "Wait",
          "ForEach",
          "Switch"
        ],
        "correct": 3,
        "reasons": [
          "データの転送が役割です。",
          "時間を置く機能です。",
          "一覧の反復に使います。",
          "一致したケースを実行し、一致しなければ既定の処理を使えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/switch-activity"
      },
      {
        "number": 24,
        "category": "データ基盤の実装と管理",
        "prompt": "外部の集計が終わったかを一定間隔で確認します。終了までの回数は不明です。待機と状態確認をまとめて、完了条件を満たすまで繰り返し、上限時間も設けたい。何を使いますか？",
        "choices": [
          "Switch",
          "Until",
          "Waitだけ",
          "Set Variableだけ"
        ],
        "correct": 1,
        "reasons": [
          "値に応じた分岐で、反復ではありません。",
          "内部の処理を繰り返し、条件の成立やタイムアウトで終了できます。",
          "待機しただけでは再確認しません。",
          "値を保存しても自動で繰り返しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/until-activity"
      },
      {
        "number": 25,
        "category": "データ基盤の実装と管理",
        "prompt": "制御テーブルに、今日取り込む店舗の一覧があります。パイプラインでこの表を読み、複数行を後続のForEachへ渡したい。最初の処理は？",
        "choices": [
          "Switchで既定の処理だけを選ぶ",
          "Lookupで先頭行だけを返す",
          "Waitで店舗数だけ待つ",
          "Lookupで先頭行だけを返す設定をオフにする"
        ],
        "correct": 3,
        "reasons": [
          "制御テーブルの内容を読み込めません。",
          "2店舗目以降を取得できません。",
          "待ち時間から店舗一覧は得られません。",
          "複数行の結果を受け取って反復処理に渡せます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/lookup-activity"
      },
      {
        "number": 26,
        "category": "データ基盤の実装と管理",
        "prompt": "パイプラインの実行中に判明した保存先フォルダーを、後続の複数の処理で使います。宣言済みの文字列変数にその値を代入するには？",
        "choices": [
          "Wait",
          "起動時のパラメーターを書き換える",
          "Set Variable",
          "実行履歴を開く"
        ],
        "correct": 2,
        "reasons": [
          "待機だけでは値は保存されません。",
          "実行開始時に受け取るパラメーターは実行中に変更できません。",
          "実行中の変数に計算結果を保存できます。",
          "実行履歴の閲覧では処理中の値を設定できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/set-variable-activity"
      },
      {
        "number": 27,
        "category": "データ基盤の実装と管理",
        "prompt": "Fabricの容量管理者が独自のプール作成を許可しています。チーム専用のSpark環境で、ノードのサイズや自動スケールの範囲を調整したい。どこで設定しますか？",
        "choices": [
          "ワークスペースのカスタムSparkプール",
          "パイプラインの表示名",
          "レイクハウスの列の説明",
          "イベントの出力先"
        ],
        "correct": 0,
        "reasons": [
          "処理に合わせて計算資源の構成を指定できます。",
          "表示名では計算資源を変更できません。",
          "列の説明はデータの意味を伝えるものです。",
          "出力先の指定と計算環境の構成は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/workspace-admin-settings"
      },
      {
        "number": 28,
        "category": "データ基盤の実装と管理",
        "prompt": "正規の監査担当者が、先週社内で行われたFabricの操作について、誰がいつ対象項目を操作したかを調べます。どの記録を確認しますか？",
        "choices": [
          "現在のワークスペースのメンバー数",
          "該当期間のFabricのアクティビティログ",
          "レポートのページ数",
          "最新の売上集計結果"
        ],
        "correct": 1,
        "reasons": [
          "現在の人数から過去の操作は分かりません。",
          "記録対象の操作を実行者や時刻と照らし合わせられます。",
          "ページ数は操作履歴ではありません。",
          "集計結果は管理操作の証跡にはなりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/admin/track-user-activities"
      },
      {
        "number": 29,
        "category": "データの取り込みと変換",
        "prompt": "コピー元の列はCustomerID、宛先の列はCustomerKeyです。両方とも同じ顧客番号を表し、型も一致します。列名を変えずに正しく転送するには？",
        "choices": [
          "同じ型なら必ず結び付くと考える",
          "コピーのマッピングで2列の対応を指定する",
          "コピーの再試行回数を増やす",
          "行の並び順を変える"
        ],
        "correct": 1,
        "reasons": [
          "同じ型を持つ別の列もあり、対応は決まりません。",
          "名前が異なる列の対応関係を明示できます。",
          "再試行では対応関係は直りません。",
          "行を並べ替えても列の指定は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/copy-data-activity"
      },
      {
        "number": 30,
        "category": "データの取り込みと変換",
        "prompt": "配送履歴に同じ荷物の状態が何行もあり、更新時刻に同点はありません。KQLで荷物ごとに最新時刻と、その行の配送状態を一緒に返したい。適した集計は？",
        "choices": [
          "配送状態の種類を列挙する",
          "更新時刻の最大値だけを返す",
          "荷物ごとに行数を数える",
          "荷物ごとにarg_maxで更新時刻が最大の行を選ぶ"
        ],
        "correct": 3,
        "reasons": [
          "状態の一覧から最新の行は特定できません。",
          "時刻だけではそのときの状態が分かりません。",
          "履歴数は最新状態ではありません。",
          "最大となった行からほかの列も返せます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/arg-max-aggregation-function"
      },
      {
        "number": 31,
        "category": "データの取り込みと変換",
        "prompt": "KQLでセンサーの記録を分析します。1つの文字列列に正しいJSON形式で温度と湿度が入っています。各項目をプロパティとして参照するために使う関数は？",
        "choices": [
          "parse_json",
          "bin",
          "count",
          "arg_max"
        ],
        "correct": 0,
        "reasons": [
          "JSON文字列を解釈して各項目を取り出せる値にします。",
          "数値や日時を区間にまとめるための関数です。",
          "行数を集計します。",
          "最大値を持つ行を選びます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/parse-json-function"
      },
      {
        "number": 32,
        "category": "データの取り込みと変換",
        "prompt": "Fabric Warehouseで、配達先の指定があればその値を使い、NULLなら登録住所を使います。T-SQLでCOALESCEに渡す順番は？",
        "choices": [
          "配達先、配達先",
          "登録住所、配達先",
          "配達先、登録住所",
          "登録住所だけを常に使う"
        ],
        "correct": 2,
        "reasons": [
          "配達先がNULLのときに登録住所を参照できません。",
          "両方あると登録住所が優先されます。",
          "左から最初のNULLでない値が返ります。",
          "個別に指定した配達先が反映されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sql/t-sql/language-elements/coalesce-transact-sql"
      },
      {
        "number": 33,
        "category": "データの取り込みと変換",
        "prompt": "Fabric Warehouseの注文表は10行です。出荷日がNULLの注文が3行あり、残りは出荷済みです。T-SQLでCOUNT(*)とCOUNT(出荷日)を求めると順にいくつですか？",
        "choices": [
          "10と7",
          "7と10",
          "10と10",
          "7と3"
        ],
        "correct": 0,
        "reasons": [
          "全行は10件で、出荷日に値があるのは7件です。",
          "全行と値のある行の数が逆です。",
          "列を指定したCOUNTはNULLを数えません。",
          "3件は出荷日が入っていない行の数です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sql/t-sql/functions/count-transact-sql"
      },
      {
        "number": 34,
        "category": "データの取り込みと変換",
        "prompt": "KQLで2件の注文を扱います。商品一覧の配列に1件目は3商品、2件目は2商品があります。商品一覧だけをmv-expandで展開すると何行ですか？",
        "choices": [
          "6行",
          "2行",
          "3行",
          "5行"
        ],
        "correct": 3,
        "reasons": [
          "注文同士の組み合わせを作る処理ではありません。",
          "元の注文数です。",
          "1件目だけの行数です。",
          "各配列の要素ごとに1行になり、3＋2で5行です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/mv-expand-operator"
      },
      {
        "number": 35,
        "category": "監視と最適化",
        "prompt": "ForEachで30店舗の処理を並列実行します。各店舗の処理は一度に接続を1本使い、同時接続は最大4本に抑えたい。何を設定しますか？",
        "choices": [
          "再試行回数を4にする",
          "店舗一覧を先頭4件に切る",
          "並列実行でBatch countを4にする",
          "4分後に処理を開始する"
        ],
        "correct": 2,
        "reasons": [
          "再試行回数では同時実行数は決まりません。",
          "残り26店舗が処理されません。",
          "同時に処理する要素の数を制限し、30店舗を対象にできます。",
          "開始を遅らせても並列数を制限できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/foreach-activity"
      },
      {
        "number": 36,
        "category": "監視と最適化",
        "prompt": "Sparkの連続処理で、小さなデータが届くたびに短い間隔で書き込み、大量の小さなファイルが生まれています。数分の遅延を許容できる場合、書き込み回数を減らすためにまず検討するのは？",
        "choices": [
          "実行間隔をさらに短くする",
          "マイクロバッチの実行間隔を延ばす",
          "出力フォルダー名だけを短くする",
          "毎回チェックポイントを初期化する"
        ],
        "correct": 1,
        "reasons": [
          "さらに細かな書き込みになり得ます。",
          "まとめて処理する時間幅を広げて書き込み頻度を下げられます。",
          "名前の長さは書き込みの頻度に影響しません。",
          "処理位置を失うおそれがあり、頻度の調整にはなりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/structured-streaming-best-practices"
      },
      {
        "number": 37,
        "category": "監視と最適化",
        "prompt": "Deltaテーブルで既に参照されなくなった古いデータファイルが容量を使っています。必要な履歴、保持期間、実行中の処理を確認した上で、保持期間を過ぎた不要ファイルを整理する保守機能は？",
        "choices": [
          "VACUUM",
          "OPTIMIZEだけ",
          "列名の変更",
          "レポートのフィルター"
        ],
        "correct": 0,
        "reasons": [
          "保持期間を過ぎた不要ファイルを整理します。古い版の参照に影響するため事前確認が必要です。",
          "現行ファイルをまとめる処理が中心で、古いファイルの整理とは異なります。",
          "名称を変えても古いファイルは残ります。",
          "表示条件を変えても保存量は減りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-table-maintenance"
      },
      {
        "number": 38,
        "category": "監視と最適化",
        "prompt": "イベントストリームの入力は続いています。処理が追いつかず、まだ処理されていないイベントがたまっているかを直接確認する指標は？",
        "choices": [
          "Output eventsだけ",
          "Input eventsだけ",
          "Backlogged input events",
          "Data conversion errors"
        ],
        "correct": 2,
        "reasons": [
          "出力件数には集計や抽出も影響します。",
          "受け取った件数だけでは待ち件数は分かりません。",
          "処理待ちの入力イベント数を示します。",
          "変換に失敗した件数であり、待ち件数とは別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/monitor"
      },
      {
        "number": 39,
        "category": "監視と最適化",
        "prompt": "Warehouseで二つのクエリの合計実行時間を比較します。Aは1回平均2秒で1日900回、Bは1回平均40秒で1日10回です。合計実行時間の削減余地を同じ短縮率で比べると、どちらを優先しますか？",
        "choices": [
          "B。1回が40秒だから",
          "A。合計1,800秒だから",
          "同じ。どちらも毎日実行するから",
          "B。合計4,000秒だから"
        ],
        "correct": 1,
        "reasons": [
          "1回の時間だけでは実行頻度を考慮できません。",
          "Aは2×900で1,800秒、Bは40×10で400秒です。",
          "実行回数も平均時間も異なります。",
          "40秒を10回なら400秒です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/query-insights"
      },
      {
        "number": 40,
        "category": "監視と最適化",
        "prompt": "Sparkの処理中に一部の実行プロセスでメモリ使用量が高くなりました。プロセスごとのメモリ使用状況や失敗タスク数を比較するには、どの情報が役立ちますか？",
        "choices": [
          "レイクハウスのテーブル名一覧",
          "ワークスペースの利用者一覧",
          "パイプラインの次回予定",
          "Sparkアプリケーションのエグゼキューター別の詳細"
        ],
        "correct": 3,
        "reasons": [
          "表の名前は実行プロセスの状態を示しません。",
          "誰が利用できるかを示す情報です。",
          "予定から実行中のメモリ使用量は分かりません。",
          "処理を担当するエグゼキューターごとに実行状況を比較できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/spark-detail-monitoring"
      },
      {
        "number": 41,
        "category": "データ基盤の実装と管理",
        "prompt": "Fabricパイプラインに5店舗の情報が配列で届き、営業中は3店舗だけです。後続の複数の処理で使うため、営業中の要素だけを残した配列を一度の操作で作ります。どのアクティビティを使いますか？",
        "choices": [
          "ForEach",
          "Filter",
          "Switch",
          "Until"
        ],
        "correct": 1,
        "reasons": [
          "要素ごとに処理を繰り返します。条件に合う要素だけの配列を作るには別の処理が必要です。",
          "各要素の営業状態を判定し、条件に合う3店舗を出力配列に残せます。",
          "式の値に応じて処理を分岐する機能です。",
          "終了条件を満たすまで処理を繰り返す機能です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/filter-activity"
      },
      {
        "number": 42,
        "category": "データ基盤の実装と管理",
        "prompt": "外部の集計依頼を出した後、結果を確認するまで必ず90秒空けます。状態の繰り返し確認は不要です。パイプラインに何を挟みますか？",
        "choices": [
          "Until",
          "Lookup",
          "Wait",
          "ForEach"
        ],
        "correct": 2,
        "reasons": [
          "条件を満たすまで処理を繰り返すときに使います。",
          "データの読み取りに使います。",
          "秒数を指定して次の処理を待たせられます。",
          "配列の各要素を処理するときに使います。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/wait-activity"
      },
      {
        "number": 43,
        "category": "データ基盤の実装と管理",
        "prompt": "日次締めで売上件数が負なら異常です。条件分岐の異常側で、専用のエラーコードと説明を付けて明示的に失敗させるには？",
        "choices": [
          "Fail",
          "Wait",
          "Set Variable",
          "Filter"
        ],
        "correct": 0,
        "reasons": [
          "失敗の理由とコードを指定して異常を記録できます。",
          "待っても異常終了にはなりません。",
          "値の保存だけでは失敗を通知できません。",
          "配列の絞り込み用です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/fail-activity"
      },
      {
        "number": 44,
        "category": "データ基盤の実装と管理",
        "prompt": "指定したファイルが届いたかを、内容をコピーせずに調べます。未着も通常の分岐として扱うため、存在の有無を真偽値で受け取るには？",
        "choices": [
          "Copyで全行を転送する",
          "Lookupで先頭行を読む",
          "Waitで5分待つ",
          "Get Metadataでexistsを指定する"
        ],
        "correct": 3,
        "reasons": [
          "ファイルがない場合の判定に転送は不要です。",
          "空のファイルと未着を先頭行だけで判断する方法は不適切です。",
          "待ち時間が過ぎても到着したとは限りません。",
          "存在しない場合もfalseとして後続の分岐に渡せます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/get-metadata-activity"
      },
      {
        "number": 45,
        "category": "データ基盤の実装と管理",
        "prompt": "FabricでGit連携に対応した項目の定義をチームで変更します。先週の版と差分を比較できるようにするには？",
        "choices": [
          "毎回データを再読み込みする",
          "ワークスペースをGitに接続して変更をコミットする",
          "項目に機密度ラベルを付ける",
          "実行履歴の件数を数える"
        ],
        "correct": 1,
        "reasons": [
          "データ更新と定義の履歴管理は別です。",
          "定義の変更を版として残し、比較できます。",
          "ラベルは情報の取り扱い区分を示します。",
          "回数だけでは変更内容を追えません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/cicd/git-integration/intro-to-git-integration"
      },
      {
        "number": 46,
        "category": "データ基盤の実装と管理",
        "prompt": "担当者が再利用に適したFabric項目を他部署に推薦します。組織による正式な認定はまだ受けていません。適切な推奨表示は？",
        "choices": [
          "認定済み",
          "機密",
          "昇格済み（Promoted）",
          "読み取り専用"
        ],
        "correct": 2,
        "reasons": [
          "正式な審査を受けたという誤解を招きます。",
          "情報の取り扱い区分を示す表示です。",
          "利用価値があると作成者側から推薦でき、正式な認定と区別できます。",
          "編集可否は推薦の有無を示しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview"
      },
      {
        "number": 47,
        "category": "データ基盤の実装と管理",
        "prompt": "店舗を順番に処理し、検査済みの店舗コードを空の配列変数に1件ずつ蓄積します。既存の要素を残したまま末尾に追加する操作は？",
        "choices": [
          "Append Variable",
          "変数を毎回空配列に設定",
          "Filter",
          "配列全体を直近の1件で置換"
        ],
        "correct": 0,
        "reasons": [
          "現在の配列に新しい要素を加えます。",
          "それまでの記録が消えます。",
          "既存要素から条件に合うものを選びます。",
          "最後の店舗しか残りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/append-variable-activity"
      },
      {
        "number": 48,
        "category": "データの取り込みと変換",
        "prompt": "別部署のOneLakeフォルダーを指すショートカットを自部署で削除します。ショートカット自体だけを削除した場合、元のデータはどうなりますか？",
        "choices": [
          "元のファイルも削除される",
          "自部署の複製だけが残る",
          "元のファイルが自部署に移る",
          "元の保管場所に残る"
        ],
        "correct": 3,
        "reasons": [
          "参照の削除は参照先のファイル削除とは異なります。",
          "作成時にデータ全体を複製していません。",
          "参照の削除でデータは移動しません。",
          "取り除いたのはリンクで、元のファイルは保持されます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts"
      },
      {
        "number": 49,
        "category": "データの取り込みと変換",
        "prompt": "顧客が4月に転居しました。3月分は旧地域、4月以降は新地域として注文を集計します。顧客ディメンションの更新方法は？",
        "choices": [
          "地域を常に最新版で上書きする",
          "旧行の有効期間を閉じ、新しい代理キーで新行を加える",
          "旧行を削除してから新行を作る",
          "地域の変更を無視する"
        ],
        "correct": 1,
        "reasons": [
          "古い注文まで新地域に集計されます。",
          "タイプ2の履歴管理で、注文時点の行にひも付けられます。",
          "旧地域を参照できなくなります。",
          "新しい注文にも旧地域が使われます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-load-tables"
      },
      {
        "number": 50,
        "category": "データの取り込みと変換",
        "prompt": "売上記録は店頭500円、通販800円、店頭200円の3行です。KQLのsumifで、区分が店頭の行だけ金額を足すと？",
        "choices": [
          "700円",
          "1,500円",
          "800円",
          "2円"
        ],
        "correct": 0,
        "reasons": [
          "500円と200円の合計です。",
          "通販まで含めた合計です。",
          "通販だけを対象にした値です。",
          "2は店頭の行数です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/sumif-aggregation-function"
      },
      {
        "number": 51,
        "category": "データの取り込みと変換",
        "prompt": "KQLで左の店舗表にはA、B、Cが各1行、右の配送表にはAが2行、Cが1行あります。店舗コードでleftouter結合すると何行ですか？",
        "choices": [
          "2行",
          "3行",
          "4行",
          "6行"
        ],
        "correct": 2,
        "reasons": [
          "一致する店舗の種類数であり、行数ではありません。",
          "配送のないBも残ります。",
          "Aが2行、Bが1行、Cが1行です。",
          "全店舗に配送が2件ずつあるわけではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/join-leftouter"
      },
      {
        "number": 52,
        "category": "データの取り込みと変換",
        "prompt": "午前の受付表は4行、午後は3行です。両方に同じ内容の行が1件あります。KQLでunionした直後、重複を取り除く操作をしない場合は？",
        "choices": [
          "1行",
          "4行",
          "6行",
          "7行"
        ],
        "correct": 3,
        "reasons": [
          "共通の行だけを抜き出す処理ではありません。",
          "片方の表だけが残るわけではありません。",
          "重複した1行を除くと6行ですが、その操作はしていません。",
          "両方の入力行がそのまま並び、4＋3行です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/union-operator"
      },
      {
        "number": 53,
        "category": "データの取り込みと変換",
        "prompt": "1台の電力計の累積値が時刻順に100、106、115です。KQLでこの順に並べ、現在値からprevで取得した直前の値を引くと、最後の行は？",
        "choices": [
          "15",
          "9",
          "6",
          "106"
        ],
        "correct": 1,
        "reasons": [
          "最初の行と最後の行の差です。",
          "115から直前の106を引きます。",
          "2行目と1行目の差です。",
          "直前の値そのもので、まだ引いていません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/prev-function"
      },
      {
        "number": 54,
        "category": "監視と最適化",
        "prompt": "読み取りが多いDeltaテーブルで、書き込み時間が少し延びても圧縮と読み取り効率を改善したい。レイクハウスの保守でファイルを最適化する際、追加で比較する設定は？",
        "choices": [
          "V-Orderの適用",
          "保持期間の短縮だけ",
          "列名の変更",
          "更新時刻の変更だけ"
        ],
        "correct": 0,
        "reasons": [
          "Parquetの内部配置を調整するため、書き込み負荷と読み取り性能を比較できます。",
          "古いファイルを残す期間を変えても内部配置は最適化されません。",
          "列名は圧縮や読み取り方式を指定しません。",
          "実行時刻だけではデータの配置は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-table-maintenance"
      },
      {
        "number": 55,
        "category": "監視と最適化",
        "prompt": "Fabricでパイプラインから起動したSparkジョブがキューに入りました。キューは有効で、容量全体のスロットリングはなく、空きコアが不足しています。通常の動きは？",
        "choices": [
          "入力データが削除される",
          "処理が成功扱いになる",
          "空きを待ち、自動で再試行される",
          "必ず手動で再投入する"
        ],
        "correct": 2,
        "reasons": [
          "待機によって入力は削除されません。",
          "待機中はまだ処理が完了していません。",
          "対象ジョブはリソースが利用可能になるまでキューで待機し、再試行されます。",
          "キューに入っただけなら手動での再投入は不要です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/spark-job-concurrency-and-queueing"
      },
      {
        "number": 56,
        "category": "監視と最適化",
        "prompt": "Warehouseで大量の売上を追加した後、地域別の件数に大きな偏りが生じました。クエリの最適化で、条件に一致する行数の見積もりに役立つ情報は？",
        "choices": [
          "列の表示順",
          "レポートの閲覧回数",
          "ワークスペース名",
          "地域列の値の分布を表す統計情報"
        ],
        "correct": 3,
        "reasons": [
          "列の順番から各地域の件数は分かりません。",
          "閲覧人気とデータの分布は別です。",
          "名前は一致する行の割合を示しません。",
          "オプティマイザーは統計情報を使って対象行数を見積もります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/statistics"
      },
      {
        "number": 57,
        "category": "監視と最適化",
        "prompt": "Warehouseで自分が実行中の要求ごとに状態を調べます。現在の要求を直接一覧にする動的管理ビューは？",
        "choices": [
          "接続単位のsys.dm_exec_connections",
          "要求単位のsys.dm_exec_requests",
          "セッション単位のsys.dm_exec_sessions",
          "過去の実行だけをまとめた月報"
        ],
        "correct": 1,
        "reasons": [
          "接続と実行中の要求は別の単位です。",
          "現在アクティブな要求ごとの情報を取得できます。",
          "セッションの情報だけでは各要求を個別に追えません。",
          "今の状態は過去の月報には反映されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/monitor-using-dmv"
      },
      {
        "number": 58,
        "category": "監視と最適化",
        "prompt": "従来の監視ハブで特定のパイプライン実行を開いています。各アクティビティの実行記録を表計算ソフトで並べ替えたい。どの操作を選びますか？",
        "choices": [
          "アクティビティの実行一覧をCSVにエクスポートする",
          "パイプラインを複製する",
          "スケジュールを保存する",
          "コピー元の売上表を出力する"
        ],
        "correct": 0,
        "reasons": [
          "対象の実行記録を表形式で取得できます。",
          "複製するのは処理の定義です。",
          "予定は実際の処理記録とは異なります。",
          "売上データには各処理の実行記録が含まれません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/monitoring-hub-pipeline-runs"
      },
      {
        "number": 59,
        "category": "監視と最適化",
        "prompt": "データフロー Gen2の更新が失敗しました。対象の更新は特定済みで、Power Queryのエンジンが出した診断情報が必要です。詳細ログを利用できる場合に選ぶものは？",
        "choices": [
          "次回の更新予定",
          "更新一覧の件数",
          "接続先の表示名",
          "該当する更新の詳細ログ"
        ],
        "correct": 3,
        "reasons": [
          "次回の予定には失敗の原因が含まれません。",
          "件数だけでは内部のエラーを特定できません。",
          "表示名から処理中の診断内容は分かりません。",
          "対象の実行に関するMashupエンジンの診断情報を確認できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-monitor"
      },
      {
        "number": 60,
        "category": "監視と最適化",
        "prompt": "Sparkのドライバーが出力したメッセージを、完了済みの特定の実行でキーワード検索します。ログが利用可能なとき、どこを開きますか？",
        "choices": [
          "パイプラインの予定表",
          "テーブルの列定義",
          "Sparkアプリケーション詳細のログでDriverを選択",
          "ステージ別のタスク数だけを表示"
        ],
        "correct": 2,
        "reasons": [
          "起動予定と処理時の出力は別です。",
          "列定義には実行時のメッセージは保存されません。",
          "プロセスごとにログを選び、該当する語句を検索できます。",
          "件数だけではメッセージ本文を探せません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/spark-detail-monitoring"
      },
      {
        "number": 61,
        "category": "データ基盤の実装と管理",
        "prompt": "Fabricで販売部と物流部の日次パイプラインから、同じワークスペースにある共通の住所整形パイプラインを呼び出します。整形手順の修正は1か所にまとめたい。どのアクティビティを使いますか？",
        "choices": [
          "Lookup",
          "Wait",
          "Invoke pipeline",
          "Get Metadata"
        ],
        "correct": 2,
        "reasons": [
          "設定値などを読み取る処理です。別のパイプラインは実行しません。",
          "指定時間だけ待機します。共通処理を起動する機能はありません。",
          "既存のパイプラインを呼び出せるので、整形の定義を一つに保てます。",
          "ファイルやフォルダーなどの属性を調べる処理です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/invoke-pipeline-activity"
      },
      {
        "number": 62,
        "category": "データ基盤の実装と管理",
        "prompt": "Fabricの集計が正常に終わったときだけ、指定したTeamsチャネルに「日報を更新しました」と自動投稿する設計です。集計の成功時に接続する専用アクティビティは？",
        "choices": [
          "Lookup",
          "Teams",
          "Get Metadata",
          "Wait"
        ],
        "correct": 1,
        "reasons": [
          "データを読み取る処理で、投稿先を指定しません。",
          "指定したチャットやチャネルへのメッセージを設定できます。",
          "ファイルなどの属性を取得します。",
          "指定時間待ってもメッセージは送られません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/teams-activity"
      },
      {
        "number": 63,
        "category": "データ基盤の実装と管理",
        "prompt": "売上を取り込んだ後、既にFabricで作成したPySparkノートブックを実行したい。処理を別の言語に書き直さず、パイプラインから起動するものは？",
        "choices": [
          "Notebook",
          "Script",
          "Copy Data",
          "Filter"
        ],
        "correct": 0,
        "reasons": [
          "既存のノートブックを指定して実行できます。",
          "接続先でSQLを実行するための機能です。",
          "データの移送が中心で、ノートブックを起動しません。",
          "配列から条件に合う要素を選びます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/notebook-activity"
      },
      {
        "number": 64,
        "category": "データ基盤の実装と管理",
        "prompt": "Fabric Warehouseに接続し、承認済みの集計用SQL文を複数まとめてパイプライン内に直接記述します。ストアドプロシージャは作りません。適するアクティビティは？",
        "choices": [
          "Stored Procedure",
          "Get Metadata",
          "Invoke pipeline",
          "Script"
        ],
        "correct": 3,
        "reasons": [
          "呼び出すストアドプロシージャが必要です。",
          "接続先の属性を調べる機能です。",
          "別のパイプラインを呼ぶ機能です。",
          "SQL文を直接記述して実行できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/script-activity"
      },
      {
        "number": 65,
        "category": "データ基盤の実装と管理",
        "prompt": "毎週月曜日の午前6時に、ファイルの到着とは無関係に在庫集計を始めます。日本時間で運用する場合に適した設計は？",
        "choices": [
          "ファイル作成イベントだけを起点にする",
          "タイムゾーンを確認して週次スケジュールを設定する",
          "実行開始後に6時間待つ",
          "月曜日に一度だけ手動実行する"
        ],
        "correct": 1,
        "reasons": [
          "到着時刻によって開始が変わります。",
          "曜日と開始時刻を指定して繰り返せます。",
          "開始自体の曜日と時刻は決まりません。",
          "翌週以降の実行が予約されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/pipeline-runs"
      },
      {
        "number": 66,
        "category": "データ基盤の実装と管理",
        "prompt": "複数のFabricノートブックで同じバージョンの分析ライブラリとSparkの設定を再利用します。各ノートブックの先頭に設定をコピーせず管理する単位は？",
        "choices": [
          "レイクハウスのフォルダー",
          "パイプラインの表示名",
          "監視ハブのフィルター",
          "Fabric環境（Environment）"
        ],
        "correct": 3,
        "reasons": [
          "ファイルの整理だけでは実行環境を指定できません。",
          "名称はライブラリの版に影響しません。",
          "表示する実行履歴を絞る機能です。",
          "ライブラリや計算設定をまとめ、各ノートブックに関連付けられます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/create-and-use-environment"
      },
      {
        "number": 67,
        "category": "データ基盤の実装と管理",
        "prompt": "開発用ワークスペースで変更した対応アイテムを、検証用、本番用の順に段階的に移したい。Fabricでステージごとの内容を比較しながら進める機能は？",
        "choices": [
          "データのコピーパイプライン",
          "監視ハブ",
          "配置パイプライン",
          "データの更新スケジュール"
        ],
        "correct": 2,
        "reasons": [
          "業務データの転送とアイテムのリリースは別です。",
          "ジョブの状況を確認します。",
          "ステージにワークスペースを割り当て、差分を見ながら展開できます。",
          "最新データの取得時刻を決める設定です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines"
      },
      {
        "number": 68,
        "category": "データの取り込みと変換",
        "prompt": "店舗別の表に店舗ID、4月、5月、6月の列があります。Dataflow Gen2で店舗IDを残し、月と売上額を縦に並べたい。Power Queryで月の3列に行う変換は？",
        "choices": [
          "行と列の入れ替え",
          "列のピボット解除",
          "3列を一つの文字列に結合",
          "3列の削除"
        ],
        "correct": 1,
        "reasons": [
          "表全体が反転し、店舗IDを各月に残せません。",
          "列見出しが月の値になり、対応する金額と対になります。",
          "月ごとの金額を別々の行にできません。",
          "売上額が失われます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/unpivot-column"
      },
      {
        "number": 69,
        "category": "データの取り込みと変換",
        "prompt": "Power Queryで注文表を左、登録顧客表を右に置き、顧客IDで照合します。登録顧客表に該当IDがない注文だけを調査用に残す結合は？",
        "choices": [
          "左アンチ結合",
          "内部結合",
          "左外部結合だけ",
          "右アンチ結合"
        ],
        "correct": 0,
        "reasons": [
          "右に一致がない左の行だけを返します。",
          "一致した注文だけが残ります。",
          "一致した注文も含みます。",
          "注文のない登録顧客が残ります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/merge-queries-left-anti"
      },
      {
        "number": 70,
        "category": "データの取り込みと変換",
        "prompt": "Power Queryで東京店と大阪店の表を追加します。東京は商品、数量の順、大阪は数量、商品、担当の順です。列名は共通で、東京に担当列はありません。追加後は？",
        "choices": [
          "東京の商品と大阪の数量が同じ列になる",
          "同じ列名でそろい、東京の担当はnull",
          "両店の担当列が消える",
          "両店の商品が一致する行だけが残る"
        ],
        "correct": 1,
        "reasons": [
          "列の位置だけでは対応させません。",
          "追加は列名で対応し、ない項目はnullになります。",
          "片方にしかない列も残ります。",
          "表の追加はキーで行を照合する処理ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/append-queries"
      },
      {
        "number": 71,
        "category": "データの取り込みと変換",
        "prompt": "売上明細は1注文に複数行あります。店舗ごとの明細行数と売上合計を一つの表にしたい。Power Queryのグループ化で指定するのは？",
        "choices": [
          "店舗と注文番号をキーに売上だけを集計",
          "店舗ごとに売上の最大値だけを集計",
          "店舗の重複行を削除してから集計",
          "店舗をキーに行数と売上の合計を集計"
        ],
        "correct": 3,
        "reasons": [
          "注文ごとに分かれ、明細行数も得られません。",
          "最も高い明細しか分かりません。",
          "集計に必要な明細を先に失います。",
          "同じ店舗に属する明細を一つにまとめて両方を計算できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/group-by"
      },
      {
        "number": 72,
        "category": "データの取り込みと変換",
        "prompt": "Eventhouseで配送イベント1行に荷物IDの配列が入っています。KQLでイベント番号を各行に残し、配列の要素ごとに1行へ展開する演算子は？",
        "choices": [
          "mv-expand",
          "take",
          "sort",
          "distinct"
        ],
        "correct": 0,
        "reasons": [
          "配列の要素を行に展開し、ほかの列は複製されます。",
          "返す行数を制限します。",
          "行の並びを変えるだけです。",
          "値の重複を取り除く処理です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/mv-expand-operator"
      },
      {
        "number": 73,
        "category": "データの取り込みと変換",
        "prompt": "KQLのbinで記録時刻を正時から15分刻みの区間に切り下げます。10時29分の記録に付く区間の開始時刻は？",
        "choices": [
          "10時30分",
          "10時00分",
          "10時15分",
          "10時29分"
        ],
        "correct": 2,
        "reasons": [
          "最も近い境界に丸める処理ではありません。",
          "最初の15分間は既に過ぎています。",
          "10時15分以上10時30分未満に入ります。",
          "区間の開始にそろえるため元の分は残りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/bin-function"
      },
      {
        "number": 74,
        "category": "データの取り込みと変換",
        "prompt": "Eventhouseで同じ日の観測をKQLで集計します。地点Aの気温は18度と22度、地点Bは26度です。地点ごとに平均を求めると結果は？",
        "choices": [
          "2行でAは20度、Bは26度",
          "1行で22度",
          "2行でAは40度、Bは26度",
          "3行で18度、22度、26度"
        ],
        "correct": 0,
        "reasons": [
          "地点別にまとめ、Aは2件、Bは1件で平均します。",
          "全観測をひとまとめにした値です。",
          "平均ではなく合計です。",
          "集計前の観測値のままです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/summarize-operator"
      },
      {
        "number": 75,
        "category": "監視と最適化",
        "prompt": "Fabricで複数のパイプラインと各アクティビティの実行ログをEventhouseに蓄積し、KQLで部署独自の監視レポートを作りたい。対応する機能は？",
        "choices": [
          "失敗時の通知メールのみ",
          "配置ステージの比較",
          "ワークスペース監視",
          "データの分類ラベル"
        ],
        "correct": 2,
        "reasons": [
          "成功も含む実行ログをEventhouseに保存できません。",
          "構成の差分を調べる機能です。",
          "実行ログをEventhouseに保存し、横断して分析できます。",
          "データの扱いを示し、ログの保存先は設定しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/monitor-pipeline-runs"
      },
      {
        "number": 76,
        "category": "監視と最適化",
        "prompt": "コピー元には1万行あり、今回読み込んだ行がすべて書き込まれたか件数で確認します。集約も除外もない表同士のコピーです。実行詳細で比較する値は？",
        "choices": [
          "読み取りバイト数と書き込みバイト数",
          "読み取った行数とコピーした行数",
          "処理時間と待機時間",
          "使用した接続数とファイル数"
        ],
        "correct": 1,
        "reasons": [
          "表現形式によってサイズが変わるため行数の代用にはなりません。",
          "件数の差を確認できます。値そのものの一致は別に検査します。",
          "遅延の手掛かりで、行数は示しません。",
          "接続やファイルが同数でも行数は異なり得ます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/monitor-copy-activity"
      },
      {
        "number": 77,
        "category": "監視と最適化",
        "prompt": "Fabricノートブックを対話実行しています。あるセルで起動したSparkジョブの進み具合を、編集画面を離れずに追いたい。どこを見ますか？",
        "choices": [
          "ワークスペース全体のアイテム一覧",
          "ノートブックの共有設定",
          "配置履歴",
          "セルの出力にあるSparkジョブの進行表示"
        ],
        "correct": 3,
        "reasons": [
          "個々のセルとジョブの対応が分かりません。",
          "利用者の権限を確認する場所です。",
          "アイテムを環境間で移した記録です。",
          "実行中のセルに対応するジョブをその場で確認できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/spark-monitoring-overview"
      },
      {
        "number": 78,
        "category": "監視と最適化",
        "prompt": "同じ利用者が同じ設定の小さなSparkノートブックを複数実行します。セッションの共有条件を満たしており、起動の待ち時間を減らしたい。適する機能は？",
        "choices": [
          "毎回独立したセッションを起動する",
          "出力ファイルの名前を統一する",
          "高コンカレンシーモード",
          "実行履歴の表示件数を減らす"
        ],
        "correct": 2,
        "reasons": [
          "セッションを再利用できません。",
          "セッションの起動方法は変わりません。",
          "互換性のある処理でSparkセッションを共有し、新規起動の負担を抑えます。",
          "変わるのは監視画面の表示です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/high-concurrency-overview"
      },
      {
        "number": 79,
        "category": "監視と最適化",
        "prompt": "Fabric Warehouseで長い休止後の初回だけ集計が遅く、同じデータを続けて読むと速くなります。改修前後を公平に比較する方法は？",
        "choices": [
          "改修前の初回と改修後の最速値を比較する",
          "両方の結果行数だけを比べる",
          "改修後だけ入力を半分にする",
          "初回とキャッシュが温まった後を分け、同条件で比べる"
        ],
        "correct": 3,
        "reasons": [
          "キャッシュ状態の違いも効果に含めてしまいます。",
          "実行時間の改善は判定できません。",
          "処理量も変わるため改修の影響を判断できません。",
          "初回のデータ読み込みなどによる差を改修効果と分けて考えられます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/guidelines-warehouse-performance"
      },
      {
        "number": 80,
        "category": "監視と最適化",
        "prompt": "対応ランタイムのFabric Sparkで、大規模な表の結合や集計の高速化を検討します。既存の処理結果を維持しつつネイティブ実行エンジンの効果を確かめるには？",
        "choices": [
          "同じ入力で有効時と無効時の結果と処理時間を比較する",
          "有効にすれば全処理が同じ倍率で速くなると見積もる",
          "有効時だけ結合条件を省く",
          "起動前の設定画面だけを比較する"
        ],
        "correct": 0,
        "reasons": [
          "対応演算での効果を、結果の一致も含めて評価できます。",
          "演算の種類によって対応状況や効果は異なります。",
          "処理結果まで変わる可能性があります。",
          "実行時の性能も結果も確認できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/native-execution-engine-overview"
      },
      {
        "number": 81,
        "category": "データ基盤の実装と管理",
        "prompt": "Fabric Data Factoryで在庫表を読み取る処理が一時的な接続エラーで失敗します。この処理だけ、失敗後に毎回同じ時間を空けてやり直したい。どの設定を使う？",
        "choices": [
          "パイプラインの起動スケジュールを短くする",
          "対象アクティビティの再試行を有効にして固定間隔を設定する",
          "対象アクティビティのタイムアウトだけ延ばす",
          "ForEachの同時実行数を増やす"
        ],
        "correct": 1,
        "reasons": [
          "パイプライン全体が新たに起動し、成功した処理も対象になります。",
          "失敗した処理の再試行までの待ち時間を一定にできます。",
          "1回の実行で待てる時間が延びても、失敗後の再試行は設定されません。",
          "並列に進める件数と失敗時の待ち時間は別の設定です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/activity-retries"
      },
      {
        "number": 82,
        "category": "データ基盤の実装と管理",
        "prompt": "開発で使うノートブックをテスト段階に配置するとき、テスト専用の既定レイクハウスに接続させたい。配置パイプラインのどのルールを使う？",
        "choices": [
          "データソースルール",
          "パラメータールール",
          "実行スケジュール",
          "既定のレイクハウスルール"
        ],
        "correct": 3,
        "reasons": [
          "ノートブックの既定レイクハウスを指定するルールではありません。",
          "ノートブックのこの設定には対応しません。",
          "接続先ではなく実行日時を決めます。",
          "配置先でノートブックに接続する既定のレイクハウスを選べます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules"
      },
      {
        "number": 83,
        "category": "データ基盤の実装と管理",
        "prompt": "Fabric Warehouseの同じ売上表を東西の支店が参照する。各担当者に自分の支店の明細行だけを返し、列構成は共通にするには？",
        "choices": [
          "行レベルのセキュリティ",
          "列レベルのセキュリティ",
          "動的データマスク",
          "支店順の並べ替え"
        ],
        "correct": 0,
        "reasons": [
          "利用者に応じて返す行を制限できます。",
          "列の参照を制限しても支店ごとの行には分かれません。",
          "値の表示を変えても行自体は残ります。",
          "表示順が変わるだけです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/row-level-security"
      },
      {
        "number": 84,
        "category": "データ基盤の実装と管理",
        "prompt": "Fabric Warehouseの原価表で、分析担当者に全商品の品番と販売価格を公開し、仕入原価の列には読み取り権限を付けたくない。表の列ごとに制御する機能は？",
        "choices": [
          "行レベルのセキュリティ",
          "データ型の変更",
          "列レベルのセキュリティ",
          "レポートの列幅設定"
        ],
        "correct": 2,
        "reasons": [
          "特定の列だけの権限を分ける仕組みではありません。",
          "値の形式を変えても参照権限は変わりません。",
          "選択した列に対する参照権限を管理できます。",
          "画面上の表示だけを変えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/column-level-security"
      },
      {
        "number": 85,
        "category": "データ基盤の実装と管理",
        "prompt": "全社の共通コードを管理する商品台帳を、組織の中核データの正式な参照元と明示したい。該当機能が有効で、担当者に権限がある。Fabricのどの推奨区分が最も具体的？",
        "choices": [
          "昇格済み",
          "認定済み",
          "マスターデータ",
          "お気に入り"
        ],
        "correct": 2,
        "reasons": [
          "共有価値を示せますがマスターとしての位置付けまでは表しません。",
          "品質基準を満たすことを示す一般的な区分です。",
          "組織の中核となるデータの正式な参照元を示す区分です。",
          "個人が見つけやすくするための登録です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/admin/endorsement-master-data-enable"
      },
      {
        "number": 86,
        "category": "データ基盤の実装と管理",
        "prompt": "パイプラインの入力で当月と前月のファイル名を受け取る。当月の値がnullなら前月の値を使い、両方ともnullなら固定の予備名を使いたい。値は空文字にならない。どの関数が適切？",
        "choices": [
          "coalesce",
          "concat",
          "length",
          "equals"
        ],
        "correct": 0,
        "reasons": [
          "候補を順番に調べ、最初のnullでない値を返します。",
          "複数の文字列を連結します。",
          "文字数や要素数を返します。",
          "二つの値が等しいかを判定します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/parameters"
      },
      {
        "number": 87,
        "category": "データの取り込みと変換",
        "prompt": "来店履歴の店舗列は東京、大阪、東京の順です。KQLのmake_setでこの列をまとめた配列について保証されることは？",
        "choices": [
          "先頭は必ず東京で2要素",
          "東京と大阪が各1回入り、順序は保証されない",
          "東京が2回、大阪が1回入る",
          "数値の2だけが返る"
        ],
        "correct": 1,
        "reasons": [
          "最初に観測した順とは限りません。",
          "異なる値を集合として集めるので並び順は未定義です。",
          "同じ値は重複して残りません。",
          "結果は種類数ではなく配列です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/make-set-aggregation-function?view=azure-data-explorer"
      },
      {
        "number": 88,
        "category": "データの取り込みと変換",
        "prompt": "検品記録は合格、不合格、不合格、保留の4行。KQLで結果が「不合格」と一致する条件をcountifに与える。戻り値は？",
        "choices": [
          "1",
          "3",
          "4",
          "2"
        ],
        "correct": 3,
        "reasons": [
          "同じ文字列でも行ごとに数えます。",
          "保留は不合格と一致しません。",
          "すべての行を数える場合の値です。",
          "条件が真の行は不合格の2行です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/aggregation-functions"
      },
      {
        "number": 89,
        "category": "データの取り込みと変換",
        "prompt": "Eventhouseで大量の会計明細の左表に、小さな店舗台帳の右表から地域を付けたい。KQLのlookupが想定する配置は？",
        "choices": [
          "左に大きな明細、右に小さな台帳",
          "左に小さな台帳、右に大きな明細",
          "左右に同じ明細表",
          "左右を同じ行数にそろえる"
        ],
        "correct": 0,
        "reasons": [
          "lookupは小さな右側を配布して参照する想定です。",
          "右側の配布量が大きくなります。",
          "台帳の地域が得られません。",
          "参照表と明細で件数を合わせる必要はありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/lookup-operator"
      },
      {
        "number": 90,
        "category": "データの取り込みと変換",
        "prompt": "Eventhouseの入力に数量、単価、商品、店舗の4列がある。元の全列を残し、数量と単価から金額列を追加するKQLの演算子は？",
        "choices": [
          "where",
          "extend",
          "sort",
          "take"
        ],
        "correct": 1,
        "reasons": [
          "条件で行を絞ります。",
          "既存列を残しながら新しい計算列を加えます。",
          "行を並べ替えます。",
          "返す行数を制限します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/extend-operator"
      },
      {
        "number": 91,
        "category": "データの取り込みと変換",
        "prompt": "センサー表には20列あるが、KQLの出力は端末IDと測定時刻の2列だけにし、測定時刻には短い別名を付けたい。1演算子で指定するなら？",
        "choices": [
          "extend",
          "distinctで全列を指定",
          "order by",
          "project"
        ],
        "correct": 3,
        "reasons": [
          "別名の列を追加しても残りの元列が残ります。",
          "行の重複を除いても出力は20列のままです。",
          "列の選択ではなく行の順序を指定します。",
          "残す列と出力列名を同時に指定できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/project-operator"
      },
      {
        "number": 92,
        "category": "データの取り込みと変換",
        "prompt": "今朝の異常イベントは0件。KQLのsummarizeでグループ化列を指定せず、countで件数を集計する。どの結果になる？",
        "choices": [
          "0行",
          "1行が返り、件数は1",
          "1行が返り、件数は0",
          "すべての店舗について0件の行"
        ],
        "correct": 2,
        "reasons": [
          "グループ化列がある場合の空入力と混同しています。",
          "結果の行数と入力件数は異なります。",
          "グループ指定なしの集計は入力が空でも件数の既定値を返します。",
          "店舗の一覧は与えられていません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/summarize-operator"
      },
      {
        "number": 93,
        "category": "データの取り込みと変換",
        "prompt": "同じ商品に赤、赤、青の3件の注文がある。KQLで重複も残して色を一つの配列に集約したい。順序は問わない。どの集計関数を使う？",
        "choices": [
          "make_set",
          "count",
          "take_any",
          "make_list"
        ],
        "correct": 3,
        "reasons": [
          "同じ赤は1個にまとまります。",
          "件数が返り色の一覧にはなりません。",
          "代表の値だけでは3件の内訳が残りません。",
          "各行の値を集めるため赤が2個残ります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/summarize-operator"
      },
      {
        "number": 94,
        "category": "監視と最適化",
        "prompt": "Fabric Warehouseで短い処理でも繰り返し実行されるSQLを探したい。Query Insightsのどのビューから調べる？",
        "choices": [
          "long_running_queries",
          "exec_sessions_history",
          "frequently_run_queries",
          "外部APIの呼び出し統計"
        ],
        "correct": 2,
        "reasons": [
          "長時間かかる処理が主な対象です。",
          "接続セッションの履歴を扱います。",
          "実行頻度の高いクエリを調べるための集計です。",
          "外部呼び出しを伴わないSQLの頻度は把握できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/query-insights"
      },
      {
        "number": 95,
        "category": "監視と最適化",
        "prompt": "Fabric Warehouseの性能を毎四半期振り返りたい。Query Insightsの直近の履歴だけでは、四半期初日の実行記録を期末に確認できない。何を準備する？",
        "choices": [
          "期末に初めて履歴を抽出する",
          "30日の履歴期間を過ぎる前に必要な記録を定期保存する",
          "クエリのタイムアウトを延ばす",
          "期末に同じSQLを再実行する"
        ],
        "correct": 1,
        "reasons": [
          "初日の記録は保持期間を過ぎています。",
          "標準の履歴期間を超えて比較するための記録を残せます。",
          "実行時間の上限と履歴の保存期間は別です。",
          "当時の負荷や所要時間は再現できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/query-insights"
      },
      {
        "number": 96,
        "category": "監視と最適化",
        "prompt": "別クラウドに置く変更の少ないファイルを、対応するOneLake外部ショートカットから毎日繰り返し読む。転送費を抑えるために検討する機能は？",
        "choices": [
          "ショートカットのキャッシュ",
          "読み取り頻度を倍にする",
          "ショートカットの表示名を短縮する",
          "ジョブの再試行回数だけ増やす"
        ],
        "correct": 0,
        "reasons": [
          "取得済みのデータを再利用し、外部からの再転送を減らせます。",
          "再利用の仕組みを導入しなければ転送が増え得ます。",
          "参照元からの取得量は変わりません。",
          "正常時の転送量は減りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts"
      },
      {
        "number": 97,
        "category": "監視と最適化",
        "prompt": "一つのコピーアクティビティで多数のファイルを転送中。読み書きの両側に余裕があり、パイプライン全体を複製せずに同時に処理する量を調整したい。最初に比較する設定は？",
        "choices": [
          "失敗後の待ち時間",
          "列名のマッピング",
          "コピー内の並列度",
          "起動曜日"
        ],
        "correct": 2,
        "reasons": [
          "正常な転送の並列度には関係しません。",
          "転送元と転送先の列を対応付けます。",
          "一つのコピー処理で同時に読み書きする数を変え、転送速度を比較できます。",
          "開始日は変わりますが単一実行の並列度は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/copy-activity-performance-and-scalability-guide"
      },
      {
        "number": 98,
        "category": "監視と最適化",
        "prompt": "Sparkの売上集計で、一つの仮の店舗コードに全行の95％が集中する。そのコードをキーに分割すると特定タスクだけが長く残る。主な原因は？",
        "choices": [
          "全タスクの処理量が均等",
          "データの偏り",
          "パイプラインの開始時刻",
          "表示列の別名"
        ],
        "correct": 1,
        "reasons": [
          "一部だけに負荷が集中する観測と合いません。",
          "特定キーのデータが一部のパーティションに集中しています。",
          "同じステージ内の処理量の差を説明できません。",
          "キーごとの行数分布には影響しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/spark-best-practices-development-monitoring"
      },
      {
        "number": 99,
        "category": "監視と最適化",
        "prompt": "Warehouseで500列ある表から、月次画面に必要な列は5列だけ。全行全列をクライアントに送ってから対象月を抽出している。返却データ量を減らす改善は？",
        "choices": [
          "Warehouse側で対象月に絞り必要な5列を選ぶ",
          "全件受信後に列を非表示にする",
          "全列のまま日付順に並べる",
          "画面の表示倍率を下げる"
        ],
        "correct": 0,
        "reasons": [
          "送信前に行と列の両方を減らせます。",
          "受信した量は減りません。",
          "並び順だけでは件数は変わりません。",
          "取得する行や列は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/guidelines-warehouse-performance"
      },
      {
        "number": 100,
        "category": "監視と最適化",
        "prompt": "複数のワークスペースにあるFabricパイプラインの実行状況を横断的に見て、失敗した実行の詳細に進みたい。最初に開く場所は？",
        "choices": [
          "単一のコピーの列マッピング",
          "Lakehouseのテーブル一覧",
          "一つのノートブックのセル出力",
          "監視ハブ"
        ],
        "correct": 3,
        "reasons": [
          "転送列の設定画面です。",
          "テーブルを参照する場所で、実行履歴の横断表示ではありません。",
          "その処理に関する出力に限られます。",
          "閲覧できる複数の項目の実行履歴や状態をまとめて確認できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-factory/monitor-pipeline-runs"
      }
    ]
  }
};
