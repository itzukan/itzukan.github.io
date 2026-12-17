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
      },
      {
        "number": 41,
        "category": "Backstage Software Catalog",
        "prompt": "社内の監視プラグインが、サービスごとに異なるダッシュボードIDを専用のキーで読み取る。分類用タグと区別して、この連携情報を記録する欄はどれか。",
        "choices": [
          "metadata.tags",
          "metadata.annotations",
          "spec.lifecycle",
          "metadata.title"
        ],
        "correct": 1,
        "reasons": [
          "タグは分類に使う文字列の一覧だ。",
          "連携先が利用する情報をキーと値の組で記録できる。",
          "開発中や本番運用中などの段階を表す。",
          "人が読むための表示名だ。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/descriptor-format"
      },
      {
        "number": 42,
        "category": "Backstage Development Workflow",
        "prompt": "月次の保守で、複数のBackstageパッケージを同じリリース系列にそろえて更新したい。専用のCLI機能はどれか。",
        "choices": [
          "yarn new",
          "yarn start",
          "yarn test",
          "versions:bump"
        ],
        "correct": 3,
        "reasons": [
          "新規のひな型を生成する。",
          "開発環境を起動する。",
          "テストを実行する。",
          "関連する依存パッケージをリリースに合わせて更新する。"
        ],
        "reference": "https://backstage.io/docs/getting-started/keeping-backstage-updated/"
      },
      {
        "number": 43,
        "category": "Backstage Development Workflow",
        "prompt": "検証環境で承認された特定のリリースに合わせたい。versions:bumpで更新先を固定する指定はどれか。",
        "choices": [
          "--release に対象の版を渡す",
          "更新先を省略する",
          "--release に next を渡す",
          "実行日を記録するだけにする"
        ],
        "correct": 0,
        "reasons": [
          "検証したリリースを明示できる。",
          "標準では最新のmain系列が選ばれる。",
          "先行版の系列を追うため固定にならない。",
          "作業記録だけでは更新先を指定できない。"
        ],
        "reference": "https://backstage.io/docs/getting-started/keeping-backstage-updated/"
      },
      {
        "number": 44,
        "category": "Backstage Development Workflow",
        "prompt": "テンプレートの開発中に、この環境に登録されたアクションの一覧を確認したい。標準の確認先はどこか。",
        "choices": [
          "/catalog",
          "/docs",
          "/create/actions",
          "/search"
        ],
        "correct": 2,
        "reasons": [
          "登録済みのソフトウェアなどを探す画面だ。",
          "技術文書を閲覧する入口だ。",
          "実際に登録されたアクションを一覧できる。",
          "複数の情報源を検索する画面だ。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/builtin-actions/"
      },
      {
        "number": 45,
        "category": "Backstage Development Workflow",
        "prompt": "既存プラグインが提供する拡張点に、社内用の処理を追加したい。プラグイン本体と分けて開発する単位はどれか。",
        "choices": [
          "カタログのグループ",
          "バックエンドモジュール",
          "設定スキーマ",
          "フロントエンドのテーマ"
        ],
        "correct": 1,
        "reasons": [
          "組織のまとまりを表す。",
          "対象のプラグインに機能を追加できる。",
          "構成値の型を定義する。",
          "表示の配色などを指定する。"
        ],
        "reference": "https://backstage.io/docs/backend-system/architecture/index/"
      },
      {
        "number": 46,
        "category": "Backstage Infrastructure",
        "prompt": "二つの異なるバックエンドプラグインの拡張点を使いたい。モジュールをどう分けるか。",
        "choices": [
          "一つのモジュールから両方を直接拡張する",
          "対象プラグインごとにモジュールを分ける",
          "対象と切り離した別サーバーにモジュールだけ置く",
          "利用者ごとに同じモジュールを複製する"
        ],
        "correct": 1,
        "reasons": [
          "対象が二つになるため制約に合わない。",
          "一つのモジュールが利用できる拡張点は一つのプラグインに属する。",
          "拡張対象と一緒に配備する必要がある。",
          "利用者の区分では対象プラグインを分離できない。"
        ],
        "reference": "https://backstage.io/docs/backend-system/architecture/index/"
      },
      {
        "number": 47,
        "category": "Backstage Infrastructure",
        "prompt": "バックエンド用プラグインのパッケージを導入した。起動時に明示的に組み込む構成で、開始前に行うことはどれか。",
        "choices": [
          "ナビゲーションにリンクを追加する",
          "担当グループを変更する",
          "backend.add で機能を登録する",
          "文書を再生成する"
        ],
        "correct": 2,
        "reasons": [
          "入口だけではサーバー機能は登録されない。",
          "台帳上の担当が変わるだけだ。",
          "開始時に読み込む機能として組み込める。",
          "更新されるのは閲覧資料だ。"
        ],
        "reference": "https://backstage.io/docs/backend-system/building-backends/index/"
      },
      {
        "number": 48,
        "category": "Backstage Infrastructure",
        "prompt": "配備先ごとに異なる案内文を一つのテキストファイルから文字列として読みたい。JSONやYAMLとして解釈しない指定はどれか。",
        "choices": [
          "$file",
          "$include",
          "$env",
          "metadata.links"
        ],
        "correct": 0,
        "reasons": [
          "ファイルの内容を文字列として取り込む。",
          "構造化した設定を読み込む用途だ。",
          "環境変数から値を読む。",
          "カタログで関連先を案内する欄だ。"
        ],
        "reference": "https://backstage.io/docs/conf/writing/"
      },
      {
        "number": 49,
        "category": "Backstage Infrastructure",
        "prompt": "共有のJSONファイルから画面設定の一部分だけを取り込みたい。対象のキーを指定できる構成はどれか。",
        "choices": [
          "$file にファイル名だけを渡す",
          "$env にファイル名を渡す",
          "ファイルの場所を通常の文字列として書く",
          "$include の参照先に # とキーのパスを付ける"
        ],
        "correct": 3,
        "reasons": [
          "全文が文字列になる。",
          "その名前の環境変数を参照する。",
          "場所の文字列が値になり、中身は読み込まれない。",
          "構造化ファイルの部分を選択できる。"
        ],
        "reference": "https://backstage.io/docs/conf/writing/"
      },
      {
        "number": 50,
        "category": "Backstage Software Catalog",
        "prompt": "同名のサービスが複数ある。種類がComponent、名前空間がeast、名前がshopの完全な参照はどれか。",
        "choices": [
          "component:shop/east",
          "east:component/shop",
          "component:east/shop",
          "component:shop"
        ],
        "correct": 2,
        "reasons": [
          "名前と名前空間が逆だ。",
          "eastが種類として扱われる。",
          "種類、名前空間、名前の順で指定する。",
          "名前空間が省略され、eastを明示できない。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/references/"
      },
      {
        "number": 51,
        "category": "Backstage Software Catalog",
        "prompt": "共通基盤チームが管理する固定URLの記述ファイルを、環境構築時から必ずカタログの取込元にしたい。何を設定するか。",
        "choices": [
          "catalog.locations",
          "metadata.links",
          "spec.owner",
          "metadata.tags"
        ],
        "correct": 0,
        "reasons": [
          "静的な取込元を構成ファイルで指定できる。",
          "閲覧用のリンクを付ける欄だ。",
          "責任を持つ担当を指定する。",
          "検索や分類に使うラベルを付ける。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/configuration/"
      },
      {
        "number": 52,
        "category": "Backstage Software Catalog",
        "prompt": "記述ファイルの移動で取込元を失った項目を、整理担当が調査するまで残したい。孤立した項目に対してどの扱いを選ぶか。",
        "choices": [
          "自動削除して検索索引だけを更新する",
          "表示名だけを変更する",
          "担当者だけを変更する",
          "自動削除を止めて保持する"
        ],
        "correct": 3,
        "reasons": [
          "調べたい項目が台帳からなくなる。",
          "孤立時の処理は変わらない。",
          "担当者を付けても取込元の関係は復元されない。",
          "参照元を失った後も項目を確認できる。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/configuration/"
      },
      {
        "number": 53,
        "category": "Customizing Backstage",
        "prompt": "新規サービスの作成時に、担当チームをカタログから選ばせたい。専用の入力フィールドはどれか。",
        "choices": [
          "RepoUrlPicker",
          "OwnerPicker",
          "textarea",
          "password"
        ],
        "correct": 1,
        "reasons": [
          "リポジトリの場所を選ぶ。",
          "所有者候補のエンティティを選択できる。",
          "自由記述で候補を参照しない。",
          "伏せ字での入力に使う。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-templates/"
      },
      {
        "number": 54,
        "category": "Customizing Backstage",
        "prompt": "プロジェクト作成フォームでGitホストや組織名、リポジトリ名をまとめて指定させたい。何を使うか。",
        "choices": [
          "RepoUrlPicker",
          "OwnerPicker",
          "metadata.name",
          "spec.type"
        ],
        "correct": 0,
        "reasons": [
          "リポジトリの作成先を構成する値を入力できる。",
          "カタログ上の所有者を選ぶ。",
          "テンプレート自体の識別名だ。",
          "生成するソフトウェアの種類を示す。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-templates/"
      },
      {
        "number": 55,
        "category": "Customizing Backstage",
        "prompt": "入力されたサービス名をひな型に埋め込み、作業領域にファイルを生成したい。どのアクションを使うか。",
        "choices": [
          "publish:github",
          "catalog:register",
          "debug:log",
          "fetch:template"
        ],
        "correct": 3,
        "reasons": [
          "用意したファイルをGitHubへ公開する段階だ。",
          "記述ファイルをカタログに登録する。",
          "メッセージを記録する。",
          "ひな型を取得し、渡された値で展開する。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-templates/"
      },
      {
        "number": 56,
        "category": "Customizing Backstage",
        "prompt": "作成済みのリポジトリにある記述ファイルを使い、生成したサービスを台帳に載せたい。最後に使うアクションはどれか。",
        "choices": [
          "fetch:template",
          "catalog:register",
          "publish:github",
          "debug:log"
        ],
        "correct": 1,
        "reasons": [
          "ひな型の展開を行う。",
          "記述ファイルの場所をカタログに登録する。",
          "GitHubに成果物を配置する。",
          "経過を記録するだけだ。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-templates/"
      },
      {
        "number": 57,
        "category": "Customizing Backstage",
        "prompt": "テンプレートの後続処理で、先に実行した公開ステップの出力を参照したい。表示名を変えても参照できるよう、どの値を固定するか。",
        "choices": [
          "ステップのname",
          "テンプレートのタイトル",
          "ステップのid",
          "フォームの説明文"
        ],
        "correct": 2,
        "reasons": [
          "利用者向けの説明名だ。",
          "作成画面に表示する名称だ。",
          "出力の参照に使う識別子だ。",
          "入力者への案内で処理を識別しない。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-templates/"
      },
      {
        "number": 58,
        "category": "Customizing Backstage",
        "prompt": "カタログの記述ファイルと同じディレクトリにmkdocs.ymlがある。TechDocsの参照先に使う相対指定はどれか。",
        "choices": [
          "dir:.",
          "dir:..",
          "dir:./docs",
          "dir:./site"
        ],
        "correct": 0,
        "reasons": [
          "記述ファイルがあるディレクトリを指す。",
          "一つ上の階層を指す。",
          "docsという子ディレクトリを指す。",
          "siteという子ディレクトリを指す。"
        ],
        "reference": "https://backstage.io/docs/features/techdocs/how-to-guides/"
      },
      {
        "number": 59,
        "category": "Customizing Backstage",
        "prompt": "テンプレートのフォームで、初めて使う人に入力例を案内したい。値は未入力のまま、欄内に薄いヒントを出す指定はどれか。",
        "choices": [
          "default",
          "required",
          "title",
          "ui:placeholder"
        ],
        "correct": 3,
        "reasons": [
          "初期値そのものが入る。",
          "入力を必須にする指定だ。",
          "項目名を表示する。",
          "値を設定せず入力の手がかりを表示する。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/input-examples/"
      },
      {
        "number": 60,
        "category": "Customizing Backstage",
        "prompt": "ひな型に渡す値として、フォームで入力したnameを読みたい。式の中でどの参照を使うか。",
        "choices": [
          "steps.name",
          "metadata.name",
          "parameters.name",
          "spec.owner"
        ],
        "correct": 2,
        "reasons": [
          "ステップ側を起点にするため入力値を指さない。",
          "テンプレートの識別名と混同している。",
          "フォームから渡されたnameを参照する。",
          "テンプレートの担当を示す欄だ。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-templates/"
      },
      {
        "number": 61,
        "category": "Backstage Infrastructure",
        "prompt": "起動時に --config で共通設定、次に検証用設定を指定した。同じキーに共通側は「青」、検証側は「緑」と記載し、環境変数による上書きはない。読み込まれる値はどれか。",
        "choices": [
          "緑",
          "青",
          "青と緑の配列",
          "未設定"
        ],
        "correct": 0,
        "reasons": [
          "後に指定した設定ファイルの優先度が高い。",
          "先に指定した共通側の値は置き換わる。",
          "文字列同士は配列に統合されない。",
          "両方で値が指定されており、キーは消えない。"
        ],
        "reference": "https://backstage.io/docs/conf/writing/"
      },
      {
        "number": 62,
        "category": "Backstage Development Workflow",
        "prompt": "レビュー前に、変更したプラグイン一つのテストだけをそのパッケージ内で実行したい。Backstage CLIで目的に合うものはどれか。",
        "choices": [
          "repo test",
          "package test",
          "package lint",
          "package build"
        ],
        "correct": 1,
        "reasons": [
          "プロジェクト全体が対象になる。",
          "対象パッケージに限ってテストする。",
          "ソースの規則違反を検査する。",
          "配布用の成果物を作る。"
        ],
        "reference": "https://backstage.io/docs/tooling/cli/commands/"
      },
      {
        "number": 63,
        "category": "Backstage Development Workflow",
        "prompt": "共通のコード規約を変更した。すべてのパッケージを対象に静的な規則違反を確認するにはどれを使うか。",
        "choices": [
          "package lint",
          "repo test",
          "repo lint",
          "config:check"
        ],
        "correct": 2,
        "reasons": [
          "一つのパッケージに範囲が限られる。",
          "テストを実行する処理だ。",
          "リポジトリ内の全パッケージが検査対象だ。",
          "設定ファイルとスキーマを検証する。"
        ],
        "reference": "https://backstage.io/docs/tooling/cli/commands/"
      },
      {
        "number": 64,
        "category": "Backstage Development Workflow",
        "prompt": "本番用設定の変更をレビューしている。構成が読み込めてスキーマにも合うことを自動で判定するにはどれを使うか。",
        "choices": [
          "config:docs",
          "config:schema",
          "package build",
          "config:check"
        ],
        "correct": 3,
        "reasons": [
          "設定の参考文書を閲覧する。",
          "検査基準となるスキーマを表示する。",
          "パッケージの成果物を作る。",
          "読込とスキーマへの適合を検査する。"
        ],
        "reference": "https://backstage.io/docs/tooling/cli/commands/"
      },
      {
        "number": 65,
        "category": "Backstage Development Workflow",
        "prompt": "ひな型の変更を提出する前に、リポジトリを実際に作らずソフトウェアテンプレートを検証したい。どのCLI機能が合うか。",
        "choices": [
          "template dry-run",
          "config:schema",
          "package lint",
          "versions:bump"
        ],
        "correct": 0,
        "reasons": [
          "変更を適用せずテンプレートを検証する。",
          "アプリの設定スキーマを出力する。",
          "パッケージのコード規則を検査する。",
          "依存パッケージの版を更新する。"
        ],
        "reference": "https://backstage.io/docs/tooling/cli/commands/"
      },
      {
        "number": 66,
        "category": "Backstage Development Workflow",
        "prompt": "独自アクションで試行時に外部登録を行わない分岐を実装した。実行基盤に試行対応を明示する定義はどれか。",
        "choices": [
          "description に試行可能と書く",
          "入力項目を任意にする",
          "出力項目を追加する",
          "supportsDryRun を true にする"
        ],
        "correct": 3,
        "reasons": [
          "人向けの説明だけでは対応フラグは変わらない。",
          "入力の必須条件と試行対応は別だ。",
          "返す情報を増やしても対応の宣言にはならない。",
          "アクションが試行実行に対応すると宣言する。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/dry-run-testing/"
      },
      {
        "number": 67,
        "category": "Backstage Infrastructure",
        "prompt": "配備構成によって宛先が変わる。バックエンドから別のプラグインを呼ぶ際、接続先を解決する標準サービスはどれか。",
        "choices": [
          "Scheduler",
          "Logger",
          "Discovery",
          "Lifecycle"
        ],
        "correct": 2,
        "reasons": [
          "バックグラウンド処理の実行を調整する。",
          "動作の記録を残す。",
          "プラグイン間通信に必要な宛先を調べる。",
          "起動や終了に合わせて処理を呼ぶ。"
        ],
        "reference": "https://backstage.io/docs/backend-system/core-services/index/"
      },
      {
        "number": 68,
        "category": "Backstage Infrastructure",
        "prompt": "あるプラグインだけで開いた接続を、そのプラグインの終了に合わせて閉じたい。処理を登録するサービスはどれか。",
        "choices": [
          "Root Lifecycle",
          "Lifecycle",
          "Discovery",
          "Scheduler"
        ],
        "correct": 1,
        "reasons": [
          "バックエンド全体の起動と終了が対象だ。",
          "プラグイン単位の終了処理を登録できる。",
          "通信先を解決する。",
          "定期処理などの実行時期を管理する。"
        ],
        "reference": "https://backstage.io/docs/backend-system/core-services/index/"
      },
      {
        "number": 69,
        "category": "Backstage Infrastructure",
        "prompt": "複数台のバックエンドで毎晩一度、社内の集計データを更新したい。分散環境での定期処理を担当するのはどれか。",
        "choices": [
          "Scheduler",
          "Lifecycle",
          "Logger",
          "Discovery"
        ],
        "correct": 0,
        "reasons": [
          "分散したバックグラウンドタスクを調整する。",
          "起動時や停止時の処理を扱う。",
          "集計結果を記録できるが時刻は管理しない。",
          "呼び出し先を調べる仕組みだ。"
        ],
        "reference": "https://backstage.io/docs/backend-system/core-services/index/"
      },
      {
        "number": 70,
        "category": "Backstage Infrastructure",
        "prompt": "検証環境で設定ファイルの案内文が「通常」、同じ項目に対応するAPP_CONFIG_環境変数が「点検中」だ。どちらが反映されるか。",
        "choices": [
          "通常",
          "通常点検中",
          "点検中",
          "起動ごとに変わる"
        ],
        "correct": 2,
        "reasons": [
          "ファイルは環境変数より優先されない。",
          "同じキーの文字列は連結しない。",
          "対応する環境変数の優先度がファイルより高い。",
          "読込元には優先規則がある。"
        ],
        "reference": "https://backstage.io/docs/conf/writing/"
      },
      {
        "number": 71,
        "category": "Backstage Software Catalog",
        "prompt": "配送サービスは経路データベースがないと動作しない。配送サービスからデータベースへの一般的な依存を示す関係はどれか。",
        "choices": [
          "dependencyOf",
          "dependsOn",
          "ownedBy",
          "memberOf"
        ],
        "correct": 1,
        "reasons": [
          "依存される側から見た逆向きの関係だ。",
          "動作に必要な相手を指す。",
          "管理責任を持つ主体を指す。",
          "主に利用者が所属するグループを指す。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/well-known-relations/"
      },
      {
        "number": 72,
        "category": "Backstage Software Catalog",
        "prompt": "カタログで利用者のページから、その人が所属する開発グループを一覧にしたい。利用者側からたどる関係はどれか。",
        "choices": [
          "hasMember",
          "parentOf",
          "ownerOf",
          "memberOf"
        ],
        "correct": 3,
        "reasons": [
          "グループから構成員へ向かう。",
          "組織の親子関係を示す。",
          "所有する対象への関係だ。",
          "利用者から所属先への関係だ。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/well-known-relations/"
      },
      {
        "number": 73,
        "category": "Backstage Software Catalog",
        "prompt": "組織図で、営業部の直下にある営業一課と二課を表示したい。営業部から下位グループをたどる関係はどれか。",
        "choices": [
          "parentOf",
          "childOf",
          "hasMember",
          "dependsOn"
        ],
        "correct": 0,
        "reasons": [
          "上位組織から子組織へ向かう。",
          "子から親を指す。",
          "所属する個人を探す用途に向く。",
          "稼働に必要な相手を表す。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/well-known-relations/"
      },
      {
        "number": 74,
        "category": "Backstage Software Catalog",
        "prompt": "運用チームのページで、そのチームが責任を持つ全サービスを列挙したい。チームから対象へたどる関係はどれか。",
        "choices": [
          "ownedBy",
          "ownerOf",
          "hasMember",
          "consumesApi"
        ],
        "correct": 1,
        "reasons": [
          "サービス側から管理主体に向かう。",
          "管理主体から管理対象に向かう。",
          "チームに属する構成員を表す。",
          "利用しているAPIを示す。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/well-known-relations/"
      },
      {
        "number": 75,
        "category": "Backstage Software Catalog",
        "prompt": "特定の取込元で、登録を受け付けるエンティティの種類を制限したい。どの設定を確認するか。",
        "choices": [
          "一覧の種類フィルター",
          "担当者の表示名",
          "文書のナビゲーション",
          "取込元のrulesにあるallow"
        ],
        "correct": 3,
        "reasons": [
          "表示を絞っても取込条件は変わらない。",
          "所有者の名称は種類の判定に使わない。",
          "文書の目次は登録条件に関係しない。",
          "取り込める種類を明示できる。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/configuration/"
      },
      {
        "number": 76,
        "category": "Customizing Backstage",
        "prompt": "テンプレートの独自アクションで、実行ごとに割り当てられた作業ディレクトリに案内ファイルを生成したい。基準にする値はどれか。",
        "choices": [
          "ctx.logger",
          "ctx.output",
          "ctx.workspacePath",
          "ctx.metadata"
        ],
        "correct": 2,
        "reasons": [
          "ログを記録するためのサービスだ。",
          "後続処理に値を渡す関数だ。",
          "実行中の作業領域のパスを示す。",
          "テンプレート名などの情報を持つ。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-custom-actions/"
      },
      {
        "number": 77,
        "category": "Customizing Backstage",
        "prompt": "独自アクションで作成したチケットの番号を、後続ステップが出力値として利用したい。処理内で何を使うか。",
        "choices": [
          "ctx.output",
          "ctx.logger",
          "ctx.input",
          "ctx.workspacePath"
        ],
        "correct": 0,
        "reasons": [
          "名前を付けて出力を設定できる。",
          "記録を残してもステップの出力にはならない。",
          "呼び出し時に受け取る側の値だ。",
          "作業領域の場所を示す。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-custom-actions/"
      },
      {
        "number": 78,
        "category": "Customizing Backstage",
        "prompt": "テンプレートから独自アクションに渡されたサービス名を、処理の開始時に読みたい。どこを参照するか。",
        "choices": [
          "ctx.metadata.name",
          "ctx.output",
          "ctx.logger",
          "ctx.input"
        ],
        "correct": 3,
        "reasons": [
          "テンプレート自体の名前を表す。",
          "処理結果を設定する関数だ。",
          "動作を記録するサービスだ。",
          "そのステップに渡された入力値が入る。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-custom-actions/"
      },
      {
        "number": 79,
        "category": "Customizing Backstage",
        "prompt": "部署コードを入力すると候補が絞られる専用フォームを作る。独自フィールド拡張で入力画面そのものを担当するのはどれか。",
        "choices": [
          "validation",
          "name",
          "component",
          "description"
        ],
        "correct": 2,
        "reasons": [
          "入力値の妥当性を判定する。",
          "拡張を識別する。",
          "利用者が操作する入力部分を描画する。",
          "項目の意味を説明する。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-custom-field-extensions/"
      },
      {
        "number": 80,
        "category": "Customizing Backstage",
        "prompt": "独自の入力欄で、指定した部署が台帳に存在するか非同期に照合し、存在しなければ入力エラーを表示したい。適切な設計はどれか。",
        "choices": [
          "文字数のみ制限する",
          "非同期の検証関数で照合し、失敗時にエラーを追加する",
          "入力例を表示する",
          "初期値を一つ決める"
        ],
        "correct": 1,
        "reasons": [
          "長さが正しくても存在するとは限らない。",
          "外部の確認結果をフォームの検証に反映できる。",
          "例示では入力値を照合できない。",
          "利用者が変更した値を検査できない。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-custom-field-extensions/"
      },
      {
        "number": 81,
        "category": "Customizing Backstage",
        "prompt": "テンプレートのタスク復旧時に、完了記録が残っている処理の再実行を避けたい。独自アクションで成功済みの処理を識別し、その結果を再利用する仕組みはどれか。",
        "choices": [
          "ctx.logger",
          "ctx.checkpoint",
          "ctx.input",
          "ctx.workspacePath"
        ],
        "correct": 1,
        "reasons": [
          "実行経過の記録だけでは処理を省略できない。",
          "同じキーで成功が記録された処理を省き、その結果を再利用できる。",
          "実行に渡された入力値だ。",
          "作業場所を示し、処理の成否は管理しない。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/writing-custom-actions/"
      },
      {
        "number": 82,
        "category": "Backstage Development Workflow",
        "prompt": "更新計画を立てる前に、リポジトリ内で非推奨になった項目を一覧にしたい。変更を加えず調査するCLI機能はどれか。",
        "choices": [
          "repo fix",
          "versions:bump",
          "repo list-deprecations",
          "repo start"
        ],
        "correct": 2,
        "reasons": [
          "自動修正を行うため調査だけに向かない。",
          "依存パッケージの版を更新する。",
          "非推奨項目を列挙して移行の見積もりに使える。",
          "開発用にパッケージを起動する。"
        ],
        "reference": "https://backstage.io/docs/tooling/cli/commands/"
      },
      {
        "number": 83,
        "category": "Backstage Development Workflow",
        "prompt": "開発環境によって挙動が異なる。保守担当に不具合を報告するため、診断に役立つ環境情報をまとめて確認するCLI機能はどれか。",
        "choices": [
          "new",
          "config:docs",
          "repo build",
          "info"
        ],
        "correct": 3,
        "reasons": [
          "新規作成の案内を開く。",
          "設定のリファレンスを参照する。",
          "プロジェクトの成果物を生成する。",
          "デバッグや不具合報告に使う情報を表示する。"
        ],
        "reference": "https://backstage.io/docs/tooling/cli/commands/"
      },
      {
        "number": 84,
        "category": "Backstage Development Workflow",
        "prompt": "配布パッケージの作成が終わった。prepackが行った一時的な変更を元に戻す対の処理はどれか。",
        "choices": [
          "package postpack",
          "package prepack",
          "package lint",
          "repo test"
        ],
        "correct": 0,
        "reasons": [
          "パッケージ化のための準備で生じた変更を戻す。",
          "配布前の準備をもう一度行う。",
          "コードの規則違反を確認する。",
          "テストを実行する。"
        ],
        "reference": "https://backstage.io/docs/tooling/cli/commands/"
      },
      {
        "number": 85,
        "category": "Backstage Development Workflow",
        "prompt": "既存の各パッケージに役割は設定済みだ。役割に合った標準スクリプトへそろえる移行処理はどれか。",
        "choices": [
          "migrate package-roles",
          "migrate package-exports",
          "migrate package-scripts",
          "versions:migrate"
        ],
        "correct": 2,
        "reasons": [
          "役割の項目自体を追加する。",
          "公開するサブパスの定義を同期する。",
          "役割に応じてスクリプトを設定する。",
          "プラグインのパッケージ名の移行に使う。"
        ],
        "reference": "https://backstage.io/docs/tooling/cli/commands/"
      },
      {
        "number": 86,
        "category": "Backstage Development Workflow",
        "prompt": "一つのプラグインだけを配布できる形にビルドしたい。全体ビルドや開発サーバーの起動を避けるにはどれを選ぶか。",
        "choices": [
          "package build",
          "repo build",
          "package start",
          "repo start"
        ],
        "correct": 0,
        "reasons": [
          "対象パッケージを配布や本番利用向けに構築する。",
          "プロジェクト内のパッケージ全体が対象だ。",
          "一つのパッケージを開発用に起動する。",
          "プロジェクトの開発環境を起動する。"
        ],
        "reference": "https://backstage.io/docs/tooling/cli/commands/"
      },
      {
        "number": 87,
        "category": "Backstage Infrastructure",
        "prompt": "頻繁に参照する集計結果を短時間だけキーで引けるようにしたい。消えても元データから作り直せる。専用の標準サービスはどれか。",
        "choices": [
          "Discovery",
          "Logger",
          "Lifecycle",
          "Cache"
        ],
        "correct": 3,
        "reasons": [
          "他のプラグインの接続先を探す。",
          "実行記録を残す。",
          "起動や終了に合わせて処理する。",
          "再利用する値をキーと組にして一時保存できる。"
        ],
        "reference": "https://backstage.io/docs/backend-system/core-services/index/"
      },
      {
        "number": 88,
        "category": "Backstage Infrastructure",
        "prompt": "バックエンドのプラグインで、部署ごとの申請履歴を表に保存し、後から条件を指定して集計する。Knexを通して利用するサービスはどれか。",
        "choices": [
          "Cache",
          "Database",
          "Scheduler",
          "Plugin Metadata"
        ],
        "correct": 1,
        "reasons": [
          "一時的な値の再利用向けで履歴の正本には向かない。",
          "データベース接続を管理し、表の操作や集計を支える。",
          "集計を行う時期は決められるが表を管理しない。",
          "プラグイン自体の情報を提供する。"
        ],
        "reference": "https://backstage.io/docs/backend-system/core-services/index/"
      },
      {
        "number": 89,
        "category": "Backstage Infrastructure",
        "prompt": "新しいプラグインで、受け付けた集計要求を処理するHTTP経路を登録したい。どのサービスが担当するか。",
        "choices": [
          "Http Auth",
          "Http Router",
          "Discovery",
          "Permissions"
        ],
        "correct": 1,
        "reasons": [
          "届いたHTTP要求の認証を担当する。",
          "プラグインが要求を受ける経路を登録する。",
          "別のプラグインへの通信先を解決する。",
          "操作の許可を判断する仕組みと連携する。"
        ],
        "reference": "https://backstage.io/docs/backend-system/core-services/index/"
      },
      {
        "number": 90,
        "category": "Backstage Infrastructure",
        "prompt": "申請内容の閲覧を求めた社員の本人確認は終わっている。その社員に対象の申請を読む権限があるか、ポリシーに基づく判断を求めたい。どれを使うか。",
        "choices": [
          "Permissions",
          "Http Auth",
          "Http Router",
          "Logger"
        ],
        "correct": 0,
        "reasons": [
          "認可の判断を権限の仕組みに問い合わせる。",
          "要求元の本人確認を担当する。",
          "要求の受付先を登録する。",
          "判断の記録はできるが許否は決めない。"
        ],
        "reference": "https://backstage.io/docs/backend-system/core-services/index/"
      },
      {
        "number": 91,
        "category": "Backstage Software Catalog",
        "prompt": "社内の資産台帳をカタログの新しい情報源にする。取得の時期や方法を独自に制御し、エンティティを直接供給する役割はどれか。",
        "choices": [
          "検索のDecorator",
          "TechDocs Reader",
          "OwnerPicker",
          "Entity Provider"
        ],
        "correct": 3,
        "reasons": [
          "検索用の文書を加工する。",
          "生成済みの文書を表示する。",
          "担当者を選ぶフォーム部品だ。",
          "外部の情報源からエンティティを供給する入口になる。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/external-integrations/"
      },
      {
        "number": 92,
        "category": "Backstage Software Catalog",
        "prompt": "数百万件のデータをページ単位で返す資産管理システムを接続する。全件をメモリに載せず分割して取り込むための専用方式はどれか。",
        "choices": [
          "検索結果のページ分割",
          "カタログ一覧の絞り込み",
          "Incremental Entity Provider",
          "テンプレートの入力検査"
        ],
        "correct": 2,
        "reasons": [
          "閲覧時の表示件数しか変わらない。",
          "取込処理のメモリ量を制御しない。",
          "ページ分割された大規模な情報源を段階的に扱える。",
          "新規作成時の値を検査する仕組みだ。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/external-integrations/"
      },
      {
        "number": 93,
        "category": "Backstage Software Catalog",
        "prompt": "カタログで参照元を失ったエンティティを確認する。カタログ自身が孤立を示すために付ける注釈はどれか。",
        "choices": [
          "backstage.io/edit-url",
          "backstage.io/techdocs-ref",
          "backstage.io/source-template",
          "backstage.io/orphan"
        ],
        "correct": 3,
        "reasons": [
          "編集画面へのリンクを示す。",
          "文書の参照先を示す。",
          "作成に使ったテンプレートを示す。",
          "孤立した項目に自動で付く印で、手入力する必要はない。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/well-known-annotations/"
      },
      {
        "number": 94,
        "category": "Backstage Software Catalog",
        "prompt": "サービスの作成に使ったひな型を後からたどれるようにしたい。生成元のテンプレートを記録する注釈はどれか。",
        "choices": [
          "backstage.io/source-template",
          "backstage.io/source-location",
          "backstage.io/view-url",
          "backstage.io/orphan"
        ],
        "correct": 0,
        "reasons": [
          "作成元のテンプレートを参照できる。",
          "ソースコードの場所を示す。",
          "閲覧用のリンクを示す。",
          "カタログ上で孤立したことを示す。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/well-known-annotations/"
      },
      {
        "number": 95,
        "category": "Customizing Backstage",
        "prompt": "作成フォームから受け取ったリポジトリURLを、所有者とリポジトリ名などに分けて使いたい。どのフィルターを先に適用するか。",
        "choices": [
          "parseEntityRef",
          "pick",
          "parseRepoUrl",
          "projectSlug"
        ],
        "correct": 2,
        "reasons": [
          "カタログのエンティティ参照を分解する。",
          "すでに存在するプロパティを選ぶ。",
          "URLを分解して各要素を取り出せるようにする。",
          "プロジェクトを表す短い文字列を作る。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/templating-extensions/"
      },
      {
        "number": 96,
        "category": "Customizing Backstage",
        "prompt": "担当者の入力値が group:east/shop という文字列で渡された。名前空間を独立した項目として扱うため、最初に使うフィルターはどれか。",
        "choices": [
          "parseRepoUrl",
          "parseEntityRef",
          "projectSlug",
          "pick"
        ],
        "correct": 1,
        "reasons": [
          "リポジトリのURLが対象だ。",
          "種類、名前空間、名前に分解できる。",
          "リポジトリを表す短い文字列を作る。",
          "分解前の文字列には名前空間のプロパティがない。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/templating-extensions/"
      },
      {
        "number": 97,
        "category": "Customizing Backstage",
        "prompt": "前の処理から種類・名前・名前空間を持つオブジェクトを受け取った。後続処理には名前の値だけを渡したい。どのフィルターを使うか。",
        "choices": [
          "pick",
          "parseEntityRef",
          "parseRepoUrl",
          "projectSlug"
        ],
        "correct": 0,
        "reasons": [
          "指定したプロパティの値だけを取り出す。",
          "参照文字列の分解はすでに済んでいる。",
          "URLを分解する用途だ。",
          "リポジトリの短縮表現を生成する。"
        ],
        "reference": "https://backstage.io/docs/features/software-templates/templating-extensions/"
      },
      {
        "number": 98,
        "category": "Customizing Backstage",
        "prompt": "フロントエンドの拡張を、特定の親の入力欄に接続したい。拡張ツリー上の配置先を決める指定はどれか。",
        "choices": [
          "ID",
          "Output",
          "Factory",
          "Attachment point"
        ],
        "correct": 3,
        "reasons": [
          "その拡張自身を識別する。",
          "親へ渡すデータを示す。",
          "入力や設定から拡張の動作を実装する。",
          "親の識別子と接続先の入力を指定する。"
        ],
        "reference": "https://backstage.io/docs/frontend-system/architecture/extensions/"
      },
      {
        "number": 99,
        "category": "Customizing Backstage",
        "prompt": "画面拡張で受け取った入力と設定を使って、親へ渡す出力を生成したい。この処理を実装する関数はどれか。",
        "choices": [
          "Attachment point",
          "ID",
          "Factory",
          "Configuration schema"
        ],
        "correct": 2,
        "reasons": [
          "拡張の配置先を指定する。",
          "拡張を区別する識別子だ。",
          "拡張の実装本体として入力と設定から出力を作る。",
          "構成値の形を定義する。"
        ],
        "reference": "https://backstage.io/docs/frontend-system/architecture/extensions/"
      },
      {
        "number": 100,
        "category": "Customizing Backstage",
        "prompt": "サービスの詳細画面に、記述ファイルの閲覧先とは別に編集画面への導線を指定したい。編集先に対応する注釈はどれか。",
        "choices": [
          "backstage.io/view-url",
          "backstage.io/edit-url",
          "backstage.io/techdocs-ref",
          "backstage.io/source-template"
        ],
        "correct": 1,
        "reasons": [
          "閲覧用の遷移先を指定する。",
          "編集操作の遷移先を明示する。",
          "文書の生成元を指定する。",
          "作成元のひな型を識別する。"
        ],
        "reference": "https://backstage.io/docs/features/software-catalog/well-known-annotations/"
      }
    ]
  }
};
