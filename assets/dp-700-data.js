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
      }
    ]
  }
};
