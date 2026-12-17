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
      }
    ]
  }
};
