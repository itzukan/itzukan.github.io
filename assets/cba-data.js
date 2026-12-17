window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "Backstage Software Catalog",
        "prompt": "社内の配送サービスを改修する前に、相談先となる担当チームを確認したい。各サービスの所有者を共通の形式で登録し、一覧で管理するBackstageの機能はどれか。",
        "choices": [
          "TechDocs",
          "Software Catalog",
          "Software Templates",
          "Search"
        ],
        "correct": 1,
        "reasons": [
          "技術文書を公開する機能で、担当者情報の台帳を管理するものではない。",
          "サービスなどのメタデータと所有者を一元管理でき、担当チームをたどれる。",
          "ひな型から新しいソフトウェアを作成する仕組みで、既存サービスの所有関係を管理する役割とは異なる。",
          "複数の情報源から検索できるが、所有者を登録し管理するのはカタログ側。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/"
      },
      {
        "number": 2,
        "category": "Backstage Software Catalog",
        "prompt": "決済サービスの実装と、他部署に公開する通信仕様を別々に登録する。仕様を表す種類はどれか。",
        "choices": [
          "Component",
          "Resource",
          "API",
          "Group"
        ],
        "correct": 2,
        "reasons": [
          "実装側のソフトウェアを表す。",
          "データベースなどの基盤を表す。",
          "利用側との契約を表す。",
          "組織やチームを表す。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/descriptor-format"
      },
      {
        "number": 3,
        "category": "Backstage Software Catalog",
        "prompt": "サービス名を変えずに一覧の表示名を「商品検索」にしたい。識別名と分けて指定する欄はどれか。",
        "choices": [
          "metadata.name",
          "spec.owner",
          "metadata.description",
          "metadata.title"
        ],
        "correct": 3,
        "reasons": [
          "識別に使う名前が変わる。",
          "担当者を示す欄だ。",
          "概要を説明する欄だ。",
          "人が読む表示名を設定できる。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/descriptor-format"
      },
      {
        "number": 4,
        "category": "Backstage Software Catalog",
        "prompt": "試作中のサービスと本番運用中のサービスを、Componentの標準の項目で区別したい。どれを使うか。",
        "choices": [
          "spec.lifecycle",
          "spec.type",
          "spec.system",
          "spec.owner"
        ],
        "correct": 0,
        "reasons": [
          "開発から廃止までの段階を表す。",
          "サービスやライブラリなどの種類を表す。",
          "所属するシステムを示す。",
          "責任を持つ主体を示す。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/descriptor-format"
      },
      {
        "number": 5,
        "category": "Backstage Software Catalog",
        "prompt": "受注サービスが在庫APIを呼ぶ。受注側のComponentに利用先のAPIを記録する欄はどれか。",
        "choices": [
          "spec.providesApis",
          "spec.owner",
          "spec.consumesApis",
          "spec.lifecycle"
        ],
        "correct": 2,
        "reasons": [
          "この実装が提供する側のAPIを列挙する。",
          "担当チームへの参照だ。",
          "この実装が利用するAPIを列挙する。",
          "運用段階を示す。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/descriptor-format"
      },
      {
        "number": 6,
        "category": "Backstage Development Workflow",
        "prompt": "標準の構成で開発者ごとに表示設定を試す。共有設定を編集せず、既定で追加読込されるファイルはどれか。",
        "choices": [
          "app-config.local.yaml",
          "app-config.yaml",
          "catalog-info.yaml",
          "mkdocs.yml"
        ],
        "correct": 0,
        "reasons": [
          "存在すれば共通設定に重ねて読まれる。",
          "チームで共有する基本設定だ。",
          "カタログに登録する情報を記す。",
          "文書サイトの構成を記す。"
        ],
        "reference": "https://backstage.io/docs/conf/writing"
      },
      {
        "number": 7,
        "category": "Backstage Development Workflow",
        "prompt": "共通設定の配列が「東、西」、優先度の高い設定の同じキーが「北」だけの配列だ。統合後の値はどれか。",
        "choices": [
          "東、西、北",
          "北、西",
          "東、西",
          "北"
        ],
        "correct": 3,
        "reasons": [
          "配列の末尾には追加されない。",
          "要素単位での上書きではない。",
          "優先度の低い配列は残らない。",
          "配列は高優先の値で丸ごと置き換わる。"
        ],
        "reference": "https://backstage.io/docs/conf/writing"
      },
      {
        "number": 8,
        "category": "Backstage Development Workflow",
        "prompt": "プラグインの任意の見出しを読む。未設定ならundefined、型が違えばエラーにしたい。どれを使うか。",
        "choices": [
          "getString",
          "getOptionalString",
          "getOptionalNumber",
          "getBoolean"
        ],
        "correct": 1,
        "reasons": [
          "未設定でもエラーになる。",
          "未設定を許し、文字列型を検査する。",
          "数値を期待するため見出しには合わない。",
          "真偽値用で省略も許さない。"
        ],
        "reference": "https://backstage.io/docs/conf/reading"
      },
      {
        "number": 9,
        "category": "Backstage Development Workflow",
        "prompt": "通知設定の配下に送信先と表示名がある。この階層だけをConfigとして別の処理に渡し、そこで各項目を読ませたい。どのメソッドを使うか。",
        "choices": [
          "getString",
          "getConfig",
          "getNumber",
          "getStringArray"
        ],
        "correct": 1,
        "reasons": [
          "単一の文字列を取り出す。",
          "指定した階層を起点とする設定のビューを得られる。",
          "数値を取り出す。",
          "文字列の配列を読むため、名前付きの項目を持つ設定には合わない。"
        ],
        "reference": "https://backstage.io/docs/conf/reading"
      },
      {
        "number": 10,
        "category": "Backstage Development Workflow",
        "prompt": "新しいフロントエンドで自動検出が有効だ。対応するプラグインをアプリの依存関係に追加した後、登録を担う仕組みはどれか。",
        "choices": [
          "Feature discovery",
          "Catalog ingestion",
          "Search indexing",
          "TechDocs generation"
        ],
        "correct": 0,
        "reasons": [
          "対応する機能を自動で見つけて組み込む。",
          "カタログ情報を取り込む。",
          "検索用の索引を作る。",
          "技術文書を生成する。"
        ],
        "reference": "https://backstage.io/docs/frontend-system/building-apps/installing-plugins"
      },
      {
        "number": 11,
        "category": "Backstage Infrastructure",
        "prompt": "CIで作ったバックエンドの配布物を使い、コンテナ内での再ビルドを省きたい。どの方針が合うか。",
        "choices": [
          "Docker内でソースから全体をビルドする",
          "文書だけをイメージに含める",
          "コンテナの起動ごとにコンパイルする",
          "ホスト側でビルドして成果物をイメージに含める"
        ],
        "correct": 3,
        "reasons": [
          "配布物の作成が重複する。",
          "バックエンドが入らない。",
          "起動のたびに処理が発生する。",
          "CIのビルド結果を再利用できる。"
        ],
        "reference": "https://backstage.io/docs/deployment/docker"
      },
      {
        "number": 12,
        "category": "Backstage Infrastructure",
        "prompt": "ログインした社員のうち、担当者だけが対象の操作を行える設計にする。許可の判断基準を置く先はどれか。",
        "choices": [
          "サインイン画面",
          "検索の絞り込み条件",
          "権限ポリシー",
          "画面のテーマ"
        ],
        "correct": 2,
        "reasons": [
          "本人確認の入口を提供する。",
          "検索結果の表示範囲を選ぶ。",
          "要求された操作と利用者に応じて許否を決める。",
          "外観を制御する。"
        ],
        "reference": "https://backstage.io/docs/permissions/overview"
      },
      {
        "number": 13,
        "category": "Backstage Infrastructure",
        "prompt": "社内の外部認証プロバイダーで確認された利用者をBackstageの利用者IDに対応付けたい。何を設計するか。",
        "choices": [
          "検索インデクサー",
          "テンプレートの出力",
          "文書ジェネレーター",
          "サインインリゾルバー"
        ],
        "correct": 3,
        "reasons": [
          "検索文書を索引に書き込む。",
          "作成後のリンクなどを示す。",
          "文書を閲覧用に変換する。",
          "外部の認証結果から利用者の識別情報を決める。"
        ],
        "reference": "https://backstage.io/docs/auth/"
      },
      {
        "number": 14,
        "category": "Backstage Infrastructure",
        "prompt": "共通の設定オブジェクトに色と見出しがある。上位設定で同じオブジェクトの色だけを変えた。見出しはどうなるか。",
        "choices": [
          "共通の見出しが残る",
          "見出しも削除される",
          "色と同じ値になる",
          "見出しが配列になる"
        ],
        "correct": 0,
        "reasons": [
          "オブジェクトは内部のキーまで統合される。",
          "オブジェクト全体の置換にはならない。",
          "別のキーには代入されない。",
          "統合で文字列の型は変わらない。"
        ],
        "reference": "https://backstage.io/docs/conf/writing"
      },
      {
        "number": 15,
        "category": "Customizing Backstage",
        "prompt": "運用手順をコードと同じリポジトリのMarkdownで保守し、ポータル内で読めるようにしたい。どれを使うか。",
        "choices": [
          "Software Templates",
          "Permission Policy",
          "TechDocs",
          "Search Collator"
        ],
        "correct": 2,
        "reasons": [
          "新しいプロジェクトなどを生成する。",
          "操作の許可を判定する。",
          "コードとともに管理する文書を掲載できる。",
          "検索のために文書を集める。"
        ],
        "reference": "https://backstage.io/docs/features/techdocs/"
      },
      {
        "number": 16,
        "category": "Customizing Backstage",
        "prompt": "新規サービスの作成画面でチーム名を必須入力にしたい。テンプレートのどこに入力フォームの定義を置くか。",
        "choices": [
          "spec.steps",
          "spec.parameters",
          "spec.output",
          "metadata.name"
        ],
        "correct": 1,
        "reasons": [
          "入力後の処理を並べる。",
          "入力項目や必須条件を定義する。",
          "処理完了時の表示内容を指定する。",
          "テンプレート自体を識別する。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-templates"
      },
      {
        "number": 17,
        "category": "Customizing Backstage",
        "prompt": "ひな型の展開後にリポジトリを作成する。実行するアクションの順序を決める欄はどれか。",
        "choices": [
          "spec.steps",
          "spec.parameters",
          "spec.output",
          "spec.owner"
        ],
        "correct": 0,
        "reasons": [
          "各処理を実行順に定義する。",
          "利用者からの入力を定義する。",
          "実行結果を案内する。",
          "テンプレートの管理主体を示す。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-templates"
      },
      {
        "number": 18,
        "category": "Customizing Backstage",
        "prompt": "プロジェクト作成が成功した後の画面に、生成したリポジトリへのリンクを出したい。表示先を定義するのはどれか。",
        "choices": [
          "metadata.description",
          "spec.parameters",
          "spec.type",
          "spec.output.links"
        ],
        "correct": 3,
        "reasons": [
          "作成前にも読める概要だ。",
          "実行前の入力欄だ。",
          "生成するものの種類を示す。",
          "実行結果へのリンクを提示できる。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-templates"
      },
      {
        "number": 19,
        "category": "Customizing Backstage",
        "prompt": "社内用語集を検索対象に追加する。用語集から項目を読み出して検索文書を供給する担当はどれか。",
        "choices": [
          "Decorator",
          "Indexer",
          "Collator",
          "Search Page"
        ],
        "correct": 2,
        "reasons": [
          "収集済みの文書を加工する。",
          "文書を検索索引に書き込む。",
          "情報源から文書を収集する。",
          "利用者に検索画面を提供する。"
        ],
        "reference": "https://backstage.io/docs/features/search/concepts"
      },
      {
        "number": 20,
        "category": "Customizing Backstage",
        "prompt": "検索文書の収集後、索引へ書き込む前に各文書へ部門情報を付けたい。中間処理に適したものはどれか。",
        "choices": [
          "Scheduler",
          "Decorator",
          "Search Page",
          "Search Engine"
        ],
        "correct": 1,
        "reasons": [
          "処理を実行する時期を管理する。",
          "収集と索引作成の間で情報を補える。",
          "検索結果を表示する。",
          "検索の実行を担い、指定した中間加工の部品とは異なる。"
        ],
        "reference": "https://backstage.io/docs/features/search/concepts"
      }
    ]
  }
};
