window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "Terraformの基本ワークフロー",
        "prompt": "検証用のサーバーを1台追加する予定です。初期化と設定の検証は済みました。既存サーバーの置き換えが含まれていないか、実際に変更する前にチームで確認したい。どの出力を見ますか？",
        "choices": [
          "terraform fmt の整形結果",
          "terraform validate の検証結果",
          "terraform plan の実行計画",
          "terraform state list の管理対象一覧"
        ],
        "correct": 2,
        "reasons": [
          "設定ファイルの書式をそろえる処理で、設備の変更予定は示しません。",
          "設定の構文や内部整合性を確認します。実際の管理対象との差分は分かりません。",
          "計画には作成・変更・置き換えなどの予定が示されます。計画の作成だけではその変更は適用されません。",
          "現在の管理対象の一覧で、次に行う変更の内容は表示されません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
      },
      {
        "number": 2,
        "category": "IaCとTerraform",
        "prompt": "研修用の環境に同じ仕様のサーバーを合計3台用意します。既に1台がTerraformの管理下にあり、今後も合計3台を維持したい。宣言的な構成の考え方は？",
        "choices": [
          "毎回2台を追加する手順を記録する",
          "必要な最終状態を3台と記述し、実行計画で差分を見る",
          "構成には現在の1台だけを記録する",
          "3台という希望をコメントにだけ書く"
        ],
        "correct": 1,
        "reasons": [
          "初回の差分は2台でも、次回も追加すると過剰になります。",
          "毎回の追加数ではなく、目標と現在の状態との差を確認します。",
          "目標の3台が表現されません。",
          "コメントは構成の値として評価されません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/intro"
      },
      {
        "number": 3,
        "category": "Terraformの基礎",
        "prompt": "チームがネットワーク機器とクラウドの両方をTerraformで管理します。各サービスのAPIとやり取りし、固有のリソースの種類を提供する部品は？",
        "choices": [
          "バックエンド",
          "出力値",
          "入力変数",
          "プロバイダー"
        ],
        "correct": 3,
        "reasons": [
          "主に状態の保管方法を決めます。",
          "構成から値を取り出す仕組みです。",
          "外部から構成に値を渡す仕組みです。",
          "対象サービスとのやり取りを担うプラグインです。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/providers"
      },
      {
        "number": 4,
        "category": "Terraformの基礎",
        "prompt": "同じクラウドの東西2リージョンを一つの構成で扱います。同じプロバイダーの接続設定を2通り定義し、リソースごとに使い分けるには？",
        "choices": [
          "追加のプロバイダー構成にaliasを付け、対象から参照する",
          "依存ロックファイルを地域別に2個置く",
          "リソースの表示名に東西を書くだけ",
          "プロバイダーのバージョンを二重に指定する"
        ],
        "correct": 0,
        "reasons": [
          "同じ種類でも識別でき、地域別の設定を選べます。",
          "ロックファイルは地域の割り当てを管理しません。",
          "名前だけでは接続設定は変わりません。",
          "バージョン制約はリージョンの選択に使えません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/providers/configuration"
      },
      {
        "number": 5,
        "category": "Terraformの基礎",
        "prompt": "担当者が「構成ファイルがあれば、stateは不要では」と質問しました。既に作成したクラウドの実体を追跡する上で、stateが担う重要な役割は？",
        "choices": [
          "構成変更のレビューコメントを保存する",
          "アプリ内の売上データを全件バックアップする",
          "構成上のリソースアドレスと実際のオブジェクトを対応付ける",
          "毎回の利用料金を確定する"
        ],
        "correct": 2,
        "reasons": [
          "レビュー記録は通常、版管理サービス側で扱います。",
          "インフラの管理情報は業務データの複製ではありません。",
          "管理対象の識別情報を保持し、次の差分判断に利用します。",
          "請求額の確定はサービス提供者の役割です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/state/purpose"
      },
      {
        "number": 6,
        "category": "Terraformの基本ワークフロー",
        "prompt": "同僚の構成を新しい作業ディレクトリに取得しました。必要なプロバイダーと外部モジュールを用意し、バックエンドを初期化する基本コマンドは？",
        "choices": [
          "terraform init",
          "terraform fmt",
          "terraform output",
          "terraform version"
        ],
        "correct": 0,
        "reasons": [
          "作業ディレクトリを使える状態に準備します。",
          "ファイルの書式を整えます。",
          "出力値を表示します。",
          "バージョンの確認に使います。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/init"
      },
      {
        "number": 7,
        "category": "Terraformの基本ワークフロー",
        "prompt": "初期化済みの構成について、括弧の不足や定義のない変数への参照などをCIで検出したい。クラウド上の実体との差分確認は後で行います。適切な検査は？",
        "choices": [
          "terraform fmtの書式チェックだけ",
          "terraform validate",
          "terraform state list",
          "terraform providers"
        ],
        "correct": 1,
        "reasons": [
          "書式が整っていても未定義の参照は残り得ます。",
          "構文や構成内部の整合性を検査します。実環境の権限までは保証しません。",
          "状態にあるリソースの一覧を表示します。",
          "必要なプロバイダーの構成を調べる用途です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/validate"
      },
      {
        "number": 8,
        "category": "Terraformの基礎",
        "prompt": "開発PCとCIで、許容範囲内の異なるプロバイダーバージョンが選ばれていました。選択済みの版とチェックサムを共有するため、構成と一緒に版管理するのは？",
        "choices": [
          "terraform.tfstate",
          ".terraformディレクトリ全体",
          "出力値の画面コピー",
          ".terraform.lock.hcl"
        ],
        "correct": 3,
        "reasons": [
          "状態には機密情報が含まれ得ます。版固定用のファイルでもありません。",
          "作業用のダウンロード済みファイルなどを含み、共有には向きません。",
          "初期化時に自動で参照できません。",
          "プロバイダーの選択結果と検証情報を記録します。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/files/dependency-lock"
      },
      {
        "number": 9,
        "category": "構成の記述",
        "prompt": "別チームが管理している既存ネットワークのIDだけを条件に合うものから検索します。こちらの構成ではネットワークの作成や更新を管理しません。使うブロックは？",
        "choices": [
          "data",
          "resource",
          "output",
          "locals"
        ],
        "correct": 0,
        "reasons": [
          "データソースを通じ、外部の情報を読み取れます。",
          "こちらで作成や変更を管理する対象の定義です。",
          "取得済みの値を公開するためのブロックです。",
          "構成内の式に名前を付けます。単独で外部の検索は行いません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/data-sources"
      },
      {
        "number": 10,
        "category": "構成の記述",
        "prompt": "研修環境の台数を入力変数で受け取ります。入力は整数の1〜5台だけに制限し、範囲外なら利用者に理由を伝えたい。適切な設計は？",
        "choices": [
          "型をnumberにするだけ",
          "数値型に加えて整数と範囲を検査するvalidationとエラー文を定義する",
          "既定値を3にするだけ",
          "説明欄に1〜5台と書くだけ"
        ],
        "correct": 1,
        "reasons": [
          "小数や負の数も数値です。",
          "小数や範囲外の入力を検出して、許容値を伝えられます。",
          "明示的に渡された範囲外の値は防げません。",
          "読み手の参考になりますが値は検査されません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/values/variables"
      },
      {
        "number": 11,
        "category": "構成の記述",
        "prompt": "店舗ごとに必要な端末数を入力します。店舗コードを文字列のキーとして台数を直接取り出せるようにし、各値は数値に統一します。適切な型は？",
        "choices": [
          "list(number)",
          "set(number)",
          "map(number)",
          "number"
        ],
        "correct": 2,
        "reasons": [
          "位置で参照するため、店舗コードをキーにできません。",
          "台数が等しい別店舗を区別できません。",
          "店舗コードと数値の対応を持てます。",
          "一つの数値だけで複数店舗の対応は持てません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/expressions/type-constraints"
      },
      {
        "number": 12,
        "category": "構成の記述",
        "prompt": "アプリの起動前に、別リソースで管理する処理が完了している必要があります。アプリの引数にはそのリソースの値が現れず、自動で依存関係を推論できません。必要な順序をどう表しますか？",
        "choices": [
          "構成ファイル内で前提の定義を上に移す",
          "ファイル名に連番を付ける",
          "前提のリソースからアプリへの依存を指定する",
          "アプリ側のdepends_onに前提のリソースを指定する"
        ],
        "correct": 3,
        "reasons": [
          "記述順は処理順を保証しません。",
          "ファイル名の順序で依存関係は決まりません。",
          "必要な順序が逆になります。",
          "値の参照に表れない依存関係を明示できます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/depends_on"
      },
      {
        "number": 13,
        "category": "モジュール",
        "prompt": "共通ネットワークのレジストリモジュールを利用します。更新をレビューするまで利用版を厳密に1.4.2に固定したい。どの指定が適切ですか？",
        "choices": [
          "プロバイダーのバージョンを1.4.2にする",
          "Terraform本体の必須バージョンを1.4.2にする",
          "呼び出し側のmoduleでversionを「1.4.2」にする",
          "モジュールのversionを「1.4.2以上」にする"
        ],
        "correct": 2,
        "reasons": [
          "プロバイダーとモジュールの版は別です。",
          "CLIの条件で、モジュールの指定にはなりません。",
          "レジストリの対象モジュールを指定版に限定します。",
          "将来の新しい版も許容してしまいます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/syntax"
      },
      {
        "number": 14,
        "category": "モジュール",
        "prompt": "子モジュールで作成したネットワークのIDを、親から別の子モジュールに渡したい。子の内部構造に依存しない受け渡しは？",
        "choices": [
          "作成側がoutputでIDを公開し、親が受け側の入力に渡す",
          "受け側にも同名の変数を宣言するだけ",
          "作成側のlocalsを親から直接読む",
          "子の内部リソースを親から直接参照する"
        ],
        "correct": 0,
        "reasons": [
          "モジュール間の受け渡しを公開した入出力に限定できます。",
          "変数名が同じでも値は自動共有されません。",
          "ローカル値の参照範囲はそのモジュール内です。",
          "子の内部リソースは親に自動公開されません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/values/outputs"
      },
      {
        "number": 15,
        "category": "stateの管理",
        "prompt": "共同作業中、同じstateに二つの処理が同時に書き込むのを防ぎたい。対応バックエンドでこの目的を担う機能は？",
        "choices": [
          "プロバイダーの依存ロックファイル",
          "構成の自動整形",
          "出力値の非表示",
          "state locking"
        ],
        "correct": 3,
        "reasons": [
          "固定するのはプロバイダーの版などです。",
          "見た目がそろっても同時書き込みは防げません。",
          "表示の制御は排他制御ではありません。",
          "書き込みを伴う処理の競合を防ぎます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/state/locking"
      },
      {
        "number": 16,
        "category": "stateの管理",
        "prompt": "チームのstateが担当者のPCだけにあり、別担当者が最新版を判断できません。アクセス制御と履歴の保全を両立させる設計は？",
        "choices": [
          "個人ごとに別のローカルコピーを更新する",
          "アクセスを限定し、版の履歴を保持できるリモートバックエンドを共有する",
          "構成ファイルの変更履歴だけに頼る",
          "毎週ファイル名を変えて各人に配る"
        ],
        "correct": 1,
        "reasons": [
          "どの状態が最新か分からなくなります。",
          "共通の保存先を参照でき、対応する履歴機能を復旧に使えます。",
          "実体との対応を記録したstateの履歴は残りません。",
          "配布後の変更が全員に反映されません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/state/remote"
      },
      {
        "number": 17,
        "category": "stateの管理",
        "prompt": "通常の出力値にsensitiveを指定したため「stateの閲覧制限も不要」と提案されました。どう判断しますか？",
        "choices": [
          "値は必ずstateから除外される",
          "保存先の暗号化も自動で設定される",
          "通常の表示は抑制されても値がstateに残り得るので、保存先の保護を続ける",
          "stateの閲覧権限が自動で担当者だけになる"
        ],
        "correct": 2,
        "reasons": [
          "sensitiveだけでは非保存になりません。",
          "保存時の暗号化はバックエンドなどで別途確認します。",
          "表示を隠す指定と、保存データへのアクセス制御は別です。",
          "表示指定は保存先の権限を変更しません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/manage-sensitive-data"
      },
      {
        "number": 18,
        "category": "インフラの保守",
        "prompt": "読み取りを許可された担当者が、state内の既知のリソースアドレス1件について、記録された属性を確認します。実環境の変更は不要です。どの参照コマンドが適切ですか？",
        "choices": [
          "terraform state list",
          "terraform state show",
          "terraform version",
          "terraform fmt"
        ],
        "correct": 1,
        "reasons": [
          "主にアドレスの一覧を表示し、個別属性の詳細までは表示しません。",
          "指定した管理対象の属性をstateから確認します。現在の実体と同一とは限りません。",
          "CLIなどのバージョンを表示します。",
          "構成ファイルの書式を整える処理です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/state/show"
      },
      {
        "number": 19,
        "category": "HCP Terraform",
        "prompt": "HCP Terraformで本番と検証を別々に管理します。環境ごとに変数、state、実行履歴を分け、同じプロジェクトにまとめたい。どの単位を分けますか？",
        "choices": [
          "ワークスペース",
          "同じワークスペース内のファイル名",
          "出力値の表示名",
          "同じワークスペース内のコメント"
        ],
        "correct": 0,
        "reasons": [
          "それぞれ独立したstateや変数、実行履歴を管理できます。",
          "ファイルを分けてもstateは同じです。",
          "出力名は実行履歴の管理単位ではありません。",
          "コメントでは保存先や履歴は分かれません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cloud-docs/workspaces"
      },
      {
        "number": 20,
        "category": "HCP Terraform",
        "prompt": "HCP Terraformで、変更案が本番構成に与える影響だけをレビューしたい。レビュー用の実行からそのまま変更を適用できない方式は？",
        "choices": [
          "承認待ちの通常実行",
          "自動適用を有効にした通常実行",
          "過去の実行履歴を読むだけ",
          "投機的実行計画（speculative plan）"
        ],
        "correct": 3,
        "reasons": [
          "承認後に適用へ進むことができます。",
          "条件がそろえば適用に進むため、レビュー専用には向きません。",
          "今回の変更案による新しい差分は評価できません。",
          "変更の見込みを確認するための計画で、その実行から適用には進みません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cloud-docs/run/modes-and-options"
      }
    ]
  }
};
