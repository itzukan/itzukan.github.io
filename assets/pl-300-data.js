window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "データの準備",
        "prompt": "Power Queryで、列名が同じ東京店の売上100行と大阪店の売上80行をまとめます。同じ内容の取引も残して180行にする操作は？",
        "choices": [
          "クエリのマージ",
          "クエリの追加",
          "重複の削除",
          "店舗別のグループ化と合計"
        ],
        "correct": 1,
        "reasons": [
          "キーを照合して関連付ける処理です。",
          "2つの表の行を縦につなぎ、100＋80で180行になります。",
          "同じ内容の行が失われる可能性があります。",
          "集計すると個別の取引を保持できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/append-queries"
      },
      {
        "number": 2,
        "category": "データの準備",
        "prompt": "売上表の右側に、商品台帳から商品名を付けます。台帳の商品コードは一意です。未登録の商品も売上行を残すには、売上表を左にして商品コードでどの結合を使いますか？",
        "choices": [
          "内部結合",
          "左反結合",
          "右外部結合",
          "左外部結合"
        ],
        "correct": 3,
        "reasons": [
          "台帳に一致しない売上行が除かれます。",
          "一致しない売上だけが残ります。",
          "右の台帳が基準になるため未登録の売上を保持できません。",
          "売上表の全行が残り、台帳の列を展開すると未登録の商品名はnullになります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/merge-queries-overview"
      },
      {
        "number": 3,
        "category": "データの準備",
        "prompt": "店舗名の右に「4月」「5月」「6月」と売上の列が並んでいます。店舗名を残し、月と売上額の2列に縦展開するには？",
        "choices": [
          "3か月分の列を文字列として結合",
          "月の列の削除",
          "月の列のピボット解除",
          "店舗名で並べ替え"
        ],
        "correct": 2,
        "reasons": [
          "ひとつの文字列になり、月別の行にはなりません。",
          "売上の値まで失われます。",
          "列名を月、セルの値を売上額として行に展開できます。",
          "行の順序だけが変わります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/unpivot-column"
      },
      {
        "number": 4,
        "category": "データの準備",
        "prompt": "CSVの会員番号「0012」が、Power Queryの型変更のステップで12になります。元データの桁をそのまま残すには？",
        "choices": [
          "最初の型変更で会員番号をテキストにする",
          "12になった後でテキストに変えるだけ",
          "小数点以下を2桁にする",
          "整数のまま昇順にする"
        ],
        "correct": 0,
        "reasons": [
          "数値化する前に文字として扱えば先頭のゼロを残せます。",
          "失ったゼロは変換だけでは復元されません。",
          "小数点以下の表示では先頭の桁を保てません。",
          "並べ替えでは値は戻りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/data-types"
      },
      {
        "number": 5,
        "category": "データの準備",
        "prompt": "注文ごとに1行ある表を、読み込み前に店舗ごとに1行にまとめたい。求める値は店舗別の売上総額です。どの操作が適切ですか？",
        "choices": [
          "店舗でグループ化し、売上額の最大値を取る",
          "店舗ごとに最初の行だけ残す",
          "店舗でグループ化し、行数を数える",
          "店舗でグループ化し、売上額を合計する"
        ],
        "correct": 3,
        "reasons": [
          "最大の1件だけを示します。",
          "2件目以降の売上が抜けます。",
          "得られるのは注文数です。",
          "同じ店舗の注文金額を足し合わせます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/group-by"
      },
      {
        "number": 6,
        "category": "データの準備",
        "prompt": "5万行の表で、Power Queryの列の品質はエラー0%です。先頭1,000行だけを調べる設定のままです。残りの行も含む品質を確認するには？",
        "choices": [
          "先頭1,000行だけ残す",
          "列のプロファイリングの対象をデータセット全体に変える",
          "列の表示幅を広げる",
          "先頭の数行を手作業で再確認する"
        ],
        "correct": 1,
        "reasons": [
          "未確認の行を捨ててしまいます。",
          "全行を対象に品質を確認できます。",
          "見える文字数と対象行数は別です。",
          "後半の行に問題があっても分かりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/data-profiling-tools"
      },
      {
        "number": 7,
        "category": "データのモデル化",
        "prompt": "売上明細を商品分類で絞り込むスタースキーマを設計します。各商品は1つの分類に属します。分類名の自然な置き場所は？",
        "choices": [
          "商品ディメンション",
          "売上金額のメジャー",
          "日付ディメンション",
          "店舗ディメンション"
        ],
        "correct": 0,
        "reasons": [
          "分類は商品を説明し、絞り込みに使う属性です。",
          "金額の計算結果に商品属性は格納しません。",
          "日付表には年月などの属性を置きます。",
          "店舗の属性と商品の分類は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
      },
      {
        "number": 8,
        "category": "データのモデル化",
        "prompt": "顧客台帳では顧客IDが一意で、注文表には同じ顧客IDが何度も出ます。顧客台帳から注文表への関係は？",
        "choices": [
          "多対一",
          "一対一",
          "一対多",
          "多対多"
        ],
        "correct": 2,
        "reasons": [
          "台帳側を多とする向きは逆です。",
          "注文側に同じIDが複数あります。",
          "1人に複数注文が対応します。",
          "台帳側には重複がありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand"
      },
      {
        "number": 9,
        "category": "データのモデル化",
        "prompt": "レポートの地域や月の選択に応じて、売上合計をその場で再計算したい。合計の計算式をモデル内で共有するには？",
        "choices": [
          "全社合計を記したテキストボックス",
          "更新時に全社合計を固定した列",
          "売上を合計するメジャー",
          "金額の表示単位の変更"
        ],
        "correct": 2,
        "reasons": [
          "固定の文字は選択と連動しません。",
          "更新時の固定値は閲覧中の選択に応じて再計算されません。",
          "メジャーは現在のフィルターに応じて計算されます。",
          "表示形式は集計式を定義しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures"
      },
      {
        "number": 10,
        "category": "データのモデル化",
        "prompt": "成約率を求めるDAX式は DIVIDE([成約数], [相談数], 0) です。相談数が0の月はどう表示されますか？",
        "choices": [
          "必ずエラーになる",
          "空白",
          "1",
          "0"
        ],
        "correct": 3,
        "reasons": [
          "DIVIDEでゼロ除算時の結果を指定しています。",
          "代替値を省略した場合の既定は空白です。",
          "この式の代替値は1ではありません。",
          "分母が0のときは第3引数の0を返します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/divide-function-dax"
      },
      {
        "number": 11,
        "category": "データのモデル化",
        "prompt": "既存の売上メジャーを使い、現在の年月の絞り込みを残して、販売経路だけを「店舗」に指定して計算したい。フィルター条件を変更して評価するDAX関数は？",
        "choices": [
          "CALCULATE",
          "COUNTROWS",
          "DIVIDE",
          "FORMAT"
        ],
        "correct": 0,
        "reasons": [
          "販売経路の条件を指定した状態で売上メジャーを評価できます。",
          "表の行数を数えます。",
          "割り算を行います。",
          "表示用の文字列に変換します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/calculate-function-dax"
      },
      {
        "number": 12,
        "category": "データの可視化と分析",
        "prompt": "閲覧者がレポート上で支店名を選び、同じページの複数のグラフをその支店に絞りたい。ページに何を置きますか？",
        "choices": [
          "支店名を記したタイトル",
          "支店名のスライサー",
          "固定の平均線",
          "支店数のカード"
        ],
        "correct": 1,
        "reasons": [
          "見出しだけでは支店を選択できません。",
          "閲覧者が選択してほかのグラフを絞れます。",
          "比較用の線で、支店の選択機能はありません。",
          "支店数を表示するだけでは選択できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers"
      },
      {
        "number": 13,
        "category": "データの可視化と分析",
        "prompt": "売上グラフで選んだ店舗の条件を引き継ぎ、別の詳細ページでその店の注文一覧を見たい。どの機能を使いますか？",
        "choices": [
          "フォーカスモード",
          "同じグラフで階層を下げるドリルダウン",
          "値の降順での並べ替え",
          "ドリルスルー"
        ],
        "correct": 3,
        "reasons": [
          "対象のグラフを拡大する機能です。",
          "同じグラフ内の階層を変える操作です。",
          "表示順だけが変わります。",
          "選んだ店舗で絞り込んだ詳細ページに移れます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-drillthrough"
      },
      {
        "number": 14,
        "category": "データの可視化と分析",
        "prompt": "いくつかのスライサーを操作した後、ボタンひとつで作成者が用意した期初の選択状態に戻したい。何をボタンに関連付けますか？",
        "choices": [
          "データの状態を含めて保存したレポートのブックマーク",
          "ページの背景画像",
          "データの状態を除いたブックマーク",
          "現在のグラフの代替テキスト"
        ],
        "correct": 0,
        "reasons": [
          "記録したスライサーの選択を復元できます。",
          "画像に選択状態は記録されません。",
          "スライサーの選択が復元対象から外れます。",
          "代替テキストはグラフの内容を言葉で伝えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-bookmarks"
      },
      {
        "number": 15,
        "category": "データの可視化と分析",
        "prompt": "折れ線グラフの点にマウスを置いたときだけ、その月のカテゴリ別内訳を小さなグラフで見せたい。何を使いますか？",
        "choices": [
          "ページの切り替えボタン",
          "常に表示する凡例",
          "レポートページのツールヒント",
          "軸ラベルの変更"
        ],
        "correct": 2,
        "reasons": [
          "クリックしてページを移動する操作になります。",
          "凡例は系列を識別する表示です。",
          "対象のデータ点に対応した別のグラフを一時表示できます。",
          "軸の表示だけでは内訳グラフを出せません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-tooltips"
      },
      {
        "number": 16,
        "category": "データの可視化と分析",
        "prompt": "地域の棒グラフをクリックすると、商品別グラフと全国合計カードの両方が変わります。全国合計カードだけ、この棒グラフの選択から外すには？",
        "choices": [
          "商品別グラフの相互作用だけを「なし」にする",
          "棒グラフを選び、相互作用の編集でカードを「なし」にする",
          "棒グラフの並び順を変える",
          "全国合計カードを複製するだけ"
        ],
        "correct": 1,
        "reasons": [
          "止める対象が逆です。",
          "操作元からカードへの影響だけを止められます。",
          "並び順は選択の伝わり方を変更しません。",
          "複製だけでは相互作用を指定できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions"
      },
      {
        "number": 17,
        "category": "Power BIの管理と保護",
        "prompt": "Power BIサービスから直接接続できない社内ネットワークのデータベースを使っています。社内のデータを定期的に取り込むため、接続を仲介するものは？",
        "choices": [
          "オンプレミスデータゲートウェイ",
          "レポートのブックマーク",
          "ダッシュボードのタイル",
          "レポートのスライサー"
        ],
        "correct": 0,
        "reasons": [
          "社内のデータソースとサービスの接続を仲介します。",
          "表示状態を記録します。",
          "情報をダッシュボードに表示します。",
          "読み込んだデータの表示を絞ります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-onprem"
      },
      {
        "number": 18,
        "category": "Power BIの管理と保護",
        "prompt": "支店ごとの閲覧担当者に同じレポートを配ります。閲覧者が自分の支店の売上行だけを取得できるよう、モデル側で制限する仕組みは？",
        "choices": [
          "支店順での並べ替え",
          "初期表示のスライサー",
          "支店名列の非表示",
          "行レベルセキュリティ（RLS）"
        ],
        "correct": 3,
        "reasons": [
          "順序を変えても取得できる行は変わりません。",
          "初期表示は閲覧権限の制限ではありません。",
          "列を隠しても行のアクセス制限にはなりません。",
          "ロールの条件に基づいて閲覧できる行を制限します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-rls"
      },
      {
        "number": 19,
        "category": "Power BIの管理と保護",
        "prompt": "ワークスペース内のレポートを閲覧するだけの担当者に、編集を許可せず最小限の標準ワークスペースロールを付けたい。どれを選びますか？",
        "choices": [
          "共同作成者（Contributor）",
          "閲覧者（Viewer）",
          "メンバー（Member）",
          "管理者（Admin）"
        ],
        "correct": 1,
        "reasons": [
          "コンテンツを作成・編集できます。",
          "レポートを閲覧でき、編集権限は含みません。",
          "配布や管理に関する権限も含みます。",
          "ワークスペース全体の管理まで可能です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces"
      },
      {
        "number": 20,
        "category": "Power BIの管理と保護",
        "prompt": "同じワークスペースで作った複数のレポートをまとめて配布し、営業部と経理部でアプリ上に表示するレポートの組み合わせを分けたい。何を使いますか？",
        "choices": [
          "単一グラフの色分け",
          "全員共通のページタイトル",
          "Power BIアプリの対象ユーザー（オーディエンス）",
          "更新スケジュールの変更"
        ],
        "correct": 2,
        "reasons": [
          "色分けではレポートの一覧は変わりません。",
          "見出しは配布内容を分けません。",
          "対象ユーザーごとにアプリに含めるコンテンツを選べます。",
          "データ更新の時刻と配布先は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps"
      }
    ]
  }
};
