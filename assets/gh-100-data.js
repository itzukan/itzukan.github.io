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
      },
      {
        "number": 41,
        "category": "ユーザーとチームの管理",
        "prompt": "新商品の企画メンバー一覧を、チーム本人と組織所有者だけに見せたい。ほかのチームの下に置く必要はありません。どの設定が合いますか？",
        "choices": [
          "公開範囲がVisibleのチーム",
          "非公開リポジトリにVisibleのチームを割り当てる",
          "組織の基本権限をReadにする",
          "独立したSecretチーム"
        ],
        "correct": 3,
        "reasons": [
          "同じ組織の他のメンバーもチームを閲覧できます。",
          "コードとチーム一覧の公開範囲は別です。",
          "基本権限はリポジトリへのアクセスを決めます。",
          "チームの閲覧範囲を絞れます。Secretチームは親子関係を持てず、メンションの文面にはチーム名が現れる点にも注意します。"
        ],
        "reference": "https://docs.github.com/en/organizations/organizing-members-into-teams/about-teams"
      },
      {
        "number": 42,
        "category": "ユーザーとチームの管理",
        "prompt": "社員はすでに組織のメンバーです。同期を使わない翻訳チームへの社員の追加を、組織全体の管理権限を渡さずに班長へ任せます。どの役割が適切ですか？",
        "choices": [
          "翻訳チームのTeam maintainer",
          "対象リポジトリのWrite",
          "組織のOwner",
          "組織のBilling manager"
        ],
        "correct": 0,
        "reasons": [
          "担当するチームのメンバーを管理できます。",
          "コードの更新権限だけでは所属を変更できません。",
          "追加できますが組織全体の管理権限まで持ちます。",
          "請求管理用であり、チームの所属を管理する役割ではありません。"
        ],
        "reference": "https://docs.github.com/en/enterprise-cloud%40latest/organizations/organizing-members-into-teams/adding-organization-members-to-a-team"
      },
      {
        "number": 43,
        "category": "ユーザーとチームの管理",
        "prompt": "GitHub Enterprise Cloudで、複数の組織に関わる研修担当者を企業側で一つのチームとして管理したい。組織ごとに名簿を作り直さずに済む仕組みは？",
        "choices": [
          "各組織に同名のチームを作る",
          "一つの組織内で子チームを作る",
          "Enterpriseチームを作り対象組織に割り当てる",
          "各リポジトリに担当者の一覧を保存する"
        ],
        "correct": 2,
        "reasons": [
          "同名でも組織ごとに独立した名簿になります。",
          "組織内の階層化では複数組織を横断できません。",
          "企業単位で所属を管理し、複数の組織で同じチームを利用できます。",
          "一覧ファイルを更新しても所属は連動しません。"
        ],
        "reference": "https://docs.github.com/en/enterprise-cloud%40latest/admin/managing-accounts-and-repositories/managing-users-in-your-enterprise/create-enterprise-teams"
      },
      {
        "category": "Enterprise環境の管理",
        "prompt": "GitHub Teamを利用し、企業アカウントに属さない組織です。経理担当に支払い方法と領収書の管理を任せ、コードの管理権限は与えません。最小限の役割は？",
        "choices": [
          "Organization owner",
          "Billing manager",
          "Repository admin",
          "Team maintainer"
        ],
        "correct": 1,
        "reasons": [
          "請求以外にも組織全体を管理でき、権限が広すぎます。",
          "組織の請求を担当でき、リポジトリの管理権限を付けずに済みます。",
          "リポジトリの設定を管理する役割で、組織の請求は管理できません。",
          "チームの管理が対象で、支払い方法は変更できません。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/adding-a-billing-manager-to-your-organization",
        "number": 44
      },
      {
        "number": 45,
        "category": "Enterprise環境の管理",
        "prompt": "GitHub Teamの組織で、経理担当はすでにBilling managerです。今月の従量課金の内訳をCSVで集計するため、さらに必要な権限は？",
        "choices": [
          "各開発チームのMaintainer",
          "全リポジトリのAdmin",
          "組織のOwnerへの昇格",
          "追加不要。現在の役割で利用レポートを取得できる"
        ],
        "correct": 3,
        "reasons": [
          "チームの所属管理と利用明細の取得は別です。",
          "コードやリポジトリ設定の管理は不要です。",
          "組織全体の管理権限まで追加する必要はありません。",
          "組織の請求管理者は従量課金の利用明細をCSVで取得できます。"
        ],
        "reference": "https://docs.github.com/en/billing/reference/billing-roles"
      },
      {
        "number": 46,
        "category": "Enterprise環境の管理",
        "prompt": "企業の利用額を月に一度確認するだけの監査担当に、請求設定を変更できる権限は付与できません。社内規定で必要項目の共有は認められています。適切な運用は？",
        "choices": [
          "請求管理者が必要な明細を抽出し、承認済みの場所で読み取り共有",
          "企業のBilling managerを常設",
          "企業のOwnerを常設",
          "開発チームのMaintainerを付与し請求画面を参照"
        ],
        "correct": 0,
        "reasons": [
          "確認に必要な情報だけを渡し、設定変更権限を付与せずに済みます。",
          "請求管理者は閲覧専用ではなく請求設定も管理できます。",
          "請求に加えて企業全体の管理権限まで付いてしまいます。",
          "チーム管理の役割では企業の請求画面を参照できません。"
        ],
        "reference": "https://docs.github.com/en/enterprise-cloud%40latest/admin/managing-accounts-and-repositories/managing-users-in-your-enterprise/roles-in-an-enterprise"
      },
      {
        "number": 47,
        "category": "安全な開発とコンプライアンス",
        "prompt": "同じブランチに有効なルールセットが二つあり、一方は承認1人、もう一方は承認2人を要求します。両方が適用される通常の変更に最低何人必要ですか？",
        "choices": [
          "3人",
          "1人",
          "2人",
          "最後に作った方の人数"
        ],
        "correct": 2,
        "reasons": [
          "同じ承認が両方に数えられ、人数を足す必要はありません。",
          "2人の条件を満たせません。",
          "両条件を満たすには厳しい方の2人が必要です。",
          "ルールセットは作成順で上書きされません。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets"
      },
      {
        "number": 48,
        "category": "安全な開発とコンプライアンス",
        "prompt": "開発履歴を一本道に保ち、マージコミットが対象ブランチに加わらないようにします。レビュー人数は変えません。どの規則を選びますか？",
        "choices": [
          "署名付きコミットを必須にする",
          "線形履歴を必須にする",
          "レビューの会話解決を必須にする",
          "ステータスチェックを必須にする"
        ],
        "correct": 1,
        "reasons": [
          "署名の条件は履歴の分岐を制限しません。",
          "マージコミットを含まない履歴を要求します。",
          "指摘の処理状況と履歴の形は別です。",
          "検査に通っても履歴が一本道とは限りません。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets"
      },
      {
        "number": 49,
        "category": "安全な開発とコンプライアンス",
        "prompt": "変更を既定ブランチに取り込む前に、指定した検証環境へのデプロイ成功を条件にします。必要な規則は？",
        "choices": [
          "指定環境へのデプロイ成功を必須にする",
          "ブランチの削除を制限する",
          "コミットに署名を求める",
          "承認人数を増やす"
        ],
        "correct": 0,
        "reasons": [
          "指定した環境への配布結果を取り込み条件にできます。",
          "削除を制限しても配布結果は確認されません。",
          "署名は配布の成否を示しません。",
          "レビュー人数では検証環境への配布を保証できません。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets"
      },
      {
        "number": 50,
        "category": "安全な開発とコンプライアンス",
        "prompt": "組織の監査ログで調査対象の期間と操作を絞り込みました。今回だけ表計算ソフトで記録を整理します。追加の常時連携を設けずに使える出力は？",
        "choices": [
          "ワークフローのテスト結果",
          "請求の利用明細CSV",
          "ソースコードのZIP",
          "監査ログのCSVエクスポート"
        ],
        "correct": 3,
        "reasons": [
          "個別の自動テスト結果では組織全体の管理履歴を追えません。",
          "製品利用や費用の記録で、組織の管理操作一覧ではありません。",
          "ファイルの内容に組織の操作記録は含まれません。",
          "絞り込んだ監査イベントを行単位で整理できます。"
        ],
        "reference": "https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization"
      },
      {
        "number": 51,
        "category": "安全な開発とコンプライアンス",
        "prompt": "社内の連携アプリは個人として操作する必要がなく、導入した社員が退職しても組織の定期処理を続けたい。適した認可の設計は？",
        "choices": [
          "担当社員のOAuth認可だけで処理",
          "組織にインストールしたGitHub Appが自身として処理",
          "担当社員の個人用トークンだけで処理",
          "毎回担当社員に手動実行を依頼"
        ],
        "correct": 1,
        "reasons": [
          "ユーザーとしてのアクセスはその人の権限に依存します。",
          "インストールに基づくアプリ自身の権限を使えるため、個人への依存を減らせます。",
          "個人にひもづき、担当者交代の影響を受けます。",
          "担当者が不在でも定期実行する要件に合いません。"
        ],
        "reference": "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/differences-between-github-apps-and-oauth-apps"
      },
      {
        "number": 52,
        "category": "安全な開発とコンプライアンス",
        "prompt": "組織で承認を必要とする細かな権限設定の個人用アクセストークンの申請が届きました。資料の参照だけが目的なのに更新も要求されています。管理者の判断は？",
        "choices": [
          "申請者を組織所有者に変更",
          "短期利用なのでそのまま承認",
          "申請を却下し、参照に必要な権限に絞って再申請を依頼",
          "申請を保留したまま承認済みと伝える"
        ],
        "correct": 2,
        "reasons": [
          "組織全体を管理できる権限は不要です。",
          "期間が短くても用途に不要な更新権限が残ります。",
          "申請内容と作業に必要な範囲を合わせてから審査できます。",
          "保留は承認完了を意味しません。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/managing-requests-for-personal-access-tokens-in-your-organization"
      },
      {
        "number": 53,
        "category": "GitHub Actionsの管理",
        "prompt": "テストのたびに同じ外部ライブラリを取得しています。依存関係の固定ファイルが変わったら別の保存内容を使い、同じなら次回も再利用する仕組みは？",
        "choices": [
          "実行履歴の表示順変更",
          "毎回異なる実行番号だけをキーにした完全一致キャッシュ",
          "テスト結果の保存期間の延長",
          "固定ファイルの内容をキーに含めた依存関係キャッシュ"
        ],
        "correct": 3,
        "reasons": [
          "履歴の見え方を変えても実行内容は変わりません。",
          "毎回異なるキーでは過去の完全一致が見つかりません。",
          "結果を残してもライブラリの取得は省けません。",
          "依存関係の変更をキーに反映し、同じ構成なら再利用できます。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
      },
      {
        "number": 54,
        "category": "GitHub Actionsの管理",
        "prompt": "同じプルリクエストに修正を重ねると旧版のテストが残ります。別のプルリクエストは止めず、同じ対象の古い実行だけを中止したい。どの設計ですか？",
        "choices": [
          "実行ごとに異なるグループを作る",
          "全プルリクエストを同じグループにまとめてキャンセル",
          "プルリクエスト別に同時実行グループを分け、進行中の旧実行をキャンセル",
          "すべての実行時間の上限を同じにする"
        ],
        "correct": 2,
        "reasons": [
          "旧版と新版が同じグループになりません。",
          "別の変更まで中止されます。",
          "対象が同じ場合だけ新しい実行が古い実行に置き換わります。",
          "時間制限では新しい修正の有無を判定できません。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/concurrency"
      },
      {
        "number": 55,
        "category": "GitHub Actionsの管理",
        "prompt": "一つのテストマトリックスでOSを3種類、言語バージョンを2種類すべて試します。共有設備の都合で同時実行を最大2件にするには？",
        "choices": [
          "マトリックスのmax-parallelを2にする",
          "OSを2種類に減らす",
          "失敗時に残りを中止する設定だけ使う",
          "実行時間の上限を2分にする"
        ],
        "correct": 0,
        "reasons": [
          "全6通りを残したまま並列数を制限できます。",
          "対象が4通りに減り、同時実行数も制限できません。",
          "失敗する前の並列数は制御できません。",
          "時間と並列数は別の制約です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 56,
        "category": "GitHub Actionsの管理",
        "prompt": "許可済みのセルフホステッドランナー群から、LinuxかつGPU搭載のマシンだけを選びたい。両方のラベルが正しく付いています。どの指定が合いますか？",
        "choices": [
          "Linuxだけ要求",
          "同じジョブの実行先ラベルにLinuxとGPUの両方を要求",
          "GPUだけ要求",
          "Linux用とGPU用の別ジョブに分ける"
        ],
        "correct": 1,
        "reasons": [
          "GPUのないLinux機も含まれます。",
          "指定したラベルすべてに一致するランナーが対象になります。",
          "異なるOSも対象になります。",
          "個々のジョブが両条件を満たすとは限りません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/use-in-a-workflow"
      },
      {
        "number": 57,
        "category": "GitHub Actionsの管理",
        "prompt": "テストで生成したPDFを成果物として保存しました。読み取り権限のある担当者が、昨日の特定の実行で作ったPDFそのものを受け取ります。保存期限内です。どこを開きますか？",
        "choices": [
          "依存関係のキャッシュ一覧",
          "最新コミットのソースZIP",
          "該当するActions実行のArtifacts欄",
          "リポジトリのIssue一覧"
        ],
        "correct": 2,
        "reasons": [
          "ビルド用の再利用データと配布用の成果物は別です。",
          "生成後のPDFがソースに含まれるとは限りません。",
          "生成物を保存した実行を指定してダウンロードできます。",
          "成果物は自動でIssueには添付されません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts"
      },
      {
        "number": 58,
        "category": "利用状況の監視と最適化",
        "prompt": "GitHub Enterpriseで複数組織の利用費を事業部別に集計します。既存の組織構成を維持しながら、複数組織を一つの費用集計単位にするには？",
        "choices": [
          "事業部ごとのコストセンターに対象組織を割り当てる",
          "同じチーム名を各組織で使う",
          "全リポジトリの既定ブランチ名をそろえる",
          "事業部名をIssueラベルにする"
        ],
        "correct": 0,
        "reasons": [
          "組織の境界を越えて費用の帰属先をまとめられます。",
          "チーム名の一致は請求上の割り当てになりません。",
          "ブランチ名は費用の集計単位ではありません。",
          "作業分類のラベルは費用の帰属先を変えません。"
        ],
        "reference": "https://docs.github.com/en/billing/concepts/cost-centers"
      },
      {
        "number": 59,
        "category": "利用状況の監視と最適化",
        "prompt": "月初から有効なGitHubの従量課金予算は400ドルです。標準の75％、90％、100％の通知を有効にしました。集計対象が初めて320ドルになった時点で、到達済みのしきい値は？",
        "choices": [
          "75％と90％",
          "75％だけ",
          "100％まで全部",
          "まだ一つもない"
        ],
        "correct": 1,
        "reasons": [
          "90％は360ドルです。",
          "320÷400は80％で、300ドルの線だけを越えています。",
          "100％には400ドルが必要です。",
          "75％に相当する300ドルをすでに越えています。"
        ],
        "reference": "https://docs.github.com/en/billing/concepts/budgets-and-alerts"
      },
      {
        "number": 60,
        "category": "利用状況の監視と最適化",
        "prompt": "個人のGitHubアカウントの利用明細を見ても、勤務先の企業アカウントが負担する全組織の従量課金額が分かりません。最初に確認することは？",
        "choices": [
          "既定ブランチの保護状態",
          "自分が参加するチーム数",
          "ローカルに保存したリポジトリ数",
          "請求対象が企業で、企業の利用明細を参照できる役割か"
        ],
        "correct": 3,
        "reasons": [
          "ブランチの保護は請求の閲覧権限に影響しません。",
          "参加チーム数で企業の請求情報は開示されません。",
          "ローカルのコピー数は請求画面の参照範囲を決めません。",
          "個人の利用明細と企業の集計範囲は異なり、企業全体の利用額は対応する請求権限で確認します。"
        ],
        "reference": "https://docs.github.com/en/billing/reference/billing-roles"
      },
      {
        "number": 61,
        "category": "ユーザーとチームの管理",
        "prompt": "GitHubとSlackを連携済みのチームで、レビューを依頼されたままのプルリクエストを平日の朝にまとめて確認したい。担当者の自動割り当てや権限は変えません。適した機能は？",
        "choices": [
          "チームのスケジュール済みリマインダー",
          "チームのコードレビュー自動割り当て",
          "Organizationの監査ログ",
          "チームの親子関係の変更"
        ],
        "correct": 0,
        "reasons": [
          "チーム宛てのレビュー依頼を指定した曜日と時刻にSlackへ通知できます。",
          "個人への割り当てと定時の通知は別の機能です。",
          "管理操作などの記録で、レビュー待ちを定時に知らせる設定ではありません。",
          "チームの階層を変えても通知の時刻は設定されません。"
        ],
        "reference": "https://docs.github.com/en/organizations/organizing-members-into-teams/managing-scheduled-reminders-for-your-team"
      },
      {
        "number": 62,
        "category": "ユーザーとチームの管理",
        "prompt": "組織所有のリポジトリで、担当者にリポジトリの説明の編集を任せます。削除や管理者権限の付与までは不要です。標準ロールのうち、これらの編集ができる最小のものは？",
        "choices": [
          "Triage",
          "Write",
          "Maintain",
          "Admin"
        ],
        "correct": 2,
        "reasons": [
          "Issueなどの整理が中心で、リポジトリの説明は変更できません。",
          "コードに書き込めても、リポジトリの説明を編集する権限は含みません。",
          "説明を管理でき、削除などの管理操作は含みません。",
          "必要な操作に加えて削除などの権限も含みます。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization"
      },
      {
        "number": 63,
        "category": "ユーザーとチームの管理",
        "prompt": "組織の基本権限がReadで、あるメンバーは開発チームを通じて対象リポジトリにWriteを持ちます。ほかの制約がないとき、そのリポジトリでの実効権限は？",
        "choices": [
          "Read",
          "Write",
          "Triage",
          "Admin"
        ],
        "correct": 1,
        "reasons": [
          "基本権限は上限ではありません。",
          "個別に得たより高い権限が有効です。",
          "二つのロールの中間になる仕組みではありません。",
          "読み取りと書き込みを両方得ても管理者にはなりません。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/setting-base-permissions-for-an-organization"
      },
      {
        "number": 64,
        "category": "ユーザーとチームの管理",
        "prompt": "組織の基本権限をReadにしたとき、外部コラボレーターが既に招待された非公開リポジトリ以外も自動で読めるようになりますか？",
        "choices": [
          "組織内の全非公開リポジトリを読める",
          "全リポジトリに自動で書き込める",
          "既存の招待先も自動で読めなくなる",
          "基本権限は外部コラボレーターに適用されない"
        ],
        "correct": 3,
        "reasons": [
          "外部の人は組織メンバーと同じ対象ではありません。",
          "Readは書き込みを含まず、適用対象も違います。",
          "組織の基本権限だけで既存の個別許可は消えません。",
          "組織メンバー向けの設定で、外部の人には対象ごとの許可が必要です。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/setting-base-permissions-for-an-organization"
      },
      {
        "number": 65,
        "category": "Enterprise環境の管理",
        "prompt": "企業の方針で上書きされていない組織で、新規リポジトリの既定ブランチ名をmainに統一しました。既存のリポジトリへの影響は？",
        "choices": [
          "既存の全ブランチがmainに変わる",
          "既存の既定ブランチ名はそのまま",
          "既存の既定ブランチだけが自動で改名される",
          "既存のプルリクエストがすべて閉じる"
        ],
        "correct": 1,
        "reasons": [
          "一括改名ではありません。",
          "新しく作るリポジトリの初期値を指定する設定です。",
          "既存分の改名は個別に計画します。",
          "初期値を変えても進行中のレビューは終了しません。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-organization-settings/managing-the-default-branch-name-for-repositories-in-your-organization"
      },
      {
        "number": 66,
        "category": "Enterprise環境の管理",
        "prompt": "GitHub Enterprise Cloudで、複数組織にまたがる社内サポート窓口の変更を、企業内のページ上部で利用者に知らせたい。使う機能は？",
        "choices": [
          "一つのリポジトリのREADME",
          "組織ごとの請求レポート",
          "特定チームのレビュー通知",
          "Enterpriseのグローバル告知バナー"
        ],
        "correct": 3,
        "reasons": [
          "そのリポジトリを見ない人には届きません。",
          "利用費の記録で告知用の表示ではありません。",
          "対象も通知の目的も異なります。",
          "組織を横断するお知らせをページ上部に表示できます。"
        ],
        "reference": "https://docs.github.com/en/enterprise-cloud@latest/admin/managing-accounts-and-repositories/communicating-information-to-users-in-your-enterprise/customizing-user-messages-for-your-enterprise"
      },
      {
        "number": 67,
        "category": "Enterprise環境の管理",
        "prompt": "GitHub Enterprise Cloudの一つの組織で、外部コラボレーター1人が同じアカウントで三つの非公開リポジトリにアクセスできます。ほかの製品を除き、この人が使うEnterpriseのユーザーライセンスは？",
        "choices": [
          "3席",
          "0席",
          "1席",
          "4席"
        ],
        "correct": 2,
        "reasons": [
          "リポジトリの数をそのまま足すわけではありません。",
          "非公開リポジトリの外部コラボレーターは対象です。",
          "同じ組織の複数の非公開リポジトリに招待されても同じ外部アカウントは一度だけ数えます。",
          "アカウント分とリポジトリ分を別々に加算しません。"
        ],
        "reference": "https://docs.github.com/en/enterprise-cloud@latest/billing/reference/github-license-users"
      },
      {
        "number": 68,
        "category": "安全な開発とコンプライアンス",
        "prompt": "同じブランチに二つの有効なルールセットが適用され、一方は承認1件、もう一方は承認3件を要求します。例外はなく、ほかの条件は満たしています。最低何件の承認が必要ですか？",
        "choices": [
          "1件",
          "3件",
          "4件",
          "2件"
        ],
        "correct": 1,
        "reasons": [
          "もう一方の条件を満たしません。",
          "条件が重なると厳しい方を満たす必要があります。",
          "同じ承認数の条件を足し算しません。",
          "必要数を平均する仕組みではありません。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets"
      },
      {
        "number": 69,
        "category": "安全な開発とコンプライアンス",
        "prompt": "リリース用ブランチで、取り込むコミットに検証済みの署名を求めたい。レビュー人数の設定とは別に選ぶルールは？",
        "choices": [
          "署名付きコミットを必須にする",
          "線形履歴を必須にする",
          "会話の解決を必須にする",
          "承認者を2人にする"
        ],
        "correct": 0,
        "reasons": [
          "コミットの署名が検証されていることを要求します。",
          "履歴の形を制限しても署名は検証しません。",
          "指摘への対応状況を確認する条件です。",
          "レビューの承認とコミットの署名は別です。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets"
      },
      {
        "number": 70,
        "category": "安全な開発とコンプライアンス",
        "prompt": "組織とリポジトリの両方にルールセットがあります。特定のブランチにどのルールが適用されているか、設定を変更せず確認したい。最初に見るのは？",
        "choices": [
          "最新のコミットメッセージ",
          "対象ブランチの有効なルールの一覧",
          "チームのメンバー一覧",
          "Actionsの月間利用量"
        ],
        "correct": 1,
        "reasons": [
          "変更の説明から現在のルール全体は分かりません。",
          "ブランチに実際に適用される条件を確認できます。",
          "所属だけではブランチの条件を特定できません。",
          "実行時間は適用ルールを示しません。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/troubleshooting-rules"
      },
      {
        "number": 71,
        "category": "安全な開発とコンプライアンス",
        "prompt": "依存関係レビューが利用可能なリポジトリです。プルリクエストで追加・削除される依存パッケージやライセンスをマージ前に比較するには？",
        "choices": [
          "現在の依存関係の一覧だけ",
          "ブランチの保護条件だけ",
          "コードの行数集計",
          "Dependency review"
        ],
        "correct": 3,
        "reasons": [
          "現状だけでは今回の追加や削除を特定できません。",
          "取り込みの条件で、パッケージの変更内容ではありません。",
          "増減した行数ではパッケージの種類を区別できません。",
          "提案された変更による依存関係の差分を確認できます。"
        ],
        "reference": "https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/about-dependency-review"
      },
      {
        "number": 72,
        "category": "安全な開発とコンプライアンス",
        "prompt": "セキュリティ通知の有無にかかわらず、対応するライブラリの新版を定期確認し、更新案をプルリクエストとしてレビューしたい。適する機能は？",
        "choices": [
          "Dependabot version updates",
          "Dependabot alertsだけ",
          "CODEOWNERSだけ",
          "リリースノートの自動作成"
        ],
        "correct": 0,
        "reasons": [
          "設定した頻度で新しいバージョンを調べ、更新を提案します。",
          "既知の問題に関する通知だけでは通常の新版を定期提案しません。",
          "レビュー担当を決めても更新案は作られません。",
          "リリースの説明を作成する機能です。"
        ],
        "reference": "https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/about-dependabot-version-updates"
      },
      {
        "number": 73,
        "category": "GitHub Actionsの管理",
        "prompt": "複数のジョブ内で、準備用の3ステップだけをひとまとめにして一つのステップとして呼びたい。各ジョブの実行環境は呼び出し元で決めます。適する形式は？",
        "choices": [
          "再利用可能なワークフローをステップとして使う",
          "ランナーグループ",
          "複合アクション",
          "ジョブのマトリックス"
        ],
        "correct": 2,
        "reasons": [
          "再利用可能なワークフローはジョブ単位で呼び出します。",
          "実行先の管理で、ステップの定義ではありません。",
          "複数のステップを一つのアクションとしてジョブ内で利用できます。",
          "条件の組合せでジョブを増やす仕組みです。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/reusing-workflow-configurations"
      },
      {
        "number": 74,
        "category": "GitHub Actionsの管理",
        "prompt": "セルフホステッドランナーを複数のジョブで順に使います。以前の実行で作った作業ファイルについて、運用設計で前提にすべきことは？",
        "choices": [
          "毎回初期状態とは限らないため、作業領域の管理を計画する",
          "全ジョブで必ず新しい仮想マシンが提供される",
          "ラベルを付けるだけでファイルが初期化される",
          "実行履歴の保存期間と作業ファイルの寿命は必ず同じ"
        ],
        "correct": 0,
        "reasons": [
          "同じマシンを再利用する場合に残存データへの配慮が必要です。",
          "セルフホステッドでは毎回の新規作成は保証されません。",
          "ラベルは実行先を選ぶ情報です。",
          "GitHub側の履歴とマシン上のファイルは別です。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/runners/self-hosted-runners"
      },
      {
        "number": 75,
        "category": "GitHub Actionsの管理",
        "prompt": "GitHub Actionsで機密性のない報告書の表示言語を組織で共通化し、一部のリポジトリのみ別の値にします。組織とリポジトリに同名の構成変数がある場合は？",
        "choices": [
          "常に組織の値が優先される",
          "二つの値が連結される",
          "リポジトリの値が優先される",
          "先に登録した値が優先される"
        ],
        "correct": 2,
        "reasons": [
          "組織の値を個別に変更できないわけではありません。",
          "同名変数を結合する仕組みではありません。",
          "この二つではより限定された範囲の値が使われます。",
          "作成順ではなく設定範囲で決まります。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/variables"
      },
      {
        "number": 76,
        "category": "GitHub Actionsの管理",
        "prompt": "組織のシークレットを利用できるリポジトリに、同名のリポジトリシークレットもあります。環境は指定していません。ジョブで同名の参照に使われるのは？",
        "choices": [
          "組織のシークレット",
          "リポジトリのシークレット",
          "直近に更新した方",
          "両方が自動的に連結された値"
        ],
        "correct": 1,
        "reasons": [
          "リポジトリ側の同名設定が優先されます。",
          "利用可能な同名の値では対象範囲が狭い方が優先されます。",
          "更新時刻で選択しません。",
          "一つの参照から二つの値は返りません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/security/secrets"
      },
      {
        "number": 77,
        "category": "GitHub Actionsの管理",
        "prompt": "GitHub Actionsの環境で、リリース担当者がすぐ承認しても、ジョブの起動要求から一定時間は実行を待たせたい。対応するプランで使える環境の保護ルールは？",
        "choices": [
          "ジョブのタイムアウト",
          "成果物の保存期間",
          "ワークフロー名の指定",
          "待機タイマー"
        ],
        "correct": 3,
        "reasons": [
          "実行時間の上限であり開始前の待機ではありません。",
          "実行後のファイルの保管期間です。",
          "表示名だけでは実行開始を遅らせません。",
          "環境を参照するジョブがトリガーされてから一定時間待たせます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments"
      },
      {
        "number": 78,
        "category": "利用状況の監視と最適化",
        "prompt": "リポジトリで複数のワークフローが毎日動きます。昨日のmainブランチで失敗したテストだけを探したい。Actions画面での効率的な絞り方は？",
        "choices": [
          "最新の成功した実行だけを見る",
          "組織全体の月次請求額だけを見る",
          "テストのワークフローを選び、ブランチと実行結果で絞って日時を確認する",
          "現在のランナー一覧だけを見る"
        ],
        "correct": 2,
        "reasons": [
          "失敗したものが対象外になります。",
          "ブランチ別の成否は分かりません。",
          "対象処理、main、失敗の条件から該当する実行を探せます。",
          "昨日のテスト結果は特定できません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/monitor-workflows/viewing-workflow-run-history"
      },
      {
        "number": 79,
        "category": "利用状況の監視と最適化",
        "prompt": "非公開リポジトリで同じ種類の標準GitHubホステッドランナーを使い、各5分のジョブ3本が並列に完了しました。無料枠を差し引く前の各ジョブの実行時間の合計は？",
        "choices": [
          "5分",
          "10分",
          "0分",
          "15分"
        ],
        "correct": 3,
        "reasons": [
          "並列処理の開始から終了までの時間です。",
          "3本のうち2本しか数えていません。",
          "並列にしても個々のジョブは実行されています。",
          "経過時間は約5分でも、3本の実行時間を合計すると15分です。"
        ],
        "reference": "https://docs.github.com/en/billing/concepts/product-billing/github-actions"
      },
      {
        "number": 80,
        "category": "利用状況の監視と最適化",
        "prompt": "GitHubの従量課金製品に新しい月次予算を設定します。月の途中で利用状況を知らせたい一方、予算到達時に利用を自動停止する予定はありません。設定の考え方は？",
        "choices": [
          "予算通知を有効にし、上限到達時の利用停止は選択しない",
          "利用停止だけを有効にする",
          "月末に請求書だけを確認する",
          "リポジトリを別の組織へ移す"
        ],
        "correct": 0,
        "reasons": [
          "通知と利用停止を分けて管理できます。通知だけでは費用の上限にはなりません。",
          "業務を継続したい条件に反します。",
          "月の途中での通知がありません。",
          "予算の通知条件を指定する操作ではありません。"
        ],
        "reference": "https://docs.github.com/en/billing/how-tos/set-up-budgets"
      },
      {
        "number": 81,
        "category": "Enterprise環境の管理",
        "prompt": "提供が終了した社内ツールの履歴は同じ場所で参照できるように残し、リポジトリ全体を読み取り専用にしたい。管理者が選ぶ操作は？",
        "choices": [
          "既定ブランチを変更する",
          "リポジトリをアーカイブする",
          "Issuesだけ無効にする",
          "リポジトリの説明に保守終了と書く"
        ],
        "correct": 1,
        "reasons": [
          "最初に開くブランチが変わるだけです。",
          "アーカイブすると履歴を残して読み取り専用にできます。変更を再開するにはアーカイブを解除します。",
          "コードの変更までは止まりません。",
          "利用者には伝わりますが書き込みを制限する機能はありません。"
        ],
        "reference": "https://docs.github.com/en/repositories/archiving-a-github-repository/archiving-repositories"
      },
      {
        "number": 82,
        "category": "ユーザーとチームの管理",
        "prompt": "組織所有者の権限を渡さず、社内の安全管理チームに組織全体のセキュリティ警告を管理してもらう。適切な組織ロールは？",
        "choices": [
          "Billing manager",
          "GitHub App manager",
          "Team maintainer",
          "Security manager"
        ],
        "correct": 3,
        "reasons": [
          "請求設定を扱う役割です。",
          "アプリ登録の管理を委任します。",
          "特定チームの管理が中心です。",
          "チームに組織全体のセキュリティ管理を委任できます。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/roles-in-an-organization"
      },
      {
        "number": 83,
        "category": "ユーザーとチームの管理",
        "prompt": "組織所有のGitHub Appの登録設定だけを担当者に委任したい。組織全体の管理権限は不要です。選ぶ役割は？",
        "choices": [
          "GitHub App manager",
          "Organization owner",
          "Billing manager",
          "リポジトリのAdmin"
        ],
        "correct": 0,
        "reasons": [
          "組織所有のアプリ登録を管理できます。",
          "登録以外にも広い権限が付きます。",
          "支払いや請求の担当です。",
          "個別リポジトリの管理権限であり、組織のアプリ登録権限ではありません。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/roles-in-an-organization"
      },
      {
        "number": 84,
        "category": "Enterprise環境の管理",
        "prompt": "チーム宛てのレビューを自動で割り振る。未処理件数を考慮せず、最後に依頼を受けてから最も時間がたった人を優先する方式は？",
        "choices": [
          "Load balance",
          "CODEOWNERS",
          "Round robin",
          "必須承認数"
        ],
        "correct": 2,
        "reasons": [
          "最近の依頼数や未処理件数も考慮します。",
          "ファイルに応じて担当を指定する仕組みです。",
          "前回の依頼が最も古い人から順に割り当てます。",
          "必要な人数を決める条件です。"
        ],
        "reference": "https://docs.github.com/en/organizations/organizing-members-into-teams/managing-code-review-settings-for-your-team"
      },
      {
        "number": 85,
        "category": "Enterprise環境の管理",
        "prompt": "繁忙期にレビューが特定の担当者へ集中した。チームの自動割り当てで、最近の依頼数と未処理の件数も加味するには？",
        "choices": [
          "Round robin",
          "リマインダー",
          "Load balance",
          "既定ブランチの変更"
        ],
        "correct": 2,
        "reasons": [
          "未処理件数にかかわらず依頼の順番を重視します。",
          "依頼済みの作業を知らせる機能です。",
          "最近の実績と残っているレビューを考慮して配分します。",
          "担当の負荷配分には影響しません。"
        ],
        "reference": "https://docs.github.com/en/organizations/organizing-members-into-teams/managing-code-review-settings-for-your-team"
      },
      {
        "number": 86,
        "category": "安全な開発とコンプライアンス",
        "prompt": "同じブランチに、承認1件を求める組織のルールセットと、承認2件を求めるリポジトリのルールセットが有効です。他に条件がない場合、必要な最少承認数は？",
        "choices": [
          "2件",
          "1件",
          "3件",
          "0件"
        ],
        "correct": 0,
        "reasons": [
          "同じ種類の制約はより厳しい条件を満たせば両方に適合します。",
          "リポジトリ側の条件を満たしません。",
          "同じ承認を両条件に数えられるので単純加算しません。",
          "重複してもルールは無効になりません。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets"
      },
      {
        "number": 87,
        "category": "安全な開発とコンプライアンス",
        "prompt": "対象ブランチに署名を求めるルールセットと、テスト成功を求める別のルールセットが有効。署名済みでテストは失敗中です。通常のマージ判断は？",
        "choices": [
          "署名だけでよい",
          "テスト成功も必要",
          "作成日の新しい方だけで判定",
          "名前順で最初の条件を適用"
        ],
        "correct": 1,
        "reasons": [
          "署名ではテスト結果を代替できません。",
          "異なる制約は重ねて適用されます。",
          "新旧による優先順位はありません。",
          "表示名は適用順を決めません。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets"
      },
      {
        "number": 88,
        "category": "安全な開発とコンプライアンス",
        "prompt": "保護ブランチで、マージ前に最新のベースブランチを取り込んだ状態でのチェック成功を求めたい。どの設定が合う？",
        "choices": [
          "緩い設定の必須チェック",
          "会話の解決",
          "署名の必須化",
          "必須ステータスチェックの厳格な設定"
        ],
        "correct": 3,
        "reasons": [
          "ベースの更新ごとに追随する必要はありません。",
          "コメントの未解決状態を扱います。",
          "コミットの署名を確認する条件です。",
          "最新のベースに追随した状態での合格を求めます。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"
      },
      {
        "number": 89,
        "category": "安全な開発とコンプライアンス",
        "prompt": "多数のPRが並び、先行PRの取り込み後に後続との組み合わせでテストが失敗する。順番を管理し、先行変更を含めた検査を自動化する機能は？",
        "choices": [
          "マージキュー",
          "自動割り当て",
          "線形履歴",
          "ブランチの自動削除"
        ],
        "correct": 0,
        "reasons": [
          "最新の取り込み先と先行する変更を合わせて確認します。",
          "レビュー担当を選ぶ機能です。",
          "履歴の形を制限しても組み合わせの検査にはなりません。",
          "マージ後の整理に使います。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"
      },
      {
        "number": 90,
        "category": "安全な開発とコンプライアンス",
        "prompt": "保護された既定ブランチを保守期間だけ全員に対して読み取り専用にしたい。別ブランチでの作業は続ける。適切な設定は？",
        "choices": [
          "リポジトリをアーカイブ",
          "対象ブランチのロック",
          "PRの承認を必須化",
          "既定ブランチを改名"
        ],
        "correct": 1,
        "reasons": [
          "別ブランチも読み取り専用になります。",
          "対象のブランチへの更新を止めます。",
          "承認を満たす更新は可能です。",
          "書き込みを止める設定ではありません。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"
      },
      {
        "number": 91,
        "category": "安全な開発とコンプライアンス",
        "prompt": "必須チェックにしたいテストが別のワークフローのジョブと同名で、結果を区別しにくい。管理基準として適切なのは？",
        "choices": [
          "ステップの説明だけ変える",
          "両方の実行時刻をずらす",
          "保存期間を短くする",
          "ワークフローをまたいでジョブ名を一意にする"
        ],
        "correct": 3,
        "reasons": [
          "ジョブの名前は重複したままです。",
          "別の時刻でも同じ名前が残ります。",
          "ログの保持期間はチェックの識別には使えません。",
          "同名のチェックによる判定の曖昧さを防げます。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"
      },
      {
        "number": 92,
        "category": "GitHub Actionsの管理",
        "prompt": "本番環境の必須レビュアーとして3人を登録した。標準の環境承認だけを使い、全員が承認可能な場合、承認条件を満たす最少人数は？",
        "choices": [
          "2人",
          "3人",
          "1人",
          "0人"
        ],
        "correct": 2,
        "reasons": [
          "過半数による投票ではありません。",
          "全員の承認を求める設定ではありません。",
          "登録された候補のうち1人の承認でこの条件を満たします。",
          "候補を指定しても自動承認にはなりません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments"
      },
      {
        "number": 93,
        "category": "GitHub Actionsの管理",
        "prompt": "配布の実行者も本番環境のレビュアーです。開始した本人とは別の人が承認する運用を徹底する設定は？",
        "choices": [
          "待機時間を延ばす",
          "実行名を記録する",
          "候補を2人に増やすだけ",
          "環境で自己レビューを禁止する"
        ],
        "correct": 3,
        "reasons": [
          "時間を空けても承認者の条件は変わりません。",
          "追跡はできますが承認者は制限されません。",
          "候補に実行者が残れば本人が承認できる場合があります。",
          "実行を開始した人による承認を防ぎます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments"
      },
      {
        "number": 94,
        "category": "GitHub Actionsの管理",
        "prompt": "社内の変更管理サービスが配布可能と判定するまで、GitHub Actionsの本番ジョブを待たせたい。対応プランで外部の判定を直接組み込む機能は？",
        "choices": [
          "固定の待機タイマー",
          "ステータスバッジ",
          "GitHub Appsを使うカスタムデプロイ保護ルール",
          "ランナーのラベル"
        ],
        "correct": 2,
        "reasons": [
          "判定の変化には連動しません。",
          "状態を表示しますが配布を制御しません。",
          "外部サービスの判定を環境の開始条件にできます。",
          "実行場所を選ぶ条件です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments"
      },
      {
        "number": 95,
        "category": "GitHub Actionsの管理",
        "prompt": "必須レビューのある環境に配布用シークレットを登録済み。承認待ちのジョブがこの値を使えるのはいつ？",
        "choices": [
          "PRを作った時点",
          "承認など環境の保護条件を満たしてジョブが始まった後",
          "ワークフローの起動直後に全ジョブで使える",
          "ジョブが終了してからだけ"
        ],
        "correct": 1,
        "reasons": [
          "PRの作成は環境の承認ではありません。",
          "環境のシークレットは保護条件が満たされてから利用できます。",
          "対象環境を参照しないジョブには共有されません。",
          "配布処理の実行中に利用する値です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments"
      },
      {
        "number": 96,
        "category": "GitHub Actionsの管理",
        "prompt": "必須レビュアーに監査担当者を指定する。リポジトリへのアクセスに関して必要な最低条件は？",
        "choices": [
          "Read以上",
          "アクセス不要",
          "Write以上が必須",
          "Adminが必須"
        ],
        "correct": 0,
        "reasons": [
          "対象リポジトリを少なくとも読み取れる必要があります。",
          "名前を指定するだけでは要件を満たしません。",
          "レビューのためだけに変更権限を与える必要はありません。",
          "設定を管理する人と承認する人は分けられます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments"
      },
      {
        "number": 97,
        "category": "利用状況の監視と最適化",
        "prompt": "同じ利用者が何度も資料を開く。リポジトリのTrafficで、閲覧の延べ回数と区別して訪問の広がりを見る指標は？",
        "choices": [
          "総閲覧数",
          "クローン数",
          "ユニーク訪問者数",
          "未解決Issue数"
        ],
        "correct": 2,
        "reasons": [
          "同じ人の複数回の閲覧も含みます。",
          "リポジトリの取得回数です。",
          "繰り返しの閲覧と訪問者の広がりを分けて考えられます。",
          "残っている課題の数です。"
        ],
        "reference": "https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository"
      },
      {
        "number": 98,
        "category": "利用状況の監視と最適化",
        "prompt": "研修で初日は各自がリポジトリを完全にクローンし、翌日は更新分をfetchした。Trafficのクローン集計に含まれる操作は？",
        "choices": [
          "翌日のfetchだけ",
          "初日の完全なクローンだけ",
          "両日の操作",
          "どちらも対象外"
        ],
        "correct": 1,
        "reasons": [
          "差分の取得は対象外です。",
          "完全なクローンが対象でfetchは含みません。",
          "ローカルにデータを取得する操作すべてを数えるわけではありません。",
          "初日の完全なクローンは集計対象です。"
        ],
        "reference": "https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository"
      },
      {
        "number": 99,
        "category": "利用状況の監視と最適化",
        "prompt": "外部の技術ブログから利用者が来ているかをリポジトリのTrafficで調べたい。どの欄を開く？",
        "choices": [
          "Referring sites",
          "Popular content",
          "Clones",
          "Contributors"
        ],
        "correct": 0,
        "reasons": [
          "外部の参照元サイトを確認できます。",
          "よく閲覧されたリポジトリ内のページです。",
          "完全なクローンを集計します。",
          "コードに貢献した人の情報です。"
        ],
        "reference": "https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository"
      },
      {
        "number": 100,
        "category": "利用状況の監視と最適化",
        "prompt": "リポジトリへの訪問数は増えた。入門資料と移行ガイドのどちらのページがよく読まれているかをTrafficで調べるには？",
        "choices": [
          "Referring sites",
          "Unique cloners",
          "コミット数",
          "Popular content"
        ],
        "correct": 3,
        "reasons": [
          "訪問元の比較に使います。",
          "取得した利用者の指標で個別ページを区別しません。",
          "更新頻度と読まれた回数は別の指標です。",
          "ページごとに閲覧数やユニーク訪問者数を確認できます。"
        ],
        "reference": "https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository"
      }
    ]
  }
};
