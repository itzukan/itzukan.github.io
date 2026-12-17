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
      }
    ]
  }
};
