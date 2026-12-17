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
      },
      {
        "number": 41,
        "category": "Argo Rollouts",
        "prompt": "複数の名前空間で同じ品質検査のひな型を参照したい。各名前空間へのコピーを避けるため、どのリソースに定義するか。",
        "choices": [
          "AnalysisTemplate",
          "AnalysisRun",
          "ClusterAnalysisTemplate",
          "ClusterWorkflowTemplate"
        ],
        "correct": 2,
        "reasons": [
          "一つの名前空間に属します。",
          "個別の検査実行です。",
          "名前空間をまたいで参照できる分析定義です。",
          "ワークフローの共有定義で、配布の分析定義ではありません。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/analysis/"
      },
      {
        "number": 42,
        "category": "Argo Workflows",
        "prompt": "地域別の集計を独立した枝に分けた DAG で、ある地域の処理が失敗しても、ほかの地域の未開始タスクを進めたい。どの設定が合うか。",
        "choices": [
          "failFast を true にする",
          "failFast を false にする",
          "並列数を1にする",
          "再試行回数を0にする"
        ],
        "correct": 1,
        "reasons": [
          "失敗後の新しいタスクの開始を抑えます。",
          "失敗した枝とは独立した枝を最後まで進められます。",
          "同時実行数を制限しても失敗時の方針は変わりません。",
          "失敗した処理の再試行と他の枝の継続は別です。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/dag/"
      },
      {
        "number": 43,
        "category": "Argo CD",
        "prompt": "大量のリソースを管理する Argo CD アプリで、同期時に差分があるリソースだけを適用して API サーバーの負荷を減らしたい。適切な同期オプションはどれか。",
        "choices": [
          "PruneLast=true",
          "CreateNamespace=true",
          "Validate=false",
          "ApplyOutOfSyncOnly=true"
        ],
        "correct": 3,
        "reasons": [
          "削除の順序を調整します。",
          "宛先の名前空間を必要に応じて作成します。",
          "検証を省いても適用対象の選別にはなりません。",
          "同期済みのリソースを再適用せず、差分のあるものに絞ります。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-options/"
      },
      {
        "number": 44,
        "category": "Argo Workflows",
        "prompt": "同じ試算テンプレートを5回実行したい。個々の値を列挙せず、失敗時の再試行とも分けて回数を指定するにはどれか。",
        "choices": [
          "withSequence の count に5を指定",
          "parallelism に5を指定",
          "retryStrategy の limit に5を指定",
          "suspend の duration に5秒を指定"
        ],
        "correct": 0,
        "reasons": [
          "連番を生成し、各要素について一度ずつ実行します。",
          "同時実行の上限だけでは実行回数は決まりません。",
          "失敗時などの追加試行の上限です。",
          "待ち時間の指定で、繰り返しにはなりません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/loops/"
      },
      {
        "number": 45,
        "category": "Argo Workflows",
        "prompt": "同じ名前空間で一つのコントローラーが管理する複数の Workflow が、一台しかない印刷機を使う。印刷ステップだけを一度に一つに制限し、前処理は並行させたい。どの設計が合うか。",
        "choices": [
          "実行ごとに異なる名前の Mutex を使う",
          "各 Workflow の並列数を1にする",
          "Workflow 全体で共通の Mutex を使う",
          "印刷テンプレートに共通名の Mutex を設定する"
        ],
        "correct": 3,
        "reasons": [
          "別のロックなので同時に印刷できてしまいます。",
          "別々の Workflow の間では制限を共有できません。",
          "印刷と関係のない前処理まで待たせます。",
          "同じロックを取る印刷処理だけを排他制御できます。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/synchronization/"
      },
      {
        "number": 46,
        "category": "Argo Workflows",
        "prompt": "同じコントローラーが管理する同一名前空間の複数の Workflow から、同時に最大3件まで処理できる変換サービスを使う。空き枠はどの実行からも使いたい。何を共有するか。",
        "choices": [
          "一つの Mutex",
          "上限3のセマフォ",
          "各 Workflow で独立した上限3のセマフォ",
          "再試行回数3の設定"
        ],
        "correct": 1,
        "reasons": [
          "一度に1件となり、残りの枠を使えません。",
          "共通の枠を取得している処理を合計3件に制限できます。",
          "複数の実行を合算すると上限を超え得ます。",
          "同時処理数を制限する設定ではありません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/synchronization/"
      },
      {
        "number": 47,
        "category": "Argo Workflows",
        "prompt": "海外拠点の日次処理を現地の午前9時に実行する。夏時間が始まっても現地の9時を維持するため、CronWorkflow の時刻指定と組み合わせる設定はどれか。",
        "choices": [
          "UTC の同じ時刻に固定する",
          "実行履歴の保存数を増やす",
          "timezone に現地の地域名を指定する",
          "concurrencyPolicy を Forbid にする"
        ],
        "correct": 2,
        "reasons": [
          "現地との時差が変わると現地の実行時刻がずれます。",
          "履歴の保存と時刻の解釈は別です。",
          "地域の時刻規則に従って予定を解釈できます。",
          "実行の重なりを制御するもので時差は調整できません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/cron-workflows/"
      },
      {
        "number": 48,
        "category": "Argo Workflows",
        "prompt": "毎時の集計で、コントローラーの一時停止により開始時刻を逃した。予定から5分以内に復旧した場合だけ遅れて起動したい。どの設定が合うか。",
        "choices": [
          "startingDeadlineSeconds を300にする",
          "activeDeadlineSeconds を300にする",
          "5分ごとのスケジュールに変更する",
          "suspend を有効にする"
        ],
        "correct": 0,
        "reasons": [
          "予定時刻を過ぎてからの起動猶予を秒で指定します。",
          "開始した処理の実行時間を制限します。",
          "正常時にも余分な実行が発生します。",
          "定時起動自体を停止します。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/cron-workflows/"
      },
      {
        "number": 49,
        "category": "Argo Workflows",
        "prompt": "一つの Workflow に、全体の処理をまとめる daily と部品である fetch、report の三つのテンプレートがある。最初に daily を実行するためにどこへ名前を指定するか。",
        "choices": [
          "spec.entrypoint",
          "metadata.generateName",
          "spec.onExit",
          "最初のテンプレートの説明文"
        ],
        "correct": 0,
        "reasons": [
          "ワークフローの開始地点を指定します。",
          "生成するリソース名の接頭辞です。",
          "通常処理の終了時に呼ぶテンプレートです。",
          "記述順や説明文では開始地点を選べません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/steps/"
      },
      {
        "number": 50,
        "category": "Argo Workflows",
        "prompt": "データ変換と帳票出力を順に実行する。ステップごとではなく、開始から合計30分で Workflow を打ち切りたい。適切な指定はどれか。",
        "choices": [
          "各コンテナにそれぞれ1800秒の上限を付ける",
          "終了後に30分間履歴を残す",
          "Workflow の spec.activeDeadlineSeconds を1800にする",
          "開始予定時刻からの猶予を1800秒にする"
        ],
        "correct": 2,
        "reasons": [
          "順番に動くため合計30分を超え得ます。",
          "実行中の処理時間を制限しません。",
          "ワークフロー全体の実行時間に上限を設けます。",
          "開始が遅れた場合の扱いで、実行中の期限ではありません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/timeouts/"
      },
      {
        "number": 51,
        "category": "Argo CD",
        "prompt": "Argo CD で新しい構成に切り替える。不要になった旧リソースの削除は、ほかのウェーブが正常に完了した後にまとめたい。削除は許可済みである。どの同期オプションを使うか。",
        "choices": [
          "Prune=false",
          "CreateNamespace=true",
          "ApplyOutOfSyncOnly=true",
          "PruneLast=true"
        ],
        "correct": 3,
        "reasons": [
          "削除を後回しにするのではなく抑止します。",
          "宛先の名前空間の作成を扱います。",
          "適用する対象を絞りますが削除順は指定しません。",
          "不要なリソースの削除を最後の暗黙のウェーブに回します。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-options/"
      },
      {
        "number": 52,
        "category": "Argo CD",
        "prompt": "既存 Deployment の replicas は別のコントローラーが管理し、Argo CD の ignoreDifferences に登録済み。イメージ更新の同期時にも、この項目を適用対象から外したい。何を追加するか。",
        "choices": [
          "PruneLast=true",
          "RespectIgnoreDifferences=true",
          "同期の再試行回数を増やす",
          "比較対象からの除外指定だけを残す"
        ],
        "correct": 1,
        "reasons": [
          "不要なリソースの削除順を変更します。",
          "すでに存在するリソースの同期時にも除外指定を反映します。",
          "反映するフィールドは変わりません。",
          "既定では比較時の除外だけで同期時の適用までは制御できません。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-options/"
      },
      {
        "number": 53,
        "category": "Argo CD",
        "prompt": "同じ固定名のフック用 Job を同期ごとに作り直す。次の Job を作成する直前に前回のものを削除したい。対応するフック削除方針はどれか。",
        "choices": [
          "HookSucceeded",
          "HookFailed",
          "BeforeHookCreation",
          "PostSync"
        ],
        "correct": 2,
        "reasons": [
          "成功したときに削除するため、次回の直前まで残せません。",
          "失敗したときだけ削除します。",
          "新しいフックの作成前に既存のものを削除します。",
          "実行する段階を表し、削除時点は指定しません。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
      },
      {
        "number": 54,
        "category": "Argo CD",
        "prompt": "検証用のフックが成功したらすぐに片付け、失敗した場合は調査用に残したい。どの削除方針を単独で指定するか。",
        "choices": [
          "HookFailed",
          "HookSucceeded",
          "BeforeHookCreation",
          "SyncFail"
        ],
        "correct": 1,
        "reasons": [
          "調査したい失敗時の記録を削除してしまいます。",
          "成功したフックを削除対象にします。",
          "次の作成直前まで成功したものも残ります。",
          "同期失敗時に動かすフックの種類です。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
      },
      {
        "number": 55,
        "category": "Argo CD",
        "prompt": "Argo CD の複数ソースを使う Application で、二つのソースが同じグループ・種類・名前空間・名前の ConfigMap を生成した。どのように扱われるか。",
        "choices": [
          "先に指定したソースが常に優先される",
          "二つのデータ項目を自動で結合する",
          "異なる名前の二つの ConfigMap に分かれる",
          "後に指定したソースが優先され、重複の警告が出る"
        ],
        "correct": 3,
        "reasons": [
          "優先する順序が逆です。",
          "同一リソースの内容をキーごとに合成する仕組みではありません。",
          "重複しても名前が自動で変更されるわけではありません。",
          "同一リソースには後のソースが優先され、RepeatedResourceWarning が出ます。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/multiple_sources/"
      },
      {
        "number": 56,
        "category": "Argo Rollouts",
        "prompt": "Blue-Green 配布で通信先を新版に切り替えた直後、経路の更新が全ノードに伝わるまで旧版の Pod を短時間残したい。どの項目を調整するか。",
        "choices": [
          "scaleDownDelaySeconds",
          "previewReplicaCount",
          "autoPromotionSeconds",
          "revisionHistoryLimit"
        ],
        "correct": 0,
        "reasons": [
          "切り替え後に旧版を縮小するまでの時間を設けます。",
          "昇格前の候補版の台数を指定します。",
          "昇格するまでの待ち時間です。",
          "保持する過去の版の数であり、稼働時間ではありません。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/bluegreen/"
      },
      {
        "number": 57,
        "category": "Argo Rollouts",
        "prompt": "本番は20台必要だが、Blue-Green 配布で昇格を待つ間の候補版は2台で検証したい。昇格時には必要台数まで増やす。どれを指定するか。",
        "choices": [
          "Rollout 全体の replicas を2にする",
          "previewReplicaCount を2にする",
          "scaleDownDelaySeconds を2にする",
          "revisionHistoryLimit を2にする"
        ],
        "correct": 1,
        "reasons": [
          "通常運用で必要な20台の指定まで変わります。",
          "候補版だけを少ない台数で待機させられます。",
          "旧版を縮小するまでの秒数です。",
          "保存する版数であり、台数ではありません。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/bluegreen/"
      },
      {
        "number": 58,
        "category": "Argo Rollouts",
        "prompt": "Argo Rollouts で成功率を判定に使っている。新しい遅延指標も試しに評価し、測定結果は見たいが、遅延指標の不合格で配布を止めたくない。どうするか。",
        "choices": [
          "遅延指標だけを dryRun に指定する",
          "全指標を dryRun にする",
          "遅延指標を定義から外す",
          "成功率のしきい値だけを緩める"
        ],
        "correct": 0,
        "reasons": [
          "測定しながら判定への影響を除けます。",
          "既存の成功率まで判定に使えなくなります。",
          "試験的な測定結果が得られません。",
          "遅延指標の判定への影響は残ります。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/analysis/"
      },
      {
        "number": 59,
        "category": "Argo Events",
        "prompt": "Argo Events で、倉庫Aまたは倉庫Bの入荷通知に加え、必ず本部の承認が必要である。A、B、承認を依存イベントとすると、適切なトリガー条件はどれか。",
        "choices": [
          "A または（B かつ 承認）",
          "A かつ B かつ 承認",
          "（A かつ B）または 承認",
          "（A または B）かつ 承認"
        ],
        "correct": 3,
        "reasons": [
          "A だけで成立してしまいます。",
          "両倉庫の通知が必要になり条件が厳しすぎます。",
          "承認だけでも成立してしまいます。",
          "どちらの倉庫の場合も承認が必要です。"
        ],
        "reference": "https://argoproj.github.io/argo-events/sensors/trigger-conditions/"
      },
      {
        "number": 60,
        "category": "Argo Events",
        "prompt": "日ごとの締め処理で、売上確定と在庫確定の両方が必要である。前日の売上確定だけが残り、翌日の在庫確定と組み合わされるのを防ぎたい。Sensor で何を設定するか。",
        "choices": [
          "条件を「または」に変更する",
          "イベントの到着順だけを入れ替える",
          "営業日の境界で conditionsReset により条件をリセットする",
          "通知先の名前を日ごとに変える"
        ],
        "correct": 2,
        "reasons": [
          "片方の通知だけで起動してしまいます。",
          "前日分の成立状態は消えません。",
          "次の営業日に前日の成立状態を持ち越さずに済みます。",
          "トリガーの条件をリセットすることにはなりません。"
        ],
        "reference": "https://argoproj.github.io/argo-events/sensors/trigger-conditions/"
      },
      {
        "number": 61,
        "category": "Argo Workflows",
        "prompt": "画像の展開と加工を別の Pod で順番に行う。動的なストレージ確保が利用でき、実行ごとに専用の PVC を作って両ステップで共有したい。どの構成が合うか。",
        "choices": [
          "各 Pod に独立した emptyDir を用意する",
          "両方の作業ディレクトリのパスだけをそろえる",
          "毎回同じ既存 PVC を全実行で使う",
          "volumeClaimTemplates で PVC を要求し両ステップに同じボリュームをマウントする"
        ],
        "correct": 3,
        "reasons": [
          "別の Pod の emptyDir は共有されません。",
          "パスだけでは保存領域は共有されません。",
          "実行ごとに独立した PVC を確保する条件を満たしません。",
          "Workflow ごとに確保した領域をその実行の複数ステップから利用できます。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/volumes/"
      },
      {
        "number": 62,
        "category": "Argo Workflows",
        "prompt": "複数のテンプレートで、実行時に一度だけ指定した集計対象月を共通利用したい。Workflow の arguments.parameters に month を定義した。どの参照が適切か。",
        "choices": [
          "workflow.name",
          "workflow.parameters.month",
          "workflow.status",
          "inputs.parameters.month と書くだけで自動継承する"
        ],
        "correct": 1,
        "reasons": [
          "実行の名前であり対象月ではありません。",
          "ワークフロー全体の引数を名前で参照します。",
          "実行の成否などを示します。",
          "テンプレートの入力として使う場合は引数の受け渡しが必要です。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/parameters/"
      },
      {
        "number": 63,
        "category": "Argo Workflows",
        "prompt": "Argo Workflows の script テンプレートが標準出力に短い集計値だけを書いた。ファイルや出力パラメーターを別途定義せず、後続ステップから取得できる出力はどれか。",
        "choices": [
          "outputs.result",
          "outputs.exitCode",
          "inputs.parameters",
          "workflow.duration"
        ],
        "correct": 0,
        "reasons": [
          "スクリプトの標準出力が結果として取得されます。",
          "終了コードは処理の成否などを示し、印字した値とは異なります。",
          "処理の前に渡す入力です。",
          "処理の経過時間です。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/scripts-and-results/"
      },
      {
        "number": 64,
        "category": "Argo Workflows",
        "prompt": "終了ハンドラーでワークフロー全体の成功と失敗に応じて通知文を変えたい。分岐に使う組み込みの値はどれか。",
        "choices": [
          "workflow.name",
          "workflow.duration",
          "workflow.status",
          "workflow.parameters.month"
        ],
        "correct": 2,
        "reasons": [
          "実行を識別しますが成否は分かりません。",
          "所要時間だけでは成否を判断できません。",
          "終了時の実行結果を参照できます。",
          "利用者が指定した対象月で、処理結果ではありません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/exit-handlers/"
      },
      {
        "number": 65,
        "category": "Argo Workflows",
        "prompt": "DAG の検品タスクは when の条件が偽のため実行されなかった。この場合だけ代替処理を起動したい。拡張依存条件で見る結果はどれか。",
        "choices": [
          "Omitted",
          "Failed",
          "Succeeded",
          "Skipped"
        ],
        "correct": 3,
        "reasons": [
          "depends の条件が成立しなかった状態です。",
          "実行した処理が失敗した場合です。",
          "実行して成功した状態です。",
          "when の条件が成立しなかった状態です。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/enhanced-depends-logic/"
      },
      {
        "number": 66,
        "category": "Argo Workflows",
        "prompt": "DAG で複数店舗のデータをループ取得する。全店舗の成功を必須とせず、成功した店舗が一つ以上あれば速報を作る。このループタスクに対する依存条件はどれか。",
        "choices": [
          "AllFailed",
          "AnySucceeded",
          "Skipped",
          "Omitted"
        ],
        "correct": 1,
        "reasons": [
          "すべて失敗した場合の条件です。",
          "ループ内で少なくとも一つ成功したことを表します。",
          "条件によって実行されなかった状態です。",
          "依存条件を満たさず省かれた状態です。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/enhanced-depends-logic/"
      },
      {
        "number": 67,
        "category": "Argo Workflows",
        "prompt": "既存の DAG の一つのタスクだけで、同じ名前空間の WorkflowTemplate にある変換テンプレートを呼びたい。どこに参照を書くか。",
        "choices": [
          "Workflow 全体の workflowTemplateRef だけ",
          "そのタスクの dependencies",
          "そのタスクの templateRef",
          "Workflow の onExit"
        ],
        "correct": 2,
        "reasons": [
          "ワークフロー全体を参照するため、個別のタスクを指定できません。",
          "実行前に待つタスクを表します。",
          "外部定義の名前と使いたいテンプレートを指定できます。",
          "通常処理の途中ではなく終了時の処理になります。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/workflow-templates/"
      },
      {
        "number": 68,
        "category": "Argo CD",
        "prompt": "Argo CD の Application を削除するとき、管理している PVC だけは引き続き保管したい。PVC に指定する同期オプションはどれか。",
        "choices": [
          "PruneLast=true",
          "CreateNamespace=true",
          "Validate=false",
          "Delete=false"
        ],
        "correct": 3,
        "reasons": [
          "同期時の削除順を調整するものです。",
          "宛先の名前空間を作成する設定です。",
          "適用時の検証に関する指定です。",
          "アプリ削除に伴うリソース削除から対象を外します。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-options/"
      },
      {
        "number": 69,
        "category": "Argo CD",
        "prompt": "Git の整理で重要なリソースの定義が消えても、通常同期で削除する前に担当者の確認を求めたい。確認後は削除できるようにする。適切な指定はどれか。",
        "choices": [
          "Prune=confirm",
          "Prune=false",
          "PruneLast=true",
          "Delete=confirm"
        ],
        "correct": 0,
        "reasons": [
          "同期時の削除に明示的な承認を要求します。",
          "削除を抑止する指定で、承認待ちにはなりません。",
          "削除の順序を変えるだけです。",
          "Application 自体を削除する場合の確認です。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-options/"
      },
      {
        "number": 70,
        "category": "Argo CD",
        "prompt": "別の Argo CD Application がすでに管理している同じリソースを、誤って新しいアプリにも含めた。この競合を検出したら同期を失敗させたい。適切な設定はどれか。",
        "choices": [
          "FailOnSharedResource=true",
          "ApplyOutOfSyncOnly=true",
          "PruneLast=true",
          "CreateNamespace=true"
        ],
        "correct": 0,
        "reasons": [
          "他のアプリの管理対象との重複を同期失敗として扱います。",
          "差分の有無で対象を絞る設定です。",
          "不要なリソースを削除する順序の設定です。",
          "名前空間の有無に対応する設定です。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-options/"
      },
      {
        "number": 71,
        "category": "Argo CD",
        "prompt": "担当者が Argo CD の画面で一つの Deployment だけを選択して同期した。通常の全体同期で動く PreSync ジョブが今回は起動しなかった。まず考えるべき理由はどれか。",
        "choices": [
          "PreSync は初回の配布でしか動かない",
          "PreSync は同期成功後にだけ動く",
          "個別リソースの選択同期ではフックが実行されない",
          "Deployment はフックを含むアプリで扱えない"
        ],
        "correct": 2,
        "reasons": [
          "通常の全体同期では次回以降も使用できます。",
          "成功後のフックは PostSync です。",
          "フックが必要な処理では全体同期との違いに注意します。",
          "リソースの種類に起因する制限ではありません。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
      },
      {
        "number": 72,
        "category": "Argo CD",
        "prompt": "複数の取得元を使うように Application を変更した。新しい sources 一覧と旧来の単数形の source が両方残っている。どの定義が使われるか。",
        "choices": [
          "source だけ",
          "sources の一覧だけ",
          "source を一覧の先頭に自動追加する",
          "更新時刻の新しい方だけ"
        ],
        "correct": 1,
        "reasons": [
          "複数形の指定が優先されます。",
          "複数形が指定されると単数形は無視されます。",
          "単数形は一覧へ追加されません。",
          "フィールドごとの更新時刻で決まりません。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/multiple_sources/"
      },
      {
        "number": 73,
        "category": "Argo CD",
        "prompt": "Argo CD の宛先は team-a。マニフェストに名前空間の指定がない Service と、team-b を明示した ConfigMap がある。両方の宛先が許可され追加の変換もない。配置先は順にどこか。",
        "choices": [
          "両方 team-a",
          "両方 team-b",
          "default と team-b",
          "team-a と team-b"
        ],
        "correct": 3,
        "reasons": [
          "明示した team-b まで上書きするわけではありません。",
          "ConfigMap の指定は Service に伝わりません。",
          "Service にはアプリの宛先が使われます。",
          "宛先の既定値は名前空間の指定がない対象に使われます。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/application-specification/"
      },
      {
        "number": 74,
        "category": "Argo CD",
        "prompt": "自動同期の再試行を待つ間に、追跡中のブランチへ修正版が入った。再試行の際に新しい版を取り込めるようにする設定はどれか。",
        "choices": [
          "再試行回数だけを増やす",
          "同期ウェーブの番号を下げる",
          "syncPolicy.retry.refresh を true にする",
          "履歴保持数を増やす"
        ],
        "correct": 2,
        "reasons": [
          "回数を変えるだけでは版の更新を指定できません。",
          "反映順序の変更です。",
          "再試行中に新しいリビジョンを反映できます。",
          "過去の版の保存数が変わります。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
      },
      {
        "number": 75,
        "category": "Argo Rollouts",
        "prompt": "Blue-Green 配布で候補版への検証リクエストの成功率を測り、合格してから一般利用者の通信を切り替えたい。分析の指定先はどれか。",
        "choices": [
          "prePromotionAnalysis",
          "postPromotionAnalysis",
          "scaleDownDelaySeconds",
          "previewReplicaCount"
        ],
        "correct": 0,
        "reasons": [
          "通信を切り替える前の品質判定です。",
          "切り替えた後に分析します。",
          "旧版の台数を減らすまでの猶予です。",
          "検証用の台数で、成否を判定しません。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/bluegreen/"
      },
      {
        "number": 76,
        "category": "Argo Rollouts",
        "prompt": "Blue-Green 配布で一般利用者の通信を新版へ切り替えた直後、postPromotionAnalysis が Failed になった。旧安定版はまだ稼働中である。通信はどうなるか。",
        "choices": [
          "新版に固定して分析結果だけ残す",
          "昇格処理を中止して旧安定版へ戻す",
          "必ず新旧に半分ずつ流す",
          "両方への通信を停止する"
        ],
        "correct": 1,
        "reasons": [
          "通常の判定に使う分析なので配布に影響します。",
          "切り替え後の分析失敗時には以前の安定版へ通信を戻します。",
          "均等配分はこの失敗時の動作ではありません。",
          "旧安定版へ戻すため両方は停止しません。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/bluegreen/"
      },
      {
        "number": 77,
        "category": "Argo Rollouts",
        "prompt": "配布中の品質分析で、成功率を1分ごとに合計5回測りたい。途中終了条件には該当しない。メトリクスの設定はどれか。",
        "choices": [
          "interval が5分、count が1",
          "interval が1分、count が5",
          "initialDelay が1分、count が5だけ",
          "interval が1分、failureLimit が5だけ"
        ],
        "correct": 1,
        "reasons": [
          "測定が1回だけです。",
          "測定間隔と測定回数を指定します。",
          "最初の待ち時間は測定間隔ではありません。",
          "失敗の許容条件と測定回数は別です。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/analysis/"
      },
      {
        "number": 78,
        "category": "Argo Events",
        "prompt": "Argo Events で、届いた注文イベントのデータ本体にある注文番号を Workflow の引数へ渡したい。パラメーターの取得元で本体の項目を指定するのはどれか。",
        "choices": [
          "contextKey",
          "dest",
          "dependencyName だけ",
          "dataKey"
        ],
        "correct": 3,
        "reasons": [
          "イベントの識別情報などのコンテキストを参照します。",
          "取得元ではなく書き込み先を指定します。",
          "どの依存イベントを使うかは決まりますが項目を選べません。",
          "イベントデータ内の値を選択します。"
        ],
        "reference": "https://argoproj.github.io/argo-events/tutorials/02-parameterization/"
      },
      {
        "number": 79,
        "category": "Argo Events",
        "prompt": "通知用の引数にイベントの任意項目である支店名を渡している。項目がない場合も通知を行い「支店未指定」と表示したい。どの設定が合うか。",
        "choices": [
          "支店名がないイベントをフィルターで除外する",
          "dest を支店未指定に変更する",
          "パラメーター取得元の value に既定値を置く",
          "イベントの再送回数を増やす"
        ],
        "correct": 2,
        "reasons": [
          "通知自体が行われません。",
          "値ではなく書き込み先が変わります。",
          "指定したキーから値を取得できない場合の代替値になります。",
          "欠けている支店名を補えません。"
        ],
        "reference": "https://argoproj.github.io/argo-events/tutorials/02-parameterization/"
      },
      {
        "number": 80,
        "category": "Argo Events",
        "prompt": "商品コードが文字列で届く。先頭が JP- で、その後に数字が3桁だけ続くコードを Sensor で選びたい。どの判定が適切か。",
        "choices": [
          "文字列のデータフィルターで先頭から末尾までの形式を正規表現で指定する",
          "JP- を含むかだけを確認する",
          "コード全体を数値として比較する",
          "コードの項目が存在することだけを確認する"
        ],
        "correct": 0,
        "reasons": [
          "接頭辞と数字の桁数の両方を確認できます。",
          "先頭位置と数字の桁数を確認できません。",
          "英字を含む文字列の形式を判別できません。",
          "値の書式までは確認できません。"
        ],
        "reference": "https://argoproj.github.io/argo-events/sensors/filters/data/"
      },
      {
        "number": 81,
        "category": "Argo Workflows",
        "prompt": "結合テストのため一時的なサービスを daemon として起動した。呼び出したテンプレートの外ではそのサービスを使わない。Argo Workflows が自動で片付けるタイミングはいつか。",
        "choices": [
          "サービスが初めて利用可能になったとき",
          "最初のリクエストが完了したとき",
          "呼び出し元のテンプレートのスコープを抜けたとき",
          "次回の同名ワークフローが開始したとき"
        ],
        "correct": 2,
        "reasons": [
          "準備完了後に後続のテストから利用できます。",
          "リクエスト件数で終了する仕組みではありません。",
          "起動したテンプレートのスコープを抜ける際に自動で終了します。",
          "次の実行を待つ必要はありません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/daemon-containers/"
      },
      {
        "number": 82,
        "category": "Argo Workflows",
        "prompt": "店舗ごとの処理は成功したが、ループ全体の outputs.result を JSON 配列として集めると解析エラーになる。一部の店舗だけ標準出力が「完了：12件」という生の文章だった。何を直すか。",
        "choices": [
          "ループの並列数を1にする",
          "出力順を店舗番号順にする",
          "最後の店舗だけ JSON にする",
          "各反復の結果を有効な JSON にそろえる"
        ],
        "correct": 3,
        "reasons": [
          "直列でも文章の形式は変わりません。",
          "順序を変えても不正な要素が残ります。",
          "途中の要素も解析対象です。",
          "配列にまとめる各要素が JSON として読める必要があります。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/loops/"
      },
      {
        "number": 83,
        "category": "Argo Workflows",
        "prompt": "対応する保管先を使い、一時成果物を Workflow 完了後のレビュー中は残し、Workflow 自体が削除されたときに片付けたい。適切な指定はどれか。",
        "choices": [
          "artifactGC の OnWorkflowDeletion",
          "OnWorkflowCompletion",
          "Never",
          "Pod の終了時にローカルファイルだけ削除する"
        ],
        "correct": 0,
        "reasons": [
          "実行記録を削除する時点に合わせて成果物を削除します。",
          "完了時に削除されレビューに使えません。",
          "自動削除の対象になりません。",
          "保管先に出力した成果物は残ります。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/artifacts/"
      },
      {
        "number": 84,
        "category": "Argo Workflows",
        "prompt": "通常のコンテナステップで、主コンテナの業務エラーによる終了は再試行せず、初期化コンテナの失敗やコントローラーのエラーだけ再試行したい。追加の条件式を使わない場合の retryPolicy はどれか。",
        "choices": [
          "OnFailure",
          "OnError",
          "Always",
          "再試行を無効にする"
        ],
        "correct": 1,
        "reasons": [
          "主コンテナの失敗を対象にします。",
          "初期化や待機コンテナの失敗、コントローラーのエラーなどが対象です。",
          "業務エラーによる失敗まで対象になります。",
          "初期化時のエラーにも対応できません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/retries/"
      },
      {
        "number": 85,
        "category": "Argo Workflows",
        "prompt": "短時間の混雑で処理が失敗すると、すぐに再試行が集中する。再試行の上限回数は変えず、待ち時間を段階的に延ばすにはどこを調整するか。",
        "choices": [
          "retryStrategy.limit だけ",
          "activeDeadlineSeconds だけ",
          "retryStrategy.backoff の初期待ち時間と倍率",
          "テンプレートの名前だけ"
        ],
        "correct": 2,
        "reasons": [
          "試行回数の上限が変わります。",
          "実行を打ち切る期限です。",
          "待ち時間を設定し、倍率を1より大きくすると間隔を延ばせます。",
          "実行間隔を決める情報ではありません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/retries/"
      },
      {
        "number": 86,
        "category": "Argo Workflows",
        "prompt": "毎日の CronWorkflow で、成功分は直近2件、失敗分は調査用に直近8件の Workflow を残す。どの指定が適切か。",
        "choices": [
          "成功を8、失敗を2にする",
          "成功も失敗も5にする",
          "再試行上限を8にする",
          "successfulJobsHistoryLimit を2、failedJobsHistoryLimit を8"
        ],
        "correct": 3,
        "reasons": [
          "必要な件数が逆です。",
          "合計が同じでも失敗分を8件残せません。",
          "再試行回数は過去の実行記録の保持件数ではありません。",
          "結果ごとに別の保持件数を設定できます。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/cron-workflows/"
      },
      {
        "number": 87,
        "category": "Argo Workflows",
        "prompt": "主コンテナが同じ Pod のサイドカーの提供する検証サービスを使う。起動直後だけ接続準備が間に合わない。何を基準にテストを始めるべきか。",
        "choices": [
          "定義ファイルで先に書けば準備済みとみなす",
          "サービスが応答可能になったことを確認してから始める",
          "主コンテナの起動直後に必ず始める",
          "サイドカーの終了を待って始める"
        ],
        "correct": 1,
        "reasons": [
          "記載順だけでは応答可能な時点を保証できません。",
          "コンテナの起動順や準備時間のばらつきに対応できます。",
          "サービスの準備が終わっていないことがあります。",
          "終了すると検証サービスを使えません。"
        ],
        "reference": "https://argo-workflows.readthedocs.io/en/stable/walk-through/sidecars/"
      },
      {
        "number": 88,
        "category": "Argo CD",
        "prompt": "Argo CD で大きなリソースを管理する。クライアント側の適用で直前の構成を保存する注釈がサイズ上限を超えた。注釈に構成全体を保存しない適用方式はどれか。",
        "choices": [
          "PruneLast=true",
          "CreateNamespace=true",
          "ServerSideApply=true",
          "同期間隔を長くする"
        ],
        "correct": 2,
        "reasons": [
          "削除の順序を変える指定です。",
          "名前空間の作成を扱います。",
          "サーバー側で適用し、従来の最終適用構成の注釈に依存しません。",
          "構成の大きさは変わりません。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-options/"
      },
      {
        "number": 89,
        "category": "Argo CD",
        "prompt": "承認済みの別コントローラーが後から CRD を作成する。Argo CD の同期対象にはその CRD が含まれず、型がまだ未登録のため事前のドライランが失敗する。この場合に限定して事前確認を省略する指定はどれか。",
        "choices": [
          "SkipDryRunOnMissingResource=true",
          "CreateNamespace=true",
          "Prune=false",
          "FailOnSharedResource=true"
        ],
        "correct": 0,
        "reasons": [
          "型が未登録の場合にドライランを省きます。実際の適用には型の登録が必要です。",
          "名前空間を作っても型は登録されません。",
          "不要なリソースの削除を抑える設定です。",
          "他アプリとの管理対象の重複を検査します。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-options/"
      },
      {
        "number": 90,
        "category": "Argo CD",
        "prompt": "初回の同期で PreSync ジョブが、同じアプリの通常の Sync フェーズで作る ConfigMap を必要とする。ConfigMap のウェーブを負の値にしても間に合わない理由は何か。",
        "choices": [
          "フェーズの順序がウェーブ番号より優先される",
          "負のウェーブはすべて無効になる",
          "ConfigMap は常に最後に作成される",
          "フックでは ConfigMap を一切使えない"
        ],
        "correct": 0,
        "reasons": [
          "Sync 内で早めても PreSync の後です。",
          "負の番号も使えます。",
          "種類だけで常に最後とは決まりません。",
          "事前に利用できる構成なら参照できます。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
      },
      {
        "number": 91,
        "category": "Argo CD",
        "prompt": "Argo CD の複数ソースで外部の Helm チャートと設定用 Git リポジトリを組み合わせる。Git 側の ref が values の場合、チャートの値ファイル指定で使う $values は何を指すか。",
        "choices": [
          "チャートを展開したディレクトリ",
          "参照先の Git リポジトリのルート",
          "宛先の名前空間",
          "実行中の Pod の作業場所"
        ],
        "correct": 1,
        "reasons": [
          "今回は別の Git ソースへの参照です。",
          "ref の名前を介して別ソースのルートからファイルを指定できます。",
          "配布先を示す変数ではありません。",
          "配布前のマニフェスト生成で解決されます。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/multiple_sources/"
      },
      {
        "number": 92,
        "category": "Argo CD",
        "prompt": "監査記録を別途保管しているチームが Application の revisionHistoryLimit を0にした。この設定が直接変えるものはどれか。",
        "choices": [
          "Git の過去のコミットが消える",
          "同期が実行されなくなる",
          "稼働中のレプリカが0になる",
          "Argo CD がそのアプリの配布履歴を保持しなくなる"
        ],
        "correct": 3,
        "reasons": [
          "Git 側の履歴は変更されません。",
          "同期の有効化とは別の設定です。",
          "履歴件数は稼働台数ではありません。",
          "0は配布履歴を保存しない指定です。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/application-specification/"
      },
      {
        "number": 93,
        "category": "Argo CD",
        "prompt": "単独管理の Application で automated.enabled が false、prune と selfHeal は true になっている。Git に変更を入れた直後の自動同期はどうなるか。",
        "choices": [
          "削除だけ自動で実行される",
          "必ず自動で全件同期される",
          "自動同期は実行されない",
          "手動同期も禁止される"
        ],
        "correct": 2,
        "reasons": [
          "prune は自動同期を有効にしません。",
          "selfHeal は無効指定より優先されません。",
          "明示的な無効指定があるので個別のオプションを残しても自動同期は始まりません。",
          "自動同期の停止は手動操作の禁止ではありません。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
      },
      {
        "number": 94,
        "category": "Argo CD",
        "prompt": "同じ Sync フェーズの三つのリソースのウェーブは順に未指定、1、2。すべて初回の反映対象で正常に進む場合、未指定のリソースはいつ処理されるか。",
        "choices": [
          "ウェーブ1と同時になる",
          "ウェーブ0として1より先に処理される",
          "ウェーブ2の次に処理される",
          "同期対象から外れる"
        ],
        "correct": 1,
        "reasons": [
          "最小の指定済み番号を引き継ぎません。",
          "ウェーブを省略した場合の既定値は0です。",
          "未指定のものが末尾に回る規則ではありません。",
          "番号は必須ではありません。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
      },
      {
        "number": 95,
        "category": "Argo Rollouts",
        "prompt": "基本的なカナリア配布で平常時は10台。更新時に希望台数を超えて追加できるレプリカを最大2台に制限したい。どの指定が合うか。",
        "choices": [
          "maxSurge に整数の2を指定",
          "maxUnavailable に2を指定",
          "setWeight を2にする",
          "replicas を2にする"
        ],
        "correct": 0,
        "reasons": [
          "希望台数を上回る追加枠を台数で指定できます。",
          "利用できなくてもよい台数を制御します。",
          "新版の目標比率であり追加台数ではありません。",
          "平常時の希望台数まで変わります。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/canary/"
      },
      {
        "number": 96,
        "category": "Argo Rollouts",
        "prompt": "外部トラフィックルーターを使わないカナリア配布で、希望台数は12、maxUnavailable は25%。この値から求める更新中の最低利用可能台数はいくつか。",
        "choices": [
          "3台",
          "12台",
          "15台",
          "9台"
        ],
        "correct": 3,
        "reasons": [
          "これは利用できなくてもよい台数です。",
          "利用不可を一切認めない場合の値です。",
          "3台を足した数であり下限ではありません。",
          "利用不可を最大3台まで許すので12から3を引きます。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/canary/"
      },
      {
        "number": 97,
        "category": "Argo Rollouts",
        "prompt": "カナリア配布で新しい版への比率を段階的に増やす間、複数のステップにまたがって成功率の評価を並行して続けたい。適切な配置はどれか。",
        "choices": [
          "最終ステップのインライン分析だけ",
          "Blue-Green の昇格後分析だけ",
          "時間指定の pause だけ",
          "カナリア戦略のバックグラウンド分析"
        ],
        "correct": 3,
        "reasons": [
          "最終段階より前の進行中には測定しません。",
          "戦略と評価の時期が異なります。",
          "待機するだけで指標は評価しません。",
          "各ステップの進行と並行して評価を継続できます。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/analysis/"
      },
      {
        "number": 98,
        "category": "Argo Rollouts",
        "prompt": "新版の配分が20%になったら品質評価を実行し、成功するまで次の50%への変更を待たせたい。適切なステップの順序はどれか。",
        "choices": [
          "20%に変更、50%に変更、分析",
          "分析、20%に変更、50%に変更",
          "20%に変更、インライン分析、50%に変更",
          "20%に変更、固定時間だけ待機、50%に変更"
        ],
        "correct": 2,
        "reasons": [
          "判定前に50%まで進んでしまいます。",
          "20%での品質を評価できません。",
          "分析がその位置で進行を止め、合格後に次へ進めます。",
          "時間経過だけでは品質合格を保証しません。"
        ],
        "reference": "https://argo-rollouts.readthedocs.io/en/stable/features/analysis/"
      },
      {
        "number": 99,
        "category": "Argo Events",
        "prompt": "Argo Events で受け取った数値を、数値型を要求する起動先の項目へ文字列化せず渡す。元のデータも数値型である。パラメーターのどの指定が適切か。",
        "choices": [
          "useRawData を false にする",
          "useRawData を true にする",
          "useRawData を省略する",
          "宛先のフィールド名を数字にする"
        ],
        "correct": 1,
        "reasons": [
          "値は文字列として解決されます。",
          "取得した値の型を保ったまま利用できます。",
          "既定では文字列になります。",
          "名前を変えても値の型は変わりません。"
        ],
        "reference": "https://argoproj.github.io/argo-events/tutorials/02-parameterization/"
      },
      {
        "number": 100,
        "category": "Argo Events",
        "prompt": "Sensor の依存イベントにデータ条件が一つだけある。比較対象のパスが受信した本文に存在しない。データフィルターはその条件をどう評価するか。",
        "choices": [
          "偽として扱う",
          "条件を無視して真にする",
          "直前のイベントの値で補う",
          "必ず数値の0で比較する"
        ],
        "correct": 0,
        "reasons": [
          "存在しないパスなどの評価エラーは偽になります。",
          "項目の欠落は条件成立にはなりません。",
          "前回の値を自動で引き継ぎません。",
          "欠落した値は自動で0に変換されません。"
        ],
        "reference": "https://argoproj.github.io/argo-events/sensors/filters/data/"
      }
    ]
  }
};
