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
      },
      {
        "number": 23,
        "category": "プロジェクト管理",
        "prompt": "届いたIssueに、利用環境や発生時刻を尋ねる同じ案内を何度も書いています。毎回内容を確認し、必要な箇所だけ編集して返信したい。何を用意しますか？",
        "choices": [
          "保存済み返信",
          "Issueテンプレート",
          "ラベル",
          "マイルストーン"
        ],
        "correct": 0,
        "reasons": [
          "返信欄で定型文を呼び出して再利用できます。",
          "新しくIssueを作る人向けのひな形です。",
          "課題を分類できますが返信文は作れません。",
          "期限や進捗をまとめる機能です。"
        ],
        "reference": "https://docs.github.com/en/get-started/writing-on-github/working-with-saved-replies/about-saved-replies"
      },
      {
        "number": 24,
        "category": "プロジェクト管理",
        "prompt": "GitHub Projectsで、今日の未完了件数だけでなく、過去数週間に完了した項目数がどう変化したかをグラフで振り返ります。何を使いますか？",
        "choices": [
          "ボードの列の並べ替え",
          "現在の担当者別の円グラフ",
          "Insightsの履歴グラフ",
          "リポジトリのスター数"
        ],
        "correct": 2,
        "reasons": [
          "並べ替えても過去の状態は分かりません。",
          "今の内訳は分かりますが時間の変化は分かりません。",
          "プロジェクトの項目を基に時間経過に伴う変化を可視化できます。",
          "関心の指標であり、作業の完了件数ではありません。"
        ],
        "reference": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/viewing-insights-from-your-project/about-insights-for-projects"
      },
      {
        "number": 25,
        "category": "GitとGitHubの基礎",
        "prompt": "画像を追加し、説明書も編集しました。どのファイルが未追跡で、どの変更がコミットの準備済みかを一覧で確認するには？",
        "choices": [
          "git clone",
          "git status",
          "git commit",
          "git push"
        ],
        "correct": 1,
        "reasons": [
          "リポジトリを手元に複製します。",
          "未追跡、変更済み、ステージ済みの状態を確認できます。",
          "準備した変更を履歴に記録します。",
          "コミットをリモートに送ります。"
        ],
        "reference": "https://docs.github.com/en/get-started/using-git/about-git"
      },
      {
        "number": 26,
        "category": "GitとGitHubの基礎",
        "prompt": "リモートのmainに同僚の修正が入りました。手元のmainはそのブランチを追跡しており、独自の変更はありません。取得から手元のmainへの反映まで一度に行うには？",
        "choices": [
          "git fetchだけ",
          "git push",
          "git add",
          "git pull"
        ],
        "correct": 3,
        "reasons": [
          "更新は取得しますが、作業中のmainには統合しません。",
          "手元からリモートへ送る方向です。",
          "次に記録する変更を選ぶ操作です。",
          "リモートの更新を取得して今のブランチに取り込みます。"
        ],
        "reference": "https://docs.github.com/en/get-started/using-git/about-git"
      },
      {
        "number": 27,
        "category": "GitとGitHubの基礎",
        "prompt": "オフラインで作業中です。手元にあるブランチの一覧と、現在選んでいるブランチを確認します。引数なしで使うコマンドは？",
        "choices": [
          "git branch",
          "git diff",
          "git log",
          "git init"
        ],
        "correct": 0,
        "reasons": [
          "ローカルブランチが並び、通常は現在のブランチに印が付きます。",
          "変更部分の比較に使います。",
          "コミット履歴を表示します。",
          "リポジトリを初期化します。"
        ],
        "reference": "https://docs.github.com/en/get-started/using-git/about-git"
      },
      {
        "number": 28,
        "category": "GitとGitHubの基礎",
        "prompt": "料金表の修正と採用ページの改装を別々にレビューし、料金表だけ先に公開したい。GitHub Flowで作業を始めるときの分け方は？",
        "choices": [
          "同じPR内でファイル名だけ分ける",
          "両方ともmainへ直接コミットする",
          "最新のmainから変更ごとに別ブランチを作る",
          "同じブランチに両方をコミットして一つのPRにまとめる"
        ],
        "correct": 2,
        "reasons": [
          "ファイルを分けてもPRの取り込み単位は変わりません。",
          "取り込む前にPRで審査する機会がありません。",
          "独立したブランチなら片方ずつレビューし、取り込めます。",
          "一つのPRに両方の変更が含まれます。"
        ],
        "reference": "https://docs.github.com/en/get-started/using-github/github-flow"
      },
      {
        "number": 29,
        "category": "GitとGitHubの基礎",
        "prompt": "サークルで複数のリポジトリを共同所有します。代表者が交代しても各自のアカウントで参加し、団体として権限を管理したい。何を作りますか？",
        "choices": [
          "各自のプロフィール用README",
          "Organization",
          "代表者個人のリポジトリを一つ追加",
          "全員共用の個人アカウント"
        ],
        "correct": 1,
        "reasons": [
          "自己紹介用で、団体の所有権は設定できません。",
          "団体でリポジトリを所有し、個別にメンバーを管理できます。",
          "所有者は代表者個人のままです。",
          "共有ログインでは操作した個人を区別できません。"
        ],
        "reference": "https://docs.github.com/en/get-started/learning-about-github/types-of-github-accounts"
      },
      {
        "number": 30,
        "category": "GitとGitHubの基礎",
        "prompt": "Issueで「README.md」というファイル名を文中に短いコードとして表示したい。文字列の前後に置く記号は？",
        "choices": [
          "アスタリスクを二つずつ",
          "チルダを二つずつ",
          "アスタリスクを一つずつ",
          "バッククォートを一つずつ"
        ],
        "correct": 3,
        "reasons": [
          "太字になります。",
          "取り消し線になります。",
          "斜体になります。",
          "インラインコードとして表示します。"
        ],
        "reference": "https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax"
      },
      {
        "number": 31,
        "category": "リポジトリの活用",
        "prompt": "外部から修正を送る人向けに、事前テストやPRの書き方を案内します。GitHubでIssueやPRを開く際に貢献ガイドとしてリンクされるファイルは？",
        "choices": [
          "LICENSE",
          "CHANGELOG.md",
          "CONTRIBUTING.md",
          "CODEOWNERS"
        ],
        "correct": 2,
        "reasons": [
          "利用や配布の条件を示します。",
          "主に変更履歴をまとめます。",
          "変更を提案するときの手順をまとめる専用ファイルです。",
          "パスごとのレビュー担当を指定します。"
        ],
        "reference": "https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors"
      },
      {
        "number": 32,
        "category": "リポジトリの活用",
        "prompt": "作成済みの小さなPNGをブラウザーからリポジトリに追加します。対象ブランチには書き込み可能です。画像をファイルとして履歴に残せる操作は？",
        "choices": [
          "Add fileからUpload filesを選んでコミットする",
          "Issueのコメントに画像を貼る",
          "リリースの添付ファイルにする",
          "画像の場所をPRの説明に書く"
        ],
        "correct": 0,
        "reasons": [
          "指定したブランチに画像ファイルが追加されます。",
          "添付はコメントに付き、作業ツリーには入りません。",
          "配布用の添付とソースの履歴は別です。",
          "場所を書くだけではファイルが追加されません。"
        ],
        "reference": "https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository"
      },
      {
        "number": 33,
        "category": "リポジトリの活用",
        "prompt": "公開したサンプルにどこから人が来たか、リポジトリの閲覧数やクローン数と一緒に調べます。書き込み権限がある場合、Insightsのどこを開きますか？",
        "choices": [
          "Forks",
          "Traffic",
          "Contributors",
          "Commits"
        ],
        "correct": 1,
        "reasons": [
          "派生リポジトリと手元へのクローンは異なります。",
          "参照元や訪問者、クローンの統計を確認できます。",
          "コードに貢献した人の活動を見る項目です。",
          "コミットの推移は閲覧数を示しません。"
        ],
        "reference": "https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository"
      },
      {
        "number": 34,
        "category": "GitHubでの共同作業",
        "prompt": "同じリポジトリのIssue #28を修正しました。既定ブランチへのPRがマージされたとき、自動でこのIssueを閉じるにはPRの説明にどう書きますか？",
        "choices": [
          "関連項目 #28",
          "確認待ち #28",
          "参考 #28",
          "Closes #28"
        ],
        "correct": 3,
        "reasons": [
          "番号への参照はできますが、終了の指定はありません。",
          "確認待ちは自動終了のキーワードではありません。",
          "参照として扱われ、閉じる指示にはなりません。",
          "対応するキーワードと番号で関連付けると、既定ブランチへのマージ時に閉じます。"
        ],
        "reference": "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue"
      },
      {
        "number": 35,
        "category": "GitHubでの共同作業",
        "prompt": "まだ実装するか決まっていない機能について利用者にアイデアを募ります。作業として登録する前に、公開の場で意見交換するのに適した機能は？",
        "choices": [
          "GitHub Discussions",
          "プルリクエストの差分レビュー",
          "Actionsの実行履歴",
          "リリースのタグ"
        ],
        "correct": 0,
        "reasons": [
          "提案や質問を話し合い、具体化してから作業に移せます。",
          "比較するコード変更がまだありません。",
          "自動処理の結果を調べる場所です。",
          "履歴の特定の時点を示す目印です。"
        ],
        "reference": "https://docs.github.com/en/discussions/collaborating-with-your-community-using-discussions/about-discussions"
      },
      {
        "number": 36,
        "category": "GitHubでの共同作業",
        "prompt": "HTMLとCSSで作った使い方ガイドを、ソースコードの一覧ではなく通常のWebページとして配布します。サーバー側の処理は不要です。適した機能は？",
        "choices": [
          "GitHub Desktop",
          "GitHub Sponsors",
          "GitHub Pages",
          "GitHub Projects"
        ],
        "correct": 2,
        "reasons": [
          "PC上でGitを操作するアプリです。",
          "開発者への支援に使います。",
          "リポジトリの静的ファイルをWebサイトとして公開できます。",
          "課題や進捗の管理に使います。"
        ],
        "reference": "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages"
      },
      {
        "number": 37,
        "category": "開発環境と自動化",
        "prompt": "GitHub Actionsでテストが失敗しました。ログを見ると、同じジョブ内で依存関係の準備までは成功しています。次に、ジョブ内でどの単位の失敗を確認しますか？",
        "choices": [
          "イベント",
          "リポジトリ",
          "ブランチ",
          "ステップ"
        ],
        "correct": 3,
        "reasons": [
          "ワークフロー開始のきっかけです。",
          "コードなどを管理する場所です。",
          "開発履歴の分岐であり、実行手順ではありません。",
          "コマンドやアクションを実行する個々の手順で、ジョブ内に並びます。"
        ],
        "reference": "https://docs.github.com/en/actions/get-started/understand-github-actions"
      },
      {
        "number": 38,
        "category": "開発環境と自動化",
        "prompt": "新しいCodespaceを作るたびにチーム共通の開発ツールや拡張機能を用意します。環境設定をリポジトリで共有するファイルは？",
        "choices": [
          "CONTRIBUTING.md",
          ".devcontainer/devcontainer.json",
          ".gitignore",
          "CODEOWNERS"
        ],
        "correct": 1,
        "reasons": [
          "セットアップの説明は書けても、記載だけでは自動構成されません。",
          "開発コンテナーの構成やカスタマイズを定義できます。",
          "Gitで追跡しない対象を決めます。",
          "レビュー担当者を割り当てます。"
        ],
        "reference": "https://docs.github.com/en/codespaces/setting-up-your-project-for-codespaces/introduction-to-dev-containers"
      },
      {
        "number": 39,
        "category": "プライバシー・セキュリティ・管理",
        "prompt": "同じ組織のデザイン担当者全員に複数のリポジトリで同じアクセス権を付けます。人の異動のたびに各リポジトリを個別に編集せずに済む方法は？",
        "choices": [
          "チームに権限を割り当てメンバーを管理する",
          "個人ごとに各リポジトリへ招待する",
          "担当者をIssueに割り当てる",
          "担当者名をREADMEに並べる"
        ],
        "correct": 0,
        "reasons": [
          "所属するチームを通して複数のリポジトリへの権限を管理できます。",
          "異動のたびに個別設定が必要です。",
          "作業担当の指定とリポジトリ権限は別です。",
          "名簿を書いても権限は付与されません。"
        ],
        "reference": "https://docs.github.com/en/organizations/organizing-members-into-teams/about-teams"
      },
      {
        "number": 40,
        "category": "プライバシー・セキュリティ・管理",
        "prompt": "GitHub Enterprise Cloudで、企業内の全組織のメンバーに社内ライブラリを見せたい。一般公開せず、企業メンバーには個別招待なしで読み取りを認める可視性は？",
        "choices": [
          "Privateで個別招待のみ",
          "PublicでREADMEを省略",
          "Internal",
          "Public"
        ],
        "correct": 2,
        "reasons": [
          "招待された人に限ると企業全体に行き渡りません。",
          "説明を消しても公開範囲は変わりません。",
          "企業のメンバーに閲覧を広げつつ一般公開を避けられます。",
          "企業外の人も閲覧できます。"
        ],
        "reference": "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories"
      },
      {
        "number": 41,
        "category": "プライバシー・セキュリティ・管理",
        "prompt": "入退社に合わせて社内のIDプロバイダーからGitHubの業務用アカウントを作成・管理したい。企業がアカウント自体を管理する仕組みは？",
        "choices": [
          "組織のプロフィール",
          "Enterprise Managed Users",
          "個人アカウントの相互フォロー",
          "リポジトリのテンプレート"
        ],
        "correct": 1,
        "reasons": [
          "組織の紹介文を表示する場所です。",
          "企業が外部のIDプロバイダーを通じて管理対象アカウントを用意できます。",
          "フォローは公開活動を追う機能です。",
          "ファイル構成の再利用に使います。"
        ],
        "reference": "https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/understanding-iam-for-enterprises/about-enterprise-managed-users"
      },
      {
        "number": 42,
        "category": "GitHubコミュニティ",
        "prompt": "初めて参加するオープンソースプロジェクトで、保守担当者が初心者向けと示した課題を探します。目印として使われるラベルは？",
        "choices": [
          "duplicate",
          "wontfix",
          "invalid",
          "good first issue"
        ],
        "correct": 3,
        "reasons": [
          "既に同じ課題があることを示します。",
          "対応しない方針を示します。",
          "課題として成立しない場合などに使われます。",
          "初めての貢献に取り組みやすい課題を示します。"
        ],
        "reference": "https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-open-source"
      }
    ]
  }
};
