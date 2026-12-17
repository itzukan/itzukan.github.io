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
      },
      {
        "number": 41,
        "category": "データのモデル化",
        "prompt": "Power BIのマトリックスで注文IDのDISTINCTCOUNTを表示しています。文具は注文101と102、雑貨は102と103です。各行は2件なのに総計は3件です。どう説明しますか？",
        "choices": [
          "総計では両分類にまたがる注文102を一度だけ数える",
          "総計では各行の件数を必ず足すので表示の誤り",
          "注文102は重複しているため総計から完全に除かれる",
          "総計には最後の分類だけが反映される"
        ],
        "correct": 0,
        "reasons": [
          "総計の範囲でメジャーを再評価し、101、102、103の3件を数えます。",
          "行別の件数を足すと同じ注文を二重計上します。",
          "重複した注文も1件として残ります。",
          "最後の分類だけなら2件です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/distinctcount-function-dax"
      },
      {
        "number": 42,
        "category": "データの準備",
        "prompt": "Power Queryで、出荷予定表を左、出荷済み表を右に置き、伝票番号で照合します。まだ出荷されていない予定だけを残す結合は？",
        "choices": [
          "内部結合",
          "左外部結合",
          "左反結合",
          "右反結合"
        ],
        "correct": 2,
        "reasons": [
          "両方にある出荷済みの予定だけが残ります。",
          "予定をすべて残すため、出荷済みの行も含みます。",
          "左にあり右には一致しない伝票だけを残せます。",
          "出荷済み表にだけ存在する伝票が残り、調べる向きが逆です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/merge-queries-left-anti"
      },
      {
        "number": 43,
        "category": "データの可視化と分析",
        "prompt": "店舗別の表に達成率を数値で残し、90％未満だけセルの背景を赤くしたい。月を切り替えて達成率が変わったら強調も更新します。適した設定は？",
        "choices": [
          "達成率の昇順で並べ替える",
          "達成率を基準にルールで背景色を条件付き書式設定する",
          "90％未満の店舗だけに絞り込む",
          "列全体の背景を赤に固定する"
        ],
        "correct": 1,
        "reasons": [
          "低い順には並びますが色は付きません。",
          "表示中の達成率に基づきセルごとに色を変えられます。",
          "ほかの店舗が消えて比較できません。",
          "達成率に関係なく全店舗が同じ色になります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting"
      },
      {
        "number": 44,
        "category": "データの可視化と分析",
        "prompt": "売上と返品の2ページで、どちらのページから支店を選んでももう片方に同じ選択を反映したい。両ページで同じ支店列を使っています。どの機能を使いますか？",
        "choices": [
          "ページごとに別のフィルターを固定する",
          "ドリルスルー先を追加する",
          "支店名で表を並べ替える",
          "スライサーを同期する"
        ],
        "correct": 3,
        "reasons": [
          "独立した設定では一方の選択が他方へ伝わりません。",
          "選んだ項目の詳細ページへ移る機能で、両方向の選択をそろえる仕組みではありません。",
          "表示順が変わるだけで支店の選択は共有されません。",
          "同期対象にしたページで同じ支店の選択を共有できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers"
      },
      {
        "number": 45,
        "category": "データの準備",
        "prompt": "Power Queryで売上明細の共通整形を済ませました。ここから店舗別と商品別の集計を作り、後日、共通整形を直したら両方に反映したい。各集計の作り方は？",
        "choices": [
          "整形結果を一度コピーして手入力表にする",
          "元のクエリを複製して別々に集計する",
          "二つの集計を同じグループに移す",
          "元のクエリを参照して集計を追加する"
        ],
        "correct": 3,
        "reasons": [
          "固定した表には元の変更が伝わりません。",
          "複製時点の手順がコピーされ、以後の変更は連動しません。",
          "グループは整理用で処理の依存関係を作りません。",
          "参照先の出力を使うため、更新時に元の整形変更も反映されます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/queries-pane"
      },
      {
        "number": 46,
        "category": "データの準備",
        "prompt": "英国支店のCSVに日付が日・月・年の順で入り、03/04/2026は4月3日です。米国設定のPCで月日を逆に解釈させない変換は？",
        "choices": [
          "文字列の段階で英国のロケールを指定し日付型へ変換",
          "米国設定で日付型にしてから表示だけ日・月・年に変える",
          "文字列のまま昇順に並べる",
          "日付型に変換してから月だけ取り出す"
        ],
        "correct": 0,
        "reasons": [
          "変換時の読み取り規則を指定すると4月3日として扱えます。",
          "3月4日と解釈された値は書式だけでは直りません。",
          "文字の順序では各値を日付として解釈できません。",
          "誤った変換後に月を取り出すと3が残ります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/data-types"
      },
      {
        "number": 47,
        "category": "データの準備",
        "prompt": "見出しを含まない3行5列の数値表で、元の1行目を新しい1列目に、元の2行目を新しい2列目にしたい。集計せず5行3列にするPower Queryの操作は？",
        "choices": [
          "先頭行をヘッダーに昇格",
          "行の順序を逆にする",
          "転置",
          "列のピボット解除"
        ],
        "correct": 2,
        "reasons": [
          "1行分を見出しに使うため数値表のまま入れ替えられません。",
          "上下を逆にしても3行5列のままです。",
          "表全体の行と列が入れ替わります。",
          "列を属性と値の行に展開する操作です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/transpose-table"
      },
      {
        "number": 48,
        "category": "データの準備",
        "prompt": "店舗・曜日・売上の3列があります。東京店の月曜に100円と150円の2行があり、曜日を列にして東京店の月曜のセルに250円と表示したい。変換は？",
        "choices": [
          "曜日をピボットし、売上の件数を数える",
          "曜日をピボットし、売上を合計する",
          "店舗をピボットし、売上を合計する",
          "曜日をピボットし、集計しない"
        ],
        "correct": 1,
        "reasons": [
          "行数の2が入り、金額になりません。",
          "同じ店舗と曜日に対応する金額を足して一つのセルにします。",
          "店舗が列になり、求める表の向きと異なります。",
          "同じセルに複数の値があるため一意に決まりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/pivot-columns"
      },
      {
        "number": 49,
        "category": "データのモデル化",
        "prompt": "日付表と受注表を受注日で接続済みです。出荷日とのリレーションシップは非アクティブです。受注日を使う既存の集計を維持し、一つのメジャーだけ出荷日で集計するには？",
        "choices": [
          "CALCULATE内で出荷日側のUSERELATIONSHIPを指定",
          "受注日側のリレーションシップを削除",
          "日付表のすべてのフィルターを解除",
          "受注日列の表示名を出荷日に変更"
        ],
        "correct": 0,
        "reasons": [
          "この計算中だけ既存の出荷日側の関係を使えます。",
          "受注日を使う既存の集計に影響します。",
          "日付の絞り込み自体が失われます。",
          "表示名では日付表からのフィルター経路は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/userelationship-function-dax"
      },
      {
        "number": 50,
        "category": "データのモデル化",
        "prompt": "月と店舗を選択し、商品カテゴリ別の売上構成比を表示します。カテゴリは商品表のカテゴリ列だけで絞り込まれています。分母を同じ月・同じ店舗の全カテゴリ売上にするには？",
        "choices": [
          "分母も分子と同じ条件で売上を集計",
          "分母でモデル全体のフィルターを解除",
          "分母で店舗だけ絞り込みを解除",
          "分母の計算でカテゴリ列だけREMOVEFILTERSを使う"
        ],
        "correct": 3,
        "reasons": [
          "売上が正なら各行が100％になります。",
          "月と店舗の選択も消えてしまいます。",
          "全店舗の同じカテゴリの売上になってしまいます。",
          "月と店舗を維持して、カテゴリの条件だけを取り除けます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/removefilters-function-dax"
      },
      {
        "number": 51,
        "category": "データのモデル化",
        "prompt": "1行が1注文の表で、注文Aは商品代800円と送料200円、注文Bは商品代1200円と送料0円です。AVERAGEXで各行の商品代と送料を足してから平均すると？",
        "choices": [
          "1000円",
          "1100円",
          "2200円",
          "550円"
        ],
        "correct": 1,
        "reasons": [
          "商品代だけの平均で送料が抜けています。",
          "注文ごとの合計1000円と1200円を足し、2注文で割ります。",
          "2注文の合計であり、平均ではありません。",
          "金額4個で割っています。平均する単位は注文です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/averagex-function-dax"
      },
      {
        "number": 52,
        "category": "データのモデル化",
        "prompt": "店舗ごとに確定額、見込額の順で最初の空白でない値を返し、両方空白なら0とするCOALESCEを使います。確定額が0円、見込額が500円なら結果は？",
        "choices": [
          "空白",
          "500円",
          "0円",
          "250円"
        ],
        "correct": 2,
        "reasons": [
          "確定額に数値が入っています。",
          "見込額に進むのは確定額が空白の場合です。",
          "数値の0は空白ではないので確定額で判定が終わります。",
          "二つの金額を平均する関数ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/coalesce-function-dax"
      },
      {
        "number": 53,
        "category": "データのモデル化",
        "prompt": "Power BIで自作の日付表を日付テーブルとしてマークします。指定列はすべて日付型です。次のうち検証条件を満たす並びは？",
        "choices": [
          "4月1日、空白、2日、3日",
          "4月1日、2日、2日、3日",
          "4月1日、2日、4日、5日",
          "4月1日、2日、3日、4日"
        ],
        "correct": 3,
        "reasons": [
          "指定する日付列には空白を含められません。",
          "4月2日が重複しています。",
          "4月3日が欠けています。",
          "重複や空白がなく、連続した日付です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables"
      },
      {
        "number": 54,
        "category": "データの可視化と分析",
        "prompt": "アンケートで「満足」と答えた割合に、配送日数や購入回数などのどの項目が強く関連しているかを順位付きで探索します。適したPower BIのビジュアルは？",
        "choices": [
          "カード",
          "ウォーターフォール図",
          "主要なインフルエンサー",
          "ゲージ"
        ],
        "correct": 2,
        "reasons": [
          "代表値の表示が中心で、関連要因を順位付けしません。",
          "増減の内訳を示す図です。",
          "複数の候補から結果との関連が強い条件を調べられます。因果関係の証明にはなりません。",
          "目標に対する進み具合を表します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers"
      },
      {
        "number": 55,
        "category": "データの可視化と分析",
        "prompt": "過去36か月の月別受注数を、連続した時間軸の単一系列の折れ線グラフにしました。次の3か月の推定値と信頼区間を表示する分析機能は？",
        "choices": [
          "予測",
          "平均線",
          "定数線",
          "異常検出"
        ],
        "correct": 0,
        "reasons": [
          "過去の時系列から将来の値を推定し、予測の幅も表示できます。",
          "過去の値の平均を示すだけです。",
          "指定した基準値を示す線です。",
          "過去の予想外の変動を見つける機能で、将来の3点は追加しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane"
      },
      {
        "number": 56,
        "category": "Power BIの管理と保護",
        "prompt": "経理のセマンティックモデルを、会社の品質審査を通過した正式な集計元として示したい。組織で認定が有効ですが、作成者には認定権限がありません。適切な対応は？",
        "choices": [
          "作成者が推奨にすれば認定と同じになる",
          "権限のある審査担当者に認定を依頼する",
          "モデル名に公式と書く",
          "全員にビルド権限を付ける"
        ],
        "correct": 1,
        "reasons": [
          "推奨は有用性を示せますが、組織の認定とは区別されます。",
          "認定は組織が許可した担当者が基準に沿って行います。",
          "名称だけでは正式な認定状態になりません。",
          "再利用の許可は品質審査を示しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-endorse-content"
      },
      {
        "number": 57,
        "category": "Power BIの管理と保護",
        "prompt": "支店長は毎週月曜の朝、売上の良し悪しに関係なく、指定したレポートページのプレビューとリンクをメールで受け取りたい。必要な利用権限はあります。何を設定しますか？",
        "choices": [
          "データ更新のスケジュールだけ",
          "売上のしきい値アラート",
          "レポートのメールサブスクリプション",
          "レポートのお気に入り登録"
        ],
        "correct": 2,
        "reasons": [
          "データを最新にする処理とレポートの配信は別です。",
          "値が条件を満たした場合の通知であり、毎週必ず届くとは限りません。",
          "配信するページと頻度を指定して定期メールを受け取れます。",
          "開きやすくなりますが定期配信されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/consumer/end-user-subscribe"
      },
      {
        "number": 58,
        "category": "Power BIの管理と保護",
        "prompt": "Power BIサービスのダッシュボードで、在庫数が更新後に50個未満になったときだけ、自分に知らせたい。対象は数値を表示する従来のカードタイルです。どれを使いますか？",
        "choices": [
          "タイルのデータアラート",
          "毎朝のメールサブスクリプション",
          "表の条件付き書式",
          "ワークスペースの説明文"
        ],
        "correct": 0,
        "reasons": [
          "対応タイルにしきい値を設定し、更新された値を条件に通知できます。",
          "時刻で配信するため在庫が十分でも届きます。",
          "画面の見た目は変えられますが、見ていない人への通知にはなりません。",
          "数値の変化を監視する設定ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts"
      },
      {
        "number": 59,
        "category": "Power BIの管理と保護",
        "prompt": "Power BIサービスで部外者にも共有していたレポートに、秘密度ラベルを付けました。サービス上の閲覧対象も部内だけにしたい。必要な対応は？",
        "choices": [
          "ラベルだけで既存の共有がすべて解除されると考える",
          "共有先やアプリ、ワークスペースのアクセス権を見直す",
          "レポート名に部外秘と追記する",
          "更新頻度を下げる"
        ],
        "correct": 1,
        "reasons": [
          "ラベルは対応するエクスポートの保護に使えますが、サービスの閲覧権限は変更しません。",
          "サービス上のアクセスは権限で管理されるため、利用者に権限が届く経路を確認します。",
          "名前を変えても閲覧権限は残ります。",
          "更新の間隔と共有範囲は別です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-sensitivity-label-overview"
      },
      {
        "number": 60,
        "category": "Power BIの管理と保護",
        "prompt": "新しい担当者はワークスペース内のレポートを作成・編集します。メンバー管理やアプリの新規公開は担当しません。追加の委任がない標準ロールで、必要最小限のものは？",
        "choices": [
          "管理者（Admin）",
          "閲覧者（Viewer）",
          "メンバー（Member）",
          "共同作成者（Contributor）"
        ],
        "correct": 3,
        "reasons": [
          "ワークスペースの管理全般まで権限が広がります。",
          "レポートの編集ができません。",
          "アプリの公開など今回不要な操作もできます。",
          "ワークスペース内のコンテンツを作成・編集できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces"
      },
      {
        "number": 61,
        "category": "データのモデル化",
        "prompt": "商品分類と商品名を行にしたマトリックスで、商品名の階層で集計している行だけに単価を出します。分類内の商品が1つでも分類の小計は空白にしたいとき、何を判定しますか？",
        "choices": [
          "商品名の種類数が1か",
          "売上額が正か",
          "ISINSCOPEで商品名が集計の階層に含まれるか",
          "分類名が空白か"
        ],
        "correct": 2,
        "reasons": [
          "商品が1つの分類では小計でも成立します。",
          "金額から行の階層は判断できません。",
          "商品名でグループ化された行と分類だけの小計を区別できます。",
          "分類名は商品行でも小計でも同じ値を持ち得ます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/isinscope-function-dax"
      },
      {
        "number": 62,
        "category": "データの準備",
        "prompt": "社内のSQL Serverに売上明細を残し、Power BIには全件を取り込まず、グラフの操作に応じて元のDBに問い合わせます。対応する接続方式は？",
        "choices": [
          "インポート",
          "DirectQuery",
          "CSVの手動取り込み",
          "手入力のテーブル"
        ],
        "correct": 1,
        "reasons": [
          "モデルにデータをコピーして使う方式です。",
          "表示に必要なクエリを元のデータソースに送れます。",
          "取り込み時点のファイルを使い、操作ごとにDBへ問い合わせません。",
          "入力した値だけが対象です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about"
      },
      {
        "number": 63,
        "category": "データの準備",
        "prompt": "Power Queryで整形途中のクエリを複数の完成クエリが参照します。途中の表だけをモデルに読み込まず、完成クエリの更新には使い続けたい。何をしますか？",
        "choices": [
          "途中のクエリの「読み込みを有効にする」をオフにする",
          "完成クエリの更新を止める",
          "途中の表をレポートで非表示にする",
          "途中のクエリを削除する"
        ],
        "correct": 0,
        "reasons": [
          "変換の定義を残し、途中の表自体の読み込みを省けます。",
          "完成データまで更新されなくなります。",
          "非表示にしてもモデルには表が残ります。",
          "参照先がなくなります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-include-in-report-refresh"
      },
      {
        "number": 64,
        "category": "データの準備",
        "prompt": "注文番号ごとに1行の表があり、明細列には入れ子のテーブルがあります。注文Aには2件、Bには3件あります。明細列から商品名と数量を展開すると何行ですか？",
        "choices": [
          "2行",
          "10行",
          "6行",
          "5行"
        ],
        "correct": 3,
        "reasons": [
          "展開前の注文数です。",
          "選んだ2列は横に増えるため、行数は倍になりません。",
          "別々の注文の明細を掛け合わせません。",
          "明細ごとに1行になり、2＋3行です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/powerquery-m/table-expandtablecolumn"
      },
      {
        "number": 65,
        "category": "データの準備",
        "prompt": "店舗名の列で「本店」だけを「中央店」に直し、「本店別館」はそのままにします。Power Queryの値の置換で必要な指定は？",
        "choices": [
          "先頭2文字を常に置換",
          "文字列中のすべての「本店」を置換",
          "「本店」を含む行を除外",
          "セルの内容全体が一致する場合だけ置換"
        ],
        "correct": 3,
        "reasons": [
          "別館の名前まで変わります。",
          "部分一致では本店別館にも適用されます。",
          "置換対象の行自体が消えてしまいます。",
          "完全に一致するセルだけが対象です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/replace-values"
      },
      {
        "number": 66,
        "category": "データの準備",
        "prompt": "Power Queryで並べ替えた5行に、開始値10、増分5のインデックス列を付けました。5行目の値は？",
        "choices": [
          "30",
          "35",
          "25",
          "14"
        ],
        "correct": 0,
        "reasons": [
          "最初が10で、そこから4回だけ5を足します。",
          "5回足すと6行目の値です。",
          "4行目の値です。",
          "増分が1の場合の値です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/add-index-column"
      },
      {
        "number": 67,
        "category": "データのモデル化",
        "prompt": "航空券の出発空港と到着空港をそれぞれ独立したスライサーで絞り、両方の条件を同時に適用します。どのモデルが適切ですか？",
        "choices": [
          "出発と到着を同じ1列に上書きする",
          "出発空港の関係だけ作る",
          "出発用と到着用に空港表を分け、各キーにアクティブな関係を作る",
          "空港表を1つ置き、到着側を非アクティブのままにする"
        ],
        "correct": 2,
        "reasons": [
          "2つの役割が区別できません。",
          "到着側の絞り込みを伝えられません。",
          "役割ごとの表がそれぞれ別の経路で航空券を絞れます。",
          "非アクティブの関係は通常のフィルターを自動では伝えません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive"
      },
      {
        "number": 68,
        "category": "データのモデル化",
        "prompt": "初めて累計売上を作ります。あらかじめ用意された計算の種類と対象列を選び、生成されたDAX式も確認したい。何を使いますか？",
        "choices": [
          "データソースの資格情報",
          "クイックメジャー",
          "Power Queryの列の分割",
          "レポートのテーマ"
        ],
        "correct": 1,
        "reasons": [
          "接続時の本人確認に使います。",
          "計算のひな形からメジャーを作成し、式を確認できます。",
          "文字列などを分ける変換です。",
          "配色などの見た目をそろえます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-quick-measures"
      },
      {
        "number": 69,
        "category": "データのモデル化",
        "prompt": "売上、数量、粗利など多数の明示的メジャーに、同じ前年・前年比の計算を適用します。メジャーごとに似た式を増やさずに済む仕組みは？",
        "choices": [
          "計算列を明細ごとに追加する",
          "計算グループに共通の計算項目を作る",
          "メジャーの表示フォルダーを分ける",
          "各メジャーの名前に前年と付ける"
        ],
        "correct": 1,
        "reasons": [
          "行ごとの値を増やしても、選択されたメジャーに共通の計算は適用されません。",
          "計算項目を複数の明示的メジャーに再利用できます。",
          "整理するだけで計算は共通化されません。",
          "名前を変えても集計対象の期間は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/analysis-services/tabular-models/calculation-groups"
      },
      {
        "number": 70,
        "category": "データのモデル化",
        "prompt": "配送日数が1、2、4、21日の4件です。DAXのMEDIANで中央値を求めると何日ですか？",
        "choices": [
          "7日",
          "2日",
          "3日",
          "4日"
        ],
        "correct": 2,
        "reasons": [
          "合計28を4で割った平均です。",
          "中央の2つの値の小さい方です。",
          "偶数件なので中央の2と4の平均です。",
          "中央の2つの値の大きい方です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/median-function-dax"
      },
      {
        "number": 71,
        "category": "データのモデル化",
        "prompt": "インポートモデルには毎日の取引明細が数千万行あります。分析は必ず店舗別・月別の売上合計だけで、明細の参照は不要です。行数を大幅に減らす方法は？",
        "choices": [
          "取り込み前に店舗と年月で売上を集計する",
          "店舗列を非表示にする",
          "明細を日付順に並べる",
          "日付を月名で表示する"
        ],
        "correct": 0,
        "reasons": [
          "必要な粒度にまとめれば、店舗と年月の組み合わせごとに1行で済みます。",
          "列を隠しても明細は残ります。",
          "並べ替えても件数は同じです。",
          "表示形式だけでは行数は変わりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction"
      },
      {
        "number": 72,
        "category": "データの可視化と分析",
        "prompt": "新しいレポートに会社指定の色とフォントをまとめて適用し、新しく追加するグラフにも同じ既定のスタイルを使います。何を用意しますか？",
        "choices": [
          "各グラフのスクリーンショット",
          "集計用のメジャー",
          "列のデータ型",
          "共通のレポートテーマ"
        ],
        "correct": 3,
        "reasons": [
          "画像は新しいグラフの書式には反映されません。",
          "値の計算に使うものです。",
          "数値や文字列の扱いを指定します。",
          "レポート全体の既定の配色や書式をまとめて指定できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes"
      },
      {
        "number": 73,
        "category": "データの可視化と分析",
        "prompt": "毎月、全取引明細をA4のPDFにします。行が増えても複数ページにわたって全行を印刷し、各ページに列見出しを繰り返すには？",
        "choices": [
          "ページ分割されたレポート",
          "カード1枚",
          "ダッシュボードのタイル",
          "スマホ用レイアウト"
        ],
        "correct": 0,
        "reasons": [
          "用紙に合わせた改ページや見出しの繰り返しを設定できます。",
          "単一の指標表示が中心で明細全行の印刷には向きません。",
          "概要の監視向けです。",
          "小画面での配置を整える機能です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/paginated-reports/paginated-reports-report-builder-power-bi"
      },
      {
        "number": 74,
        "category": "データの可視化と分析",
        "prompt": "レポートのページ名や順序を頻繁に変更します。移動用ボタンの表示名と並びも自動で追従させたい。何を置きますか？",
        "choices": [
          "ページ名を手入力したテキスト",
          "固定画像",
          "ページナビゲーター",
          "数値スライサー"
        ],
        "correct": 2,
        "reasons": [
          "変更時に手で書き換える必要があります。",
          "画像内の表示は自動で更新されません。",
          "レポートのページ構成に合わせてボタンが更新されます。",
          "データの範囲を絞る操作です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/button-navigators"
      },
      {
        "number": 75,
        "category": "データの可視化と分析",
        "prompt": "8店舗の月別売上を同じ形式で比較します。8本の線を1枚に重ねず、1つのビジュアル内に店舗ごとの折れ線グラフを格子状に並べる機能は？",
        "choices": [
          "累計のカード",
          "店舗スライサーだけ",
          "折れ線の凡例",
          "スモールマルチプル"
        ],
        "correct": 3,
        "reasons": [
          "時系列の形を比較できません。",
          "対象を選べますが、グラフは分割されません。",
          "通常の凡例では同じ領域に複数の線が重なります。",
          "店舗を分割の基準にすると、同じ指標を店舗別の小さな図で比較できます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-small-multiples"
      },
      {
        "number": 76,
        "category": "データの可視化と分析",
        "prompt": "キーボードでレポートを操作すると、見出しの次に最下部の表へ移ってしまいます。見た目の位置を変えず、先に上部のスライサーに移動させるには？",
        "choices": [
          "グラフの軸を反転する",
          "タブ順序を調整する",
          "行を昇順にする",
          "背景色を変える"
        ],
        "correct": 1,
        "reasons": [
          "軸の向きとキーボードの移動順は別です。",
          "フォーカスが移る順序を指定できます。",
          "表のデータ順だけが変わります。",
          "色は移動順に影響しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports"
      },
      {
        "number": 77,
        "category": "データの可視化と分析",
        "prompt": "商品ごとの売上合計を表に並べ、右隣のセルで過去12か月の推移を小さな折れ線として見せます。何を追加しますか？",
        "choices": [
          "スパークライン",
          "合計行",
          "商品名の並べ替え",
          "単一の背景色"
        ],
        "correct": 0,
        "reasons": [
          "表やマトリックスの中で行別の推移を描けます。",
          "全体の合計だけでは月ごとの動きが分かりません。",
          "商品の順序を変えるだけです。",
          "一色では12か月の増減の順序を表せません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-sparklines-tables"
      },
      {
        "number": 78,
        "category": "Power BIの管理と保護",
        "prompt": "社内レポートに組織の「機密」区分を付け、対応する形式でエクスポートしたファイルにもその分類を引き継ぎたい。管理者が用意した何を使いますか？",
        "choices": [
          "レポートの背景画像",
          "お気に入り登録",
          "秘密度ラベル",
          "タイトルの文字色"
        ],
        "correct": 2,
        "reasons": [
          "画像は情報保護の分類として認識されません。",
          "個人の一覧から探しやすくする機能です。",
          "対応するエクスポート先にも情報の分類を引き継げます。",
          "色だけでは組織の分類は付きません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-apply-data-sensitivity-labels"
      },
      {
        "number": 79,
        "category": "Power BIの管理と保護",
        "prompt": "1つのPower BIアプリを営業部と経営企画部に配ります。アプリ内で案内するレポートの組み合わせを部署別に変えるには？",
        "choices": [
          "全ページの色を部署別にする",
          "アプリに部署別の対象ユーザーを設定し、表示する項目を選ぶ",
          "レポート名を短くする",
          "部署ごとに更新時刻を変える"
        ],
        "correct": 1,
        "reasons": [
          "色は表示項目の指定になりません。",
          "対象ユーザーごとにアプリの内容を構成できます。別途付与した直接アクセス権は個別に管理します。",
          "名前を変えても全員に同じ一覧が表示されます。",
          "更新時刻は配布内容を決めません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps"
      },
      {
        "number": 80,
        "category": "Power BIの管理と保護",
        "prompt": "毎日午前6時に元データの更新が完了します。インポートしたモデルに毎朝7時ごろ新しいデータを取り込みたい。接続と資格情報は設定済みです。何を設定しますか？",
        "choices": [
          "レポートのメール配信を7時にする",
          "日付の既定値を今日にする",
          "利用者に画面を拡大してもらう",
          "セマンティックモデルのスケジュール更新を毎日7時にする"
        ],
        "correct": 3,
        "reasons": [
          "メール配信だけでは元データを取り込み直しません。",
          "絞り込み条件を変えても未取得の行は増えません。",
          "表示倍率はデータの鮮度に影響しません。",
          "指定した時間帯に定期的な取り込みを実行できます。開始時刻は前後することがあります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh"
      },
      {
        "number": 81,
        "category": "データの可視化と分析",
        "prompt": "売上グラフの代替テキストに「東京の売上は300万円」と固定で書くと、利用者が大阪に切り替えた後も東京の数値が読み上げられます。選択中の地域と売上に合わせるには？",
        "choices": [
          "グラフのタブ順を変える",
          "全地域の昨年度の値を固定文に並べる",
          "地域と売上を返すDAXメジャーを作り、代替テキストの条件付き書式に指定する",
          "グラフの凡例の色を地域別に変える"
        ],
        "correct": 2,
        "reasons": [
          "タブ順は移動順を変える設定で、説明文の数値は変わりません。",
          "固定文では地域の選択やデータ更新に追随できません。",
          "メジャーが現在のフィルターに応じて説明文を返すので、表示中の数値を読み上げに反映できます。",
          "色分けは見た目を変えますが、固定の代替テキストは更新されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports"
      },
      {
        "number": 82,
        "category": "データの準備",
        "prompt": "棚卸しで台帳にはAとB、実地調査にはBとCが各1行あります。商品コードで照合し、Bの両方の数量を横に並べ、AとCも片側を空欄にして残す結合は？",
        "choices": [
          "完全外部結合",
          "内部結合",
          "台帳を左にした左外部結合",
          "台帳を左にした左反結合"
        ],
        "correct": 0,
        "reasons": [
          "両表の全コードを残し、一致しない側は展開後にnullになります。",
          "一致するBだけになります。",
          "台帳にないCが抜けます。",
          "実地調査にないAだけになります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/merge-queries-full-outer"
      },
      {
        "number": 83,
        "category": "データの準備",
        "prompt": "研修の参加申込は社員番号10、20、30の各1行、出席記録は20が午前と午後の2行、40が午前の1行です。Power Queryで社員番号による内部結合後、出席時間帯を展開すると何行になる？",
        "choices": [
          "1行",
          "3行",
          "4行",
          "2行"
        ],
        "correct": 3,
        "reasons": [
          "一致する社員は1人ですが、時間帯ごとに行ができます。",
          "申込の3人全員が出席記録にあるわけではありません。",
          "未一致の10と30は残りません。",
          "両表にある20について午前と午後の2行が残り、申込のない40は含まれません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/merge-queries-inner"
      },
      {
        "number": 84,
        "category": "データのモデル化",
        "prompt": "売上表の現在の絞り込み結果は大阪店が3行だけです。店舗列のSELECTEDVALUEで代替値に「単一店舗なし」を設定したカードには何が表示される？",
        "choices": [
          "3",
          "大阪店",
          "単一店舗なし",
          "空白"
        ],
        "correct": 1,
        "reasons": [
          "行数を数える関数ではありません。",
          "3行とも同じ店舗で、異なる値は1種類なので大阪店が返ります。",
          "代替値を使うのは異なる値が0種類または複数種類のときです。",
          "店舗列には大阪店という値があります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/selectedvalue-function-dax"
      },
      {
        "number": 85,
        "category": "データの準備",
        "prompt": "会員コード「ab12」と「AB12」は同じ会員です。Power Queryでコードの一覧を作るとき、大文字と小文字の違いで2行残るのを防ぐには？",
        "choices": [
          "そのまま重複を削除する",
          "昇順に並べ替える",
          "前後の空白を削除する",
          "大文字に統一してから重複を削除する"
        ],
        "correct": 3,
        "reasons": [
          "大小の違いが残り別の値として扱われます。",
          "並ぶ位置を変えても値は統一されません。",
          "英字の大小は変わりません。",
          "重複判定では大文字と小文字を区別するため、先に表記をそろえます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/working-with-duplicates"
      },
      {
        "number": 86,
        "category": "データの準備",
        "prompt": "「大阪支店」「福岡支店」から末尾の「支店」を除く新しい列を作りたい。元の列を残し、数行に「大阪」「福岡」と入力して変換規則の候補を得る機能は？",
        "choices": [
          "例からの列",
          "値の置換",
          "列の複製",
          "インデックス列"
        ],
        "correct": 0,
        "reasons": [
          "入力した出力例から変換を推測し、新しい列の内容を確認できます。",
          "既存列を指定した規則で書き換える操作です。",
          "同じ値をコピーするだけです。",
          "順番を示す番号を追加します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/column-from-example"
      },
      {
        "number": 87,
        "category": "データの準備",
        "prompt": "取引先名の「青空商店」と「青空商店本店」など、完全一致しない候補もPower Queryで照合したい。担当者が確認できるよう、一致の度合いも出したい。どの方法が合う？",
        "choices": [
          "完全一致の内部結合",
          "テキスト列をあいまい一致でマージし、類似度スコアを表示する",
          "クエリの追加",
          "列の分割"
        ],
        "correct": 1,
        "reasons": [
          "表記の違う候補を拾えません。",
          "似た表記を候補として並べ、数値を参考に人が確認できます。",
          "行を縦に連結するだけで類似性を判定しません。",
          "文字を分けても別表との一致度は出ません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/merge-queries-fuzzy-match"
      },
      {
        "number": 88,
        "category": "データの準備",
        "prompt": "支店、品番、4月、5月の列があり、毎月新しい月の列だけが増えます。更新時に6月以降も自動で縦に並べるには、どの列を選び、何をする？",
        "choices": [
          "4月と5月だけを選び、選択した列だけのピボットを解除する",
          "支店と品番だけのピボットを解除する",
          "支店と品番を選び、その他の列のピボットを解除する",
          "表を転置する"
        ],
        "correct": 2,
        "reasons": [
          "対象を固定すると追加月が漏れます。",
          "残したい識別列が行に変わります。",
          "固定列以外が対象なので後から増えた月も含まれます。",
          "支店と品番も含めて行と列が入れ替わります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-query/unpivot-column"
      },
      {
        "number": 89,
        "category": "データのモデル化",
        "prompt": "待ち時間の数値列に0分、10分、20分、空白の4行があります。DAXのAVERAGEでこの列を集計すると何分？",
        "choices": [
          "7.5分",
          "10分",
          "15分",
          "30分"
        ],
        "correct": 1,
        "reasons": [
          "空白も0として4行で割った値です。",
          "0は数に含め、空白は除外するので30を3で割ります。",
          "待ち時間0分まで除外した場合の値です。",
          "合計であり平均ではありません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/average-function-dax"
      },
      {
        "number": 90,
        "category": "データのモデル化",
        "prompt": "地域列はレポートで東と西に絞られています。CALCULATEで同じ列に西と南という条件をKEEPFILTERS付きで加えた場合、集計に残る地域は？",
        "choices": [
          "西だけ",
          "西と南",
          "東と西と南",
          "東だけ"
        ],
        "correct": 0,
        "reasons": [
          "元の条件と追加条件の両方を満たすのは西です。",
          "元の条件を上書きした場合の範囲です。",
          "両条件の和集合にはなりません。",
          "東は追加条件を満たしません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/keepfilters-function-dax"
      },
      {
        "number": 91,
        "category": "データのモデル化",
        "prompt": "確定額が空白のときだけ見込額を使うため、COALESCEに確定額、見込額、0の順で渡します。確定額が0円、見込額が800円なら結果は？",
        "choices": [
          "800円",
          "400円",
          "0円",
          "空白"
        ],
        "correct": 2,
        "reasons": [
          "確定額が空白の場合には見込額を採用します。",
          "複数の値を平均する関数ではありません。",
          "最初の0円は空白ではないため、その時点で値が決まります。",
          "値があるため空白にはなりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/coalesce-function-dax"
      },
      {
        "number": 92,
        "category": "データのモデル化",
        "prompt": "返品表で今月の行だけに絞ると、該当する行はありません。この表をDAXのCOUNTROWSだけで数え、別の処理で値を補わない場合の戻り値は？",
        "choices": [
          "数値の0",
          "数値の1",
          "エラー",
          "BLANK"
        ],
        "correct": 3,
        "reasons": [
          "常に0を表示したい場合はCOALESCEなどで補います。",
          "列見出しはデータ行に含まれません。",
          "空の表も集計の対象にできます。",
          "対象の表に行がないときCOUNTROWSは空白を返します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/dax/countrows-function-dax"
      },
      {
        "number": 93,
        "category": "データの可視化と分析",
        "prompt": "月ごとに売上の多い商品を上から並べ、商品ごとの順位がいつ入れ替わったかを帯のつながりで見せたい。どのビジュアルが適している？",
        "choices": [
          "リボングラフ",
          "円グラフ",
          "カード",
          "散布図"
        ],
        "correct": 0,
        "reasons": [
          "時点ごとの順位と前後の変化を帯で追えます。",
          "ある時点の構成比には向きますが順位の移動を結びません。",
          "一つの集計値の表示に向きます。",
          "二つの数値の関係を見るのに向きます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/visuals/desktop-ribbon-charts"
      },
      {
        "number": 94,
        "category": "データの可視化と分析",
        "prompt": "採用担当者が応募、書類通過、面接通過、内定の順に人数が減っていく様子を、各段階の幅で比較したい。適したビジュアルは？",
        "choices": [
          "ゲージ",
          "折れ線グラフ",
          "ファネルグラフ",
          "マップ"
        ],
        "correct": 2,
        "reasons": [
          "目標値に対する一つの値の進み具合に向きます。",
          "値を点と線で示し、段階の幅には対応しません。",
          "段階別の件数を幅で表し、大きく減る箇所を確認できます。",
          "地域の違いを示すためのものです。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-funnel-charts"
      },
      {
        "number": 95,
        "category": "データの可視化と分析",
        "prompt": "同じ棒グラフの横軸を、閲覧者が店舗名と商品カテゴリで切り替えたい。グラフを複製せず、軸に使う列自体を選べる仕組みは？",
        "choices": [
          "店舗名だけのスライサー",
          "数値範囲パラメーター",
          "ページの背景設定",
          "フィールドパラメーター"
        ],
        "correct": 3,
        "reasons": [
          "表示する店舗を絞っても軸の列は変わりません。",
          "数値を変える用途で列を選ぶものではありません。",
          "見た目だけが変わります。",
          "候補の列をまとめ、選択に応じてビジュアルのフィールドを切り替えます。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-field-parameters"
      },
      {
        "number": 96,
        "category": "データの可視化と分析",
        "prompt": "商品別のグラフから選択した商品の明細ページにドリルスルーしたい。移動元には商品コード列がある。移動先のどこに同じ列を置いて連携を定義する？",
        "choices": [
          "ページタイトルだけ",
          "ドリルスルーのフィルター欄",
          "ツールヒント欄だけ",
          "並べ替えの基準だけ"
        ],
        "correct": 1,
        "reasons": [
          "見出しは移動条件を受け取りません。",
          "移動元で選んだ商品のコンテキストを受け取る項目です。",
          "ポインターを合わせたときの情報を指定します。",
          "行の順序を決めてもページ間の連携にはなりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-drillthrough"
      },
      {
        "number": 97,
        "category": "Power BIの管理と保護",
        "prompt": "東日本担当者向けのRLSロールを設定した。実際の担当者に配る前にPower BIサービス上で、このロールの表示範囲を検証するには？",
        "choices": [
          "作成者の通常画面だけを見る",
          "更新履歴で成功を確認する",
          "対象ロールのテスト機能で東西の既知のデータを照合する",
          "ページ名に東日本と書く"
        ],
        "correct": 2,
        "reasons": [
          "作成者の権限では対象ロールの表示を再現できない場合があります。",
          "更新の成功と行の制限は別です。",
          "表示すべき行と非表示にすべき行の両方を確認できます。",
          "見出しだけでは行は制限されません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-rls"
      },
      {
        "number": 98,
        "category": "Power BIの管理と保護",
        "prompt": "共同作成者に、既に公開したワークスペースアプリの更新を委任したい。役割を変更せず、管理者が許可する設定は？",
        "choices": [
          "モデルのビルドを許可する",
          "共同作成者によるアプリの更新を許可する",
          "閲覧者に共有を許可する",
          "更新スケジュールを有効にする"
        ],
        "correct": 1,
        "reasons": [
          "レポート作成に関する権限です。",
          "既存アプリの更新を管理者が委任できます。",
          "既存アプリの更新権限とは異なります。",
          "データを更新する日時の設定です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces"
      },
      {
        "number": 99,
        "category": "Power BIの管理と保護",
        "prompt": "作成者はワークスペースのレポートに新しいページを追加して保存した。配布済みのPower BIアプリにもその変更を反映するには？",
        "choices": [
          "利用者のブラウザーだけを再読み込みする",
          "モデルのデータを再取得する",
          "アプリのリンクを再送する",
          "ワークスペースからアプリを更新する"
        ],
        "correct": 3,
        "reasons": [
          "未反映の変更は公開されません。",
          "ページ構成を公開する操作ではありません。",
          "同じ公開版へのリンクが届くだけです。",
          "編集した内容をアプリの利用者に公開する操作です。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps"
      },
      {
        "number": 100,
        "category": "Power BIの管理と保護",
        "prompt": "月次会議レポートの整理にあたり、最近の閲覧回数と閲覧した人数を分けて把握したい。利用可能なPower BIのどの情報を確認する？",
        "choices": [
          "使用状況メトリック",
          "セマンティックモデルの更新履歴",
          "データリネージ",
          "パフォーマンスアナライザー"
        ],
        "correct": 0,
        "reasons": [
          "閲覧回数と閲覧者数を区別して利用状況を調べられます。",
          "データを読み込んだ履歴です。",
          "データの依存関係を示します。",
          "ビジュアルの処理時間を分析します。"
        ],
        "reference": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-modern-usage-metrics"
      }
    ]
  }
};
