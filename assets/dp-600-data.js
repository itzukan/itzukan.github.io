window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "データの準備",
        "prompt": "別のチームが管理しているOneLake上のフォルダーを、利用許可を得て自分のレイクハウスから参照します。データ全体の複製を定期的に作らずに済む方法は？",
        "choices": [
          "毎晩すべてのファイルをコピーする",
          "OneLakeショートカットを作成する",
          "毎月CSVで受け取る",
          "参照先の名前だけを表に記録する"
        ],
        "correct": 1,
        "reasons": [
          "毎回データの複製が必要です。",
          "既存の格納先を参照でき、参照用に全体をコピーする必要がありません。",
          "毎月の複製が生じ、最新の内容ともずれます。",
          "名前を記録してもフォルダー内のデータは参照できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts"
      },
      {
        "number": 2,
        "category": "分析ソリューションの保守",
        "prompt": "Microsoft Fabricで共有セマンティックモデルの定義を変更する予定です。変更前に、このモデルに依存する下流のレポートと影響範囲を把握したい。まず使う機能は？",
        "choices": [
          "影響分析",
          "更新スケジュール",
          "レポートのテーマ",
          "データのプレビュー"
        ],
        "correct": 0,
        "reasons": [
          "対象の変更が影響し得る下流の項目を確認できます。",
          "次の更新日時を確認するための設定です。",
          "配色や書式を変更するための機能です。",
          "値の確認だけでは依存するレポートを特定できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/governance/impact-analysis"
      },
      {
        "number": 3,
        "category": "分析ソリューションの保守",
        "prompt": "社内に売上モデルが複数あります。所定の品質審査を通ったモデルに、指定された審査担当者が組織の基準を満たすと示したい。どの操作が適切ですか？",
        "choices": [
          "モデルのコピーを配る",
          "作成者がおすすめとして昇格するだけ",
          "モデル名の先頭に星印を付ける",
          "対象モデルを認定する"
        ],
        "correct": 3,
        "reasons": [
          "複製するとどれが審査済みか判断しづらくなります。",
          "昇格は利用価値を知らせる方法で、組織による審査済みの証明にはなりません。",
          "名前の変更だけでは正式な認定状態を示せません。",
          "認定は組織が定めた品質基準を満たす項目を権限のある人が示す仕組みです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview"
      },
      {
        "number": 4,
        "category": "分析ソリューションの保守",
        "prompt": "開発用のレポートをテスト環境で確認してから本番環境へ反映します。環境別にワークスペースを用意し、段階ごとの差分を確認して配布する仕組みは？",
        "choices": [
          "レポートのブックマーク",
          "データの更新スケジュール",
          "デプロイパイプライン",
          "OneLakeのショートカット"
        ],
        "correct": 2,
        "reasons": [
          "レポート内の表示状態を保存します。",
          "データ更新の日時を決める設定です。",
          "開発・テスト・本番などのステージを設けて項目を比較し、次の環境へ配置できます。",
          "別の場所のデータを参照する仕組みです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines"
      },
      {
        "number": 5,
        "category": "分析ソリューションの保守",
        "prompt": "Power BI Desktopで作成したレポートとモデルの定義を、Gitで差分レビューしやすいテキストファイル群として管理したい。どの保存方法を選びますか？",
        "choices": [
          "Power BIプロジェクト（PBIP）",
          "PDFへの出力",
          "グラフのデータをCSVに出力",
          "レポートの画面を画像で保存"
        ],
        "correct": 0,
        "reasons": [
          "レポートやモデルの定義をフォルダー内のファイルとして扱えます。",
          "印刷用の見た目は残せますがモデルの定義は比較できません。",
          "数値の出力では計算式やレポートの定義は残りません。",
          "画面に見えない設定の変更を追えません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-overview"
      },
      {
        "number": 6,
        "category": "分析ソリューションの保守",
        "prompt": "取引先別の売上を含むレポートに、会社の情報分類に沿って「社外秘」と示したい。Microsoft Purviewで用意した分類を適用するには？",
        "choices": [
          "説明欄に担当者を書く",
          "品質の認定を受ける",
          "更新頻度を毎日にする",
          "秘密度ラベルを付ける"
        ],
        "correct": 3,
        "reasons": [
          "連絡先だけでは分類を適用できません。",
          "認定は品質の基準を満たすことを示します。",
          "更新の頻度は情報の機密性を表しません。",
          "組織の情報保護方針に基づいて項目を分類できます。閲覧権限も別途確認します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/governance/information-protection"
      },
      {
        "number": 7,
        "category": "データの準備",
        "prompt": "工場の温度を分析したい。新しく接続を作る前に、利用できる既存のイベントストリームをFabric内で探します。ストリーミングデータをまとめて探す場所は？",
        "choices": [
          "デプロイパイプライン",
          "リアルタイムハブ",
          "レポートの書式設定",
          "モデルのリレーションシップ画面"
        ],
        "correct": 1,
        "reasons": [
          "環境間で項目を配布します。",
          "利用可能なストリームなどを見つけて扱うための場所です。",
          "グラフの見た目を整えます。",
          "モデル内のテーブルの関係を確認します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/real-time-hub/real-time-hub-overview"
      },
      {
        "number": 8,
        "category": "データの準備",
        "prompt": "画像ファイルと整形済みの売上テーブルを同じFabric項目で扱い、Sparkノートブックで加工します。FilesとTablesの両方を持つ保存先は？",
        "choices": [
          "ダッシュボード",
          "レポート",
          "レイクハウス",
          "デプロイパイプライン"
        ],
        "correct": 2,
        "reasons": [
          "複数の指標をまとめて表示する場所です。",
          "集計結果を視覚化する項目です。",
          "ファイルとテーブルの領域があり、Sparkから両方を扱えます。",
          "環境間の配置を管理する仕組みです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-overview"
      },
      {
        "number": 9,
        "category": "データの準備",
        "prompt": "経理部の開発チームは、複数の明細テーブルへの更新をT-SQLのトランザクションにまとめたい。Fabricでこの要件に適した書き込み先は？",
        "choices": [
          "レイクハウスの読み取り専用SQL分析エンドポイント",
          "Fabric Warehouse",
          "Power BIのレポートページ",
          "CSVファイルのプレビュー"
        ],
        "correct": 1,
        "reasons": [
          "このエンドポイントからレイクハウスのテーブルの行は更新できません。",
          "WarehouseではT-SQLで複数テーブルをまとめて更新できます。",
          "分析結果の表示先で、テーブル更新の実行基盤ではありません。",
          "ファイルの確認画面ではトランザクションを管理できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/data-warehousing"
      },
      {
        "number": 10,
        "category": "データの準備",
        "prompt": "KQLで配送記録を倉庫別に集計します。A倉庫に3行、B倉庫に2行ある表に、倉庫をグループにしてsummarizeで件数を求めると結果は何行ですか？",
        "choices": [
          "2行",
          "5行",
          "1行",
          "3行"
        ],
        "correct": 0,
        "reasons": [
          "倉庫ごとに1行で、件数はそれぞれ3と2です。",
          "5は集計前の行数です。",
          "グループを指定せず全体を数えた場合の行数です。",
          "3はA倉庫の件数で結果の行数ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/summarize-operator"
      },
      {
        "number": 11,
        "category": "データの準備",
        "prompt": "KQLで、測定値が基準を超えた記録だけを残します。元の列をすべて残し、各記録を個別に調べるための演算子は？",
        "choices": [
          "projectで列を選ぶだけ",
          "summarize",
          "where",
          "sortで値を降順にするだけ"
        ],
        "correct": 2,
        "reasons": [
          "列の選択だけでは対象外の行が残ります。",
          "集計すると個別の記録がまとまります。",
          "条件に合う行を残し、元の列を維持します。",
          "並びが変わっても行数は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/where-operator"
      },
      {
        "number": 12,
        "category": "データの準備",
        "prompt": "Power Queryで発注表を左、入荷済みの注文番号一覧を右にします。注文番号は両表とも一意です。入荷記録がない発注だけを取り出す結合は？",
        "choices": [
          "右反結合",
          "内部結合",
          "左外部結合だけ",
          "左反結合"
        ],
        "correct": 3,
        "reasons": [
          "発注表にない入荷記録を抽出する逆の条件です。",
          "一致する入荷済みの発注が残ります。",
          "入荷済みも未入荷も残るので、さらに絞り込みが必要です。",
          "右側に一致する番号がない左側の行だけが残ります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/merge-queries-left-anti"
      },
      {
        "number": 13,
        "category": "データの準備",
        "prompt": "商品表から分類表、さらに部門表をたどって部門名を取得しています。スタースキーマに近づけるため、商品ごとの行数を変えず参照回数を減らしたい。各商品は1分類、各分類は1部門です。どうしますか？",
        "choices": [
          "分類名と部門名を商品表の属性にまとめる",
          "商品表をさらに細かく分割する",
          "部門名を削除して参照できなくする",
          "売上明細を部門別合計だけに置き換える"
        ],
        "correct": 0,
        "reasons": [
          "階層の属性を1つのディメンションにまとめ、表をたどる回数を減らせます。",
          "参照する表が増えてしまいます。",
          "必要な部門名を取得できません。",
          "明細の粒度が変わり、商品の属性を整理する目的とずれます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
      },
      {
        "number": 14,
        "category": "データの準備",
        "prompt": "倉庫の在庫数を毎日閉店時に保存しています。同じ商品が月曜末に10個、火曜末に7個でした。火曜末の在庫を報告するために使う値は？",
        "choices": [
          "17個",
          "7個",
          "3個",
          "8.5個"
        ],
        "correct": 1,
        "reasons": [
          "日々の残高を足すと同じ在庫を重ねて数えます。",
          "残高のスナップショットなので対象日時点の値を使います。",
          "2日間で減った個数です。",
          "2時点の平均で、期末値ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-fact-tables"
      },
      {
        "number": 15,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "顧客が複数の口座を持ち、1口座を複数の顧客が共有できるモデルです。顧客と口座の対応を欠落なく表すには？",
        "choices": [
          "口座番号の先頭で顧客を推測する",
          "顧客表に最初の口座だけを記録する",
          "口座ごとに代表者だけを残す",
          "顧客IDと口座IDの組を1行ずつ持つ橋渡し表を作る"
        ],
        "correct": 3,
        "reasons": [
          "口座番号の規則だけで所有関係は表せません。",
          "2件目以降の口座をたどれません。",
          "共同名義のほかの顧客が消えます。",
          "多対多の対応を個別の組として保持できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many"
      },
      {
        "number": 16,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "同じ棒グラフで、利用者が横軸を「商品分類」と「販売地域」の間で切り替えたい。表示する項目自体を選ぶための仕組みは？",
        "choices": [
          "軸の文字サイズ",
          "地域の値だけを絞るスライサー",
          "フィールドパラメーター",
          "金額の表示単位"
        ],
        "correct": 2,
        "reasons": [
          "文字の大きさだけが変わります。",
          "地域を限定しても軸の列そのものは変わりません。",
          "視覚化で使う列やメジャーを動的に切り替えられます。",
          "数値の表記だけが変わります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-field-parameters"
      },
      {
        "number": 17,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "通貨換算済みの金額メジャーがあります。選択通貨で円記号やドル記号を切り替え、グラフでは数値として使い続けたい。何を使いますか？",
        "choices": [
          "金額を固定のテキストにする",
          "FORMAT関数で文字列を返す",
          "メジャーの動的書式設定文字列",
          "数値に通貨記号を文字連結する"
        ],
        "correct": 2,
        "reasons": [
          "金額を数値として扱えなくなります。",
          "戻り値が文字列になります。",
          "数値型を保ちながら条件に応じて表示形式を変更できます。",
          "連結結果は文字列です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-dynamic-format-strings"
      },
      {
        "number": 18,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "5年分の販売履歴を取り込みます。訂正は直近7日間のみです。初回の読み込み後は過去の確定分を保持し、直近だけ定期的に取り込み直したい。適切な方法は？",
        "choices": [
          "増分更新で保持期間と更新期間を分ける",
          "毎日5年分をすべて読み直す",
          "直近7日分しか保存しない",
          "レポートの表示を7日間に絞るだけ"
        ],
        "correct": 0,
        "reasons": [
          "履歴を残しながら更新対象を最近の期間に限定できます。",
          "確定済みの範囲も処理してしまいます。",
          "5年間の比較ができません。",
          "表示の条件だけではモデルへの取り込み範囲は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview"
      },
      {
        "number": 19,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "FabricのOneLakeにあるDeltaテーブルを使います。モデル側に全件をインポートする処理を設けず、列データを必要に応じて直接メモリに読み込む方式は？",
        "choices": [
          "CSVへの定期書き出し",
          "インポート",
          "DirectQueryで毎回ソースにクエリを送る方式",
          "Direct Lake"
        ],
        "correct": 3,
        "reasons": [
          "別ファイルを作る処理で、モデルのストレージモードではありません。",
          "モデルにデータを取り込む方式です。",
          "ソース側でのクエリ実行を中心とする方式です。",
          "OneLake上のDeltaテーブルから必要な列を読み込めます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview"
      },
      {
        "number": 20,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "売上、原価、利益など多数の明示的なメジャーに「当月」「前年同月」「前年比」の同じ計算を適用します。メジャーごとに同じ種類の式を増やさない方法は？",
        "choices": [
          "すべての組み合わせに個別メジャーを作る",
          "計算グループに共通の計算項目を定義する",
          "メジャーの表示名だけ変える",
          "各グラフの色を変える"
        ],
        "correct": 1,
        "reasons": [
          "メジャー数が増え、修正箇所も増えます。",
          "選択されたメジャーに同じ計算ロジックを適用できます。",
          "名称を変えても前年との比較は計算されません。",
          "配色は計算ロジックに影響しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/calculation-groups"
      },
      {
        "number": 21,
        "category": "データの準備",
        "prompt": "配送表の出発時刻と到着時刻から、所要時間を新しい列として計算します。元の列をすべて残すKQL演算子は？",
        "choices": [
          "extend",
          "where",
          "sort",
          "count"
        ],
        "correct": 0,
        "reasons": [
          "既存の列を残し、別の名前で計算列を追加できます。",
          "条件に一致する行を選びます。",
          "行の順番を変えます。",
          "行数を集計します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/extend-operator"
      },
      {
        "number": 22,
        "category": "データの準備",
        "prompt": "20列の注文表から、注文番号と配送日だけをこの順に表示します。重複する行も残したい。KQLで2列を指定して使う演算子は？",
        "choices": [
          "distinct",
          "take",
          "project",
          "summarize"
        ],
        "correct": 2,
        "reasons": [
          "同じ組み合わせが1行にまとまります。",
          "取得する行数を制限します。",
          "指定した順に列を選び、行数を変えずに表示できます。",
          "集計すると個々の明細を維持できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/project-operator"
      },
      {
        "number": 23,
        "category": "データの準備",
        "prompt": "配送記録の「店舗・便」の組が、東店・朝、東店・朝、東店・夜、西店・朝の4行あります。KQLで店舗と便の2列にdistinctを使うと何行になりますか？",
        "choices": [
          "1行",
          "2行",
          "4行",
          "3行"
        ],
        "correct": 3,
        "reasons": [
          "全行が同じ組ではありません。",
          "店舗だけで区別した場合の数です。",
          "東店・朝が重複しています。",
          "東店・朝が1行にまとまり、東店・夜と西店・朝を加えて3行です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/distinct-operator"
      },
      {
        "number": 24,
        "category": "分析ソリューションの保守",
        "prompt": "Fabricのワークスペース内で、対応する項目の定義を複数人で変更します。変更履歴をリポジトリに残し、ブランチごとに作業を分けたい。何を利用しますか？",
        "choices": [
          "レポートのブックマーク",
          "ワークスペースのGit統合",
          "セマンティックモデルの更新履歴",
          "データの並べ替え"
        ],
        "correct": 1,
        "reasons": [
          "レポートの表示状態を保存します。",
          "対応する項目をGitでバージョン管理できます。",
          "データ更新の成否と定義の変更履歴は別です。",
          "表示する行の順番が変わるだけです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/cicd/git-integration/intro-to-git-integration"
      },
      {
        "number": 25,
        "category": "分析ソリューションの保守",
        "prompt": "他支店にも同じレイアウト、クエリ、モデル定義を配りたい。取り込み済みの売上データを含めず、支店側でデータを読み込むPower BIのひな形は？",
        "choices": [
          "PBIDSファイル",
          "PBITファイル",
          "PDFファイル",
          "CSVファイル"
        ],
        "correct": 1,
        "reasons": [
          "接続先を案内するファイルで、レポートの配置は含みません。",
          "データを含めずにレポートやモデルの定義を再利用できます。",
          "印刷向けの出力で、クエリを再利用できません。",
          "表の値を渡す形式で、画面やモデルの定義は含みません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-templates"
      },
      {
        "number": 26,
        "category": "分析ソリューションの保守",
        "prompt": "新人がPower BI Desktopで新しいレポートを作ります。接続先は指定済みの1つのデータソースで、本人が認証してテーブルを選びます。接続情報だけをファイルで配るには？",
        "choices": [
          "データの抽出結果を保存したCSV",
          "PBITファイル",
          "レポートの画像",
          "PBIDSファイル"
        ],
        "correct": 3,
        "reasons": [
          "抽出した値であり、元の接続先の定義ではありません。",
          "レポートやモデルを含むひな形の配布に適した形式です。",
          "画像からデータ取得を開始できません。",
          "指定の接続先からデータ取得を始められます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources"
      },
      {
        "number": 27,
        "category": "分析ソリューションの保守",
        "prompt": "対応する容量のPower BIセマンティックモデルを、権限のある担当者がSQL Server Management Studioから参照します。モデルに接続するために使うのは？",
        "choices": [
          "ワークスペースのXMLAエンドポイント",
          "レポートの共有リンク",
          "OneLakeのフォルダー名",
          "デプロイ先のステージ名"
        ],
        "correct": 0,
        "reasons": [
          "対応する外部ツールからモデルに接続する窓口です。",
          "レポートを開くためのURLです。",
          "ファイルの場所とモデルの接続先は別です。",
          "配置の段階を表す名前で、接続先ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-connect-tools"
      },
      {
        "number": 28,
        "category": "分析ソリューションの保守",
        "prompt": "同じワークスペースに経理と総務のレポートがあります。総務の担当者1人に、必要なライセンスがある状態で特定の総務レポートだけを閲覧してもらいます。最小限の共有方法は？",
        "choices": [
          "ワークスペースの共同作成者にする",
          "ワークスペース全体の閲覧者にする",
          "対象レポートを本人に直接共有し、再共有やビルドを許可しない",
          "全員が所属するグループに共有する"
        ],
        "correct": 2,
        "reasons": [
          "編集権限まで付与することになります。",
          "ほかのレポートまで閲覧対象になります。",
          "項目単位で共有相手を限定し、余分な権限を付けずに済みます。",
          "閲覧できる人の範囲が広すぎます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/fundamentals/share-items"
      },
      {
        "number": 29,
        "category": "分析ソリューションの保守",
        "prompt": "人事モデルの閲覧者に、社員一覧の行はすべて見せますが、給与列の値と列名は参照できないようにします。モデルのロールで何を設定しますか？",
        "choices": [
          "行レベルセキュリティ（RLS）だけ",
          "オブジェクトレベルセキュリティ（OLS）",
          "レポート上で列幅を狭める",
          "社員番号で並べ替える"
        ],
        "correct": 1,
        "reasons": [
          "取得できる行を絞る仕組みで、列の制御にはなりません。",
          "列などのオブジェクトとそのメタデータへのアクセスを制限できます。",
          "表示幅はモデルの権限を変更しません。",
          "行の順序を変えても列は保護されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-ols"
      },
      {
        "number": 30,
        "category": "データの準備",
        "prompt": "社内の複数のワークスペースに、利用できる既存のデータがあるか探しています。新しく取り込む前に、Fabricでデータ項目を横断検索できる場所は？",
        "choices": [
          "OneLakeカタログ",
          "1件のレポートのフィルターペイン",
          "更新の失敗履歴",
          "個別のグラフの書式設定"
        ],
        "correct": 0,
        "reasons": [
          "利用可能なデータ項目を検索して内容を確認できます。",
          "そのレポートの表示条件を設定する場所です。",
          "失敗記録だけでは既存データ全体を探せません。",
          "グラフの見た目を変更する場所です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/governance/onelake-catalog-overview"
      },
      {
        "number": 31,
        "category": "データの準備",
        "prompt": "多数の機器から毎秒届く時刻付きイベントを継続的に保存し、KQLで直近の傾向を分析します。Fabricでこの用途向けのKQLデータベースをまとめる項目は？",
        "choices": [
          "計算グループ",
          "レポートのテンプレート",
          "デプロイパイプライン",
          "Eventhouse"
        ],
        "correct": 3,
        "reasons": [
          "共通の計算をモデル内で再利用するものです。",
          "レポートの定義を再利用するものです。",
          "項目を環境間で配置する仕組みです。",
          "大量のイベントを取り込み、KQLデータベースで分析する用途に適しています。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/real-time-intelligence/eventhouse"
      },
      {
        "number": 32,
        "category": "データの準備",
        "prompt": "店舗Aの取扱商品は「あ・い」、店舗Bは「い・う」です。各店内で商品コードは一意です。Power Queryの結合で、両店の品ぞろえを片方だけの商品も含めて横に並べるには？",
        "choices": [
          "内部結合",
          "完全外部結合",
          "Aを左とする左外部結合",
          "Aを左とする右外部結合"
        ],
        "correct": 1,
        "reasons": [
          "共通する「い」だけが残ります。",
          "両方にある「い」を対応付け、「あ」と「う」も残します。",
          "Bだけの「う」が抜けます。",
          "Aだけの「あ」が抜けます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/merge-queries-full-outer"
      },
      {
        "number": 33,
        "category": "データの準備",
        "prompt": "Power Queryで、受注明細表の注文番号は101、101、102、103です。入金表の注文番号は101、103で各1行です。注文番号で内部結合して一致行を展開すると何行ですか？",
        "choices": [
          "4行",
          "2行",
          "3行",
          "1行"
        ],
        "correct": 2,
        "reasons": [
          "入金表にない102は除かれます。",
          "一致した番号は2種類ですが、101の明細は2行あります。",
          "101の明細2行と103の明細1行が残ります。",
          "103にも一致する入金があり、101も1行に集約されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/merge-queries-inner"
      },
      {
        "number": 34,
        "category": "データの準備",
        "prompt": "同じ店舗で同じ日に複数回の販売があります。店舗コードと営業日の組み合わせを1行ずつ持つ一覧をPower Queryで作ります。不要な列を除いた後、どの列を選んで重複を削除しますか？",
        "choices": [
          "売上額だけを残して売上額を選ぶ",
          "店舗コードだけ",
          "営業日だけ",
          "店舗コードと営業日の両方"
        ],
        "correct": 3,
        "reasons": [
          "金額が同じでも店舗や日は異なり得ます。",
          "同じ店舗の別の日までまとめてしまいます。",
          "別の店舗で同じ日の販売がまとめられます。",
          "2列がともに一致した行を1件にできます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/working-with-duplicates"
      },
      {
        "number": 35,
        "category": "データの準備",
        "prompt": "英国式の日付「03/04/2026」は4月3日です。米国式の設定では3月4日と解釈されます。Power Queryで元の文字列を正しく日付に変換するには？",
        "choices": [
          "ロケールを指定して型を変更し、英語（英国）で日付にする",
          "米国式で変換後に表示だけ年月日順にする",
          "文字列を昇順に並べる",
          "区切りのスラッシュを消すだけ"
        ],
        "correct": 0,
        "reasons": [
          "日・月・年の順で元の値を解釈できます。",
          "誤って解釈した月と日は表示順を変えても直りません。",
          "並べ替えても型変換の規則は変わりません。",
          "数字だけにしても月と日の順序を指定できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/data-types"
      },
      {
        "number": 36,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "前年比のDAX式で、同じ計算条件の前年売上を分子と分母の両方で使います。計算の意味を分かりやすくし、同じ式を繰り返し書かない方法は？",
        "choices": [
          "売上を文字列にして連結する",
          "前年売上の式を2回書いて文字の色だけ変える",
          "VARで前年売上を定義し、RETURNの式で参照する",
          "前年売上を固定の数値で書く"
        ],
        "correct": 2,
        "reasons": [
          "文字列の連結では比率を計算できません。",
          "式の重複が残ります。",
          "変数に意味のある名前を付けて同じ値を再利用できます。",
          "月や商品の選択に応じた前年売上になりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/best-practices/dax-variables"
      },
      {
        "number": 37,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "小さな商品表は取り込み、大きな販売表はDirectQueryで参照します。これらを1つのPower BIモデルで関連付ける設計は？",
        "choices": [
          "複合モデル",
          "全テーブルのインポート",
          "全テーブルのDirectQuery",
          "モデルを持たない静的な表"
        ],
        "correct": 0,
        "reasons": [
          "異なるストレージモードの表を同じモデルに組み合わせられます。",
          "販売表も取り込むことになり要件に合いません。",
          "商品表を取り込む要件を満たしません。",
          "モデル内で表の関係を定義できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models"
      },
      {
        "number": 38,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "対応する容量で、取り込みモデルが更新を重ねて標準のストレージ形式の上限を超える見込みです。容量自体の上限内でモデルを大きくするために検討する設定は？",
        "choices": [
          "レポートのページサイズ",
          "大規模なセマンティックモデルのストレージ形式",
          "数値の表示単位を万に変更",
          "グラフの最大表示件数"
        ],
        "correct": 1,
        "reasons": [
          "画面の大きさとモデルの格納上限は別です。",
          "対応容量の制約内で大きなモデルを格納するための設定です。",
          "表示だけを変えても格納形式は変わりません。",
          "描画する件数を制限してもモデルの上限は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-large-models"
      },
      {
        "number": 39,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "日付表から受注日への関係は有効で、出荷日への関係は非アクティブです。通常は受注日で集計し、出荷額メジャーだけ出荷日の関係を使うには？",
        "choices": [
          "受注日列を出荷日という名前に変更する",
          "受注日との関係をモデルから削除する",
          "日付の表示形式を変える",
          "CALCULATE内でUSERELATIONSHIPを使って出荷日の関係を指定する"
        ],
        "correct": 3,
        "reasons": [
          "列名を変えても記録された日付は受注日のままです。",
          "通常の受注日集計に影響します。",
          "見た目を変えても関係は切り替わりません。",
          "その計算中に既存の出荷日との関係を利用できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/userelationship-function-dax"
      },
      {
        "number": 40,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "商品表と店舗表から売上明細を絞り込めれば十分です。不要なフィルターの伝播や性能への影響を抑えるため、通常はどの関係を基本にしますか？",
        "choices": [
          "明細から各ディメンションへの単方向だけ",
          "すべての関係を双方向",
          "各ディメンションから明細への単方向",
          "すべての関係を非アクティブにする"
        ],
        "correct": 2,
        "reasons": [
          "求める絞り込みと方向が逆です。",
          "逆方向にも伝播し、不要な処理や分かりにくい挙動を生む場合があります。",
          "商品や店舗を選ぶと対応する明細に絞り込めます。",
          "通常の操作で選択が明細に伝わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering"
      },
      {
        "number": 41,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "店舗別の売上は東京10万円、大阪20万円、福岡40万円です。店舗列のスライサーで東京と大阪を選びました。売上合計を求めるCALCULATEで、同じ列の「大阪または福岡」という条件をKEEPFILTERSで追加すると、いくらになりますか？",
        "choices": [
          "30万円",
          "60万円",
          "20万円",
          "70万円"
        ],
        "correct": 2,
        "reasons": [
          "30万円はスライサーだけを適用した合計です。追加条件で東京が外れます。",
          "60万円は大阪と福岡の合計です。既存の条件を置き換えた場合の値です。",
          "両方の条件を満たす店舗は大阪だけなので20万円です。",
          "70万円は全店舗の合計です。KEEPFILTERSは2つの条件の共通部分に絞ります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/keepfilters-function-dax"
      },
      {
        "number": 42,
        "category": "データの準備",
        "prompt": "東京店の売上表は「日付、金額」、大阪店は「金額、日付、担当」の順です。Power Queryでクエリを追加すると東京店の行はどうなりますか？",
        "choices": [
          "列名でそろい、担当はnullになる",
          "日付と金額が入れ替わる",
          "担当がない行は除かれる",
          "担当列が全体から消える"
        ],
        "correct": 0,
        "reasons": [
          "列名が一致する値が同じ列に入り、ない列はnullになります。",
          "追加では列の順番で対応付けません。",
          "列の不足だけで行は除外されません。",
          "片方だけにある列も残ります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/append-queries"
      },
      {
        "number": 43,
        "category": "データの準備",
        "prompt": "店舗ごとに1行あり、1月から12月までが別々の列です。Power Queryで「店舗、月、売上」の3列にするには？",
        "choices": [
          "店舗列を分割する",
          "月別の12列を結合して文字列にする",
          "行と列を転置する",
          "店舗列を選び、その他の列のピボットを解除する"
        ],
        "correct": 3,
        "reasons": [
          "店舗名を分けても月は列のままです。",
          "文字列にまとめると月ごとの数値を集計できません。",
          "転置では各店舗が列になります。",
          "月の列見出しと値がそれぞれ行の属性と数値になります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/unpivot-column"
      },
      {
        "number": 44,
        "category": "データの準備",
        "prompt": "「店、区分、個数」の表で同じ店の店頭販売が2個と3個の2行あります。区分を列にピボットし、店ごとに店頭販売の総数を出す集計は？",
        "choices": [
          "行数",
          "合計",
          "最大",
          "集計しない"
        ],
        "correct": 1,
        "reasons": [
          "記録の数なので2になります。",
          "2個と3個を足して5個になります。",
          "大きい方の3個だけになります。",
          "同じセルに複数の値が対応してエラーになります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/pivot-columns"
      },
      {
        "number": 45,
        "category": "データの準備",
        "prompt": "出荷表の便名が上から順に「午前、null、午後、null」です。各便の先頭行だけに便名があるとき、Power Queryで下方向にフィルするとどうなりますか？",
        "choices": [
          "午前、午後、午後、null",
          "午前、午前、午前、午前",
          "午前、午前、午後、午後",
          "午前、null、午後、午後"
        ],
        "correct": 2,
        "reasons": [
          "これは下の値を上へ埋めた結果です。",
          "入力済みの午後は書き換わりません。",
          "直前の値が次の入力済みの行まで引き継がれます。",
          "2行目も直前の午前で埋まります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/fill-values-column"
      },
      {
        "number": 46,
        "category": "データの準備",
        "prompt": "Power Queryで店舗ごとの明細を1行にまとめ、あとで各店舗の元の行を表として展開したい。店舗でグループ化したときの操作は？",
        "choices": [
          "すべての行",
          "行数のカウント",
          "売上の平均",
          "販売日の最大値"
        ],
        "correct": 0,
        "reasons": [
          "各グループの明細を入れ子のテーブルとして保持します。",
          "件数だけが残ります。",
          "平均値から個々の売上は復元できません。",
          "最新の日付しか残りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/group-by"
      },
      {
        "number": 47,
        "category": "データの準備",
        "prompt": "Power Queryで先頭1,000行には欠損がありません。5万行の後半も含めて列の品質を調べるには？",
        "choices": [
          "プレビューを先頭100行に絞る",
          "列の並びを変える",
          "空の行を先に削除する",
          "列のプロファイルをデータセット全体に切り替える"
        ],
        "correct": 3,
        "reasons": [
          "確認対象がさらに狭くなります。",
          "列順は検査する行数に影響しません。",
          "元の欠損状況を調べる前にデータが変わります。",
          "既定の先頭1,000行から全行へ集計範囲を広げられます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/data-profiling-tools"
      },
      {
        "number": 48,
        "category": "データの準備",
        "prompt": "Eventhouseで各冷蔵庫の最新の測定時刻と、その時の温度を同じ行から取り出します。各庫内で時刻は一意です。庫別のKQL集計は？",
        "choices": [
          "温度の最大値",
          "測定時刻を基準にarg_maxで温度も返す",
          "時刻の最大値と温度の最大値を別々に取る",
          "温度の平均値"
        ],
        "correct": 1,
        "reasons": [
          "最も暑かった時刻が最新とは限りません。",
          "時刻が最大の行を選び、その行の温度を返せます。",
          "異なる測定の値が組み合わさることがあります。",
          "平均から直近の温度は分かりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/arg-max-aggregation-function"
      },
      {
        "number": 49,
        "category": "データの準備",
        "prompt": "KQLで来店時刻をbinで15分刻みにまとめます。10時29分の記録につく区間の開始時刻は？",
        "choices": [
          "10時30分",
          "10時00分",
          "10時15分",
          "10時29分"
        ],
        "correct": 2,
        "reasons": [
          "最も近い境界への四捨五入ではありません。",
          "1時間刻みならこの値です。",
          "15分単位で切り下げ、10時15分以上30分未満に入ります。",
          "区間の開始時刻にそろえるので分は変わります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/bin-function"
      },
      {
        "number": 50,
        "category": "データの準備",
        "prompt": "店舗別の売上集計が済んでおり同額の店はありません。KQLで売上の高い3店舗だけを取り出すには？",
        "choices": [
          "順序を指定せずtakeで3件",
          "売上の昇順でtopを3件",
          "売上の降順に並べるだけ",
          "売上の降順でtopを3件"
        ],
        "correct": 3,
        "reasons": [
          "売上上位という保証がありません。",
          "売上が低い順に3店舗になります。",
          "並べ替えだけでは全店舗が残ります。",
          "売上の大きい順に件数も3件に絞れます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/top-operator"
      },
      {
        "number": 51,
        "category": "データの準備",
        "prompt": "Fabric Warehouseで新しい倉庫マスターの空テーブルを用意します。列は倉庫コードと所在地で、データは翌日に届きます。最初の操作は？",
        "choices": [
          "CREATE TABLEで列と型を定義する",
          "INSERTで行だけ追加する",
          "SELECTで既存行を読み取る",
          "UPDATEで所在地を更新する"
        ],
        "correct": 0,
        "reasons": [
          "データ到着前に表の構造を決められます。",
          "追加先の表がまだありません。",
          "通常の読み取りだけでは保存先は作られません。",
          "既存の表にある行の変更に使います。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/tutorial-create-tables"
      },
      {
        "number": 52,
        "category": "分析ソリューションの保守",
        "prompt": "同じPower BIレポートで東支店の閲覧者には東の売上行だけ、西支店には西の行だけを表示します。列は共通です。どの仕組みを使いますか？",
        "choices": [
          "列を非表示にする",
          "行レベルセキュリティを設定する",
          "支店別に背景色を変える",
          "初期表示のスライサーだけ設定する"
        ],
        "correct": 1,
        "reasons": [
          "項目の表示を変えても行の制限にはなりません。",
          "ロールに応じてモデルから参照できる行を絞れます。",
          "色はデータへのアクセスを制限しません。",
          "初期表示の条件は利用者が変更できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-rls"
      },
      {
        "number": 53,
        "category": "分析ソリューションの保守",
        "prompt": "別部署の分析者は共有セマンティックモデルを読み取れます。このモデルを変更せず、自分のワークスペースで新しいレポートを作るために追加する最小の権限は？",
        "choices": [
          "再共有",
          "元のワークスペースの管理者",
          "モデルのビルド権限",
          "モデルの書き込み権限"
        ],
        "correct": 2,
        "reasons": [
          "他者への共有に使う権限です。",
          "元の環境の管理まで許可する必要はありません。",
          "既存モデルを使って新しいレポートを作成できます。",
          "モデルそのものの変更は不要です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions"
      },
      {
        "number": 54,
        "category": "分析ソリューションの保守",
        "prompt": "Fabricの開発ワークスペースで、担当者は項目を作成・編集・削除します。メンバー管理やアプリの公開は不要です。標準ロールで最小のものは？",
        "choices": [
          "共同作成者",
          "閲覧者",
          "メンバー",
          "管理者"
        ],
        "correct": 0,
        "reasons": [
          "項目の作成と編集、削除に対応します。",
          "閲覧者には編集権限がありません。",
          "アプリの公開など余分な権限も含みます。",
          "ワークスペース自体の管理まで許可します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces"
      },
      {
        "number": 55,
        "category": "分析ソリューションの保守",
        "prompt": "配置パイプラインで検証用と本番用のSQL Serverを切り替えます。データソースルールに対応するモデルで、本番への配置ごとに接続先を自動で差し替えるには？",
        "choices": [
          "モデルの表示名を変更する",
          "配置後に毎回手作業で変更する",
          "本番の更新頻度を変更する",
          "本番ステージにデータソースルールを設定する"
        ],
        "correct": 3,
        "reasons": [
          "表示名と接続先は別です。",
          "配置のたびに作業が残ります。",
          "更新の時刻を変えても参照先は変わりません。",
          "ステージに応じた接続先を配置時に適用できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules"
      },
      {
        "number": 56,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "店舗別の返品率をDAXで求めます。返品数も販売数も0の場合は未算出として空白にします。どの式が適切ですか？",
        "choices": [
          "DIVIDE([返品数],[販売数],0)",
          "DIVIDE([返品数],[販売数])",
          "DIVIDE([販売数],[返品数])",
          "DIVIDE([返品数],[販売数],1)"
        ],
        "correct": 1,
        "reasons": [
          "販売数が0のとき数値の0を返してしまいます。",
          "代替値を省略すると分母が0のときBLANKになります。",
          "通常の販売時に分子と分母が逆です。",
          "未算出が100%と表示されます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/divide-function-dax"
      },
      {
        "number": 57,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "顧客コード列にA、A、B、BLANKの4行があります。DAXのDISTINCTCOUNTでこの列を集計すると？",
        "choices": [
          "4",
          "2",
          "3",
          "1"
        ],
        "correct": 2,
        "reasons": [
          "Aの重複を含む行数です。",
          "空白を除外するDISTINCTCOUNTNOBLANKなら2です。",
          "AとBに加え、空白も1種類に数えます。",
          "重複するコードだけを数える関数ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/distinctcount-function-dax"
      },
      {
        "number": 58,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "DAXでSELECTEDVALUEの第1引数に地域列、第2引数に「単一地域なし」を指定します。現在の集計対象には東京と大阪があります。表示は？",
        "choices": [
          "東京",
          "大阪",
          "東京、大阪",
          "単一地域なし"
        ],
        "correct": 3,
        "reasons": [
          "先頭の値を取り出す関数ではありません。",
          "最後の値を返す関数ではありません。",
          "複数の値を連結しません。",
          "異なる値が1つに絞れないので第2引数を返します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/selectedvalue-function-dax"
      },
      {
        "number": 59,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "単価100円で2個、単価300円で1個の明細があります。DAXでSUMXを使い各行の単価と数量を掛けてから合計すると？",
        "choices": [
          "1,200円",
          "500円",
          "400円",
          "600円"
        ],
        "correct": 1,
        "reasons": [
          "単価の合計と数量の合計を掛けてしまっています。",
          "100×2と300×1を足すので500円です。",
          "単価だけを足した値です。",
          "単価の単純平均に総数量を掛けた値です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/sumx-function-dax"
      },
      {
        "number": 60,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "商品表の分類列と日付表の年で絞った売上があります。年の選択は残し、分類の絞り込みだけを解除した合計をCALCULATEで求めます。REMOVEFILTERSの対象は？",
        "choices": [
          "商品表の分類列",
          "日付表の年列",
          "引数なしで全体",
          "売上金額列"
        ],
        "correct": 0,
        "reasons": [
          "分類にかかったフィルターだけを解除できます。",
          "年の指定が消え、分類が残ります。",
          "年のフィルターも消えます。",
          "分類列の絞り込みが残ります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/removefilters-function-dax"
      },
      {
        "number": 61,
        "category": "分析ソリューションの保守",
        "prompt": "Fabricの配置パイプラインで、開発と検証のレポートは既にペアになっています。開発側でレポートを「月次」から「集計」フォルダーに移しました。検証側に「集計」はまだありません。このレポートを検証へ配置するとどうなりますか？",
        "choices": [
          "検証側でも集計フォルダーが作られ、対応するレポートが移る",
          "検証側には必ず旧版と新版の2件が残る",
          "検証側のフォルダーは常に変わらない",
          "配置前に検証側で手動作成しないと必ず失敗する"
        ],
        "correct": 0,
        "reasons": [
          "配置時にペアの項目のパスも更新され、必要なフォルダーが作られます。",
          "ペアの項目を移動するため、移動だけで重複は生じません。",
          "開発側の移動だけでは変わりませんが、配置時に反映されます。",
          "存在しない移動先のフォルダーは配置時に作成されます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/understand-the-deployment-process"
      },
      {
        "number": 62,
        "category": "分析ソリューションの保守",
        "prompt": "Warehouseの従業員表で、分析担当者には全社員の部署と勤続年数だけを許可し、給与列の読み取り権限は与えません。元の表に対してどの単位でアクセスを管理しますか？",
        "choices": [
          "行単位で部署を絞る",
          "表全体の読み取りを許可する",
          "列単位で必要な項目を許可する",
          "レポートの列幅を狭くする"
        ],
        "correct": 2,
        "reasons": [
          "対象社員を減らしても給与列の権限は分かれません。",
          "給与まで対象になります。",
          "同じ表の中で参照を許す列を限定できます。",
          "表示を変えるだけで権限は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/column-level-security"
      },
      {
        "number": 63,
        "category": "分析ソリューションの保守",
        "prompt": "Fabricで売上データに「認定済み」と表示されています。新しい担当者はまだ読み取り権限を持っていません。認定から判断できるのは？",
        "choices": [
          "全社員が利用できる",
          "組織の基準を満たすと認められている",
          "更新が毎分行われている",
          "内容はすべて公開情報である"
        ],
        "correct": 1,
        "reasons": [
          "認定とアクセス許可は別です。",
          "品質などの組織基準を満たすという目印で、利用には別途権限が必要です。",
          "更新間隔は認定表示だけでは分かりません。",
          "機密性の区分を示す表示ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview"
      },
      {
        "number": 64,
        "category": "分析ソリューションの保守",
        "prompt": "Git連携済みのFabricワークスペースで、接続中のブランチにレビュー済みの変更が入りました。ワークスペース側に未保存の変更はありません。変更を取り込む操作は？",
        "choices": [
          "現在の定義をGitにコミットする",
          "データの更新を実行する",
          "新規ブランチだけ作る",
          "ソース管理でGitから更新する"
        ],
        "correct": 3,
        "reasons": [
          "コミットはワークスペース側からGitへ反映する方向です。",
          "データを読み直しても項目の定義は同期されません。",
          "分岐を作るだけでは定義を取り込めません。",
          "接続先にある新しい定義をワークスペースへ反映します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/cicd/git-integration/git-integration-process"
      },
      {
        "number": 65,
        "category": "分析ソリューションの保守",
        "prompt": "Power BI DesktopプロジェクトをGitで管理します。開発者ごとのローカル設定やキャッシュを共有対象から外すため、既定の除外パターンを確認するファイルは？",
        "choices": [
          ".gitignore",
          "レポートの画像ファイル",
          "データソース接続ファイルだけ",
          "売上のCSV"
        ],
        "correct": 0,
        "reasons": [
          "プロジェクトのローカル設定やキャッシュを追跡対象から除くパターンが記載されます。",
          "画像は表示用の素材です。",
          "接続先の定義はGitの除外規則ではありません。",
          "分析対象のデータに追跡ルールは保存しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-overview"
      },
      {
        "number": 66,
        "category": "分析ソリューションの保守",
        "prompt": "複数部署が別々のワークスペースでレポートを作成します。粗利率の定義を一度直せば各部署のレポートに反映させたい。作成者には必要な権限があります。どう設計しますか？",
        "choices": [
          "部署ごとに式をコピーする",
          "月末に集計結果を画像で配る",
          "共通のセマンティックモデルに粗利率を定義し各レポートから参照する",
          "各部署で独立したモデルを作り同じ名前にする"
        ],
        "correct": 2,
        "reasons": [
          "修正のたびに個別対応が必要です。",
          "配った画像の値は更新されません。",
          "同じメジャーを参照するため計算の変更を一元管理できます。",
          "同名でも独立した式は同期されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-across-workspaces"
      },
      {
        "number": 67,
        "category": "分析ソリューションの保守",
        "prompt": "複数の分析ツールが同じFabric WarehouseにSQLで直接接続します。接続した各担当者の所属地区に応じて、返す行をWarehouse側で制限したい。どこに設定しますか？",
        "choices": [
          "各グラフの初期フィルター",
          "列の並び順",
          "レポートのページ表示",
          "Warehouseの行レベルセキュリティ"
        ],
        "correct": 3,
        "reasons": [
          "個別のグラフにしか作用しません。",
          "並べ替えは対象行を制限しません。",
          "レポート外からのSQL参照には適用されません。",
          "データベース側のポリシーで利用者に応じた行を返せます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/row-level-security"
      },
      {
        "number": 68,
        "category": "データの準備",
        "prompt": "文字列の数量「12」「未定」「7」を整数へ変換します。SQLで各値にTRY_CONVERTを使うと「未定」はどうなりますか？",
        "choices": [
          "0",
          "NULL",
          "12",
          "文字列のまま整数列に残る"
        ],
        "correct": 1,
        "reasons": [
          "変換できない値を数値の0にはしません。",
          "文字列から整数への変換は許されますが、この値は変換に失敗するためNULLです。",
          "前の行から補完しません。",
          "変換結果は整数型なので文字列は残りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sql/t-sql/functions/try-convert-transact-sql"
      },
      {
        "number": 69,
        "category": "データの準備",
        "prompt": "店舗別の売上をSQLで集計します。各明細が少額でも、合計が10万円を超える店舗を残すには？",
        "choices": [
          "GROUP BYの後でHAVINGに合計の条件を置く",
          "WHEREで10万円を超える明細だけ残す",
          "合計の降順に並べるだけ",
          "店舗名の重複だけ除く"
        ],
        "correct": 0,
        "reasons": [
          "グループごとに計算した合計に条件を適用します。",
          "少額の明細を足して基準を超える店舗が落ちます。",
          "基準以下の店舗も残ります。",
          "金額の判定がありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sql/t-sql/queries/select-having-transact-sql"
      },
      {
        "number": 70,
        "category": "データの準備",
        "prompt": "同じ会員に複数の住所変更記録があります。SQLで会員ごとに最新1件を取り出し、更新日時が同じなら一意の受付番号が大きい方を採用します。ROW_NUMBERの指定は？",
        "choices": [
          "全体を日時降順だけで採番",
          "会員ごとに日時昇順で採番",
          "会員ごとに日時降順だけで採番",
          "会員ごとに日時降順、次に受付番号降順で採番"
        ],
        "correct": 3,
        "reasons": [
          "全体の1位しか選べません。",
          "古い記録が先になります。",
          "同時刻の順番が確定しません。",
          "会員ごとに順番が決まり、各1位を選べば要件を満たします。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sql/t-sql/functions/row-number-transact-sql"
      },
      {
        "number": 71,
        "category": "データの準備",
        "prompt": "未測定を表す値だけが−1で、0は正しい測定値です。SQLのNULLIFで測定値と−1を比較したとき、−1、0、8の順にどうなりますか？",
        "choices": [
          "0、0、8",
          "NULL、0、8",
          "NULL、NULL、8",
          "−1、0、NULL"
        ],
        "correct": 1,
        "reasons": [
          "一致時は0ではなくNULLです。",
          "−1に一致するとNULL、それ以外は元の値です。",
          "0は−1と異なるので残ります。",
          "一致しない8は置き換えません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sql/t-sql/language-elements/nullif-transact-sql"
      },
      {
        "number": 72,
        "category": "データの準備",
        "prompt": "配送時間が12分、15分、16分、20分です。KQLでcountifを使い15分を超えた配送を数えると？",
        "choices": [
          "4件",
          "3件",
          "2件",
          "1件"
        ],
        "correct": 2,
        "reasons": [
          "全件ではありません。",
          "15分ちょうどは含みません。",
          "16分と20分が対象です。",
          "20分だけでなく16分も対象です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/countif-aggregation-function"
      },
      {
        "number": 73,
        "category": "データの準備",
        "prompt": "KQLで店舗と商品だけを指定してdistinctを使います。記録は東店の桃が2件、西店の桃が1件、西店の梨が1件です。結果は何行？",
        "choices": [
          "3行",
          "2行",
          "1行",
          "4行"
        ],
        "correct": 0,
        "reasons": [
          "東店の桃、西店の桃、西店の梨が残ります。",
          "店舗だけ、または商品だけの種類数です。",
          "重複していた組だけを返す処理ではありません。",
          "東店の桃は1行にまとまります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/distinct-operator"
      },
      {
        "number": 74,
        "category": "データの準備",
        "prompt": "日ごとに別の集計を作ります。KQLのwhereで、ちょうど翌日0時の注文が両日に重複せず、翌日分に入る条件は？",
        "choices": [
          "当日0時より後、翌日0時以前",
          "当日0時以上、翌日0時以下",
          "当日0時より後、翌日0時未満",
          "当日0時以上、翌日0時未満"
        ],
        "correct": 3,
        "reasons": [
          "翌日0時が当日分に入ります。",
          "日付の境界を両方に含めてしまいます。",
          "ちょうど0時がどちらにも入りません。",
          "開始を含め終了を除くと次の日の開始時刻と重なりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/where-operator"
      },
      {
        "number": 75,
        "category": "データの準備",
        "prompt": "DAXで売上表を地域と年度でSUMMARIZEします。東は2024年と2025年、西は2025年だけに明細があります。小計を加えない結果は？",
        "choices": [
          "4行",
          "3行",
          "2行",
          "1行"
        ],
        "correct": 1,
        "reasons": [
          "西の2024年の明細はなく、その組は生成されません。",
          "存在する地域と年度の組ごとに1行です。",
          "地域だけでまとめると2行です。",
          "全体の総計だけを求める式ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/summarize-function-dax"
      },
      {
        "number": 76,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "店舗の得点は100、90、90、70です。DAXのRANKXを降順で使い、同点後の順位をDenseにすると70点は何位ですか？",
        "choices": [
          "4位",
          "2位",
          "3位",
          "1位"
        ],
        "correct": 2,
        "reasons": [
          "同点分の順位を飛ばすSkipなら4位です。",
          "2位は90点の店舗です。",
          "100点が1位、90点がどちらも2位で、次は3位です。",
          "最高点が1位です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/rankx-function-dax"
      },
      {
        "number": 77,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "同じ支店の売上明細が5行あります。現在のフィルターで見える支店コードはすべてAです。支店コード列に対するHASONEVALUEの結果は？",
        "choices": [
          "5",
          "A",
          "FALSE",
          "TRUE"
        ],
        "correct": 3,
        "reasons": [
          "行数を返す関数ではありません。",
          "コードそのものは返しません。",
          "複数行でも異なるコードが1つなら条件を満たします。",
          "現在のコンテキストで異なる値はAだけです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/hasonevalue-function-dax"
      },
      {
        "number": 78,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "注文Aは単価200円で3個、注文Bは単価400円で1個です。各注文1行の表でAVERAGEXを使い、行ごとの単価×数量を平均すると？",
        "choices": [
          "500円",
          "300円",
          "250円",
          "1,000円"
        ],
        "correct": 0,
        "reasons": [
          "600円と400円を足し、注文数2で割ります。",
          "単価だけの単純平均です。",
          "総額を総個数で割った1個当たりの金額です。",
          "注文金額の合計であり平均ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/averagex-function-dax"
      },
      {
        "number": 79,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "Power BIの増分更新で隣接するパーティションの境界にある明細が二重に入っています。RangeStartとRangeEndを使う条件の直し方は？",
        "choices": [
          "両端を含める",
          "開始以上、終了未満にする",
          "両端を除外する",
          "日付条件を外す"
        ],
        "correct": 1,
        "reasons": [
          "境界が重なったままです。",
          "等号を片側だけに付ければ境界の明細は一方にだけ入ります。",
          "境界の明細が欠けます。",
          "各期間への切り分けができません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-configure"
      },
      {
        "number": 80,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "Direct Lake on OneLakeで、非マテリアライズドSQLビューをそのままDirect Lakeテーブルにしたいと相談されました。Direct Lakeのまま分析するには何を用意しますか？",
        "choices": [
          "ビュー名にDeltaと付ける",
          "ビューに説明を付ける",
          "変換結果を物理的なDeltaテーブルとして保存する",
          "表示する列数だけ減らす"
        ],
        "correct": 2,
        "reasons": [
          "名称を変えてもファイルはできません。",
          "説明文は保存形式に影響しません。",
          "通常のSQLビューには結果の実体がないので、結果をDeltaテーブルとして用意します。",
          "列数を減らしても非マテリアライズドビューのままです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview"
      },
      {
        "number": 81,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "月次の予算カードで改定予算が未入力なら当初予算を使い、両方が未入力なら0を表示したい。改定予算が明示的に0の場合もその値を優先する。DAXでどの順に評価する？",
        "choices": [
          "当初予算、改定予算、0の順にCOALESCE",
          "改定予算、当初予算、0の順にCOALESCE",
          "改定予算と当初予算の最大値",
          "改定予算と当初予算の合計"
        ],
        "correct": 1,
        "reasons": [
          "両方に値があると当初予算が優先されます。",
          "最初の空白でない値を返すので、改定予算の0も維持し、両方空白のときだけ末尾の0を使えます。",
          "減額時に古い高い金額を採用してしまいます。",
          "両方に金額があると二重に計上します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/coalesce-function-dax"
      },
      {
        "number": 82,
        "category": "データの準備",
        "prompt": "Fabric Warehouseで、確定した受注だけを複数の集計ツールから同じ表のように参照したい。データを複製せず、共通のSELECT定義に名前を付けて公開する方法は？",
        "choices": [
          "確定分を別表へ日次コピーする",
          "各ツールに条件を個別に書く",
          "抽出時点のCSVを共有する",
          "ビューを作成する"
        ],
        "correct": 3,
        "reasons": [
          "複製が生じ、次回更新までの遅れも出ます。",
          "一つの定義として管理できません。",
          "元データの更新が反映されない複製です。",
          "クエリの定義を保存し、利用側は表と同様に参照できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sql/t-sql/statements/create-view-transact-sql"
      },
      {
        "number": 83,
        "category": "データの準備",
        "prompt": "取込用の文字列列には「120」「未定」「45」があります。WarehouseのSQLでTRY_CONVERTを使い整数に変換した際、「未定」の行はどうなる？",
        "choices": [
          "変換結果がNULLになる",
          "自動で0になる",
          "行ごと消える",
          "必ずクエリ全体が失敗する"
        ],
        "correct": 0,
        "reasons": [
          "文字列から整数への変換自体は許可されますが、この値は整数にできません。",
          "NULLを0に置き換える処理は別途必要です。",
          "変換だけでは行を削除しません。",
          "許可された型間での値の変換失敗はNULLになります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sql/t-sql/functions/try-convert-transact-sql"
      },
      {
        "number": 84,
        "category": "データの準備",
        "prompt": "機器Aの測定値が時刻順に12、18、15、機器Bは40です。SQLで機器ごとに区切り、時刻順にLAGで一つ前の測定値を取得します。既定値を指定しない場合、Bの最初の行の結果は？",
        "choices": [
          "15",
          "40",
          "NULL",
          "0"
        ],
        "correct": 2,
        "reasons": [
          "機器Aの最後の値は区画が違います。",
          "現在行の値です。",
          "機器Bの区画には前の行がありません。",
          "前の行がないときの値に0は指定していません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sql/t-sql/functions/lag-transact-sql"
      },
      {
        "number": 85,
        "category": "データの準備",
        "prompt": "アンケートの評価列は5、NULL、5、3の4行です。SQLのCOUNT(*)とCOUNT(評価)の結果をこの順で選ぶと？",
        "choices": [
          "4と2",
          "3と3",
          "4と3",
          "4と4"
        ],
        "correct": 2,
        "reasons": [
          "重複した5を除外する指定はありません。",
          "COUNT(*)は評価がNULLの行も含みます。",
          "前者は全行、後者は評価がNULLでない行を数えます。",
          "列を指定したCOUNTはNULLを数えません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sql/t-sql/functions/count-transact-sql"
      },
      {
        "number": 86,
        "category": "データの準備",
        "prompt": "KQLで1行に商品名の配列が3要素、数量の配列が2要素あります。一つのmv-expandで両列を同時に展開したとき、3番目の商品に対応する数量は？",
        "choices": [
          "null",
          "2番目の数量",
          "0",
          "3番目の商品は出力されない"
        ],
        "correct": 0,
        "reasons": [
          "並行して展開するため、短い配列で足りない位置はnullになります。",
          "最後の値を繰り返す動作ではありません。",
          "不足分を数値の0に補う指定はありません。",
          "長い方の要素数まで行が作られます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/mv-expand-operator"
      },
      {
        "number": 87,
        "category": "データの準備",
        "prompt": "KQLで2つのログ表をunionのkind=innerで縦にまとめます。列は一方が時刻と店舗、他方が時刻と端末で、時刻の型は同じです。残る列は？",
        "choices": [
          "時刻と店舗と端末",
          "時刻だけ",
          "店舗と端末だけ",
          "時刻が2列"
        ],
        "correct": 1,
        "reasons": [
          "全列を残すのはouterです。",
          "入力すべてに共通する列だけを返します。",
          "共通でない列は残りません。",
          "同じ名前と型の列は一つにまとまります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/union-operator"
      },
      {
        "number": 88,
        "category": "データの準備",
        "prompt": "DAXのTOPNで売上の上位2店舗を抽出します。売上は100、90、90、70万円。降順の売上だけで判定し、同点を分ける条件はありません。何店舗返る？",
        "choices": [
          "2店舗",
          "1店舗",
          "4店舗",
          "3店舗"
        ],
        "correct": 3,
        "reasons": [
          "同点を分ける条件がないため必ず2店舗にはなりません。",
          "2位の同点をまとめて除外する機能ではありません。",
          "70万円は境界の90万円に届きません。",
          "2位と同額の店舗もすべて含まれます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/topn-function-dax"
      },
      {
        "number": 89,
        "category": "データの準備",
        "prompt": "KQLで測定値が基準以上の行だけを残します。値が欠けたreal型のnullの行に対し、測定値が10以上というwhere条件だけを指定すると？",
        "choices": [
          "その行は残らない",
          "10に置換されて残る",
          "直前の値で判定する",
          "すべての行の処理が止まる"
        ],
        "correct": 0,
        "reasons": [
          "比較の結果が真になる行だけが残ります。",
          "whereは値を補いません。",
          "前の行を参照する指定はありません。",
          "nullを含む列でも行ごとの判定はできます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/kusto/query/where-operator"
      },
      {
        "number": 90,
        "category": "データの準備",
        "prompt": "SQLで支店と商品ごとの売上に加え、支店ごとの小計と全体の総計だけを一度に求めたい。商品だけの小計は不要。どのグループ化が合う？",
        "choices": [
          "商品、支店の順にROLLUP",
          "支店、商品の順にROLLUP",
          "支店と商品のCUBE",
          "通常の支店と商品のGROUP BYだけ"
        ],
        "correct": 1,
        "reasons": [
          "中間の小計が商品ごとになります。",
          "支店と商品の組、支店単独、全体の順で集計できます。",
          "商品だけの小計も含みます。",
          "小計や総計は追加されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/sql/t-sql/queries/select-group-by-transact-sql"
      },
      {
        "number": 91,
        "category": "分析ソリューションの保守",
        "prompt": "対応する容量で、外部のモデル管理ツールからXMLA経由でメジャーを更新する。テナントの許可と利用者の編集権限は確認済み。容量のXMLAエンドポイントが読み取り専用なら何が必要？",
        "choices": [
          "読み取り専用のまま更新頻度を上げる",
          "レポートをお気に入りにする",
          "モデルの説明文を長くする",
          "読み取りと書き込みを有効にする"
        ],
        "correct": 3,
        "reasons": [
          "データ更新の頻度ではモデルの編集可否は変わりません。",
          "表示の利便性だけが変わります。",
          "接続の動作モードは変更されません。",
          "定義の変更には容量側でも書き込みを許可する必要があります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-connect-tools"
      },
      {
        "number": 92,
        "category": "分析ソリューションの保守",
        "prompt": "配置先でのみ修正したレポートがあり、配置元とペアになっています。配置パイプラインで差異が表示された。この項目を通常どおり配置元から再配置する前に何を考慮すべき？",
        "choices": [
          "新しい日時の方が自動的に残る",
          "両方の変更は自動で統合される",
          "配置先だけの修正を保全してから差分を整理する",
          "配置先の変更が配置元に自動で戻る"
        ],
        "correct": 2,
        "reasons": [
          "日時で配置の方向は決まりません。",
          "差分表示は自動統合を保証しません。",
          "再配置では配置元の内容が配置先の対応項目を上書きします。",
          "指定した配置方向と逆です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/compare-pipeline-content"
      },
      {
        "number": 93,
        "category": "分析ソリューションの保守",
        "prompt": "既存のFabricワークスペースで、あるレポートがどのモデルを参照し、その上流でどの項目につながるかを図でたどりたい。どの表示が適切？",
        "choices": [
          "容量の利用状況",
          "レポートの閲覧回数",
          "ワークスペースのアクセス一覧",
          "系列ビュー"
        ],
        "correct": 3,
        "reasons": [
          "リソース消費の確認が中心です。",
          "利用頻度だけではデータの流れは分かりません。",
          "利用者と役割を確認する表示です。",
          "項目同士の依存関係を線でたどれます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/governance/lineage"
      },
      {
        "number": 94,
        "category": "分析ソリューションの保守",
        "prompt": "Warehouseで電話番号を扱う。参照を許された担当者のうち、マスク解除権限を持たない人には末尾だけを残して表示したい。保存値を変えず、通常の問い合わせ結果の表示を調整する機能は？",
        "choices": [
          "行レベルセキュリティ",
          "列の読み取り権限を取り除く",
          "動的データマスクの部分マスク",
          "保存前に番号を削る"
        ],
        "correct": 2,
        "reasons": [
          "対象の行全体を絞る仕組みです。",
          "末尾も含め列を読み取れなくなります。",
          "元の値を保持し、返す値の一部分を隠せます。機密データへのアクセス制御は別途必要です。",
          "元の値を残せません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/data-warehouse/dynamic-data-masking"
      },
      {
        "number": 95,
        "category": "分析ソリューションの保守",
        "prompt": "Git連携したワークスペースで同一項目が、前回同期以降にブランチとワークスペースの両方で編集された。両方の変更を残すには最初にどう扱う？",
        "choices": [
          "ワークスペース版だけを無条件に採用する",
          "競合として双方の差分を確認し、変更を保全して統合方針を決める",
          "ブランチ版だけで上書きする",
          "変更日時だけで新しい方を採用する"
        ],
        "correct": 1,
        "reasons": [
          "ブランチ側だけの編集を失うおそれがあります。",
          "片方の版だけを採用すると独自の編集を失う可能性があります。",
          "ワークスペース側だけの編集が消えるおそれがあります。",
          "新しい版に両方の修正が含まれる保証はありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/fabric/cicd/git-integration/git-integration-process"
      },
      {
        "number": 96,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "モデルにリレーションシップのない販促対象商品リストがある。このリストで選ばれた商品コードを、特定のメジャーの計算中だけ商品表のコード列へのフィルターにしたい。使うDAX関数は？",
        "choices": [
          "TREATAS",
          "USERELATIONSHIP",
          "REMOVEFILTERS",
          "COUNTROWS"
        ],
        "correct": 0,
        "reasons": [
          "テーブル式の値を別の列へのフィルターとして適用できます。",
          "既存のリレーションシップが必要です。",
          "指定したフィルターを解除します。",
          "行数を返すだけで別表に選択を適用しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/treatas-function-dax"
      },
      {
        "number": 97,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "支店別の表で、スライサーは東店と西店を選択中です。東店の行でも西店の行でも、分母には選択した2店舗の合計を使いたい。支店名列にどの関数を適用する？",
        "choices": [
          "ALL",
          "VALUES",
          "ALLSELECTED",
          "SELECTEDVALUE"
        ],
        "correct": 2,
        "reasons": [
          "同じ列のスライサーの絞り込みも外れます。",
          "現在行で見える店舗に限定されます。",
          "表の行による絞り込みを外し、外側で選択された店舗の範囲を保持できます。",
          "現在行の単一の値を取り出すだけです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/allselected-function-dax"
      },
      {
        "number": 98,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "顧客表から注文表へ有効な一対多の関係があります。顧客表の計算列で現在の顧客に対応する注文行の集合を取得し、後で件数を数えたい。どの関数で集合を取得する？",
        "choices": [
          "RELATED",
          "RELATEDTABLE",
          "COUNTROWS",
          "MAX"
        ],
        "correct": 1,
        "reasons": [
          "関連先の一つの値を取得する関数です。",
          "現在の顧客に関連した複数の注文行を表として返します。",
          "行数を返すので行の集合は残りません。",
          "最大値だけを返します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/relatedtable-function-dax"
      },
      {
        "number": 99,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "連続した日付テーブルで2025年4月10日から12日が選択中です。DAXのDATEADDに日付列とマイナス1、単位にMONTHを指定すると返る日付は？",
        "choices": [
          "2025年3月10日から12日",
          "2025年3月の全日",
          "2025年4月9日から11日",
          "2025年5月10日から12日"
        ],
        "correct": 0,
        "reasons": [
          "選択した日付の集合を1か月前に移します。",
          "月全体を指定したわけではありません。",
          "1日前に移した場合の範囲です。",
          "移動の方向が逆です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/dateadd-function-dax"
      },
      {
        "number": 100,
        "category": "セマンティックモデルの実装と管理",
        "prompt": "通常の一対多の関係で、商品表のコードはAとBだけです。売上表にはAとBのほか未登録のCがあります。フィルターなしで商品表のコード列をVALUESで取得すると、参照整合性の不一致によって追加される値は？",
        "choices": [
          "C",
          "数値の0",
          "Aの重複",
          "空白"
        ],
        "correct": 3,
        "reasons": [
          "売上側のコードが商品表にそのまま追加されるわけではありません。",
          "空白を数値に置き換える指定はありません。",
          "VALUESは同じ列値を重複して返しません。",
          "関連先がない行に対応する空白のメンバーが現れます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/values-function-dax"
      }
    ]
  }
};
