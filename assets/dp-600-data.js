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
      }
    ]
  }
};
