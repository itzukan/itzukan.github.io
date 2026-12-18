window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "アプリケーションの設計と構築",
        "prompt": "移行日に一度だけ顧客データを集計する。処理が成功したら終了し、必要に応じて失敗を再試行したい。どれが適するか。",
        "choices": [
          "Deployment",
          "DaemonSet",
          "Service",
          "Job"
        ],
        "correct": 3,
        "reasons": [
          "指定数のPodを維持する用途に向く。",
          "対象ノードごとにPodを配置する。",
          "通信先を提供する。",
          "完了を目標にPodを実行し、再試行も管理できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
      },
      {
        "number": 2,
        "category": "アプリケーションの設計と構築",
        "prompt": "毎週月曜に売上報告を作る。時刻表に従ってJobを作る役割を任せるのはどれか。",
        "choices": [
          "CronJob",
          "Job",
          "StatefulSet",
          "ConfigMap"
        ],
        "correct": 0,
        "reasons": [
          "指定したスケジュールでJobを作成する。",
          "個々の処理を管理し、定期起動の予定は管理しない。",
          "個々のPodの識別を維持する。",
          "予定を書けても自ら処理を開始しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/"
      },
      {
        "number": 3,
        "category": "アプリケーションの設計と構築",
        "prompt": "アプリが起動する前に初期ファイルを作り終える必要がある。準備に失敗したまま本体を起動したくない。適する仕組みはどれか。",
        "choices": [
          "定期実行のCronJob",
          "Readiness Probe",
          "通常の初期化コンテナ",
          "Service"
        ],
        "correct": 2,
        "reasons": [
          "各Podの起動順は保証しない。",
          "起動したアプリが通信を受けられるか調べる。",
          "正常終了してからアプリコンテナが始まる。",
          "通信先を提供し起動順を制御しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/init-containers/"
      },
      {
        "number": 4,
        "category": "アプリケーションの設計と構築",
        "prompt": "同じPodの処理担当と変換担当が一時ファイルを共有する。コンテナの再起動では残し、Podをノードから削除するときに破棄したい。どれが合うか。",
        "choices": [
          "各コンテナの書き込み層",
          "emptyDir",
          "ConfigMap",
          "Secret"
        ],
        "correct": 1,
        "reasons": [
          "別のコンテナと共通の領域にならない。",
          "同じPod内で共有でき、寿命はPodに結び付く。",
          "設定の配布に使う。",
          "機密情報の受け渡しに使う。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/volumes/"
      },
      {
        "number": 5,
        "category": "アプリケーションの配備",
        "prompt": "Webアプリを更新する。Deploymentで旧版を少しずつ減らしながら新版を増やしたい。どの方式を選ぶか。",
        "choices": [
          "Recreate",
          "RollingUpdate",
          "CronJob",
          "DaemonSet"
        ],
        "correct": 1,
        "reasons": [
          "旧版を停止してから新版を作る。",
          "旧版と新版の数を段階的に調整する。",
          "処理を定期的に開始する。",
          "ノードごとの配置を管理する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 6,
        "category": "アプリケーションの配備",
        "prompt": "希望数10のDeploymentで、更新中に利用できない数を最大2に設定した。更新制御で目標にする利用可能数の下限はいくつか。",
        "choices": [
          "2",
          "10",
          "8",
          "12"
        ],
        "correct": 2,
        "reasons": [
          "利用できない数の上限だ。",
          "一時的に2まで減ることを許容している。",
          "希望数10から許容する2を引く。",
          "許容数を足した値で、下限ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 7,
        "category": "アプリケーションの配備",
        "prompt": "複数の処理担当を並べ、再作成後も各担当を同じ番号で識別したい。どの仕組みが向いているか。",
        "choices": [
          "StatefulSet",
          "Deployment",
          "Job",
          "Service"
        ],
        "correct": 0,
        "reasons": [
          "各Podに安定した識別子を持たせる。",
          "交換可能なPodの集合を維持する。",
          "処理の完了を管理する。",
          "通信先をまとめるが個別の番号を割り当てない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/"
      },
      {
        "number": 8,
        "category": "アプリケーションの配備",
        "prompt": "ログ収集用のPodを対象ノードごとに一つずつ配置し、ノードの追加にも追従したい。どれを選ぶか。",
        "choices": [
          "Deployment",
          "CronJob",
          "StatefulSet",
          "DaemonSet"
        ],
        "correct": 3,
        "reasons": [
          "指定数を維持しても各ノードに一つとは限らない。",
          "定期実行を管理する。",
          "安定した識別子を扱うがノード数には自動追従しない。",
          "対象ノードの増減に合わせて配置する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/"
      },
      {
        "number": 9,
        "category": "観測と保守",
        "prompt": "検索サービスの索引を再読込中だけ、新しい要求の振り分けを止めたい。コンテナの再起動は不要だ。何で判定するか。",
        "choices": [
          "Liveness Probe",
          "Startup Probe",
          "Readiness Probe",
          "初期化コンテナ"
        ],
        "correct": 2,
        "reasons": [
          "失敗が続くと再起動の対象になる。",
          "起動完了後の継続判定には使わない。",
          "通信を受けられる状態かを継続的に判定する。",
          "アプリ起動前の準備を行う。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/"
      },
      {
        "number": 10,
        "category": "観測と保守",
        "prompt": "起動時だけ読み込みに時間がかかる。起動を確認するまで生存確認と準備確認を待たせたい。何を追加するか。",
        "choices": [
          "Startup Probe",
          "Readiness Probe",
          "Liveness Probe",
          "Service"
        ],
        "correct": 0,
        "reasons": [
          "成功するまでほかの二つの判定を開始させない。",
          "生存確認の開始を制御しない。",
          "起動に時間がかかる状態を異常と判定し得る。",
          "起動の完了を検査しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/"
      },
      {
        "number": 11,
        "category": "観測と保守",
        "prompt": "アプリが処理を続けられない状態になった。自力回復が見込めず、判定の失敗が続けばコンテナを再起動させたい。何を使うか。",
        "choices": [
          "Readiness Probe",
          "Startup Probe",
          "Ingress",
          "Liveness Probe"
        ],
        "correct": 3,
        "reasons": [
          "振り分け対象を調整し、単独では再起動しない。",
          "起動成功後の異常を監視し続けない。",
          "外部からの経路を管理する。",
          "失敗が規定回数に達すると再起動を促せる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/"
      },
      {
        "number": 12,
        "category": "環境・設定・セキュリティ",
        "prompt": "開発用と本番用で画面の見出しを変える。イメージを共通にして、機密性のない設定をキーと値で配りたい。どれが適するか。",
        "choices": [
          "Service",
          "ConfigMap",
          "Job",
          "Ingress"
        ],
        "correct": 1,
        "reasons": [
          "ネットワーク上の接続先を提供する。",
          "設定をアプリのイメージから分離できる。",
          "完了する処理を実行する。",
          "外部の要求を振り分ける。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/configmap/"
      },
      {
        "number": 13,
        "category": "環境・設定・セキュリティ",
        "prompt": "ConfigMapの値を環境変数として起動時に読み込むアプリがある。設定変更を既存のDeploymentに反映するにはどうするか。",
        "choices": [
          "新しいPodに順次入れ替える",
          "既存プロセスの環境変数が自動更新されるまで待つ",
          "Serviceのポートを変更する",
          "ログを再表示する"
        ],
        "correct": 0,
        "reasons": [
          "新しいコンテナの起動時に変更後の値が渡る。",
          "起動済みの環境変数は自動で変わらない。",
          "環境変数の読み直しは起きない。",
          "表示を変えてもアプリの設定は変わらない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/configmap/"
      },
      {
        "number": 14,
        "category": "環境・設定・セキュリティ",
        "prompt": "接続用パスワードを通常の表示設定から分け、閲覧権限を絞って管理したい。どこに格納するか。",
        "choices": [
          "通常のConfigMap",
          "Podの名前",
          "イメージのタグ",
          "Secret"
        ],
        "correct": 3,
        "reasons": [
          "機密性のない設定向けだ。",
          "識別に使われ表示される。",
          "配布物の識別用で機密値の保管向きではない。",
          "機密値向けの仕組みでアクセス制御と組み合わせる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
      },
      {
        "number": 15,
        "category": "環境・設定・セキュリティ",
        "prompt": "二つのコンテナだけを持つPodで、CPUの要求量はそれぞれ250mと350mだ。追加の負荷分を含めず、要求量の合計はいくつか。",
        "choices": [
          "350m",
          "600m",
          "300m",
          "100m"
        ],
        "correct": 1,
        "reasons": [
          "大きい方だけでは不足する。",
          "二つを合計すると0.6 CPUになる。",
          "平均値ではなく合計を使う。",
          "差を求める場面ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "number": 16,
        "category": "環境・設定・セキュリティ",
        "prompt": "配置計画でコンテナが必要とするメモリ量をスケジューラーに伝えたい。実行中の上限とは別に明示する項目はどれか。",
        "choices": [
          "limits.memory",
          "requests.cpu",
          "requests.memory",
          "limits.cpu"
        ],
        "correct": 2,
        "reasons": [
          "実行中のメモリ上限を指定する。",
          "CPUの要求量を示す。",
          "配置判断に使う要求量を示す。",
          "CPUの使用上限を指定する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "number": 17,
        "category": "サービスとネットワーク",
        "prompt": "Serviceは80番で受け付け、転送先のPodは8080番で待ち受ける。portとtargetPortの順に正しい組はどれか。",
        "choices": [
          "8080、80",
          "80、80",
          "80、8080",
          "8080、8080"
        ],
        "correct": 2,
        "reasons": [
          "受け付けと転送先が逆だ。",
          "転送先の待ち受けと合わない。",
          "前者はService側、後者は転送先だ。",
          "利用者が接続する番号と合わない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 18,
        "category": "サービスとネットワーク",
        "prompt": "新版Podに入れ替えた後、ラベルで転送先を選ぶServiceに新版が含まれない。まず照合すべき組はどれか。",
        "choices": [
          "Service名とイメージ名",
          "Pod名とノード名",
          "作成日時と更新日時",
          "ServiceのselectorとPodのラベル"
        ],
        "correct": 3,
        "reasons": [
          "この二つの一致は不要だ。",
          "配置先の名前で選択しない。",
          "時刻の一致で選ぶ仕組みではない。",
          "一致するPodが選択対象になる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 19,
        "category": "サービスとネットワーク",
        "prompt": "Ingressコントローラーを導入済みだ。同じホストの注文用と検索用のHTTPパスを別のServiceに振り分けたい。何を定義するか。",
        "choices": [
          "Ingressのパス別の転送先",
          "PodのCPU上限",
          "CronJobの実行時刻",
          "ConfigMapの名前だけ"
        ],
        "correct": 0,
        "reasons": [
          "パスとバックエンドを対応付けられる。",
          "資源量を制限する。",
          "処理の開始時刻を制御する。",
          "名前だけでは経路は作られない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 20,
        "category": "サービスとネットワーク",
        "prompt": "標準のクラスタDNSを使う。sales名前空間のPodからstock名前空間のapiというServiceを参照する。名前空間を明示した短い名前はどれか。",
        "choices": [
          "stock.api",
          "api.stock",
          "api.sales",
          "sales.stock"
        ],
        "correct": 1,
        "reasons": [
          "サービス名と名前空間の順が逆だ。",
          "サービス名の後に対象の名前空間を付ける。",
          "呼び出し元の名前空間を指す。",
          "サービス名がapiではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/"
      },
      {
        "number": 21,
        "category": "アプリケーションの設計と構築",
        "prompt": "分割した画像処理で、成功した処理を合計12件、同時実行の目標を3件にする。Jobのcompletionsとparallelismは順にどれか。",
        "choices": [
          "3と12",
          "12と3",
          "12と12",
          "3と3"
        ],
        "correct": 1,
        "reasons": [
          "完了数と並行度が逆だ。",
          "完了数の目標と並行度をそれぞれ指定する。",
          "同時実行の目標が多すぎる。",
          "成功3件で目標に達してしまう。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
      },
      {
        "number": 22,
        "category": "アプリケーションの設計と構築",
        "prompt": "同じCronJobの前回の集計がまだ続いている。次の時刻になっても前回分を止めず、二重実行も避けたい。どの方針か。",
        "choices": [
          "Allow",
          "Replace",
          "OnFailure",
          "Forbid"
        ],
        "correct": 3,
        "reasons": [
          "重なって実行できる。",
          "実行中の処理を新しい処理に置き換える。",
          "コンテナの再起動に関する指定だ。",
          "前回の実行中は新たな実行を見送る。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/"
      },
      {
        "number": 23,
        "category": "アプリケーションの設計と構築",
        "prompt": "アプリが出力するファイルを別の処理が継続的に転送する。各Podで本体と並行して働く補助コンテナの役割はどれか。",
        "choices": [
          "サイドカー",
          "通常の初期化コンテナ",
          "独立したCronJob",
          "ノードごとのDaemonSet"
        ],
        "correct": 0,
        "reasons": [
          "同じPod内で本体の動作を継続して補助する。",
          "本体の起動前に完了する。",
          "時刻に従うため各Podの寿命と一致しない。",
          "アプリのPodごとに一つとは限らない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/sidecar-containers/"
      },
      {
        "number": 24,
        "category": "アプリケーションの設計と構築",
        "prompt": "Podを入れ替えても残したい帳票がある。アプリ側から必要な容量とアクセスモードを指定して永続領域を要求するものはどれか。",
        "choices": [
          "PersistentVolume",
          "emptyDir",
          "PersistentVolumeClaim",
          "StorageClass"
        ],
        "correct": 2,
        "reasons": [
          "提供される領域そのものを表す。",
          "Podを削除すると内容も失われる。",
          "ストレージを利用する側の要求を表す。",
          "ストレージの提供方法を定義する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/persistent-volumes/"
      },
      {
        "number": 25,
        "category": "アプリケーションの配備",
        "prompt": "Deploymentの更新中、希望数を超えて増やせるPod数を調整したい。どの項目を見直すか。",
        "choices": [
          "maxUnavailable",
          "revisionHistoryLimit",
          "maxSurge",
          "minReadySeconds"
        ],
        "correct": 2,
        "reasons": [
          "一時的に利用できない数を制御する。",
          "保持する旧版の数を決める。",
          "更新のために許容する追加数を制御する。",
          "利用可能とみなすまでの準備完了時間だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 26,
        "category": "アプリケーションの配備",
        "prompt": "繁忙期にDeploymentの希望数だけを3から6へ変更した。Podテンプレートは変えていない。通常どの動作になるか。",
        "choices": [
          "既存の版のPodが増える",
          "新版への切り替えが始まる",
          "以前の版に戻る",
          "6個のDeploymentになる"
        ],
        "correct": 0,
        "reasons": [
          "台数だけの変更では新しいロールアウトは始まらない。",
          "テンプレートの変更がない。",
          "台数変更は復元の指示ではない。",
          "変更したのはPodの希望数だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 27,
        "category": "アプリケーションの配備",
        "prompt": "直前のDeploymentの版に戻せるようにしたい。更新完了後も履歴として保持される対象はどれか。",
        "choices": [
          "終了したPodのログだけ",
          "過去のServiceのIP",
          "CronJobの実行履歴",
          "以前のReplicaSet"
        ],
        "correct": 3,
        "reasons": [
          "ログから構成を復元する仕組みではない。",
          "転送先の版を表さない。",
          "定期処理の履歴は別管理だ。",
          "過去のPodテンプレートが保持される。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 28,
        "category": "アプリケーションの配備",
        "prompt": "起動直後の不安定なPodをすぐ利用可能数に含めたくない。Readyになってから一定時間安定したことをDeploymentに確かめさせる項目はどれか。",
        "choices": [
          "replicas",
          "minReadySeconds",
          "maxSurge",
          "revisionHistoryLimit"
        ],
        "correct": 1,
        "reasons": [
          "希望数の指定だ。",
          "Readyを維持すべき最短時間を設定する。",
          "更新時の増加枠だ。",
          "旧版の保持数を決める。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 29,
        "category": "観測と保守",
        "prompt": "同じPodの中でアプリコンテナが一度再起動した。直前の実行の終了理由を調べるため、保持されているどのログを優先するか。",
        "choices": [
          "そのコンテナの前回実行分",
          "現在の実行分だけ",
          "別Podの最新ログ",
          "初期化コンテナのログだけ"
        ],
        "correct": 0,
        "reasons": [
          "再起動の直前に出た情報を追える。",
          "再起動前の出力が含まれるとは限らない。",
          "対象の実行とは異なる。",
          "アプリの終了直前の出力とは異なる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/cluster-administration/logging/"
      },
      {
        "number": 30,
        "category": "観測と保守",
        "prompt": "同じPodにWeb本体とログ転送用のコンテナがある。転送側の出力だけを調べるため、Podに加えて何を指定するか。",
        "choices": [
          "Serviceのポート",
          "希望レプリカ数",
          "Deploymentの履歴数",
          "コンテナ名"
        ],
        "correct": 3,
        "reasons": [
          "通信先の番号であり出力元を選べない。",
          "個々の処理を識別できない。",
          "過去の構成の保持設定だ。",
          "同じPodの中で出力元を特定できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/cluster-administration/logging/"
      },
      {
        "number": 31,
        "category": "観測と保守",
        "prompt": "生存確認のfailureThresholdは3だ。直近の判定が失敗、失敗、成功、失敗の順だった。現在の連続失敗は何回か。",
        "choices": [
          "3回",
          "1回",
          "2回",
          "0回"
        ],
        "correct": 1,
        "reasons": [
          "累計を数えている。",
          "成功で連続失敗が途切れ、最後の1回だけが続いている。",
          "最初の2回は成功より前だ。",
          "最後の判定は失敗している。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/"
      },
      {
        "number": 32,
        "category": "環境・設定・セキュリティ",
        "prompt": "実行中のPod名をアプリの環境変数に渡したい。アプリからAPIを呼ばずに取得する仕組みはどれか。",
        "choices": [
          "Service",
          "Ingress",
          "Downward API",
          "StorageClass"
        ],
        "correct": 2,
        "reasons": [
          "接続先を提供する。",
          "外部からの経路を管理する。",
          "Pod自身の情報を環境変数などで渡せる。",
          "領域の提供方式を示す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/downward-api/"
      },
      {
        "number": 33,
        "category": "環境・設定・セキュリティ",
        "prompt": "Podに付けた複数のラベルをまとめてアプリからファイルとして読みたい。適する方法はどれか。",
        "choices": [
          "単一ラベルの値だけを環境変数にする",
          "Pod名だけを環境変数にする",
          "Downward APIのボリューム",
          "Serviceの名前を参照する"
        ],
        "correct": 2,
        "reasons": [
          "ラベル全体を読み取れない。",
          "ラベルの集合とは違う。",
          "ラベルの集合をファイルに投影できる。",
          "個別Podのラベルを提供しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/downward-api/"
      },
      {
        "number": 34,
        "category": "環境・設定・セキュリティ",
        "prompt": "CPU要求量を0.75 CPUと同じ値で表したい。どれか。",
        "choices": [
          "75m",
          "750m",
          "7500m",
          "0.75m"
        ],
        "correct": 1,
        "reasons": [
          "0.075 CPUに相当する。",
          "1 CPUは1000mなので750mになる。",
          "7.5 CPUに相当する。",
          "単位を付けた分だけ値が小さく、指定精度にも合わない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "number": 35,
        "category": "環境・設定・セキュリティ",
        "prompt": "あるコンテナが設定したCPU上限を超えて処理を続けようとした。通常起きる制御はどれか。",
        "choices": [
          "Podが必ず即時削除される",
          "上限が自動で倍になる",
          "メモリ上限が減る",
          "CPU利用が抑制される"
        ],
        "correct": 3,
        "reasons": [
          "CPU上限の通常の制御は削除ではない。",
          "設定値自体は変わらない。",
          "CPUとメモリは別の資源だ。",
          "上限に合わせてCPU時間が制限される。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "number": 36,
        "category": "環境・設定・セキュリティ",
        "prompt": "ConfigMap全体を通常のボリュームとしてマウントした。変更をアプリが読み取るには何に注意するか。",
        "choices": [
          "反映に時間がかかり、アプリ側の再読込も必要になり得る",
          "保存と同時に全プロセスの内部値が変わる",
          "必ずイメージの再作成が必要だ",
          "Serviceの作り直しが必要だ"
        ],
        "correct": 0,
        "reasons": [
          "ファイルへの反映とプロセスが読む時点は別だ。",
          "読み込み済みの値は自動で置き換わらない。",
          "設定を外に分離している。",
          "通信設定はファイルの更新を制御しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/configmap/"
      },
      {
        "number": 37,
        "category": "サービスとネットワーク",
        "prompt": "外部公開せずクラスタ内の別アプリから利用する通常のServiceを作る。typeを省略したときの既定値はどれか。",
        "choices": [
          "NodePort",
          "LoadBalancer",
          "ExternalName",
          "ClusterIP"
        ],
        "correct": 3,
        "reasons": [
          "ノードのポートを使う明示的な種類だ。",
          "ロードバランサーを利用する指定だ。",
          "外部名への対応を定義する。",
          "クラスタ内部向けの既定の種類だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 38,
        "category": "サービスとネットワーク",
        "prompt": "クライアントがDNSから個々のPodのアドレスを取得して接続先を選ぶ。セレクター付きServiceに仮想IPを割り当てない構成はどれか。",
        "choices": [
          "通常のClusterIP",
          "ExternalName",
          "ヘッドレスService",
          "Ingress"
        ],
        "correct": 2,
        "reasons": [
          "Serviceの仮想IPを使う。",
          "外部名への別名を提供する。",
          "clusterIPにNoneを指定して個別の接続先を公開できる。",
          "HTTPなどの経路を扱う。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 39,
        "category": "サービスとネットワーク",
        "prompt": "同じServiceでWeb用と管理画面用の二つのポートを提供する。各ポートを区別するため必要な設定はどれか。",
        "choices": [
          "各ポートに異なる名前を付ける",
          "両方とも名前を省略する",
          "同じ名前を両方に使う",
          "Pod名を二つ用意する"
        ],
        "correct": 0,
        "reasons": [
          "複数のポートを一意に識別できる。",
          "複数ポートでは名前が必要だ。",
          "一意に識別できない。",
          "Serviceのポート名にはならない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 40,
        "category": "サービスとネットワーク",
        "prompt": "Ingressのパス種別をExactにし、パスを/shopとした。同じホストでこの規則に一致するものはどれか。",
        "choices": [
          "/shop/cart",
          "/shop",
          "/Shop",
          "/shop/"
        ],
        "correct": 1,
        "reasons": [
          "子のパスは完全一致しない。",
          "指定と完全に一致する。",
          "大文字と小文字が異なる。",
          "末尾のスラッシュが余分だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 41,
        "category": "アプリケーションの設計と構築",
        "prompt": "棚卸し中だけ毎時の集計を休みたい。現在のJobは最後まで動かし、次回以降の起動を一時停止するにはどうするか。",
        "choices": [
          "実行中のJobだけを削除する",
          "CronJobのsuspendをtrueにする",
          "同時実行を許可する",
          "成功履歴の保持数を減らす"
        ],
        "correct": 1,
        "reasons": [
          "現在の処理が中断され、次回の予定は残る。",
          "新しい定期起動を止め、開始済みのJobには影響しない。",
          "重複実行の扱いを変えるだけだ。",
          "完了済みの記録を整理する設定だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/"
      },
      {
        "number": 42,
        "category": "観測と保守",
        "prompt": "初回の索引作成に最大150秒かかる。起動確認の間隔を5秒とし、失敗回数のしきい値と間隔の積で180秒の猶予を見積もる。しきい値はいくつか。",
        "choices": [
          "30",
          "5",
          "36",
          "180"
        ],
        "correct": 2,
        "reasons": [
          "30回分は150秒で余裕がない。",
          "5回分は25秒だ。",
          "180秒を5秒で割ると36回になる。",
          "180回なら900秒になる。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/"
      },
      {
        "number": 43,
        "category": "サービスとネットワーク",
        "prompt": "同一ホストのIngressにPrefixで /shop と /shop/books を登録した。/shop/books/new に一致する規則がこの二つだけなら、どちらが優先されるか。",
        "choices": [
          "/shop/books",
          "/shop",
          "先に登録した方",
          "両方に同時転送"
        ],
        "correct": 0,
        "reasons": [
          "一致するパスのうち長い方が優先される。",
          "一致するが、より長い一致がある。",
          "登録順で選ぶ条件ではない。",
          "複数の一致から転送先を選ぶ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 44,
        "category": "アプリケーションの設計と構築",
        "prompt": "通常の初期化コンテナを「設定の準備」「設定の確認」の順に定義した。確認が始まる条件はどれか。",
        "choices": [
          "準備が開始した瞬間",
          "本体が通信可能になったとき",
          "準備が正常終了したとき",
          "定義を保存した瞬間"
        ],
        "correct": 2,
        "reasons": [
          "開始だけでは準備完了を保証できない。",
          "本体の起動より前に確認する。",
          "通常の初期化コンテナは定義順に一つずつ完了する。",
          "保存と実行完了は別だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/init-containers/"
      },
      {
        "number": 45,
        "category": "アプリケーションの設計と構築",
        "prompt": "完了数を指定した通常のJobで、必要な成功回数は5回だ。成功3回、失敗1回で再試行は可能だ。あと何回の成功が必要か。",
        "choices": [
          "1回",
          "3回",
          "5回",
          "2回"
        ],
        "correct": 3,
        "reasons": [
          "失敗を完了に含めている。",
          "失敗が過去の成功を取り消すわけではない。",
          "すでに成功した分を無視している。",
          "成功だけを数え、5から3を引く。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
      },
      {
        "number": 46,
        "category": "アプリケーションの設計と構築",
        "prompt": "東京の業務時刻に合わせたCronJobを運用する。管理側のローカル時刻に依存せず、スケジュールの解釈に使う地域を指定する項目はどれか。",
        "choices": [
          "timeZone",
          "schedule",
          "concurrencyPolicy",
          "suspend"
        ],
        "correct": 0,
        "reasons": [
          "Asia/Tokyoなどの時間帯を指定する。",
          "実行する時刻や曜日を表す。",
          "複数回の実行が重なる際の扱いだ。",
          "後続の起動を休止する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/"
      },
      {
        "number": 47,
        "category": "アプリケーションの配備",
        "prompt": "Deploymentが管理するアプリで、Podが一つ終了した。希望数に戻すため、足りないPodを直接作成するのはどれか。",
        "choices": [
          "Service",
          "ReplicaSet",
          "Ingress",
          "ConfigMap"
        ],
        "correct": 1,
        "reasons": [
          "通信先を提供する。",
          "担当するPodの数を希望数に近づける。",
          "外部からの経路を扱う。",
          "設定値を保持する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/"
      },
      {
        "number": 48,
        "category": "アプリケーションの配備",
        "prompt": "希望数が7でmaxSurgeを25%に設定した。ローリング更新時の追加枠は何個か。",
        "choices": [
          "1個",
          "2個",
          "7個",
          "9個"
        ],
        "correct": 1,
        "reasons": [
          "切り捨ては追加枠の計算と異なる。",
          "7の25%は1.75で、追加枠は端数を切り上げる。",
          "希望数そのものだ。",
          "希望数を含めた値で、追加枠だけではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 49,
        "category": "アプリケーションの配備",
        "prompt": "新旧のアプリを同時に動かせない。計画停止が可能で、Deploymentの更新時には旧版を先に停止したい。どの戦略が適するか。",
        "choices": [
          "Recreate",
          "RollingUpdate",
          "ReplicaSet",
          "Readiness Probe"
        ],
        "correct": 0,
        "reasons": [
          "更新時に旧版を終了してから新版を作る。",
          "段階的な更新で新旧が並存し得る。",
          "Pod数を管理するリソースだ。",
          "要求を受けられるかの検査だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 50,
        "category": "アプリケーションの配備",
        "prompt": "Deploymentの更新が所定の時間内に進まない。進捗不足を状態として報告するまでの期限を決める項目はどれか。",
        "choices": [
          "minReadySeconds",
          "maxSurge",
          "revisionHistoryLimit",
          "progressDeadlineSeconds"
        ],
        "correct": 3,
        "reasons": [
          "Readyを維持する最短時間だ。",
          "追加できる台数の枠だ。",
          "保持する過去の版の数だ。",
          "進展がない場合の報告に使う期限だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 51,
        "category": "観測と保守",
        "prompt": "Podの状態がPendingだ。担当者はこの情報だけで「必ずノードが未決定」と報告してよいか。",
        "choices": [
          "必ず未配置だ",
          "処理が正常終了したと断定できる",
          "イメージ取得中なども含むため断定できない",
          "全コンテナが稼働中と断定できる"
        ],
        "correct": 2,
        "reasons": [
          "配置後の準備時間を含み得る。",
          "正常終了はSucceededだ。",
          "受理されてもコンテナの準備が整うまではPendingになり得る。",
          "起動待ちの可能性がある。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/"
      },
      {
        "number": 52,
        "category": "観測と保守",
        "prompt": "一度だけ実行するPodの全コンテナが正常に終了し、再起動の予定もない。該当するフェーズはどれか。",
        "choices": [
          "Running",
          "Failed",
          "Pending",
          "Succeeded"
        ],
        "correct": 3,
        "reasons": [
          "少なくとも一つが稼働中か起動処理中などの状態だ。",
          "少なくとも一つが失敗して終了した場合だ。",
          "起動準備が終わっていない。",
          "全てが成功して終了した状態だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/"
      },
      {
        "number": 53,
        "category": "環境・設定・セキュリティ",
        "prompt": "配布イメージの既定の起動コマンドを使い、処理対象の年月を表す引数だけを変更したい。どこを指定するか。",
        "choices": [
          "argsだけ",
          "commandだけ",
          "imageだけ",
          "portsだけ"
        ],
        "correct": 0,
        "reasons": [
          "既定のコマンドを使って新しい引数を渡せる。",
          "起動するコマンド自体を上書きする。",
          "利用するイメージを選ぶ欄だ。",
          "通信ポートの情報を定義する。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/"
      },
      {
        "number": 54,
        "category": "環境・設定・セキュリティ",
        "prompt": "環境変数名として使えるキーを持つConfigMapがある。全ての組をまとめてコンテナの環境変数にする項目はどれか。",
        "choices": [
          "args",
          "volumeMounts",
          "envFrom",
          "command"
        ],
        "correct": 2,
        "reasons": [
          "起動引数の指定だ。",
          "領域をマウントする場所を指定する。",
          "参照先のキーと値を一括で取り込む。",
          "実行するコマンドの指定だ。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/inject-data-application/define-environment-variable-container/"
      },
      {
        "number": 55,
        "category": "環境・設定・セキュリティ",
        "prompt": "画像処理用Podを、SSD搭載を示すラベルのあるノードに限定したい。ラベルの完全一致で指定できる最も単純な項目はどれか。",
        "choices": [
          "serviceAccountName",
          "nodeSelector",
          "restartPolicy",
          "imagePullPolicy"
        ],
        "correct": 1,
        "reasons": [
          "実行主体を選ぶ。",
          "指定したラベルを持つノードに絞り込む。",
          "終了したコンテナの再起動を制御する。",
          "イメージの取得方針だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/"
      },
      {
        "number": 56,
        "category": "環境・設定・セキュリティ",
        "prompt": "指定したイメージがノードにあればそのまま使い、なければ取得したい。どの取得方針が合うか。",
        "choices": [
          "IfNotPresent",
          "Always",
          "Never",
          "OnFailure"
        ],
        "correct": 0,
        "reasons": [
          "手元にない場合に取得する。",
          "起動ごとにレジストリで参照を解決する。",
          "手元になくても取得しない。",
          "イメージ取得ではなく再起動の方針だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/containers/images/"
      },
      {
        "number": 57,
        "category": "環境・設定・セキュリティ",
        "prompt": "二つの通常コンテナのメモリ要求量が512Miずつある。追加分を含めない合計をGiで示すとどれか。",
        "choices": [
          "0.5Gi",
          "1Gi",
          "2Gi",
          "1024Gi"
        ],
        "correct": 1,
        "reasons": [
          "片方だけの要求量だ。",
          "1024Miが1Giに相当する。",
          "合計をさらに2倍している。",
          "MiからGiへの換算が抜けている。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "number": 58,
        "category": "サービスとネットワーク",
        "prompt": "Serviceの転送候補となるバックエンドのIPアドレスが、現在どのように登録されているか確認したい。何を見るか。",
        "choices": [
          "ConfigMap",
          "StorageClass",
          "CronJob",
          "EndpointSlice"
        ],
        "correct": 3,
        "reasons": [
          "通常の設定値を保持する。",
          "領域の提供方法を示す。",
          "定期実行の予定を持つ。",
          "関連する接続先のアドレスや状態を保持する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/"
      },
      {
        "number": 59,
        "category": "サービスとネットワーク",
        "prompt": "通常のServiceでportを9000とし、targetPortを省略した。転送先に使われる既定のポート番号はどれか。",
        "choices": [
          "80",
          "443",
          "9000",
          "8080"
        ],
        "correct": 2,
        "reasons": [
          "HTTPの慣例から自動決定されない。",
          "暗号化通信の慣例から選ばれない。",
          "省略するとportと同じ番号になる。",
          "アプリでよく使う番号でも既定値ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 60,
        "category": "サービスとネットワーク",
        "prompt": "IngressのPrefix規則に /shop を指定した。パスの区切りも考慮した場合、この規則に一致するのはどれか。",
        "choices": [
          "/shopping",
          "/Shop/cart",
          "/store/shop",
          "/shop/cart"
        ],
        "correct": 3,
        "reasons": [
          "先頭要素がshoppingで異なる。",
          "大文字と小文字が異なる。",
          "先頭要素がstoreだ。",
          "shopという要素が先頭で一致する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 61,
        "category": "アプリケーションの設計と構築",
        "prompt": "帳票用Jobが終了した後、成功・失敗を問わず1時間は調査用に残し、その後は自動削除の対象にしたい。どの指定が合うか。",
        "choices": [
          "実行期限を3600秒にする",
          "再試行上限を1にする",
          "並行度を1にする",
          "終了後のTTLを3600秒にする"
        ],
        "correct": 3,
        "reasons": [
          "実行時間を制限する設定だ。",
          "失敗後の試行回数を扱う。",
          "同時実行数を変えるだけだ。",
          "終了時点から1時間後に削除対象となる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/ttlafterfinished/"
      },
      {
        "number": 62,
        "category": "アプリケーションの設計と構築",
        "prompt": "同じ通常のPodにある二つのコンテナが、それぞれ全インターフェースの同じTCPポートで待ち受けようとする。特別な共有設定がない場合の設計上の注意はどれか。",
        "choices": [
          "待ち受けポートを分ける",
          "コンテナ名だけを変える",
          "イメージを別にすれば同じ番号でよい",
          "起動順を変えれば両方使える"
        ],
        "correct": 0,
        "reasons": [
          "Pod内ではIPアドレスとポート空間を共有する。",
          "通信上の待ち受け先は変わらない。",
          "イメージの違いはポート空間を分けない。",
          "先に使われたポートとの競合が残る。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/"
      },
      {
        "number": 63,
        "category": "アプリケーションの設計と構築",
        "prompt": "定期処理の予定時刻に管理機能が一時停止していた。予定から10分を超えた処理は新たに開始しない要件に合う項目はどれか。",
        "choices": [
          "activeDeadlineSeconds",
          "successfulJobsHistoryLimit",
          "startingDeadlineSeconds",
          "concurrencyPolicy"
        ],
        "correct": 2,
        "reasons": [
          "開始後の実行時間の制限だ。",
          "成功したJobの履歴件数を決める。",
          "予定時刻からの開始の遅れを制限する。",
          "処理が重なる場合の扱いだ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/"
      },
      {
        "number": 64,
        "category": "アプリケーションの設計と構築",
        "prompt": "12区画のデータを処理するJobで、各処理が自分の担当区画を0から11の完了インデックスで識別したい。どの方式か。",
        "choices": [
          "NonIndexed",
          "Indexed",
          "RollingUpdate",
          "OrderedReady"
        ],
        "correct": 1,
        "reasons": [
          "完了に固有の番号を求めない方式だ。",
          "完了対象ごとに番号を割り当てられる。",
          "段階的な配備の方式だ。",
          "StatefulSetのPod管理方針だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
      },
      {
        "number": 65,
        "category": "アプリケーションの配備",
        "prompt": "Deploymentのイメージと資源設定を順に変更し、両方そろった時点で一度だけ新しい版を展開したい。どの運用が合うか。",
        "choices": [
          "変更のたびに展開完了を待つ",
          "ロールアウトを一時停止し、変更後に再開する",
          "履歴の保持数だけを減らす",
          "Service名を変更する"
        ],
        "correct": 1,
        "reasons": [
          "途中の版も展開される。",
          "停止中のテンプレート変更をまとめて反映できる。",
          "変更をまとめる機能ではない。",
          "配備の開始時期を制御しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 66,
        "category": "アプリケーションの配備",
        "prompt": "既定のOrderedReadyでStatefulSetを0から3台へ増やす。開始番号は0で、最初のPodがまだReadyにならない。通常の次の動きはどれか。",
        "choices": [
          "1番と2番をすぐ作る",
          "2番から先に作る",
          "0番の準備完了を待つ",
          "自動的に希望数を1に変える"
        ],
        "correct": 2,
        "reasons": [
          "並列作成の動作だ。",
          "既定の作成順とは逆だ。",
          "先行するPodが稼働し準備を終えてから次を作る。",
          "準備待ちで希望数は変更されない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/"
      },
      {
        "number": 67,
        "category": "アプリケーションの配備",
        "prompt": "Webサービスを平均CPU使用率に応じて自動で増減させたい。Deploymentの希望レプリカ数を調整する仕組みはどれか。",
        "choices": [
          "HorizontalPodAutoscaler",
          "LimitRange",
          "ResourceQuota",
          "Service"
        ],
        "correct": 0,
        "reasons": [
          "測定値と目標を比較して台数を調整する。",
          "個別の資源量の範囲や既定値を設定する。",
          "名前空間全体の使用量を制限する。",
          "要求を受ける接続先を提供する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
      },
      {
        "number": 68,
        "category": "アプリケーションの配備",
        "prompt": "自動調整の基本式で、現在4台、平均CPU使用率75%、目標50%だ。全Podの指標がそろい、上限や安定化の影響がないときの計算結果は何台か。",
        "choices": [
          "3台",
          "4台",
          "8台",
          "6台"
        ],
        "correct": 3,
        "reasons": [
          "現在値と目標の比が逆だ。",
          "目標を上回っている分が反映されていない。",
          "使用率は目標の2倍ではなく1.5倍だ。",
          "4に75を50で割った比率を掛ける。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
      },
      {
        "number": 69,
        "category": "観測と保守",
        "prompt": "HTTPの生存確認がステータス204を返した。別の判定を加えず、このステータスコードだけをKubernetesの成功範囲に照らすとどうなるか。",
        "choices": [
          "200だけが成功なので失敗",
          "本文なしなら必ず失敗",
          "成功範囲に入る",
          "本文の長さが必要"
        ],
        "correct": 2,
        "reasons": [
          "200以外も成功に含む。",
          "204は本文がなくても成功の範囲だ。",
          "200以上400未満が成功の範囲だ。",
          "コードの範囲は本文に依存しない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/"
      },
      {
        "number": 70,
        "category": "観測と保守",
        "prompt": "PodがRunningなのにWeb要求が届かない。コンテナが起動していることに加え、要求受付の準備状況を調べるにはどの条件を見るか。",
        "choices": [
          "Ready",
          "PodScheduled",
          "Initialized",
          "DeletionTimestamp"
        ],
        "correct": 0,
        "reasons": [
          "通信を受けられる状態かを示す。",
          "ノードへの割り当てを表す。",
          "初期化段階の完了を示す。",
          "削除予定に関する情報で準備状況ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/"
      },
      {
        "number": 71,
        "category": "観測と保守",
        "prompt": "Podが削除された後も、複数ノードのアプリログを同じ場所で検索したい。どの設計が適切か。",
        "choices": [
          "コンテナ内の一時ファイルだけに残す",
          "各PodのemptyDirだけに残す",
          "現在のPod名だけを記録する",
          "ログをPodから独立した保存先に集約する"
        ],
        "correct": 3,
        "reasons": [
          "コンテナの削除で失われ得る。",
          "Podの削除に伴い消える。",
          "ログ本文を保持できない。",
          "Podの寿命を超えて検索できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/cluster-administration/logging/"
      },
      {
        "number": 72,
        "category": "環境・設定・セキュリティ",
        "prompt": "ビルド元の長い説明文と管理用URLをDeploymentに付けたい。Podの選別には使わない。適する欄はどれか。",
        "choices": [
          "selector",
          "annotations",
          "replicas",
          "ports"
        ],
        "correct": 1,
        "reasons": [
          "管理対象を選ぶ条件だ。",
          "選択に使わない補足情報を格納できる。",
          "希望台数を示す。",
          "通信ポートの情報だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/"
      },
      {
        "number": 73,
        "category": "環境・設定・セキュリティ",
        "prompt": "管理画面で環境が本番かつ役割がWebのPodだけを抽出する。二つのラベル条件を一つのセレクターでカンマ区切りにすると、どう評価されるか。",
        "choices": [
          "両方を満たす必要がある",
          "片方だけでよい",
          "最後だけを評価する",
          "先頭だけを評価する"
        ],
        "correct": 0,
        "reasons": [
          "複数の要件は論理積として評価される。",
          "論理和にはならない。",
          "最初の要件も有効だ。",
          "後の条件も適用される。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/"
      },
      {
        "number": 74,
        "category": "環境・設定・セキュリティ",
        "prompt": "SSD搭載ノードを優先するが、空きがなければ通常のノードも候補に残す。配置条件をどう扱うか。",
        "choices": [
          "SSDを必須条件にする",
          "SSDだけをnodeSelectorで指定する",
          "CPU要求量だけを変える",
          "ノードアフィニティの優先条件にする"
        ],
        "correct": 3,
        "reasons": [
          "通常のノードが候補から外れる。",
          "一致が必須になる。",
          "記憶装置の種類の希望を表せない。",
          "候補を限定せず希望を評価できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/"
      },
      {
        "number": 75,
        "category": "環境・設定・セキュリティ",
        "prompt": "同じアプリの設定を複数版で管理する。immutableにしたConfigMapのデータを改訂したい。旧版を残す方針に合うのはどれか。",
        "choices": [
          "旧版のデータを直接書き換える",
          "別名で新版を作り参照先を更新する",
          "説明用の注釈だけを変える",
          "旧版を参照したまま再起動する"
        ],
        "correct": 1,
        "reasons": [
          "不変に設定されたデータは変更できない。",
          "旧版を保持しつつ新しい値を利用できる。",
          "設定の値は変わらない。",
          "読み取るデータは旧版のままだ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/configmap/"
      },
      {
        "number": 76,
        "category": "環境・設定・セキュリティ",
        "prompt": "通常のアプリコンテナ2個がCPUを各200m要求し、通常の初期化コンテナ1個が700m要求する。追加負荷を除いたPodの実効CPU要求量はどれか。",
        "choices": [
          "1100m",
          "400m",
          "700m",
          "200m"
        ],
        "correct": 2,
        "reasons": [
          "終了してから本体が動く初期化分まで合算している。",
          "初期化に必要な量が不足する。",
          "アプリ合計400mと初期化の最大700mの大きい方を使う。",
          "本体の片方しか数えていない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/init-containers/"
      },
      {
        "number": 77,
        "category": "サービスとネットワーク",
        "prompt": "クラスタ外の既存サービスをクラスタ内の別名からDNSで参照したい。転送プロキシを設けず、外部の名前に対応させるServiceの種類はどれか。",
        "choices": [
          "NodePort",
          "LoadBalancer",
          "ExternalName",
          "通常のClusterIP"
        ],
        "correct": 2,
        "reasons": [
          "ノード上のポートで公開する。",
          "外部の負荷分散機能を利用する。",
          "外部のDNS名に別名を対応させる。",
          "仮想IPを通じた接続が基本だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 78,
        "category": "サービスとネットワーク",
        "prompt": "旧版は8080番、新版は9090番で待ち受ける。どちらもPod側で同じポート名webを宣言している。Service一つで各Podの正しい番号へ届けるにはどうするか。",
        "choices": [
          "8080に固定する",
          "9090に固定する",
          "二つの番号の平均を指定する",
          "targetPortにwebを指定する"
        ],
        "correct": 3,
        "reasons": [
          "新版の番号に合わない。",
          "旧版の番号に合わない。",
          "どちらの待ち受け先にも合わない。",
          "名前を各Podのポート番号に解決できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 79,
        "category": "サービスとネットワーク",
        "prompt": "同じホストの同じ長さのパス /news にExactとPrefixがあり、要求も /news だ。両方が一致するときの優先順位はどれか。",
        "choices": [
          "Exactを優先する",
          "Prefixを優先する",
          "二つへ交互に送る",
          "常に既定の転送先に送る"
        ],
        "correct": 0,
        "reasons": [
          "同じ長さなら完全一致が優先される。",
          "完全一致より優先されない。",
          "一致規則の優先順位で選ぶ。",
          "一致する規則が存在する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 80,
        "category": "サービスとネットワーク",
        "prompt": "同じクライアントIPからの要求を、可能な限り同じバックエンドPodに送りたい。Serviceのどの設定を使うか。",
        "choices": [
          "sessionAffinityをNoneにする",
          "sessionAffinityをClientIPにする",
          "portを変更する",
          "Service名を短くする"
        ],
        "correct": 1,
        "reasons": [
          "接続先の固定を求めない設定だ。",
          "送信元IPに基づく振り分けの固定を指定できる。",
          "受付番号の変更では固定できない。",
          "名前の長さは振り分け条件にならない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 81,
        "category": "アプリケーションの設計と構築",
        "prompt": "日次処理で成功したJobは直近2件、失敗したJobは直近5件を残したい。成功履歴と失敗履歴の上限を順にどうするか。",
        "choices": [
          "5と2",
          "2と5",
          "7と7",
          "2と3"
        ],
        "correct": 1,
        "reasons": [
          "残したい件数が逆だ。",
          "成功と失敗の保持件数は別々に指定できる。",
          "合計ではなく結果別の上限を指定する。",
          "失敗分は成功分との差ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/"
      },
      {
        "number": 82,
        "category": "アプリケーションの設計と構築",
        "prompt": "ファイル変換Jobが失敗を繰り返している。通常の失敗の再試行に上限を設ける項目はどれか。",
        "choices": [
          "parallelism",
          "completions",
          "ttlSecondsAfterFinished",
          "backoffLimit"
        ],
        "correct": 3,
        "reasons": [
          "同時に実行する数の目標だ。",
          "必要な成功数だ。",
          "終了後の保持時間だ。",
          "失敗時にどこまで再試行するかを定める。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
      },
      {
        "number": 83,
        "category": "アプリケーションの設計と構築",
        "prompt": "バッチの再試行回数とは別に、Job全体の実行時間を最大30分にしたい。何を設定するか。",
        "choices": [
          "JobのactiveDeadlineSecondsを1800にする",
          "終了後のTTLを1800秒にする",
          "並行度を30にする",
          "完了数を30にする"
        ],
        "correct": 0,
        "reasons": [
          "Jobの実行時間に秒単位で制限を設ける。",
          "完了後に削除対象となる時刻を決める。",
          "時間ではなく並行実行数を指定する。",
          "成功が必要な回数の指定だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
      },
      {
        "number": 84,
        "category": "アプリケーションの設計と構築",
        "prompt": "日報の定期作成では、同じ予定時刻の処理がまれに重なっても集計値が二重にならないことが重要だ。適切な設計はどれか。",
        "choices": [
          "実行ごとにその日の売上を加算する",
          "処理ごとに別の日付を割り当てる",
          "対象日をキーに同じ入力なら同じ日報に更新する",
          "成功履歴を1件にする"
        ],
        "correct": 2,
        "reasons": [
          "再実行分が二重に加算される。",
          "対象日が変わり集計がずれる。",
          "繰り返し実行しても結果が重複しない。",
          "Jobの履歴と日報の内容は別だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/"
      },
      {
        "number": 85,
        "category": "アプリケーションの配備",
        "prompt": "0番から4番までのStatefulSetでRollingUpdateのpartitionを3に設定した。テンプレート変更で更新対象になる番号はどれか。",
        "choices": [
          "4だけ",
          "0から2",
          "3と4",
          "0から4"
        ],
        "correct": 2,
        "reasons": [
          "境界の3も含む。",
          "境界より小さい番号は旧版を維持する。",
          "境界の3以上が更新対象だ。",
          "更新範囲が限定されている。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/"
      },
      {
        "number": 86,
        "category": "アプリケーションの配備",
        "prompt": "計画保守でEviction APIを使う。複数のPodを同時に停止しすぎないよう、アプリごとの許容中断数を定める仕組みはどれか。",
        "choices": [
          "PodDisruptionBudget",
          "CronJob",
          "ResourceQuota",
          "Service"
        ],
        "correct": 0,
        "reasons": [
          "計画的な退避で同時に中断できる範囲を制御する。",
          "処理の開始予定を管理する。",
          "資源の使用総量を制限する。",
          "接続先をまとめる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/disruptions/"
      },
      {
        "number": 87,
        "category": "アプリケーションの配備",
        "prompt": "複数のゾーンにWeb用Podを分散し、ゾーン間で個数が偏りすぎないようにしたい。何を使うか。",
        "choices": [
          "イメージ取得方針",
          "再起動方針",
          "履歴の保持数",
          "トポロジー分散制約"
        ],
        "correct": 3,
        "reasons": [
          "取得のタイミングを制御する。",
          "終了後の動作を決める。",
          "過去の版を残す数だ。",
          "ゾーンなどの領域ごとに配置数の偏りを制御できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/"
      },
      {
        "number": 88,
        "category": "アプリケーションの配備",
        "prompt": "希望数9のDeploymentでmaxUnavailableは25%だ。更新時に許容する利用不可数は何個か。",
        "choices": [
          "3個",
          "2個",
          "7個",
          "9個"
        ],
        "correct": 1,
        "reasons": [
          "切り上げは追加枠の計算だ。",
          "9の25%は2.25で、利用不可数は切り捨てる。",
          "利用可能数の下限に相当する。",
          "全体の希望数だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 89,
        "category": "観測と保守",
        "prompt": "応答確認は10秒間隔のまま、1回のHTTP検査で応答を待つ上限を3秒にしたい。どの値を3にするか。",
        "choices": [
          "timeoutSeconds",
          "periodSeconds",
          "failureThreshold",
          "initialDelaySeconds"
        ],
        "correct": 0,
        "reasons": [
          "1回の検査の待ち時間を指定する。",
          "検査間隔まで変わってしまう。",
          "連続失敗の回数を指定する。",
          "初回検査までの待ち時間だ。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/"
      },
      {
        "number": 90,
        "category": "観測と保守",
        "prompt": "HTTPを話さない社内サービスの監視で、指定したポートに接続できることだけを調べたい。どの検査が適切か。",
        "choices": [
          "HTTP検査",
          "gRPC検査",
          "CPU使用率の集計",
          "TCPソケット検査"
        ],
        "correct": 3,
        "reasons": [
          "HTTPの応答を必要とする。",
          "対応するヘルスチェックサービスが必要だ。",
          "接続できるかは分からない。",
          "接続の成立を確認できる。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/"
      },
      {
        "number": 91,
        "category": "観測と保守",
        "prompt": "運用画面でPodの状態欄にCrashLoopBackOffと表示された。正式なPodフェーズと区別してどう読むか。",
        "choices": [
          "全コンテナが成功終了した",
          "コンテナの再起動の繰り返しで待ち時間が生じている",
          "新しいPodフェーズが追加された",
          "定期Jobの次の開始待ちだ"
        ],
        "correct": 1,
        "reasons": [
          "正常完了はSucceededだ。",
          "表示上の状態であり独立したPodフェーズではない。",
          "画面の状態欄とフェーズは同じとは限らない。",
          "スケジュールを表す表示ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/"
      },
      {
        "number": 92,
        "category": "環境・設定・セキュリティ",
        "prompt": "開発用と検証用のクラスタを日々使い分ける。kubeconfigで接続先、利用者、既定の名前空間を一組として切り替える単位はどれか。",
        "choices": [
          "cluster",
          "user",
          "context",
          "namespace"
        ],
        "correct": 2,
        "reasons": [
          "接続先の情報だけでは利用者を選べない。",
          "利用者の情報だけでは接続先が決まらない。",
          "三つの参照をまとめて扱える。",
          "クラスタ内の区分だけを表す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/organize-cluster-access-kubeconfig/"
      },
      {
        "number": 93,
        "category": "環境・設定・セキュリティ",
        "prompt": "同じクラスタの開発用と検証用の名前空間に、同じ名前のConfigMapを一つずつ置きたい。名前の規則はどれか。",
        "choices": [
          "クラスタで一つに限る",
          "値の内容が同じ場合だけ使える",
          "名前空間が違えば同名を使える",
          "作成日が違う場合だけ使える"
        ],
        "correct": 2,
        "reasons": [
          "名前空間に属する種類だ。",
          "名前の範囲は内容に依存しない。",
          "ConfigMapの名前は名前空間単位で区別される。",
          "日付は識別条件ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/"
      },
      {
        "number": 94,
        "category": "環境・設定・セキュリティ",
        "prompt": "ConfigMapをボリュームとして使い、一つのキーだけを指定したファイル名で配置したい。何でキーとファイルの対応を指定するか。",
        "choices": [
          "Podの名前",
          "itemsのkeyとpath",
          "Serviceのport",
          "コンテナのargsだけ"
        ],
        "correct": 1,
        "reasons": [
          "設定内のキーを選ぶ項目ではない。",
          "必要なキーと配置先の相対パスを選べる。",
          "通信の受付番号だ。",
          "ボリュームのファイル構成は定義できない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/configmap/"
      },
      {
        "number": 95,
        "category": "環境・設定・セキュリティ",
        "prompt": "設定一覧から環境変数を一括で取り込む際、元のキーを変更せず全ての名前にAPP_を付けたい。どこで指定するか。",
        "choices": [
          "ConfigMapの名前だけ",
          "コンテナ名だけ",
          "workingDir",
          "envFromのprefix"
        ],
        "correct": 3,
        "reasons": [
          "オブジェクト名は各キーに付加されない。",
          "環境変数の名前は変わらない。",
          "実行時の作業場所を決める。",
          "取り込み時に共通の接頭辞を付ける。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/inject-data-application/define-environment-variable-container/"
      },
      {
        "number": 96,
        "category": "環境・設定・セキュリティ",
        "prompt": "各Podがどのノードで動いているかを起動時の環境変数として受け取りたい。Downward APIで参照する項目はどれか。",
        "choices": [
          "spec.nodeName",
          "metadata.name",
          "metadata.namespace",
          "status.podIP"
        ],
        "correct": 0,
        "reasons": [
          "配置先ノードの名前だ。",
          "Pod自身の名前だ。",
          "Podの所属先だ。",
          "PodのIPアドレスだ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/downward-api/"
      },
      {
        "number": 97,
        "category": "サービスとネットワーク",
        "prompt": "Ingressでどのホストやパスの規則にも一致しなかった要求に、共通の案内ページを返したい。Ingress側で何を指定するか。",
        "choices": [
          "ingressClassName",
          "TLS証明書の名前",
          "Podの希望数",
          "defaultBackend"
        ],
        "correct": 3,
        "reasons": [
          "担当するクラスを選ぶ。",
          "通信相手の確認などに使う。",
          "案内ページへの経路は決まらない。",
          "規則に一致しない要求の転送先を指定できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 98,
        "category": "サービスとネットワーク",
        "prompt": "外部ロードバランサーを提供するクラウド環境で、Serviceの作成に合わせてその機能を利用したい。どの種類が合うか。",
        "choices": [
          "ClusterIP",
          "ExternalName",
          "LoadBalancer",
          "NodePort"
        ],
        "correct": 2,
        "reasons": [
          "通常はクラスタ内向けの仮想IPを提供する。",
          "外部のDNS名に対応付ける。",
          "対応する基盤と連携して外部の負荷分散を利用する。",
          "ノードのポートを公開するが外部機器の用意までは求めない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 99,
        "category": "サービスとネットワーク",
        "prompt": "ノードのIPと共通の割り当てポートを使ってServiceに接続したい。外部ロードバランサーの作成は要求しない。どの種類を選ぶか。",
        "choices": [
          "NodePort",
          "ExternalName",
          "ClusterIP",
          "LoadBalancer"
        ],
        "correct": 0,
        "reasons": [
          "ノード側の共通ポートを接続口にする。",
          "DNS名への対応を定める。",
          "ノードの共通ポートを割り当てない。",
          "外部負荷分散の利用を要求する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 100,
        "category": "サービスとネットワーク",
        "prompt": "UDPで動く計測アプリのServiceを作る。ポート番号は正しいがprotocolを省略した。既定値と必要な変更はどれか。",
        "choices": [
          "既定はUDPなので変更不要",
          "既定はTCPなのでUDPを明示する",
          "番号から自動判定される",
          "常に両方が同時に有効になる"
        ],
        "correct": 1,
        "reasons": [
          "既定のプロトコルが違う。",
          "番号だけではUDPにならない。",
          "番号とプロトコルは別項目だ。",
          "一つのポート定義で両方にはならない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      }
    ]
  }
};
