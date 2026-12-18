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
      }
    ]
  }
};
