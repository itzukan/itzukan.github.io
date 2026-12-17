window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "ワークフローの作成と管理",
        "prompt": "GitHub Actionsで作成したテスト報告書のPDFを、実行終了後にレビュー担当者が実行画面からダウンロードできるようにしたい。どこに保存しますか？",
        "choices": [
          "ジョブの出力値",
          "ワークフローの成果物（アーティファクト）",
          "依存関係のキャッシュ",
          "ランナーの一時フォルダーだけ"
        ],
        "correct": 1,
        "reasons": [
          "出力値は後続ジョブに文字列などを渡すためのもので、PDF自体を配布する場所ではありません。",
          "成果物としてアップロードすれば保持期間中、権限のある担当者が実行画面から取得できます。",
          "キャッシュは依存関係などを再利用して処理を速める用途です。",
          "一時フォルダーだけでは実行画面から取得できません。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts"
      },
      {
        "number": 2,
        "category": "ワークフローの作成と管理",
        "prompt": "同じテストを2種類のOSと3種類の言語バージョンの全組み合わせで実行します。マトリックスに追加・除外はなく、同時実行数の上限は2です。失敗や中止がなければテストジョブは合計何件ですか？",
        "choices": [
          "2件",
          "3件",
          "6件",
          "5件"
        ],
        "correct": 2,
        "reasons": [
          "2は同時に動かせる件数の上限です。",
          "言語バージョンごとにOSが2種類あります。",
          "2×3で6件です。同時実行数は一度に動かす件数だけを制限します。",
          "2＋3では各OSで全バージョンを試す組み合わせを数えられません。"
        ],
        "reference": "https://docs.github.com/en/actions/using-jobs/using-a-matrix-for-your-jobs"
      },
      {
        "number": 3,
        "category": "ワークフローの作成と管理",
        "prompt": "テストと文書検査を並行で実行し、両方が成功したときだけ配布用ファイルを作りたい。通常の成功条件のまま、配布ジョブに何を指定しますか？",
        "choices": [
          "ファイルの最後に配布ジョブを書く",
          "三つのジョブの表示名を統一",
          "同じ種類のランナーを指定",
          "needsに両方のジョブを指定"
        ],
        "correct": 3,
        "reasons": [
          "記述順だけではジョブ間の依存関係は生まれません。",
          "表示名は実行順を制御しません。",
          "実行環境が同じでも並行して動くことがあります。",
          "二つの先行ジョブが成功するまで配布ジョブは待ちます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 4,
        "category": "ワークフローの作成と管理",
        "prompt": "担当者がActions画面から対象月を選び、必要なときだけ集計を開始したい。既定ブランチにあるワークフローに、どのイベントを設定しますか？",
        "choices": [
          "入力項目を持つworkflow_dispatch",
          "毎月のschedule",
          "ブランチへのpush",
          "別のワークフローから呼ぶworkflow_call"
        ],
        "correct": 0,
        "reasons": [
          "手動実行時に対象月を入力として受け取れます。",
          "指定時刻に起動するので担当者の操作を待ちません。",
          "変更の送信がきっかけになります。",
          "呼び出し元のワークフローが必要です。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow"
      },
      {
        "number": 5,
        "category": "ワークフローの作成と管理",
        "prompt": "同じブランチに続けて変更が届いたら、古いテストを中止して最新のテストを優先したい。別のブランチのテストは続けます。どの設定が合いますか？",
        "choices": [
          "全テストの制限時間を短くする",
          "ワークフローとブランチごとに同時実行グループを分け、実行中の旧処理を取り消す",
          "全ブランチを同じグループにして旧処理を取り消す",
          "実行ごとに固有のグループを作る"
        ],
        "correct": 1,
        "reasons": [
          "時間切れと更新の到着は連動しません。",
          "同じワークフローの同じブランチだけが競合します。",
          "別ブランチの実行まで取り消す可能性があります。",
          "グループが重ならないため古い実行が残ります。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency"
      },
      {
        "number": 6,
        "category": "実行とトラブルシューティング",
        "prompt": "夜間テストの一つのジョブが失敗した。どのステップで何というエラーが出たかを、再実行せずに確認するには？",
        "choices": [
          "過去30日の実行時間の平均を見る",
          "ワークフローの表示名を見る",
          "該当する実行のジョブを開き、失敗したステップのログを見る",
          "現在のファイル一覧を見る"
        ],
        "correct": 2,
        "reasons": [
          "時間の傾向は分かっても今回のエラー文は読めません。",
          "処理を識別する表示で、実行結果は含まれません。",
          "その実行で各ステップが出力した内容を読めます。",
          "現在のファイルだけでは当時の出力は分かりません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs"
      },
      {
        "number": 7,
        "category": "実行とトラブルシューティング",
        "prompt": "昨日失敗した検査をGitHubの再実行機能でやり直します。同じブランチには今朝、修正が追加されました。再実行イベントの対象コミットは？",
        "choices": [
          "今朝の修正を含む最新コミット",
          "既定ブランチの先頭",
          "最後に成功したコミット",
          "昨日の実行と同じコミット"
        ],
        "correct": 3,
        "reasons": [
          "修正を検査するには修正後のコミットを対象に新しい実行が必要です。",
          "既定ブランチの現在位置に自動で切り替わりません。",
          "過去の成否で対象が決まるわけではありません。",
          "再実行は元のイベントのコミットと参照を引き継ぎます。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs"
      },
      {
        "number": 8,
        "category": "実行とトラブルシューティング",
        "prompt": "複数のリポジトリで、ビルドと検査を別々のジョブとして共通管理したい。利用側から共通の定義を呼び出せる仕組みは？",
        "choices": [
          "再利用可能なワークフロー",
          "作成時にコピーするテンプレート",
          "一つのステップで使う複合アクション",
          "実行ログの共有"
        ],
        "correct": 0,
        "reasons": [
          "複数のジョブを含むワークフローをほかのワークフローから呼べます。",
          "作成後のファイルは独立し、元の変更は自動で反映されません。",
          "複数のステップをまとめられますが、ジョブを定義する単位ではありません。",
          "以前の結果を読めても処理を呼び出せません。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/reusing-workflow-configurations"
      },
      {
        "number": 9,
        "category": "実行とトラブルシューティング",
        "prompt": "ビルドは成功したのに、配布ジョブが待機しています。先に終わる必要のあるジョブと現在の状態を一画面で把握するには？",
        "choices": [
          "コミットの変更行数",
          "該当する実行の可視化グラフ",
          "リポジトリの言語別比率",
          "キャッシュ一覧"
        ],
        "correct": 1,
        "reasons": [
          "変更の規模だけでは待機中の処理は分かりません。",
          "ジョブ間の依存関係と各ジョブの状態を図で確認できます。",
          "使用言語の割合は実行順を示しません。",
          "再利用するファイルの情報で、待機関係は示しません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/monitor-workflows/using-the-visualization-graph"
      },
      {
        "number": 10,
        "category": "アクションの作成と保守",
        "prompt": "自作アクションで利用者から受け取る項目と、次の処理に渡せる結果を定義したい。入力と出力を宣言する場所は？",
        "choices": [
          "リリースノート",
          "ワークフローの実行ログ",
          "アクションのメタデータファイル",
          "リポジトリの説明欄"
        ],
        "correct": 2,
        "reasons": [
          "変更内容を人に伝える文書です。",
          "実行後の記録であり仕様の宣言には使いません。",
          "action.ymlまたはaction.yamlに入力や出力の仕様を記述します。",
          "紹介文を変えても入力項目は定義されません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax"
      },
      {
        "number": 11,
        "category": "アクションの作成と保守",
        "prompt": "外部バイナリに依存しない処理をNode.jsで実装し、Linux、Windows、macOSのランナー上でコンテナを用意せず直接動かしたい。どの形式が適していますか？",
        "choices": [
          "Dockerコンテナアクション",
          "ワークフローテンプレート",
          "成果物のアーカイブ",
          "JavaScriptアクション"
        ],
        "correct": 3,
        "reasons": [
          "コンテナ環境を使い、Linuxランナーが必要です。",
          "ワークフローを作るためのひな形です。",
          "ファイルを保管するだけで実行形式を定義しません。",
          "移植可能なJavaScriptをランナー上で直接実行できます。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/custom-actions"
      },
      {
        "number": 12,
        "category": "アクションの作成と保守",
        "prompt": "複数のジョブで同じ三つの準備ステップを使っています。各ジョブのランナーはそのまま使い、準備だけを一つのステップとして呼び出したい。どれを作りますか？",
        "choices": [
          "複合アクション",
          "別ジョブとして呼ぶ再利用可能なワークフロー",
          "ランナーグループ",
          "環境の承認ルール"
        ],
        "correct": 0,
        "reasons": [
          "いくつかのステップをまとめ、呼び出し元のジョブの中で実行できます。",
          "ジョブ単位の呼び出しになるので準備の後も同じジョブを続ける要件に合いません。",
          "ランナーの利用範囲を管理します。",
          "処理開始の条件を決めるもので、手順をまとめません。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/reusing-workflow-configurations"
      },
      {
        "number": 13,
        "category": "アクションの作成と保守",
        "prompt": "社内の複数チームが使うアクションを更新します。必須入力を変更するため旧版の利用者に移行期間を設けたい。どう配布しますか？",
        "choices": [
          "既定ブランチだけを全員の参照先にする",
          "新しいメジャー版を公開し、移行方法を示して旧版も残す",
          "旧版と同じタグを互換性のない新版に移す",
          "旧版を削除してから利用者を調べる"
        ],
        "correct": 1,
        "reasons": [
          "変更がすぐに利用側へ伝わり、切り替え時期を選びにくくなります。",
          "利用側が互換性を確認してから新版へ切り替えられます。",
          "旧版を指定した利用者の処理が突然失敗しかねません。",
          "移行前の利用者が旧版を取得できなくなります。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/create-and-publish-actions/manage-custom-actions"
      },
      {
        "number": 14,
        "category": "組織での運用管理",
        "prompt": "組織で管理する高性能ランナーを研究用の二つのリポジトリだけで利用したい。どこで利用範囲を管理しますか？",
        "choices": [
          "二つのリポジトリに同じ説明を書く",
          "実行時間に上限を設ける",
          "ランナーグループで利用可能なリポジトリを指定する",
          "ランナーに研究用というラベルを付けるだけ"
        ],
        "correct": 2,
        "reasons": [
          "説明文は権限を設定しません。",
          "時間の制約は利用元の制約とは別です。",
          "グループのアクセス設定で利用できるリポジトリを限定できます。",
          "ラベルは実行環境の選択に使い、利用許可の境界にはなりません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/manage-access"
      },
      {
        "number": 15,
        "category": "組織での運用管理",
        "prompt": "利用可能なセルフホストランナーをラベルで選びます。ジョブにはLinuxとGPUの両方が必要です。どのランナーが条件に合いますか？",
        "choices": [
          "指定されたラベルを一つでも持つランナー",
          "Linux用とGPU用の2台で条件を分担",
          "ラベルに関係なく最も長く待機しているランナー",
          "指定された全ラベルを持つランナー"
        ],
        "correct": 3,
        "reasons": [
          "一方だけでは必要な環境がそろいません。",
          "一つのジョブを2台に分けて条件を満たす仕組みではありません。",
          "空き時間だけでは必要な環境を保証できません。",
          "複数のラベルを同時に指定すると、すべてに一致する1台が対象です。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/use-in-a-workflow"
      },
      {
        "number": 16,
        "category": "組織での運用管理",
        "prompt": "運用チームはビルド用の仮想マシンを自前で保守したくありません。GitHubが用意する標準のUbuntu環境で十分です。どれを選びますか？",
        "choices": [
          "GitHubホステッドランナー",
          "自社で保守するセルフホストランナー",
          "自社の開発PCを常時ランナーにする",
          "ランナーグループだけを作る"
        ],
        "correct": 0,
        "reasons": [
          "GitHubが実行環境を用意して管理します。",
          "自社側でマシンの保守が必要です。",
          "担当者の端末の稼働状況や保守に依存します。",
          "グループは管理単位で、実行環境そのものではありません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-runners/github-hosted-runners/use-github-hosted-runners"
      },
      {
        "number": 17,
        "category": "組織での運用管理",
        "prompt": "組織内の対象リポジトリで、機密性のない共通の製品コードを複数のワークフローから参照します。一か所で更新するには？",
        "choices": [
          "各リポジトリで個別に変数を作る",
          "組織の構成変数を作り、利用対象を指定する",
          "各ジョブに同じ文字列を直接書く",
          "実行中のステップだけに環境変数を設定する"
        ],
        "correct": 1,
        "reasons": [
          "リポジトリごとに更新が必要です。",
          "組織レベルの値を対象のリポジトリで共有できます。",
          "変更するたびにすべての記述を探す必要があります。",
          "そのステップの外には共通設定として残りません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-variables"
      },
      {
        "number": 18,
        "category": "安全性と効率化",
        "prompt": "非公開リポジトリのファイルを読み取って表記を検査するだけのジョブです。組み込みトークンの権限として最小限の方針は？",
        "choices": [
          "すべての書き込みを許可する",
          "Issueの書き込みだけを許可する",
          "コンテンツの読み取りに限定し、不要な書き込みは許可しない",
          "コンテンツの書き込みも許可する"
        ],
        "correct": 2,
        "reasons": [
          "無関係な操作まで許可することになります。",
          "Issueを更新する権限では対象ファイルの読み取りを満たせません。",
          "検査対象の取得に必要な読み取りだけで目的を満たせます。",
          "検査結果をリポジトリに書き戻す要件はありません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/security-for-github-actions/security-guides/automatic-token-authentication"
      },
      {
        "number": 19,
        "category": "安全性と効率化",
        "prompt": "本番環境への配布だけは担当者の承認後に開始したい。必須レビューを利用できる契約で、テストの自動実行は維持します。どの設定が適切ですか？",
        "choices": [
          "全ジョブの開始を一律10分遅らせる",
          "テスト結果をメールで通知するだけ",
          "ジョブの表示名に承認必須と書く",
          "本番環境に必須レビュー担当者を設定し、配布ジョブだけがその環境を参照する"
        ],
        "correct": 3,
        "reasons": [
          "時間が過ぎても承認されたとは限りません。",
          "結果を共有できますが、配布の開始条件にはなりません。",
          "表示名は実行を制御しません。",
          "本番環境を使うジョブだけを承認待ちにできます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments"
      },
      {
        "number": 20,
        "category": "安全性と効率化",
        "prompt": "依存ライブラリの取得が毎回遅く、同じ版なら次の実行でも再利用したい。依存関係が変わった場合は区別するには？",
        "choices": [
          "依存関係の固定ファイルの内容を反映したキーでキャッシュする",
          "テスト結果だけを成果物にする",
          "毎回異なるキーで保存し、過去のキーは参照しない",
          "ログの保存期間を長くする"
        ],
        "correct": 0,
        "reasons": [
          "依存関係が同じときは再利用でき、変更時は異なるキーになります。",
          "報告書だけではライブラリを再利用できません。",
          "以前のキャッシュに一致せず、再取得が必要です。",
          "ログを保持しても依存ファイルは復元されません。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
      },
      {
        "number": 21,
        "category": "ワークフローの作成と管理",
        "prompt": "複数OSのテストで一つが失敗しても、残りを中止せず全組み合わせの結果を集めたい。失敗自体は失敗として扱う。調整するのは？",
        "choices": [
          "同時実行数を1にする",
          "マトリックスのfail-fastを無効にする",
          "失敗したOSを対象外にする",
          "すべての失敗を許容する"
        ],
        "correct": 1,
        "reasons": [
          "同時実行数を減らしても失敗時の中止条件は変わりません。",
          "ほかの組み合わせの中止を防ぎつつ、失敗したジョブの結果は残ります。",
          "そのOSの結果が集まりません。",
          "失敗を全体の判定に反映したい条件に合いません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 22,
        "category": "実行とトラブルシューティング",
        "prompt": "ワークフロー内で失敗するステップは特定できたが、通常ログでは処理の詳細が不足している。次回、そのステップの出力を詳しくするための機能は？",
        "choices": [
          "成果物の保持期間延長",
          "ジョブの表示名変更",
          "ステップのデバッグログ",
          "ランナーグループの追加"
        ],
        "correct": 2,
        "reasons": [
          "保存期間を延ばしても出力内容は増えません。",
          "表示を変えても診断情報は増えません。",
          "ステップの実行に関する詳しい記録を得るための機能です。",
          "実行環境の管理単位を増やしてもログの詳しさは変わりません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/monitor-workflows/enable-debug-logging"
      },
      {
        "number": 23,
        "category": "ワークフローの作成と管理",
        "prompt": "mainへのプッシュのうち、説明書フォルダー内に変更がある場合だけ文書検査を始めたい。起動条件はどう組み合わせますか？",
        "choices": [
          "プッシュに対しブランチと変更パスの両方を絞る",
          "ブランチだけをmainに絞る",
          "変更パスだけを説明書フォルダーに絞る",
          "毎晩同じ時刻に実行する"
        ],
        "correct": 0,
        "reasons": [
          "両方のフィルターを指定すると、両条件を満たす変更が対象です。",
          "説明書に変更がないときも起動します。",
          "別ブランチで説明書を変更した場合も対象です。",
          "変更がない日も起動し、変更の直後には限りません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 24,
        "category": "ワークフローの作成と管理",
        "prompt": "ビルドで決まる短い版番号を、後続の別ジョブで配布ファイルの表示名に使いたい。ファイルを作らず値を直接渡すには？",
        "choices": [
          "ビルドのステップ内だけで変数にする",
          "ビルドのログに表示するだけ",
          "後続ジョブの表示名を固定する",
          "ビルドのジョブ出力として公開し、依存するジョブから参照する"
        ],
        "correct": 3,
        "reasons": [
          "そのステップを離れた別ジョブには引き継がれません。",
          "人は読めますが後続ジョブの入力には自動で入りません。",
          "実行ごとに決まる版番号を反映できません。",
          "先行ジョブが出力した値を依存先から読み取れます。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/pass-job-outputs"
      },
      {
        "number": 25,
        "category": "ワークフローの作成と管理",
        "prompt": "テスト後、合格数と所要時間の表を実行の概要画面に表示したい。利用者にファイルをダウンロードさせず、Markdownで載せる機能は？",
        "choices": [
          "リポジトリのトピック",
          "ジョブサマリー",
          "依存関係のキャッシュ",
          "ジョブ出力"
        ],
        "correct": 1,
        "reasons": [
          "リポジトリの分類用で、実行ごとの集計欄ではありません。",
          "実行の概要にステップから追加した表をまとめて表示できます。",
          "次の実行でファイルを再利用する仕組みです。",
          "後続ジョブに値を渡せますが、概要に表は作られません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands"
      },
      {
        "number": 26,
        "category": "ワークフローの作成と管理",
        "prompt": "Linux上の結合テストで、毎回空のデータベースを用意し、ジョブが終われば破棄したい。テスト本体から接続する一時的な依存先を用意する機能は？",
        "choices": [
          "実行ログ",
          "環境の承認者",
          "マトリックスの除外設定",
          "サービスコンテナ"
        ],
        "correct": 3,
        "reasons": [
          "実行内容の記録で、接続先は用意しません。",
          "処理を開始してよいか判断する役割です。",
          "特定の組み合わせを実行対象から外す設定です。",
          "ジョブごとに依存サービスを起動し、終了時にコンテナを片付けられます。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/use-cases/about-service-containers"
      },
      {
        "number": 27,
        "category": "実行とトラブルシューティング",
        "prompt": "保守期間だけ定期レポートのワークフローを止めたい。定義ファイルを編集せず、ほかの検査は継続するには？",
        "choices": [
          "リポジトリ全体のActionsを無効化する",
          "定義ファイルを削除する",
          "対象ワークフローだけを無効化し、保守後に再度有効化する",
          "直近の実行だけをキャンセルする"
        ],
        "correct": 2,
        "reasons": [
          "ほかの検査にも影響します。",
          "定義を残す要件を満たしません。",
          "定義を残したまま対象の起動を止め、後から再開できます。",
          "次の予定時刻にはまた起動します。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows"
      },
      {
        "number": 28,
        "category": "実行とトラブルシューティング",
        "prompt": "新しいプロジェクトが標準の検査手順から出発し、導入後は各チームが独立して定義を編集したい。元の更新を自動で受け取る必要はない。何を配りますか？",
        "choices": [
          "ワークフローテンプレート",
          "中央で管理する再利用可能なワークフローの呼び出しだけ",
          "以前の実行ログ",
          "実行状況バッジ"
        ],
        "correct": 0,
        "reasons": [
          "作成時にひな形をコピーした後、各チームが自分の定義を変更できます。",
          "共通処理の本体は呼び出し先にあり、各チームの手元に複製されません。",
          "実行結果の記録であり、開始用の定義ではありません。",
          "検査の状態を知らせる表示です。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/reusing-workflow-configurations"
      },
      {
        "number": 29,
        "category": "実行とトラブルシューティング",
        "prompt": "リポジトリのREADMEに、現在のリリース用ブランチでのテスト成否を自動で表示したい。既定ブランチは別にあります。何を載せますか？",
        "choices": [
          "先週の成功画面の画像",
          "特定の実行番号のログへのリンク",
          "対象ブランチを指定したワークフローのステータスバッジ",
          "ブランチ指定のない既定のバッジ"
        ],
        "correct": 2,
        "reasons": [
          "撮影後に結果が変わっても画像は変わりません。",
          "一回の記録だけを指すため最新の成否は表示できません。",
          "ワークフローの対象をリリース用ブランチに絞った状態表示になります。",
          "通常は既定ブランチの状態が表示されます。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/monitor-workflows/add-a-status-badge"
      },
      {
        "number": 30,
        "category": "アクションの作成と保守",
        "prompt": "自作アクションの任意入力「言語」は、利用者が省略した場合だけ日本語にしたい。入力の仕様として定義するものは？",
        "choices": [
          "出力の項目名",
          "その入力の既定値",
          "アクションのアイコン",
          "入力欄の説明文だけ"
        ],
        "correct": 1,
        "reasons": [
          "処理後に返す項目で、入力の補完には使いません。",
          "入力を省略したときに使う値を指定できます。",
          "見た目の指定で値には影響しません。",
          "読み手には伝わりますが値は設定されません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax"
      },
      {
        "number": 31,
        "category": "アクションの作成と保守",
        "prompt": "独自の検査アクションを試すと、ログには「不合格」と表示されてもステップは成功扱いです。失敗を許容する設定はありません。通常の終了コードで失敗を伝えるには？",
        "choices": [
          "不合格のときにも0で終了する",
          "ログの文字を大きくする",
          "実行時間を短くする",
          "検査不合格のときに0以外の終了コードを返す"
        ],
        "correct": 3,
        "reasons": [
          "0は通常、処理の成功を表します。",
          "メッセージの見た目では終了状態は変わりません。",
          "短時間で終わることと合否は別の情報です。",
          "GitHub Actionsは0以外を失敗として扱います。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/create-and-publish-actions/set-exit-codes"
      },
      {
        "number": 32,
        "category": "アクションの作成と保守",
        "prompt": "Linuxランナーで使う社内アクションが特定のOSライブラリに依存する。処理と一緒に実行環境もイメージとして配布したい。どの形式が合いますか？",
        "choices": [
          "Dockerコンテナアクション",
          "JavaScriptアクション単体",
          "複合アクションのステップ一覧だけ",
          "ワークフローの状態バッジ"
        ],
        "correct": 0,
        "reasons": [
          "必要なライブラリを含むイメージでアクションの動作環境を定義できます。",
          "ランナー上で直接実行され、OS環境をイメージで配布する形式ではありません。",
          "処理をまとめるだけではOSライブラリまで同梱できません。",
          "結果の表示であり、処理を配布しません。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/custom-actions"
      },
      {
        "number": 33,
        "category": "アクションの作成と保守",
        "prompt": "公開用の自作アクションをGitHub Marketplaceに掲載したい。ほかの条件を満たしているとして、リポジトリの公開範囲に関する要件は？",
        "choices": [
          "利用例を別の公開リポジトリに置けば本体は非公開でよい",
          "掲載するアクションのリポジトリが公開されている",
          "組織内限定ならそのまま掲載できる",
          "非公開でも説明文だけを公開すればよい"
        ],
        "correct": 1,
        "reasons": [
          "利用例の置き場所は本体の公開範囲を変えません。",
          "掲載する本体の公開リポジトリが必要です。",
          "組織内での共有と一般向けの掲載には異なる条件があります。",
          "説明文の公開だけでは本体の公開要件を満たしません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/create-and-publish-actions/publish-in-github-marketplace"
      },
      {
        "number": 34,
        "category": "組織での運用管理",
        "prompt": "セルフホストランナーの一覧で、ある1台の状態はIdleです。この表示から分かることは？",
        "choices": [
          "GitHubに接続済みで、ジョブを受け付けられる状態",
          "現在ジョブを実行している",
          "GitHubとの接続が切れている",
          "待機中の全ジョブがこの1台で実行可能"
        ],
        "correct": 0,
        "reasons": [
          "待機状態を表します。実際の割り当てにはラベルなどの条件も関係します。",
          "実行中はActiveと表示されます。",
          "接続していない状態はOfflineです。",
          "待機中でも、ジョブの指定に合わなければ割り当てられません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/monitor-and-troubleshoot"
      },
      {
        "number": 35,
        "category": "組織での運用管理",
        "prompt": "GitHubホステッドランナーの更新前後でビルド結果が変わった。昨日の実行で実際に使われたイメージに入っていたツールの版を確認したい。どこを見ますか？",
        "choices": [
          "今日の最新イメージの一覧だけを見る",
          "開発者のPCのツール一覧を確認する",
          "ジョブの所要時間を比べる",
          "昨日の実行ログのSet up jobから、そのイメージのソフトウェア一覧を開く"
        ],
        "correct": 3,
        "reasons": [
          "昨日と今日のイメージは異なる可能性があります。",
          "手元の構成はホステッドランナーと一致するとは限りません。",
          "時間だけではツールの版を特定できません。",
          "実行時のイメージに対応する情報をたどれます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/runners/github-hosted-runners"
      },
      {
        "number": 36,
        "category": "組織での運用管理",
        "prompt": "ステージングと本番で接続用の秘密情報を別々に管理し、各配布ジョブには対象環境の値だけを提供したい。保管単位はどれですか？",
        "choices": [
          "README内の一覧",
          "ジョブの表示名",
          "各環境のシークレット",
          "全組織共通の構成変数"
        ],
        "correct": 2,
        "reasons": [
          "リポジトリを読める人に値が見えてしまいます。",
          "実行画面に表示する文字列は秘密の保管場所ではありません。",
          "環境ごとに別の値を保存し、その環境を参照するジョブに提供できます。",
          "構成変数は機密情報を保管する用途に適しません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets"
      },
      {
        "number": 37,
        "category": "組織での運用管理",
        "prompt": "組織で利用する外部アクションを審査済みのものに統一したい。企業側から設定が許可されているとき、どこで利用可能なアクションを制限しますか？",
        "choices": [
          "リポジトリの説明文",
          "実行ログの保存期間",
          "組織のActionsポリシー",
          "ランナーの画面表示用の名前"
        ],
        "correct": 2,
        "reasons": [
          "方針を文章で伝えても利用制限としては適用されません。",
          "記録の保管期間と実行できる処理の範囲は別です。",
          "組織で許可するアクションや再利用可能なワークフローの範囲を設定できます。",
          "識別用の名前では利用する部品を制限できません。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-organization-settings/disabling-or-limiting-github-actions-for-your-organization"
      },
      {
        "number": 38,
        "category": "安全性と効率化",
        "prompt": "外部アクションをレビューした。次回もレビュー時と同じコミットを参照するため、参照先としてどれを記録しますか？",
        "choices": [
          "確認済みコミットの完全なSHA",
          "既定ブランチの名前",
          "メジャー版のタグだけ",
          "リリースの表示タイトル"
        ],
        "correct": 0,
        "reasons": [
          "完全なSHAはレビューしたコミットそのものを識別します。",
          "ブランチの先頭は更新されます。",
          "タグは別のコミットに移されることがあります。",
          "表示用のタイトルはコミットを固定する指定ではありません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/security/secure-use"
      },
      {
        "number": 39,
        "category": "安全性と効率化",
        "prompt": "クラウドへの配布で長期のアクセスキーを保存せず、信頼されたワークフローだけに短時間の権限を与えたい。GitHub Actionsとクラウドの間で使う仕組みは？",
        "choices": [
          "成果物の保持期限",
          "依存ライブラリの固定",
          "ジョブの最大実行時間",
          "OpenID Connectによる信頼連携"
        ],
        "correct": 3,
        "reasons": [
          "ファイルが残る期間で、権限の発行方法ではありません。",
          "ライブラリの版をそろえる仕組みです。",
          "ジョブを短くしても保存した長期キーの有効期間は変わりません。",
          "クラウド側がワークフローの身元と信頼条件を確認し、短期の認証情報を発行できます。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/security/openid-connect"
      },
      {
        "number": 40,
        "category": "安全性と効率化",
        "prompt": "同じワークフローで検査と配布が別ジョブとして動きます。GitHubが自動発行するGITHUB_TOKENの扱いとして正しいものは？",
        "choices": [
          "リポジトリを削除するまで有効な共通の鍵になる",
          "ジョブごとに発行され、ジョブの終了時にはそのトークンも失効する",
          "最初の発行後はすべての実行で同じ値を使い続ける",
          "開発者個人が作ったトークンを自動でコピーする"
        ],
        "correct": 1,
        "reasons": [
          "リポジトリが存在していてもジョブが終わると失効します。",
          "有効期間が限られたジョブ単位のトークンです。",
          "実行をまたいで同じ値を使う固定の認証情報ではありません。",
          "個人のアクセストークンとは別にGitHubが発行します。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/security/github_token"
      },
      {
        "number": 41,
        "category": "実行とトラブルシューティング",
        "prompt": "毎朝の集計に使う定期実行の定義を、作業用ブランチにだけ追加しました。予定時刻を過ぎても動かないとき、最初に確認する点は？",
        "choices": [
          "既定ブランチに定義ファイルがあるか",
          "作業用ブランチの名前が短いか",
          "前回の成果物が残っているか",
          "担当者のPCが起動しているか"
        ],
        "correct": 0,
        "reasons": [
          "定期実行は既定ブランチ上の定義を使います。",
          "ブランチ名の長さは定期実行の対象を決めません。",
          "成果物の保存状態は起動条件ではありません。",
          "スケジュールの判定はGitHub側で行われます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows"
      },
      {
        "number": 42,
        "category": "ワークフローの作成と管理",
        "prompt": "複数のOSで同じ検査をします。実行中のランナーのOSに応じてステップを分けるため、OSの種類を直接表す情報はどれですか？",
        "choices": [
          "github.actor",
          "runner.os",
          "github.ref",
          "runner.arch"
        ],
        "correct": 1,
        "reasons": [
          "実行のきっかけになったアカウントを示します。",
          "実際にジョブを実行しているランナーのOSを示します。",
          "実行に関連するブランチやタグなどの参照です。",
          "CPUのアーキテクチャを表し、OSとは異なります。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts"
      },
      {
        "number": 43,
        "category": "ワークフローの作成と管理",
        "prompt": "月次帳票の手動実行で、担当者が「速報」「確定」のどちらか一つを選びます。表記ゆれを避けるため、実行画面に候補を並べる入力の型は？",
        "choices": [
          "number",
          "stringの自由入力",
          "choice",
          "boolean"
        ],
        "correct": 2,
        "reasons": [
          "数値を受け取る型で、文字の候補を提示しません。",
          "自由記入では誤字や別表記が混ざります。",
          "選択肢をあらかじめ定義し、一覧から一つ選べます。",
          "真偽を表すチェック欄で、指定した二つの表示名を並べる型ではありません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 44,
        "category": "ワークフローの作成と管理",
        "prompt": "同じジョブの準備ステップで決めた作業日を、後続の複数ステップが環境変数として参照したい。どこに記録しますか？",
        "choices": [
          "GITHUB_STEP_SUMMARY",
          "ステップの表示名",
          "ジョブのログだけ",
          "GITHUB_ENV"
        ],
        "correct": 3,
        "reasons": [
          "実行の概要に人が読む情報を載せるためのものです。",
          "画面に示す名前で、環境変数を作りません。",
          "表示するだけでは後続処理の環境に入りません。",
          "書き込んだ値を同じジョブの後続ステップで利用できます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands"
      },
      {
        "number": 45,
        "category": "ワークフローの作成と管理",
        "prompt": "一つのワークフローファイル内で、同じ環境変数のまとまりを複数ジョブに記述しています。別ファイルを増やさずYAMLの同じ定義を再利用する組み合わせは？",
        "choices": [
          "ランナーとラベル",
          "アンカーとエイリアス",
          "イベントとスケジュール",
          "成果物と保存期間"
        ],
        "correct": 1,
        "reasons": [
          "実行環境を選ぶための情報です。",
          "アンカーで定義に印を付け、別の場所からエイリアスで参照できます。",
          "実行のきっかけを指定します。",
          "実行で作ったファイルの保管に使います。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/reusing-workflow-configurations"
      },
      {
        "number": 46,
        "category": "実行とトラブルシューティング",
        "prompt": "独立した検査が5件あり、一時的な通信障害で2件だけ失敗しました。成功した3件を実行し直さず、失敗した2件を一度の操作で再検査するには？",
        "choices": [
          "すべてのジョブを再実行する",
          "失敗した1件のログを再表示する",
          "新しい変更を送って全検査を起動する",
          "失敗したジョブを再実行する"
        ],
        "correct": 3,
        "reasons": [
          "成功した3件も再実行されます。",
          "記録を開くだけで検査は動きません。",
          "新しい実行が始まり、対象を失敗分だけに限定できません。",
          "失敗したジョブをまとめて再実行できます。今回は依存する後続ジョブがありません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs"
      },
      {
        "number": 47,
        "category": "実行とトラブルシューティング",
        "prompt": "同じ権限の人が、今週の報告書は取得できるのに半年前の報告書は取得できません。両方とも実行当日に成果物として保存できた記録があります。古いものだけが消えた理由としてまず調べる設定は？",
        "choices": [
          "ジョブの表示言語",
          "次回の起動時刻",
          "成果物の保持期間",
          "今週のテストの並列数"
        ],
        "correct": 2,
        "reasons": [
          "画面の言語で保存期限は変わりません。",
          "次の実行予定は以前の保存期限を示しません。",
          "実行に成功しても、保持期間を過ぎたファイルは取得できなくなります。",
          "同時に動かす件数は過去のファイルの寿命を変えません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts"
      },
      {
        "number": 48,
        "category": "実行とトラブルシューティング",
        "prompt": "OSがLinuxとWindows、言語の版がAとBのマトリックスです。実行一覧にWindowsとBの組み合わせだけありません。失敗や中止はなく、ほかの3件は成功しました。まず調べる箇所は？",
        "choices": [
          "マトリックスの除外条件",
          "同時実行数が3かどうか",
          "ログの詳細度",
          "実行者のタイムゾーン"
        ],
        "correct": 0,
        "reasons": [
          "特定の組み合わせを除外すると、そのジョブ自体が作られません。",
          "同時実行数は順番待ちを発生させても組み合わせを減らしません。",
          "記録の細かさはジョブの生成条件ではありません。",
          "時刻の表示が変わっても対象OSは変わりません。"
        ],
        "reference": "https://docs.github.com/en/actions/using-jobs/using-a-matrix-for-your-jobs"
      },
      {
        "number": 49,
        "category": "アクションの作成と保守",
        "prompt": "自作アクションのメタデータで入力を必須と宣言しました。値が渡されなかったときに、利用者に理由を伝えて確実に処理を止めたい。どの設計が適切ですか？",
        "choices": [
          "入力欄の説明に「必須」とだけ書く",
          "空のまま最後まで進め成功を返す",
          "アクション側でも入力を検証し、不足時は理由を示して失敗とする",
          "必須の宣言だけで常に自動停止すると考える"
        ],
        "correct": 2,
        "reasons": [
          "説明文は実行時の検査をしません。",
          "後続の処理が正常な結果だと誤解します。",
          "利用開始時に検査すると、原因を明示して中断できます。",
          "アクションの必須宣言だけで未指定時に自動でエラーになる保証はありません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax"
      },
      {
        "number": 50,
        "category": "アクションの作成と保守",
        "prompt": "独自の文書チェックで、古い表記が使われたファイルと行を注意事項として示したい。今回の検査は成功のままにします。最も直接的な伝え方は？",
        "choices": [
          "検査時間だけを概要に載せる",
          "ファイルと行を指定した警告の注釈",
          "ジョブ全体を失敗にする",
          "実行名に件数だけを載せる"
        ],
        "correct": 1,
        "reasons": [
          "時間から表記の場所は分かりません。",
          "警告として対象箇所を示せば、失敗扱いにせず見直す位置を伝えられます。",
          "成功のままにする条件と合いません。",
          "件数だけでは修正箇所を特定できません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands"
      },
      {
        "number": 51,
        "category": "アクションの作成と保守",
        "prompt": "Marketplaceで外部アクションに確認済み作成者のバッジが付いています。バッジから判断できることは？",
        "choices": [
          "全バージョンの動作が保証された",
          "自社の採用審査が済んだ",
          "将来の変更もすべて承認された",
          "GitHubが作成者をパートナー組織として確認した"
        ],
        "correct": 3,
        "reasons": [
          "個々の版の動作保証ではありません。",
          "自社の判断は自社の基準で行います。",
          "今後の変更内容まで事前に確認した印ではありません。",
          "確認の対象は作成者です。利用する版の内容は別に評価します。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/create-and-publish-actions/publish-in-github-marketplace"
      },
      {
        "number": 52,
        "category": "アクションの作成と保守",
        "prompt": "社内アクションの更新周期が業務アプリと大きく異なります。複数のプロジェクトで使うアクションだけを独立に版管理し、リリース履歴を追いやすくしたい。どの配置が合いますか？",
        "choices": [
          "アクション専用のリポジトリを用意する",
          "利用する各アプリに同じ処理を別々にコピーする",
          "実行ログに毎回ソースを貼る",
          "業務アプリのリリース時だけ一緒に版を付ける"
        ],
        "correct": 0,
        "reasons": [
          "専用の履歴とリリースを持たせ、利用する側が参照する版を選べます。",
          "コピーごとに変更が分かれ、共通の履歴を追いにくくなります。",
          "ログはソースの版を管理する場所ではありません。",
          "アプリの更新周期に縛られます。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/create-and-publish-actions/manage-custom-actions"
      },
      {
        "number": 53,
        "category": "組織での運用管理",
        "prompt": "対応する本番環境で、配布ジョブの開始を自動で15分間待たせたい。人の判断は不要で、待つ間はランナーを占有したくありません。何を使いますか？",
        "choices": [
          "ランナー上で15分待つステップ",
          "環境の待機タイマー",
          "必須レビュー担当者",
          "ジョブの実行時間の上限"
        ],
        "correct": 1,
        "reasons": [
          "ステップの実行中はランナーを使います。",
          "環境の保護ルールで指定時間だけ開始を遅らせられます。",
          "担当者が承認するまで待つため、時間だけで進みません。",
          "実行を打ち切る期限であり、開始の遅延ではありません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments"
      },
      {
        "number": 54,
        "category": "組織での運用管理",
        "prompt": "公開用の環境にはリリース用ブランチからだけ配布し、ほかのブランチでも通常のテストは実行したい。どの設定で対象を限定しますか？",
        "choices": [
          "公開用環境のデプロイブランチとタグの制限",
          "全テストをリリース用ブランチだけで起動する設定",
          "ワークフローの表示名",
          "成果物の圧縮率"
        ],
        "correct": 0,
        "reasons": [
          "その環境を利用できるブランチを選び、通常のテストと分けられます。",
          "ほかのブランチでの検査も実行できなくなります。",
          "名前では配布元を制限できません。",
          "ファイルの大きさと配布元の条件は無関係です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments"
      },
      {
        "number": 55,
        "category": "組織での運用管理",
        "prompt": "組織で共同契約したサービスの秘密情報を、許可された3リポジトリだけで共有します。更新箇所は一つにしたい。対応するプランではどう管理しますか？",
        "choices": [
          "全リポジトリに利用を許可する",
          "各リポジトリに個別のシークレットを作る",
          "組織の通常の構成変数に保存する",
          "組織シークレットを作り、利用先を選択した3件に絞る"
        ],
        "correct": 3,
        "reasons": [
          "必要のないリポジトリにも利用範囲が広がります。",
          "更新作業が3か所に分かれます。",
          "通常の変数は秘密情報の保管向けではありません。",
          "組織側で一元更新しながら利用できるリポジトリを限定できます。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets"
      },
      {
        "number": 56,
        "category": "組織での運用管理",
        "prompt": "標準のGitHubホステッドUbuntu仮想マシンで、先行ジョブが作ったファイルを別ジョブが見つけられません。依存関係を設定して実行順は正しくなっています。原因として適切なのは？",
        "choices": [
          "同じOSではファイルを作れない",
          "ジョブ名が違うとファイル名も変わる",
          "別ジョブには通常、新しい仮想マシンが用意される",
          "依存関係を付けるとファイルが自動で暗号化される"
        ],
        "correct": 2,
        "reasons": [
          "同じOSでも各ジョブでファイルは作れます。",
          "ジョブの表示名はファイル名を変更しません。",
          "実行順を指定してもローカルディスクは共有されません。必要なファイルは成果物などで渡します。",
          "依存関係は処理の順序や実行条件を扱います。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/runners/github-hosted-runners"
      },
      {
        "number": 57,
        "category": "組織での運用管理",
        "prompt": "1回のジョブで破棄する一時的なセルフホストランナーを使っています。破棄後にもランナー本体の接続状況を調べるために必要な準備は？",
        "choices": [
          "実行画面の成功件数だけ記録する",
          "ランナーを破棄した後にそのディスクから集める",
          "診断ログを稼働中に管理された外部の保存先へ転送する",
          "ランナー内にだけログを残す"
        ],
        "correct": 2,
        "reasons": [
          "集計値では接続の経過を確認できません。",
          "破棄済みの一時ディスクを後で利用する前提にはできません。",
          "実行環境が消えた後も権限のある担当者が診断記録を確認できます。",
          "環境と一緒に記録も失われます。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/monitor-and-troubleshoot"
      },
      {
        "number": 58,
        "category": "組織での運用管理",
        "prompt": "組織の管理者が一部のリポジトリに限ってActionsを利用可能にしています。対象外のリポジトリで管理者が有効にできないとき、まず何を照合しますか？",
        "choices": [
          "組織の許可対象にそのリポジトリが含まれるか",
          "実行ファイルの名前の長さ",
          "過去のビルド時間",
          "利用者の通知メールの設定"
        ],
        "correct": 0,
        "reasons": [
          "上位の方針で無効な場合、個別の設定だけでは有効にできません。",
          "ファイル名を変えても組織の許可対象は変わりません。",
          "処理時間は利用可否の設定を示しません。",
          "通知を受け取る条件と実行の許可は別です。"
        ],
        "reference": "https://docs.github.com/en/organizations/managing-organization-settings/disabling-or-limiting-github-actions-for-your-organization"
      },
      {
        "number": 59,
        "category": "安全性と効率化",
        "prompt": "外部アクションの更新を検討しています。新しい版が業務上必要な処理だけを行うか、採用前に判断するにはどの確認が役立ちますか？",
        "choices": [
          "利用者数が増えたかだけを見る",
          "説明画像の見やすさで決める",
          "更新日が新しければ内容の確認を省く",
          "採用候補の版のソースと変更点を読み、扱う情報と必要な権限を照合する"
        ],
        "correct": 3,
        "reasons": [
          "人気だけでは自社の用途に合うか分かりません。",
          "画像から処理内容は確認できません。",
          "更新日だけでは何が変わったか分かりません。",
          "実際の動作を利用目的と比べ、不要なアクセスを求めていないか判断できます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/security/secure-use"
      },
      {
        "number": 60,
        "category": "安全性と効率化",
        "prompt": "初めて使うランナーで依存ライブラリのキャッシュが見つかりませんでした。キャッシュを高速化のためだけに使い、初回でも同じビルドを成立させる設計は？",
        "choices": [
          "過去の成功ログをビルド結果として使う",
          "見つからない場合は固定した依存関係を通常どおり取得する",
          "キャッシュがなければ検査を省いて成功とする",
          "依存関係を空にして進める"
        ],
        "correct": 1,
        "reasons": [
          "過去の記録は今回のビルド結果ではありません。",
          "キャッシュがないときも必要な版を用意でき、次回から再利用できます。",
          "実行していない検査を合格にはできません。",
          "必要なライブラリがそろわず同じ条件で動きません。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
      },
      {
        "number": 61,
        "category": "実行とトラブルシューティング",
        "prompt": "初回はビルド成功、テスト失敗でした。テストだけを再実行して成功しました。初回のビルドと再実行したテストの両方のログを保管するには？",
        "choices": [
          "再実行分だけをダウンロードする",
          "初回分だけをダウンロードする",
          "初回分と再実行分のログをそれぞれダウンロードする",
          "実行結果の成功マークだけを保存する"
        ],
        "correct": 2,
        "reasons": [
          "部分的な再実行のログには、やり直したジョブしか含まれません。",
          "初回には成功した再テストのログがありません。",
          "初回のビルドと再実行のテストを両方そろえられます。",
          "結果の表示だけでは個々の処理の記録を追えません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs"
      },
      {
        "number": 62,
        "category": "ワークフローの作成と管理",
        "prompt": "8通りの組み合わせをすべて検査します。テスト用サービスの都合で、同時に動かせるのは最大2ジョブです。マトリックスで何を設定しますか？",
        "choices": [
          "6通りを除外する",
          "max-parallelを2にする",
          "fail-fastを有効にする",
          "タイムアウトを2分にする"
        ],
        "correct": 1,
        "reasons": [
          "必要な検査が6通り抜けます。",
          "組み合わせを残したまま並列数に上限を設けられます。",
          "失敗時にほかの実行を止める設定です。",
          "実行時間と並列数は別です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 63,
        "category": "ワークフローの作成と管理",
        "prompt": "マトリックスでバージョンを変えてテストします。ジョブ名に各組み合わせのバージョンを表示するには、どの情報を使いますか？",
        "choices": [
          "matrixの該当する軸の値",
          "runner.os",
          "github.actor",
          "job.status"
        ],
        "correct": 0,
        "reasons": [
          "各ジョブに割り当てられた組み合わせを参照できます。",
          "実行環境のOSを示します。",
          "実行のきっかけを作ったアカウントです。",
          "ジョブの状態を示します。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts"
      },
      {
        "number": 64,
        "category": "ワークフローの作成と管理",
        "prompt": "同じジョブの後続ステップから、集計ステップのIDを指定して合計値を参照したい。集計側でステップ出力を設定するために使うのは？",
        "choices": [
          "GITHUB_ENV",
          "GITHUB_PATH",
          "GITHUB_STEP_SUMMARY",
          "GITHUB_OUTPUT"
        ],
        "correct": 3,
        "reasons": [
          "後続の環境変数を設定する仕組みで、ステップ出力にはなりません。",
          "実行ファイルの検索先を追加します。",
          "人が読む実行概要に追記します。",
          "ステップが返す値を出力として登録します。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands"
      },
      {
        "number": 65,
        "category": "ワークフローの作成と管理",
        "prompt": "通常5分で終わるジョブが応答しなくなることがあります。このジョブを15分で打ち切る設定は？",
        "choices": [
          "成果物を15日保管する",
          "ジョブのtimeout-minutesを15にする",
          "定期実行を15分間隔にする",
          "並列数を15にする"
        ],
        "correct": 1,
        "reasons": [
          "保存期間はジョブの停止条件ではありません。",
          "そのジョブの実行時間に上限を設定できます。",
          "次の開始時刻を決めても現在の処理は止まりません。",
          "同時実行数では時間を制限できません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 66,
        "category": "ワークフローの作成と管理",
        "prompt": "テストが失敗した場合だけ、同じジョブの後続ステップで診断結果を整理します。キャンセルだけでは実行しません。使う状態判定は？",
        "choices": [
          "cancelled()",
          "success()",
          "failure()",
          "always()"
        ],
        "correct": 2,
        "reasons": [
          "キャンセル時に該当します。",
          "成功時の判定です。",
          "先行ステップに失敗がある場合を判定します。",
          "成功時も対象になり、条件が広すぎます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/expressions"
      },
      {
        "number": 67,
        "category": "ワークフローの作成と管理",
        "prompt": "毎週の集計で、同じジョブ内の複数のrunステップに共通の作業ディレクトリを指定したい。他ジョブには影響させません。適切な場所は？",
        "choices": [
          "そのジョブのdefaults.run.working-directory",
          "ワークフロー全体のdefaults.runだけ",
          "成果物の名前",
          "ジョブの表示名"
        ],
        "correct": 0,
        "reasons": [
          "そのジョブのrunステップに既定の作業場所を指定できます。",
          "ほかのジョブにも既定値が及びます。",
          "保存物の名称は処理を始める場所を決めません。",
          "画面上の名前は作業場所を変更しません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 68,
        "category": "実行とトラブルシューティング",
        "prompt": "同じ実行を2回やり直しました。最初の実行から数えて今回が何回目かを記録するには？",
        "choices": [
          "github.workflow",
          "github.run_id",
          "github.run_number",
          "github.run_attempt"
        ],
        "correct": 3,
        "reasons": [
          "ワークフロー名を表します。",
          "同じ実行をやり直しても変わりません。",
          "新しい実行の通し番号で、再試行では変わりません。",
          "初回が1で再実行ごとに増え、今回は3です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts"
      },
      {
        "number": 69,
        "category": "実行とトラブルシューティング",
        "prompt": "実行記録の一覧で、手動実行と定期実行を区別する列を作ります。直接使える情報は？",
        "choices": [
          "github.repository",
          "github.ref",
          "runner.arch",
          "github.event_name"
        ],
        "correct": 3,
        "reasons": [
          "同じリポジトリでどちらも実行できます。",
          "同じブランチを使う場合もあります。",
          "ランナーのCPUアーキテクチャです。",
          "手動ならworkflow_dispatch、定期ならscheduleと判別できます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts"
      },
      {
        "number": 70,
        "category": "アクションの作成と保守",
        "prompt": "社内の複合アクションで、内部ステップが計算した件数を呼び出し側に返します。アクションのメタデータでは何を指定しますか？",
        "choices": [
          "brandingの色を指定する",
          "inputsに件数の説明だけを書く",
          "outputsの該当項目のvalueに内部ステップの出力を対応付ける",
          "アクションの説明欄に結果の例を書く"
        ],
        "correct": 2,
        "reasons": [
          "掲載時の外観に関する指定です。",
          "入力項目は呼び出す側から渡す値です。",
          "内部で得た値を外部向けの出力に対応付けます。",
          "例だけでは実際の計算値は渡りません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax"
      },
      {
        "number": 71,
        "category": "アクションの作成と保守",
        "prompt": "JavaScriptアクションの処理本体をビルドし、配布ファイルの場所を変更しました。実行時に読み込む本体の場所をどこで更新しますか？",
        "choices": [
          "runs.using",
          "runs.main",
          "runs.post",
          "branding.icon"
        ],
        "correct": 1,
        "reasons": [
          "利用する実行環境の指定です。",
          "実行するJavaScriptファイルを指定します。",
          "本体の後の処理を指定します。",
          "アイコンの指定です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax"
      },
      {
        "number": 72,
        "category": "アクションの作成と保守",
        "prompt": "自作のJavaScriptアクションで、一時ファイルの片付けをジョブの終了時に行いたい。後処理用のファイルを登録する項目は？",
        "choices": [
          "runs.post",
          "runs.pre",
          "inputs",
          "outputs"
        ],
        "correct": 0,
        "reasons": [
          "ジョブの終わりに実行する後処理を登録します。",
          "本体より前の準備処理です。",
          "利用者から受け取る値の定義です。",
          "利用者に返す値の定義です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax"
      },
      {
        "number": 73,
        "category": "アクションの作成と保守",
        "prompt": "自作アクションが多数のファイル名をログに出します。内容は残したまま、利用者が見出し単位で開閉できるようにする機能は？",
        "choices": [
          "ステップ出力の設定",
          "エラーの注釈",
          "ログ行のグループ化",
          "環境変数の追加"
        ],
        "correct": 2,
        "reasons": [
          "処理結果を後続に渡す機能です。",
          "問題箇所を知らせる表示で、ログの整理とは異なります。",
          "まとまったログを折り畳んで必要時に開けます。",
          "後続処理の環境を設定します。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands"
      },
      {
        "number": 74,
        "category": "組織での運用管理",
        "prompt": "社内PCは起動中ですが、セルフホステッドランナーはOfflineです。管理者がまず確認する組み合わせは？",
        "choices": [
          "ランナーアプリの稼働とGitHubへの通信状況",
          "ジョブ名と表示順",
          "成果物の名前と保存期間",
          "テスト件数と前回の合格数"
        ],
        "correct": 0,
        "reasons": [
          "PCが起動していても、アプリの停止や通信の問題で未接続になります。",
          "画面の表示設定では接続を確認できません。",
          "保存設定とランナーの接続は別です。",
          "過去の成績から現在の接続は判断できません。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/monitor-and-troubleshoot"
      },
      {
        "number": 75,
        "category": "組織での運用管理",
        "prompt": "セルフホステッドランナーで特定のジョブの処理を調べます。管理者がランナーの診断フォルダーで、そのジョブ専用の実行記録を探すときのファイル名の先頭は？",
        "choices": [
          "Runner_",
          "Worker_",
          "README",
          "LICENSE"
        ],
        "correct": 1,
        "reasons": [
          "ランナーアプリ自体の稼働記録です。",
          "ジョブごとの処理が記録されます。",
          "通常は使い方の案内です。",
          "利用条件を示すファイルです。"
        ],
        "reference": "https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/monitor-and-troubleshoot"
      },
      {
        "number": 76,
        "category": "組織での運用管理",
        "prompt": "同じ設定名に対して組織とリポジトリで異なる構成変数を登録しました。どちらも利用可能で、環境レベルの設定はありません。どちらの値が優先されますか？",
        "choices": [
          "両方を結合した値",
          "組織の値",
          "先に登録した値",
          "リポジトリの値"
        ],
        "correct": 3,
        "reasons": [
          "同じ名前でも値は自動結合されません。",
          "組織の値は個別設定で上書きできます。",
          "登録順では決まりません。",
          "より限定されたリポジトリの設定が優先されます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/variables"
      },
      {
        "number": 77,
        "category": "組織での運用管理",
        "prompt": "組織で使うワークフローの環境変数に共通の地域を指定しました。1つのステップだけ別の地域で確認し、次のステップでは元の値に戻したい。どこに同名の環境変数を指定しますか？",
        "choices": [
          "対象ステップのenv",
          "ジョブ全体のenv",
          "ワークフロー全体のenvを書き換える",
          "対象ステップの表示名"
        ],
        "correct": 0,
        "reasons": [
          "対象ステップの間だけその値が優先されます。",
          "同じジョブのほかのステップにも影響します。",
          "他のジョブの既定値まで変わります。",
          "表示名では環境変数の値は変わりません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 78,
        "category": "安全性と効率化",
        "prompt": "依存関係のキャッシュに完全一致するキーがありません。古いキャッシュも再利用可能で、足りない分は通常のインストールで補います。近いキーを順に探すための指定は？",
        "choices": [
          "working-directory",
          "retention-days",
          "timeout-minutes",
          "restore-keys"
        ],
        "correct": 3,
        "reasons": [
          "作業を始める場所です。",
          "保存期間に関する設定です。",
          "処理時間の上限です。",
          "候補のキーを優先順に指定して復元を試せます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching"
      },
      {
        "number": 79,
        "category": "安全性と効率化",
        "prompt": "検査結果を読むだけのジョブと、リリースを書き込むジョブがあります。書き込みが必要なのは後者だけです。権限をどこで分けますか？",
        "choices": [
          "リリース用のジョブ名にだけ公開と書く",
          "全ジョブに同じ書き込み権限を設定する",
          "ジョブごとのpermissionsで必要な範囲を指定する",
          "検査ジョブを先に動かすだけ"
        ],
        "correct": 2,
        "reasons": [
          "表示上の名前では権限は変わりません。",
          "検査側にも不要な書き込み権限が渡ります。",
          "ジョブごとに必要な権限を限定できます。",
          "実行順と付与される権限は別です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 80,
        "category": "安全性と効率化",
        "prompt": "同じリポジトリの定期テストと手動テストで同じ検証設備を使います。2つのワークフローで同時に設備を使わず、実行中の試験は最後まで続けたい。適切な組み合わせは？",
        "choices": [
          "別々の同時実行グループにする",
          "共通の同時実行グループを使い、実行中のキャンセルを無効にする",
          "共通グループで実行中のキャンセルを有効にする",
          "両方のタイムアウトを短くする"
        ],
        "correct": 1,
        "reasons": [
          "別グループ同士は同時に実行できます。",
          "同じリポジトリ内で設備を共有する実行を直列化し、進行中の試験を守れます。",
          "新しい実行で進行中の試験が止まる可能性があります。",
          "同時に使わない保証にはなりません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 81,
        "category": "実行とトラブルシューティング",
        "prompt": "同じジョブで単体テストと結合テストがそれぞれステップのサマリーに結果を書いた。正常終了後の表示は？",
        "choices": [
          "最後の結果だけ残る",
          "同じジョブの欄にまとまる",
          "別ジョブとして並ぶ",
          "ログだけに残る"
        ],
        "correct": 1,
        "reasons": [
          "書き込み先はステップごとに独立しています。",
          "各ステップの内容はジョブ単位で集約されます。",
          "ステップの追加でジョブは増えません。",
          "サマリーは実行の概要にも表示されます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands"
      },
      {
        "number": 82,
        "category": "ワークフローの作成と管理",
        "prompt": "リリース一覧の実行履歴に、毎回手動で選んだ製品名を表示したい。入力値を使う設定は？",
        "choices": [
          "最上位のname",
          "ジョブのname",
          "ステップのname",
          "run-name"
        ],
        "correct": 3,
        "reasons": [
          "ワークフロー自体の名称です。",
          "個別のジョブを識別します。",
          "処理の見出しに使います。",
          "実行ごとの表示名に入力値を含められます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 83,
        "category": "ワークフローの作成と管理",
        "prompt": "PR作成時は検査せず、レビュー可能になったイベントだけで検査したい。pull_requestで指定する項目は？",
        "choices": [
          "types",
          "branches",
          "paths",
          "permissions"
        ],
        "correct": 0,
        "reasons": [
          "ready_for_reviewという活動の種類を指定できます。",
          "対象ブランチを絞ります。",
          "変更ファイルで絞ります。",
          "トークンの権限を決めます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 84,
        "category": "ワークフローの作成と管理",
        "prompt": "配布用にvで始まるタグをプッシュしたときだけ起動したい。pushのどの条件を単独で使う？",
        "choices": [
          "branches",
          "paths",
          "tags",
          "branches-ignore"
        ],
        "correct": 2,
        "reasons": [
          "ブランチを対象にします。",
          "タグのプッシュではパス条件は評価されません。",
          "タグのパターンだけを指定するとブランチへのプッシュは対象外です。",
          "ブランチの除外では対象タグを指定できません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 85,
        "category": "ワークフローの作成と管理",
        "prompt": "既存のOSとバージョンの組に加え、特定の組だけ追加の検査フラグを渡したい。マトリックスのどの項目を使う？",
        "choices": [
          "exclude",
          "max-parallel",
          "include",
          "fail-fast"
        ],
        "correct": 2,
        "reasons": [
          "組を取り除きます。",
          "同時実行数を制限します。",
          "一致する組に追加の値を持たせられます。",
          "失敗時の他の処理の扱いを決めます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 86,
        "category": "実行とトラブルシューティング",
        "prompt": "テストは通常30分かかるが、事前の接続確認だけは2分で打ち切りたい。制限をどこに置く？",
        "choices": [
          "確認ステップのtimeout-minutes",
          "ジョブのtimeout-minutes",
          "環境の待機タイマー",
          "マトリックスの並列数"
        ],
        "correct": 0,
        "reasons": [
          "その処理だけに上限を設定できます。",
          "後続テストを含む総時間に適用されます。",
          "開始前に待つ時間です。",
          "個々の処理時間は制限しません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 87,
        "category": "実行とトラブルシューティング",
        "prompt": "失敗しても後続を許すステップで、許容処理を適用する前の成否を集計したい。steps内の対象ステップのどの値を見る？",
        "choices": [
          "conclusion",
          "outcome",
          "outputs",
          "job.status"
        ],
        "correct": 1,
        "reasons": [
          "許容処理を適用した後の結果です。",
          "失敗を許容する前の結果を保持します。",
          "ステップが公開した値で、自動の成否判定ではありません。",
          "ジョブ全体の状態です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts"
      },
      {
        "number": 88,
        "category": "実行とトラブルシューティング",
        "prompt": "同じ実行を再試行しても変わらず、別のワークフローの実行ともリポジトリ内で区別できる管理番号は？",
        "choices": [
          "github.run_number",
          "github.run_attempt",
          "github.sha",
          "github.run_id"
        ],
        "correct": 3,
        "reasons": [
          "ワークフローごとの連番で別の定義と重なり得ます。",
          "再試行すると増えます。",
          "同じコミットで複数の実行が可能です。",
          "リポジトリ内で実行を一意に識別し、再試行でも維持されます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts"
      },
      {
        "number": 89,
        "category": "実行とトラブルシューティング",
        "prompt": "PRで変更を取り込む側のブランチ名を報告したい。どれを使う？",
        "choices": [
          "github.base_ref",
          "github.head_ref",
          "github.ref",
          "github.repository"
        ],
        "correct": 0,
        "reasons": [
          "取り込み先のブランチ名です。",
          "変更を出した側です。",
          "通常の未マージPRではマージ用の参照です。",
          "所有者とリポジトリ名です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts"
      },
      {
        "number": 90,
        "category": "実行とトラブルシューティング",
        "prompt": "テスト結果の分類に、実際に動いたランナーのCPUアーキテクチャを記録したい。どれが適切？",
        "choices": [
          "runner.os",
          "runner.arch",
          "runner.name",
          "runner.temp"
        ],
        "correct": 1,
        "reasons": [
          "OSの種類です。",
          "X64やARM64などを示します。",
          "機器の識別名でCPUの表記は保証されません。",
          "一時ディレクトリの場所です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts"
      },
      {
        "number": 91,
        "category": "アクションの作成と保守",
        "prompt": "JavaScriptアクションの本処理の前に初期化ファイルを実行したい。公開アクションのメタデータで使う項目は？",
        "choices": [
          "runs.pre-if",
          "runs.main",
          "runs.post",
          "runs.pre"
        ],
        "correct": 3,
        "reasons": [
          "初期化を行う条件です。",
          "本処理のファイルです。",
          "終了時の処理です。",
          "本処理より前に実行するファイルを指定します。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax"
      },
      {
        "number": 92,
        "category": "アクションの作成と保守",
        "prompt": "公開アクションの古い入力欄を残しながら、使用した人に代替項目を警告で案内したい。入力定義のどの項目を使う？",
        "choices": [
          "description",
          "default",
          "deprecationMessage",
          "required"
        ],
        "correct": 2,
        "reasons": [
          "用途を文書化する欄です。",
          "省略時の値です。",
          "その入力の利用時に移行案内を警告として表示できます。",
          "入力が必須かどうかを示します。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax"
      },
      {
        "number": 93,
        "category": "アクションの作成と保守",
        "prompt": "コンテナアクションで使う既存の公開コンテナイメージを指定する項目は？",
        "choices": [
          "runs.args",
          "runs.entrypoint",
          "branding.icon",
          "runs.image"
        ],
        "correct": 3,
        "reasons": [
          "実行時に渡す引数です。",
          "起動するプログラムを指定します。",
          "一覧で使う図柄です。",
          "実行に使うイメージを指定します。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax"
      },
      {
        "number": 94,
        "category": "アクションの作成と保守",
        "prompt": "自作の複合アクションで、複数の処理を実行順に並べるメタデータの項目は？",
        "choices": [
          "inputs",
          "outputs",
          "runs.steps",
          "branding"
        ],
        "correct": 2,
        "reasons": [
          "呼び出し側から受け取る値です。",
          "呼び出し側へ返す値です。",
          "複合アクションの各処理を順番に定義します。",
          "表示用のアイコンや色です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax"
      },
      {
        "number": 95,
        "category": "アクションの作成と保守",
        "prompt": "複合アクションに同梱した定型文を読みたい。呼び出し元の作業場所とは別に、アクション自身の保存場所を示す値は？",
        "choices": [
          "github.workspace",
          "github.action_path",
          "runner.temp",
          "github.action_repository"
        ],
        "correct": 1,
        "reasons": [
          "ジョブの既定の作業場所です。",
          "複合アクション自身のディレクトリを示します。",
          "一時ファイルの場所です。",
          "所有者とリポジトリ名でありローカルパスではありません。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts"
      },
      {
        "number": 96,
        "category": "ワークフローの作成と管理",
        "prompt": "集計ジョブが直前の検査ジョブに直接依存している。検査がスキップされたかを判別するために見る値は？",
        "choices": [
          "needs内の検査ジョブのresult",
          "検査ジョブのoutputsの件数",
          "github.event_name",
          "runner.os"
        ],
        "correct": 0,
        "reasons": [
          "skippedを含む依存先の結果が分かります。",
          "出力がない正常処理もあります。",
          "起動のきっかけです。",
          "処理環境の種類です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts"
      },
      {
        "number": 97,
        "category": "ワークフローの作成と管理",
        "prompt": "再利用するワークフローの呼び出し側から真偽値を受けたい。workflow_callの入力で宣言する型は？",
        "choices": [
          "string",
          "number",
          "boolean",
          "choice"
        ],
        "correct": 2,
        "reasons": [
          "文字列として扱います。",
          "数量を渡す型です。",
          "真と偽を区別する型です。",
          "手動実行向けの選択形式です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 98,
        "category": "ワークフローの作成と管理",
        "prompt": "呼び出し先のジョブが作った版番号を、再利用可能なワークフローの外にも返したい。どこにジョブ出力との対応を定義する？",
        "choices": [
          "on.workflow_call.inputs",
          "on.workflow_call.outputs",
          "defaults.run",
          "concurrency"
        ],
        "correct": 1,
        "reasons": [
          "外から受け取る値です。",
          "呼び出し側に公開する出力を定義します。",
          "実行シェルなどの既定値です。",
          "同時実行を制御します。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      },
      {
        "number": 99,
        "category": "実行とトラブルシューティング",
        "prompt": "ログに残す識別子として、マトリックス全体のジョブ数を直接取得する値は？",
        "choices": [
          "strategy.job-total",
          "strategy.job-index",
          "strategy.max-parallel",
          "github.run_number"
        ],
        "correct": 0,
        "reasons": [
          "マトリックスで生成されるジョブの総数です。",
          "現在の組の通し番号です。",
          "同時に実行できる上限です。",
          "ワークフロー実行の連番です。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts"
      },
      {
        "number": 100,
        "category": "ワークフローの作成と管理",
        "prompt": "検査用コンテナをサービスとして起動し、VM上のテストから接続したい。サービスのポートをホストに公開する設定は？",
        "choices": [
          "サービスのenv",
          "サービスのvolumes",
          "ジョブのruns-on",
          "サービスのports"
        ],
        "correct": 3,
        "reasons": [
          "環境変数を渡す欄です。",
          "ファイルの保存場所をマウントします。",
          "処理を担当するランナーを指定します。",
          "コンテナのポートとホスト側を対応付けます。"
        ],
        "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
      }
    ]
  }
};
