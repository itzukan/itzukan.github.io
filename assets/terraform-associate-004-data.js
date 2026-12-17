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
      }
    ]
  }
};
