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
      }
    ]
  }
};
