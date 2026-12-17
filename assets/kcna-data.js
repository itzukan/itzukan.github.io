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
      },
      {
        "number": 21,
        "category": "Kubernetesの基礎",
        "prompt": "開発環境と検証環境で同じコンテナイメージを使い、画面の見出しとログの詳細度だけを変えたい。機密情報を含まない設定をイメージから分離し、Pod にファイルとして渡すには何を使うか。",
        "choices": [
          "Service",
          "ConfigMap",
          "ResourceQuota",
          "Job"
        ],
        "correct": 1,
        "reasons": [
          "通信先を提供するためのリソースで、設定ファイルを渡すものではない。",
          "機密性のない設定値を保持し、ボリュームとして Pod にマウントできる。",
          "名前空間で使用できる資源の総量を制限する。",
          "完了を目指す処理を管理し、設定値の保管先ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/configmap/"
      },
      {
        "number": 22,
        "category": "Kubernetesの基礎",
        "prompt": "注文 API の Deployment で、希望するレプリカ数は3、現在利用可能な数は2である。希望数と観測された状態を区別するとき、どの読み方が正しいか。",
        "choices": [
          "status が希望数で spec が実測値である",
          "metadata.name が希望数を決める",
          "apiVersion が現在の稼働数を示す",
          "spec に希望数、status に観測された状態がある"
        ],
        "correct": 3,
        "reasons": [
          "宣言と観測の役割が逆である。",
          "名前はオブジェクトの識別に使う。",
          "使用する API のバージョンを指定する項目である。",
          "spec は実現したい構成を示し、status には現在の利用可能数などが報告される。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/"
      },
      {
        "number": 23,
        "category": "Kubernetesの基礎",
        "prompt": "希望数が3の ReplicaSet から管理対象の Pod が一つ削除された。自動スケーリングは無効で、資源には余裕がある。補充が行われる仕組みはどれか。",
        "choices": [
          "コントローラーが希望状態との差を検出して新しい Pod を作る",
          "DNS が古い名前を新しい Pod に変換する",
          "削除した Pod の UID がそのまま復活する",
          "利用者がアクセスするまで必ず待機する"
        ],
        "correct": 0,
        "reasons": [
          "制御ループが実際の状態を確認し、指定数を満たすよう調整する。",
          "名前解決は Pod の数を管理しない。",
          "作り直された Pod は別のオブジェクトで新しい UID を持つ。",
          "ReplicaSet はアクセスの有無を条件に補充する仕組みではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/controller/"
      },
      {
        "number": 24,
        "category": "Kubernetesの基礎",
        "prompt": "毎時の集計を一つの CronJob で管理する。前の実行が続いている間は、その処理を止めずに次の予定時刻での重複起動を防ぎたい。",
        "choices": [
          "Allow にする",
          "Replace にする",
          "concurrencyPolicy を Forbid にする",
          "履歴の保存数を1にする"
        ],
        "correct": 2,
        "reasons": [
          "重複実行が許可される。",
          "進行中の Job を新しいものに置き換える。",
          "同じ CronJob の前回の Job が実行中なら、その時点では次の Job を開始しない。",
          "完了した Job の保持数を変えても実行中の重複は制御しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/"
      },
      {
        "number": 25,
        "category": "Kubernetesの基礎",
        "prompt": "クラスター内のデータ保管アプリで、各レプリカに固定の通し番号を持たせ、再作成後も対応する永続ボリュームを使わせたい。どれが適切か。",
        "choices": [
          "Deployment と emptyDir",
          "StatefulSet とボリューム要求テンプレート",
          "Service だけ",
          "CronJob と実行履歴"
        ],
        "correct": 1,
        "reasons": [
          "Pod を置き換えると一時データが失われ、固定の番号も保証されない。",
          "レプリカごとの安定した識別子と、それに対応する永続ストレージを管理できる。",
          "接続先は提供できるが各レプリカの記憶領域を管理しない。",
          "定期処理の履歴はレプリカごとの永続ボリュームではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/"
      },
      {
        "number": 26,
        "category": "Kubernetesの基礎",
        "prompt": "アプリを起動する前に設定ファイルを生成し、次にその内容を検査したい。両方の処理が正常終了するまではアプリを開始しない。",
        "choices": [
          "三つを通常のアプリコンテナとして並べる",
          "起動後の readinessProbe だけで検査する",
          "定期的な別の Job で検査するだけ",
          "通常の init コンテナを生成、検査の順に定義する"
        ],
        "correct": 3,
        "reasons": [
          "定義した順に一つずつ完了する保証はない。",
          "通信受付の制御はできてもアプリの起動自体を待たせられない。",
          "個々の Pod の起動前に検査が完了する保証はない。",
          "通常の init コンテナは順に実行され、すべて成功してからアプリコンテナが始まる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/init-containers/"
      },
      {
        "number": 27,
        "category": "Kubernetesの基礎",
        "prompt": "専用ノードに NoSchedule のテイントがある。対応する toleration を Pod に追加した。配置先を限定するほかの条件がないとき、どうなるか。",
        "choices": [
          "必ず専用ノードに配置される",
          "ノードのテイント自体が消える",
          "そのテイントを理由に除外されなくなるが、専用ノードへの配置は保証されない",
          "既存の Pod がすべて退避する"
        ],
        "correct": 2,
        "reasons": [
          "許容しただけではほかのノードも候補に残る。",
          "変更されるのは Pod 側の許容条件である。",
          "許容は配置の妨げを一つ取り除く。配置先の限定には別の条件が必要である。",
          "NoSchedule は新規配置を制限するもので、既存の Pod を一斉退避させない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/"
      },
      {
        "number": 28,
        "category": "Kubernetesの基礎",
        "prompt": "複数のチームが同じクラスターを使う。開発用 Namespace 全体で同時に存在できる未終了の Pod 数を制限したい。",
        "choices": [
          "一つの Deployment のレプリカ数を固定する",
          "ResourceQuota で pods の上限を設定する",
          "コンテナごとのメモリ上限を設定する",
          "ノードのラベルを増やす"
        ],
        "correct": 1,
        "reasons": [
          "ほかの Deployment などが作る Pod は制限できない。",
          "名前空間内の未終了 Pod の合計数に上限を設けられる。",
          "個々のメモリ使用量と名前空間全体の Pod 数は別である。",
          "配置先の分類だけでは作成可能な総数を制限できない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/policy/resource-quotas/"
      },
      {
        "number": 29,
        "category": "Kubernetesの基礎",
        "prompt": "ノードでイメージを取得し、コンテナを実際に起動・停止するソフトウェアとして containerd が使われている。これはどの種類の構成要素か。",
        "choices": [
          "コンテナランタイム",
          "イメージレジストリ",
          "スケジューラー",
          "DNS サーバー"
        ],
        "correct": 0,
        "reasons": [
          "ノード上でコンテナの実行を担い、kubelet と連携する。",
          "イメージを保存・配布する場所で、ノード上の実行環境ではない。",
          "Pod の配置先を選ぶ。",
          "名前解決を担当する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/containers/"
      },
      {
        "number": 30,
        "category": "コンテナオーケストレーション",
        "prompt": "対応するコントローラーが稼働している環境で、同じホスト名の /shop と /help を別々の Service に振り分けたい。既存の Ingress API を使う場合の設定はどれか。",
        "choices": [
          "Ingress にパスごとの転送先 Service を定義する",
          "同じホスト名に二つの DNS レコードを追加するだけ",
          "Service のポート名だけを変える",
          "Pod のレプリカ数を増やす"
        ],
        "correct": 0,
        "reasons": [
          "HTTP のパスに応じたルールをコントローラーが反映する。",
          "DNS は URL のパスを見て振り分けない。",
          "ポート名は HTTP パスの転送ルールではない。",
          "処理能力を変えてもパス別の宛先は指定されない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 31,
        "category": "コンテナオーケストレーション",
        "prompt": "社内アプリで DB 用 Pod への接続を業務用 Pod に限定したい。NetworkPolicy の定義を実際の通信制御に反映するため、基盤側で何を確認するか。",
        "choices": [
          "イメージのタグがすべて同じか",
          "すべての Pod が同じノードか",
          "ネットワークプラグインが NetworkPolicy をサポートしているか",
          "DNS 名が短いか"
        ],
        "correct": 2,
        "reasons": [
          "タグの一致はネットワーク制御の実装条件ではない。",
          "通信ポリシーの適用に同一ノードへの集約は必要ない。",
          "ポリシーを実装するネットワーク機能がなければ、定義だけでは制御されない。",
          "名前の長さからポリシーの対応状況は判断できない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
      },
      {
        "number": 32,
        "category": "コンテナオーケストレーション",
        "prompt": "管理者が高速用と標準用の二種類のストレージを提供する。利用者の要求に応じてボリュームを動的に作成する仕組みで、プロビジョナーや作成パラメーターを種類ごとに定義するのはどれか。",
        "choices": [
          "PersistentVolumeClaim",
          "VolumeMount",
          "ResourceQuota",
          "StorageClass"
        ],
        "correct": 3,
        "reasons": [
          "容量などを要求する側であり、種類ごとの作成方式を定義する側ではない。",
          "コンテナ内のマウント先などを指定する。",
          "使用量の合計を制限するもので、作成方式を選ぶ定義ではない。",
          "利用者は要求側からクラス名を指定し、対応する方式で作成を依頼できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/storage-classes/"
      },
      {
        "number": 33,
        "category": "コンテナオーケストレーション",
        "prompt": "アプリの認証情報を Kubernetes Secret に保存する。データが Base64 で表現されていることだけでは何が保証されないか。",
        "choices": [
          "値をテキストで表現できること",
          "保存先で暗号化されていること",
          "元のバイト列を表現できること",
          "テキスト形式の設定に値を記載できること"
        ],
        "correct": 1,
        "reasons": [
          "バイナリを文字列で表すことは Base64 の用途である。",
          "Base64 は表現形式で、保存時の暗号化とアクセス制御は別に確認する必要がある。",
          "Base64 は元データを保持する符号化方式である。",
          "文字列として設定に含められることと、内容の保護は別である。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
      },
      {
        "number": 34,
        "category": "コンテナオーケストレーション",
        "prompt": "セレクター付き Service の接続先を調査する。バックエンドのアドレスとポート、各エンドポイントの準備状態を一覧で確認したい。どのリソースを見るか。",
        "choices": [
          "ConfigMap",
          "StorageClass",
          "EndpointSlice",
          "ServiceAccount"
        ],
        "correct": 2,
        "reasons": [
          "設定値を保持するが、接続先の稼働状態は自動で集約しない。",
          "ストレージの種類を定義する。",
          "Service に対応する接続先を分割して管理し、アドレスやポート、準備状態を示す。",
          "アプリの識別情報であり通信先の一覧ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/"
      },
      {
        "number": 35,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "Deployment でアプリのイメージを更新し、その後にレプリカ数を3から5へ増やした。以前のリビジョンが残っている状態で、更新前のリビジョンへロールバックすると何が戻るか。",
        "choices": [
          "Pod テンプレートは旧版に戻り、希望レプリカ数は5のまま",
          "イメージと台数が両方とも更新前に戻る",
          "イメージは新版のままで台数だけ3に戻る",
          "永続ボリュームのデータも更新前に戻る"
        ],
        "correct": 0,
        "reasons": [
          "リビジョンに記録されるのは Pod テンプレートで、台数変更はロールバックの対象外である。",
          "レプリカ数は Pod テンプレートに含まれない。",
          "ロールバックは台数だけを変更する操作ではない。",
          "アプリの配布履歴とは別にデータの復元が必要である。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 36,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "起動に数分かかるアプリが、初期化中に生存確認の失敗で再起動を繰り返す。起動後の異常にはこれまでどおり短時間で対応したい。",
        "choices": [
          "生存確認を常に無効にする",
          "生存確認の失敗許容回数を常に大幅に増やす",
          "Service のポートを変更する",
          "起動に必要な時間を許容する startupProbe を追加する"
        ],
        "correct": 3,
        "reasons": [
          "起動後の異常も検知できなくなる。",
          "起動後の異常への反応まで遅くなる。",
          "起動確認と生存確認のタイミングは変わらない。",
          "起動確認が成功するまで生存確認などを待たせ、起動後は通常の判定を使える。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/"
      },
      {
        "number": 37,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "コンテナ内の独自ファイルだけにアプリの診断メッセージを書いている。一般的なコンテナログの仕組みで収集するため、アプリの出力先をどこに変えるか。",
        "choices": [
          "イメージのタグ",
          "Pod の名前",
          "Service のポート名",
          "標準出力と標準エラー出力"
        ],
        "correct": 3,
        "reasons": [
          "配布する版の識別に使い、実行中のログを受け取らない。",
          "オブジェクトの識別子であり、連続するメッセージを出力する場所ではない。",
          "ネットワーク上のポートの識別に使う。",
          "コンテナランタイムが扱う通常のログ経路に載せられる。長期保管は別途設計する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/cluster-administration/logging/"
      },
      {
        "number": 38,
        "category": "クラウドネイティブアーキテクチャ",
        "prompt": "注文処理の観測で、1分ごとのエラー件数をグラフにし、急増した時間帯を見つけたい。まず用意するデータはどれか。",
        "choices": [
          "特定の注文1件のトレースだけ",
          "時刻と対応付けたエラー件数のメトリクス",
          "現在のイメージ名だけ",
          "担当者の一覧だけ"
        ],
        "correct": 1,
        "reasons": [
          "個別の経路は追えるが全注文のエラー数は分からない。",
          "数値の推移として比較でき、増加した時間帯を見つけやすい。",
          "配布した版から時間ごとの件数は算出できない。",
          "運用体制の情報であって実際のエラー件数ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/cluster-administration/observability/"
      },
      {
        "number": 39,
        "category": "クラウドネイティブアーキテクチャ",
        "prompt": "複数のサービスが公開する時系列メトリクスを収集・保存し、ラベルで絞って PromQL で集計したい。適したプロジェクトはどれか。",
        "choices": [
          "CoreDNS",
          "containerd",
          "Prometheus",
          "etcd"
        ],
        "correct": 2,
        "reasons": [
          "名前解決を担う DNS サーバーである。",
          "コンテナの実行を担うランタイムである。",
          "時系列データの収集と保存、PromQL による問い合わせを提供する。",
          "分散キーバリューストアで、PromQL の問い合わせ基盤ではない。"
        ],
        "reference": "https://www.cncf.io/projects/prometheus/"
      },
      {
        "number": 40,
        "category": "クラウドネイティブアーキテクチャ",
        "prompt": "複数言語で作られたアプリの計装を統一し、トレースやメトリクスの送信先を将来変更できるようにしたい。特定の監視製品に依存しない API や SDK を提供するのはどれか。",
        "choices": [
          "OpenTelemetry",
          "Helm",
          "CoreDNS",
          "Kubernetes の Deployment"
        ],
        "correct": 0,
        "reasons": [
          "計装や観測データの収集・転送を標準化し、保存や分析の仕組みを選べる。",
          "Kubernetes アプリのパッケージ管理を担う。",
          "サービス名などの名前解決に使う。",
          "Pod の配布や更新を管理するリソースで、アプリの計装 API ではない。"
        ],
        "reference": "https://www.cncf.io/projects/opentelemetry/"
      },
      {
        "number": 41,
        "category": "コンテナオーケストレーション",
        "prompt": "検証用のPersistentVolumeClaimを削除した後も、管理者が内容を確認するまでストレージを残したい。PersistentVolumeの回収ポリシーには何を選ぶ？",
        "choices": [
          "Delete",
          "Retain",
          "ReadWriteOnce",
          "WaitForFirstConsumer"
        ],
        "correct": 1,
        "reasons": [
          "対応するストレージでは背後の資源も削除されます。",
          "解放後もデータを残し、管理者が手動で回収できます。",
          "単一ノードからの読み書きを表すアクセスモードです。",
          "利用するPodが現れるまでバインドを待つ設定です。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/persistent-volumes/"
      },
      {
        "number": 42,
        "category": "Kubernetesの基礎",
        "prompt": "運用画面から送ったリソースの作成要求を受け付ける、コントロールプレーンの窓口はどれか。",
        "choices": [
          "etcd",
          "kube-scheduler",
          "kubelet",
          "kube-apiserver"
        ],
        "correct": 3,
        "reasons": [
          "状態を保存するデータストアです。",
          "未配置の Pod に対してノードを選びます。",
          "各ノードでコンテナの稼働を管理します。",
          "Kubernetes API を公開し、クライアントの要求を受けます。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/components/"
      },
      {
        "number": 43,
        "category": "Kubernetesの基礎",
        "prompt": "自社で管理する標準構成のクラスターで、API に登録されたオブジェクトの状態を復旧できるようにしたい。永続的なキーと値の保存先としてバックアップ対象になるのはどれか。",
        "choices": [
          "etcd",
          "CoreDNS",
          "コンテナレジストリ",
          "kube-proxy"
        ],
        "correct": 0,
        "reasons": [
          "クラスターの構成や状態を保持します。アプリのボリュームは別途保護します。",
          "サービス名などの名前解決を担当します。",
          "配布するイメージを保管します。",
          "ノード上の通信ルールを管理する構成要素です。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/components/"
      },
      {
        "number": 44,
        "category": "Kubernetesの基礎",
        "prompt": "配置先が決まった Pod について、ノード上で仕様どおりにコンテナが動くようランタイムと連携するエージェントはどれか。",
        "choices": [
          "kube-scheduler",
          "kube-apiserver",
          "kubelet",
          "CoreDNS"
        ],
        "correct": 2,
        "reasons": [
          "配置先を決める段階を担当します。",
          "API の窓口であり、各ノードでコンテナを管理する役割とは異なります。",
          "割り当てられた Pod の仕様を基にノード上で稼働を管理します。",
          "名前解決を行います。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/components/"
      },
      {
        "number": 45,
        "category": "Kubernetesの基礎",
        "prompt": "自動配信ツールが Deployment にビルド記録の長い URL を付記する。検索条件には使わず、Pod の動作も変えたくない。適した記録場所はどれか。",
        "choices": [
          "Deployment のラベル値",
          "Deployment 自身の annotations",
          "Pod の環境変数",
          "Deployment の名前"
        ],
        "correct": 1,
        "reasons": [
          "文字種と長さに制約があり、URL をそのまま格納する用途には向きません。",
          "選択に使わない補足情報を文字列で付けられます。",
          "実行環境と Pod テンプレートを変更してしまいます。",
          "識別に用いる名前には書式制限があり、補足情報の追記には使えません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/"
      },
      {
        "number": 46,
        "category": "Kubernetesの基礎",
        "prompt": "同じ Namespace で Pod を削除し、同じ名前で作り直した。監査記録で新旧を確実に区別するには何を比較するか。",
        "choices": [
          "metadata.name",
          "metadata.namespace",
          "kind",
          "metadata.uid"
        ],
        "correct": 3,
        "reasons": [
          "同じ名前が再利用されています。",
          "新旧とも同じ所属先です。",
          "どちらも Pod なので区別できません。",
          "オブジェクトの作成ごとに固有の識別子が割り当てられます。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/names/"
      },
      {
        "number": 47,
        "category": "Kubernetesの基礎",
        "prompt": "研修用 Namespace で、メモリー上限を書き忘れたコンテナに、Pod の受け入れ時に既定の上限値を補いたい。何を設定するか。",
        "choices": [
          "ResourceQuota",
          "PriorityClass",
          "LimitRange",
          "HorizontalPodAutoscaler"
        ],
        "correct": 2,
        "reasons": [
          "Namespace 全体の使用枠を制限し、個々の既定値を補う設定とは異なります。",
          "スケジューリング時の優先度を表します。",
          "コンテナ単位に既定の上限や要求量を設定できます。",
          "負荷などに応じてレプリカ数を調整します。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/policy/limit-range/"
      },
      {
        "number": 48,
        "category": "Kubernetesの基礎",
        "prompt": "単一コンテナの Pod が終了コード1で停止し、再起動ポリシーは Never である。再起動されず終了が確定したときの Pod の phase はどれか。",
        "choices": [
          "Succeeded",
          "Failed",
          "Pending",
          "Running"
        ],
        "correct": 1,
        "reasons": [
          "すべて正常終了した場合の値です。",
          "全コンテナが終了し、一つ以上が失敗しています。",
          "受理後に実行の準備が整うのを待つ段階です。",
          "少なくとも一つが実行中、起動中などの段階です。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/"
      },
      {
        "number": 49,
        "category": "Kubernetesの基礎",
        "prompt": "同種の集計を合計12回正常終了させる Job を作る。並列度の目標は3としたい。固定完了数の Job の指定はどれか。",
        "choices": [
          "completions が12、parallelism が3",
          "completions が3、parallelism が12",
          "completions が12、backoffLimit が3だけ",
          "parallelism が3、backoffLimit が12だけ"
        ],
        "correct": 0,
        "reasons": [
          "必要な成功数と並行実行の規模を別々に指定します。",
          "成功数と並列度が逆です。",
          "失敗時の再試行を制限しても並列度3を指定できません。",
          "再試行の上限は必要な正常終了数を表しません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
      },
      {
        "number": 50,
        "category": "コンテナオーケストレーション",
        "prompt": "動画の変換途中のファイルを同じ Pod 内の二つのコンテナで共有する。コンテナの再起動には耐え、Pod がノードから削除されたら自動で破棄したい。",
        "choices": [
          "emptyDir",
          "各コンテナの書き込み可能レイヤー",
          "hostPath",
          "ConfigMap のボリューム"
        ],
        "correct": 0,
        "reasons": [
          "Pod の存続中は共有でき、コンテナだけの再起動では消えません。",
          "別々のコンテナから同じ領域を共有できません。",
          "ノードのディレクトリを使うため、Pod 削除に連動した破棄は保証されません。",
          "設定を読み取る用途で、変換途中の書き込み先には使えません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/volumes/"
      },
      {
        "number": 51,
        "category": "コンテナオーケストレーション",
        "prompt": "独自に接続先を選ぶクライアントが、DNS から準備済みの各 Pod の IP を直接取得したい。セレクター付きの Service をどうするか。",
        "choices": [
          "通常の ClusterIP を自動割り当てする",
          "sessionAffinity を ClientIP にする",
          "clusterIP を None にする",
          "ポートに名前を付ける"
        ],
        "correct": 2,
        "reasons": [
          "名前は通常、個々の Pod ではなく仮想 IP に解決されます。",
          "接続先の固定に関する設定で、DNS の応答形式は変わりません。",
          "ヘッドレス Service となり、仮想 IP を介さず接続先を名前解決できます。",
          "ポートの識別に使う設定で、ヘッドレスにはなりません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 52,
        "category": "コンテナオーケストレーション",
        "prompt": "Service の利用者にはポート80で公開し、転送先の Pod は8080で待ち受ける。ポート番号の対応はどれか。",
        "choices": [
          "port が8080、targetPort が80",
          "port が80、targetPort は省略",
          "port が8080、targetPort が8080",
          "port が80、targetPort が8080"
        ],
        "correct": 3,
        "reasons": [
          "送信先と利用者側が逆です。",
          "省略すると通常は port と同じ80に転送します。",
          "利用者が指定する番号も8080になってしまいます。",
          "利用者側のポートから転送先の待ち受けポートに対応付けます。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 53,
        "category": "コンテナオーケストレーション",
        "prompt": "定期保守で Eviction API を使ってノードを空ける。正常なレプリカが5個ある状態で、保守による退避中も少なくとも4個を利用可能に保つ制約はどれか。",
        "choices": [
          "Deployment の replicas を4にする",
          "PodDisruptionBudget の minAvailable を4にする",
          "Pod の restartPolicy を Always にする",
          "Deployment の更新時の maxSurge を1にする"
        ],
        "correct": 1,
        "reasons": [
          "目標数を減らすだけで、保守時の退避を制限できません。",
          "対象の自発的な退避を制限します。突発的な故障まで防ぐ保証はありません。",
          "コンテナの再起動方針であり、退避数を調整しません。",
          "ローリング更新時の一時的な増加数を定めるものです。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/disruptions/"
      },
      {
        "number": 54,
        "category": "コンテナオーケストレーション",
        "prompt": "3ゾーンのどこにも十分な空きがある。新しい Pod の配置で同じアプリの個数がゾーン間で偏らないよう、許容する個数差を直接指定したい。",
        "choices": [
          "nodeSelector に一つのゾーンを指定",
          "全 Pod に同じ優先度を指定",
          "topologySpreadConstraints の maxSkew",
          "レプリカ数を3の倍数に設定"
        ],
        "correct": 2,
        "reasons": [
          "一つのゾーンに配置先を絞り込みます。",
          "他の Pod との優先順位を表し、ゾーン間の差は指定できません。",
          "ゾーンを表すキーと対象のセレクターを指定し、分布の偏りを制限できます。",
          "総数が割り切れても配置の均等性は保証されません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/"
      },
      {
        "number": 55,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "アプリの新旧バージョンを同時に動かせない。Deployment のバージョン更新時、旧版の Pod をすべて終了してから新版を作りたい。停止時間は許容する。",
        "choices": [
          "更新戦略を Recreate にする",
          "RollingUpdate で maxSurge を1にする",
          "revisionHistoryLimit を0にする",
          "minReadySeconds を長くする"
        ],
        "correct": 0,
        "reasons": [
          "更新時に旧 Pod の終了を待って新版を作ります。",
          "新版を先に増やせるため、新旧が重なる可能性があります。",
          "古い ReplicaSet の履歴保持数を変える設定です。",
          "利用可能と判定するまでの時間であり、新旧の重複を禁止しません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 56,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "Deployment の更新後、Pod が Ready になっても短時間で異常終了する場合がある。新しい Pod が再起動せず Ready のまま30秒経過してから利用可能数に含めたい。",
        "choices": [
          "progressDeadlineSeconds を30にする",
          "terminationGracePeriodSeconds を30にする",
          "readinessProbe の initialDelaySeconds を30にする",
          "minReadySeconds を30にする"
        ],
        "correct": 3,
        "reasons": [
          "更新の進捗がないと判定する期限です。",
          "終了処理を待つ猶予です。",
          "最初の検査を遅らせても Ready 後の安定時間を測れません。",
          "安定して Ready であるべき最短時間を指定します。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 57,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "展示用ノードに必要なイメージを事前配布する。起動時は取得を一切試みず、ローカルにない場合は起動を失敗させたい。imagePullPolicy はどれか。",
        "choices": [
          "IfNotPresent",
          "Always",
          "ポリシーを省略して latest タグを指定",
          "Never"
        ],
        "correct": 3,
        "reasons": [
          "手元にない場合に取得を試みます。",
          "起動時にレジストリに問い合わせます。",
          "新規作成時は通常 Always となります。",
          "ローカルのイメージだけを利用します。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/containers/images/"
      },
      {
        "number": 58,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "Deployment の更新が期限を超えて進まない。外部の自動復旧ツールは導入していない。progressDeadlineSeconds の超過で Kubernetes が標準で行うことはどれか。",
        "choices": [
          "必ず直前の版へ自動で戻す",
          "進捗停止をステータス条件に記録する",
          "希望レプリカ数を自動で0にする",
          "旧版の履歴をすべて削除する"
        ],
        "correct": 1,
        "reasons": [
          "期限の設定だけでロールバックは実行されません。",
          "Progressing が False となり、理由に ProgressDeadlineExceeded が記録されます。",
          "進捗の報告によって希望数は変更されません。",
          "履歴の保持は別の設定で管理します。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 59,
        "category": "クラウドネイティブアーキテクチャ",
        "prompt": "ノードごとに異なる対応コンテナランタイムを採用できるよう、kubelet とランタイムの間の通信仕様を共通化する仕組みはどれか。",
        "choices": [
          "CSI",
          "CNI",
          "CRI",
          "OCI Image Specification"
        ],
        "correct": 2,
        "reasons": [
          "ストレージを接続するためのインターフェースです。",
          "コンテナのネットワーク構成に関する仕様です。",
          "コンテナランタイムと kubelet の間のインターフェースです。",
          "イメージの形式を定め、kubelet との通信仕様とは役割が異なります。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/cri/"
      },
      {
        "number": 60,
        "category": "クラウドネイティブアーキテクチャ",
        "prompt": "社内の申請リソースに希望する保管領域の容量を記録する。実際の容量と希望値がずれた場合にも自動的に近づけ続ける仕組みはどれか。",
        "choices": [
          "コントローラーによる制御ループ",
          "申請時だけの書式検査",
          "監査ログへの変更履歴の保存",
          "現在の容量を表示するダッシュボード"
        ],
        "correct": 0,
        "reasons": [
          "現在の状態を観測し、希望状態に近づくよう継続的に調整します。",
          "受理した後の容量の変化は調整できません。",
          "履歴を記録するだけでは差を修正できません。",
          "可視化だけでは調整処理は行われません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/controller/"
      },
      {
        "number": 61,
        "category": "Kubernetesの基礎",
        "prompt": "定期集計の保守中、実行中の Job はそのまま完了させ、CronJob の定義を残して次回以降の起動を一時停止したい。どの設定が適切か。",
        "choices": [
          "suspend を true にする",
          "concurrencyPolicy を Forbid にする",
          "successfulJobsHistoryLimit を0にする",
          "concurrencyPolicy を Replace にする"
        ],
        "correct": 0,
        "reasons": [
          "新たな起動を止めます。開始済みの Job には影響しません。解除時は未実行分の扱いも確認します。",
          "前の実行が終われば次の予定で起動できます。",
          "成功済みの履歴保持数を変えるだけです。",
          "前の実行が続いている場合に新しい実行で置き換えます。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/"
      },
      {
        "number": 62,
        "category": "Kubernetesの基礎",
        "prompt": "チームで複数のマニフェストをレビューする。対象が Deployment か Service かを直接示すフィールドはどれか。",
        "choices": [
          "apiVersion",
          "metadata.name",
          "metadata.namespace",
          "kind"
        ],
        "correct": 3,
        "reasons": [
          "利用する API のグループやバージョンを表します。",
          "個々のオブジェクトの名前です。",
          "所属先の名前空間を表します。",
          "作成するオブジェクトの種類を表します。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/kubernetes-objects/"
      },
      {
        "number": 63,
        "category": "Kubernetesの基礎",
        "prompt": "在庫アプリのうち環境が本番または検証である Pod を選ぶ。app は stock、env は prod または test とする。正しいラベルセレクターはどれか。",
        "choices": [
          "app=stock,env=prod,env=test",
          "app=stock,env in (prod,test)",
          "app in (stock,prod,test)",
          "app=stock,env"
        ],
        "correct": 1,
        "reasons": [
          "同じキーに二つの異なる値を同時に要求しています。",
          "コンマで二条件を同時に課し、in で環境の候補をまとめます。",
          "環境の値を app の候補に含めてしまっています。",
          "env の存在しか確認せず、開発環境も該当し得ます。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/"
      },
      {
        "number": 64,
        "category": "Kubernetesの基礎",
        "prompt": "開発部と営業部の Namespace を分けた。次のうち Namespace を指定しても部門ごとに分割して管理できない、クラスター全体に属するリソースはどれか。",
        "choices": [
          "Service",
          "ConfigMap",
          "Node",
          "Job"
        ],
        "correct": 2,
        "reasons": [
          "サービス名は Namespace ごとに管理できます。",
          "設定を保持する名前空間内のリソースです。",
          "ワーカーノードのオブジェクトは Namespace に属しません。",
          "バッチ処理を管理する Job も Namespace に属します。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/"
      },
      {
        "number": 65,
        "category": "Kubernetesの基礎",
        "prompt": "ある Pod を直接所有する ReplicaSet の名前と UID を調べたい。ラベルが似た別の ReplicaSet もある。Pod のどこを見るか。",
        "choices": [
          "metadata.ownerReferences",
          "metadata.labels",
          "spec.nodeName",
          "status.podIP"
        ],
        "correct": 0,
        "reasons": [
          "所有者への参照には種類、名前、UID などが含まれます。",
          "グループ選択の情報であり、所有関係そのものは示しません。",
          "配置されたノードの名前です。",
          "通信に使うアドレスで、所有者の情報ではありません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/owners-dependents/"
      },
      {
        "number": 66,
        "category": "Kubernetesの基礎",
        "prompt": "外部資源の後片付けが必要なオブジェクトで削除要求が受理された。deletionTimestamp が付き、finalizers に項目が残っている。通常の流れはどれか。",
        "choices": [
          "削除要求が拒否されたと判断する",
          "残った項目をバックアップ一覧として扱う",
          "同じ名前で直ちに新規作成する",
          "担当コントローラーが後処理を終え、該当項目を外すのを待つ"
        ],
        "correct": 3,
        "reasons": [
          "削除時刻の付与は削除処理が開始されたことを示します。",
          "削除前に必要な処理を識別するキーです。",
          "元のオブジェクトが存在している間は同じ種類とスコープで名前が競合します。",
          "必要な処理が完了し、すべての項目がなくなるまで最終削除は保留されます。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/finalizers/"
      },
      {
        "number": 67,
        "category": "Kubernetesの基礎",
        "prompt": "手動作成した単発 Job の成功または失敗が確定してから、約1時間後に自動削除の対象にしたい。どの指定が合うか。",
        "choices": [
          "activeDeadlineSeconds を3600にする",
          "backoffLimit を1にする",
          "ttlSecondsAfterFinished を3600にする",
          "successfulJobsHistoryLimit を1にする"
        ],
        "correct": 2,
        "reasons": [
          "実行時間に上限を設ける設定です。",
          "失敗時の再試行回数に関係します。",
          "完了または失敗後から秒数を数え、期限後に削除対象となります。",
          "CronJob が残す成功済み Job の個数に関する設定です。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/ttlafterfinished/"
      },
      {
        "number": 68,
        "category": "Kubernetesの基礎",
        "prompt": "Linux ノードのコンテナに CPU 上限を設定した。処理待ちが増え、上限を超えて CPU を使おうとした場合、通常どのように制御されるか。",
        "choices": [
          "上限到達だけで必ず強制終了される",
          "CPU の利用時間が制限される",
          "予約した CPU 量が自動的に増える",
          "必ず別のノードへ移される"
        ],
        "correct": 1,
        "reasons": [
          "CPU の超過は通常、処理時間の制限で制御します。",
          "スロットリングによって使える CPU 時間が抑えられます。",
          "上限に達してもリクエスト値自体は変わりません。",
          "CPU 上限の適用はノードの再配置を意味しません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "number": 69,
        "category": "Kubernetesの基礎",
        "prompt": "研修用 Pod は全コンテナと Pod 自体に CPU・メモリーの要求量も上限もなく、既定値の補完もない。割り当てられる QoS クラスはどれか。",
        "choices": [
          "BestEffort",
          "Guaranteed",
          "Burstable",
          "PriorityClass"
        ],
        "correct": 0,
        "reasons": [
          "CPU とメモリーの要求量や上限がどちらも設定されていません。",
          "必要な資源の要求量と上限を明示して一致させるなどの条件があります。",
          "少なくとも一部の CPU またはメモリー設定があり、Guaranteed にならない場合の区分です。",
          "スケジューリングの優先度を表し、QoS の区分ではありません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/"
      },
      {
        "number": 70,
        "category": "コンテナオーケストレーション",
        "prompt": "社内 DNS に登録された外部システムのホスト名を、クラスター内の Service 名から CNAME で参照したい。通信の中継は不要である。",
        "choices": [
          "NodePort",
          "LoadBalancer",
          "通常の ClusterIP",
          "ExternalName"
        ],
        "correct": 3,
        "reasons": [
          "ノードのポートでサービスを公開する方式です。",
          "外部ロードバランサーとの連携に使います。",
          "通常は仮想 IP を割り当て、指定した外部名への別名にはなりません。",
          "DNS の別名として外部ホスト名を返し、プロキシ処理は行いません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 71,
        "category": "コンテナオーケストレーション",
        "prompt": "対応するクラウド環境で TCP サービスのために外部ロードバランサーを自動手配したい。Service の type には何を指定するか。",
        "choices": [
          "NodePort",
          "ExternalName",
          "LoadBalancer",
          "ClusterIP"
        ],
        "correct": 2,
        "reasons": [
          "ノード上にポートを確保しますが、外部ロードバランサーの作成を要求しません。",
          "別の DNS 名を返すための種類です。",
          "対応する連携機能がクラウド側のロードバランサーを用意します。",
          "基本的にクラスター内の仮想 IP を提供します。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 72,
        "category": "コンテナオーケストレーション",
        "prompt": "対応する CSI ドライバーで、同じノード上の別 Pod を含めて同時に一つの Pod だけにボリュームの読み書きを許したい。適切なアクセスモードはどれか。",
        "choices": [
          "ReadWriteOnce",
          "ReadWriteOncePod",
          "ReadOnlyMany",
          "ReadWriteMany"
        ],
        "correct": 1,
        "reasons": [
          "一つのノードに制限しますが、そのノードの複数 Pod が利用できる場合があります。",
          "クラスター内で一つの Pod にマウントを制限します。",
          "複数ノードからの読み取り用で、書き込み要件に合いません。",
          "複数ノードからの読み書きを許すモードです。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/persistent-volumes/"
      },
      {
        "number": 73,
        "category": "コンテナオーケストレーション",
        "prompt": "画像処理 Pod は高速ノードを優先するが、空きがなければ標準ノードでも動かしたい。ノードのラベルを使い、必須条件にせず配置の評価に加える方法はどれか。",
        "choices": [
          "ノードアフィニティの required 条件",
          "高速ノードだけを選ぶ nodeSelector",
          "特定の高速ノードを nodeName で指定",
          "ノードアフィニティの preferred 条件"
        ],
        "correct": 3,
        "reasons": [
          "条件に一致しないノードは候補から外れます。",
          "ラベルの一致が必須になります。",
          "配置先を直接指定するため代替候補を選べません。",
          "一致するノードを加点し、一致しなくても候補に残せます。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/"
      },
      {
        "number": 74,
        "category": "コンテナオーケストレーション",
        "prompt": "証明書を通常の Secret ボリュームでマウントしている。subPath は使わず、アプリは起動時にだけ証明書を読み込む。Secret の更新後に考慮する点はどれか。",
        "choices": [
          "ファイルへの反映を確認し、アプリにも新しい内容を読み込ませる",
          "Secret の更新で Pod は必ず自動再作成される",
          "保存と同時に全プロセスのメモリーも書き換わる",
          "通常のマウントではファイルも更新されない"
        ],
        "correct": 0,
        "reasons": [
          "ボリュームは遅れて更新される場合があり、読み込み済みのデータはアプリ側で更新が必要です。",
          "標準の Secret 更新だけでは Pod の再作成は保証されません。",
          "ファイルの更新とアプリ内の状態は別です。",
          "通常の Secret ボリュームには変更が最終的に反映されます。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
      },
      {
        "number": 75,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "Deployment のイメージと環境変数を別々の更新で変更する。最初の変更だけの状態でロールアウトを開始させず、両方の変更をまとめて反映したい。",
        "choices": [
          "履歴保持数を1にする",
          "ロールアウトを一時停止し、両方の変更後に再開する",
          "maxSurge を0にする",
          "minReadySeconds を増やす"
        ],
        "correct": 1,
        "reasons": [
          "履歴数の制限では変更の反映時期をまとめられません。",
          "停止中のテンプレート変更をまとめて再開時に反映できます。",
          "更新中の追加 Pod 数を制限しますが、更新開始は止まりません。",
          "利用可能になる判定を遅らせても最初の更新が始まります。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 76,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "希望数10の Deployment で RollingUpdate を使う。maxUnavailable が25%、maxSurge も25%のとき、それぞれの設定値を個数に換算するとどうなるか。",
        "choices": [
          "利用不可は3個、追加は2個",
          "利用不可も追加も2個",
          "利用不可は2個、追加は3個",
          "利用不可も追加も3個"
        ],
        "correct": 2,
        "reasons": [
          "端数の丸め方が逆です。",
          "追加できる数には切り上げを使います。",
          "10の25%は2.5で、利用不可は切り捨て、追加は切り上げます。",
          "利用不可の数には切り捨てを使います。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 77,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "社内の非公開レジストリからイメージを取得する。Pod と同じ Namespace に取得用の Secret が用意されている。Pod の仕様で直接参照する欄はどれか。",
        "choices": [
          "imagePullPolicy",
          "envFrom",
          "volumeMounts",
          "imagePullSecrets"
        ],
        "correct": 3,
        "reasons": [
          "取得を試みる条件を決める設定です。",
          "起動するコンテナの環境変数を設定します。",
          "コンテナ内でボリュームを参照する位置を指定します。",
          "イメージ取得時に利用する認証情報を名前で指定します。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/containers/images/"
      },
      {
        "number": 78,
        "category": "クラウドネイティブアーキテクチャ",
        "prompt": "クラウドごとに異なる API との連携を Kubernetes の共通部分から分離する。クラウド側でノードの存在を確認するなどの処理を担当する構成要素はどれか。",
        "choices": [
          "cloud-controller-manager",
          "kube-scheduler",
          "etcd",
          "CoreDNS"
        ],
        "correct": 0,
        "reasons": [
          "クラウド事業者に依存する制御処理を分離します。",
          "未配置の Pod の実行先を選びます。",
          "クラスターの状態を保存します。",
          "クラスター内の名前解決を提供します。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/cloud-controller/"
      },
      {
        "number": 79,
        "category": "クラウドネイティブアーキテクチャ",
        "prompt": "社内で Report という新しい種類を Kubernetes API に追加し、登録された内容に応じてレポートを自動生成したい。独自の API サーバーを用意しない場合、適切な組み合わせはどれか。",
        "choices": [
          "CustomResourceDefinition だけ",
          "ConfigMap とラベル",
          "CustomResourceDefinition と専用コントローラー",
          "Namespace と ResourceQuota"
        ],
        "correct": 2,
        "reasons": [
          "種類は登録できますが、レポート生成の処理は実装されません。",
          "設定と分類情報を持てますが、新しい API の種類は追加されません。",
          "新しい種類を定義し、専用の制御処理で申請内容を実現します。",
          "所属と利用枠を管理する組み合わせです。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/"
      },
      {
        "number": 80,
        "category": "クラウドネイティブアーキテクチャ",
        "prompt": "多数のノードの稼働確認で、各 kubelet が kube-node-lease 名前空間で定期的に更新する軽量なオブジェクトはどれか。",
        "choices": [
          "Event",
          "Lease",
          "EndpointSlice",
          "PriorityClass"
        ],
        "correct": 1,
        "reasons": [
          "状態変化などの出来事を報告するもので、定期更新する稼働確認用オブジェクトではありません。",
          "ノードごとに更新時刻を記録し、ハートビートとして使います。",
          "サービスの接続先をまとめます。",
          "Pod の優先度を定義します。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/leases/"
      },
      {
        "number": 81,
        "category": "Kubernetesの基礎",
        "prompt": "同じテンプレートから起動する複数の Pod で、各アプリのログに自身の Pod 名を付けたい。アプリから API サーバーを呼び出さず、起動時の環境変数に名前を渡す仕組みはどれか。",
        "choices": [
          "全 Pod 共通の ConfigMap に固定値を書く",
          "Service のポートを参照する",
          "Downward API で metadata.name を参照する",
          "イメージのタグを読み取る"
        ],
        "correct": 2,
        "reasons": [
          "同じ固定値ではレプリカごとの名前を表せません。",
          "ポートは接続先の番号です。",
          "fieldRef で自身の Pod 名を環境変数に渡せます。",
          "同じイメージから起動した Pod は同じタグを使えます。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/downward-api/"
      },
      {
        "number": 82,
        "category": "Kubernetesの基礎",
        "prompt": "新しい店名を ConfigMap に保存したが、環境変数として読み込んだ既存の Pod では表示が古い。設定を起動時に読むアプリで、新しい値を反映するにはどうするか。",
        "choices": [
          "DNS の更新を待つ",
          "Service のポートを変える",
          "ファイルの再同期だけを待つ",
          "対象の Pod を新しく起動し直す"
        ],
        "correct": 3,
        "reasons": [
          "名前解決の変更は環境変数に影響しません。",
          "通信先の設定は店名の読み込みとは無関係です。",
          "環境変数はマウントしたファイルと異なり自動更新されません。",
          "新しい Pod の起動時に更新済みの値が環境変数に渡されます。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/configmap/"
      },
      {
        "number": 83,
        "category": "コンテナオーケストレーション",
        "prompt": "社内の予約 Service には名前付きの TCP ポートがある。クライアントが DNS から接続先のホスト名とポート番号をまとめて取得するにはどのレコードを使うか。",
        "choices": [
          "SRV",
          "A",
          "AAAA",
          "CNAME"
        ],
        "correct": 0,
        "reasons": [
          "名前付きポートのサービス情報として接続先とポート番号が得られます。",
          "IPv4 アドレスを返し、ポート番号は含みません。",
          "IPv6 アドレスを返し、ポート番号は含みません。",
          "別名と正式名の対応を示し、ポート番号は指定しません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/"
      },
      {
        "number": 84,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "店舗ごとのノードで動く DaemonSet のテンプレートを変更した。更新方式が OnDelete で、既存 Pod は正常に動き続けている。テンプレート変更だけで何が起きるか。",
        "choices": [
          "全 Pod が同時に入れ替わる",
          "既存 Pod は残り、置き換え時に新版が使われる",
          "各ノードで順に自動更新される",
          "稼働中のコンテナのイメージだけが即時に変わる"
        ],
        "correct": 1,
        "reasons": [
          "テンプレート変更だけで一斉に削除されません。",
          "OnDelete では既存 Pod の削除後に作られる代替 Pod に変更が反映されます。",
          "自動で段階的に更新するのは RollingUpdate です。",
          "稼働中のプロセスが新しいイメージに切り替わるわけではありません。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/manage-daemon/update-daemon-set/"
      },
      {
        "number": 85,
        "category": "Kubernetesの基礎",
        "prompt": "棚卸しのたびに新しい Job を API から個別に作成する。名前に stock- という接頭辞を付け、後ろの文字列はサーバーに生成させたい。どう指定するか。",
        "choices": [
          "name を常に stock にする",
          "ラベルに stock- を設定する",
          "Namespace の名前を stock にする",
          "name を省き generateName に stock- を指定する"
        ],
        "correct": 3,
        "reasons": [
          "同じ名前の Job が残っていると新規作成が競合します。",
          "ラベルは名前を生成する指定ではありません。",
          "所属先を変えても Job の名前に接頭辞は付きません。",
          "指定した接頭辞にサーバーが接尾辞を付けて名前を生成します。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/names/"
      },
      {
        "number": 86,
        "category": "Kubernetesの基礎",
        "prompt": "新しいクラスターで、Kubernetes のシステムが作るオブジェクト用に用意されている標準の Namespace を確認したい。どれか。",
        "choices": [
          "kube-system",
          "default",
          "kube-node-lease",
          "kube-public"
        ],
        "correct": 0,
        "reasons": [
          "システム用オブジェクトのための名前空間です。",
          "別の名前空間を指定しない利用者向けの初期の所属先です。",
          "ノードの稼働確認に使う Lease を収めます。",
          "クラスターで公開する情報などを置く用途が想定されています。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/"
      },
      {
        "number": 87,
        "category": "Kubernetesの基礎",
        "prompt": "一つの Pod で、常駐する二つの通常コンテナが CPU をそれぞれ 250m と 0.5 要求する。ほかのコンテナも追加負荷もない。CPU リクエストの合計はどれか。",
        "choices": [
          "250.5m",
          "750m",
          "500m",
          "1250m"
        ],
        "correct": 1,
        "reasons": [
          "0.5 CPU を 0.5m として加えています。",
          "CPU の 0.5 は 500m です。250m を加えると 750m になります。",
          "大きい方だけでなく、同時に動く二つの要求量を合計します。",
          "250m に 1 CPU を加えた値で、二つ目の要求量を過大に見積もっています。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "number": 88,
        "category": "Kubernetesの基礎",
        "prompt": "既定の OrderedReady を使う StatefulSet を0から3レプリカへ拡張した。最初の Pod は Running だが Ready になっていない。次の Pod の作成はどうなるか。",
        "choices": [
          "Running だけで次の Pod が作られる",
          "残りの二つも直ちに並行作成される",
          "最初の Pod が Ready になるまで待つ",
          "最初の Pod が正常終了するまで待つ"
        ],
        "correct": 2,
        "reasons": [
          "起動していても準備完了条件が満たされていません。",
          "並行作成は Parallel の場合の挙動です。",
          "通常の順序付き作成では、先行する Pod の稼働と準備完了が必要です。",
          "常駐処理の準備完了とバッチ処理の終了は別です。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/"
      },
      {
        "number": 89,
        "category": "Kubernetesの基礎",
        "prompt": "地域別の集計を一つの Job で4分割する。各 Pod が0から3までの担当番号で入力を選び、すべての番号で成功したら完了させたい。",
        "choices": [
          "NonIndexed で成功数だけを4にする",
          "parallelism を4にするだけ",
          "completions を4にして Indexed を使う",
          "backoffLimit を4にするだけ"
        ],
        "correct": 2,
        "reasons": [
          "どの担当番号が完了したかを区別できません。",
          "並列度を決めても担当番号ごとの完了条件は定義されません。",
          "各完了インデックスに対して成功を追跡できます。再試行に備えて処理の重複には配慮します。",
          "再試行の制限であり、入力の分割数ではありません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
      },
      {
        "number": 90,
        "category": "Kubernetesの基礎",
        "prompt": "通常の Pod 終了時に、アプリが処理中の注文を書き終えるための猶予を既定より長くしたい。Pod のどの指定を見直すか。",
        "choices": [
          "initialDelaySeconds",
          "periodSeconds",
          "activeDeadlineSeconds",
          "terminationGracePeriodSeconds"
        ],
        "correct": 3,
        "reasons": [
          "コンテナ起動後、プローブを始めるまでの待ち時間です。",
          "プローブの実行間隔です。",
          "処理を実行できる期限で、終了処理専用の猶予ではありません。",
          "正常に終了するための猶予を秒単位で設定します。処理の成功自体は保証しません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/"
      },
      {
        "number": 91,
        "category": "Kubernetesの基礎",
        "prompt": "集計 Job でログ転送用コンテナをアプリより先に起動し、アプリと並行して動かしたい。転送処理の常駐で Job の完了を妨げないネイティブサイドカーの指定はどれか。",
        "choices": [
          "initContainers 内の転送役に restartPolicy の Always を指定",
          "通常の初期化コンテナとして常駐させる",
          "通常のアプリコンテナとして終了せず動かす",
          "Job の Pod 全体に Always を指定"
        ],
        "correct": 0,
        "reasons": [
          "再起動可能な初期化コンテナとして動き、主処理終了後の Job 完了を妨げません。",
          "通常の初期化コンテナは終了しないと次の段階へ進めません。",
          "常駐する通常コンテナが残れば Pod の正常終了を待ち続けます。",
          "Job の Pod 全体に許される再起動方針は Never または OnFailure です。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/sidecar-containers/"
      },
      {
        "number": 92,
        "category": "コンテナオーケストレーション",
        "prompt": "一つのアプリが、同じ Namespace の ConfigMap の設定と Secret の証明書を一つのマウント先で別ファイルとして読む。コピー処理を追加せず、複数の入力元を一つにまとめるボリュームはどれか。",
        "choices": [
          "emptyDir",
          "projected",
          "hostPath",
          "downwardAPI 単独"
        ],
        "correct": 1,
        "reasons": [
          "初期状態は空で、指定した二つの入力元を自動で集めません。",
          "複数の対応する入力元を一つのディレクトリに投影できます。",
          "特定のノード上のパスを参照するものです。",
          "Pod の情報を渡す用途で、指定した二種類のオブジェクトはまとめられません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/volumes/"
      },
      {
        "number": 93,
        "category": "コンテナオーケストレーション",
        "prompt": "ゾーンごとに利用可能なディスクが異なる。対応するプロビジョナーで、利用する Pod の配置条件を考慮してからディスクを作成したい。StorageClass の volumeBindingMode はどれか。",
        "choices": [
          "Immediate",
          "WaitForFirstConsumer",
          "Retain",
          "ReadWriteOnce"
        ],
        "correct": 1,
        "reasons": [
          "要求時点で処理するため、将来の Pod の配置条件を考慮できない場合があります。",
          "利用する Pod が現れるまでバインドや動的な作成を遅らせます。",
          "使用後のボリュームの回収方針です。",
          "マウントのアクセスモードであり、作成時期の指定ではありません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/storage-classes/"
      },
      {
        "number": 94,
        "category": "コンテナオーケストレーション",
        "prompt": "同じ送信元 IP から Service に来る通信を、一定時間、可能な範囲で同じバックエンド Pod に振り分けたい。どの設定が直接対応するか。",
        "choices": [
          "sessionAffinity を ClientIP にする",
          "sessionAffinity を None にする",
          "targetPort に名前を使う",
          "Service のセレクターにアプリ名を指定するだけ"
        ],
        "correct": 0,
        "reasons": [
          "クライアント IP に基づいて接続先を選びます。Pod 障害時まで固定する保証はありません。",
          "送信元に基づく固定を無効にします。",
          "宛先ポートの指定方法を変えても振り分けの固定にはなりません。",
          "候補の Pod は絞れますが、複数候補の中から送信元別に固定できません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 95,
        "category": "コンテナオーケストレーション",
        "prompt": "保守対象のノードには通常のアプリ Pod が稼働中で、該当する toleration はない。新規配置を抑え、既存の対象 Pod も退避させるテイントの効果はどれか。",
        "choices": [
          "NoSchedule",
          "PreferNoSchedule",
          "NoExecute に対して無期限の toleration を全 Pod に付ける",
          "NoExecute"
        ],
        "correct": 3,
        "reasons": [
          "新規のスケジューリングを制限しますが、既存 Pod の退避までは行いません。",
          "配置をできるだけ避ける緩やかな条件です。",
          "対象 Pod がテイントを許容するため、この理由では退避しません。",
          "許容しない既存 Pod を退避対象にし、新たな配置も制限します。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/"
      },
      {
        "number": 96,
        "category": "コンテナオーケストレーション",
        "prompt": "急ぎの集計 Pod を待ち行列で優先したいが、実行中の低優先度 Pod を追い出してまでは配置したくない。どの設計が合うか。",
        "choices": [
          "高い優先度で PreemptLowerPriority を使う",
          "通常より低い優先度にする",
          "高い優先度の PriorityClass で preemptionPolicy を Never にする",
          "CPU の要求量だけを増やす"
        ],
        "correct": 2,
        "reasons": [
          "低優先度 Pod の先取りが可能になります。",
          "待ち行列で優先する目的に反します。",
          "待ち行列では優先されますが、空きができるまでほかの Pod を先取りしません。",
          "必要資源が増えるだけで、待ち行列での優先度は上がりません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/"
      },
      {
        "number": 97,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "Deployment の更新中に Available が True になった。旧版の Pod が一部残っていても成り立つこの条件から、直接読み取れることはどれか。",
        "choices": [
          "全 Pod が新版に置き換わった",
          "旧版の履歴が削除された",
          "必要最低限の可用性を満たしている",
          "すべての利用者の要求が成功した"
        ],
        "correct": 2,
        "reasons": [
          "旧版が可用性に寄与している場合もあり、更新完了には別の確認が必要です。",
          "履歴保持数を表す条件ではありません。",
          "更新戦略を踏まえた最低限の利用可能数を確保しています。",
          "利用可能数だけでは個々のリクエストの結果は分かりません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 98,
        "category": "クラウドネイティブアプリケーションの配信",
        "prompt": "通し番号が0〜4の StatefulSet で RollingUpdate の partition を3にしてテンプレートを更新した。正常に更新が進んだ後、新版になる番号はどれか。",
        "choices": [
          "0と1と2",
          "4だけ",
          "0から4のすべて",
          "3と4"
        ],
        "correct": 3,
        "reasons": [
          "境界未満の Pod は旧版を維持します。",
          "境界と同じ3も対象に含みます。",
          "境界を設けているため、一部の Pod に更新が限定されます。",
          "指定した境界以上の番号が更新対象です。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/"
      },
      {
        "number": 99,
        "category": "クラウドネイティブアーキテクチャ",
        "prompt": "繁忙期に Pod の希望数を増やしたところ、CPU の要求量を満たせるノードがなく、複数の Pod が配置待ちになった。対応環境で計算資源を自動的に追加する仕組みはどれか。",
        "choices": [
          "HorizontalPodAutoscaler だけ",
          "ノードのオートスケーリング",
          "Service の負荷分散",
          "PodDisruptionBudget"
        ],
        "correct": 1,
        "reasons": [
          "Pod 数を調整する機能で、ノードを増やす役割はありません。",
          "配置できない Pod の要求に応じてノードを追加できます。基盤の上限などには依存します。",
          "稼働先に通信を分けますが、計算資源は増えません。",
          "計画的な退避を制限する仕組みです。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/"
      },
      {
        "number": 100,
        "category": "クラウドネイティブアーキテクチャ",
        "prompt": "所有者を削除する際、依存オブジェクトを連動して削除せず残す方針を選びたい。Kubernetes でこの扱いを表す用語はどれか。",
        "choices": [
          "Orphan",
          "Foreground",
          "Background",
          "Retain のボリューム回収ポリシー"
        ],
        "correct": 0,
        "reasons": [
          "依存オブジェクトを残し、削除する所有者との関係を切り離します。",
          "削除をブロックする依存オブジェクトの処理を待つ連鎖削除です。",
          "所有者の削除後に依存オブジェクトの削除が進む方式です。",
          "ストレージの回収方針であり、一般の所有関係の削除方式ではありません。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/garbage-collection/"
      }
    ]
  }
};
