window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "GitHubでの共同作業",
        "prompt": "申請画面の修正は途中です。変更箇所をチームに見せたい一方、正式レビューはまだ依頼せず、準備が整うまでマージもできない状態にします。どの機能を使いますか？",
        "choices": [
          "通常のプルリクエストに「作業中」と書く",
          "ドラフトのプルリクエストを作る",
          "リリースを公開する",
          "ブランチ名に「作業中」と付ける"
        ],
        "correct": 1,
        "reasons": [
          "説明文だけではマージを制限できません。",
          "差分を共有でき、ドラフトのままではマージできません。コードオーナーへの自動レビュー依頼も保留されます。",
          "配布するバージョンを案内する機能です。",
          "ブランチの命名だけではマージを制限できません。"
        ],
        "reference": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests"
      },
      {
        "number": 2,
        "category": "GitHubでの共同作業",
        "prompt": "予約カレンダーで祝日が平日と表示されました。修正コードはまだありません。症状と期待する表示を記録し、担当者を決めて解決まで追跡するには？",
        "choices": [
          "タグを作る",
          "リポジトリをフォークする",
          "リリースノートを書く",
          "Issueを作成して担当者を割り当てる"
        ],
        "correct": 3,
        "reasons": [
          "タグは特定のコミットに目印を付けます。",
          "別の開発用コピーを作っても不具合の担当や対応状況は記録されません。",
          "リリースの変更内容を知らせるための文書です。",
          "コードの変更前から課題を記録し、担当や解決状況を管理できます。"
        ],
        "reference": "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue"
      },
      {
        "number": 3,
        "category": "GitとGitHubの基礎",
        "prompt": "新しいPCでチームの既存リポジトリを使います。過去のコミットも手元で調べられるよう、初めて履歴ごと取得する操作は？",
        "choices": [
          "ZIPで最新版を保存",
          "git status",
          "git clone",
          "git init"
        ],
        "correct": 2,
        "reasons": [
          "ある時点のファイルだけで、Gitの履歴は含まれません。",
          "手元の変更状況を表示する操作です。",
          "通常のクローンではファイルと変更履歴を手元に取得できます。",
          "新しいリポジトリを初期化してもチームの履歴は届きません。"
        ],
        "reference": "https://docs.github.com/en/get-started/using-git/about-git"
      },
      {
        "number": 4,
        "category": "GitとGitHubの基礎",
        "prompt": "説明書と画面の配色を編集しました。まだ何もステージしていません。次のコミットには説明書だけを含めたい。最初に何をしますか？",
        "choices": [
          "説明書だけをgit addする",
          "両方をgit addする",
          "git pushする",
          "git logを表示する"
        ],
        "correct": 0,
        "reasons": [
          "指定した変更だけを次の記録候補にできます。",
          "配色の変更まで記録候補になります。",
          "記録済みのコミットをリモートに送る操作です。",
          "履歴を見ても次の記録対象は変わりません。"
        ],
        "reference": "https://docs.github.com/en/get-started/using-git/about-git"
      },
      {
        "number": 5,
        "category": "GitとGitHubの基礎",
        "prompt": "変更はステージ済みです。移動中でネットが使えませんが、作業の区切りを説明文付きで手元の履歴に残したい。どの操作を行いますか？",
        "choices": [
          "git push",
          "git fetch",
          "git status",
          "git commit"
        ],
        "correct": 3,
        "reasons": [
          "リモートに既存のコミットを送る操作です。",
          "リモートから更新情報を取得します。",
          "状態を表示するだけで履歴は増えません。",
          "Gitはローカルに履歴を持つため、手元でコミットできます。"
        ],
        "reference": "https://docs.github.com/en/get-started/using-git/about-git"
      },
      {
        "number": 6,
        "category": "GitとGitHubの基礎",
        "prompt": "自分の作業ブランチで修正をコミットしました。GitHubにある同じブランチを更新し、同僚にも変更を見せる操作は？",
        "choices": [
          "git diff",
          "git push",
          "git pull",
          "git add"
        ],
        "correct": 1,
        "reasons": [
          "差分を表示しても共有先は更新されません。",
          "手元のコミットをリモート側へ送ります。",
          "リモートの変更を手元に取り込む方向です。",
          "次のコミットに含める変更を選びます。"
        ],
        "reference": "https://docs.github.com/en/get-started/using-git/about-git"
      },
      {
        "number": 7,
        "category": "GitとGitHubの基礎",
        "prompt": "Issueの説明に「原稿を確認」という未完了のチェック項目を一つ作ります。GitHubのMarkdownでどの書き方を使いますか？",
        "choices": [
          "- [ ] 原稿を確認",
          "- [x] 原稿を確認",
          "- 原稿を確認",
          "## 原稿を確認"
        ],
        "correct": 0,
        "reasons": [
          "角括弧の中に空白を置くと未完了のチェック項目です。",
          "この記法は完了済みです。",
          "通常の箇条書きです。",
          "見出しを表す記法です。"
        ],
        "reference": "https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/about-tasklists"
      },
      {
        "number": 8,
        "category": "GitとGitHubの基礎",
        "prompt": "手元のPCにあるGitリポジトリを、ターミナルのコマンドを入力せずに操作したい。変更ファイルを選んでコミットやプッシュができるGitHub公式のデスクトップアプリは？",
        "choices": [
          "GitHub Actions",
          "GitHub Pages",
          "GitHub Desktop",
          "GitHub Mobile"
        ],
        "correct": 2,
        "reasons": [
          "ワークフローを自動実行する機能です。",
          "静的なWebサイトを公開する機能です。",
          "PCの画面上で変更を確認し、Gitの操作ができます。",
          "スマホ向けで、PCのローカルリポジトリは操作しません。"
        ],
        "reference": "https://docs.github.com/en/desktop/overview/about-github-desktop"
      },
      {
        "number": 9,
        "category": "リポジトリの活用",
        "prompt": "初めてリポジトリを訪れた人に、何を作るプロジェクトか、どう使い始めるかをトップ画面で案内します。最適なファイルは？",
        "choices": [
          "SECURITY.md",
          "README.md",
          "LICENSE",
          "CODEOWNERS"
        ],
        "correct": 1,
        "reasons": [
          "セキュリティ上の問題の報告方法などを案内します。",
          "概要や使い方をまとめるとリポジトリ上で表示されます。",
          "利用や再配布に関する条件を示します。",
          "ファイルごとのレビュー担当を指定します。"
        ],
        "reference": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
      },
      {
        "number": 10,
        "category": "リポジトリの活用",
        "prompt": "研修のたびに、同じフォルダー構成とひな形ファイルを配ります。元の変更履歴やフォーク関係を引き継がず、受講者ごとに独立したリポジトリを作る機能は？",
        "choices": [
          "フォーク",
          "同じリポジトリの新規ブランチ",
          "タグ",
          "テンプレートリポジトリ"
        ],
        "correct": 3,
        "reasons": [
          "元のリポジトリとの関係を維持します。",
          "同じリポジトリ内で開発を分ける仕組みです。",
          "既存の履歴のある時点を示します。",
          "ひな形の構成を使い、新しい履歴で始められます。"
        ],
        "reference": "https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository"
      },
      {
        "number": 11,
        "category": "リポジトリの活用",
        "prompt": "文書フォルダーを変更する通常のプルリクエストでは、書き込み権限を持つ文書チームに自動でレビューを依頼したい。対象パスとチームをどこに定義しますか？",
        "choices": [
          "README.md",
          ".gitignore",
          "CODEOWNERS",
          "CONTRIBUTING.md"
        ],
        "correct": 2,
        "reasons": [
          "プロジェクトの概要を伝える文書です。",
          "追跡対象外にするファイルのパターンを指定します。",
          "対象ファイルと担当者を対応付けます。レビュー必須化は別の設定です。",
          "貢献手順を説明しても自動依頼にはなりません。"
        ],
        "reference": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners"
      },
      {
        "number": 12,
        "category": "GitHubでの共同作業",
        "prompt": "プルリクエストを読み、全体としては判断を保留し、用語の確認だけを伝えたい。承認も修正要求もしないレビューの送信方法は？",
        "choices": [
          "Comment",
          "Approve",
          "Request changes",
          "Merge pull request"
        ],
        "correct": 0,
        "reasons": [
          "意見や質問だけを送れます。",
          "変更を承認する意思表示です。",
          "取り込む前に修正を求める判断です。",
          "レビューの送信ではなく変更を取り込む操作です。"
        ],
        "reference": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews"
      },
      {
        "number": 13,
        "category": "開発環境と自動化",
        "prompt": "プルリクエストが作られるたびにテストを実行し、結果を共有したい。リポジトリ内のワークフローで自動化する機能は？",
        "choices": [
          "GitHub Sponsors",
          "GitHub Projects",
          "GitHub Discussions",
          "GitHub Actions"
        ],
        "correct": 3,
        "reasons": [
          "活動を金銭的に支援する仕組みです。",
          "作業項目と進み具合を管理します。",
          "質問や意見交換を行う場です。",
          "イベントをきっかけにテストなどのジョブを実行できます。"
        ],
        "reference": "https://docs.github.com/en/actions/get-started/understand-github-actions"
      },
      {
        "number": 14,
        "category": "開発環境と自動化",
        "prompt": "借りたPCのブラウザーでコードを書き、ターミナルからテストも実行します。手元に開発ツールを入れず、クラウドの開発環境を使うには？",
        "choices": [
          "リポジトリのファイル表示画面",
          "GitHub Codespaces",
          "github.devのWebエディターだけ",
          "GitHub Pages"
        ],
        "correct": 1,
        "reasons": [
          "ファイルを閲覧するだけではテストを実行できません。",
          "クラウド側の計算環境でコマンドも実行できます。",
          "軽い編集はできますが、実行用の計算環境は付きません。",
          "静的サイトの公開用です。"
        ],
        "reference": "https://docs.github.com/en/codespaces/overview"
      },
      {
        "number": 15,
        "category": "開発環境と自動化",
        "prompt": "関数を書いている途中で、エディター上に続きのコード案をAIで表示し、内容を確かめてから採用したい。何を使いますか？",
        "choices": [
          "GitHub Copilotのインライン候補",
          "GitHub Actionsの実行ログ",
          "GitHub Projectsのビュー",
          "GitHubの差分表示"
        ],
        "correct": 0,
        "reasons": [
          "編集中の文脈に応じた候補を確認して採用できます。",
          "実行した処理の記録を確認する機能です。",
          "作業項目の並べ方を設定します。",
          "変更前後を比べる機能です。"
        ],
        "reference": "https://docs.github.com/en/copilot/get-started/what-is-github-copilot"
      },
      {
        "number": 16,
        "category": "プロジェクト管理",
        "prompt": "GitHub Projectsで「未着手」「進行中」「完了」を列にし、カードを左右に動かして状態を更新したい。適したレイアウトは？",
        "choices": [
          "ロードマップ",
          "リポジトリのファイルツリー",
          "ボード",
          "テーブル"
        ],
        "correct": 2,
        "reasons": [
          "日程を時間軸に沿って見せる形式です。",
          "ファイルの構造を表示する場所です。",
          "ステータスごとの列にカードを配置できます。",
          "項目と属性を行と列で編集する形式です。"
        ],
        "reference": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects"
      },
      {
        "number": 17,
        "category": "プロジェクト管理",
        "prompt": "同じリポジトリで来月の第2版に含めるIssueとプルリクエストをまとめ、期限と完了割合を確認したい。何を設定しますか？",
        "choices": [
          "担当者",
          "保存済み返信",
          "ブランチ名",
          "マイルストーン"
        ],
        "correct": 3,
        "reasons": [
          "作業の責任者を表します。",
          "よく使う返答を再利用する機能です。",
          "変更の系列を区別しても完了割合は集計されません。",
          "一つの目標に複数の項目をまとめ、期限と進捗を追えます。"
        ],
        "reference": "https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones"
      },
      {
        "number": 18,
        "category": "プライバシー・セキュリティ・管理",
        "prompt": "GitHubへのパスワードでのサインインに、認証アプリによる確認を追加しました。二要素認証で組み合わせているものは？",
        "choices": [
          "二つのメールアドレス",
          "覚えている情報と手元の端末",
          "二つの異なるパスワード",
          "ユーザー名と公開プロフィール"
        ],
        "correct": 1,
        "reasons": [
          "連絡先の数は認証要素の種類を示しません。",
          "パスワードという知識と、認証アプリを使える端末の所持を確認します。",
          "どちらも知識という同じ種類です。",
          "公開情報では本人の端末所持を確認できません。"
        ],
        "reference": "https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-two-factor-authentication"
      },
      {
        "number": 19,
        "category": "プライバシー・セキュリティ・管理",
        "prompt": "組織のリポジトリで、問い合わせ担当に他の人のIssueの分類や担当者設定を任せます。コードの書き込み権限は不要です。必要な操作ができる最小の標準ロールは？",
        "choices": [
          "Write",
          "Admin",
          "Triage",
          "Read"
        ],
        "correct": 2,
        "reasons": [
          "コードの書き込みまで可能になります。",
          "リポジトリ設定の管理まで含む広い権限です。",
          "コードを書き換える権限を付けずにIssueを整理できます。",
          "他の人のIssueを担当者に割り当てる権限が不足します。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization"
      },
      {
        "number": 20,
        "category": "プライバシー・セキュリティ・管理",
        "prompt": "mainへの取り込みにテスト合格を必須とします。Actionsでテストは実行済みですが、失敗したままのマージを防ぐためにブランチ保護で追加する条件は？",
        "choices": [
          "対象のステータスチェックを必須にする",
          "レビュー担当者を指定するだけ",
          "コミットに署名を求めるだけ",
          "履歴を直線に保つだけ"
        ],
        "correct": 0,
        "reasons": [
          "指定したテストのチェック結果を取り込み条件にできます。",
          "担当者の指定だけではテスト結果を判定しません。",
          "署名の確認とテスト結果は別です。",
          "履歴の形を制約してもテストの成功は求められません。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"
      },
      {
        "number": 21,
        "category": "GitHubコミュニティ",
        "prompt": "毎日使うオープンソースの開発者がGitHubで支援を受け付けています。継続的に金銭面で応援する機能は？",
        "choices": [
          "Fork",
          "GitHub Sponsors",
          "Star",
          "Watch"
        ],
        "correct": 1,
        "reasons": [
          "開発用のコピーを作る操作です。",
          "支援を受け付ける開発者へ毎月の支援などを行えます。",
          "関心のあるリポジトリを保存できますが送金されません。",
          "更新通知の購読です。"
        ],
        "reference": "https://docs.github.com/en/sponsors/getting-started-with-github-sponsors/about-github-sponsors"
      },
      {
        "number": 22,
        "category": "GitHubコミュニティ",
        "prompt": "気になる開発者が複数の公開プロジェクトで活動しています。その人の公開活動を自分のGitHubのフィードで追うには？",
        "choices": [
          "一つのリポジトリにStarを付ける",
          "特定のIssueを購読する",
          "自分のリポジトリにタグを付ける",
          "その開発者をフォローする"
        ],
        "correct": 3,
        "reasons": [
          "一つのリポジトリを保存する操作です。",
          "通知対象はそのIssueです。",
          "自分の履歴に目印を付ける操作です。",
          "人をフォローするとその人の公開活動がフィードに表示されます。"
        ],
        "reference": "https://docs.github.com/en/get-started/exploring-projects-on-github/following-people"
      }
    ]
  }
};
