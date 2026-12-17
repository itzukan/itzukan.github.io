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
      }
    ]
  }
};
