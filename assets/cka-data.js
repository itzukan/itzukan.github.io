window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "クラスタ構成・導入・設定",
        "prompt": "クラスタの復旧計画で、Kubernetesが管理する構成情報の保存先を確認する。バックアップ計画の中心になるのはどれか。",
        "choices": [
          "スケジューラー",
          "kubelet",
          "CoreDNS",
          "etcd"
        ],
        "correct": 3,
        "reasons": [
          "Podの配置先を決める。",
          "ノード上でPodの稼働を管理する。",
          "名前解決を担当する。",
          "クラスタの状態を保持するデータストアだ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/components/"
      },
      {
        "number": 2,
        "category": "クラスタ構成・導入・設定",
        "prompt": "複数のコントロールプレーンを持つkubeadm構成で、利用者が個別のAPIサーバーを選ばずに済む共通の接続先を用意したい。何を使うか。",
        "choices": [
          "APIサーバー用のロードバランサー",
          "共有ボリューム",
          "DaemonSet",
          "ResourceQuota"
        ],
        "correct": 0,
        "reasons": [
          "複数のAPIサーバーの前に共通の接続口を用意できる。",
          "データの保存領域だ。",
          "ノード単位でPodを配備する。",
          "使用できる資源量を制限する。"
        ],
        "reference": "https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/high-availability/"
      },
      {
        "number": 3,
        "category": "クラスタ構成・導入・設定",
        "prompt": "ノードのコンテナ実行基盤を選定する。kubeletとコンテナランタイムの間の標準インターフェースはどれか。",
        "choices": [
          "CSI",
          "CNI",
          "CRI",
          "DNS"
        ],
        "correct": 2,
        "reasons": [
          "ストレージとの連携に使う。",
          "ネットワーク構成の連携に使う。",
          "コンテナの実行管理をランタイムに依頼する接点だ。",
          "名前を解決する仕組みだ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/cri/"
      },
      {
        "number": 4,
        "category": "クラスタ構成・導入・設定",
        "prompt": "運用担当に開発用の名前空間だけでPodの一覧を確認してもらう。閲覧用Roleを担当者に結び付けるのはどれか。",
        "choices": [
          "ClusterRoleBinding",
          "対象の名前空間のRoleBinding",
          "Roleの作成だけ",
          "Serviceの作成"
        ],
        "correct": 1,
        "reasons": [
          "クラスタ全体への付与に使い、Roleは参照できない。",
          "その範囲でRoleを担当者に割り当てられる。",
          "権限を定義しても担当者には結び付かない。",
          "通信先を用意する処理だ。"
        ],
        "reference": "https://kubernetes.io/docs/reference/access-authn-authz/rbac/"
      },
      {
        "number": 5,
        "category": "クラスタ構成・導入・設定",
        "prompt": "各ノードから定期的に更新される軽量な生存通知を確認したい。kube-node-lease名前空間で見るリソースはどれか。",
        "choices": [
          "Job",
          "Lease",
          "Secret",
          "Ingress"
        ],
        "correct": 1,
        "reasons": [
          "完了まで実行する処理だ。",
          "ノードごとの更新時刻を生存確認に利用する。",
          "機密情報を保持する。",
          "外部からの経路を定める。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/leases/"
      },
      {
        "number": 6,
        "category": "ワークロードとスケジューリング",
        "prompt": "特定のNoScheduleテイントがあるノードに対して、Podに対応する許容設定を加えた。配置について正しい判断はどれか。",
        "choices": [
          "必ずそのノードに配置される",
          "対象ノードからテイントが消える",
          "そのテイントは許容されるが配置は確約されない",
          "全ノードに1個ずつ配置される"
        ],
        "correct": 2,
        "reasons": [
          "許容は配置先の指定ではない。",
          "設定したのはPod側だ。",
          "資源量など他の条件も配置に関係する。",
          "台数や配備方式を決める設定ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/"
      },
      {
        "number": 7,
        "category": "ワークロードとスケジューリング",
        "prompt": "監視エージェントを対象ノードごとに一つずつ配備している。対応するノードを2台追加したとき、DaemonSetの希望Pod数はどう変わるか。",
        "choices": [
          "2個増える",
          "1個だけ増える",
          "変わらない",
          "元の2倍になる"
        ],
        "correct": 0,
        "reasons": [
          "新しい対象ノードごとに1個必要になる。",
          "追加された対象は2台ある。",
          "固定の複製数を維持する仕組みとは異なる。",
          "増加数は追加された対象ノード数で決まる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/"
      },
      {
        "number": 8,
        "category": "ワークロードとスケジューリング",
        "prompt": "計画保守でノードを停止する。退避を妨げる条件がないか確認しながら、既存の通常のアプリPodを別ノードで稼働できるようにしたい。適する操作はどれか。",
        "choices": [
          "新規配置だけを停止する",
          "ノードの説明文を変える",
          "Serviceの表示名を変える",
          "中断許容条件を尊重してドレインする"
        ],
        "correct": 3,
        "reasons": [
          "既存Podはそのまま残る。",
          "退避は行われない。",
          "Podの配置は変わらない。",
          "新規配置を止め、対象Podの計画的な退避を進める。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/administer-cluster/safely-drain-node/"
      },
      {
        "number": 9,
        "category": "サービスとネットワーク",
        "prompt": "同じ名前空間のアプリから通常のClusterIP型Serviceを名前で参照する。標準のDNSでその名前が示すのはどれか。",
        "choices": [
          "必ず最初のPodのIP",
          "管理端末のIP",
          "ServiceのクラスタIP",
          "etcdのIP"
        ],
        "correct": 2,
        "reasons": [
          "通常のServiceは個別PodのIPを直接返さない。",
          "クラスタ内の接続先ではない。",
          "利用者はPodの入れ替えに依存しない接続先を得られる。",
          "構成の保存先とアプリの通信先は別だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/"
      },
      {
        "number": 10,
        "category": "サービスとネットワーク",
        "prompt": "チームがNetworkPolicyを採用する。定義を保存できることに加え、運用開始前に確認すべき基盤の要件はどれか。",
        "choices": [
          "ネットワーク実装がポリシーを適用できる",
          "全Podが同じ名前を持つ",
          "ディスク容量が全台同じ",
          "全Serviceが同じポートを使う"
        ],
        "correct": 0,
        "reasons": [
          "通信制御には対応する実装が必要だ。",
          "通信制御の要件ではない。",
          "通信の判定機能は決まらない。",
          "ポートの統一は不要だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
      },
      {
        "number": 11,
        "category": "サービスとネットワーク",
        "prompt": "集計Podから帳票Podへ新しく接続する。両側とも該当方向の通信が制限されている場合、どの組み合わせを照合するか。",
        "choices": [
          "集計側の受信と帳票側の送信",
          "両方の送信だけ",
          "両方の受信だけ",
          "集計側の送信と帳票側の受信"
        ],
        "correct": 3,
        "reasons": [
          "新規接続の向きが逆だ。",
          "帳票側の受信を確認できない。",
          "集計側の送信を確認できない。",
          "接続を開始する側から宛先へ両方の許可が必要だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
      },
      {
        "number": 12,
        "category": "サービスとネットワーク",
        "prompt": "ラベルでPodを選ぶServiceで、配備後に転送候補のアドレスを一覧にしたい。関連するどのリソースを確認するか。",
        "choices": [
          "PersistentVolume",
          "EndpointSlice",
          "RoleBinding",
          "CronJob"
        ],
        "correct": 1,
        "reasons": [
          "保存領域を表す。",
          "転送先のアドレスやポートをまとめている。",
          "権限を主体に割り当てる。",
          "実行の予定を管理する。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/"
      },
      {
        "number": 13,
        "category": "ストレージ",
        "prompt": "ゾーンごとに利用可能なディスクが異なる。Podの配置条件を踏まえてからボリュームの確保や紐付けを行いたい。StorageClassのどの方式が合うか。",
        "choices": [
          "WaitForFirstConsumer",
          "Immediate",
          "Retain",
          "ReadWriteOnce"
        ],
        "correct": 0,
        "reasons": [
          "使用するPodの配置条件を考慮できる。",
          "利用するPodが決まる前に確保され得る。",
          "利用終了後の領域の扱いだ。",
          "アクセスモードの指定だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/storage-classes/"
      },
      {
        "number": 14,
        "category": "ストレージ",
        "prompt": "請求処理のデータを手動で確認するまで、PVCを削除しても元の保存領域を自動削除したくない。PVの回収方針はどれか。",
        "choices": [
          "Delete",
          "ReadOnlyMany",
          "WaitForFirstConsumer",
          "Retain"
        ],
        "correct": 3,
        "reasons": [
          "対応する基盤では元の保存領域も削除対象になる。",
          "読み取りのアクセスモードだ。",
          "紐付けのタイミングを決める。",
          "利用終了後も管理者が回収を判断できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/persistent-volumes/"
      },
      {
        "number": 15,
        "category": "トラブルシューティング",
        "prompt": "新しいPodがPendingのままで、配置先は未決定だ。CPU要求が原因か配置条件が原因かを区別するため、最初に何を見るか。",
        "choices": [
          "まだ始まっていないアプリの出力",
          "対象Podのスケジューリングイベント",
          "外部のDNS名だけ",
          "旧版のリリース日"
        ],
        "correct": 1,
        "reasons": [
          "配置前なのでアプリは起動していない。",
          "配置できなかった理由が記録される。",
          "配置の制約を示さない。",
          "現在の配置失敗の理由は分からない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/"
      },
      {
        "number": 16,
        "category": "トラブルシューティング",
        "prompt": "Serviceの転送先が空だ。Podは準備完了で同じ名前空間にある。ラベルを変更した直後なら何を照合するか。",
        "choices": [
          "Pod名とイメージ名",
          "ノード数とService数",
          "ServiceのセレクターとPodの現在のラベル",
          "ログの保持日数"
        ],
        "correct": 2,
        "reasons": [
          "この二つの一致は不要だ。",
          "同数である必要はない。",
          "条件に一致しないPodは選ばれない。",
          "対象の選別には関係しない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/"
      },
      {
        "number": 17,
        "category": "トラブルシューティング",
        "prompt": "Serviceの接続口は80番、転送先は8080番だ。Podのアプリが実際には9090番だけで待ち受けていた。何が不一致か。",
        "choices": [
          "Service名とPod名",
          "80番と8080番が違うこと自体",
          "targetPortとアプリの待ち受け番号",
          "PodとServiceの作成時刻"
        ],
        "correct": 2,
        "reasons": [
          "同じ名前にする必要はない。",
          "入口と転送先は異なってよい。",
          "転送先の8080番ではアプリが応答しない。",
          "作成時刻の一致は不要だ。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/"
      },
      {
        "number": 18,
        "category": "トラブルシューティング",
        "prompt": "同じクライアントからServiceのクラスタIPには接続できるが、名前を使うとアドレスを取得できない。次に優先して調べるのはどれか。",
        "choices": [
          "PVの回収方針",
          "Jobの成功件数",
          "PodのCPU上限だけ",
          "参照名とクラスタDNSの応答"
        ],
        "correct": 3,
        "reasons": [
          "名前解決には関係しない。",
          "通信先の名前を解決しない。",
          "名前に限った失敗を直接確認できない。",
          "IP指定と名前指定の差を切り分けられる。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/"
      },
      {
        "number": 19,
        "category": "トラブルシューティング",
        "prompt": "同じノードにある複数のアプリで同時に異常が起きた。ノードが正常に処理を受け持てる状態かを示す条件はどれか。",
        "choices": [
          "Ready",
          "Podの希望数",
          "Serviceの種類",
          "ストレージのクラス名"
        ],
        "correct": 0,
        "reasons": [
          "ノードが正常でPodを受け入れられるかを示す。",
          "稼働目標でありノードの状態ではない。",
          "公開方式を表す。",
          "領域の提供方式を表す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/nodes/"
      },
      {
        "number": 20,
        "category": "トラブルシューティング",
        "prompt": "あるノードの生存通知が途絶えた可能性がある。同名のLeaseで、最後に更新された時刻を確認する欄はどれか。",
        "choices": [
          "metadata.name",
          "spec.renewTime",
          "metadata.creationTimestamp",
          "metadata.namespace"
        ],
        "correct": 1,
        "reasons": [
          "リソースの識別名だ。",
          "ノードの生存通知で更新される時刻だ。",
          "最初に作成された時刻だ。",
          "所属先を表す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/leases/"
      },
      {
        "number": 21,
        "category": "クラスタ構成・導入・設定",
        "prompt": "管理画面でDeploymentの変更を申請した。コントロールプレーンでAPIの窓口になるのはどれか。",
        "choices": [
          "kubelet",
          "etcd",
          "kube-apiserver",
          "kube-scheduler"
        ],
        "correct": 2,
        "reasons": [
          "各ノードでコンテナの稼働を管理する。",
          "クラスタの状態を保存する。",
          "Kubernetes APIを公開して要求を受ける。",
          "未配置のPodにノードを選ぶ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/components/"
      },
      {
        "number": 22,
        "category": "クラスタ構成・導入・設定",
        "prompt": "開発用の名前空間だけに効く、Podの一覧取得用の権限定義を作る。利用者との対応付けは別途行う。どれを作るか。",
        "choices": [
          "Role",
          "RoleBinding",
          "ServiceAccount",
          "Namespace"
        ],
        "correct": 0,
        "reasons": [
          "名前空間内で許す操作を定義できる。",
          "定義した権限と主体を結び付ける。",
          "処理の実行主体となる。",
          "対象の区画を定めるが操作は定義しない。"
        ],
        "reference": "https://kubernetes.io/docs/reference/access-authn-authz/rbac/"
      },
      {
        "number": 23,
        "category": "クラスタ構成・導入・設定",
        "prompt": "担当者に名前を指定したConfigMap一件の読み取りだけを許す。resourceNamesで対象を限定した上で選ぶ動詞はどれか。",
        "choices": [
          "list",
          "watch",
          "patch",
          "get"
        ],
        "correct": 3,
        "reasons": [
          "一覧の取得に使う。",
          "変更の継続監視に使う。",
          "内容の一部を更新する。",
          "指定した一件を取得する。"
        ],
        "reference": "https://kubernetes.io/docs/reference/access-authn-authz/rbac/"
      },
      {
        "number": 24,
        "category": "クラスタ構成・導入・設定",
        "prompt": "kubeadmの高可用構成で、etcdのホストをコントロールプレーンのマシンと分離したい。どの構成を選ぶか。",
        "choices": [
          "積み重ね型etcd構成",
          "外部etcd構成",
          "APIの負荷分散だけ",
          "ワーカーノードの増設だけ"
        ],
        "correct": 1,
        "reasons": [
          "各制御ノードにetcdも置く。",
          "専用ホストにetcdクラスタを置ける。",
          "APIの入口をまとめても保存先は移らない。",
          "アプリの配置先を増やす変更だ。"
        ],
        "reference": "https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/high-availability/"
      },
      {
        "number": 25,
        "category": "クラスタ構成・導入・設定",
        "prompt": "クラスタの制御ループを調べている。標準のノードコントローラーなどをまとめて実行するコンポーネントはどれか。",
        "choices": [
          "kube-proxy",
          "kube-controller-manager",
          "kube-scheduler",
          "コンテナランタイム"
        ],
        "correct": 1,
        "reasons": [
          "Serviceの通信処理を担う。",
          "複数の組み込みコントローラーを動かす。",
          "配置先を選定する。",
          "コンテナを実行する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/components/"
      },
      {
        "number": 26,
        "category": "ワークロードとスケジューリング",
        "prompt": "希望数8のDeploymentでmaxSurgeを25%にした。終了処理中のPodを除き、更新中に希望数を超えて追加できる上限は何個か。",
        "choices": [
          "6個",
          "8個",
          "10個",
          "2個"
        ],
        "correct": 3,
        "reasons": [
          "8から2を引いた値だ。",
          "希望数そのものだ。",
          "追加枠を含む総数の上限だ。",
          "8の25%は2で、追加枠を表す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 27,
        "category": "ワークロードとスケジューリング",
        "prompt": "Deploymentで新しいリビジョンを作る変更はどれか。",
        "choices": [
          "Podテンプレートのイメージを変更",
          "希望レプリカ数だけ変更",
          "Deployment本体の注釈だけ変更",
          "Serviceのポートだけ変更"
        ],
        "correct": 0,
        "reasons": [
          "テンプレートが変わりロールアウトが始まる。",
          "現在の構成の規模を変える。",
          "通常の管理メモはPodテンプレートに入らない。",
          "別リソースの通信設定だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 28,
        "category": "ワークロードとスケジューリング",
        "prompt": "既存PodのCPU要求を差し引いた残りが700mのノードに、要求600m、上限1の単一コンテナPodを置きたい。他の制約がなければどう判断されるか。",
        "choices": [
          "上限が残りを超え候補外になる",
          "要求と上限の合計が必要になる",
          "要求が収まるので配置候補になる",
          "実使用量の測定まで保留される"
        ],
        "correct": 2,
        "reasons": [
          "上限1を予約する計算ではない。",
          "二つを足して予約しない。",
          "配置判定では600mを残りと比べる。",
          "配置前に要求量で判断できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "number": 29,
        "category": "サービスとネットワーク",
        "prompt": "社内の外部データベース名をServiceの別名で参照したい。DNSでCNAMEを返す種類はどれか。",
        "choices": [
          "NodePort",
          "LoadBalancer",
          "通常のClusterIP",
          "ExternalName"
        ],
        "correct": 3,
        "reasons": [
          "各ノードのポートで公開する。",
          "負荷分散の仕組みと連携する。",
          "仮想IPを割り当てる。",
          "指定したDNS名への別名を返す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 30,
        "category": "サービスとネットワーク",
        "prompt": "一つのServiceでTCPの443番と8443番を公開する。ポート定義を区別するために必要なのはどれか。",
        "choices": [
          "両方に同じ名前を付ける",
          "別々の名前空間を作る",
          "各ポートに異なる名前を付ける",
          "一方をUDPに変える"
        ],
        "correct": 2,
        "reasons": [
          "定義を区別できない。",
          "一つのServiceは一つの名前空間に属する。",
          "複数ポートでは名前で識別できるようにする。",
          "別の通信方式に変える必要はない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 31,
        "category": "サービスとネットワーク",
        "prompt": "Ingressコントローラー導入済みの環境で、同じホストの注文画面と在庫画面をURLのパスで別Serviceへ送る。どこに対応を書くか。",
        "choices": [
          "IngressのHTTPパスとバックエンド",
          "Podの環境変数",
          "Serviceのセレクター",
          "DNSのAレコード"
        ],
        "correct": 0,
        "reasons": [
          "パスごとに宛先のServiceを指定する。",
          "アプリへ値を渡す設定だ。",
          "ラベルからPodを選ぶ。",
          "ホスト名とIPを対応付ける。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 32,
        "category": "サービスとネットワーク",
        "prompt": "セレクター付きのヘッドレスServiceを使う。準備済みのPodが3個あり、すべてIPv4だけを持つ。通常のDNSのA応答で得たいものはどれか。",
        "choices": [
          "単一のService仮想IP",
          "各PodのIPアドレス",
          "全ノードの管理用IP",
          "各Podのポート番号"
        ],
        "correct": 1,
        "reasons": [
          "ヘッドレスでは割り当てない。",
          "仮想IPを介さず対象Podのアドレス集合を返す。",
          "対象はノードではなくPodだ。",
          "AレコードはIPv4アドレスを返す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/"
      },
      {
        "number": 33,
        "category": "ストレージ",
        "prompt": "同じノード上の複数Podが一つのボリュームを読み書きする。ReadWriteOnceの制限単位は何か。",
        "choices": [
          "ノード",
          "Pod",
          "コンテナ",
          "ファイル"
        ],
        "correct": 0,
        "reasons": [
          "単一ノードからの読み書きを意味する。",
          "単一Podに絞るモードはReadWriteOncePodだ。",
          "コンテナ数の上限を指定しない。",
          "ファイルごとの排他制御ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/persistent-volumes/"
      },
      {
        "number": 34,
        "category": "ストレージ",
        "prompt": "動的に確保した領域を、対応ドライバーで後から拡張したい。StorageClassで確認する項目はどれか。",
        "choices": [
          "reclaimPolicy",
          "volumeBindingMode",
          "allowVolumeExpansion",
          "mountOptions"
        ],
        "correct": 2,
        "reasons": [
          "利用終了後の領域の扱いを決める。",
          "確保やバインドの時期を決める。",
          "拡張を許す設定で、ドライバー側の対応も必要だ。",
          "マウント時のオプションを渡す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/storage-classes/"
      },
      {
        "number": 35,
        "category": "トラブルシューティング",
        "prompt": "同じPodでコンテナが一度再起動した。ノードに直前のログが残っている。終了直前のアプリの出力を読むにはどれを選ぶか。",
        "choices": [
          "現在の起動分だけのログ",
          "同じコンテナの前回インスタンスのログ",
          "Serviceの定義",
          "ノードの容量情報"
        ],
        "correct": 1,
        "reasons": [
          "再起動後の記録になる。",
          "再起動前の標準出力や標準エラーを確認できる。",
          "通信先の設定しか分からない。",
          "アプリの出力は含まない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/cluster-administration/logging/"
      },
      {
        "number": 36,
        "category": "トラブルシューティング",
        "prompt": "アプリは稼働中だが、依存先の準備が終わるまで通常のServiceの配信先から外れている。再起動せず受付可否を判定する検査はどれか。",
        "choices": [
          "livenessProbe",
          "startupProbe",
          "CPUの上限",
          "readinessProbe"
        ],
        "correct": 3,
        "reasons": [
          "失敗が続くと再起動の対象になる。",
          "起動完了までの初期検査だ。",
          "使える計算資源を制限する。",
          "失敗中は準備未完了として扱う。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/probes/"
      },
      {
        "number": 37,
        "category": "トラブルシューティング",
        "prompt": "初期処理に数分かかるアプリで、起動中だけ生存確認の開始を待たせたい。起動成功直後に通常の検査へ移る仕組みはどれか。",
        "choices": [
          "readinessProbeだけ",
          "終了猶予時間",
          "再起動回数の記録",
          "startupProbe"
        ],
        "correct": 3,
        "reasons": [
          "受付可否を変えても生存確認は止まらない。",
          "停止時の待ち時間だ。",
          "結果の記録で検査開始は制御しない。",
          "成功するまで生存確認と準備確認を待たせる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/probes/"
      },
      {
        "number": 38,
        "category": "トラブルシューティング",
        "prompt": "メモリ上限のあるコンテナが再起動した。直前の終了理由がOOMKilledだった。まず何と何を突き合わせるか。",
        "choices": [
          "CPU要求量と仮想コア数",
          "終了付近のメモリ使用量と上限",
          "Service名とDNS応答",
          "希望数と更新中の台数"
        ],
        "correct": 1,
        "reasons": [
          "配置の余裕は分かるがメモリ不足を説明できない。",
          "メモリ不足に関する終了なので、上限到達やノードの状況を調べる。",
          "名前解決の調査だ。",
          "配備の進み具合を見る指標だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "number": 39,
        "category": "トラブルシューティング",
        "prompt": "PodのフェーズはRunningだが、あるコンテナの前回の終了コードを知りたい。どこを見るか。",
        "choices": [
          "Podのフェーズだけ",
          "ノードのReady条件",
          "対象コンテナの直前の終了状態",
          "Podのラベル"
        ],
        "correct": 2,
        "reasons": [
          "Pod全体の大まかな状態しか示さない。",
          "ノードの健全性を表す。",
          "終了した実行のコードを確認できる。",
          "分類用の情報だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/"
      },
      {
        "number": 40,
        "category": "トラブルシューティング",
        "prompt": "更新が止まったDeploymentで、進捗期限の超過を確認した。理由がProgressDeadlineExceededの場合、標準のDeploymentコントローラーの動作はどれか。",
        "choices": [
          "進捗の失敗を状態に記録する",
          "必ず旧版に自動で戻す",
          "希望数を自動でゼロにする",
          "期限を自動で倍にする"
        ],
        "correct": 0,
        "reasons": [
          "期限超過を通知する状態になり、対処は管理者などが判断する。",
          "期限超過だけで自動復元しない。",
          "失敗の報告は縮退の指示ではない。",
          "設定値の延長は行わない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      }
    ]
  }
};
