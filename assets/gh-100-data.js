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
      },
      {
        "number": 21,
        "category": "ユーザーとチームの管理",
        "prompt": "Enterprise Managed Usersを利用する会社で、退職者のSCIMによる利用停止処理が完了しました。管理対象のGitHubアカウントはどうなりますか？",
        "choices": [
          "通知だけが止まる",
          "利用停止状態になり、その企業の環境にアクセスできなくなる",
          "個人用のアカウントに変わる",
          "過去のコミットがすべて消える"
        ],
        "correct": 1,
        "reasons": [
          "メール通知の設定変更にとどまりません。",
          "管理対象アカウントが停止され、企業の環境を利用できなくなります。",
          "企業が管理するアカウントが自動で個人用になるわけではありません。",
          "アカウントの利用停止は、過去の変更履歴を一括削除する処理ではありません。"
        ],
        "reference": "https://docs.github.com/en/enterprise-cloud%40latest/admin/managing-iam/provisioning-user-accounts-with-scim/deprovisioning-and-reinstating-users"
      },
      {
        "number": 22,
        "category": "ユーザーとチームの管理",
        "prompt": "開発部チームの下に、子チームとして東京班を置きました。親チームだけに新しい資料リポジトリの読み取り権限を付けると、東京班のメンバーはどうなりますか？",
        "choices": [
          "親チームの管理者になる",
          "個別に招待されるまで読めない",
          "書き込み権限に変わる",
          "親から読み取り権限を引き継ぐ"
        ],
        "correct": 3,
        "reasons": [
          "リポジトリの権限とチームの管理役は別です。",
          "親から継承できるため個別の招待は不要です。",
          "継承で権限が強まるわけではありません。",
          "子チームは親に付与されたリポジトリアクセスを継承します。"
        ],
        "reference": "https://docs.github.com/en/organizations/organizing-members-into-teams/about-teams"
      },
      {
        "number": 23,
        "category": "ユーザーとチームの管理",
        "prompt": "組織の基本権限はReadです。担当チームからWriteを付与されたメンバーが、対象リポジトリで持つ権限は？ ほかの付与はありません。",
        "choices": [
          "Write",
          "Read",
          "権限なし",
          "Admin"
        ],
        "correct": 0,
        "reasons": [
          "基本権限より強いチーム経由の権限が有効です。",
          "基本権限は上限ではありません。",
          "どちらの付与も有効です。",
          "管理権限までは付与されていません。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/setting-base-permissions-for-an-organization"
      },
      {
        "number": 24,
        "category": "ユーザーとチームの管理",
        "prompt": "個人アカウントを使う組織で、取引先の担当者に1件だけ共同編集を依頼します。組織のメンバーにせず、規程で許された範囲に限定するには？",
        "choices": [
          "組織のオーナーにする",
          "全社員のチームに加える",
          "対象リポジトリに外部コラボレーターとして招待する",
          "組織の基本権限を上げる"
        ],
        "correct": 2,
        "reasons": [
          "組織全体の管理は不要です。",
          "ほかの資料へのアクセスまで広がり得ます。",
          "指定したリポジトリに必要なロールを付与できます。",
          "組織全体のメンバーに影響し、外部の人を招待する手段にもなりません。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/adding-outside-collaborators-to-repositories-in-your-organization"
      },
      {
        "number": 25,
        "category": "Enterprise環境の管理",
        "prompt": "社内にGitHubのサーバーを設置せず、複数組織を企業アカウントでまとめて管理したい。選ぶ提供形態は？",
        "choices": [
          "個人用のGitHub Pro",
          "GitHub Enterprise Server",
          "組織ごとに独立したGitHub Free",
          "GitHub Enterprise Cloud"
        ],
        "correct": 3,
        "reasons": [
          "個人向けのプランです。",
          "サーバーの運用を自社側で担います。",
          "独立した組織のままでは企業単位の管理になりません。",
          "GitHubがホストし、企業単位で複数組織を管理できます。"
        ],
        "reference": "https://docs.github.com/en/get-started/learning-about-github/githubs-plans"
      },
      {
        "number": 26,
        "category": "Enterprise環境の管理",
        "prompt": "新設チームごとにリリース方法が違い、承認担当者が毎回迷います。企業管理者が開発の標準として最初に合意すべきものは？",
        "choices": [
          "全員のエディターの色",
          "変更を取り込む条件とリリースの責任者・手順",
          "ファイルの並び順",
          "各チームの会議時間だけ"
        ],
        "correct": 1,
        "reasons": [
          "見た目を統一しても承認基準は決まりません。",
          "レビューからリリースまでの判断基準と役割がそろいます。",
          "ファイルの表示順では担当者が分かりません。",
          "日時だけでは承認条件が分かりません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-100"
      },
      {
        "number": 27,
        "category": "安全な開発とコンプライアンス",
        "prompt": "翻訳ファイルが変わる通常のプルリクエストで、翻訳チームに自動でレビューを依頼したい。チームは表示可能で書き込み権限があります。何を用意しますか？",
        "choices": [
          "CODEOWNERSで翻訳対象のパスとチームを対応付ける",
          "リリースノートに担当者を書く",
          "チーム名をフォルダー名にする",
          "翻訳ファイルに担当者の署名を入れる"
        ],
        "correct": 0,
        "reasons": [
          "対象ファイルの変更に応じてレビューが依頼されます。",
          "公開時の記録では自動依頼されません。",
          "同じ名前だけでは関連付けられません。",
          "ファイル本文はレビュー依頼の設定ではありません。"
        ],
        "reference": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners"
      },
      {
        "number": 28,
        "category": "安全な開発とコンプライアンス",
        "prompt": "レビューの指摘に返信しないまま変更が取り込まれました。未解決の会話を残したままマージできないようにしたい。適切な条件は？",
        "choices": [
          "すべての会話の解決を必須にする",
          "承認者を2人にするだけ",
          "コミットの署名を必須にする",
          "ブランチの削除を制限する"
        ],
        "correct": 0,
        "reasons": [
          "未解決の会話を取り込み前に確認できます。",
          "承認数を満たしても未解決の会話は残り得ます。",
          "署名は指摘への対応状況を示しません。",
          "削除の制限ではレビューの会話を確認できません。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets"
      },
      {
        "number": 29,
        "category": "安全な開発とコンプライアンス",
        "prompt": "GitHub Enterprise Cloudの監査イベントを、会社が承認した外部の保管先に継続的に集めたい。どれが適していますか？",
        "choices": [
          "月次の請求書の保存",
          "管理画面の一度限りのエクスポート",
          "監査ログのストリーミング",
          "各リポジトリのソースの複製"
        ],
        "correct": 2,
        "reasons": [
          "料金の明細は操作履歴の代わりになりません。",
          "書き出した後の操作は含まれません。",
          "対応する保管先にイベントを継続して転送できます。",
          "ソースだけでは企業設定の操作を追えません。"
        ],
        "reference": "https://docs.github.com/en/enterprise-cloud%40latest/admin/monitoring-activity-in-your-enterprise/reviewing-audit-logs-for-your-enterprise/streaming-the-audit-log-for-your-enterprise"
      },
      {
        "number": 30,
        "category": "安全な開発とコンプライアンス",
        "prompt": "利用中のGitHub Appが更新され、追加の権限を求めています。新しい機能を使うか未定です。管理者が承認前にすべきことは？",
        "choices": [
          "以前の版を承認済みなので今回も無条件で承認する",
          "追加権限の内容と業務で必要な機能を照合する",
          "導入数だけを基準にする",
          "アプリ名が変わっていないことだけを見る"
        ],
        "correct": 1,
        "reasons": [
          "以前の承認は追加権限の妥当性を保証しません。",
          "追加で許可する範囲が用途に見合うか判断できます。",
          "人気だけでは自社の必要性が分かりません。",
          "同じ名称でも要求権限は変わります。"
        ],
        "reference": "https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps"
      },
      {
        "number": 31,
        "category": "安全な開発とコンプライアンス",
        "prompt": "管理対象のブランチで、変更を加えた最後の担当者以外にも、その変更を確認してほしい。直接対応するルールは？",
        "choices": [
          "コミット数を減らす",
          "同じ担当者に変更概要を書いてもらう",
          "自動テストだけを必須にする",
          "直近のレビュー対象のプッシュを別の人が承認するよう求める"
        ],
        "correct": 3,
        "reasons": [
          "変更数と承認者の独立性は別です。",
          "本人の説明だけでは別の人の確認になりません。",
          "テストは人による承認ではありません。",
          "最後にプッシュした人とは別の人による確認を求められます。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets"
      },
      {
        "number": 32,
        "category": "安全な開発とコンプライアンス",
        "prompt": "監査ログに多数の記録があります。特定の管理者が先月行った操作だけを調べるとき、最初に組み合わせる検索条件は？",
        "choices": [
          "変更対象のアカウントだけ",
          "リポジトリ名と使用言語",
          "操作したアカウントと操作日",
          "今のチーム名とメンバー数"
        ],
        "correct": 2,
        "reasons": [
          "操作を受けた人と操作した人は異なる場合があります。",
          "実行者と日付が指定されていません。",
          "実行者と対象期間を直接絞れます。",
          "現在の構成から過去の操作は特定できません。"
        ],
        "reference": "https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization"
      },
      {
        "number": 33,
        "category": "GitHub Actionsの管理",
        "prompt": "標準的なLinux環境で毎回新しい仮想マシンを使い、実行基盤の保守はGitHubに任せたい。何を選びますか？",
        "choices": [
          "再利用可能なワークフローだけ",
          "社内で運用する固定PC",
          "社内管理の常設仮想マシン",
          "標準のGitHubホステッドUbuntuランナー"
        ],
        "correct": 3,
        "reasons": [
          "処理の共通化だけでは実行基盤は決まりません。",
          "固定PCの保守は自社に残ります。",
          "自社でOSを管理する必要があります。",
          "標準のUbuntuジョブにはGitHub管理の新しい仮想マシンが用意されます。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/runners/github-hosted-runners"
      },
      {
        "number": 34,
        "category": "GitHub Actionsの管理",
        "prompt": "自社のセルフホステッドランナーでランナーアプリの自動更新が有効です。OSと社内ツールの更新担当は？",
        "choices": [
          "実行環境を運用する自社",
          "GitHubがOSまで一括で担当",
          "ワークフローの閲覧者",
          "リポジトリをスターした人"
        ],
        "correct": 0,
        "reasons": [
          "自社が用意した環境のOSや導入ソフトは自社で保守します。",
          "ランナーアプリの更新とOSの保守は別です。",
          "閲覧権限は保守の担当を意味しません。",
          "スターは関心を示す機能です。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/runners/self-hosted-runners"
      },
      {
        "number": 35,
        "category": "GitHub Actionsの管理",
        "prompt": "検証環境への配布は自動のまま、本番への配布だけ担当者の承認を待ちたい。必要な環境保護機能が使える場合、どこに設定しますか？",
        "choices": [
          "検証用の環境だけに必須レビュアーを設定する",
          "本番用の環境に必須レビュアーを設定し、本番ジョブから参照する",
          "テストジョブの名前を変える",
          "配布後に完了メールを送る"
        ],
        "correct": 1,
        "reasons": [
          "止めたい配布先が逆です。",
          "本番用の環境を使うジョブが承認を待ちます。",
          "ジョブ名は承認条件ではありません。",
          "完了後の連絡では配布前の確認になりません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments"
      },
      {
        "number": 36,
        "category": "GitHub Actionsの管理",
        "prompt": "共通ワークフローを複数製品から呼び出します。呼び出し側で製品ごとに異なるビルド対象を文字列として渡すには？",
        "choices": [
          "実行履歴の保存日数に製品番号を使う",
          "毎回共通ファイルを直接編集する",
          "呼び出される側で文字列の入力項目を定義し、呼び出し側から値を渡す",
          "すべての製品で同じ値を固定する"
        ],
        "correct": 2,
        "reasons": [
          "保存期間は処理への入力ではありません。",
          "ほかの製品にも変更が及ぶおそれがあります。",
          "共通処理を変更せず呼び出しごとに値を指定できます。",
          "製品ごとの違いを表せません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows"
      },
      {
        "number": 37,
        "category": "GitHub Actionsの管理",
        "prompt": "検証用と本番用で配布先が違います。各環境のシークレットを、その環境を使うジョブだけに提供したい。どこに登録しますか？",
        "choices": [
          "組織全体で共用する1つのシークレット",
          "それぞれの環境のシークレット",
          "リポジトリ共通のシークレットだけ",
          "ランナーグループの説明欄"
        ],
        "correct": 1,
        "reasons": [
          "環境ごとの利用範囲になりません。",
          "参照する環境に応じて使う値を分けられます。",
          "環境単位での制限になりません。",
          "説明欄は機密値の保管場所ではありません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments"
      },
      {
        "number": 38,
        "category": "利用状況の監視と最適化",
        "prompt": "承認済みの集計アプリでGitHub REST APIの基本レート制限の残り回数を監視したい。通常の応答で確認する項目は？",
        "choices": [
          "x-ratelimit-remaining",
          "x-ratelimit-limit",
          "x-ratelimit-reset",
          "Content-Type"
        ],
        "correct": 0,
        "reasons": [
          "現在の枠で残っているリクエスト数です。",
          "枠の上限で、残り回数とは異なります。",
          "枠が更新される時刻を示します。",
          "応答データの種類を示します。"
        ],
        "reference": "https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api"
      },
      {
        "number": 39,
        "category": "利用状況の監視と最適化",
        "prompt": "請求総額は変わっていませんが、どのリポジトリで従量制サービスの利用量が増えたかを知りたい。対象製品にリポジトリ別の明細があります。何を比べますか？",
        "choices": [
          "登録された支払い方法",
          "企業全体の支払総額だけ",
          "全社のライセンス数だけ",
          "詳細な使用量レポートのリポジトリ別数量を同じ単位で比較する"
        ],
        "correct": 3,
        "reasons": [
          "支払い手段から利用元は分かりません。",
          "全体の合計では内訳が見えません。",
          "利用資格の数は実際の消費量ではありません。",
          "利用元を区別し、同じ単位で増減を確認できます。"
        ],
        "reference": "https://docs.github.com/en/billing/reference/billing-reports"
      },
      {
        "number": 40,
        "category": "利用状況の監視と最適化",
        "prompt": "先月の研修後に新機能を一度は使った人が増えました。継続して利用されているか確かめるには？",
        "choices": [
          "利用可能なアカウントの総数を見る",
          "研修当日の出席者だけを数える",
          "初回利用者のうち翌月も利用した人の割合を見る",
          "研修資料の閲覧数だけを見る"
        ],
        "correct": 2,
        "reasons": [
          "利用できることと使い続けることは別です。",
          "出席しただけでは利用したか分かりません。",
          "同じ利用者が後の期間も使ったかを確認できます。",
          "資料の閲覧から機能の継続利用は判断できません。"
        ],
        "reference": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-100"
      }
    ]
  }
};
