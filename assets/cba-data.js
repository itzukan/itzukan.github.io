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
      },
      {
        "number": 21,
        "category": "Backstage Software Catalog",
        "prompt": "二つの子会社がそれぞれ独立したComponentをbillingという名前で管理している。同じカタログで両方の名前と種類を維持し、識別子の衝突を防ぐにはどの項目を会社ごとに分けるか。",
        "choices": [
          "metadata.title",
          "spec.owner",
          "metadata.namespace",
          "metadata.description"
        ],
        "correct": 2,
        "reasons": [
          "表示名は識別子に含まれない。",
          "担当者が異なっても識別子は変わらない。",
          "種類、名前空間、名前の組み合わせで識別するため、名前空間を分ければ区別できる。",
          "概要の違いは識別に使われない。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/descriptor-format"
      },
      {
        "number": 22,
        "category": "Backstage Infrastructure",
        "prompt": "共通設定にある任意の告知文を、検証環境だけ未設定として扱いたい。上位のYAMLで同じキーに指定する値はどれか。",
        "choices": [
          "null",
          "空文字列",
          "false",
          "空の配列"
        ],
        "correct": 0,
        "reasons": [
          "下位設定に戻らず、値が存在しない扱いになる。",
          "空でも文字列は設定されている。",
          "真偽値が設定され、文字列とは型も異なる。",
          "要素がなくても配列として値が残る。"
        ],
        "reference": "https://backstage.io/docs/conf/writing"
      },
      {
        "number": 23,
        "category": "Customizing Backstage",
        "prompt": "社内検索の索引を定期更新する。収集と加工の処理はできている。更新ジョブをいつ起動するかを担うのはどれか。",
        "choices": [
          "Collator",
          "Decorator",
          "Search Page",
          "Scheduler"
        ],
        "correct": 3,
        "reasons": [
          "文書を情報源から集める。",
          "文書を索引に渡す前に加工する。",
          "利用者が検索するための画面だ。",
          "タスクの実行時期を管理し、定期的に索引を作り直せる。"
        ],
        "reference": "https://backstage.io/docs/features/search/concepts"
      },
      {
        "number": 24,
        "category": "Backstage Development Workflow",
        "prompt": "設定の最上位にある app の中から、文字列 baseUrl を読みたい。getString に渡すキーはどれか。",
        "choices": [
          "baseUrl.app",
          "app.baseUrl",
          "baseUrl",
          "app"
        ],
        "correct": 1,
        "reasons": [
          "階層の順序が逆だ。",
          "ドットで親から子へキーをつなぐと同じ設定を参照できる。",
          "最上位のキーを参照してしまう。",
          "appは複数の設定を含むオブジェクトだ。"
        ],
        "reference": "https://backstage.io/docs/conf/reading"
      },
      {
        "number": 25,
        "category": "Backstage Development Workflow",
        "prompt": "社内のリリース予定を表示するプラグインを作る。既存のBackstageリポジトリで種類を選び、初期ファイルを生成する操作はどれか。",
        "choices": [
          "yarn start",
          "yarn test",
          "yarn install",
          "yarn new"
        ],
        "correct": 3,
        "reasons": [
          "既存の開発環境を起動する。",
          "作成済みのテストを実行する。",
          "依存パッケージをそろえる。",
          "対話形式でプラグインの種類を選び、ひな型を作れる。"
        ],
        "reference": "https://backstage.io/docs/plugins/create-a-plugin/"
      },
      {
        "number": 26,
        "category": "Backstage Development Workflow",
        "prompt": "生成したフロントエンドプラグインだけを素早く画面確認したい。単独開発用の構成を利用するにはどうするか。",
        "choices": [
          "プラグインのディレクトリで開発サーバーを起動する",
          "ルートからポータル全体を起動する",
          "パッケージを配布用にビルドする",
          "カタログに担当者を登録する"
        ],
        "correct": 0,
        "reasons": [
          "同梱の開発用アプリで対象を単独表示できる。",
          "全体の結合確認になり、単独起動の要件に合わない。",
          "成果物は作れるが画面は起動しない。",
          "担当情報を追加しても動作確認用の画面は開かない。"
        ],
        "reference": "https://backstage.io/docs/plugins/create-a-plugin/"
      },
      {
        "number": 27,
        "category": "Backstage Development Workflow",
        "prompt": "各チームがプラグインごとにビルド設定を保守している。Backstage標準の開発ツールで設定の重複を減らすには何を共通利用するか。",
        "choices": [
          "TechDocs Reader",
          "Software Catalog",
          "Backstage CLI",
          "Search Engine"
        ],
        "correct": 2,
        "reasons": [
          "生成済みの文書を読む画面だ。",
          "ソフトウェアの情報を管理する。",
          "ビルドなどの共通処理をツール側に集約できる。",
          "索引に対する検索を担う。"
        ],
        "reference": "https://backstage.io/docs/tooling/cli/overview/"
      },
      {
        "number": 28,
        "category": "Backstage Development Workflow",
        "prompt": "設定を追加した開発者が、文字列を期待する項目に数値を渡すミスを設定検証で検出したい。何に型を記すか。",
        "choices": [
          "カタログのタグ",
          "プラグインの設定スキーマ",
          "文書の目次",
          "画面の配色定義"
        ],
        "correct": 1,
        "reasons": [
          "分類用で構成値の検査には使わない。",
          "構成値が満たすべき型を宣言できる。",
          "読む順序を示すだけだ。",
          "外観を指定するもので入力型を検証しない。"
        ],
        "reference": "https://backstage.io/docs/conf/defining/"
      },
      {
        "number": 29,
        "category": "Backstage Infrastructure",
        "prompt": "運用チームが別途管理するPostgreSQLに接続する。Backstageのデータベース設定で使うクライアント名はどれか。",
        "choices": [
          "embedded-postgres",
          "pg",
          "mysql",
          "sqlite3"
        ],
        "correct": 1,
        "reasons": [
          "組み込みのデータベースを使う構成だ。",
          "外部のPostgreSQL用に接続先を設定できる。",
          "別のデータベース製品向けだ。",
          "SQLite用でPostgreSQLには接続しない。"
        ],
        "reference": "https://backstage.io/docs/getting-started/config/database/"
      },
      {
        "number": 30,
        "category": "Backstage Infrastructure",
        "prompt": "大きな手順書を更新するたびに、最初の閲覧者が生成を待っている。TechDocsの推奨本番構成ではいつ生成するか。",
        "choices": [
          "最初の閲覧要求で生成する",
          "読者がページを移動するたびに生成する",
          "文書を管理するリポジトリのCIで生成する",
          "各読者のブラウザー起動時に生成する"
        ],
        "correct": 2,
        "reasons": [
          "現在の待ち時間が残る。",
          "閲覧時の作業がさらに増える。",
          "更新に合わせて静的ファイルを用意できる。",
          "同じ文書の生成を読者ごとに繰り返す。"
        ],
        "reference": "https://backstage.io/docs/features/techdocs/architecture/"
      },
      {
        "number": 31,
        "category": "Backstage Infrastructure",
        "prompt": "複数のTechDocs配信サーバーが同じ生成済み文書を読み、個々のサーバーを交換しても参照を続けたい。保存先はどれがよいか。",
        "choices": [
          "共有のオブジェクトストレージ",
          "生成ジョブの一時領域",
          "各サーバーの一時ディスク",
          "閲覧者のキャッシュ"
        ],
        "correct": 0,
        "reasons": [
          "配信サーバーと独立して成果物を保持できる。",
          "ジョブ終了後の保持が保証されない。",
          "交換時に失われ、内容の同期も必要だ。",
          "他の閲覧者へ配信する共通の保管先にならない。"
        ],
        "reference": "https://backstage.io/docs/features/techdocs/architecture/"
      },
      {
        "number": 32,
        "category": "Backstage Infrastructure",
        "prompt": "設定に公開用の表示名とサーバー専用の接続情報が混在する。フロントエンドに必要な値だけを渡す方針はどれか。",
        "choices": [
          "親全体を子孫まで公開する",
          "表示名もバックエンド専用にする",
          "項目の並び順だけ変える",
          "表示名の項目だけにfrontendの可視性を指定する"
        ],
        "correct": 3,
        "reasons": [
          "接続情報まで対象に含まれる。",
          "ブラウザー側で必要な値を読めない。",
          "順序は可視性を制御しない。",
          "スキーマで公開する値を限定できる。"
        ],
        "reference": "https://backstage.io/docs/conf/defining/"
      },
      {
        "number": 33,
        "category": "Backstage Software Catalog",
        "prompt": "注文受付APIと処理サービス、注文用DBを、一つの機能を提供するまとまりとしてカタログで表す。どの種類が合うか。",
        "choices": [
          "Resource",
          "API",
          "System",
          "User"
        ],
        "correct": 2,
        "reasons": [
          "DBなど個々の基盤を表す。",
          "外部に示すインターフェースを表す。",
          "協調して機能を提供する複数の要素を束ねる。",
          "利用者など個人を表す。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/system-model/"
      },
      {
        "number": 34,
        "category": "Backstage Software Catalog",
        "prompt": "決済、請求、返金の各Systemを経理という事業領域にまとめたい。どの種類を追加するか。",
        "choices": [
          "Domain",
          "Group",
          "Component",
          "API"
        ],
        "correct": 0,
        "reasons": [
          "業務上の境界に沿って複数のシステムをまとめられる。",
          "組織のチームなどを表す。",
          "個別のソフトウェアを表す。",
          "システム間の契約を表す。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/system-model/"
      },
      {
        "number": 35,
        "category": "Backstage Software Catalog",
        "prompt": "画像処理サービスが利用するストレージバケットを、実装とは別の基盤要素として台帳に載せたい。どの種類が適切か。",
        "choices": [
          "Component",
          "Domain",
          "Group",
          "Resource"
        ],
        "correct": 3,
        "reasons": [
          "サービスなどのソフトウェアそのものを表す。",
          "事業領域を表す。",
          "担当組織を表す。",
          "ソフトウェアの動作を支える基盤を表す。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/system-model/"
      },
      {
        "number": 36,
        "category": "Customizing Backstage",
        "prompt": "テンプレートで移行理由を数行に分けて記入させたい。文字列の入力欄に指定するウィジェットはどれか。",
        "choices": [
          "radio",
          "textarea",
          "checkboxes",
          "password"
        ],
        "correct": 1,
        "reasons": [
          "候補を一つ選ぶ操作に向く。",
          "改行を含む長文の入力に向く。",
          "複数の候補を選ぶ操作に向く。",
          "入力内容を隠す用途だ。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/input-examples/"
      },
      {
        "number": 37,
        "category": "Customizing Backstage",
        "prompt": "テンプレートで複数の通知先を同時に選ばせたい。候補を常に並べ、選択結果を重複のない配列で受け取る構成はどれか。",
        "choices": [
          "一意な要素の配列とチェックボックス",
          "単一の文字列とラジオボタン",
          "真偽値と一つのチェック欄",
          "数値とスライダー"
        ],
        "correct": 0,
        "reasons": [
          "候補ごとに選択でき、複数の値を受け取れる。",
          "選べる値が一つに限られる。",
          "選択先の一覧を表現できない。",
          "量の指定向けで通知先の組を選べない。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/input-examples/"
      },
      {
        "number": 38,
        "category": "Customizing Backstage",
        "prompt": "TechDocsでMarkdownから閲覧用の静的サイトを作る。標準構成でHTMLなどの生成を担うのはどれか。",
        "choices": [
          "TechDocs Reader",
          "オブジェクトストレージ",
          "カタログの所有者情報",
          "MkDocs"
        ],
        "correct": 3,
        "reasons": [
          "文書を閲覧する画面だ。",
          "生成されたファイルを保存する。",
          "管理担当を示すデータだ。",
          "文書のソースを静的サイトに変換する。"
        ],
        "reference": "https://backstage.io/docs/features/techdocs/architecture/"
      },
      {
        "number": 39,
        "category": "Customizing Backstage",
        "prompt": "TechDocsの推奨構成で、Readerが生成済みの文書サイトを要求する相手はどれか。",
        "choices": [
          "CIのビルドジョブ",
          "techdocs-backend",
          "検索インデクサー",
          "テンプレートの実行処理"
        ],
        "correct": 1,
        "reasons": [
          "文書をあらかじめ作成する。",
          "保存された文書を取得して閲覧画面へ届ける。",
          "検索用の索引を更新する。",
          "新規プロジェクトの作成などを担う。"
        ],
        "reference": "https://backstage.io/docs/features/techdocs/architecture/"
      },
      {
        "number": 40,
        "category": "Customizing Backstage",
        "prompt": "サービス作成フォームで、三つの運用区分をすべて表示し、必ず一つだけ選ばせたい。どの定義が適切か。",
        "choices": [
          "任意の単一列挙値をラジオボタンで表示する",
          "複数選択できるチェック欄を並べる",
          "必須の単一列挙値をラジオボタンで表示する",
          "必須の自由記述欄にする"
        ],
        "correct": 2,
        "reasons": [
          "未選択でも進めてしまう。",
          "同時に二つ以上選べる。",
          "候補を並べた状態で一つに限定でき、未選択も防げる。",
          "候補外の記述を制限できない。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/input-examples/"
      }
    ]
  }
};
