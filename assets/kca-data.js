window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "Kyvernoの基礎",
        "prompt": "複数チームが使うKubernetesで、担当部署のラベルが付いているかを毎回同じ基準で確認したい。Kyvernoに任せる役割はどれか。",
        "choices": [
          "アプリのソースをコンパイルする",
          "構成の条件をポリシーとして定義し、リソースを評価する",
          "Podの配置先ノードを選ぶ",
          "永続ディスクの容量を提供する"
        ],
        "correct": 1,
        "reasons": [
          "成果物を作る処理で、ラベルの適合判定にはならない。",
          "共通の条件を機械的に判定でき、担当者ごとの確認の差を減らせる。",
          "配置先の決定はスケジューラーが担う。",
          "保存領域の提供と構成の評価は役割が異なる。"
        ],
        "reference": "https://kyverno.io/docs/introduction/"
      },
      {
        "number": 2,
        "category": "Kyvernoの基礎",
        "prompt": "利用者が送った作成要求を、保存前にKyvernoで評価する。APIサーバーからのWebhookの呼び出しを受けるのはどれか。",
        "choices": [
          "Reports Controller",
          "Background Controller",
          "Admission Controller",
          "Cleanup Controller"
        ],
        "correct": 2,
        "reasons": [
          "評価結果をレポートにまとめる役割だ。",
          "生成などのバックグラウンド処理を担当する。",
          "受付時の検証や変更を担当する。",
          "削除ポリシーや期限に基づく整理を担当する。"
        ],
        "reference": "https://kyverno.io/docs/installation/installation/"
      },
      {
        "number": 3,
        "category": "Kyvernoの基礎",
        "prompt": "新しい基準を決めた時点で、数か月間更新していないリソースが多数ある。保存済みの構成も定期的に点検するには何を利用するか。",
        "choices": [
          "新規作成時の判定だけ",
          "次の更新時の判定だけ",
          "導入前に保存した集計表だけ",
          "対応する検証ポリシーのバックグラウンドスキャン"
        ],
        "correct": 3,
        "reasons": [
          "すでに存在する項目には作成要求が来ない。",
          "更新されない項目の状態が分からない。",
          "新しい基準による評価結果が含まれていない。",
          "新しい要求が来ない既存のリソースも評価できる。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 4,
        "category": "Kyvernoの基礎",
        "prompt": "検証条件をレビューするため、ValidatingPolicyのexpressionで使う式言語を学びたい。該当するものはどれか。",
        "choices": [
          "CEL",
          "YAML",
          "PromQL",
          "SQL"
        ],
        "correct": 0,
        "reasons": [
          "リソースの値を参照して真偽を判定する式を書ける。",
          "ポリシー全体を記述する形式で、条件式自体の言語とは異なる。",
          "主に監視メトリクスを問い合わせる言語だ。",
          "主に表形式のデータを問い合わせる言語だ。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 5,
        "category": "導入・設定・アップグレード",
        "prompt": "導入時に各コントローラーの権限を必要な範囲に絞りたい。ServiceAccountをどう設計するか。",
        "choices": [
          "全員で同じ管理者アカウントを使う",
          "全権限をまとめたロールを各アカウントに渡す",
          "コントローラーごとに分け、担当処理に必要な権限を割り当てる",
          "担当者個人のアカウントを共用する"
        ],
        "correct": 2,
        "reasons": [
          "担当外の管理権限まで共有される。",
          "名前を分けても権限範囲が同じままだ。",
          "別の処理のための権限を共有せずに済む。",
          "自動処理と個人の責任範囲を分けられない。"
        ],
        "reference": "https://kyverno.io/docs/installation/installation/"
      },
      {
        "number": 6,
        "category": "導入・設定・アップグレード",
        "prompt": "導入レビューで、Kubernetes APIがKyvernoのポリシーやレポートをリソースとして扱うための型定義を確認したい。どれを見るか。",
        "choices": [
          "CustomResourceDefinition",
          "ServiceAccount",
          "Service",
          "RoleBinding"
        ],
        "correct": 0,
        "reasons": [
          "独自のリソースの種類や構造をAPIに登録する。",
          "処理を実行する主体を表す。",
          "通信先を提供する。",
          "主体とロールを結び付ける。"
        ],
        "reference": "https://kyverno.io/docs/installation/installation/"
      },
      {
        "number": 7,
        "category": "導入・設定・アップグレード",
        "prompt": "Webhook用の証明書を更新する。APIサーバーが通信相手の身元を確認するため、証明書と合わせて確認する情報はどれか。",
        "choices": [
          "ポリシーの説明文",
          "レポートの件数",
          "Podの希望数",
          "発行元を信頼するためのCA情報"
        ],
        "correct": 3,
        "reasons": [
          "利用者への案内で、証明書の信頼を決めない。",
          "評価結果の数から証明書の発行元は確認できない。",
          "台数の設定は証明書の検証に使わない。",
          "サーバー証明書を信頼できるか検証するために使う。"
        ],
        "reference": "https://kyverno.io/docs/installation/customization/"
      },
      {
        "number": 8,
        "category": "導入・設定・アップグレード",
        "prompt": "Kyvernoの更新先で、従来のポリシー形式が実行対象から外れると公式ガイドにある。更新前に優先する対応はどれか。",
        "choices": [
          "旧定義の一覧が表示されることだけ確認する",
          "対応する形式へ移行し、検証環境で期待する判定を確認する",
          "更新前の合格件数だけを記録する",
          "コントローラーの起動時間だけを比較する"
        ],
        "correct": 1,
        "reasons": [
          "参照できても実行される保証はない。",
          "保存されていることと評価されることを分けて確認できる。",
          "移行後に同じ判定が行われるかは分からない。",
          "起動の速さからポリシーの互換性は判断できない。"
        ],
        "reference": "https://kyverno.io/docs/installation/upgrading/"
      },
      {
        "number": 9,
        "category": "Kyverno CLI",
        "prompt": "手元のサンプルのマニフェストにポリシーを当て、結果を確認したい。クラスタにリソースを作らず、ファイルを直接評価するKyverno CLIの機能はどれか。",
        "choices": [
          "kyverno version",
          "kyverno apply",
          "kyverno completion",
          "kyverno docs"
        ],
        "correct": 1,
        "reasons": [
          "バージョン情報を表示する。",
          "ローカルのポリシーと対象ファイルを指定して評価できる。",
          "シェルの入力補完を用意する。",
          "コマンドの参考文書を生成する。"
        ],
        "reference": "https://kyverno.io/docs/kyverno-cli/reference/kyverno_apply/"
      },
      {
        "number": 10,
        "category": "Kyverno CLI",
        "prompt": "CIでポリシーの変更を検査する。サンプルごとに合格と不合格の期待値を保存し、実際の判定と自動照合したい。どの機能を使うか。",
        "choices": [
          "kyverno test",
          "kyverno version",
          "kyverno completion",
          "kyverno docs"
        ],
        "correct": 0,
        "reasons": [
          "宣言した期待結果と評価結果を比較できる。",
          "ツールの版を表示するだけだ。",
          "コマンド入力の補助に使う。",
          "文書生成では期待値と実測値を比較できない。"
        ],
        "reference": "https://kyverno.io/docs/kyverno-cli/reference/kyverno_test/"
      },
      {
        "number": 11,
        "category": "ポリシーの適用",
        "prompt": "新しい部署ラベルの規則を導入する。最初は業務を止めずに、新規作成で条件を満たさない件数を把握したい。レポートが有効な環境でどの設定が合うか。",
        "choices": [
          "ValidatingPolicyのDeny",
          "全件に同じ部署名を自動入力する",
          "規則を文書で配布するだけにする",
          "ValidatingPolicyのAudit"
        ],
        "correct": 3,
        "reasons": [
          "不適合な要求が拒否され、影響の調査に先立って業務が止まり得る。",
          "本来どの部署が未記入だったか判別しづらくなる。",
          "実際の要求について判定結果が記録されない。",
          "不適合を記録しながら作成を許可できる。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 12,
        "category": "ポリシーの適用",
        "prompt": "監査と利用者への周知が完了した。担当部署が未指定の新規作成要求は、その場で拒否する運用に移したい。ValidatingPolicyの失敗時の動作はどれか。",
        "choices": [
          "Auditだけ",
          "案内文だけを変更する",
          "Deny",
          "レポートの定期集計だけ"
        ],
        "correct": 2,
        "reasons": [
          "評価結果を記録するが要求は許可される。",
          "メッセージの変更だけでは拒否の動作を指定できない。",
          "条件を満たさない要求を受け付けない。",
          "集計は要求を受け付けた後の確認になる。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 13,
        "category": "ポリシーの作成",
        "prompt": "社内の標準として、ログの保存区分が未指定の場合だけ「標準」を補いたい。許可済みの明示値は残す。適切な設計はどれか。",
        "choices": [
          "全件を標準に書き換える",
          "未指定なら検証で拒否する",
          "別のリソースに標準値を記録する",
          "MutatingPolicyで項目がないときだけ追加する"
        ],
        "correct": 3,
        "reasons": [
          "許可された明示値も失われる。",
          "入力を求めるだけで既定値は補われない。",
          "対象そのものの項目は埋まらない。",
          "未指定時に既定値を補い、利用者の明示値を保てる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/mutating-policy/"
      },
      {
        "number": 14,
        "category": "ポリシーの作成",
        "prompt": "新しい名前空間が作られたとき、その中に共通の案内を入れたConfigMapを別リソースとして作りたい。どの種類が合うか。",
        "choices": [
          "GeneratingPolicy",
          "ValidatingPolicy",
          "MutatingPolicyで名前空間のラベルを変更する",
          "PolicyReport"
        ],
        "correct": 0,
        "reasons": [
          "契機となるリソースに応じて別のリソースを生成できる。",
          "要求を条件に照らして判定する。",
          "名前空間を更新しても別のConfigMapは作られない。",
          "評価結果を記録するもので生成規則ではない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/generating-policy/"
      },
      {
        "number": 15,
        "category": "ポリシーの作成",
        "prompt": "Podを新しく作るときと、後から更新するときの両方で同じ検証を行う。対象操作の組み合わせはどれか。",
        "choices": [
          "CREATEだけ",
          "UPDATEだけ",
          "CREATEとUPDATE",
          "DELETEだけ"
        ],
        "correct": 2,
        "reasons": [
          "作成後の変更が含まれない。",
          "新規作成を判定できない。",
          "作成と変更の両方が対象になる。",
          "削除時しか対象にならない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 16,
        "category": "ポリシーの作成",
        "prompt": "同じAPIグループにある複数の種類のうち、Podだけに部署ラベルの規則を適用したい。resourceRulesのどの項目で種類を絞るか。",
        "choices": [
          "operations",
          "resources",
          "apiVersions",
          "apiGroups"
        ],
        "correct": 1,
        "reasons": [
          "作成や更新などの操作を選ぶ。",
          "対象リソース名としてpodsを指定できる。",
          "APIの版を選ぶため、同じ版の種類を区別できない。",
          "同じグループ内の種類までは区別できない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 17,
        "category": "ポリシーの作成",
        "prompt": "条件を満たさないとき、申請者に「担当部署ラベルを指定してください」と伝えたい。検証項目のどこに固定の案内を書くか。",
        "choices": [
          "message",
          "expression",
          "metadata.name",
          "operations"
        ],
        "correct": 0,
        "reasons": [
          "不適合の理由と修正の手掛かりを伝えられる。",
          "適合するか判定する式を指定する。",
          "ポリシーを識別する名前だ。",
          "判定する操作の種類を選ぶ。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 18,
        "category": "ポリシーの作成",
        "prompt": "担当部署ラベルはキーが存在し、値も空文字でないことが必須だ。対象のPodが両方を満たす場合だけ合格にする条件はどれか。",
        "choices": [
          "キーの存在だけを確認する",
          "ラベルが何か一つあれば合格にする",
          "部署ラベルの説明が手順書にあれば合格にする",
          "キーの存在を確認し、さらに値が空でないことを確認する"
        ],
        "correct": 3,
        "reasons": [
          "値が空文字でも合格になる。",
          "担当部署以外のラベルでも合格になる。",
          "実際のPodに入力された値を確認できない。",
          "欠落と空文字の両方を区別して不適合にできる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 19,
        "category": "ポリシーの管理",
        "prompt": "監査結果で、条件を満たさなかったケースと評価自体が正常に完了しなかったケースを分けたい。前者と後者の正しい順はどれか。",
        "choices": [
          "error、fail",
          "pass、warn",
          "fail、error",
          "warn、pass"
        ],
        "correct": 2,
        "reasons": [
          "不適合と評価エラーの意味が逆だ。",
          "passは正常に適合した場合で、warnは警告だ。",
          "failは条件への不適合、errorは評価中のエラーを示す。",
          "後者のpassは評価エラーを表さない。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 20,
        "category": "ポリシーの管理",
        "prompt": "チームの名前空間にあるPodの判定と、クラスタ全体に属するNodeの判定をそれぞれ調べたい。標準のKyvernoレポートの組み合わせはどれか。",
        "choices": [
          "PodはClusterPolicyReport、NodeはPolicyReport",
          "PodはPolicyReport、NodeはClusterPolicyReport",
          "両方ともPolicyReport",
          "両方ともClusterPolicyReport"
        ],
        "correct": 1,
        "reasons": [
          "対象の範囲とレポートの対応が逆だ。",
          "対象のリソースが名前空間に属するかどうかで分かれる。",
          "Nodeは特定の名前空間に属さない。",
          "Podは所属する名前空間のレポートで確認する。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 21,
        "category": "Kyvernoの基礎",
        "prompt": "構成の受付判定と、判定結果をレポートにまとめる役割を別々に監視したい。後者を担当するのはどれか。",
        "choices": [
          "Admission Controller",
          "Cleanup Controller",
          "Kubernetesスケジューラー",
          "Reports Controller"
        ],
        "correct": 3,
        "reasons": [
          "APIサーバーから届く受付時の要求を処理する。",
          "期限などに基づく整理を担当する。",
          "Podの配置先を決める。",
          "ポリシーレポートを扱う専用の担当だ。"
        ],
        "reference": "https://kyverno.io/docs/installation/installation/"
      },
      {
        "number": 22,
        "category": "Kyvernoの基礎",
        "prompt": "検証用リソースの利用期限に基づく整理を導入する。KyvernoでTTLによる整理を担当する構成要素はどれか。",
        "choices": [
          "Cleanup Controller",
          "Reports Controller",
          "Admission Controller",
          "ServiceAccount"
        ],
        "correct": 0,
        "reasons": [
          "期限に基づく整理や削除ポリシーを受け持つ。",
          "判定結果を報告する役割だ。",
          "受付時の要求を処理する役割だ。",
          "処理主体の識別に使うもので、処理を実行する部品ではない。"
        ],
        "reference": "https://kyverno.io/docs/installation/installation/"
      },
      {
        "number": 23,
        "category": "Kyvernoの基礎",
        "prompt": "あるリソースを契機に別のリソースを作る処理と、既存リソースを変更する処理の担当を確認する。どのコントローラーが両方に関係するか。",
        "choices": [
          "Reports Controller",
          "Cleanup Controller",
          "Background Controller",
          "Node Controller"
        ],
        "correct": 2,
        "reasons": [
          "レポートを扱い、生成処理の実行主体とは異なる。",
          "主な役割は期限に応じた整理だ。",
          "生成や既存リソースへの変更を担当する。",
          "ノードの状態を管理するKubernetes側の機能だ。"
        ],
        "reference": "https://kyverno.io/docs/installation/installation/"
      },
      {
        "number": 24,
        "category": "導入・設定・アップグレード",
        "prompt": "本番でKyvernoを導入する。公式が推奨する導入方法と、単一の稼働単位の停止に備える構成を両方選びたい。どの組み合わせが合うか。",
        "choices": [
          "Helmで導入し、受付処理を1台だけにする",
          "Helmで導入し、高可用性構成にする",
          "ローカルCLIだけを複数台に置く",
          "評価用の単一構成をそのまま使う"
        ],
        "correct": 1,
        "reasons": [
          "導入方法は合うが受付処理の冗長性がない。",
          "公式の本番向け導入方法を使い、冗長性も確保できる。",
          "クラスタの受付処理を提供できない。",
          "停止時に処理を引き継ぐ構成にならない。"
        ],
        "reference": "https://kyverno.io/docs/installation/installation/"
      },
      {
        "number": 25,
        "category": "導入・設定・アップグレード",
        "prompt": "現在の版から次の版への更新計画を立てている。互換性に影響する変更や版固有の注意点を事前に把握するには何を優先するか。",
        "choices": [
          "新旧のイメージ容量だけを比べる",
          "対象のリリースノートと公式アップグレードガイドを照合する",
          "現在のPod数だけを記録する",
          "現行の合格率だけを比較する"
        ],
        "correct": 1,
        "reasons": [
          "容量から互換性は判断できない。",
          "変更点と必要な移行作業を現在の構成に照らして判断できる。",
          "稼働台数から次の版の仕様は分からない。",
          "現行の判定結果には更新先の変更点が含まれない。"
        ],
        "reference": "https://kyverno.io/docs/installation/upgrading/"
      },
      {
        "number": 26,
        "category": "導入・設定・アップグレード",
        "prompt": "生成処理に必要な権限を正式に追加する。更新で標準ロールが再作成されても保守しやすく、付与範囲を小さくする設計はどれか。",
        "choices": [
          "全コントローラーへ同じ管理権限を付ける",
          "標準ロールを手作業で毎回編集する",
          "必要な操作だけを別のロールに定義し、担当コントローラーのロールに集約する",
          "レポート担当だけに生成権限を付ける"
        ],
        "correct": 2,
        "reasons": [
          "担当外の操作まで許可してしまう。",
          "更新のたびに独自変更の再適用が必要になり得る。",
          "標準定義と追加分を分け、必要な担当に限定して管理できる。",
          "必要な処理主体に権限が届かない。"
        ],
        "reference": "https://kyverno.io/docs/installation/customization/"
      },
      {
        "number": 27,
        "category": "Kyverno CLI",
        "prompt": "チーム内のテスト定義を標準のファイル名にそろえたい。kyverno testが既定で探すファイル名はどれか。",
        "choices": [
          "kyverno-test.yaml",
          "values.yaml",
          "Chart.yaml",
          "kustomization.yaml"
        ],
        "correct": 0,
        "reasons": [
          "ファイル名を指定しない場合の既定名だ。",
          "Helmなどで設定値に使う名前で、テスト定義の既定名ではない。",
          "Helmチャートの情報を記すファイルだ。",
          "Kustomizeの構成を記すファイルだ。"
        ],
        "reference": "https://kyverno.io/docs/kyverno-cli/reference/kyverno_test/"
      },
      {
        "number": 28,
        "category": "Kyverno CLI",
        "prompt": "担当部署ラベルの検証を自動テストする。正常な定義は許可し、ラベルがない定義は不適合にする。両方向の判定を確かめる期待値はどれか。",
        "choices": [
          "両方にpassを設定する",
          "両方にfailを設定する",
          "正常例だけにpassを設定する",
          "正常例にpass、欠落例にfailを設定する"
        ],
        "correct": 3,
        "reasons": [
          "欠落を不適合にする要件と合わない。",
          "正常例まで不適合にしてしまう。",
          "欠落例の判定が誤っていても検出できない。",
          "許可すべき例と不適合にすべき例を別々に照合できる。"
        ],
        "reference": "https://kyverno.io/docs/kyverno-cli/reference/kyverno_test/"
      },
      {
        "number": 29,
        "category": "Kyverno CLI",
        "prompt": "kyverno applyで手元のサンプルを評価する。変更後のリソース本体ではなく、ポリシーレポートを生成したい。どのオプションを使うか。",
        "choices": [
          "--resource",
          "--output",
          "--policy-report",
          "--detailed-results"
        ],
        "correct": 2,
        "reasons": [
          "評価対象のファイルを指定する。",
          "変更や生成を行ったリソースの出力先を指定する。",
          "評価結果をポリシーレポートとして生成する。",
          "詳細な表示を指定するもので、レポート生成の指定とは異なる。"
        ],
        "reference": "https://kyverno.io/docs/kyverno-cli/reference/kyverno_apply/"
      },
      {
        "number": 30,
        "category": "ポリシーの適用",
        "prompt": "既存のDeploymentが新しい検証基準を満たしていないことがバックグラウンドスキャンで分かった。この検証結果だけで何が起こるか。",
        "choices": [
          "不適合が報告され、既存の定義はそのまま残る",
          "不適合な項目が自動で推奨値になる",
          "対象のDeploymentが直ちに削除される",
          "作成時点に戻って要求が取り消される"
        ],
        "correct": 0,
        "reasons": [
          "検証スキャンは保存済みのリソースを自動修正する処理ではない。",
          "値の書き換えには変更の仕組みが必要だ。",
          "検証は削除処理を実行しない。",
          "すでに保存された要求を後から拒否するわけではない。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 31,
        "category": "ポリシーの適用",
        "prompt": "保存済みの構成を定期的に評価するルールを設計する。作成要求が届いた瞬間にしか得られない情報に依存せず、繰り返し確認できる条件はどれか。",
        "choices": [
          "作成要求に含まれた利用者のグループ情報",
          "作成時の要求を送った利用者名だけ",
          "元の要求が届いたときの操作種別だけ",
          "リソースに保存された部署ラベルの値"
        ],
        "correct": 3,
        "reasons": [
          "その要求の認証情報は通常の保存済み構成には含まれない。",
          "受付時の利用者情報が常に保存されるとは限らない。",
          "現在の構成から過去の要求種別を再構成することはできない。",
          "保存されたオブジェクトを読み直して判定できる。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 32,
        "category": "ポリシーの作成",
        "prompt": "Deploymentの希望レプリカ数が明示されている。最低2個を求め、ちょうど2個も許可する。値が1、2、3の順に期待する判定はどれか。",
        "choices": [
          "不適合、不適合、適合",
          "不適合、適合、適合",
          "適合、適合、不適合",
          "不適合、適合、不適合"
        ],
        "correct": 1,
        "reasons": [
          "2を超える場合だけ許す条件になっている。",
          "2以上が条件なので境界の2を含む。",
          "2以下という逆の条件になる。",
          "2と等しい場合だけ許す条件になる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 33,
        "category": "ポリシーの作成",
        "prompt": "部署コードを複数の検証式で参照する。取り出し方を一か所にまとめて同じポリシー内で再利用したい。どの項目が適するか。",
        "choices": [
          "variables",
          "message",
          "apiVersions",
          "operations"
        ],
        "correct": 0,
        "reasons": [
          "式の結果に名前を付けて後続の式から参照できる。",
          "不適合時に表示する説明を定義する。",
          "対象APIの版を選ぶ。",
          "対象の操作を決める。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 34,
        "category": "ポリシーの作成",
        "prompt": "同じ種類のリソースの中で、社内基準が適用されるものかを先に判定し、その後に適合性を検査する。対象を絞る式と合否を決める式の配置はどれか。",
        "choices": [
          "対象はvalidations、合否はmessage",
          "両方をmetadata.nameに書く",
          "両方を説明用の注釈に書く",
          "対象はmatchConditions、合否はvalidations"
        ],
        "correct": 3,
        "reasons": [
          "messageは説明文で、合否を判定しない。",
          "名前はポリシーの識別用だ。",
          "注釈は判定式として実行されない。",
          "適用対象の選定と、対象が満たすべき条件を分離できる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 35,
        "category": "ポリシーの作成",
        "prompt": "安全な既定値を付与する処理を二度評価しても、同じ設定が重複しないようにしたい。どの検査が目的に合うか。",
        "choices": [
          "同じ未設定の入力を二回別々に評価する",
          "一度目の出力を再度入力し、対象の値と件数が変わらないか比べる",
          "変更前のファイル名だけを比較する",
          "最初の一回で値が入ったことだけ確認する"
        ],
        "correct": 1,
        "reasons": [
          "すでに値がある場合の動作を検査できない。",
          "繰り返しても結果が変わらない性質を検査できる。",
          "変更後の構成を確認できない。",
          "二回目の重複は検出できない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/mutating-policy/"
      },
      {
        "number": 36,
        "category": "ポリシーの作成",
        "prompt": "名前空間ごとの案内用ConfigMapを共通の原本から生成している。原本の改訂を生成済みの複製にも反映したい。何を検討するか。",
        "choices": [
          "初回にだけ内容をコピーする",
          "原本の名前を報告書に記すだけにする",
          "生成ポリシーの同期機能",
          "生成先の個数だけを監視する"
        ],
        "correct": 2,
        "reasons": [
          "後日の改訂が反映されない。",
          "参照情報だけでは内容は更新されない。",
          "原本の変更に合わせて生成先を維持できる。",
          "数が同じでも中身の古さは分からない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/generating-policy/"
      },
      {
        "number": 37,
        "category": "ポリシーの作成",
        "prompt": "新しく作る各名前空間に、共通の案内ファイルを配布する。すでに内容を管理しているConfigMapを直接ひな型にし、本文の二重管理を避ける方法はどれか。",
        "choices": [
          "ポリシーに同じ本文をもう一度手入力する",
          "検証エラーに本文を記す",
          "GeneratingPolicyで既存のConfigMapを複製する",
          "名前空間にタイトルだけを付ける"
        ],
        "correct": 2,
        "reasons": [
          "原本と別に本文を維持する必要がある。",
          "エラーの表示だけではファイルが配布されない。",
          "管理済みの内容を生成元として再利用できる。",
          "必要な本文が用意されない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/generating-policy/"
      },
      {
        "number": 38,
        "category": "ポリシーの作成",
        "prompt": "入力オブジェクトの特定の項目に、追加と置換を順番に指定したい。操作と対象パスを組にして表現する変更方式はどれか。",
        "choices": [
          "ApplyConfiguration",
          "PolicyReport",
          "ValidatingPolicy",
          "JSONPatch"
        ],
        "correct": 3,
        "reasons": [
          "望ましい構成を記述する方式で、操作列の指定とは異なる。",
          "評価の結果を記録する。",
          "適合性を判断し、値を書き換える操作列は定義しない。",
          "項目に対する操作を順番のあるリストとして表せる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/mutating-policy/"
      },
      {
        "number": 39,
        "category": "ポリシーの管理",
        "prompt": "監査集計でpassが12件、failが3件、errorが1件だった。正常に合否を判定できた結果だけを分母にした適合率はどれか。",
        "choices": [
          "80%",
          "75%",
          "20%",
          "100%"
        ],
        "correct": 0,
        "reasons": [
          "判定できた15件のうち12件が適合した。評価エラーは別途調査する。",
          "評価エラーを含む16件を分母にしている。",
          "正常に判定できた中の不適合率だ。",
          "不適合の3件を分母から外している。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 40,
        "category": "ポリシーの管理",
        "prompt": "多数のポリシーレポートを確認している。どのリソースに対する結果かを一覧で特定しやすくするには、標準の一覧表示をどう変えるか。",
        "choices": [
          "合格件数の総和だけを表示する",
          "wide形式で関連リソースの情報を表示する",
          "作成日時だけを表示する",
          "全件を名前空間ごとの件数にまとめる"
        ],
        "correct": 1,
        "reasons": [
          "個々のリソースとの対応が失われる。",
          "対象の種類や名前などを一覧で確認しやすくなる。",
          "同じ時刻の複数の結果を識別しにくい。",
          "内訳のリソース名を確認できない。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 41,
        "category": "Kyvernoの基礎",
        "prompt": "昨日の違反を今朝修正すると、再評価後のレポートでは合格になった。先月からの日別推移も必要なら何をするか。",
        "choices": [
          "今日の合格数を日数で割る",
          "定期的に結果を別途記録する",
          "現在の結果を名前順に並べる",
          "現時点で再評価を繰り返す"
        ],
        "correct": 1,
        "reasons": [
          "日ごとの変動は分からない。",
          "レポートは現在の状態を表すため、推移には時点別の記録が要る。",
          "過去の結果は復元されない。",
          "過去の構成を評価したことにはならない。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 42,
        "category": "Kyvernoの基礎",
        "prompt": "Pod向けの基準を、Deploymentが持つPodテンプレートにも適用したい。規則を手で複製する負担を減らす機能はどれか。",
        "choices": [
          "レポートの集約",
          "証明書の更新",
          "リソースの期限管理",
          "Podコントローラー向けの自動生成"
        ],
        "correct": 3,
        "reasons": [
          "結果をまとめても規則は展開されない。",
          "通信の信頼を保つ機能だ。",
          "期限による整理が目的だ。",
          "対象のコントローラーに合わせて規則を展開できる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 43,
        "category": "Kyvernoの基礎",
        "prompt": "部署用の名前空間を作ると案内用のConfigMapが生成される。生成のきっかけに当たるものはどれか。",
        "choices": [
          "作成された名前空間",
          "生成されたConfigMap",
          "案内文の文字列",
          "集計済みの監査件数"
        ],
        "correct": 0,
        "reasons": [
          "このリソースの作成が処理の起点だ。",
          "処理の結果に当たる。",
          "生成物に含めるデータだ。",
          "運用状況を表す数値だ。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/generating-policy/"
      },
      {
        "number": 44,
        "category": "Kyvernoの基礎",
        "prompt": "社内ツールの入力はKubernetesの種類やメタデータを持たない通常のJSONオブジェクトだ。MutatingPolicyの評価モードはどれか。",
        "choices": [
          "Kubernetes",
          "YAML",
          "JSON",
          "Audit"
        ],
        "correct": 2,
        "reasons": [
          "Kubernetesリソース向けの既定モードだ。",
          "記述形式であり評価モードではない。",
          "一般のJSONオブジェクトを扱うモードだ。",
          "検証失敗時の扱いに関する指定だ。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/mutating-policy/"
      },
      {
        "number": 45,
        "category": "導入・設定・アップグレード",
        "prompt": "Kubernetesの更新を予定している。利用中のKyvernoとの組み合わせがサポートされるかを判断する資料はどれか。",
        "choices": [
          "稼働中のPod数",
          "検証ルールの件数",
          "公式の対応バージョン表",
          "直近の監査集計"
        ],
        "correct": 2,
        "reasons": [
          "現在の規模しか分からない。",
          "規則数から互換性は判断できない。",
          "両製品の版を照合できる。",
          "準拠状況と版の対応は別だ。"
        ],
        "reference": "https://kyverno.io/docs/installation/installation/"
      },
      {
        "number": 46,
        "category": "導入・設定・アップグレード",
        "prompt": "Helmで導入時に、ポリシーレポートを扱う任意の専用サーバーも一緒に配備したい。追加するものはどれか。",
        "choices": [
          "Reports Serverのサブチャート",
          "CLIのテスト定義",
          "検証用の式",
          "証明書の公開鍵"
        ],
        "correct": 0,
        "reasons": [
          "本体と併せて導入し、連携を設定できる。",
          "テストの期待値を記録する。",
          "合否条件を表す。",
          "通信相手の確認に使う。"
        ],
        "reference": "https://kyverno.io/docs/installation/installation/"
      },
      {
        "number": 47,
        "category": "導入・設定・アップグレード",
        "prompt": "独自証明書を指定せず標準設定で導入した。Webhook用の証明書の生成と管理を行う主体はどれか。",
        "choices": [
          "各アプリの利用者",
          "レポートの閲覧者",
          "テスト用CLI",
          "Kyverno自身"
        ],
        "correct": 3,
        "reasons": [
          "個々の利用者が発行する構成ではない。",
          "閲覧権限と証明書管理は別だ。",
          "構成の検査に使う。",
          "既定では証明書を自動で生成・管理する。"
        ],
        "reference": "https://kyverno.io/docs/installation/customization/"
      },
      {
        "number": 48,
        "category": "導入・設定・アップグレード",
        "prompt": "Helmで管理する環境の更新手順書を作る。更新対象のリリースを取り違えないため、何を記録するか。",
        "choices": [
          "検証式と失敗メッセージ",
          "リリース名と導入先の名前空間",
          "Pod名と再起動回数",
          "レポート名と合格数"
        ],
        "correct": 1,
        "reasons": [
          "ポリシーの内容だ。",
          "Helmの対象をこの組で識別できる。",
          "一時的な実行状態だ。",
          "評価結果であり導入単位ではない。"
        ],
        "reference": "https://kyverno.io/docs/installation/upgrading/"
      },
      {
        "number": 49,
        "category": "Kyverno CLI",
        "prompt": "全テストを実行し、ログには期待と違ったケースだけを表示したい。kyverno testの指定はどれか。",
        "choices": [
          "--fail-only",
          "--detailed-results",
          "--test-case-selector",
          "--output-format"
        ],
        "correct": 0,
        "reasons": [
          "失敗したテストだけを表示する。",
          "詳細表示であり失敗だけには絞らない。",
          "実行するケース自体を絞る。",
          "出力形式の選択に使う。"
        ],
        "reference": "https://kyverno.io/docs/kyverno-cli/reference/kyverno_test/"
      },
      {
        "number": 50,
        "category": "Kyverno CLI",
        "prompt": "kyverno applyで部署ごとの変数値をファイルから与えたい。どの指定を使うか。",
        "choices": [
          "--resource",
          "--output",
          "--table",
          "--values-file"
        ],
        "correct": 3,
        "reasons": [
          "評価対象のファイルを指定する。",
          "生成や変更の結果の出力先だ。",
          "表形式で表示する。",
          "変数の値を読み込むファイルを指定する。"
        ],
        "reference": "https://kyverno.io/docs/kyverno-cli/reference/kyverno_apply/"
      },
      {
        "number": 51,
        "category": "ポリシーの適用",
        "prompt": "新規作成が検証で拒否され、対象は保存されなかった。現在のリソースのレポートに対象がない理由はどれか。",
        "choices": [
          "拒否された要求は合格になる",
          "保存された対象が存在しない",
          "必ず翌日に作成される",
          "拒否は必ず評価エラーだ"
        ],
        "correct": 1,
        "reasons": [
          "拒否を合格に置き換えない。",
          "現在のリソースの評価と拒否された要求の履歴は異なる。",
          "拒否後に自動作成される仕組みではない。",
          "正常に不適合と判断しても拒否できる。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 52,
        "category": "ポリシーの適用",
        "prompt": "同じ部署基準を複数の名前空間で共通管理したい。名前空間ごとの複製を避ける検証ポリシーの種類はどれか。",
        "choices": [
          "NamespacedValidatingPolicy",
          "MutatingPolicy",
          "ValidatingPolicy",
          "GeneratingPolicy"
        ],
        "correct": 2,
        "reasons": [
          "一つの名前空間に限定される。",
          "入力を変更するための種類だ。",
          "クラスタースコープで共通の検証を定義できる。",
          "別のリソースを生成する。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 53,
        "category": "ポリシーの作成",
        "prompt": "監査ログに判断時の部署区分を補足したい。対象リソースのラベルは変更しない。どの項目を使うか。",
        "choices": [
          "message",
          "variables",
          "auditAnnotations",
          "resourceRules"
        ],
        "correct": 2,
        "reasons": [
          "利用者向けの固定文だ。",
          "式の中で使う値の定義だ。",
          "監査イベントに補足情報を付けられる。",
          "対象リソースを選ぶ。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 54,
        "category": "ポリシーの作成",
        "prompt": "検証に失敗したとき、許可範囲と申請された個数を組み合わせた案内を式から作りたい。適切な項目はどれか。",
        "choices": [
          "message",
          "messageExpression",
          "matchConditions",
          "apiGroups"
        ],
        "correct": 1,
        "reasons": [
          "固定文の指定だ。",
          "評価した値を使って案内文を組み立てる。",
          "適用対象かを判定する。",
          "対象APIグループを指定する。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 55,
        "category": "ポリシーの作成",
        "prompt": "付与したいラベルを含む部分的なオブジェクトを式で返し、既存構成とマージしたい。変更方式はどれか。",
        "choices": [
          "JSONPatch",
          "Audit",
          "Deny",
          "ApplyConfiguration"
        ],
        "correct": 3,
        "reasons": [
          "操作とパスの列を返す方式だ。",
          "検証結果の扱いだ。",
          "不適合な要求の拒否に使う。",
          "オブジェクトを返してマージする方式だ。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/mutating-policy/"
      },
      {
        "number": 56,
        "category": "ポリシーの作成",
        "prompt": "生成用のYAMLテンプレートで、部署名の埋め込み式が文字列のまま残った。式を評価するためのtemplate.interpolateの値はどれか。",
        "choices": [
          "cel",
          "none",
          "json",
          "true"
        ],
        "correct": 0,
        "reasons": [
          "プレースホルダーをCEL式として評価する。",
          "既定では通常のYAMLとして扱う。",
          "データ形式であり補間の指定ではない。",
          "真偽値ではなく補間方式を選ぶ。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/generating-policy/"
      },
      {
        "number": 57,
        "category": "ポリシーの作成",
        "prompt": "保管日数の基準は7日以上30日以下だ。上下両端と、そのすぐ外側を最少の4件で検査する組はどれか。",
        "choices": [
          "7、8、29、30",
          "5、6、31、32",
          "6、7、8、9",
          "6、7、30、31"
        ],
        "correct": 3,
        "reasons": [
          "許可範囲内だけだ。",
          "許可される端点がない。",
          "上限付近を確認できない。",
          "許可する両端と直外の不適合を比較できる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 58,
        "category": "ポリシーの作成",
        "prompt": "保管期間が未指定なら30日を補い、許可済みの0日は明示値として残す。どの判定で補うか。",
        "choices": [
          "値が0の場合だけ",
          "30未満なら常に",
          "項目が存在しない場合だけ",
          "項目が存在する場合だけ"
        ],
        "correct": 2,
        "reasons": [
          "残すべき値を上書きする。",
          "短い有効な期間も変わる。",
          "未指定と明示的な0を区別できる。",
          "未指定を補えない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/mutating-policy/"
      },
      {
        "number": 59,
        "category": "ポリシーの管理",
        "prompt": "レポートで不適合を警告として扱った結果を、合格や評価エラーと分けて集計する。どの値を数えるか。",
        "choices": [
          "warn",
          "pass",
          "error",
          "skip"
        ],
        "correct": 0,
        "reasons": [
          "警告として報告された不適合だ。",
          "条件に適合した結果だ。",
          "評価中のエラーだ。",
          "評価を行わなかった結果だ。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 60,
        "category": "ポリシーの管理",
        "prompt": "集計にpassが18件、skipが2件あった。全20件が基準を満たしたと報告してよいか。",
        "choices": [
          "20件合格とする",
          "合格18件と未評価2件に分ける",
          "2件は違反と断定する",
          "2件は評価エラーとする"
        ],
        "correct": 1,
        "reasons": [
          "未評価の適合性は確認できていない。",
          "未評価を合格に含めず記録する。",
          "違反と判定された結果ではない。",
          "未評価とエラーは別の結果だ。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 61,
        "category": "Kyvernoの基礎",
        "prompt": "申請時の評価で15秒の待ち時間を設定した。これは何の上限か。",
        "choices": [
          "レポートの保存期間",
          "証明書の有効期間",
          "定期点検の間隔",
          "Webhookで判定を待つ時間"
        ],
        "correct": 3,
        "reasons": [
          "履歴の保持期間とは別だ。",
          "証明書には固有の期限がある。",
          "受付時の待ち時間とは独立している。",
          "timeoutSecondsは受付時の応答待ちを制御する。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 62,
        "category": "Kyvernoの基礎",
        "prompt": "部署一覧に応じて案内を生成する。原本のConfigMapと、生成先に作られたものを区別したい。後者を示す用語はどれか。",
        "choices": [
          "Downstream",
          "Source",
          "Trigger",
          "PolicyReport"
        ],
        "correct": 0,
        "reasons": [
          "処理によって新しく作られたリソースを指す。",
          "複製に使う原本のことだ。",
          "生成を開始する契機だ。",
          "評価結果を記録するものだ。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/generating-policy/"
      },
      {
        "number": 63,
        "category": "Kyvernoの基礎",
        "prompt": "担当者は受付時の検査に加え、定期点検の結果を確認している。この二つを比べる際、対象の違いを正しく説明したものはどれか。",
        "choices": [
          "両方とも過去の全要求を見る",
          "定期点検は未提出の案も見る",
          "受付時は要求、定期点検は保存済みの状態を見る",
          "受付時は前日の集計だけを見る"
        ],
        "correct": 2,
        "reasons": [
          "定期点検は要求履歴の再生ではない。",
          "手元の案はクラスタに存在しない。",
          "申請時と点検時で参照する情報が異なる。",
          "その時点の要求を評価する。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 64,
        "category": "導入・設定・アップグレード",
        "prompt": "受付担当だけを3台構成にした。全担当の冗長化が完了したと言えるか。",
        "choices": [
          "全担当が自動で3台になる",
          "各担当のレプリカ数も確認する",
          "規則が3件なら完了だ",
          "レポートが3件なら完了だ"
        ],
        "correct": 1,
        "reasons": [
          "受付担当の設定は全体に伝わらない。",
          "別々のDeploymentなので可用性を個別に確認する。",
          "規則の数は稼働数を示さない。",
          "評価件数は冗長性を示さない。"
        ],
        "reference": "https://kyverno.io/docs/installation/installation/"
      },
      {
        "number": 65,
        "category": "導入・設定・アップグレード",
        "prompt": "自動管理の証明書を収めるSecretに変更があった。次の定期検査まで有効性の確認は行われないのか。",
        "choices": [
          "定期確認だけが行われる",
          "Secretのイベントでも確認される",
          "ポリシー変更時だけ確認される",
          "管理者の閲覧時だけ確認される"
        ],
        "correct": 1,
        "reasons": [
          "変更時の確認を考慮していない。",
          "定期的な確認とイベントに応じた確認がある。",
          "証明書の管理は規則の変更に限定されない。",
          "自動管理は閲覧操作に依存しない。"
        ],
        "reference": "https://kyverno.io/docs/installation/customization/"
      },
      {
        "number": 66,
        "category": "導入・設定・アップグレード",
        "prompt": "再インストールによる更新を計画し、旧版へ戻す必要にも備える。作業前にポリシー復元のため何を保管するか。",
        "choices": [
          "合格数の合計",
          "最新Podの名前だけ",
          "現行ポリシーの定義一式",
          "CLIの版番号だけ"
        ],
        "correct": 2,
        "reasons": [
          "条件式を復元できない。",
          "規則の内容を含まない。",
          "復元時に元の規則を参照し再構成できる。",
          "どの規則があったか分からない。"
        ],
        "reference": "https://kyverno.io/docs/installation/upgrading/"
      },
      {
        "number": 67,
        "category": "Kyverno CLI",
        "prompt": "kyverno testの結果をCIのJUnit対応画面で集計したい。どの出力形式を選ぶか。",
        "choices": [
          "junit",
          "markdown",
          "yaml",
          "json"
        ],
        "correct": 0,
        "reasons": [
          "テスト結果を受け側が要求する形式で出力する。",
          "人が読む文書向けだ。",
          "構造化できるが指定された形式とは異なる。",
          "JSON用の処理が別に必要だ。"
        ],
        "reference": "https://kyverno.io/docs/kyverno-cli/reference/kyverno_test/"
      },
      {
        "number": 68,
        "category": "Kyverno CLI",
        "prompt": "既存の検査定義は部署共通のファイル名で保存されている。改名せずkyverno testに名前を伝える指定はどれか。",
        "choices": [
          "--git-branch",
          "--fail-only",
          "--detailed-results",
          "--file-name"
        ],
        "correct": 3,
        "reasons": [
          "参照するブランチを選ぶ。",
          "失敗した結果の表示を選ぶ。",
          "詳しい結果を表示する。",
          "探すテスト定義のファイル名を指定する。"
        ],
        "reference": "https://kyverno.io/docs/kyverno-cli/reference/kyverno_test/"
      },
      {
        "number": 69,
        "category": "Kyverno CLI",
        "prompt": "手元で既定ラベルの付与を検査した。kyverno applyで変更後の構成をファイルに出してレビューする指定はどれか。",
        "choices": [
          "--table",
          "--values-file",
          "--output",
          "--resource"
        ],
        "correct": 2,
        "reasons": [
          "結果を表で表示する。",
          "変数の入力元を指定する。",
          "変更後や生成後のリソースの出力先を決める。",
          "検査対象を読み込む指定だ。"
        ],
        "reference": "https://kyverno.io/docs/kyverno-cli/reference/kyverno_apply/"
      },
      {
        "number": 70,
        "category": "ポリシーの適用",
        "prompt": "販売部だけを対象とした基準がある。経理部の構成は対象条件に合わなかった。この基準の違反件数にはどう反映するか。",
        "choices": [
          "違反に数えない",
          "必ず違反に1件加える",
          "評価エラーに1件加える",
          "合格として必ず記録する"
        ],
        "correct": 0,
        "reasons": [
          "適用対象外という判定は違反を意味しない。",
          "合否の基準に違反したわけではない。",
          "対象の判定自体は成功している。",
          "本体の検査に合格したとは言えない。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 71,
        "category": "ポリシーの適用",
        "prompt": "Pod向けの同一ValidatingPolicyで、Podコントローラー向け自動生成とKubernetes標準のValidatingAdmissionPolicy生成を両方設定した。どの挙動を想定するか。",
        "choices": [
          "必ず両方が生成される",
          "標準側だけ生成される",
          "交互に生成される",
          "Podコントローラー向けだけ生成される"
        ],
        "correct": 3,
        "reasons": [
          "同時生成には対応していない。",
          "優先される側が逆だ。",
          "評価の回数で切り替わる仕組みではない。",
          "二つは排他的で、こちらが設定されると標準側の生成は行われない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 72,
        "category": "ポリシーの作成",
        "prompt": "apps/v1のDeploymentを対象とする。resourceRulesのapiGroupsとapiVersionsに入れる値を順に選ぶとどれか。",
        "choices": [
          "v1、apps",
          "apps、v1",
          "apps、deployments",
          "deployments、v1"
        ],
        "correct": 1,
        "reasons": [
          "二つの欄が逆だ。",
          "グループとバージョンを分けて指定する。",
          "後者はリソース名だ。",
          "前者にはグループ名が必要だ。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 73,
        "category": "ポリシーの作成",
        "prompt": "検証式で許可する環境名をdevとprodの2種類に限定する。文字列の完全一致が必要なとき、どの条件が合うか。",
        "choices": [
          "devと等しい、またはprodと等しい",
          "devと等しく、かつprodと等しい",
          "devを含むかprodを含む",
          "空文字ではない"
        ],
        "correct": 0,
        "reasons": [
          "いずれかの完全一致だけを許可する。",
          "一つの値が同時に両方にはならない。",
          "dev2なども該当する。",
          "未登録の値も通る。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 74,
        "category": "ポリシーの作成",
        "prompt": "3部署の一覧を基に、部署ごとに異なる名前のConfigMapを一つずつ作る。部署が増えても式を複製せずに済む方法はどれか。",
        "choices": [
          "一覧の先頭だけを使う",
          "固定名の1件に一覧をまとめる",
          "3件分の定義を固定で書く",
          "一覧を反復して部署ごとに生成する"
        ],
        "correct": 3,
        "reasons": [
          "2部署目以降が欠ける。",
          "部署別のリソースにならない。",
          "部署が増えると定義の追加が必要だ。",
          "一覧の要素ごとに生成内容を決められる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/generating-policy/"
      },
      {
        "number": 75,
        "category": "ポリシーの作成",
        "prompt": "原本として保存したリソースは存在しない。申請内容から新しい案内文を組み立ててConfigMapを生成する場合、どの方式が合うか。",
        "choices": [
          "原本を単体で複製する",
          "生成内容をデータとして直接定義する",
          "原本を複数選んで複製する",
          "検証メッセージだけを定義する"
        ],
        "correct": 1,
        "reasons": [
          "参照する原本がない。",
          "既存の複製元を必要とせず内容を構成できる。",
          "複製元が必要な点は変わらない。",
          "案内用リソースは作られない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/generating-policy/"
      },
      {
        "number": 76,
        "category": "ポリシーの作成",
        "prompt": "既存のラベル表に新しい標準ラベルを一つ加える。ほかの部署ラベルを消さないことも要件だ。変更後の期待値はどれか。",
        "choices": [
          "標準ラベルだけになる",
          "部署ラベルだけが残る",
          "標準ラベルと元の部署ラベルが共存する",
          "ラベル表が空になる"
        ],
        "correct": 2,
        "reasons": [
          "部署情報が失われている。",
          "追加が反映されていない。",
          "追加と既存値の保持を両方確かめられる。",
          "両方の要件を満たさない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/mutating-policy/"
      },
      {
        "number": 77,
        "category": "ポリシーの作成",
        "prompt": "希望台数が整数で指定されている。偶数の台数だけをペア構成として認めるには、どの式の考え方が適切か。",
        "choices": [
          "2で割った余りが1",
          "2以上である",
          "2で割った余りが0",
          "2と等しい"
        ],
        "correct": 2,
        "reasons": [
          "正の奇数が該当する。",
          "3なども含まれる。",
          "整数が偶数である条件だ。",
          "4や6が対象から外れる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 78,
        "category": "ポリシーの作成",
        "prompt": "安全な既定値を補う変更と、その値が許容範囲にあるかの検証を別々に試験する。変更処理だけの正しさを直接確かめる資料はどれか。",
        "choices": [
          "検証の合格件数だけ",
          "受付処理の平均時間",
          "証明書の期限",
          "変更前後の構成の差分"
        ],
        "correct": 3,
        "reasons": [
          "どの値が補われたかは分からない。",
          "処理内容を示さない。",
          "既定値の変更と無関係だ。",
          "補われた項目や意図しない変更を確認できる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/mutating-policy/"
      },
      {
        "number": 79,
        "category": "ポリシーの管理",
        "prompt": "監査担当は、評価機能の種類ごとにレポート出力の対象を確認したい。どの設定が対象機能を選ぶか。",
        "choices": [
          "--enableReporting",
          "--allowedResults",
          "--output-format",
          "--table"
        ],
        "correct": 0,
        "reasons": [
          "検証や生成など機能単位で対象を指定する。",
          "保存する判定結果の種類を選ぶ。",
          "CLIの出力形式を選ぶ。",
          "CLIの表形式表示に使う。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 80,
        "category": "ポリシーの管理",
        "prompt": "組織の集計基盤がopenreports.ioのAPIを前提としている。Kyverno側で対応するレポート形式を確認する設定はどれか。",
        "choices": [
          "--allowedResults",
          "--openreportsEnabled",
          "--enableReporting",
          "--values-file"
        ],
        "correct": 1,
        "reasons": [
          "保存する結果の種類の設定だ。",
          "OpenReportsの利用を指定する。",
          "報告する機能の選択だ。",
          "CLIでの変数の入力元だ。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 81,
        "category": "導入・設定・アップグレード",
        "prompt": "Kyvernoの自動更新直後に、証明書用Secretに新しい証明書と有効期限前の旧証明書が同居していた。どう読むか。",
        "choices": [
          "更新が失敗した証拠だ",
          "更新中に有効な旧証明書も保持される",
          "二つの部署が同時に申請した証拠だ",
          "旧証明書の期限が延長された"
        ],
        "correct": 1,
        "reasons": [
          "同居だけで失敗とは判断できない。",
          "更新時は有効な証明書を残して新しい証明書を追加する。",
          "証明書数と部署数は対応しない。",
          "新しい証明書の追加で旧証明書の期限は変わらない。"
        ],
        "reference": "https://kyverno.io/docs/installation/customization/"
      },
      {
        "number": 82,
        "category": "Kyverno CLI",
        "prompt": "手元のサンプルでkyverno applyのレポート生成を指定済みだ。後続の集計処理がJSONだけを受け付ける場合に追加する指定はどれか。",
        "choices": [
          "--table",
          "--output-format yaml",
          "--detailed-results",
          "--output-format json"
        ],
        "correct": 3,
        "reasons": [
          "表形式の表示を指定する。",
          "YAMLを選ぶため入力要件と合わない。",
          "結果の詳しさを変える指定だ。",
          "ポリシーレポートの形式をJSONに指定できる。"
        ],
        "reference": "https://kyverno.io/docs/kyverno-cli/reference/kyverno_apply/"
      },
      {
        "number": 83,
        "category": "ポリシーの作成",
        "prompt": "部署名と連絡先のどちらか一方だけを記入する申請で、両方記入も両方空欄も不合格にしたい。入力済みかを示す二つの真偽値をどう比較するか。",
        "choices": [
          "二つの値が異なる",
          "二つの値が等しい",
          "少なくとも一つが真",
          "両方が真"
        ],
        "correct": 0,
        "reasons": [
          "一方が真、他方が偽の場合だけ合格となる。",
          "両方記入と両方空欄を許可してしまう。",
          "両方記入も合格になる。",
          "両方記入しか合格にならない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 84,
        "category": "Kyvernoの基礎",
        "prompt": "手元の規則単体の検査は済んだ。次に検証クラスタで申請から結果確認までを通して試す。公式の比較表でE2Eテストに挙げられるものはどれか。",
        "choices": [
          "Helm",
          "CEL",
          "Chainsaw",
          "PolicyReport"
        ],
        "correct": 2,
        "reasons": [
          "主に導入や更新を管理する。",
          "条件を表現する言語だ。",
          "複数の処理を通した動作確認に使う。",
          "評価結果を記録するリソースだ。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 85,
        "category": "Kyvernoの基礎",
        "prompt": "部署コードの許可一覧を別のKubernetesリソースで一元管理する。各規則に一覧を転記せずに判定するための機能はどれか。",
        "choices": [
          "監査注釈",
          "結果の集計",
          "エラー文の整形",
          "外部データの参照"
        ],
        "correct": 3,
        "reasons": [
          "判定の補足を記録する。",
          "すでに出た結果をまとめる。",
          "利用者への伝え方を変える。",
          "別リソースから判定材料を取得できる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 86,
        "category": "Kyvernoの基礎",
        "prompt": "定期点検と、既存リソースへの変更処理を別々に監視する。前者の間隔を調べる対象はどれか。",
        "choices": [
          "Reports Controller",
          "Background Controller",
          "Cleanup Controller",
          "スケジューラー"
        ],
        "correct": 0,
        "reasons": [
          "保存済みの構成の定期評価を担当する。",
          "既存リソースの変更や生成を処理する。",
          "期限に基づく整理などを行う。",
          "Podの配置を決める。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 87,
        "category": "Kyvernoの基礎",
        "prompt": "構成図で、Kubernetesから判定の依頼が届く向きを示したい。Webhookの呼び出し元はどれか。",
        "choices": [
          "申請者のブラウザー",
          "APIサーバー",
          "レポート閲覧画面",
          "配置先のコンテナ"
        ],
        "correct": 1,
        "reasons": [
          "申請者がWebhookを直接呼ぶ構成ではない。",
          "受付処理中にWebhookを呼ぶ。",
          "判定後の情報を表示する。",
          "起動前の構成も判定対象になる。"
        ],
        "reference": "https://kyverno.io/docs/installation/installation/"
      },
      {
        "number": 88,
        "category": "導入・設定・アップグレード",
        "prompt": "導入候補のHelmチャートの最低バージョン条件を満たした。これだけでKubernetesとの組み合わせが公式サポート対象だと言えるか。",
        "choices": [
          "条件を満たせば全て対象だ",
          "サポート表も別に確認する",
          "チャート番号と同じ版だけ対象だ",
          "導入後の合格数で決める"
        ],
        "correct": 1,
        "reasons": [
          "導入条件だけでは判断できない。",
          "インストールの制約と動作サポートの範囲は区別する。",
          "別製品の版番号を一致させる必要はない。",
          "ポリシーの判定はサポート範囲を示さない。"
        ],
        "reference": "https://kyverno.io/docs/installation/installation/"
      },
      {
        "number": 89,
        "category": "導入・設定・アップグレード",
        "prompt": "YAMLマニフェストで導入した環境の更新計画を審査する。公式手順を踏まえた前提はどれか。",
        "choices": [
          "直接更新を前提にせず再導入を計画する",
          "新版の上書きが常に保証される",
          "CLIだけ更新すれば本体も変わる",
          "設定の再読込で新版になる"
        ],
        "correct": 0,
        "reasons": [
          "YAML方式は旧版からの直接更新がサポートされない。",
          "直接更新の保証はない。",
          "本体は別に配備されている。",
          "アプリ本体の版は変わらない。"
        ],
        "reference": "https://kyverno.io/docs/installation/upgrading/"
      },
      {
        "number": 90,
        "category": "導入・設定・アップグレード",
        "prompt": "監査対象の種類を追加した。対象を読み取り、一覧化し、変更を監視するためにReports Controllerに必要な操作の組はどれか。",
        "choices": [
          "get、list、create",
          "list、watch、update",
          "get、watch、patch",
          "get、list、watch"
        ],
        "correct": 3,
        "reasons": [
          "作成は変更監視の代わりにならない。",
          "個別取得が欠け、更新は不要だ。",
          "一覧取得が欠け、部分変更は不要だ。",
          "個別取得、一覧取得、変更監視に対応する。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 91,
        "category": "Kyverno CLI",
        "prompt": "レビュー中のブランチにあるテストをkyverno testで実行する。既定ブランチと区別して対象を指定するオプションはどれか。",
        "choices": [
          "--file-name",
          "--output-format",
          "--git-branch",
          "--detailed-results"
        ],
        "correct": 2,
        "reasons": [
          "定義ファイル名の指定だ。",
          "結果の表示形式を選ぶ。",
          "取得するブランチを選ぶ。",
          "結果を詳しく表示する。"
        ],
        "reference": "https://kyverno.io/docs/kyverno-cli/reference/kyverno_test/"
      },
      {
        "number": 92,
        "category": "ポリシーの適用",
        "prompt": "保存済みの構成も検査する規則を改訂した。定期実行以外でバックグラウンド評価の契機になり得るのはどれか。",
        "choices": [
          "担当者の画面拡大",
          "手元の未保存の編集",
          "結果一覧の並べ替え",
          "ポリシー自体の変更"
        ],
        "correct": 3,
        "reasons": [
          "表示倍率は構成に影響しない。",
          "クラスタに届いていない。",
          "表示順の変更は評価を要求しない。",
          "規則の作成や変更を契機にした評価にも対応する。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 93,
        "category": "ポリシーの適用",
        "prompt": "受付時の結果と定期点検の結果を一つの仕組みで確認したい。標準のレポートが扱えるのはどれか。",
        "choices": [
          "両方の評価結果",
          "受付時だけ",
          "定期点検だけ",
          "手元のテストだけ"
        ],
        "correct": 0,
        "reasons": [
          "受付処理とバックグラウンド評価の両方を報告できる。",
          "定期点検の結果も含められる。",
          "受付時の評価も報告できる。",
          "クラスタ側の評価結果を扱う仕組みだ。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 94,
        "category": "ポリシーの作成",
        "prompt": "生成処理で複数の原本をラベルで選びたい。単一の名前を指定して取得する方法と区別すると、どの関数が合うか。",
        "choices": [
          "resource.Get",
          "size",
          "resource.List",
          "has"
        ],
        "correct": 2,
        "reasons": [
          "識別した単一のリソースを取得する。",
          "要素数を調べる。",
          "条件に合うリソースの集合を取得する。",
          "項目の有無を調べる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/generating-policy/"
      },
      {
        "number": 95,
        "category": "ポリシーの作成",
        "prompt": "利用区分を小文字の「team-」で始める。途中に同じ文字列があるだけでは不合格だ。CELのどの判定が適切か。",
        "choices": [
          "endsWith",
          "startsWith",
          "contains",
          "size"
        ],
        "correct": 1,
        "reasons": [
          "末尾を検査する。",
          "文字列の先頭を検査する。",
          "途中の一致も認める。",
          "長さだけでは先頭の内容は分からない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 96,
        "category": "ポリシーの作成",
        "prompt": "3個のコンテナ全てに担当ラベルの代わりとなる所定の環境変数が必要だ。各コンテナの確認結果が真・偽・真の場合、規則はどう判定するか。",
        "choices": [
          "全件一致を要求して不合格",
          "一つでも真なら合格",
          "多数決で合格",
          "先頭だけで合格"
        ],
        "correct": 0,
        "reasons": [
          "一つでも欠ければ条件を満たさない。",
          "残りの未設定を検出できない。",
          "全件必須という条件に合わない。",
          "2個目以降を検査できない。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 97,
        "category": "ポリシーの作成",
        "prompt": "2種類の申請にそれぞれ異なる最低台数がある。通常は2台、繁忙期は5台が最低だ。繁忙期の4台を正しく判定する設計はどれか。",
        "choices": [
          "両方の下限の小さい方で合格にする",
          "区分で下限を選び5台未満を不合格にする",
          "どちらか一方を満たせば合格にする",
          "二つの平均を下限として合格にする"
        ],
        "correct": 1,
        "reasons": [
          "通常期の下限しか効かない。",
          "繁忙期の基準を使うため4台は不足だ。",
          "繁忙期にも2台で足りてしまう。",
          "平均は定めた下限と異なる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/validating-policy/"
      },
      {
        "number": 98,
        "category": "ポリシーの作成",
        "prompt": "申請時にログ区分が未設定なら、開発用は短期、本番用は長期とする。区分の補完処理で最も重要な比較テストはどれか。",
        "choices": [
          "開発用の同じ申請を2回試す",
          "両方とも区分を指定する",
          "環境を固定し名前だけ変える",
          "環境だけ変えた未設定の2件を比べる"
        ],
        "correct": 3,
        "reasons": [
          "本番側の分岐が未確認だ。",
          "補完する条件にならない。",
          "環境による違いを検査できない。",
          "環境に応じた補完の分岐を直接確認できる。"
        ],
        "reference": "https://kyverno.io/docs/policy-types/mutating-policy/"
      },
      {
        "number": 99,
        "category": "ポリシーの管理",
        "prompt": "一つのPodに異なる3規則が適用され、2件が不適合だった。この例で違反のあるPod数と不適合の判定数を順に示すとどれか。",
        "choices": [
          "2個、2件",
          "1個、3件",
          "1個、2件",
          "3個、1件"
        ],
        "correct": 2,
        "reasons": [
          "同じ対象を二重に数えている。",
          "適用された全件が違反ではない。",
          "一つの対象に複数の判定がある。",
          "規則数と対象数を混同している。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      },
      {
        "number": 100,
        "category": "ポリシーの管理",
        "prompt": "監査機能を変更した後、保存対象に警告結果が含まれるかを点検したい。機能の種類ではなく結果の種類を指定する設定はどれか。",
        "choices": [
          "--enableReporting",
          "--openreportsEnabled",
          "--allowedResults",
          "--table"
        ],
        "correct": 2,
        "reasons": [
          "報告する機能を選ぶ。",
          "レポートのAPI形式に関係する。",
          "保存する判定区分にwarnがあるか確認できる。",
          "CLIの表示形式を変える。"
        ],
        "reference": "https://kyverno.io/docs/policy-reports/"
      }
    ]
  }
};
