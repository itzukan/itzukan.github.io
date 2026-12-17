window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "Argo CD",
        "prompt": "単一の Git リポジトリを参照する Argo CD アプリで自動同期を有効にした。保守作業でクラスタ側だけの設定が変わった。Git に新しいコミットがなくても、検出した差分を自動で宣言どおりに戻す設定はどれか。",
        "choices": [
          "自動削除（prune）",
          "自動修復（selfHeal）",
          "空の構成の許可（allowEmpty）",
          "失敗した同期のリトライ"
        ],
        "correct": 1,
        "reasons": [
          "Git から消えたリソースの削除を扱います。今回は既存の設定値の差分です。",
          "稼働中の状態だけが変化した場合にも、宣言した状態へ同期するようにします。",
          "管理対象がゼロになる構成を許可する設定です。",
          "失敗した同期の再試行を扱います。今回は変更後に同期を開始する条件を問っています。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
      },
      {
        "number": 2,
        "category": "Argo Workflows",
        "prompt": "帳票作成の前に、互いに依存しない東西の売上集計を並行して進めたい。Argo Workflows の steps でどうまとめるか。",
        "choices": [
          "東、西、帳票を別々の群に並べる",
          "三つを同じ群に置く",
          "東の次の群に西と帳票を置く",
          "東西を同じステップ群に置き、帳票作成を次の群に置く"
        ],
        "correct": 3,
        "reasons": [
          "集計が直列になり、並行できません。",
          "帳票が集計より先に始まり得ます。",
          "帳票が西の完了を待ちません。",
          "同じ群は並列実行でき、次の群は完了を待ちます。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/steps/"
      },
      {
        "number": 3,
        "category": "Argo Workflows",
        "prompt": "DAG で元画像の取得後に縮小と透かし処理を別々に行う。両方の成功後に公開用の一覧を作るには、一覧タスクの直接の依存先をどれにするか。",
        "choices": [
          "縮小と透かし処理の両方",
          "元画像の取得だけ",
          "縮小だけ",
          "依存先を指定せず最後に記載する"
        ],
        "correct": 0,
        "reasons": [
          "二つの枝が合流する条件を表せます。",
          "画像加工の完了を待ちません。",
          "透かし処理が遅れると間に合いません。",
          "DAG の実行順は記載順だけでは決まりません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/dag/"
      },
      {
        "number": 4,
        "category": "Argo Workflows",
        "prompt": "同じ集計用テンプレートを使い、実行ごとに対象月を文字列で指定したい。入力の受け渡しに適した組み合わせはどれか。",
        "choices": [
          "outputs.artifacts と保存先のパス",
          "entrypoint とテンプレート名だけ",
          "呼び出し元の arguments.parameters とテンプレートの inputs.parameters",
          "実行履歴の保持件数と期限"
        ],
        "correct": 2,
        "reasons": [
          "処理後のファイルを出力する設定です。",
          "開始地点は選べますが月は渡せません。",
          "引数として渡した月を入力値として参照できます。",
          "履歴を管理する情報です。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/parameters/"
      },
      {
        "number": 5,
        "category": "Argo Workflows",
        "prompt": "前の処理で作った画像ファイルを別の Pod で加工する。アーティファクト保管先は設定済みで共有ボリュームはない。適切な渡し方はどれか。",
        "choices": [
          "前の Pod のローカルパスだけを文字列で渡す",
          "出力アーティファクトを後続の入力アーティファクトに指定する",
          "両 Pod でファイル名を一致させる",
          "後続の開始を遅らせる"
        ],
        "correct": 1,
        "reasons": [
          "別の Pod にはそのファイルがありません。",
          "ファイル本体を保管先経由で受け渡せます。",
          "名前だけでは内容は移りません。",
          "待ち時間を増やしてもファイルは共有されません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/artifacts/"
      },
      {
        "number": 6,
        "category": "Argo Workflows",
        "prompt": "都道府県の固定リストを定義に直接書き、各要素について同じ処理を一度ずつ実行したい。Argo Workflows のどの項目を使うか。",
        "choices": [
          "retryStrategy",
          "parallelism",
          "dependencies",
          "withItems"
        ],
        "correct": 3,
        "reasons": [
          "失敗時などに再試行するための指定です。",
          "同時実行数を制限しますが要素は列挙しません。",
          "タスク間の前後関係を表します。",
          "列挙した各要素について処理を展開します。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/loops/"
      },
      {
        "number": 7,
        "category": "Argo Workflows",
        "prompt": "通常の成功と失敗のどちらでも、ワークフロー終了時に一度だけ集計結果を通知したい。適切な配置はどれか。",
        "choices": [
          "成功時だけ進む最終ステップに置く",
          "各並列タスクの末尾に置く",
          "ワークフローの onExit に通知テンプレートを指定する",
          "先頭のステップに置く"
        ],
        "correct": 2,
        "reasons": [
          "途中で失敗した場合に通知できません。",
          "複数回通知される可能性があります。",
          "終了時に成否を問わず終了処理を呼べます。",
          "開始時には最終結果が未確定です。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/exit-handlers/"
      },
      {
        "number": 8,
        "category": "Argo Workflows",
        "prompt": "毎朝の集計を定時に起動する。前日の集計がまだ実行中なら新しい回を開始せず、既存の処理も止めたくない。CronWorkflow の設定はどれか。",
        "choices": [
          "Allow にする",
          "concurrencyPolicy を Forbid にする",
          "Replace にする",
          "suspend を常時有効にする"
        ],
        "correct": 1,
        "reasons": [
          "重複する実行を許します。",
          "実行が重なる場合に新規起動を抑えます。",
          "既存の実行を置き換えます。",
          "前回が終わっていても定時起動しません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/cron-workflows/"
      },
      {
        "number": 9,
        "category": "Argo CD",
        "prompt": "Argo CD の自動同期で、Git から削除した管理対象リソースも削除したい。ほかのリソースは引き続き管理する。どの機能を有効にするか。",
        "choices": [
          "自動 prune",
          "selfHeal だけ",
          "allowEmpty だけ",
          "再試行回数の増加"
        ],
        "correct": 0,
        "reasons": [
          "宣言から外れた管理対象を同期時に削除します。",
          "クラスタ側の差分の修復だけでは自動削除を許可しません。",
          "全件削除の保護に関する設定で、自動削除自体は有効になりません。",
          "削除の方針は変わりません。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
      },
      {
        "number": 10,
        "category": "Argo CD",
        "prompt": "同じ Sync フェーズで設定を先に反映し、その後にアプリを配布する。アプリの sync-wave が 0 のとき設定側に指定する値はどれか。",
        "choices": [
          "-1",
          "0",
          "1",
          "10"
        ],
        "correct": 0,
        "reasons": [
          "小さい番号のウェーブが先に処理されます。",
          "同じウェーブになり段階を分けられません。",
          "アプリの後になります。",
          "大きい値ほど後になります。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
      },
      {
        "number": 11,
        "category": "Argo CD",
        "prompt": "全リソースの同期が成功し、正常と判定された後にだけ動作確認ジョブを起動したい。Argo CD のどのフックが合うか。",
        "choices": [
          "PreSync",
          "Sync",
          "PostSync",
          "SyncFail"
        ],
        "correct": 2,
        "reasons": [
          "反映前に動きます。",
          "反映と同じ段階です。",
          "同期成功と正常性確認の後に実行されます。",
          "同期失敗時の処理です。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
      },
      {
        "number": 12,
        "category": "Argo CD",
        "prompt": "一つの Git リポジトリに複数のアプリがある。Argo CD で同じブランチの中から対象のディレクトリを選ぶ項目はどれか。",
        "choices": [
          "source.repoURL",
          "source.targetRevision",
          "destination.namespace",
          "source.path"
        ],
        "correct": 3,
        "reasons": [
          "リポジトリ自体の場所です。",
          "ブランチなどの版を指定します。",
          "配布先の名前空間です。",
          "取得元の中の相対パスを指定します。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/application-specification/"
      },
      {
        "number": 13,
        "category": "Argo CD",
        "prompt": "自動スケーラーが管理する Deployment の replicas だけを Argo CD の差分比較から外し、イメージ変更は検出したい。適切な方法はどれか。",
        "choices": [
          "Deployment 全体を比較対象から外す",
          "ignoreDifferences で該当リソースの replicas のみ指定する",
          "自動同期だけを停止する",
          "更新間隔だけを長くする"
        ],
        "correct": 1,
        "reasons": [
          "イメージの差も確認できなくなります。",
          "比較から外す範囲を対象の項目に絞れます。",
          "同期の実行を止めても差分比較は残ります。",
          "検出の時期が変わるだけです。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/diffing/"
      },
      {
        "number": 14,
        "category": "Argo CD",
        "prompt": "複数の Argo CD アプリに共通して、許可する Git リポジトリと配布先をチーム単位で定めたい。どこにまとめるか。",
        "choices": [
          "Sync Wave",
          "PostSync フック",
          "AppProject",
          "リビジョン履歴の保持件数"
        ],
        "correct": 2,
        "reasons": [
          "適用順を定めるものです。",
          "同期後の処理を指定します。",
          "利用できる取得元や宛先をまとめて制約できます。",
          "保存する履歴の量を決めます。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/projects/"
      },
      {
        "number": 15,
        "category": "Argo Rollouts",
        "prompt": "Blue-Green 配布で一般利用者の接続先を旧版に保ちながら、担当者だけが候補版を検証する。候補版への接続先として指定するものはどれか。",
        "choices": [
          "previewService",
          "activeService",
          "scaleDownDelaySeconds",
          "revisionHistoryLimit"
        ],
        "correct": 0,
        "reasons": [
          "切り替え前の新版を確認するための経路です。",
          "昇格前は利用中の旧版へ導きます。",
          "旧版を縮小するまでの待機時間です。",
          "過去の版の保持数です。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/bluegreen/"
      },
      {
        "number": 16,
        "category": "Argo Rollouts",
        "prompt": "カナリア配布の途中で、担当者が判断するまで時間制限なしで次の段階への進行を止めたい。どのステップが適切か。",
        "choices": [
          "10分の pause",
          "setWeight を20にする",
          "setWeight を100にする",
          "期間を指定しない pause"
        ],
        "correct": 3,
        "reasons": [
          "時間が経過すれば進みます。",
          "配分を変更しますが待機条件にはなりません。",
          "新版への配分を最大にします。",
          "明示的に進めるまで待機できます。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/canary/"
      },
      {
        "number": 17,
        "category": "Argo Rollouts",
        "prompt": "複数回の配布で同じ成功率の測定条件を再利用したい。同じ名前空間で、測定方法と合否条件を定義して参照するものはどれか。",
        "choices": [
          "AnalysisRun",
          "ReplicaSet",
          "Service",
          "AnalysisTemplate"
        ],
        "correct": 3,
        "reasons": [
          "個々の実行と結果を表します。",
          "Pod の複製を管理します。",
          "通信先をまとめる役割です。",
          "評価のひな型を繰り返し利用できます。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/analysis/"
      },
      {
        "number": 18,
        "category": "Argo Rollouts",
        "prompt": "少数の Pod で新版を動かし、Pod 数の比率と独立してリクエストの5%を新版へ送る。Argo Rollouts で必要になる仕組みはどれか。",
        "choices": [
          "レプリカ数の比率だけで制御する",
          "対応するトラフィックルーターとの連携",
          "履歴の保存数を5にする",
          "待機時間を5分にする"
        ],
        "correct": 1,
        "reasons": [
          "少数では5%を表せない場合があります。",
          "レプリカ数に依存せず経路の重みを設定できます。",
          "通信配分には影響しません。",
          "時間は指定できますが比率は指定できません。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/traffic-management/"
      },
      {
        "number": 19,
        "category": "Argo Events",
        "prompt": "オブジェクト保存の通知を受けて Argo Events に取り込み、共通のイベント形式にして発行する入口はどれか。",
        "choices": [
          "EventBus",
          "Sensor",
          "EventSource",
          "Workflow"
        ],
        "correct": 2,
        "reasons": [
          "発行されたイベントを配送します。",
          "依存するイベントを待ち、条件に応じて処理を起こします。",
          "外部の出来事を受け取りイベントに変換します。",
          "起動される作業の手順を表します。"
        ],
        "reference": "https://argoproj.github.io/argo-events/concepts/event_source/"
      },
      {
        "number": 20,
        "category": "Argo Events",
        "prompt": "データ到着と承認の二つのイベントがそろうと集計ワークフローを起動したい。依存イベントと起動するトリガーを定義するのはどれか。",
        "choices": [
          "Sensor",
          "EventSource",
          "EventBus",
          "CronWorkflow"
        ],
        "correct": 0,
        "reasons": [
          "複数の依存条件を評価してトリガーを実行します。",
          "外部の出来事を取り込む役割です。",
          "イベントの配送を担います。",
          "時刻に基づいて実行を予定します。"
        ],
        "reference": "https://argoproj.github.io/argo-events/concepts/sensor/"
      },
      {
        "number": 21,
        "category": "Argo Events",
        "prompt": "ファイル受信を知らせる EventSource と、その通知を購読する複数の Sensor がある。個々の起動条件を変更せず、発行側と購読側の間でイベントを運ぶ共通部分を点検したい。どれが該当するか。",
        "choices": [
          "EventBus",
          "Trigger",
          "CronWorkflow",
          "AnalysisRun"
        ],
        "correct": 0,
        "reasons": [
          "EventSource が発行したイベントを Sensor へ届ける配送層です。",
          "条件が満たされたときに起こす処理を表します。",
          "時刻に基づいてワークフローを起動する仕組みです。",
          "配布時の評価の実行を表し、イベント配送は担いません。"
        ],
        "reference": "https://argoproj.github.io/argo-events/concepts/eventbus/"
      },
      {
        "number": 22,
        "category": "Argo Workflows",
        "prompt": "同じ名前空間に登録した WorkflowTemplate のワークフロー全体を新しい Workflow から参照し、実行ごとに引数だけ変えたい。どの項目を使うか。",
        "choices": [
          "entrypoint",
          "onExit",
          "parallelism",
          "workflowTemplateRef"
        ],
        "correct": 3,
        "reasons": [
          "開始するテンプレート名の指定で、外部定義全体の参照にはなりません。",
          "終了処理を指定します。",
          "並行実行数の上限です。",
          "登録済みの定義全体を参照して実行できます。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/workflow-templates/"
      },
      {
        "number": 23,
        "category": "Argo Workflows",
        "prompt": "複数の名前空間から同じ承認済みテンプレート定義を参照したい。名前空間ごとにコピーせずクラスタ単位で登録するリソースはどれか。",
        "choices": [
          "WorkflowTemplate",
          "ClusterWorkflowTemplate",
          "CronWorkflow",
          "Workflow"
        ],
        "correct": 1,
        "reasons": [
          "名前空間に属する定義です。",
          "クラスタの範囲で定義を共有できます。",
          "定時実行を管理します。",
          "個別の実行を表します。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/cluster-workflow-templates/"
      },
      {
        "number": 24,
        "category": "Argo Workflows",
        "prompt": "事前判定の出力が「差分あり」のときだけ変換ステップを実行する。差分なしは正常な分岐として扱う。適切な指定はどれか。",
        "choices": [
          "retryStrategy で再試行する",
          "parallelism を1にする",
          "when で判定結果を比較する",
          "変換を先頭に移す"
        ],
        "correct": 2,
        "reasons": [
          "失敗時の処理であり正常な分岐には使えません。",
          "同時実行数を制限しても分岐しません。",
          "条件が成立しない回はそのステップを飛ばせます。",
          "判定結果を受け取る前に実行されます。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/conditionals/"
      },
      {
        "number": 25,
        "category": "Argo Workflows",
        "prompt": "失敗が続くステップの retryStrategy.limit は 2。毎回再試行の対象となり、期限や別の制約はない。初回を含む最大実行回数は何回か。",
        "choices": [
          "3回",
          "2回",
          "1回",
          "4回"
        ],
        "correct": 0,
        "reasons": [
          "初回の1回に再試行の2回を加えます。",
          "再試行だけを数えています。",
          "許可された再試行を含めていません。",
          "3回目の再試行は上限を超えます。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/retrying-failed-or-errored-steps/"
      },
      {
        "number": 26,
        "category": "Argo Workflows",
        "prompt": "集計コンテナは標準出力に詳細ログを出し、件数だけを小さなファイルに書く。後続処理の引数として件数だけを渡す方法はどれか。",
        "choices": [
          "標準出力全体を result として渡す",
          "件数ファイルのパス文字列だけを渡す",
          "コンテナの終了コードを件数とみなす",
          "出力パラメーターの valueFrom.path に件数ファイルを指定する"
        ],
        "correct": 3,
        "reasons": [
          "件数だけが入ったファイルを読み取れません。",
          "パスは件数そのものではありません。",
          "終了状態と集計値は別の情報です。",
          "ファイルの中身を値として取り出せます。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/output-parameters/"
      },
      {
        "number": 27,
        "category": "Argo Workflows",
        "prompt": "ワークフローの途中で担当者の確認を待つ。承認の操作があるまで時間経過だけでは進ませたくない。どの構成が合うか。",
        "choices": [
          "duration を10分にした suspend",
          "終了ハンドラーだけで確認する",
          "duration を指定しない suspend ステップ",
          "再試行間隔を10分にする"
        ],
        "correct": 2,
        "reasons": [
          "確認前でも時間がたつと再開します。",
          "通常の処理が終わった後になります。",
          "明示的な再開を待つ段階を設けられます。",
          "失敗時の待ち時間で、承認待ちとは異なります。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/suspending/"
      },
      {
        "number": 28,
        "category": "Argo Workflows",
        "prompt": "先行タスクが毎日異なる店舗コードの JSON 配列を出力する。後続処理をその配列の要素ごとに展開するにはどれか。",
        "choices": [
          "withParam に配列の出力を渡す",
          "固定の店舗一覧を withItems に書く",
          "parallelism を店舗数と同じにする",
          "一つの引数に配列全体を渡して一度だけ起動する"
        ],
        "correct": 0,
        "reasons": [
          "実行中に決まるリストを反復できます。",
          "日ごとに変わる出力を反映できません。",
          "上限だけでは各店舗の入力を生成できません。",
          "ワークフロー上で店舗ごとのタスクに分かれません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/loops/"
      },
      {
        "number": 29,
        "category": "Argo CD",
        "prompt": "初回同期の宛先に指定した名前空間がまだない。作成は許可されており、名前空間のマニフェストを別途管理しない。使う同期オプションはどれか。",
        "choices": [
          "PruneLast=true",
          "CreateNamespace=true",
          "ApplyOutOfSyncOnly=true",
          "Validate=false"
        ],
        "correct": 1,
        "reasons": [
          "不要なリソースを削除する順序の指定です。",
          "宛先に指定した名前空間がなければ作成します。",
          "差分のあるリソースに適用を絞る設定です。",
          "検証動作の設定であり名前空間は作成しません。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-options/"
      },
      {
        "number": 30,
        "category": "Argo CD",
        "prompt": "通常の全体同期で、アプリを反映する前に前提条件を検査し、失敗なら同期を先に進めたくない。検査用ジョブをどこに配置するか。",
        "choices": [
          "PostSync フック",
          "PreSync フック",
          "SyncFail フック",
          "PostDelete フック"
        ],
        "correct": 1,
        "reasons": [
          "本体の反映が済んでから実行します。",
          "本体の同期前に実行され、失敗すれば同期を停止できます。",
          "すでに同期が失敗した場合の処理です。",
          "アプリ削除後の処理です。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
      },
      {
        "number": 31,
        "category": "Argo CD",
        "prompt": "同じ Git リポジトリの同じディレクトリから、検証済みの特定コミットを指定して配布したい。コミットの識別子を設定する場所はどれか。",
        "choices": [
          "source.path",
          "destination.server",
          "source.targetRevision",
          "metadata.name"
        ],
        "correct": 2,
        "reasons": [
          "リポジトリ内の場所を指定します。",
          "配布先クラスタを指定します。",
          "取得する Git の版を指定します。",
          "Application の名前です。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/application-specification/"
      },
      {
        "number": 32,
        "category": "Argo CD",
        "prompt": "AppProject で、クラスタスコープのリソースのうち作成を認める種類だけを列挙したい。使う項目はどれか。",
        "choices": [
          "namespaceResourceWhitelist",
          "destinations",
          "sourceRepos",
          "clusterResourceWhitelist"
        ],
        "correct": 3,
        "reasons": [
          "名前空間に属するリソース用です。",
          "配布先クラスタや名前空間を定めます。",
          "取得を認めるリポジトリを定めます。",
          "クラスタ単位のリソースの許可対象を指定します。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/projects/"
      },
      {
        "number": 33,
        "category": "Argo CD",
        "prompt": "自動同期と自動 prune を有効にしたアプリで、生成結果が意図せず空になった。allowEmpty は既定のまま。自動同期での全件削除はどう扱われるか。",
        "choices": [
          "空の生成結果による自動全件削除は保護機能で止まる",
          "prune が有効なら必ず全件削除される",
          "最後の1件だけ残る",
          "Git の削除コミットが自動で取り消される"
        ],
        "correct": 0,
        "reasons": [
          "誤って管理対象がゼロになる事態を防ぐ既定の保護があります。",
          "空の結果には追加の保護があります。",
          "件数を1件に調整する機能ではありません。",
          "クラスタへの反映を制御する機能で、Git の履歴は書き換えません。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
      },
      {
        "number": 34,
        "category": "Argo CD",
        "prompt": "HPA の spec.metrics をコントローラーが毎回同じ順に並べ替え、内容は同じでも差分が残る。比較項目を減らさずに解消する方法はどれか。",
        "choices": [
          "metrics 全体を比較から外す",
          "同期を繰り返すだけにする",
          "Git 側もコントローラーが採用する順序にそろえる",
          "同期失敗時の通知を増やす"
        ],
        "correct": 2,
        "reasons": [
          "本当の値の変更も見逃します。",
          "再び並べ替えられて差が残ります。",
          "並びの差を消しながら値の変更は検出できます。",
          "表示される差分の原因は変わりません。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/diffing/"
      },
      {
        "number": 35,
        "category": "Argo CD",
        "prompt": "同期に失敗したときだけ後片付け用ジョブを動かしたい。成功時は起動しない。どのフックが該当するか。",
        "choices": [
          "PreSync",
          "SyncFail",
          "PostSync",
          "PostDelete"
        ],
        "correct": 1,
        "reasons": [
          "同期の結果が決まる前に実行します。",
          "同期失敗を条件に実行されます。",
          "同期が成功し正常になった後に実行します。",
          "アプリ削除後に実行します。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
      },
      {
        "number": 36,
        "category": "Argo Rollouts",
        "prompt": "Blue-Green 配布で新版の準備が整っても担当者が昇格させるまで本番経路を切り替えない。どの設定が適切か。",
        "choices": [
          "autoPromotionEnabled を true にする",
          "scaleDownDelaySeconds を長くする",
          "previewReplicaCount を増やす",
          "autoPromotionEnabled を false にする"
        ],
        "correct": 3,
        "reasons": [
          "準備後の自動昇格を許可します。",
          "切り替え後の旧版縮小を遅らせます。",
          "検証用の台数を変えても昇格条件は変わりません。",
          "自動昇格を止めて判断を待てます。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/bluegreen/"
      },
      {
        "number": 37,
        "category": "Argo Rollouts",
        "prompt": "外部ルーターを使わないカナリア配布で総レプリカ数は10、setWeight は30。段階が安定し、指定比率を台数で表せるときの新版と旧版の内訳はどれか。",
        "choices": [
          "新版7、旧版3",
          "新版1、旧版9",
          "新版10、旧版0",
          "新版3、旧版7"
        ],
        "correct": 3,
        "reasons": [
          "新版と旧版の比率が逆です。",
          "新版が10%にとどまります。",
          "全台の切り替えが完了した状態です。",
          "10台の30%に当たる3台が新版です。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/canary/"
      },
      {
        "number": 38,
        "category": "Argo Rollouts",
        "prompt": "配布の進行を判定する通常の AnalysisRun が Inconclusive で終了した。成功とも失敗とも確定しなかったとき、Rollout の進行はどうなるか。",
        "choices": [
          "一時停止して判断を待つ",
          "成功として次へ進む",
          "必ず失敗として中止する",
          "分析の定義を自動削除する"
        ],
        "correct": 0,
        "reasons": [
          "判定不能のため自動で次の段階へ進みません。",
          "成功の判定は得られていません。",
          "Failed とは別の結果です。",
          "定義を消すための判定ではありません。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/analysis/"
      },
      {
        "number": 39,
        "category": "Argo Events",
        "prompt": "一つの入荷イベントについて、特急品または冷蔵品のどちらかに該当すれば通知したい。二つのデータ条件を組み合わせる dataLogicalOperator の設定値はどれか。",
        "choices": [
          "and",
          "OR",
          "or",
          "xor"
        ],
        "correct": 2,
        "reasons": [
          "両方を同時に満たす必要があります。",
          "指定値は小文字にする必要があります。",
          "少なくとも片方が成立すれば通過します。",
          "この設定でサポートされず、両方を満たす場合も意図と異なります。"
        ],
        "reference": "https://argoproj.github.io/argo-events/sensors/filters/data/"
      },
      {
        "number": 40,
        "category": "Argo Events",
        "prompt": "Sensor が受け取る注文イベントには数値の合計金額が入る。金額が1万円を超えたときだけ通知する。依存イベントのデータフィルターで適切な比較はどれか。",
        "choices": [
          "数値として 10000 以上",
          "数値として 10000 より大きい",
          "数値として 10000 と等しい",
          "金額の項目があることだけを確認する"
        ],
        "correct": 1,
        "reasons": [
          "ちょうど1万円の注文も含みます。",
          "10000 を含めず超過分だけを選べます。",
          "超えた注文が対象外になります。",
          "金額の大小を判定できません。"
        ],
        "reference": "https://argoproj.github.io/argo-events/sensors/filters/data/"
      }
    ]
  }
};
