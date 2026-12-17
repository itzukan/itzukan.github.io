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
      },
      {
        "number": 21,
        "category": "構成の記述",
        "prompt": "店舗別に一つずつ保管領域を定義します。店舗コードは一意で変わりません。店舗一覧の並び替えで既存の管理アドレスが変わらないよう、店舗コード自体で各インスタンスを識別するには？",
        "choices": [
          "店舗コードをキーとするマップにfor_eachを使う",
          "一覧の件数をcountに渡し位置で区別する",
          "全店舗を一つの文字列に連結する",
          "店舗コードをコメントに書く"
        ],
        "correct": 0,
        "reasons": [
          "マップのキーがアドレスに使われるため、順序が変わっても同じ店舗を識別できます。",
          "countの識別子は数値の添字で、並び替えによって店舗との対応がずれ得ます。",
          "連結だけでは店舗別のインスタンスを定義できません。",
          "コメントは管理アドレスの決定に使われません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/for_each"
      },
      {
        "number": 22,
        "category": "インフラの保守",
        "prompt": "管理部門が以前に作成した保管領域を、承認を得てTerraform管理に移します。どのstateにも登録されておらず、対象はインポート対応です。既存の実体と管理先の対応を構成に記してレビューするには？",
        "choices": [
          "既存のIDをoutputで表示する",
          "対象のresource定義と、管理先と既存IDを指定するimportブロックを用意する",
          "dataブロックで情報を読むだけにする",
          "プロバイダーの版を固定する"
        ],
        "correct": 1,
        "reasons": [
          "IDの表示だけでは管理対象になりません。",
          "取り込む実体と管理先のアドレスを明示でき、実行計画で意図しない差分も確認できます。",
          "参照はできますが、実体の変更を管理する対応付けにはなりません。",
          "版の選択と既存の実体の取り込みは別です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/block/import"
      },
      {
        "number": 23,
        "category": "インフラの保守",
        "prompt": "すでにTerraformで管理している倉庫用リソースの構成上のラベルを変更します。実体の名前や属性はそのままです。旧アドレスと新アドレスが同じ実体を指すことを構成で伝えるには？",
        "choices": [
          "新旧の定義をそれぞれ別のリソースとして残す",
          "設定ファイルの名前だけを変える",
          "movedブロックで変更前と変更後のアドレスを対応付ける",
          "変更理由を出力値に記載する"
        ],
        "correct": 2,
        "reasons": [
          "独立した定義を二つ置いても、同じ実体の移動とは伝わりません。",
          "ファイル名はリソースアドレスの変更を表しません。",
          "管理上の移動を明示できます。実行計画で置き換えが含まれないことも確認します。",
          "出力値は管理アドレスの対応を変更しません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/develop/refactoring"
      },
      {
        "number": 24,
        "category": "IaCとTerraform",
        "prompt": "予約サービスがクラウドの計算資源と別会社のDNSを使います。Terraformで両方を扱う利点を正しく説明したものは？",
        "choices": [
          "すべてのサービスでリソースの引数が同じになる",
          "片方の利用契約で両社のサービスを使える",
          "片方の障害時に必ず他社に自動移行する",
          "各サービス対応のプロバイダーを使い、共通の作業手順で変更を確認できる"
        ],
        "correct": 3,
        "reasons": [
          "利用できる引数はプロバイダーやリソースごとに異なります。",
          "契約の管理は別です。",
          "複数サービスを定義するだけでは切り替え設計になりません。",
          "対象ごとの仕様を踏まえながら、構成の記述とレビュー手順をそろえられます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/intro"
      },
      {
        "number": 25,
        "category": "Terraformの基礎",
        "prompt": "共同開発者が古いTerraform CLIを使っており、新しい構文を解釈できません。利用可能なTerraform本体のバージョン範囲を構成で宣言するには？",
        "choices": [
          "required_providersのversion",
          "terraformブロックのrequired_version",
          "moduleのversion",
          "出力値のdescription"
        ],
        "correct": 1,
        "reasons": [
          "プロバイダーの版を制約します。",
          "許容するCLIの版を指定できます。自動インストールの指定ではありません。",
          "レジストリモジュールの版を制約します。",
          "説明用であり、互換性の検査には使われません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/terraform"
      },
      {
        "number": 26,
        "category": "Terraformの基礎",
        "prompt": "取引先が公開するプロバイダーを使います。同じ短い名前の別提供元と区別するため、required_providersで指定する情報は？",
        "choices": [
          "sourceに記すプロバイダーのソースアドレス",
          "接続先リージョンだけ",
          "リソースのローカル名",
          "バックエンドの保存場所"
        ],
        "correct": 0,
        "reasons": [
          "名前空間と種類などから提供元を含む識別ができます。",
          "地域はプロバイダーの提供元を特定しません。",
          "構成内の管理対象を区別するラベルです。",
          "stateの保存先は提供元の識別に使われません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/providers/requirements"
      },
      {
        "number": 27,
        "category": "Terraformの基本ワークフロー",
        "prompt": "提出された設定ファイルが標準書式になっているか、CIでファイルを書き換えずに確認します。どの方法が適切ですか？",
        "choices": [
          "オプションなしのterraform fmt",
          "terraform validateだけ実行",
          "terraform fmtの-checkオプションで検査",
          "terraform versionの結果を比較"
        ],
        "correct": 2,
        "reasons": [
          "通常は整形結果を書き込みます。",
          "構成の整合性が中心で、標準書式への一致は保証しません。",
          "整形が必要かを終了コードで確認でき、ファイルは変更しません。",
          "版が同じでも書式は確認できません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/fmt"
      },
      {
        "number": 28,
        "category": "Terraformの基本ワークフロー",
        "prompt": "昨日のレビューでは「追加1件」でした。今朝、台数の設定を変更しました。昨日の計画はファイルに保存していません。最新の変更内容を判断するには？",
        "choices": [
          "現在の構成と状態を使って新しい計画を作り、差分を再確認する",
          "昨日の画面をそのまま最新の計画として扱う",
          "設定ファイルの行数だけ比較する",
          "昨日の承認が今朝の変更にも自動で対応すると考える"
        ],
        "correct": 0,
        "reasons": [
          "以前の計画は変更後の内容を含まないため、改めて影響を確認します。",
          "今朝の変更を評価できません。",
          "同じ行数でも台数は変わります。",
          "以前のレビュー対象に新しい差分は含まれません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
      },
      {
        "number": 29,
        "category": "Terraformの基本ワークフロー",
        "prompt": "承認フローで使う保存済みの実行計画があります。通常の画面では機密値が伏せられていました。計画ファイルの保管方針は？",
        "choices": [
          "表示が伏せ字ならファイルも全項目が匿名化済みと判断する",
          "拡張子だけを変えれば保護できると考える",
          "差分件数だけのファイルとして扱う",
          "機密情報を含み得る成果物として閲覧者と保管期間を制限する"
        ],
        "correct": 3,
        "reasons": [
          "画面の表示とファイル内の値は同じ扱いではありません。",
          "名前の変更では閲覧を制限できません。",
          "件数以外に設定や値も含まれます。",
          "保存した計画には画面で隠れている値が含まれる場合があります。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
      },
      {
        "number": 30,
        "category": "構成の記述",
        "prompt": "同じモジュールで店舗コードと環境名を連結した接頭辞を何度も使います。呼び出し元に新しい引数を増やさず、組み立て方を一か所にまとめるには？",
        "choices": [
          "各リソースに同じ式を複写する",
          "毎回呼び出し元で接頭辞を作り別の入力として渡す",
          "localsで式に名前を付けて参照する",
          "接頭辞をコメントにだけ書く"
        ],
        "correct": 2,
        "reasons": [
          "変更箇所が複数残ります。",
          "新たな引数が必要です。",
          "モジュール内部で計算結果を再利用できます。",
          "計算結果を他の式から参照できません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/values/locals"
      },
      {
        "number": 31,
        "category": "構成の記述",
        "prompt": "一つの設定値に、本番なら3、検証なら1を渡したい。環境の判定結果に従い二つの値の一方を選ぶ仕組みは？",
        "choices": [
          "文字列の連結",
          "条件式",
          "depends_on",
          "プロバイダーのalias"
        ],
        "correct": 1,
        "reasons": [
          "文字列をつなぐだけでは条件による選択になりません。",
          "条件の真偽で返す値を切り替えられます。",
          "依存する処理の順序を表します。",
          "接続設定を区別するための識別子です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/expressions/conditionals"
      },
      {
        "number": 32,
        "category": "構成の記述",
        "prompt": "同じ構成内で作るネットワークのIDをサーバーの引数から直接参照します。この参照からTerraformが自動的に把握できることは？",
        "choices": [
          "サーバーとネットワークの月額料金",
          "アプリの起動後に疎通確認が成功すること",
          "すべてのリソースが記述順に直列処理されること",
          "サーバーがネットワークに依存すること"
        ],
        "correct": 3,
        "reasons": [
          "料金の見積もりは参照からは決まりません。",
          "依存順序だけで稼働確認はできません。",
          "依存関係のない処理まで直列になるわけではありません。",
          "値の参照を解析して暗黙の依存関係を作ります。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/expressions/references"
      },
      {
        "number": 33,
        "category": "モジュール",
        "prompt": "各支店で同じ構成の保管領域を用意し、支店名と容量だけ変えます。共通仕様の修正を一つの定義に集約する方法は？",
        "choices": [
          "支店名と容量を入力にした共通モジュールを各支店から呼ぶ",
          "支店ごとに定義一式をコピーする",
          "異なる支店で同じstate上の同じアドレスを共有する",
          "支店ごとに出力値の名前だけを変える"
        ],
        "correct": 0,
        "reasons": [
          "共通処理をまとめ、支店固有の値だけを渡せます。",
          "仕様変更のたびに複数のコピーを直す必要があります。",
          "個々の保管領域を独立した管理対象として区別できません。",
          "出力名を分けても複数の実体は定義されません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/develop"
      },
      {
        "number": 34,
        "category": "モジュール",
        "prompt": "既定は東地域ですが、ある子モジュールだけ西地域のプロバイダー構成を使いたい。親では西地域の別名設定が定義済みです。子の既定の接続先に割り当てる方法は？",
        "choices": [
          "別名設定があるだけで子が自動的に西を選ぶと考える",
          "親のmoduleブロックでprovidersの対応を指定する",
          "子のモジュール名に西と付ける",
          "モジュールのversionを変更する"
        ],
        "correct": 1,
        "reasons": [
          "子が暗黙に継承するのは通常、既定の構成です。",
          "子が期待するプロバイダーを親の西地域の設定に対応付けられます。",
          "呼び出し名は接続設定を選びません。",
          "利用版と接続先は別の指定です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/develop/providers"
      },
      {
        "number": 35,
        "category": "モジュール",
        "prompt": "共通モジュールの配布元が変わりました。moduleブロック内で、Terraformがモジュールのコードをどこから取得するかを指定する引数は？",
        "choices": [
          "version",
          "providers",
          "source",
          "depends_on"
        ],
        "correct": 2,
        "reasons": [
          "対応する取得元で利用版を絞る引数です。",
          "プロバイダー構成の引き渡しを指定します。",
          "ローカルのパスやレジストリなど取得元を指定します。",
          "処理の依存関係を指定します。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/syntax"
      },
      {
        "number": 36,
        "category": "stateの管理",
        "prompt": "バックエンドの認証情報を構成に直接書く案が出ました。利用中のバックエンドが環境変数による認証に対応しています。構成ファイルや保存済み計画への認証情報の混入を減らす方針は？",
        "choices": [
          "バックエンドの設定に値を直書きする",
          "初期化のバックエンド設定引数なら必ず保存されないと考える",
          "通常の入力変数をバックエンドブロックから参照する",
          "承認済みの実行環境から対応する環境変数で提供する"
        ],
        "correct": 3,
        "reasons": [
          "構成や初期化時に保存される情報に値が残り得ます。",
          "その方法でも設定情報が計画などに残る場合があります。",
          "バックエンド設定から通常の入力変数は参照できません。",
          "バックエンド設定に認証値を直接埋め込まずに渡せます。実行環境の権限も限定します。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/backend"
      },
      {
        "number": 37,
        "category": "stateの管理",
        "prompt": "承認済みの緊急対応で管理画面から容量が変更されました。まず実体の変化をstateと出力値に反映する場合の差分だけを調べ、実体を元に戻す計画は含めたくありません。どの計画モードが適切ですか？",
        "choices": [
          "通常の計画で元の構成との差を解消する",
          "refresh-onlyモード",
          "変更確認時の状態の再取得を省略する",
          "書式検査だけを行う"
        ],
        "correct": 1,
        "reasons": [
          "構成に合わせて実体を戻す提案が含まれる可能性があります。",
          "実体に合わせたstateとルート出力の更新内容を確認できます。計画の作成だけでは確定しません。",
          "今回知りたい外部変更を見落とすおそれがあります。",
          "実体とstateの差は分かりません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
      },
      {
        "number": 38,
        "category": "インフラの保守",
        "prompt": "運用引き継ぎで、stateに記録されたリソースアドレスを一覧にします。個別の属性値までは表示しない場合、どのコマンドが適切ですか？",
        "choices": [
          "terraform state list",
          "terraform state show",
          "terraform output",
          "terraform providers"
        ],
        "correct": 0,
        "reasons": [
          "stateが把握している管理対象のアドレスを列挙します。",
          "指定した1件の詳細を調べるための操作です。",
          "ルートモジュールの出力値を表示します。",
          "構成などが必要とするプロバイダーを確認します。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/state/list"
      },
      {
        "number": 39,
        "category": "HCP Terraform",
        "prompt": "HCP Terraformで複数の研修用ワークスペースを運用しています。共通の部門コードを対象のワークスペースだけにまとめて配布し、一か所で更新したい。何を使いますか？",
        "choices": [
          "各ワークスペースに同じ変数を個別登録する",
          "組織内すべてを対象にグローバルな変数セットを使う",
          "各実行のコメントに部門コードを記録する",
          "対象を指定した変数セット"
        ],
        "correct": 3,
        "reasons": [
          "更新箇所が分散します。",
          "研修以外にも設定が及びます。",
          "コメントは変数の値として供給されません。",
          "共通変数をまとめて複数のワークスペースに関連付けられます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cloud-docs/workspaces/variables/managing-variables"
      },
      {
        "number": 40,
        "category": "HCP Terraform",
        "prompt": "HCP Terraformで、必須の費用管理タグがない変更を適用前に自動で検出し、共通ルールで制止したい。ポリシー適用機能を利用できる場合、何を設計しますか？",
        "choices": [
          "レビュー手順書に注意点を追記するだけ",
          "タグがなくても続行できる助言だけのポリシー",
          "対象ワークスペースで実行計画を検査する必須ポリシー",
          "適用後の利用明細だけを確認する"
        ],
        "correct": 2,
        "reasons": [
          "周知はできますが自動判定はできません。",
          "違反の通知はできても確実に停止できません。",
          "計画の内容を組織の基準と照合し、違反時に適用を止められます。",
          "事後の点検では適用前の防止になりません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cloud-docs/policy-enforcement"
      },
      {
        "number": 41,
        "category": "構成の記述",
        "prompt": "ローカルでTerraformの計画を確認します。ルートモジュールで定義した店舗数に、毎回ファイル名を指定せず値を渡したい。作業ディレクトリで標準のCLIが自動で読み込む変数定義ファイルは？",
        "choices": [
          "shops.tfvars",
          "shops.auto.tfvars",
          "shops.txt",
          "shops.json"
        ],
        "correct": 1,
        "reasons": [
          "任意の名前に.tfvarsを付けただけではファイルの指定が必要です。",
          ".auto.tfvarsで終わる変数定義ファイルは自動で読み込まれます。",
          "通常のテキストファイルは自動読込の対象外です。",
          "JSON形式なら自動読込の命名規則に合う.auto.tfvars.jsonなどを使います。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/values/variables"
      },
      {
        "number": 42,
        "category": "IaCとTerraform",
        "prompt": "同じディレクトリにあるmain.tfから、通信設定だけをnetwork.tfへ移しました。通常の.tfファイルでブロックの中身は同じです。Terraformでの扱いは？",
        "choices": [
          "main.tfだけを読む",
          "networkという子モジュールができる",
          "両方を一つのモジュールとして読む",
          "ファイルごとにstateを分ける"
        ],
        "correct": 2,
        "reasons": [
          "main.tfという名前に特別な読込指定はありません。",
          "ファイルを分けるだけでは子モジュールにはなりません。",
          "同一ディレクトリの構成ファイルはまとめて評価されます。",
          "ファイルの境界で状態の保存先は分かれません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/files"
      },
      {
        "number": 43,
        "category": "構成の記述",
        "prompt": "店舗コードを重複なく持ちたい。順番は不要で、各要素は文字列です。型自体が重複を取り除くものは？",
        "choices": [
          "set(string)",
          "list(string)",
          "map(string)",
          "string"
        ],
        "correct": 0,
        "reasons": [
          "集合では同じ値が一つにまとまります。",
          "順序を持ち、重複も許します。",
          "キーは一意でも異なるキーの値は重複できます。",
          "文字列一つを表す型です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/expressions/types"
      },
      {
        "number": 44,
        "category": "構成の記述",
        "prompt": "支店オブジェクトのリストから、営業中の支店だけを選び、支店名のリストを作りたい。リソースは増やしません。適する式は？",
        "choices": [
          "リスト全体のlength",
          "リソースのcount",
          "全支店を名前順に並べるだけの式",
          "ifで要素を絞るfor式"
        ],
        "correct": 3,
        "reasons": [
          "要素数しか返しません。",
          "リソースの個数を指定する引数です。",
          "休業中の支店も残ります。",
          "条件を満たす要素を選び、名前に変換できます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/expressions/for"
      },
      {
        "number": 45,
        "category": "構成の記述",
        "prompt": "共通タグの部署は営業、案件タグの部署は開発です。mergeに共通タグ、案件タグの順で渡すと、同じキーの部署はどうなりますか？",
        "choices": [
          "営業になる",
          "開発になる",
          "営業と開発の配列になる",
          "必ず重複エラーになる"
        ],
        "correct": 1,
        "reasons": [
          "先頭の値を優先する規則ではありません。",
          "同じキーには後から渡した値が優先されます。",
          "値は自動で配列にまとめられません。",
          "キーの重複には上書き規則があります。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/functions/merge"
      },
      {
        "number": 46,
        "category": "構成の記述",
        "prompt": "同じ仕様の端末をcountで3台定義します。表示用の番号を1、2、3としたい場合に使う式は？",
        "choices": [
          "count.index",
          "count.index + 3",
          "各端末で固定値3を使う",
          "count.index + 1"
        ],
        "correct": 3,
        "reasons": [
          "0、1、2になります。",
          "3、4、5になります。",
          "全台が同じ番号になります。",
          "インデックスは0から始まるので1を加えます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/count"
      },
      {
        "number": 47,
        "category": "構成の記述",
        "prompt": "構成に入力変数regionとローカル値regionがあります。入力値を加工して作ったローカル値を別の式から参照するには？",
        "choices": [
          "var.region",
          "locals.region",
          "local.region",
          "module.region"
        ],
        "correct": 2,
        "reasons": [
          "加工前の入力変数を指します。",
          "ブロック名をそのまま参照には使えません。",
          "定義はlocalsブロックでも参照の接頭辞は単数形です。",
          "子モジュールの参照に使う形式です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/expressions/references"
      },
      {
        "number": 48,
        "category": "モジュール",
        "prompt": "親の構成ファイルと同じディレクトリ内にmodules/storeというサブディレクトリがあります。このローカルモジュールを相対パスで指定するsourceの値は？",
        "choices": [
          "../modules/store",
          "./modules/store",
          "/modules/store",
          "./modules/store/main.tf"
        ],
        "correct": 1,
        "reasons": [
          "一つ上の階層を起点にします。",
          "先頭の./で現在のモジュールからの相対パスを表します。",
          "ルートを起点にした絶対パスです。",
          "モジュールは個別ファイルではなくディレクトリを指定します。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/sources"
      },
      {
        "number": 49,
        "category": "モジュール",
        "prompt": "社内モジュールの使い方を、利用者が独立した構成として試せる形で同梱します。標準的な配置場所は？",
        "choices": [
          "examples/の下に用途別のディレクトリを置く",
          "モジュール本体のmain.tfに利用例のリソースを追加する",
          ".terraform/にだけ保存する",
          "変数の説明欄だけに書く"
        ],
        "correct": 0,
        "reasons": [
          "利用例を本体と分け、入力と呼び出し方を示せます。",
          "本体を使うたびに例のリソースも構成に入ります。",
          "初期化で管理されるローカル作業用の領域です。",
          "説明は読めますが、独立した構成として試せません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/develop/structure"
      },
      {
        "number": 50,
        "category": "Terraformの基礎",
        "prompt": "複数の親から利用される子モジュールが、プロバイダーの2.4.0から使える機能を必要とします。互換性のある上位版も許し、上限の管理を親に任せる制約は？",
        "choices": [
          "= 2.4.0",
          ">= 2.4.0",
          "< 2.4.0",
          "~> 2.4.0"
        ],
        "correct": 1,
        "reasons": [
          "この版以外を許しません。",
          "必要な最低版だけを指定します。",
          "必要な機能がない版だけになります。",
          "2.5.0以降も除外する上限が入ります。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/providers/requirements"
      },
      {
        "number": 51,
        "category": "Terraformの基礎",
        "prompt": "terraformブロック内でCLI本体のバージョン制約を入力変数から切り替えようとしています。構成を読み込む段階で必要なこの値をどう記述しますか？",
        "choices": [
          "ローカル値から取得する",
          "子モジュールの出力を使う",
          "データソースから取得する",
          "制約をリテラルの文字列で書く"
        ],
        "correct": 3,
        "reasons": [
          "ローカル値も評価が必要です。",
          "子の評価結果を初期設定には使えません。",
          "プロバイダー経由の取得より前に設定が必要です。",
          "terraformブロックでは入力変数などへの参照は使えません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/terraform"
      },
      {
        "number": 52,
        "category": "インフラの保守",
        "prompt": "承認担当者が、保存済みの実行計画ファイルを人が読める形式で確認します。新しい計画を作らずに使うコマンドは？",
        "choices": [
          "terraform showにそのファイルを指定する",
          "terraform planで計画を作り直す",
          "terraform output",
          "terraform validate"
        ],
        "correct": 0,
        "reasons": [
          "保存した計画の差分を表示できます。",
          "別の時点の計画となる可能性があります。",
          "状態にある出力値を表示します。",
          "構成の整合性を検査する機能です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/show"
      },
      {
        "number": 53,
        "category": "インフラの保守",
        "prompt": "ルートモジュールが公開する文字列の出力値store_codeだけを、引用符を付けずに社内ツールで受け取りたい。機密値は含みません。適するコマンドは？",
        "choices": [
          "terraform output -json store_code",
          "terraform output",
          "terraform output -raw store_code",
          "terraform state list"
        ],
        "correct": 2,
        "reasons": [
          "文字列はJSON形式で引用符が付きます。",
          "全出力が名前付きで表示されます。",
          "指定した単純な値を生の文字列として表示します。",
          "管理対象のアドレスが並びます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/output"
      },
      {
        "number": 54,
        "category": "インフラの保守",
        "prompt": "親と子でプロバイダーのバージョン制約が合いません。構成内のどのモジュールがどのプロバイダーを必要としているか、ツリーで確認するには？",
        "choices": [
          "terraform providers",
          "terraform version",
          "terraform fmt",
          "terraform output"
        ],
        "correct": 0,
        "reasons": [
          "モジュールごとのプロバイダー要件を調べられます。",
          "バージョン情報だけでは要求元の階層が分かりません。",
          "設定ファイルの書式を整えます。",
          "ルートの出力値が対象です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/providers"
      },
      {
        "number": 55,
        "category": "stateの管理",
        "prompt": "チームがリモートバックエンドを使っています。通常の保存時に通信障害が発生し、Terraformが新しいstateをローカルに退避したと報告しました。まず守るべき情報は？",
        "choices": [
          "共有側のstateだけを最新版とみなす",
          "構成ファイルの書式だけを記録する",
          "退避されたstateを制限された場所で保全し、共有側との整合を確認する",
          "ロックファイルだけを保存する"
        ],
        "correct": 2,
        "reasons": [
          "失敗した更新が反映されていない可能性があります。",
          "実際のリソースと構成の対応を保持できません。",
          "書き込み失敗時に最新の状態がローカルだけに残る場合があります。",
          "依存関係の版とstateの内容は異なります。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/state/backends"
      },
      {
        "number": 56,
        "category": "stateの管理",
        "prompt": "同じバックエンドのTerraform CLIワークスペースを部署ごとに分ける案があります。部署ごとに異なる認証情報と独立したアクセス制御が必須です。設計レビューでの判断は？",
        "choices": [
          "ワークスペース名を部署名にすれば十分",
          "別のバックエンド構成など、権限を独立管理できる単位に分ける",
          "変数の初期値を部署ごとに変えれば十分",
          "構成ファイルを部署名で分ければ十分"
        ],
        "correct": 1,
        "reasons": [
          "命名だけではアクセスは制限されません。",
          "同じバックエンドのCLIワークスペースだけでは必要な権限境界を作れません。",
          "入力の違いは認可の仕組みではありません。",
          "ファイル名から権限境界は生まれません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/state/workspaces"
      },
      {
        "number": 57,
        "category": "HCP Terraform",
        "prompt": "HCP Terraformで共通基盤の変更が正常に適用された後にだけ、関連するアプリ用ワークスペースの実行をキューに入れたい。どの機能を使いますか？",
        "choices": [
          "両方の変数セットを共通化する",
          "両方の計画を同時刻に予約する",
          "下流から上流へ逆向きにトリガーを設定する",
          "アプリ側の実行トリガーに共通基盤を上流として登録する"
        ],
        "correct": 3,
        "reasons": [
          "設定値の共有で実行順は決まりません。",
          "上流の成功を条件にできません。",
          "起点と実行先が逆になります。",
          "上流の適用成功を契機に下流の実行を開始できます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cloud-docs/workspaces/settings/run-triggers"
      },
      {
        "number": 58,
        "category": "HCP Terraform",
        "prompt": "HCP Terraformで担当者が画面を開き続けずに、対象ワークスペースの実行エラーを知りたい。実行ルールは変えません。適する設定は？",
        "choices": [
          "正常終了だけを通知する",
          "実行履歴を手動で確認する",
          "通知で実行エラーのイベントを選ぶ",
          "変数セットに担当部署を追加する"
        ],
        "correct": 2,
        "reasons": [
          "エラー発生時には通知対象になりません。",
          "担当者が見に行く必要があります。",
          "対象の状態変化を指定した通知先に知らせられます。",
          "値を登録しても通知は設定されません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cloud-docs/workspaces/settings/notifications"
      },
      {
        "number": 59,
        "category": "HCP Terraform",
        "prompt": "承認した社内ネットワークモジュールを一般公開せず、複数チームが版を選んで再利用できるカタログをHCP Terraformで提供したい。何を使いますか？",
        "choices": [
          "公開レジストリへの一般公開",
          "ワークスペースの実行履歴",
          "共通変数セット",
          "プライベートレジストリ"
        ],
        "correct": 3,
        "reasons": [
          "社内限定という要件を満たしません。",
          "実行記録はモジュール配布用のカタログではありません。",
          "共有できるのは設定値で、モジュール本体ではありません。",
          "組織内でモジュールを共有し、版を管理できます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cloud-docs/registry"
      },
      {
        "number": 60,
        "category": "HCP Terraform",
        "prompt": "一つのGitリポジトリの直下に複数部門の構成があり、販売部のルートモジュールはsales/prodにあります。HCP Terraformでその場所を実行の起点にする設定は？",
        "choices": [
          "作業ディレクトリをsales/prodにする",
          "ワークスペースの表示名をsalesにする",
          "通知の対象を販売部にする",
          "ブランチ名だけをprodにする"
        ],
        "correct": 0,
        "reasons": [
          "指定したサブディレクトリでTerraformが実行されます。",
          "表示名は実行場所を指定しません。",
          "連絡先だけが変わります。",
          "ブランチの指定だけではその中のディレクトリは選べません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cloud-docs/workspaces/settings/vcs"
      },
      {
        "number": 61,
        "category": "Terraformの基礎",
        "prompt": "研修用の構成でネットワーク、サーバー、データソースの依存関係を図で説明します。リソース間の依存を表すDOT形式のデータを出力するコマンドは？",
        "choices": [
          "terraform providers",
          "terraform graph",
          "terraform output",
          "terraform state list"
        ],
        "correct": 1,
        "reasons": [
          "モジュールごとのプロバイダー要件を確認するためのものです。",
          "依存関係をDOT形式で出力します。画像にするには別途描画が必要です。",
          "ルートモジュールの出力値を表示します。",
          "状態にあるリソースのアドレスを並べますが、依存を表す線は出力しません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/graph"
      },
      {
        "number": 62,
        "category": "IaCとTerraform",
        "prompt": "支店ごとに管理画面から設定していたため、いつ何を変更したのか追えません。IaCで意図した設定の変更理由を後から確認しやすくする運用は？",
        "choices": [
          "最新のstateだけを保管する",
          "実行時刻だけを記録する",
          "構成をバージョン管理し、差分と変更理由をレビューに残す",
          "担当者ごとに別の手順書を使う"
        ],
        "correct": 2,
        "reasons": [
          "現在の対応関係だけでは変更の意図は分かりません。",
          "時刻から変更した設定や理由は読めません。",
          "構成の変更内容と判断の経緯を対応付けられます。",
          "同じ変更を基準に比較しにくくなります。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/intro"
      },
      {
        "number": 63,
        "category": "IaCとTerraform",
        "prompt": "研修環境を毎月新しい受講者向けに用意します。クラスごとに識別子だけを変え、構成のばらつきを抑えたい。IaCの再現性を活かす方法は？",
        "choices": [
          "確認済みの構成の版をそろえ、クラスごとの値を入力で渡す",
          "前回のstateを別クラス用に複製する",
          "各担当が前回の記憶で設定する",
          "前回の保存済み計画を全クラスで共用する"
        ],
        "correct": 0,
        "reasons": [
          "共通仕様を固定しつつ、必要な違いを入力として管理できます。",
          "前回の実体との対応まで引き継いでしまいます。",
          "手作業の差が残ります。",
          "計画は作成時の構成や状態を前提とします。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/intro"
      },
      {
        "number": 64,
        "category": "Terraformの基本ワークフロー",
        "prompt": "変更計画に「追加1、変更0、削除1」とあり、対象の同じアドレスには置き換えの表示があります。この1件をどう読みますか？",
        "choices": [
          "変更が0なので何も起こらない",
          "必ず無停止で切り替わる",
          "管理する実体が最終的に2件増える",
          "既存の実体を別の実体に置き換える計画"
        ],
        "correct": 3,
        "reasons": [
          "その場での更新が0でも追加と削除があります。",
          "件数だけでは順序や稼働の継続は保証されません。",
          "作成だけでなく削除も予定されています。",
          "置き換えは作成と削除の両方に数えられます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
      },
      {
        "number": 65,
        "category": "Terraformの基本ワークフロー",
        "prompt": "CIでterraform planの詳細終了コードを利用します。実行が正常終了し、構成に差分があるときのコードは？",
        "choices": [
          "0",
          "2",
          "1",
          "追加する台数と同じ数"
        ],
        "correct": 1,
        "reasons": [
          "正常終了して差分がない場合です。",
          "詳細終了コードでは差分ありの成功を2で表します。",
          "エラーを示します。",
          "終了コードはリソースの件数を表しません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
      },
      {
        "number": 66,
        "category": "構成の記述",
        "prompt": "交換が必要な機器で、新旧を同時に用意でき、識別子の重複も起きません。既存の実体を削除する前に新しい実体を作る順序を指定するのは？",
        "choices": [
          "prevent_destroy",
          "depends_on",
          "count",
          "create_before_destroy"
        ],
        "correct": 3,
        "reasons": [
          "削除を含む計画を制限する設定で、順序は指定しません。",
          "別の依存先との順序を表します。",
          "管理するインスタンス数の指定です。",
          "置き換え時の作成と削除の順序を指定します。稼働確認は別途必要です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
      },
      {
        "number": 67,
        "category": "構成の記述",
        "prompt": "重要な保管領域のresourceブロックを残したまま設定変更を検討します。削除を伴う置き換えが必要な場合にTerraformが計画を拒否する保護は？",
        "choices": [
          "create_before_destroy",
          "変更計画をファイルに保存する",
          "prevent_destroy",
          "出力をsensitiveにする"
        ],
        "correct": 2,
        "reasons": [
          "作成を先にしても旧実体の削除は残ります。",
          "保存だけでは計画内容を制限しません。",
          "この設定が構成に残っている間、対象の削除を含む計画を拒否します。",
          "表示を抑制しても削除は制限されません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
      },
      {
        "number": 68,
        "category": "stateの管理",
        "prompt": "同じ作業ディレクトリで複数のCLIワークスペースを使っています。切り替えずに、今選んでいるワークスペースの識別名だけを表示するのは？",
        "choices": [
          "terraform workspace list",
          "terraform workspace show",
          "terraform state list",
          "terraform version"
        ],
        "correct": 1,
        "reasons": [
          "現在の選択を含む一覧が出ます。",
          "現在選択しているワークスペースを表示します。",
          "管理対象のリソースアドレスを表示します。",
          "CLIなどのバージョンを表示します。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/workspace/show"
      },
      {
        "number": 69,
        "category": "インフラの保守",
        "prompt": "架空の研修データで診断ログを有効にしています。標準エラー出力だけでなく、指定した保護済みファイルへログを追記するための環境変数は？",
        "choices": [
          "TF_LOG_PATH",
          "TF_LOG",
          "TF_WORKSPACE",
          "TF_VAR_region"
        ],
        "correct": 0,
        "reasons": [
          "ログが有効なときの保存先を指定します。機密情報を含み得るため閲覧者を限定します。",
          "ログの有効化や詳細度を制御しますが、保存先ではありません。",
          "CLIワークスペースを指定します。",
          "regionという入力変数に値を渡します。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/internals/debugging"
      },
      {
        "number": 70,
        "category": "stateの管理",
        "prompt": "同じルートモジュールに、チームA用とB用のbackendブロックを二つ書きました。Terraformの構成上の制約は？",
        "choices": [
          "ファイルを二つにすれば同じディレクトリでも有効",
          "一つの構成で指定できるbackendブロックは一つまで",
          "最後に書いた設定だけが優先される",
          "プロバイダーごとに一つずつ必要"
        ],
        "correct": 1,
        "reasons": [
          "ファイルを分けても同じモジュールとして読まれます。",
          "保存先を独立させるなら構成の分離などを検討します。",
          "複数のバックエンドを上書き順で処理しません。",
          "バックエンドの個数はプロバイダー数とは連動しません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/backend"
      },
      {
        "number": 71,
        "category": "stateの管理",
        "prompt": "承認済みの保存先へバックエンドを移す計画です。既存stateを新しい保存先にコピーする目的で、初期化時に検討するオプションは？",
        "choices": [
          "再設定用の-reconfigure",
          "依存関係更新用の-upgrade",
          "バックエンド初期化を省く-backend=false",
          "移行を行う-migrate-state"
        ],
        "correct": 3,
        "reasons": [
          "以前の設定を無視して再設定し、既存stateを移行しません。",
          "プロバイダーやモジュールの更新に使います。",
          "保存先を移すための指定ではありません。",
          "既存stateの移行を試みます。実施前にバックアップや移行先の確認が必要です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/init"
      },
      {
        "number": 72,
        "category": "stateの管理",
        "prompt": "別の構成がterraform_remote_stateで参照する予定の値は、作成側の子モジュールだけが出力しています。作成側で共有を許可した値を参照可能にするには？",
        "choices": [
          "ルートモジュールの出力として明示する",
          "子モジュールのフォルダー名を変える",
          "子モジュールに説明文を追加する",
          "参照側に同名のローカル値だけを宣言する"
        ],
        "correct": 0,
        "reasons": [
          "参照できるのは保存されたルート出力です。状態全体へのアクセス権限も考慮します。",
          "出力の公開範囲は変わりません。",
          "説明を付けてもルート出力は増えません。",
          "同名にしても別の状態から値は取得されません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/state/remote-state-data"
      },
      {
        "number": 73,
        "category": "stateの管理",
        "prompt": "構成から古いリソースの定義がなくなった後も、Terraformはその実体とほかのリソースの依存順序を考慮します。そのためにstateが持つ情報は？",
        "choices": [
          "設定ファイルの行番号だけ",
          "Gitのコミットメッセージだけ",
          "過去に記録したリソース間の依存関係",
          "担当者の操作時刻だけ"
        ],
        "correct": 2,
        "reasons": [
          "行の位置は依存順序を表しません。",
          "変更理由はTerraformの依存グラフではありません。",
          "構成だけから復元できない順序の判断にも使います。",
          "作業の時系列だけでは依存の向きは分かりません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/state/purpose"
      },
      {
        "number": 74,
        "category": "インフラの保守",
        "prompt": "部署間で管理を移管します。元の構成で、実体を残して管理対象から外す意図をレビュー可能にする設定は？",
        "choices": [
          "removedブロックでdestroyをfalseにする",
          "resourceブロックだけを取り除く",
          "movedで同じ構成内の別アドレスへ移す",
          "出力値だけを取り除く"
        ],
        "correct": 0,
        "reasons": [
          "対象の実体を削除せずに管理から外す計画を表せます。",
          "通常は実体の削除が計画されるため要件に合いません。",
          "アドレスを変えても管理は続きます。",
          "表示対象から消えても実体の管理は続きます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/block/removed"
      },
      {
        "number": 75,
        "category": "インフラの保守",
        "prompt": "既存の保管領域を取り込むレビューで、一つの実体が同じstateの二つのアドレスに登録される案を見つけました。適切な判断は？",
        "choices": [
          "二つに登録すると自動で予備機ができる",
          "同じ実体なら先に書いた方だけが管理する",
          "管理先を一つに決め、二重の取り込みを避ける",
          "タグを分けるだけで別の実体になる"
        ],
        "correct": 2,
        "reasons": [
          "取り込みは実体の複製ではありません。",
          "記述順で管理者が自動選択される仕組みはありません。",
          "Terraformは一つの実体と一つのリソースインスタンスの対応を前提とします。",
          "属性を変えても同じ実体への二重の対応は解消しません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/import/usage"
      },
      {
        "number": 76,
        "category": "構成の記述",
        "prompt": "研修用の文字列とリストだけで、Terraformの関数を組み合わせた式の結果を対話的に確認します。構成に一時的な出力を増やさず使うのは？",
        "choices": [
          "terraform validate",
          "terraform console",
          "terraform fmt",
          "terraform providers"
        ],
        "correct": 1,
        "reasons": [
          "構成の妥当性を調べるコマンドです。",
          "式を入力して評価した結果を確認できます。",
          "書式の整形が目的です。",
          "依存するプロバイダー要件を確認します。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/console"
      },
      {
        "number": 77,
        "category": "モジュール",
        "prompt": "Gitで配布する社内モジュールをレビューした時点の内容に固定したい。移動するブランチ先端に追従せず、同じコミットを識別する方法は？",
        "choices": [
          "refに更新され続けるmainを指定する",
          "プロバイダーの制約だけを厳密にする",
          "モジュール呼び出しのラベルを変更する",
          "Gitソースのrefに完全なコミットIDを指定する"
        ],
        "correct": 3,
        "reasons": [
          "取得時期によって内容が異なり得ます。",
          "Gitモジュールの版までは固定しません。",
          "呼び出し先のコミットは指定されません。",
          "対象のコミットを直接指定できます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/sources"
      },
      {
        "number": 78,
        "category": "HCP Terraform",
        "prompt": "HCP Terraformをstateの保存先に使いつつ、計画の処理は社内の承認済み端末で実行する運用です。ワークスペースで選ぶ実行モードは？",
        "choices": [
          "Remote",
          "Agent",
          "Local",
          "プロジェクトの表示名を変える"
        ],
        "correct": 2,
        "reasons": [
          "HCP Terraform側の実行環境で処理します。",
          "指定したエージェントに実行を委任する方式です。",
          "実行はローカル側で行い、状態はHCP Terraformで管理できます。",
          "表示名は実行場所を選ぶ設定ではありません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cloud-docs/workspaces/settings"
      },
      {
        "number": 79,
        "category": "HCP Terraform",
        "prompt": "HCP Terraformのワークスペースで、構成が宣言するwarehouse_sizeという入力変数に値を直接渡します。TF_VAR_の接頭辞を付けず同名で登録する種類は？",
        "choices": [
          "環境変数のwarehouse_size",
          "ワークスペースのタグ",
          "実行のコメント",
          "Terraform変数"
        ],
        "correct": 3,
        "reasons": [
          "通常の環境変数は同名だけではTerraformの入力になりません。",
          "分類や検索用で、構成の入力値ではありません。",
          "レビュー用の説明で、入力値を設定しません。",
          "構成の入力変数に対応するキーを指定します。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cloud-docs/workspaces/variables"
      },
      {
        "number": 80,
        "category": "HCP Terraform",
        "prompt": "HCP Terraformで自動適用は無効です。変更を含む計画が成功し、必要な事前検査も終わりました。画面がNeeds Confirmationのときの状況は？",
        "choices": [
          "権限を持つ担当者の確認を待っている",
          "適用が成功して完了した",
          "計画の構文エラーで停止した",
          "変更がなく終了した"
        ],
        "correct": 0,
        "reasons": [
          "計画はできていますが、変更はまだ適用されていません。",
          "適用完了と確認待ちは別の段階です。",
          "前提では計画が正常に完了しています。",
          "変更があるため確認が必要な状態です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cloud-docs/run/states"
      },
      {
        "number": 81,
        "category": "構成の記述",
        "prompt": "支店別の研修会場コードをまとめたリストは、先頭が［A、B］、次が空のリスト、最後が［B、C］です。Terraformのflattenだけを適用するとどうなる？",
        "choices": [
          "［A、B、C］",
          "［A、B、B、C］",
          "［A、B、null、B、C］",
          "［C、B、B、A］"
        ],
        "correct": 1,
        "reasons": [
          "重複を除く処理は別に必要です。",
          "内側のリストの要素が順に並び、両方のBが残ります。",
          "空のリストは要素を追加しないためnullは入りません。",
          "入れ子の解消で順序は反転しません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/functions/flatten"
      },
      {
        "number": 82,
        "category": "Terraformの基礎",
        "prompt": "すべてのプロバイダー構成にaliasを付けた。別名を指定していないリソースが使う既定の構成はどうなる？",
        "choices": [
          "最初に書いた別名が選ばれる",
          "最後に書いた別名が選ばれる",
          "全構成がまとめて使われる",
          "暗黙の空の既定構成が使われる"
        ],
        "correct": 3,
        "reasons": [
          "記述順で既定は決まりません。",
          "後から書いても既定にはなりません。",
          "一つのリソースで複数の別名を合成しません。",
          "必須設定をほかから取得できない場合はエラーになります。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/providers/configuration"
      },
      {
        "number": 83,
        "category": "IaCとTerraform",
        "prompt": "親のフォルダー内に、試作した設定を子フォルダーとして置いた。親にはその子を呼び出す記述がない。親の構成を読むとき、試作分も自動で含まれる？",
        "choices": [
          "含まれない。子フォルダーは別のモジュールとして扱われる",
          "必ず含まれる。配下をすべて再帰的に読む",
          "子のファイルがmain.tfなら含まれる",
          "親と同じプロバイダーなら含まれる"
        ],
        "correct": 0,
        "reasons": [
          "利用するには親から呼び出します。",
          "一つのモジュールの範囲は同じディレクトリです。",
          "ファイル名だけでは呼び出されません。",
          "利用先の一致はモジュールの指定にはなりません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/files"
      },
      {
        "number": 84,
        "category": "IaCとTerraform",
        "prompt": "後輩が「先に作りたいものをファイルの先頭へ移せば順序を固定できる」と提案した。独立したリソースが複数ある場合、どの説明が適切？",
        "choices": [
          "先頭の定義が必ず完了してから次に進む",
          "ファイル名の辞書順で必ず直列になる",
          "依存関係がなければ並行して処理され得る",
          "リソース名の短い順に処理する"
        ],
        "correct": 2,
        "reasons": [
          "記述順を手続きの順序とはみなしません。",
          "ファイル名では処理順を固定できません。",
          "宣言の掲載順だけでは依存関係になりません。",
          "文字数は依存関係の根拠になりません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language"
      },
      {
        "number": 85,
        "category": "Terraformの基礎",
        "prompt": "同じモジュールで、提供元が異なり末尾の種類名がどちらもhttpのプロバイダーを使う。構成内の名前の衝突をどう解消する？",
        "choices": [
          "両方を同じローカル名で宣言する",
          "別のtfファイルに分けるだけ",
          "提供元ごとに異なるローカル名を付けて参照する",
          "バージョン番号だけを変える"
        ],
        "correct": 2,
        "reasons": [
          "どちらの提供元か区別できません。",
          "同じモジュールでは名前の範囲が共通です。",
          "各ソースにモジュール内で一意の識別名を対応させます。",
          "ソースの区別にはなりません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/providers/requirements"
      },
      {
        "number": 86,
        "category": "Terraformの基礎",
        "prompt": "安定版のプロバイダーに「~> 3.4.2」という制約がある。ほかの制約がない場合、次のうち許容される版は？",
        "choices": [
          "3.4.9",
          "3.4.1",
          "3.5.0",
          "4.0.0"
        ],
        "correct": 0,
        "reasons": [
          "3.4.2以上で3.5.0未満の範囲です。",
          "指定した下限より古い版です。",
          "次のマイナー版は含みません。",
          "メジャー版の更新は範囲外です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/expressions/version-constraints"
      },
      {
        "number": 87,
        "category": "Terraformの基礎",
        "prompt": "子モジュールが親から既定のプロバイダー構成を継承する。子自身が必要とするプロバイダーのソースと版の条件はどこに宣言する？",
        "choices": [
          "親の変数ファイルだけ",
          "子のrequired_providers",
          "子のoutputだけ",
          "stateの保存先だけ"
        ],
        "correct": 1,
        "reasons": [
          "入力値の指定ではプロバイダー要件になりません。",
          "接続設定を継承しても、依存するプロバイダーの要件はモジュールごとに宣言します。",
          "出力は利用側に結果を渡す仕組みです。",
          "保存先にプロバイダーの版の条件は記述しません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/develop/providers"
      },
      {
        "number": 88,
        "category": "Terraformの基本ワークフロー",
        "prompt": "構成の検証に使うCIで、モジュールとプロバイダーは準備したいが、実運用のバックエンドへの接続は不要。validateの前に使う初期化方法は？",
        "choices": [
          "terraform fmtだけ",
          "terraform outputだけ",
          "terraform versionだけ",
          "terraform init -backend=false"
        ],
        "correct": 3,
        "reasons": [
          "整形では必要なプラグインを取得しません。",
          "状態に記録した出力を読む操作です。",
          "バージョンを表示しても依存関係は準備されません。",
          "バックエンドの初期化を省き検証に必要な依存関係を準備できます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/validate"
      },
      {
        "number": 89,
        "category": "Terraformの基本ワークフロー",
        "prompt": "親の構成に外部レジストリの子モジュールを新しく追加した。既存の作業ディレクトリで再度初期化してもよい？",
        "choices": [
          "よい。既存の作業場所で再実行して新しい依存先を取得できる",
          "不可。毎回新しいリポジトリが必要",
          "不可。既存のstateを消す必要がある",
          "不要。ファイルを保存した瞬間に必ず取得される"
        ],
        "correct": 0,
        "reasons": [
          "初期化は構成変更後にも繰り返せます。",
          "同じ作業場所で再実行できます。",
          "依存先の追加で状態の削除は不要です。",
          "保存だけではTerraformの初期化は実行されません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/init"
      },
      {
        "number": 90,
        "category": "Terraformの基本ワークフロー",
        "prompt": "親と、その下にある複数の自作モジュールをまとめて標準形式に整えたい。terraform fmtでサブディレクトリも対象にする指定は？",
        "choices": [
          "-check",
          "-recursive",
          "-diff",
          "-list=false"
        ],
        "correct": 1,
        "reasons": [
          "書き換えずに整形済みかを検査します。",
          "配下のディレクトリもたどります。",
          "整形による差分を表示します。",
          "ファイル名の表示を抑える指定です。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/fmt"
      },
      {
        "number": 91,
        "category": "Terraformの基本ワークフロー",
        "prompt": "構成がterraform validateに合格した。来週使う具体的な入力値と現在の環境で何が変わるかを審査したい。合格だけで分かる？",
        "choices": [
          "分かる。実環境との差分もすべて検査済み",
          "分かる。運用時の権限もすべて検証済み",
          "分かる。料金の上限内であることも保証される",
          "分からない。対象の入力値と環境で計画を確認する"
        ],
        "correct": 3,
        "reasons": [
          "実際の状態との比較は計画の役割です。",
          "リモートサービスの操作可否までは保証しません。",
          "構成検査は請求額を保証しません。",
          "validateは主に構成の構文や内部の整合性を検査します。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cli/commands/validate"
      },
      {
        "number": 92,
        "category": "モジュール",
        "prompt": "親と子の両方にregionという入力変数がある。親は東京を指定し、子の既定値は大阪。親のmoduleブロックからregionを渡さなかった。子が使う値は？",
        "choices": [
          "東京",
          "東京と大阪の両方",
          "大阪",
          "必ずエラー"
        ],
        "correct": 2,
        "reasons": [
          "同じ変数名でも親の値が自動で渡ることはありません。",
          "入力値の自動結合はありません。",
          "子の変数は独立しており、省略時は子の既定値を使います。",
          "子には既定値があります。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/values/variables"
      },
      {
        "number": 93,
        "category": "モジュール",
        "prompt": "共通モジュールの利用者が、使い方と前提条件をリポジトリの入口で確認できるようにしたい。標準構成で説明文を置く代表的なファイルは？",
        "choices": [
          "outputs.tf",
          "variables.tf",
          "main.tf",
          "README.md"
        ],
        "correct": 3,
        "reasons": [
          "出力値の定義をまとめる場所です。",
          "入力値の定義をまとめる場所です。",
          "主なリソースの定義などを置きます。",
          "利用方法や前提条件を文章で示せます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/develop/structure"
      },
      {
        "number": 94,
        "category": "モジュール",
        "prompt": "共通モジュールの中で、再利用できる小さな子モジュールを複数提供する。標準構成でそれらをまとめるディレクトリは？",
        "choices": [
          "examples/",
          ".terraform/",
          "modules/",
          "README.md"
        ],
        "correct": 2,
        "reasons": [
          "利用例の構成を置きます。",
          "初期化で取得したデータなどの作業用です。",
          "個々の子モジュールをその下に配置します。",
          "ディレクトリではなく説明ファイルです。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/develop/structure"
      },
      {
        "number": 95,
        "category": "モジュール",
        "prompt": "既存ネットワークを使う部門と、新しくネットワークを用意する部門で同じアプリモジュールを共有する。アプリ側をネットワークの作成方法から独立させるには？",
        "choices": [
          "必ずアプリ内部でネットワークを新設する",
          "必要なネットワーク情報を入力として受け取る",
          "一つの部門のネットワークIDを内部に固定する",
          "モジュールを部門ごとに複製する"
        ],
        "correct": 1,
        "reasons": [
          "既存ネットワークを使う条件に合いません。",
          "呼び出し側が取得方法を選択でき、アプリは共通化できます。",
          "別部門での再利用が難しくなります。",
          "同じ実装を共有できなくなります。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/develop/composition"
      },
      {
        "number": 96,
        "category": "モジュール",
        "prompt": "レジストリ版のモジュールから、同じリポジトリ内の相対パスを参照する構成に変えた。moduleブロックのversion引数はどう扱う？",
        "choices": [
          "外す。versionによる版指定はレジストリ用",
          "必ず最新の番号を入力する",
          "ブランチ名をversionに渡す",
          "Terraform本体の版を渡す"
        ],
        "correct": 0,
        "reasons": [
          "ローカルの内容は参照先のファイルで決まります。",
          "相対パスの版はこの引数で管理できません。",
          "ブランチ名はレジストリの版制約ではありません。",
          "本体の版は別の設定で管理します。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/modules/sources"
      },
      {
        "number": 97,
        "category": "構成の記述",
        "prompt": "店舗の設定は店名が文字列、座席数が数値です。入力の属性名と型を個別に指定したい。最も直接的な型は？",
        "choices": [
          "map(string)",
          "list(number)",
          "object",
          "bool"
        ],
        "correct": 2,
        "reasons": [
          "各値が文字列になり、座席数を数値として区別できません。",
          "文字列の店名を持つ名前付き属性に向きません。",
          "属性ごとに名前と型を宣言できます。",
          "真偽値しか表せません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/expressions/types"
      },
      {
        "number": 98,
        "category": "構成の記述",
        "prompt": "ネットワーク製品のリソースを一つだけ定義し、入力された拠点の数だけ、その内部に同じ種類の設定ブロックを生成したい。何を使う？",
        "choices": [
          "リソース直下のcount",
          "dynamicブロック",
          "outputブロック",
          "depends_on"
        ],
        "correct": 1,
        "reasons": [
          "リソース本体の個数が増えます。",
          "コレクションから繰り返しの入れ子ブロックを生成します。",
          "値を外に公開するためのものです。",
          "処理の依存関係を示すもので設定を繰り返しません。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/expressions/dynamic-blocks"
      },
      {
        "number": 99,
        "category": "構成の記述",
        "prompt": "店舗コードをキーにして複数のリソースをfor_eachで管理する。新規作成した後に初めて分かるIDをキーにすると、計画時に何が問題になる？",
        "choices": [
          "各インスタンスを識別するキーが計画時に確定しない",
          "キーは連番の数値以外使えない",
          "店舗が複数あるとfor_eachを使えない",
          "マップの値はすべて同じでなければならない"
        ],
        "correct": 0,
        "reasons": [
          "事前に分かる店舗コードなどをキーにします。",
          "文字列のキーを使えます。",
          "複数の要素を扱うための指定です。",
          "要素ごとに異なる設定を渡せます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/for_each"
      },
      {
        "number": 100,
        "category": "HCP Terraform",
        "prompt": "HCP Terraformで経理部の複数ワークスペースを、状態は別々のまま一つの管理単位にまとめたい。何を作る？",
        "choices": [
          "一つの共有state",
          "変数セット",
          "モジュールの新しい版",
          "プロジェクト"
        ],
        "correct": 3,
        "reasons": [
          "ワークスペースごとに状態を分ける条件に反します。",
          "入力値の共有が目的です。",
          "設定の再利用と管理単位の整理は別です。",
          "関連するワークスペースをまとめて管理できます。"
        ],
        "reference": "https://developer.hashicorp.com/terraform/cloud-docs/projects"
      }
    ]
  }
};
