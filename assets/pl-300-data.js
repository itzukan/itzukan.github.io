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
      },
      {
        "number": 21,
        "category": "データのモデル化",
        "prompt": "1月始まりの暦年で、1月売上10万円、2月20万円、3月15万円です。日付テーブルと売上表は正しく関連付けられています。3月末時点でTOTALYTDを使った年初来の売上合計はいくらですか？",
        "choices": [
          "15万円",
          "35万円",
          "45万円",
          "20万円"
        ],
        "correct": 2,
        "reasons": [
          "3月単月の売上です。",
          "2月と3月だけの合計です。",
          "年初から3月末までの10＋20＋15＝45万円です。",
          "2月単月の売上です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/totalytd-function-dax"
      },
      {
        "number": 22,
        "category": "データのモデル化",
        "prompt": "2026年5月全体を選択しています。前年同月の売上を計算するため、日付列にSAMEPERIODLASTYEARを使うと、どの期間の日付が返りますか？",
        "choices": [
          "2025年5月",
          "2026年4月",
          "2025年1月から5月",
          "2025年の1年間"
        ],
        "correct": 0,
        "reasons": [
          "選択中の期間を1年前に移します。",
          "これは前月です。",
          "年初からの累計期間ではありません。",
          "選択期間が1か月なので前年全体には広がりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax"
      },
      {
        "number": 23,
        "category": "データの準備",
        "prompt": "毎月同じ列構成の売上CSVを専用フォルダーに追加します。翌月のファイルも更新時に自動で集計対象にするには？",
        "choices": [
          "今月のクエリ名を「全月」にする",
          "今月のCSVだけを指定して読み込む",
          "当月分を手入力で表にする",
          "フォルダーに接続してファイルを結合する"
        ],
        "correct": 3,
        "reasons": [
          "名前を変えても接続先は変わりません。",
          "個別ファイルの指定では新しいファイルは増えません。",
          "手入力の表はファイルの追加と連動しません。",
          "同じ構成のファイルを共通の変換で取り込めます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/connectors/folder"
      },
      {
        "number": 24,
        "category": "データの準備",
        "prompt": "店舗ごとの先頭行にだけ店舗名があり、次の店舗名が現れるまで下の行はnullです。現在の行順で各明細に正しい店舗名を入れる操作は？",
        "choices": [
          "店舗名列を上方向にフィルする",
          "店舗名列を下方向にフィルする",
          "nullの行をすべて削除する",
          "すべてのnullを最初の店舗名で置換する"
        ],
        "correct": 1,
        "reasons": [
          "次の店舗の名前が前の明細に入ってしまいます。",
          "直前の店舗名が次の値の手前まで入ります。",
          "必要な明細も消えてしまいます。",
          "2店舗目以降の明細にも最初の店舗名が入ります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/fill-values-column"
      },
      {
        "number": 25,
        "category": "データの準備",
        "prompt": "商品コード「関東-東京-012」を「関東」と「東京-012」の2列に分けます。地域名の長さは一定ではありません。どの位置で分割しますか？",
        "choices": [
          "一番左のハイフンだけ",
          "一番右のハイフンだけ",
          "すべてのハイフン",
          "常に先頭2文字の直後"
        ],
        "correct": 0,
        "reasons": [
          "最初の区切りで分けるので残りのハイフンは保たれます。",
          "「関東-東京」と「012」になります。",
          "この例では3列になります。",
          "地域名が3文字以上の場合に対応できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/split-columns-delimiter"
      },
      {
        "number": 26,
        "category": "データの準備",
        "prompt": "複数のPower Queryクエリで集計開始日をまとめて変更したい。各クエリの条件を毎月個別に直さずに済む設計は？",
        "choices": [
          "クエリの説明文に日付を書く",
          "各クエリに同じ日付を直接入力する",
          "日付型の共通パラメーターを作って各条件から参照する",
          "日付列の表示形式を変える"
        ],
        "correct": 2,
        "reasons": [
          "説明文は抽出条件になりません。",
          "変更が必要な箇所は複数残ります。",
          "参照先の値を一度変えれば各クエリに反映できます。",
          "見え方だけでは対象期間は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/power-query-query-parameters"
      },
      {
        "number": 27,
        "category": "データの準備",
        "prompt": "数量列を整数に変換すると一部の行がエラーになります。調査用に複製したクエリで、変換に失敗した行だけを一覧にする操作は？",
        "choices": [
          "数量列でエラーを削除する",
          "数量列でエラーの保持を選ぶ",
          "エラーを0に置き換える",
          "空白行を削除する"
        ],
        "correct": 1,
        "reasons": [
          "見たい行を取り除いてしまいます。",
          "エラーを含む行だけを残して他の列の情報も調査できます。",
          "エラーと本来の0が区別できなくなります。",
          "型変換の失敗は空白行とは限りません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/dealing-with-errors"
      },
      {
        "number": 28,
        "category": "データのモデル化",
        "prompt": "受注明細の顧客IDが順にA、A、B、C、Bです。空白はありません。DAXで顧客ID列にDISTINCTCOUNTを使った結果は？",
        "choices": [
          "1",
          "5",
          "2",
          "3"
        ],
        "correct": 3,
        "reasons": [
          "1は一度だけ登場したIDの種類数です。",
          "これは明細の行数です。",
          "2は複数回登場したIDの種類数です。",
          "異なるIDはA、B、Cの3種類です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/distinctcount-function-dax"
      },
      {
        "number": 29,
        "category": "データのモデル化",
        "prompt": "売上表に単価100円で2個、単価300円で1個の2行があります。SUMXで各行の単価と数量を掛けてから合計すると？",
        "choices": [
          "400円",
          "1,200円",
          "500円",
          "300円"
        ],
        "correct": 2,
        "reasons": [
          "単価だけを足した値です。",
          "単価合計と数量合計を掛けると別の行の組み合わせも含みます。",
          "100×2＋300×1で500円です。",
          "2行目だけの売上です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/sumx-function-dax"
      },
      {
        "number": 30,
        "category": "データの可視化と分析",
        "prompt": "横軸の月名が「1月、10月、11月…」と文字順に並びます。月名の表示を保ち、1月から12月の順にするには？",
        "choices": [
          "月名列の並べ替え基準に対応する月番号列を指定する",
          "月名を文字の降順にする",
          "月別売上の多い順にする",
          "月名を非表示にする"
        ],
        "correct": 0,
        "reasons": [
          "各月名に対応する1〜12の数値で順序を指定できます。",
          "文字順を逆にしても暦順にはなりません。",
          "売上が変わると月の順序も変わります。",
          "月名を表示する要件を満たせません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-sort-by-column"
      },
      {
        "number": 31,
        "category": "データの可視化と分析",
        "prompt": "50店舗について、広告費が高いほど来店者数も多い傾向があるか、店舗ごとのばらつきと一緒に見たい。適切な図は？",
        "choices": [
          "店舗名だけを並べた一覧",
          "広告費合計のカード",
          "来店者数の構成比だけを示す円グラフ",
          "横軸を広告費、縦軸を来店者数にして各店舗を点で表す散布図"
        ],
        "correct": 3,
        "reasons": [
          "数値の情報がありません。",
          "総額だけでは店舗間の違いが分かりません。",
          "広告費との関係を比較できません。",
          "2つの数値の関係と傾向から外れた店舗を確認できます。因果関係までは断定できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-scatter"
      },
      {
        "number": 32,
        "category": "データの可視化と分析",
        "prompt": "期首残高から入金と出金を順に加減して期末残高に至る過程を、途中の累計が分かる形で示したい。どの図が向いていますか？",
        "choices": [
          "期末残高のカード",
          "ウォーターフォール図",
          "入金元別の円グラフ",
          "取引件数の地図"
        ],
        "correct": 1,
        "reasons": [
          "最終値だけで途中の増減が分かりません。",
          "各項目が残高を増減させる様子を累計で追えます。",
          "入金の内訳だけでは出金が見えません。",
          "場所や件数から残高の変化は分かりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-waterfall-charts"
      },
      {
        "number": 33,
        "category": "データの可視化と分析",
        "prompt": "スクリーンリーダーを使う人がグラフの要点を把握できるようにしたい。グラフに設定する内容として最も適切なのは？",
        "choices": [
          "指標と重要な傾向を簡潔に説明する代替テキスト",
          "棒の色を濃くするだけ",
          "グラフの枠を太くするだけ",
          "データ点の記号を大きくするだけ"
        ],
        "correct": 0,
        "reasons": [
          "画面を読み上げる際にグラフの意味を伝えられます。",
          "配色だけでは内容の読み上げを補えません。",
          "枠線では数値の傾向が伝わりません。",
          "記号のサイズだけでは何を示す図か説明できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports"
      },
      {
        "number": 34,
        "category": "データの可視化と分析",
        "prompt": "フィルターを変えるとレポートの表示が遅くなります。どのグラフのクエリや描画に時間がかかるか、まず何で計測しますか？",
        "choices": [
          "選択ウィンドウ",
          "パフォーマンスアナライザー",
          "ブックマーク一覧",
          "モバイルレイアウト"
        ],
        "correct": 1,
        "reasons": [
          "要素の表示や重なり順を管理します。",
          "操作を記録して視覚化ごとの処理時間を比較できます。",
          "保存した表示状態の一覧です。",
          "スマホ向けの配置を調整する機能です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/performance-analyzer"
      },
      {
        "number": 35,
        "category": "データの可視化と分析",
        "prompt": "売上を地域別に分けた後、ある地域は商品別、別の地域は販売経路別に掘り下げたい。枝ごとに別の分析軸を選べる図は？",
        "choices": [
          "固定の目標線",
          "単一のKPIカード",
          "分解ツリー",
          "期間選択のスライサー"
        ],
        "correct": 2,
        "reasons": [
          "比較の基準で、内訳の探索はできません。",
          "1つの指標の表示だけでは枝分かれしません。",
          "売上を複数の切り口で分け、枝ごとに別の軸を選べます。",
          "期間を絞るだけで内訳を階層化しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-decomposition-tree"
      },
      {
        "number": 36,
        "category": "Power BIの管理と保護",
        "prompt": "取り込みモードのセマンティックモデルに毎朝のデータ更新を設定しました。昨日の更新が失敗した理由と時刻を確認するには？",
        "choices": [
          "ダッシュボードの名前を確認する",
          "次回の予定時刻だけを見る",
          "レポートのページ数を数える",
          "対象モデルの更新履歴を開き、失敗した回の詳細を見る"
        ],
        "correct": 3,
        "reasons": [
          "名前から失敗の理由は判断できません。",
          "予定だけでは前回の実行結果は分かりません。",
          "ページ数は更新の記録ではありません。",
          "更新ごとの状態や時刻、エラーの詳細を確認できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh"
      },
      {
        "number": 37,
        "category": "Power BIの管理と保護",
        "prompt": "共有セマンティックモデルを読む権限がある担当者が、そのモデルを基に新しいレポートを作ります。元のモデルの編集は不要です。追加する権限は？",
        "choices": [
          "ビルド（Build）",
          "モデルへの書き込み（Write）",
          "ワークスペース管理者",
          "閲覧のままで追加なし"
        ],
        "correct": 0,
        "reasons": [
          "既存モデルを利用して新しいレポートを作成できます。",
          "元のモデルを変更する権限まで与える必要はありません。",
          "ワークスペース全体の管理は過剰です。",
          "既存レポートの閲覧だけでは新規作成に必要な権限を満たしません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions"
      },
      {
        "number": 38,
        "category": "Power BIの管理と保護",
        "prompt": "同じワークスペース内で、データソースからセマンティックモデルを経てレポートにつながる依存関係を図で確認したい。どこを開きますか？",
        "choices": [
          "メンバーの一覧",
          "更新スケジュール",
          "データリネージ（Lineage view）",
          "レポートのテーマ一覧"
        ],
        "correct": 2,
        "reasons": [
          "利用者の情報で、データの依存関係は示しません。",
          "いつ更新するかを管理する画面です。",
          "項目間の上流と下流のつながりを視覚的に確認できます。",
          "配色や書式を管理する一覧です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-data-lineage"
      },
      {
        "number": 39,
        "category": "データのモデル化",
        "prompt": "売上表の複数の明細から、商品台帳の1商品へ有効な多対一の関係があります。売上表の計算列で、各行に対応する台帳の商品名を取得するDAX関数は？",
        "choices": [
          "COUNTROWS",
          "RELATED",
          "SUMX",
          "DISTINCTCOUNT"
        ],
        "correct": 1,
        "reasons": [
          "表の行数を返します。",
          "現在の明細から関係をたどって、対応する1件の値を取得します。",
          "各行の計算結果を合計します。",
          "異なる値の個数を数えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/related-function-dax"
      },
      {
        "number": 40,
        "category": "データの可視化と分析",
        "prompt": "PCでは横に並べたグラフを、スマホの縦画面では重要な順に上から並べたい。PC用の配置を保って同じレポートで対応するには？",
        "choices": [
          "データの更新頻度を上げる",
          "元の表を並べ替える",
          "PC用ページの全グラフを縮小する",
          "モバイルレイアウトで配置する"
        ],
        "correct": 3,
        "reasons": [
          "データの鮮度を変えても配置は変わりません。",
          "データの並びとグラフの配置は別です。",
          "PC用の表示も変わり、スマホでの順序も指定できません。",
          "同じページの視覚化をスマホ向けに並べ直せます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-create-mobile-optimized-report-mobile-layout-view"
      }
    ]
  }
};
