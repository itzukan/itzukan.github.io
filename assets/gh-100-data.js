window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "ユーザーとチームの管理",
        "prompt": "GitHub Enterprise Cloudで、既に組織に参加している社員の異動を、社内のID管理サービスのグループに合わせてGitHubチームにも反映したい。対応するID管理サービスと連携済みです。どの機能を使いますか？",
        "choices": [
          "チームの同期",
          "リポジトリのアーカイブ",
          "請求レポートの出力",
          "チームへの通知設定"
        ],
        "correct": 0,
        "reasons": [
          "グループとチームを関連付けると、グループの所属変更がチームに反映されます。",
          "リポジトリを読み取り専用にする操作で、所属の更新には使いません。",
          "費用の把握に使います。所属は変わりません。",
          "通知の受け取り方とチームの所属は別です。"
        ],
        "reference": "https://docs.github.com/en/enterprise-cloud%40latest/organizations/organizing-members-into-teams/synchronizing-a-team-with-an-identity-provider-group"
      },
      {
        "number": 2,
        "category": "ユーザーとチームの管理",
        "prompt": "問い合わせ担当者に、他の人が作ったIssueのラベル整理を任せます。コードの書き込みを許可せず、必要な操作ができる最小の標準リポジトリロールは？",
        "choices": [
          "Write",
          "Read",
          "Triage",
          "Admin"
        ],
        "correct": 2,
        "reasons": [
          "コードの書き込みまで許可します。",
          "閲覧だけでは他人のIssueのラベルを管理できません。",
          "他の人のIssueを整理でき、コードの書き込み権限はありません。",
          "リポジトリ設定の管理まで含みます。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization"
      },
      {
        "number": 3,
        "category": "ユーザーとチームの管理",
        "prompt": "入社時のGitHubアカウント作成から退職時の利用停止までを、会社のID管理サービス側で一元管理したい。GitHub Enterprise Cloudで適した方式は？",
        "choices": [
          "個人アカウントの自己登録",
          "Enterprise Managed Users",
          "チーム名の統一",
          "リポジトリのテンプレート化"
        ],
        "correct": 1,
        "reasons": [
          "個人が管理するアカウント自体は会社の管理下に入りません。",
          "会社がID管理サービスを通じてアカウントを管理します。",
          "命名規則はアカウントの作成や停止を行いません。",
          "ひな形はファイル構成の統一に使います。"
        ],
        "reference": "https://docs.github.com/en/enterprise-cloud%40latest/admin/managing-iam/understanding-iam-for-enterprises/about-enterprise-managed-users"
      },
      {
        "number": 4,
        "category": "ユーザーとチームの管理",
        "prompt": "外部の校正担当者に、非公開リポジトリ内の原稿を閲覧してもらいます。修正は別途受け取ります。標準ロールで必要最小限なのは？",
        "choices": [
          "Write",
          "Maintain",
          "Triage",
          "Read"
        ],
        "correct": 3,
        "reasons": [
          "原稿の直接変更まで許可します。",
          "プロジェクトの管理まで可能になります。",
          "他人のIssueの整理は今回不要です。",
          "原稿を読むために必要なアクセスを提供します。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization"
      },
      {
        "number": 5,
        "category": "Enterprise環境の管理",
        "prompt": "営業と開発の2チームが、同じ部署の複数のリポジトリを共同管理します。退職する個人の所有に依存せず、チーム単位で権限を割り当てるには？",
        "choices": [
          "担当者の個人アカウントに集める",
          "組織にリポジトリを置く",
          "個人のプロフィールにリンクを載せる",
          "リポジトリ名に部署の略称を付ける"
        ],
        "correct": 1,
        "reasons": [
          "所有が一人に依存したままです。",
          "組織が所有し、チームごとにアクセスを管理できます。",
          "リンクは所有者を変更しません。",
          "名称を変えてもアクセス管理の単位は変わりません。"
        ],
        "reference": "https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/about-organizations"
      },
      {
        "number": 6,
        "category": "Enterprise環境の管理",
        "prompt": "社内基準で、GitHub本体を自社管理のサーバーに設置し、更新時期も自社で管理する必要があります。どれを選びますか？",
        "choices": [
          "GitHub Enterprise Server",
          "GitHub Enterprise Cloud",
          "GitHub Team",
          "GitHub Desktop"
        ],
        "correct": 0,
        "reasons": [
          "自社の環境に設置して運用する製品です。",
          "GitHubがホストする提供形態です。",
          "クラウド上のチーム向けプランです。",
          "PCでGitを操作するアプリです。"
        ],
        "reference": "https://docs.github.com/en/get-started/learning-about-github/githubs-plans"
      },
      {
        "number": 7,
        "category": "Enterprise環境の管理",
        "prompt": "GitHub Enterprise Serverで複数の組織にまたがる障害が起き、GitHub Supportから指定期間の診断資料を求められました。社内の共有基準に従い何を準備しますか？",
        "choices": [
          "請求書の一覧",
          "組織のロゴ画像",
          "対象期間のサポートバンドル",
          "機能開発の予定表"
        ],
        "correct": 2,
        "reasons": [
          "料金の記録では障害の調査に必要なログが得られません。",
          "稼働状況を判断する情報がありません。",
          "ログや診断情報をまとめられます。内容を確認して指定の窓口で扱います。",
          "予定から発生時点の動作は判断できません。"
        ],
        "reference": "https://docs.github.com/en/enterprise-server%40latest/support/contacting-github-support/providing-data-to-github-support"
      },
      {
        "number": 8,
        "category": "安全な開発とコンプライアンス",
        "prompt": "本番用ブランチに変更を取り込む前に、必ず別の担当者のレビューを1件受けたい。対象に適用するルールは？",
        "choices": [
          "履歴を直線的にする",
          "ブランチ名の形式を決める",
          "コミット署名だけを必須にする",
          "プルリクエストを必須にし、必要な承認数を1にする"
        ],
        "correct": 3,
        "reasons": [
          "履歴の形から承認の有無は判断できません。",
          "命名規則ではレビューを要求できません。",
          "署名は他の担当者の承認を意味しません。",
          "承認を取り込みの条件にできます。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets"
      },
      {
        "number": 9,
        "category": "安全な開発とコンプライアンス",
        "prompt": "レビューは済んでいても、自動テストが失敗した変更は取り込まない運用です。テスト結果は既にGitHubに報告されています。どの条件を追加しますか？",
        "choices": [
          "対象テストのステータスチェック成功を必須にする",
          "承認人数を1人増やす",
          "説明欄にテスト名を書く",
          "担当者を設定する"
        ],
        "correct": 0,
        "reasons": [
          "指定したチェック結果で取り込みを制御します。",
          "承認人数とテストの成否は別です。",
          "記載だけでは結果を判定しません。",
          "担当者の指定は実行結果を保証しません。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets"
      },
      {
        "number": 10,
        "category": "安全な開発とコンプライアンス",
        "prompt": "組織の管理者が、先週チームにメンバーを追加したのは誰か、いつ追加したのかを調べます。最初に見る記録は？",
        "choices": [
          "リリースノート",
          "ソースコードの変更履歴",
          "現在のメンバー一覧",
          "組織の監査ログ"
        ],
        "correct": 3,
        "reasons": [
          "製品の変更点を利用者に伝える資料です。",
          "メンバー変更はコードの変更ではありません。",
          "現時点の所属だけでは実行者を特定できません。",
          "組織に対する操作を実行者や時刻とともに追えます。"
        ],
        "reference": "https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization"
      },
      {
        "number": 11,
        "category": "安全な開発とコンプライアンス",
        "prompt": "議事録の整理に使うGitHub Appは、資料用リポジトリ2つだけにアクセスできれば十分です。対象を限定できる場合、どう設定しますか？",
        "choices": [
          "組織の全リポジトリを許可する",
          "対象の2つだけを選んで許可する",
          "アプリの紹介文に対象名を書く",
          "対象をお気に入りに登録する"
        ],
        "correct": 1,
        "reasons": [
          "無関係なプロジェクトにも範囲が広がります。",
          "必要な資料の範囲にアクセスを限定します。",
          "説明文には制御する効果がありません。",
          "お気に入りはアプリの権限に影響しません。"
        ],
        "reference": "https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps"
      },
      {
        "number": 12,
        "category": "安全な開発とコンプライアンス",
        "prompt": "使用中のライブラリに既知のセキュリティ上の問題が報告されたとき、影響を受ける依存関係を見つけて更新判断に使う機能は？",
        "choices": [
          "GitHub Projects",
          "GitHub Pages",
          "Dependabot alerts",
          "GitHub Discussions"
        ],
        "correct": 2,
        "reasons": [
          "対応作業の管理には使えますが、依存関係の照合は行いません。",
          "Webサイトを公開する機能です。",
          "依存関係と既知の問題を照合し、影響のあるパッケージを示します。",
          "意見交換の場で、対象パッケージを判定しません。"
        ],
        "reference": "https://docs.github.com/en/code-security/dependabot/dependabot-alerts/about-dependabot-alerts"
      },
      {
        "number": 13,
        "category": "安全な開発とコンプライアンス",
        "prompt": "レビュー承認後に実装が書き換わりました。変更前の承認だけで取り込まず、新しい差分を改めて確認したい。適切なルールは？",
        "choices": [
          "マージ方法を一つに絞る",
          "レビュー依頼の通知を増やす",
          "差分が変わったら古い承認を無効にする",
          "リリース名を必須にする"
        ],
        "correct": 2,
        "reasons": [
          "履歴のまとめ方と承認の有効性は別です。",
          "通知だけでは再承認を条件にできません。",
          "変更前の承認をそのまま使わず再承認を求めます。",
          "リリース名は差分の確認を保証しません。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets"
      },
      {
        "number": 14,
        "category": "GitHub Actionsの管理",
        "prompt": "複数の製品が同じビルドとテストを実行しています。共通の複数ジョブを1か所で保守し、各製品から呼び出すには？",
        "choices": [
          "各製品に手作業で複製した設定",
          "再利用可能なワークフロー",
          "ビルド結果の保存",
          "実行履歴の一覧"
        ],
        "correct": 1,
        "reasons": [
          "修正時に各コピーの更新が必要です。",
          "複数ジョブをまとめて定義し、各製品のワークフローから呼び出せます。",
          "成果物は処理の定義を共有しません。",
          "履歴から過去の状況は分かりますが処理は共通化できません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows"
      },
      {
        "number": 15,
        "category": "GitHub Actionsの管理",
        "prompt": "高性能な社内ランナーを、契約上指定された3つのリポジトリだけに提供したい。何で利用対象を制限しますか？",
        "choices": [
          "ランナーグループのリポジトリアクセス設定",
          "ランナーの表示名",
          "ジョブの実行時間の上限",
          "ワークフローの説明文"
        ],
        "correct": 0,
        "reasons": [
          "グループを利用できるリポジトリを指定できます。",
          "名前だけでは利用を制限できません。",
          "稼働時間を制限しても利用者の範囲は変わりません。",
          "文書だけでは実行先の制限になりません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/manage-access"
      },
      {
        "number": 16,
        "category": "GitHub Actionsの管理",
        "prompt": "複数のリポジトリで共通の配信用シークレットを使い、値の更新は一度で済ませたい。対象を選べる契約で、どう管理しますか？",
        "choices": [
          "各プロジェクトに別の管理担当を置く",
          "各リポジトリのシークレットに個別登録する",
          "1つのリポジトリのシークレットが自動共有されると考える",
          "組織のシークレットを作り対象リポジトリを限定する"
        ],
        "correct": 3,
        "reasons": [
          "担当を分けるだけでは更新箇所は減りません。",
          "値を変えるたびに複数の更新が必要です。",
          "リポジトリ用の値は他に自動共有されません。",
          "共通の値とアクセス範囲を一元管理できます。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets"
      },
      {
        "number": 17,
        "category": "GitHub Actionsの管理",
        "prompt": "組織内の複数プロジェクトで、審査済みの外部アクションだけを利用可能にしたい。組織側で選べる場合、何を管理しますか？",
        "choices": [
          "ジョブの表示順",
          "Actionsの利用ポリシーで許可するアクションを指定する",
          "実行履歴の保存期間",
          "成果物のファイル名"
        ],
        "correct": 1,
        "reasons": [
          "表示順は利用可否を制御しません。",
          "利用を許可する外部アクションの範囲を決められます。",
          "保存期間は過去の実行記録に関する設定です。",
          "成果物の名前では処理に使える部品を制限できません。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-organization-settings/disabling-or-limiting-github-actions-for-your-organization"
      },
      {
        "number": 18,
        "category": "利用状況の監視と最適化",
        "prompt": "今月の従量課金額が増えました。どの製品の消費が増えたかを前月と比較するには？",
        "choices": [
          "スター数を集計する",
          "最新の請求総額だけを見る",
          "組織の説明文を確認する",
          "製品別に期間をそろえて利用量レポートを見る"
        ],
        "correct": 3,
        "reasons": [
          "人気の指標と課金対象の利用量は別です。",
          "総額だけでは製品別に分けられません。",
          "組織の概要に消費実績はありません。",
          "対象製品と期間ごとの消費の変化を追えます。"
        ],
        "reference": "https://docs.github.com/en/billing/how-tos/products/view-productlicense-use"
      },
      {
        "number": 19,
        "category": "利用状況の監視と最適化",
        "prompt": "全社で新しい開発支援機能を導入しました。利用許可は全員にあります。どの部署に追加研修が必要かを探る最初の比較は？",
        "choices": [
          "部署ごとの人数だけを比べる",
          "全社の契約総額を比べる",
          "同じ期間の部署別利用者数を各部署の対象者数で割る",
          "利用者の合計だけを比べる"
        ],
        "correct": 2,
        "reasons": [
          "人数だけでは利用の有無が分かりません。",
          "金額では部署別の利用状況が分かりません。",
          "部署の規模を考慮して利用割合を比較できます。低い理由は別途確認します。",
          "規模が大きい部署ほど多く見えやすくなります。"
        ],
        "reference": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-100"
      },
      {
        "number": 20,
        "category": "利用状況の監視と最適化",
        "prompt": "昼休みだけビルド完了までの時間が延びます。ランナーの空き待ちと実際の処理のどちらが長いかを切り分けるには？",
        "choices": [
          "実行可能になってから開始までと、開始から終了までを分けて比べる",
          "完了件数だけを数える",
          "最後に成功したジョブ名を見る",
          "リポジトリの総数を調べる"
        ],
        "correct": 0,
        "reasons": [
          "待ち時間と実行時間のどちらが増えたかを比較できます。",
          "件数だけではどの段階に時間がかかったか分かりません。",
          "名前から各段階の長さは分かりません。",
          "登録数は待ち時間や処理時間を直接示しません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-100"
      }
    ]
  }
};
