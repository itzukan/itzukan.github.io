window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "Kubernetesの基礎",
        "prompt": "画像を生成するコンテナと、その画像を配信するコンテナを常に一緒に配置し、同じネットワーク空間と一時ボリュームを共有したい。二つをまとめる最小の実行単位はどれか。",
        "choices": [
          "Namespace",
          "Pod",
          "Service",
          "ノード"
        ],
        "correct": 1,
        "reasons": [
          "名前やリソースを区分する仕組みで、一緒に配置される保証はない。",
          "同じ Pod のコンテナはネットワーク空間を共有し、同じボリュームをマウントできる。",
          "通信先を提供する仕組みで、コンテナをまとめて実行しない。",
          "複数の Pod が動けるマシンで、同じノードでも Pod ごとのネットワーク空間は別になる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/"
      },
      {
        "number": 2,
        "category": "Kubernetesの基礎",
        "prompt": "新しく作成された Pod の配置先がまだ決まっていない。必要な資源や配置条件に合うノードを選ぶコンポーネントはどれか。",
        "choices": [
          "kubelet",
          "etcd",
          "kube-apiserver",
          "kube-scheduler"
        ],
        "correct": 3,
        "reasons": [
          "割り当てられたノード上でコンテナが指定どおり動くよう管理する。",
          "クラスターの状態を保存するためのデータストアである。",
          "管理要求を受け付ける API の窓口である。",
          "未割り当ての Pod に対し、条件を満たすノードを評価して配置先を選ぶ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/components/"
      },
      {
        "number": 3,
        "category": "Kubernetesの基礎",
        "prompt": "開発チームと検証チームが一つのクラスターで、それぞれ catalog という名前の Service を管理したい。名前の衝突を防ぐにはどうするか。",
        "choices": [
          "チームごとに別の Namespace に作成する",
          "同じ Namespace でラベルだけを変える",
          "同じ Namespace でポート番号だけを変える",
          "同じ Namespace で作成時刻をずらす"
        ],
        "correct": 0,
        "reasons": [
          "Service の名前は Namespace ごとに区別される。",
          "ラベルを変えても同じ種類と名前の重複は解消しない。",
          "ポート番号は Service 自体の識別名ではない。",
          "先に作った同名の Service が残っていれば衝突する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/"
      },
      {
        "number": 4,
        "category": "Kubernetesの基礎",
        "prompt": "商品検索と決済の Pod が混在している。担当者が機能ごとに複数の Pod をまとめて選べるようにしたい。どの仕組みを使うか。",
        "choices": [
          "アノテーションだけ",
          "Pod の UID",
          "ラベルとセレクター",
          "コンテナのポート番号"
        ],
        "correct": 2,
        "reasons": [
          "補足情報を持たせられるが、ラベルセレクターの対象にはならない。",
          "個々のオブジェクトを識別する値で、機能ごとの共通値にはならない。",
          "機能名をラベルとして付け、条件に合う Pod を選択できる。",
          "通信の設定であり、機能分類のための選択条件ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/"
      },
      {
        "number": 5,
        "category": "Kubernetesの基礎",
        "prompt": "高速ディスクを備えたノードだけに保存処理の Pod を配置したい。該当ノードには disk=ssd のラベルがあり、条件に合わない場合は配置を待たせる。",
        "choices": [
          "Pod 自身に disk=ssd のラベルだけを付ける",
          "優先条件だけのノードアフィニティを使う",
          "nodeSelector に disk=ssd を指定する",
          "レプリカ数を1にする"
        ],
        "correct": 2,
        "reasons": [
          "Pod の分類だけでは配置先を制限できない。",
          "優先条件を満たさないノードも候補に残る。",
          "指定したラベルがあるノードだけが配置候補になる。",
          "個数を指定してもディスクの種類は選べない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/"
      },
      {
        "number": 6,
        "category": "Kubernetesの基礎",
        "prompt": "あるノードの CPU 割り当て可能量は4コアで、既存 Pod の CPU リクエストは合計3.5コア。実使用量は1コアである。ほかに制約がなく、既存 Pod を退避させない場合、1コアを要求する新規 Pod はどうなるか。",
        "choices": [
          "リクエストの残りが0.5コアなので、このノードには配置できない",
          "実使用量が少ないので配置できる",
          "自動で要求量が0.5コアになり配置される",
          "新規 Pod の要求が4コア未満なら配置できる"
        ],
        "correct": 0,
        "reasons": [
          "配置判定では要求量を使うため、合計4.5コアは割り当て可能量を超える。",
          "瞬間的な空きだけでリクエストの不足は補えない。",
          "スケジューラーが空きに合わせて要求を自動縮小することはない。",
          "既存のリクエストも含めて判断する必要がある。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "number": 7,
        "category": "Kubernetesの基礎",
        "prompt": "同じタグのコンテナイメージが後から更新されても、検証時と同一の内容を指定して配布したい。何を使うか。",
        "choices": [
          "latest タグ",
          "イメージの取得方針を Always にするだけ",
          "Pod の名前を固定する",
          "イメージのダイジェスト"
        ],
        "correct": 3,
        "reasons": [
          "同じタグが別の内容を指す可能性がある。",
          "タグの参照先が変われば新しい内容が使われ得る。",
          "Pod 名は取得するイメージの内容を識別しない。",
          "内容に対応する識別子で特定のイメージを固定できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/containers/images/"
      },
      {
        "number": 8,
        "category": "Kubernetesの基礎",
        "prompt": "月末に担当者が一度だけ起動する請求集計がある。正常終了したら完了とし、失敗時は回数を制限して再試行したい。適切なリソースはどれか。",
        "choices": [
          "Deployment",
          "Job",
          "DaemonSet",
          "Service"
        ],
        "correct": 1,
        "reasons": [
          "通常は指定数の Pod を継続稼働させるために使う。",
          "必要な成功回数を満たすまで処理を管理し、再試行の上限も設定できる。",
          "対象ノードごとに Pod を配置する仕組みで、集計全体の完了を管理しない。",
          "通信先を提供するもので、処理の成功回数を管理しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
      },
      {
        "number": 9,
        "category": "Kubernetesの基礎",
        "prompt": "ログ収集用の Pod を対象ノードごとに一つずつ配置したい。対象ノードを追加した際も自動で収集を開始するにはどれを使うか。",
        "choices": [
          "レプリカ数を現在のノード数にした Deployment",
          "CronJob",
          "ConfigMap",
          "DaemonSet"
        ],
        "correct": 3,
        "reasons": [
          "ノード数の増加には自動追従せず、各ノードに一つの配置も保証しない。",
          "時刻に基づく定期実行を管理する。",
          "設定値を保存するが Pod は作成しない。",
          "対象となる各ノードで Pod を実行し、新たな対象ノードにも配置する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/"
      },
      {
        "number": 10,
        "category": "コンテナオーケストレーション",
        "prompt": "注文 API の Pod が更新で入れ替わるたびに IP が変わる。クラスター内部からだけ、同じ仮想 IP で複数の稼働先にアクセスしたい。",
        "choices": [
          "個別の Pod IP を設定に書く",
          "ヘッドレス Service",
          "セレクターを持つ通常の ClusterIP Service",
          "Namespace を作るだけ"
        ],
        "correct": 2,
        "reasons": [
          "その Pod が置き換わると古いアドレスが残る。",
          "個別の接続先を公開する方式で、要件の仮想 IP を割り当てない。",
          "Service の仮想 IP を入口にし、対象 Pod の入れ替わりに追従できる。",
          "名前の範囲を区切っても通信の入口は作られない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 11,
        "category": "コンテナオーケストレーション",
        "prompt": "shop と warehouse の両方の Namespace に stock という Service がある。標準のクラスター DNS 設定で shop の Pod から warehouse 側を指定する短い名前はどれか。",
        "choices": [
          "stock.warehouse",
          "stock",
          "warehouse.stock",
          "stock.shop"
        ],
        "correct": 0,
        "reasons": [
          "Service 名の後ろに Namespace 名を付けて別の名前空間を明示できる。",
          "通常は呼び出し元と同じ shop の Service を指す。",
          "Service 名と Namespace 名の順序が逆である。",
          "同じ shop 内の Service を明示している。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/"
      },
      {
        "number": 12,
        "category": "コンテナオーケストレーション",
        "prompt": "レポートを Pod の置き換え後も使いたい。管理者が用意した永続ストレージをアプリ側から容量とアクセスモードで要求するリソースはどれか。",
        "choices": [
          "PersistentVolume",
          "PersistentVolumeClaim",
          "emptyDir",
          "StorageClass"
        ],
        "correct": 1,
        "reasons": [
          "提供されるストレージそのものを表し、利用側の要求とは役割が異なる。",
          "利用側の要求を表し、条件に合う永続ボリュームと結び付く。",
          "Pod がノードから削除されると中のデータも失われる。",
          "ストレージの種類や提供方法を定義し、個別の利用要求は表さない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/persistent-volumes/"
      },
      {
        "number": 13,
        "category": "コンテナオーケストレーション",
        "prompt": "監視担当に一つの Namespace の Pod の一覧だけを見せたい。ほかに権限がない場合、最小権限に合う RBAC の設計はどれか。",
        "choices": [
          "対象 Namespace で Pod の list だけを許可する Role と RoleBinding を使う",
          "全 Namespace に対して Pod の list を許可する",
          "対象 Namespace の全リソースの list を許可する",
          "対象 Namespace の Pod の更新も許可する"
        ],
        "correct": 0,
        "reasons": [
          "対象の種類、操作、名前空間を必要な範囲に限定できる。",
          "担当外の範囲まで閲覧できる。",
          "Pod 以外の情報まで許可してしまう。",
          "一覧の閲覧には更新権限が不要である。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/rbac-good-practices/"
      },
      {
        "number": 14,
        "category": "コンテナオーケストレーション",
        "prompt": "集計処理の Pod が Kubernetes API を利用する。担当者個人とは別に、処理専用の識別情報を割り当て、必要な権限だけを付けたい。何を用意するか。",
        "choices": [
          "Service",
          "ResourceQuota",
          "専用の ServiceAccount",
          "Pod の表示用ラベルだけ"
        ],
        "correct": 2,
        "reasons": [
          "ネットワークの接続先であり API 利用者の識別情報ではない。",
          "使用可能な資源量を制限する仕組みである。",
          "クラスター内の処理に使う主体を用意し、RBAC などで権限を付けられる。",
          "分類用の情報を付けても認証される主体は変わらない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/service-accounts/"
      },
      {
        "number": 15,
        "category": "コンテナオーケストレーション",
        "prompt": "新しい Pod の状態に ImagePullBackOff と表示され、アプリのログはまだない。まずどの情報を確認するか。",
        "choices": [
          "起動後の HTTP 応答時間",
          "アプリの処理済み件数",
          "Service の利用者数だけ",
          "Pod のイベントにあるイメージ取得失敗の理由と指定されたイメージ名"
        ],
        "correct": 3,
        "reasons": [
          "コンテナが開始していない段階では応答性能の確認はできない。",
          "処理が始まる前なので原因の切り分けには使えない。",
          "利用者の多さからイメージの取得失敗理由は特定できない。",
          "イメージ取得に失敗して再試行を待っている段階なので、取得先や参照の確認が先である。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/containers/images/"
      },
      {
        "number": 16,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "4個の Pod で提供する検索サービスを更新する。新しい Pod を増やしながら古い Pod を段階的に減らし、更新中の一時的な増加数も制限したい。",
        "choices": [
          "Deployment の Recreate を使う",
          "Deployment の RollingUpdate と maxSurge を使う",
          "Service のポート番号を変える",
          "Job の成功回数を4にする"
        ],
        "correct": 1,
        "reasons": [
          "旧版を先に停止するため、新旧を段階的に入れ替える要件に合わない。",
          "段階的に置き換えながら、希望数を超えて追加できる数を指定できる。",
          "通信先の設定だけではイメージの置き換えを管理しない。",
          "一回限りの処理の完了条件であり、サービスの更新にはならない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 17,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "アプリは起動済みだが、商品データの読み込み中は注文を処理できない。再起動はせず、準備完了まで通常の Service からの新規通信を受けないようにしたい。",
        "choices": [
          "readinessProbe",
          "livenessProbe で読み込み中を失敗とする",
          "レプリカ数を増やすだけ",
          "CPU 上限を高くするだけ"
        ],
        "correct": 0,
        "reasons": [
          "準備ができていない間、通常の Service がトラフィックを送る対象から外せる。",
          "失敗が続くと再起動され、初期化を繰り返すおそれがある。",
          "各 Pod の受け付け可能な状態を判定できない。",
          "処理が速くなる可能性はあるが準備完了の合図にはならない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/"
      },
      {
        "number": 18,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "更新後に一つの Pod 内のコンテナが再起動した。現在のログには起動成功しか残っていない。直前のコンテナのログがノードに残っている場合、まず何を確認するか。",
        "choices": [
          "現在のコンテナの起動後のログだけ",
          "同じ Pod の対象コンテナの前回実行ログ",
          "Service の仮想 IP",
          "別の正常な Pod の最新ログだけ"
        ],
        "correct": 1,
        "reasons": [
          "再起動前に出力されたメッセージは別の実行に属する。",
          "直前の終了に至るアプリのメッセージを確認できる可能性がある。",
          "接続先の識別情報からアプリの終了直前の記録は得られない。",
          "障害が起きた実行そのものの記録ではない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/"
      },
      {
        "number": 19,
        "category": "クラウドネイティブアーキテクチャ",
        "prompt": "注文の確定が遅い。注文、在庫、配送のサービスを通る一つの要求について、どの呼び出しに時間がかかったかを追いたい。最も直接的な観測データはどれか。",
        "choices": [
          "月間の総注文数",
          "全ノードの平均 CPU 使用率だけ",
          "コンテナイメージの容量一覧",
          "関連するスパンをまとめた分散トレース"
        ],
        "correct": 3,
        "reasons": [
          "合計件数から個々の処理時間は分からない。",
          "一つの要求が待たされた呼び出しを区別できない。",
          "配布物の大きさから要求ごとの経路や時間は特定できない。",
          "個別の要求をサービス間で追跡し、各処理の時間と親子関係を確認できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/cluster-administration/observability/"
      },
      {
        "number": 20,
        "category": "クラウドネイティブアーキテクチャ",
        "prompt": "昼休みに負荷が上がる予約サービスで、CPU 使用率の目標値に応じて Deployment の Pod 数を自動調整したい。必要なメトリクスと CPU リクエストは設定済みである。",
        "choices": [
          "ノードの台数だけを調整する仕組み",
          "コンテナごとの CPU 上限の固定",
          "HorizontalPodAutoscaler",
          "PodDisruptionBudget"
        ],
        "correct": 2,
        "reasons": [
          "Pod を置ける容量が増えても Deployment の希望数は直接変わらない。",
          "各コンテナが使える量を制限するだけで個数を調整しない。",
          "観測値と目標値に応じて対象のレプリカ数を調整する。",
          "自発的な中断時の可用性を守る設定で、負荷に応じた増減は行わない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
      }
    ]
  }
};
