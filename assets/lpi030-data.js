window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "Web開発基礎",
        "prompt": "画面で選んだ商品の価格を、複数の端末から共通のデータベースに照会する。ブラウザーからの要求を受け、業務ルールに沿って照会を行う層はどれか。",
        "choices": [
          "DNSサーバー",
          "画像ファイル",
          "アプリケーションサーバー",
          "スタイルシート"
        ],
        "correct": 2,
        "reasons": [
          "ホスト名の解決などを担う。",
          "表示に使う素材であり照会を処理しない。",
          "要求を解釈して必要なデータを取得し、応答を組み立てる。",
          "文字や配置などの見た目を決める。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-030-objectives/"
      },
      {
        "number": 2,
        "category": "Web開発基礎",
        "prompt": "図書検索の結果を、同じ検索語を含むURLでブックマークしたい。データを変更しない検索フォームに適した送信方法はどれか。",
        "choices": [
          "GET",
          "POST",
          "reset",
          "multipart/form-data"
        ],
        "correct": 0,
        "reasons": [
          "フォームの値をURLのクエリに含めて取得できる。",
          "通常はフォームの値が本文に入り、URLだけには残らない。",
          "入力を初期状態に戻すボタンの種類だ。",
          "データの符号化形式で、HTTPメソッドではない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-030-objectives/"
      },
      {
        "number": 3,
        "category": "Web開発基礎",
        "prompt": "学校の出欠ページで、ブラウザーとサーバーの通信をTLSで保護したい。リンク先URLの先頭はどれか。",
        "choices": [
          "http://",
          "file://",
          "mailto:",
          "https://"
        ],
        "correct": 3,
        "reasons": [
          "この指定自体は暗号化を要求しない。",
          "ファイルを参照する指定だ。",
          "メール作成用の宛先を表す。",
          "HTTPのやり取りをTLSで保護する。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 4,
        "category": "HTML",
        "prompt": "お店のページでブラウザーのタブに表示する文言を、本文の大見出しとは別に指定したい。使うHTML要素はどれか。",
        "choices": [
          "footer",
          "title",
          "h1",
          "header"
        ],
        "correct": 1,
        "reasons": [
          "末尾の関連情報などをまとめる。",
          "文書のタイトルをhead内に記述する。",
          "本文の最上位の見出しを表す。",
          "導入部分などをまとめる領域だ。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 5,
        "category": "HTML",
        "prompt": "料理の手順を、順番を入れ替えると意味が変わるリストとして表したい。項目全体を囲むHTML要素はどれか。",
        "choices": [
          "ol",
          "ul",
          "li",
          "p"
        ],
        "correct": 0,
        "reasons": [
          "順序に意味があるリストを表す。",
          "順序が重要でないリストに使う。",
          "リスト内の個々の項目を表す。",
          "文章の段落を表す。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 6,
        "category": "HTML",
        "prompt": "案内図の画像が表示されないときにも、画像が伝える要点を代替テキストで提供したい。img要素のどの属性に書くか。",
        "choices": [
          "id",
          "alt",
          "src",
          "width"
        ],
        "correct": 1,
        "reasons": [
          "文書内で要素を識別する。",
          "画像の代わりとなる内容を指定する。",
          "画像の取得先を指定する。",
          "表示幅の指定に使う。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 7,
        "category": "HTML",
        "prompt": "申込フォームで、同じグループに属する午前・午後・夜間の三つから一つだけ選べるようにする。各inputに同じnameを付け、typeに何を指定するか。",
        "choices": [
          "checkbox",
          "range",
          "text",
          "radio"
        ],
        "correct": 3,
        "reasons": [
          "各項目を独立に選べる。",
          "範囲内の数値を選ぶ。",
          "文字列を自由入力する。",
          "同じグループ内で一つを選ぶと他の選択が外れる。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 8,
        "category": "CSS",
        "prompt": "商品一覧で、classにsaleを含むすべての要素を種類に関係なく選ぶCSSセレクターはどれか。",
        "choices": [
          "sale",
          "p.sale",
          ".sale",
          "#sale"
        ],
        "correct": 2,
        "reasons": [
          "要素名を指定する書き方だ。",
          "対象を段落要素に限定する。",
          "ドットに続けてクラス名を指定する。",
          "idがsaleの要素を選ぶ。"
        ],
        "reference": "https://www.w3.org/TR/selectors-4/"
      },
      {
        "number": 9,
        "category": "CSS",
        "prompt": "記事内のリンクだけを装飾したい。articleの中で段落を挟んでいるa要素も含め、外のリンクは除く指定はどれか。",
        "choices": [
          "article, a",
          "a article",
          "article > a",
          "article a"
        ],
        "correct": 3,
        "reasons": [
          "記事とすべてのリンクを別々に選ぶ。",
          "リンクの中にある記事を選ぶ。",
          "直下のリンクに限られる。",
          "空白でつなぐと任意の深さの子孫を選べる。"
        ],
        "reference": "https://www.w3.org/TR/selectors-4/"
      },
      {
        "number": 10,
        "category": "CSS",
        "prompt": "幅200pxの内容領域に左右各10pxのpaddingと左右各2pxのborderを付けた。box-sizingがcontent-boxのとき、枠の外端から外端までの幅はどれか。",
        "choices": [
          "212px",
          "224px",
          "200px",
          "220px"
        ],
        "correct": 1,
        "reasons": [
          "片側の余白と枠しか足していない。",
          "200に左右の内側余白20と枠4を加える。",
          "内容領域の幅だけだ。",
          "左右の枠の厚みを含めていない。"
        ],
        "reference": "https://www.w3.org/TR/css-box-3/"
      },
      {
        "number": 11,
        "category": "CSS",
        "prompt": "キーボードでリンクへ移動したとき、現在操作対象のリンクに輪郭を表示したい。フォーカスを持つ状態を表すCSSの疑似クラスはどれか。",
        "choices": [
          ":visited",
          ":first-child",
          ":focus",
          ":hover"
        ],
        "correct": 2,
        "reasons": [
          "訪問済みのリンクを表す。",
          "親の最初の子要素に一致する。",
          "キーボードなどでフォーカスを受けた要素に一致する。",
          "ポインターを重ねた状態を表す。"
        ],
        "reference": "https://www.w3.org/TR/selectors-4/"
      },
      {
        "number": 12,
        "category": "JavaScript",
        "prompt": "JavaScriptで配列 days に月、火、水の順で三つの文字列を格納した。days[1] の値はどれか。",
        "choices": [
          "火",
          "月",
          "水",
          "undefined"
        ],
        "correct": 0,
        "reasons": [
          "添字は0から始まるため1は二つ目だ。",
          "先頭の添字は0だ。",
          "三つ目は添字2だ。",
          "この配列には添字1の要素がある。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide"
      },
      {
        "number": 13,
        "category": "JavaScript",
        "prompt": "JavaScriptで商品情報を const item = {price: 300, count: 2} とした。合計金額600を求める式はどれか。",
        "choices": [
          "item.count * item.count",
          "item.price * item.count",
          "item.price + item.count",
          "item.price / item.count"
        ],
        "correct": 1,
        "reasons": [
          "数量同士なので4になる。",
          "単価と数量をそれぞれ取り出して掛ける。",
          "加算すると302になる。",
          "割り算では150になる。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide"
      },
      {
        "number": 14,
        "category": "JavaScript",
        "prompt": "JavaScriptで入場者数nが10以上のときだけ団体料金を適用する。nが数値なら、条件に使う式はどれか。",
        "choices": [
          "n === 10",
          "n <= 10",
          "n >= 10",
          "n > 10"
        ],
        "correct": 2,
        "reasons": [
          "11人以上を含まない。",
          "10人未満も含み、11人以上を除く。",
          "10人ちょうどと、それより多い場合を含む。",
          "10人ちょうどが対象から外れる。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide"
      },
      {
        "number": 15,
        "category": "JavaScript",
        "prompt": "JavaScriptの関数で計算した送料を、呼び出した側が合計金額に加えられるようにしたい。計算値を呼び出し元へ返す文はどれか。",
        "choices": [
          "return",
          "break",
          "continue",
          "if"
        ],
        "correct": 0,
        "reasons": [
          "指定した値を関数呼び出しの結果として渡す。",
          "ループなどを抜けるための文だ。",
          "次の反復に移る。",
          "条件に応じて処理を分ける。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide"
      },
      {
        "number": 16,
        "category": "JavaScript",
        "prompt": "詳細ボタンを押すたびに、対象要素のopenクラスを、あれば外し、なければ付けたい。他のクラスは保つ。classListのどのメソッドを使うか。",
        "choices": [
          "add",
          "remove",
          "contains",
          "toggle"
        ],
        "correct": 3,
        "reasons": [
          "追加だけを行う。",
          "取り除くだけだ。",
          "有無を調べるだけで状態を変えない。",
          "クラス名だけを渡すと有無を反転する。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/API/DOMTokenList/toggle"
      },
      {
        "number": 17,
        "category": "Node.jsとSQL",
        "prompt": "Node.jsのプロジェクトで、必要なパッケージ名と許容するバージョン範囲をdependenciesとして宣言するファイルはどれか。",
        "choices": [
          "package.json",
          "node_modules",
          "index.html",
          "style.css"
        ],
        "correct": 0,
        "reasons": [
          "プロジェクトの情報や依存関係を記述する。",
          "導入したパッケージを置くディレクトリだ。",
          "ブラウザーで表示する文書だ。",
          "画面のスタイルを記述する。"
        ],
        "reference": "https://docs.npmjs.com/cli/v11/configuring-npm/package-json/"
      },
      {
        "number": 18,
        "category": "Node.jsとSQL",
        "prompt": "Expressで、ブラウザーがGETで /menu を要求したときの処理を登録したい。appがExpressアプリの場合、どのメソッドを使うか。",
        "choices": [
          "app.post",
          "app.listen",
          "app.set",
          "app.get"
        ],
        "correct": 3,
        "reasons": [
          "POSTの要求を扱う。",
          "接続の待ち受けを始める。",
          "アプリの設定値を登録する。",
          "パスと処理を指定してGETの経路を登録する。"
        ],
        "reference": "https://expressjs.com/en/5x/api.html"
      },
      {
        "number": 19,
        "category": "Node.jsとSQL",
        "prompt": "Expressでテンプレートエンジンを設定した。商品名をテンプレートに渡し、生成したHTMLを応答として返すresのメソッドはどれか。",
        "choices": [
          "res.status",
          "res.render",
          "res.json",
          "res.redirect"
        ],
        "correct": 1,
        "reasons": [
          "応答のステータスコードを設定する。",
          "ビューとデータを使ってHTMLを生成できる。",
          "データをJSONとして返す。",
          "別のURLへの移動を指示する。"
        ],
        "reference": "https://expressjs.com/en/5x/api.html"
      },
      {
        "number": 20,
        "category": "Node.jsとSQL",
        "prompt": "同姓同名の会員がいる。会員テーブルで各行を一意に識別する主キーに最も適した列はどれか。",
        "choices": [
          "入会月",
          "居住都道府県",
          "重複も欠損もない会員番号",
          "氏名"
        ],
        "correct": 2,
        "reasons": [
          "同じ月に複数人が入会できる。",
          "同じ地域に住む人が複数いる。",
          "全行に異なる値があり一人ずつ識別できる。",
          "同姓同名の会員を区別できない。"
        ],
        "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
      },
      {
        "number": 21,
        "category": "Web開発基礎",
        "prompt": "日付の表示形式をそろえるため、既に作られた関数の集まりを複数のアプリから呼び出したい。この部品を何と呼ぶか。",
        "choices": [
          "バージョン管理システム",
          "ライブラリー",
          "コンパイラー",
          "エディター"
        ],
        "correct": 1,
        "reasons": [
          "変更履歴を記録する。",
          "再利用できる処理をまとめ、必要な機能を呼び出せる。",
          "ソースコードを別の形式に変換する。",
          "コードを編集する道具だ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-030-objectives/"
      },
      {
        "number": 22,
        "category": "Web開発基礎",
        "prompt": "商品一覧で絞り込みを変えると、最初に読み込んだHTML文書を保ったまま、必要なデータを取得して画面を切り替える。アプリ全体をこの方式で構成する呼び名はどれか。",
        "choices": [
          "CMS",
          "CSS",
          "DNS",
          "SPA"
        ],
        "correct": 3,
        "reasons": [
          "コンテンツを管理する仕組みで、ページの切り替え方式は決めない。",
          "表示のスタイルを指定する言語だ。",
          "ホスト名の解決などを担う。",
          "単一のページ上で表示内容を動的に更新する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-030-objectives/"
      },
      {
        "number": 23,
        "category": "Web開発基礎",
        "prompt": "小さな応答を返す通信で、回線の転送容量には余裕がある。それでも遠方のサーバーとの往復に時間がかかる。この待ち時間を表す用語はどれか。",
        "choices": [
          "レイテンシー",
          "帯域幅",
          "ファイルサイズ",
          "解像度"
        ],
        "correct": 0,
        "reasons": [
          "通信に伴う遅延を表し、小さな応答でも影響する。",
          "単位時間に運べるデータ量の上限に関係する。",
          "データ自体の大きさだ。",
          "画面や画像の細かさに関する値だ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-030-objectives/"
      },
      {
        "number": 24,
        "category": "HTML",
        "prompt": "日本語で書かれたHTML文書で、読み上げソフトなどに文書全体の主な言語を伝えたい。html要素のどの属性を使うか。",
        "choices": [
          "class",
          "dir",
          "lang",
          "id"
        ],
        "correct": 2,
        "reasons": [
          "要素をグループ分けする。",
          "文字を並べる方向を指定する。",
          "文書や要素の内容に使われる言語を指定する。",
          "特定の要素を識別する。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 25,
        "category": "HTML",
        "prompt": "長い案内ページの先頭から、同じ文書にあるidがfeesの見出しへ移動したい。base要素はない。a要素のhrefに書く値はどれか。",
        "choices": [
          ".fees",
          "/fees",
          "?fees",
          "#fees"
        ],
        "correct": 3,
        "reasons": [
          "CSSではクラスの指定だが、ここでは相対パスになる。",
          "サイトのルートを基準にしたパスだ。",
          "クエリを指定しており、文書内の位置を示さない。",
          "番号記号の後ろに移動先のidを書く。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 26,
        "category": "HTML",
        "prompt": "店舗のロゴを図形として保存し、画面サイズに合わせて拡大しても境界が滑らかに見えるようにしたい。ベクター形式を選ぶならどれか。",
        "choices": [
          "PNG",
          "GIF",
          "SVG",
          "JPEG"
        ],
        "correct": 2,
        "reasons": [
          "透過に対応するが画素で表す形式だ。",
          "アニメーションも扱えるラスター形式だ。",
          "線や曲線を図形として記述できる。",
          "画素の集まりとして写真などを記録する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-030-objectives/"
      },
      {
        "number": 27,
        "category": "HTML",
        "prompt": "問い合わせフォームで複数行の自由記述欄を用意する。改行を含む文章を編集できるHTML要素はどれか。",
        "choices": [
          "label",
          "textarea",
          "inputのtext型",
          "select"
        ],
        "correct": 1,
        "reasons": [
          "入力欄の説明を関連付ける。",
          "複数行のテキストを入力できる。",
          "単一行の文字入力に使う。",
          "用意された項目から選ぶ。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 28,
        "category": "CSS",
        "prompt": "同じスタイルシート内で、同じ優先条件のセレクター .note に対し、先に文字色を青、後に緑と指定した。他に指定がなければ何色か。",
        "choices": [
          "緑",
          "青",
          "青と緑の中間色",
          "親要素の文字色"
        ],
        "correct": 0,
        "reasons": [
          "詳細度などが同じなら後の宣言が優先される。",
          "先に書いたという理由では優先されない。",
          "競合した色を混ぜる仕組みではない。",
          "対象に直接指定された色があるため継承に頼らない。"
        ],
        "reference": "https://www.w3.org/TR/css-cascade-5/"
      },
      {
        "number": 29,
        "category": "CSS",
        "prompt": "見出しと段落の両方に同じCSSを一つの規則で指定したい。ページ内の全h2と全pを対象にする書き方はどれか。",
        "choices": [
          "h2 + p",
          "h2, p",
          "h2 p",
          "h2.p"
        ],
        "correct": 1,
        "reasons": [
          "h2の直後にある兄弟のpだけを選ぶ。",
          "カンマで並べると各セレクターの一致対象をまとめられる。",
          "h2の子孫であるpに限られる。",
          "pというクラスを持つh2だけを選ぶ。"
        ],
        "reference": "https://www.w3.org/TR/selectors-4/"
      },
      {
        "number": 30,
        "category": "CSS",
        "prompt": "カードの枠線と中の文字の間を広げ、カードの外側の余白は変えたくない。どのCSSプロパティを調整するか。",
        "choices": [
          "padding",
          "margin",
          "border-width",
          "letter-spacing"
        ],
        "correct": 0,
        "reasons": [
          "内容と枠線の間の余白を決める。",
          "枠線の外側の余白を決める。",
          "枠線自体の太さを決める。",
          "文字同士の間隔を決める。"
        ],
        "reference": "https://www.w3.org/TR/css-box-3/"
      },
      {
        "number": 31,
        "category": "CSS",
        "prompt": "同じHTMLを使い、表示領域が狭いときだけ2列の一覧を1列に変えたい。CSSの規則を幅に応じて適用する仕組みはどれか。",
        "choices": [
          "クラス名の指定",
          "継承",
          "疑似クラスのhover",
          "メディアクエリ"
        ],
        "correct": 3,
        "reasons": [
          "対象を選べるが、名前だけで幅を判定できない。",
          "親の値を子が引き継ぐ仕組みだ。",
          "ポインターの状態に応じるため幅の条件とは異なる。",
          "表示領域の幅などを条件にできる。"
        ],
        "reference": "https://www.w3.org/TR/mediaqueries-4/"
      },
      {
        "number": 32,
        "category": "JavaScript",
        "prompt": "JavaScriptで11個の品物を4個ずつ箱に入れる。満杯の箱を作った後の余りを直接求める式はどれか。",
        "choices": [
          "11 - 4",
          "11 * 4",
          "11 % 4",
          "11 / 4"
        ],
        "correct": 2,
        "reasons": [
          "1箱分だけ引いた7になる。",
          "掛け算なので44になる。",
          "整数の割り算の余りである3を得る。",
          "商の2.75を得る。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide"
      },
      {
        "number": 33,
        "category": "JavaScript",
        "prompt": "JavaScriptで let total = 8 とした後、total += 3 を一度実行する。totalは数値のままとすると結果はどれか。",
        "choices": [
          "8",
          "83",
          "11",
          "3"
        ],
        "correct": 2,
        "reasons": [
          "加算結果は変数に書き戻される。",
          "数値同士なので文字列の連結にはならない。",
          "元の8に3を加えた値を代入する。",
          "単純代入なら3になる。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide"
      },
      {
        "number": 34,
        "category": "JavaScript",
        "prompt": "JavaScriptのforループで、在庫が0の商品は表示せず、次の商品からは処理を続けたい。表示処理の前に使う文はどれか。",
        "choices": [
          "else",
          "continue",
          "break",
          "return"
        ],
        "correct": 1,
        "reasons": [
          "条件分岐の別の処理を示し、単独で次の反復へ移らない。",
          "今回の残りだけを飛ばして次の反復へ進む。",
          "ループ自体を抜ける。",
          "関数内で使うと関数を終了する。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide"
      },
      {
        "number": 35,
        "category": "JavaScript",
        "prompt": "JavaScriptのwhileループで、開始前の残数は0、継続条件は残数が0より大きいことだ。本体は何回実行されるか。",
        "choices": [
          "0回",
          "1回",
          "2回",
          "無限に続く"
        ],
        "correct": 0,
        "reasons": [
          "本体に入る前の判定が最初から偽になる。",
          "whileは最初の1回を保証しない。",
          "最初の判定で終了するため繰り返さない。",
          "条件が真のまま続く状況ではない。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide"
      },
      {
        "number": 36,
        "category": "JavaScript",
        "prompt": "商品カードが複数ある。CSSセレクターに一致する要素をすべてまとめて取得するdocumentのメソッドはどれか。",
        "choices": [
          "querySelector",
          "getElementById",
          "createElement",
          "querySelectorAll"
        ],
        "correct": 3,
        "reasons": [
          "最初に一致した要素だけを返す。",
          "idで一つの要素を探す。",
          "既存の要素を集めず新しく作る。",
          "一致した全要素を静的なNodeListとして返す。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/API/Document/querySelectorAll"
      },
      {
        "number": 37,
        "category": "Node.jsとSQL",
        "prompt": "新しいNode.jsプロジェクトで、名前やバージョンなどの質問に答えてpackage.jsonを作りたい。通常どれを使うか。",
        "choices": [
          "npm init",
          "npm install",
          "node app.js",
          "npm test"
        ],
        "correct": 0,
        "reasons": [
          "対話形式でパッケージの基本情報を設定できる。",
          "主に依存パッケージを導入する。",
          "指定したJavaScriptファイルを実行する。",
          "定義済みのテストを実行する。"
        ],
        "reference": "https://docs.npmjs.com/cli/v11/commands/npm-init/"
      },
      {
        "number": 38,
        "category": "Node.jsとSQL",
        "prompt": "Expressで商品番号ごとに別のURLを用意する。経路を /items/:id と定義し、/items/42 に対応する番号を取り出す場所はどれか。",
        "choices": [
          "req.body.id",
          "req.method",
          "req.params.id",
          "req.query.id"
        ],
        "correct": 2,
        "reasons": [
          "リクエスト本文の値を参照する。",
          "GETなどのメソッド名を示す。",
          "経路の名前付き部分に入った値を参照できる。",
          "URLのクエリ部分にある値を参照する。"
        ],
        "reference": "https://expressjs.com/en/5x/api.html"
      },
      {
        "number": 39,
        "category": "Node.jsとSQL",
        "prompt": "売上表から店舗ごとの売上合計を求める。SUMで合計する前に、店舗を基準に行をまとめるSQLの句はどれか。",
        "choices": [
          "ORDER BY",
          "WHERE",
          "LIMIT",
          "GROUP BY"
        ],
        "correct": 3,
        "reasons": [
          "結果を並べ替える。",
          "集計前の行を条件で絞り込む。",
          "返す行数を制限する。",
          "同じ店舗の行ごとに集計できる。"
        ],
        "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html"
      },
      {
        "number": 40,
        "category": "Node.jsとSQL",
        "prompt": "商品表で、既に登録済みの商品の価格欄だけを変更したい。対象行は商品番号で指定する。どのSQL文を使うか。",
        "choices": [
          "CREATE TABLE",
          "UPDATE",
          "INSERT",
          "SELECT"
        ],
        "correct": 1,
        "reasons": [
          "新しい表を定義する。",
          "既存行の指定した列の値を変更する。",
          "新しい行を追加する。",
          "データを読み取る。"
        ],
        "reference": "https://www.postgresql.org/docs/current/sql-update.html"
      },
      {
        "number": 41,
        "category": "Web開発基礎",
        "prompt": "通販サイトの送料計算を修正した。過去に正しかった配送条件でも期待した金額になるか、変更のたびに同じ入力と期待値で確かめたい。適した方法はどれか。",
        "choices": [
          "ソースコードの整形",
          "画像の圧縮",
          "変更履歴の記録",
          "自動回帰テスト"
        ],
        "correct": 3,
        "reasons": [
          "読みやすくできるが金額は検証しない。",
          "転送量を減らしても計算結果は分からない。",
          "変更点は残るが期待値との比較は行わない。",
          "既存機能の期待値と実際の結果を繰り返し比較できる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-030-objectives/"
      },
      {
        "number": 42,
        "category": "Web開発基礎",
        "prompt": "移転先を登録していない旧商品ページへの要求に対し、サーバーが該当するページを見つけられないことを伝えるHTTPステータスはどれか。",
        "choices": [
          "500",
          "404",
          "200",
          "301"
        ],
        "correct": 1,
        "reasons": [
          "サーバー内部の予期しない問題を示す。",
          "対象のリソースが見つからないことを示す。",
          "要求が成功したことを示す。",
          "恒久的な移転を示す。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc9110.html"
      },
      {
        "number": 43,
        "category": "Web開発基礎",
        "prompt": "天気情報の応答本文がJSON形式かHTML形式かを確認したい。応答で表現のメディアタイプを示すHTTPヘッダーはどれか。",
        "choices": [
          "Content-Type",
          "Content-Length",
          "Content-Encoding",
          "Location"
        ],
        "correct": 0,
        "reasons": [
          "本文の形式をメディアタイプで示す。",
          "内容の長さをオクテット単位で示す。",
          "圧縮などに用いた符号化を示す。",
          "転送先などのURIを示す。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc9110.html"
      },
      {
        "number": 44,
        "category": "HTML",
        "prompt": "各ページの先頭に、トップや商品一覧など主要な移動先をまとめる。ナビゲーションを意味するHTML要素はどれか。",
        "choices": [
          "footer",
          "h2",
          "nav",
          "main"
        ],
        "correct": 2,
        "reasons": [
          "末尾の情報をまとめる。",
          "見出しの階層を表す。",
          "主要なリンクを集めた領域だと示せる。",
          "文書の中心となる内容を示す。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 45,
        "category": "HTML",
        "prompt": "会社案内のh1の下に、h2で「事業内容」と「沿革」がある。「事業内容」の直下に小見出しを追加するならどれが自然か。",
        "choices": [
          "h2",
          "strong",
          "h3",
          "h1"
        ],
        "correct": 2,
        "reasons": [
          "事業内容と同じ階層になる。",
          "重要性を表すが見出しの階層は作らない。",
          "h2より一段下の見出しになる。",
          "ページの大見出しと同じ階層になる。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 46,
        "category": "HTML",
        "prompt": "イベント申込用のHTMLフォームで、送信先のURLをフォーム自体に指定する属性はどれか。",
        "choices": [
          "action",
          "method",
          "enctype",
          "id"
        ],
        "correct": 0,
        "reasons": [
          "フォームデータの送信先を定める。",
          "GETやPOSTなどの送信方法を定める。",
          "送信データの符号化形式を指定する。",
          "文書内で要素を識別する。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 47,
        "category": "HTML",
        "prompt": "フォーム内に説明を開くためのボタンを置く。JavaScriptで動作を付け、押しても既定の送信や初期化が起きないようにする。button要素のtypeはどれか。",
        "choices": [
          "submit",
          "reset",
          "checkbox",
          "button"
        ],
        "correct": 3,
        "reasons": [
          "フォームの送信を行う。",
          "入力内容を初期値に戻す。",
          "inputで選択欄を作るための型だ。",
          "送信も初期化も行わない通常のボタンになる。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 48,
        "category": "CSS",
        "prompt": "同じスタイルを複数ページで共有したい。head内のlink要素で外部CSSを読み込む場合、relの値はどれか。",
        "choices": [
          "alternate",
          "stylesheet",
          "icon",
          "canonical"
        ],
        "correct": 1,
        "reasons": [
          "代替版などの関係を示し、単独では通常のCSS指定にならない。",
          "指定したファイルをスタイルシートとして関連付ける。",
          "サイトを表すアイコンを指定する。",
          "代表となるURLを示す。"
        ],
        "reference": "https://html.spec.whatwg.org/multipage/"
      },
      {
        "number": 49,
        "category": "CSS",
        "prompt": "メニュー内の項目をフレックスボックスで並べたい。親要素をブロックレベルのフレックスコンテナーにするdisplayの値はどれか。",
        "choices": [
          "none",
          "flex",
          "block",
          "inline"
        ],
        "correct": 1,
        "reasons": [
          "要素のボックス自体を生成しない。",
          "子要素をフレックスレイアウトで配置する。",
          "通常のブロックを作り、フレックス配置にはならない。",
          "通常のインラインボックスになる。"
        ],
        "reference": "https://www.w3.org/TR/css-flexbox-1/"
      },
      {
        "number": 50,
        "category": "CSS",
        "prompt": "ルート要素の文字サイズが16px、親要素は20pxのとき、子要素の文字サイズに1.5remを指定した。計算値はどれか。",
        "choices": [
          "16px",
          "20px",
          "24px",
          "30px"
        ],
        "correct": 2,
        "reasons": [
          "ルートの値をそのまま使っている。",
          "親の値をそのまま使っている。",
          "remはルートの文字サイズが基準なので16の1.5倍になる。",
          "親の20pxを基準にした値だ。"
        ],
        "reference": "https://www.w3.org/TR/css-values-4/"
      },
      {
        "number": 51,
        "category": "CSS",
        "prompt": "CSSで親の段落に文字色を指定した。内側のspanには文字色の指定が一切ない。同じ文字色になる仕組みはどれか。",
        "choices": [
          "詳細度の比較",
          "メディアクエリ",
          "ボックスモデル",
          "継承"
        ],
        "correct": 3,
        "reasons": [
          "子を対象とした複数の宣言が競合しているわけではない。",
          "画面幅などで規則を切り替える。",
          "寸法や余白を扱う。",
          "colorは子に指定がないと親の計算値を引き継ぐ。"
        ],
        "reference": "https://www.w3.org/TR/css-cascade-5/"
      },
      {
        "number": 52,
        "category": "JavaScript",
        "prompt": "JavaScriptで const に配列を代入した。配列を凍結していないとき、同じ配列に要素を追加できる理由はどれか。",
        "choices": [
          "変数への再代入が制限され、配列の中身は変更できる",
          "配列ではconstが無視される",
          "最初の一度だけ変更できる",
          "毎回自動で別の配列になる"
        ],
        "correct": 0,
        "reasons": [
          "変数が参照する配列自体はそのまま使える。",
          "別の配列への再代入は制限される。",
          "要素の変更回数を制限する宣言ではない。",
          "元の配列に追加する操作では同じ配列を使う。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide"
      },
      {
        "number": 53,
        "category": "JavaScript",
        "prompt": "JavaScriptのオブジェクトに商品名だけが入っている。継承元にも存在しないpriceプロパティを読み取った結果はどれか。",
        "choices": [
          "null",
          "空文字列",
          "undefined",
          "0"
        ],
        "correct": 2,
        "reasons": [
          "明示的にnullを設定した場合とは異なる。",
          "文字列の初期値は補われない。",
          "該当するプロパティがないときの値だ。",
          "数値の初期値が自動で補われるわけではない。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide"
      },
      {
        "number": 54,
        "category": "JavaScript",
        "prompt": "JavaScriptで for ループのカウンターを0から始め、5未満の間、毎回2ずつ増やす。本体でカウンターを変えない場合、実行される回数はどれか。",
        "choices": [
          "2回",
          "4回",
          "5回",
          "3回"
        ],
        "correct": 3,
        "reasons": [
          "初回の0も条件を満たす。",
          "4回目の6は条件を満たさない。",
          "1ずつ増やす場合の回数だ。",
          "0、2、4のとき実行し、6で終了する。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide"
      },
      {
        "number": 55,
        "category": "JavaScript",
        "prompt": "JavaScriptのswitch文で配送方法ごとに料金を決める。一致したcaseの処理後、次のcaseに進まずswitchの直後へ移る文はどれか。",
        "choices": [
          "break",
          "return",
          "default",
          "continue"
        ],
        "correct": 0,
        "reasons": [
          "最も内側のswitchを抜けて後続処理に移る。",
          "関数内なら関数自体を終了する。",
          "一致するcaseがない場合の開始位置を示す。",
          "ループの次の反復に進む文だ。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide"
      },
      {
        "number": 56,
        "category": "JavaScript",
        "prompt": "画像を切り替えたときに、取得済みのimg要素のalt属性を新しい説明に更新したい。属性名と値を渡すDOMメソッドはどれか。",
        "choices": [
          "hasAttribute",
          "setAttribute",
          "getAttribute",
          "removeAttribute"
        ],
        "correct": 1,
        "reasons": [
          "属性の有無を調べる。",
          "指定属性の値を設定し、なければ追加する。",
          "現在の属性値を読み取る。",
          "属性を取り除く。"
        ],
        "reference": "https://developer.mozilla.org/ja/docs/Web/API/Element/setAttribute"
      },
      {
        "number": 57,
        "category": "Node.jsとSQL",
        "prompt": "Node.jsを導入済みの端末で、現在のフォルダーにある集計プログラム report.js を直接起動したい。通常の指定はどれか。",
        "choices": [
          "node report.js",
          "npm init",
          "npm install",
          "node --version"
        ],
        "correct": 0,
        "reasons": [
          "Node.jsに実行するファイルを渡す。",
          "パッケージの初期設定を行う。",
          "依存パッケージなどを導入する。",
          "実行環境のバージョンを表示する。"
        ],
        "reference": "https://nodejs.org/en/learn/command-line/run-nodejs-scripts-from-the-command-line"
      },
      {
        "number": 58,
        "category": "Node.jsとSQL",
        "prompt": "Expressで画像やCSSを、毎回テンプレートで生成せずに指定フォルダーから配信したい。適した組み込みの仕組みはどれか。",
        "choices": [
          "express.json",
          "res.render",
          "app.listen",
          "express.static"
        ],
        "correct": 3,
        "reasons": [
          "JSON形式のリクエスト本文を解析する。",
          "テンプレートから表示内容を生成する。",
          "サーバーの待ち受けを開始する。",
          "指定したディレクトリの静的ファイルを配信する。"
        ],
        "reference": "https://expressjs.com/en/starter/static-files.html"
      },
      {
        "number": 59,
        "category": "Node.jsとSQL",
        "prompt": "Node.jsのsqlite3で、少数の商品を検索し、該当行をまとめて一つの配列としてコールバックで受け取りたい。Databaseのどのメソッドが適切か。",
        "choices": [
          "close",
          "all",
          "get",
          "each"
        ],
        "correct": 1,
        "reasons": [
          "データベース接続を閉じる。",
          "結果の全行を配列で受け取れる。",
          "最初の1行を受け取る。",
          "行ごとにコールバックが呼ばれる。"
        ],
        "reference": "https://github.com/TryGhost/node-sqlite3/wiki/API"
      },
      {
        "number": 60,
        "category": "Node.jsとSQL",
        "prompt": "商品表から在庫数が1以上の行だけを選びたい。SELECT文で各行に対する条件を指定する句はどれか。",
        "choices": [
          "GROUP BY",
          "LIMIT",
          "WHERE",
          "ORDER BY"
        ],
        "correct": 2,
        "reasons": [
          "同じ値の行をグループにまとめる。",
          "結果の行数を制限するが在庫数では判定しない。",
          "条件を満たす行だけを選べる。",
          "結果の表示順を指定する。"
        ],
        "reference": "https://www.postgresql.org/docs/current/queries-table-expressions.html"
      }
    ]
  }
};
