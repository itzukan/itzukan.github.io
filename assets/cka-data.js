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
      },
      {
        "number": 41,
        "category": "クラスタ構成・導入・設定",
        "prompt": "開発と検証で同名のService「orders」を一つずつ持ちたい。同一クラスタで名前の衝突を防ぐ区切りはどれか。",
        "choices": [
          "ノード",
          "名前空間",
          "ラベル",
          "ポート番号"
        ],
        "correct": 1,
        "reasons": [
          "配置先はService名の範囲を決めない。",
          "Service名は名前空間ごとに管理される。",
          "分類に使う値で同名登録は許可されない。",
          "通信先を区別しても名前は重複する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/"
      },
      {
        "number": 42,
        "category": "クラスタ構成・導入・設定",
        "prompt": "チーム全体で申請できるCPU要求量の合計を、一つの名前空間内で制限したい。何を用いるか。",
        "choices": [
          "PodのCPU上限",
          "ReplicaSet",
          "PriorityClass",
          "ResourceQuota"
        ],
        "correct": 3,
        "reasons": [
          "個々の実行時の上限でチーム合計ではない。",
          "Podの個数を維持する。",
          "配置の優先順位を表す。",
          "requests.cpuの合計に上限を設定できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/policy/resource-quotas/"
      },
      {
        "number": 43,
        "category": "クラスタ構成・導入・設定",
        "prompt": "複数チームが共通の閲覧権限定義を使う。各チームには自分の名前空間内のPodだけを見せたい。どの組み合わせにするか。",
        "choices": [
          "共通のClusterRoleと各名前空間のRoleBinding",
          "共通のClusterRoleと全員へのClusterRoleBinding",
          "共通のClusterRoleだけ",
          "別の名前空間にあるRoleを直接参照するRoleBinding"
        ],
        "correct": 0,
        "reasons": [
          "権限定義を共有しながら付与範囲を各区画に絞れる。",
          "全名前空間に付与が及ぶ。",
          "定義だけでは主体と結び付かない。",
          "Role参照は同一名前空間に限られる。"
        ],
        "reference": "https://kubernetes.io/docs/reference/access-authn-authz/rbac/"
      },
      {
        "number": 44,
        "category": "クラスタ構成・導入・設定",
        "prompt": "ノードの保守前に既存Podをそのまま稼働させ、通常のスケジューラーによる新規配置だけを止めたい。何を選ぶか。",
        "choices": [
          "ノードをドレインする",
          "Serviceの公開を止める",
          "ノードをスケジュール不可にする",
          "Deploymentの更新を一時停止する"
        ],
        "correct": 2,
        "reasons": [
          "既存Podの退避も進める。",
          "通信の変更で配置を抑止できない。",
          "既存Podを退避せず新規の通常配置を止める。",
          "他のワークロードの配置まで止まらない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/nodes/"
      },
      {
        "number": 45,
        "category": "クラスタ構成・導入・設定",
        "prompt": "クラスタ資産を名前空間ごとに集計する。名前空間に属さず、クラスタ単位で別に数える対象はどれか。",
        "choices": [
          "Pod",
          "ConfigMap",
          "Node",
          "Service"
        ],
        "correct": 2,
        "reasons": [
          "一つの名前空間に属する。",
          "名前空間内の設定データだ。",
          "ノードはクラスタ全体のリソースだ。",
          "名前空間ごとに作成する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/"
      },
      {
        "number": 46,
        "category": "ワークロードとスケジューリング",
        "prompt": "レプリカを作り直しても各メンバーの通し番号と専用の永続領域の対応を維持したい。どれを選ぶか。",
        "choices": [
          "Deploymentだけ",
          "DaemonSetだけ",
          "CronJobだけ",
          "StatefulSetとボリューム要求テンプレート"
        ],
        "correct": 3,
        "reasons": [
          "個々のレプリカに固定番号を与えない。",
          "配置単位は対象ノードだ。",
          "時刻に合わせたジョブ起動に使う。",
          "安定した識別子ごとに専用の要求を用意できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/"
      },
      {
        "number": 47,
        "category": "ワークロードとスケジューリング",
        "prompt": "毎時の集計で前回分が続いていれば、同じCronJobの今回分を見送りたい。実行中の処理は最後まで続ける。どの設定か。",
        "choices": [
          "Forbid",
          "Replace",
          "Allow",
          "suspendを常時有効にする"
        ],
        "correct": 0,
        "reasons": [
          "前回と重なる新規実行を見送る。",
          "実行中の処理を新しい処理に置き換える。",
          "同時実行を認める。",
          "前回が完了していても起動しなくなる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/"
      },
      {
        "number": 48,
        "category": "ワークロードとスケジューリング",
        "prompt": "高速ディスクのノードを優先し、空きがなければ通常ディスクでも処理を続けたい。どの配置条件が合うか。",
        "choices": [
          "ノードアフィニティの必須条件",
          "ノードアフィニティの優先条件",
          "高速ディスク限定のnodeSelector",
          "高速ノード名の固定指定"
        ],
        "correct": 1,
        "reasons": [
          "不一致のノードが候補から外れる。",
          "一致する候補を加点し、不一致も候補に残せる。",
          "指定ラベルとの一致が必須になる。",
          "一台に固定され代替先を選べない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/"
      },
      {
        "number": 49,
        "category": "サービスとネットワーク",
        "prompt": "利用側の接続先を80番に固定したまま、新旧Podで8080番と8081番が混在する。両世代が待受ポートに同じ名前を付けた。Serviceはどう指定するか。",
        "choices": [
          "targetPortを8080に固定",
          "targetPortを8081に固定",
          "targetPortを省略してportを80にする",
          "targetPortに共通のポート名を指定"
        ],
        "correct": 3,
        "reasons": [
          "8081の世代に届かない。",
          "8080の世代に届かない。",
          "既定では80番に転送される。",
          "各Podで名前に対応する番号を使える。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 50,
        "category": "サービスとネットワーク",
        "prompt": "Ingressでパス /shop と /shop/cart は対象にし、/shopping は対象外にしたい。パス /shop に選ぶ標準の照合方式はどれか。",
        "choices": [
          "Prefix",
          "Exact",
          "ImplementationSpecific",
          "パス / のPrefix"
        ],
        "correct": 0,
        "reasons": [
          "スラッシュで区切った要素ごとに前方一致する。",
          "下位のcartが対象外になる。",
          "コントローラー依存で標準の一致条件を保証しない。",
          "shoppingも範囲に含む。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 51,
        "category": "サービスとネットワーク",
        "prompt": "クラスタ内だけの通常のClusterIPから、各ノードの同じ割当ポートを入口にする方式へ変更する。外部ロードバランサーの作成は求めない。どのService種別か。",
        "choices": [
          "ClusterIP",
          "ExternalName",
          "NodePort",
          "LoadBalancer"
        ],
        "correct": 2,
        "reasons": [
          "仮想IPだけではノードのポートを確保しない。",
          "DNSの別名を提供する。",
          "ノード共通のポートを割り当てる。",
          "外部の負荷分散装置との連携を要求する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 52,
        "category": "サービスとネットワーク",
        "prompt": "短時間の連続リクエストを送信元IPごとに同じバックエンドPodへ寄せたい。ServiceのsessionAffinityに何を設定するか。",
        "choices": [
          "None",
          "ClientIP",
          "TCP",
          "ClusterIP"
        ],
        "correct": 1,
        "reasons": [
          "接続先の固定を求めない。",
          "クライアントIPを基に転送先の維持を図る。",
          "通信プロトコルの指定だ。",
          "Serviceの種別で固定条件ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 53,
        "category": "ストレージ",
        "prompt": "静的に用意した未使用PVは容量10Giが一つだけ。クラスとアクセスモードが一致する12GiのPVCを作った。動的確保はない。どうなるか。",
        "choices": [
          "10Giで自動的に契約する",
          "条件を満たすPVが現れるまで待つ",
          "差分の2Giだけ別に要求する",
          "既存PVが直ちに12Giになる"
        ],
        "correct": 1,
        "reasons": [
          "要求を自動で縮小しない。",
          "要求容量以上の領域が必要だ。",
          "一つの要求を複数のPVに分割しない。",
          "要求だけで静的PVは拡張されない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/persistent-volumes/"
      },
      {
        "number": 54,
        "category": "ストレージ",
        "prompt": "計算用Podからファイルシステムを介さず、対応ストレージを生のブロックデバイスとして使う。PVとPVCのvolumeModeはどれか。",
        "choices": [
          "Filesystem",
          "ReadWriteMany",
          "Block",
          "Retain"
        ],
        "correct": 2,
        "reasons": [
          "ファイルシステムとしてマウントする。",
          "複数ノードからの利用に関するアクセスモードだ。",
          "デバイスとして直接提供する方式だ。",
          "解放後の回収方針だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/persistent-volumes/"
      },
      {
        "number": 55,
        "category": "トラブルシューティング",
        "prompt": "ノードの空きディスク容量やinode不足を疑っている。ノード状態のどの条件がTrueか調べるか。",
        "choices": [
          "DiskPressure",
          "MemoryPressure",
          "PIDPressure",
          "NetworkUnavailable"
        ],
        "correct": 0,
        "reasons": [
          "ディスク資源の逼迫を示す。",
          "メモリの余裕に関する条件だ。",
          "プロセスIDの不足を示す。",
          "ネットワークが正しく構成されていない状態だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/nodes/"
      },
      {
        "number": 56,
        "category": "トラブルシューティング",
        "prompt": "配備直後のPodがImagePullBackOffで待機している。アプリの起動処理を調べる前に何を確認するか。",
        "choices": [
          "起動後のHTTP応答時間",
          "Serviceの公開番号",
          "アプリの終了コード",
          "イメージ参照と取得失敗のイベント"
        ],
        "correct": 3,
        "reasons": [
          "まだアプリを開始できていない。",
          "イメージ取得先を決める値ではない。",
          "今回の起動前の取得失敗は説明できない。",
          "イメージを取得できず間隔を延ばして再試行中だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/containers/images/"
      },
      {
        "number": 57,
        "category": "トラブルシューティング",
        "prompt": "通常の初期化コンテナが二つある。最初が完了し、二つ目の処理が続いていて本体が始まらない。どの判断が妥当か。",
        "choices": [
          "二つ目の正常終了を待つ",
          "最初が終われば必ず本体が始まる",
          "本体と二つ目は必ず並行する",
          "本体の準備確認の成功を先に待つ"
        ],
        "correct": 0,
        "reasons": [
          "通常の初期化処理は順番に完了してから本体が始まる。",
          "後続の初期化も必要だ。",
          "通常の初期化では並行しない。",
          "未起動の本体では検査できない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/init-containers/"
      },
      {
        "number": 58,
        "category": "トラブルシューティング",
        "prompt": "CPU上限を設けた処理で負荷が高い時間だけ応答が遅くなる。再起動はなく、CPU使用量は上限付近で横ばいだ。確認する価値が高い現象はどれか。",
        "choices": [
          "メモリ不足による強制終了",
          "イメージ取得の再試行",
          "永続領域の割り当て待ち",
          "CPUのスロットリング"
        ],
        "correct": 3,
        "reasons": [
          "終了や再起動の記録がない。",
          "すでに稼働中の処理の遅延とは段階が異なる。",
          "CPU上限付近での実行時間制限を説明しない。",
          "上限を守るためCPUの実行時間が制限され得る。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      },
      {
        "number": 59,
        "category": "トラブルシューティング",
        "prompt": "HTTPの生存確認が失敗している。アプリのログで検査先が404を返すと分かった。まず何を照合するか。",
        "choices": [
          "PVCの容量",
          "検査のパスとアプリの提供パス",
          "ノードの台数",
          "成功判定に必要な連続回数だけ"
        ],
        "correct": 1,
        "reasons": [
          "応答先のパスを指定する情報ではない。",
          "404は成功範囲の200以上400未満に入らない。",
          "台数を増やしても誤ったパスは直らない。",
          "404自体が成功にならない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/probes/"
      },
      {
        "number": 60,
        "category": "トラブルシューティング",
        "prompt": "Ingressの定義は保存できたが、導入直後のクラスタで経路が構成されない。定義を実際の通信設定へ反映する仕組みとして何を確認するか。",
        "choices": [
          "CronJobの実行履歴",
          "Podの初期化順序",
          "対象クラスを担当するIngressコントローラー",
          "StorageClassの既定値"
        ],
        "correct": 2,
        "reasons": [
          "定期処理の履歴で経路を反映しない。",
          "Pod内部の起動順を決める。",
          "リソースを作るだけでは経路は実装されない。",
          "永続領域の確保に使う。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 61,
        "category": "ストレージ",
        "prompt": "写真の変換中にemptyDirへ途中結果を書いた。同じPodのまま変換コンテナだけが再起動した。ファイルの扱いはどうなるか。",
        "choices": [
          "再起動後も残る",
          "再起動時に消える",
          "別Podにも自動で複製される",
          "Podを削除しても永久に残る"
        ],
        "correct": 0,
        "reasons": [
          "emptyDirの寿命はPodに結び付く。",
          "コンテナ単体の再起動では消去されない。",
          "別Podには独立した領域が用意される。",
          "Podがノードから取り除かれるとデータは消える。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/volumes/"
      },
      {
        "number": 62,
        "category": "サービスとネットワーク",
        "prompt": "通常のクラスタDNS設定で、shop名前空間のPodからwarehouse名前空間のService「stock」を指定したい。どの短い名前が適切か。",
        "choices": [
          "stock.shop",
          "warehouse.stock",
          "stock.warehouse",
          "stock"
        ],
        "correct": 2,
        "reasons": [
          "shop内の同名サービスを指す。",
          "サービス名と名前空間が逆だ。",
          "サービス名の後に対象の名前空間を付ける。",
          "単独名では通常は自分の名前空間を探す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/"
      },
      {
        "number": 63,
        "category": "ワークロードとスケジューリング",
        "prompt": "夜間集計の通常のJobで、Podが失敗し続けたときの再試行回数に上限を設けたい。どの項目を使うか。",
        "choices": [
          "parallelism",
          "backoffLimit",
          "completions",
          "activeDeadlineSeconds"
        ],
        "correct": 1,
        "reasons": [
          "同時実行するPod数を制御する。",
          "失敗時の再試行の上限を定める。",
          "必要な正常完了数を指定する。",
          "回数ではなく実行時間を制限する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
      },
      {
        "number": 64,
        "category": "クラスタ構成・導入・設定",
        "prompt": "社内の申請票を新しい種類のリソースとしてKubernetes APIに登録したい。集約APIサーバーを別途開発せずに型を定義する仕組みはどれか。",
        "choices": [
          "ConfigMap",
          "Deployment",
          "Service",
          "CustomResourceDefinition"
        ],
        "correct": 3,
        "reasons": [
          "既存の型で設定を保存する。",
          "アプリの配備を管理する。",
          "通信の入口を定める。",
          "新しいリソースの名前やスキーマを宣言できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/"
      },
      {
        "number": 65,
        "category": "クラスタ構成・導入・設定",
        "prompt": "運用端末で検証環境と本番環境を使い分ける。kubeconfigのコンテキストにまとめて指定できる組み合わせはどれか。",
        "choices": [
          "ノード・Pod・コンテナ",
          "クラスタ・ユーザー・名前空間",
          "Service・ポート・プロトコル",
          "イメージ・タグ・ダイジェスト"
        ],
        "correct": 1,
        "reasons": [
          "稼働中の処理の階層だ。",
          "接続先、使用する主体、既定の区画を組にできる。",
          "通信経路の設定だ。",
          "配備する成果物を識別する情報だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/organize-cluster-access-kubeconfig/"
      },
      {
        "number": 66,
        "category": "クラスタ構成・導入・設定",
        "prompt": "棚卸しアプリだけに必要な閲覧権限を付けたい。人のアカウントと区別してPodに割り当てる専用の主体はどれか。",
        "choices": [
          "ServiceAccount",
          "Role",
          "Secret",
          "Service"
        ],
        "correct": 0,
        "reasons": [
          "アプリ用の識別主体に必要な権限だけを結び付けられる。",
          "許可する操作の定義で実行主体ではない。",
          "機密データの保管に使う。",
          "Podへの通信を仲介する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/security/service-accounts/"
      },
      {
        "number": 67,
        "category": "クラスタ構成・導入・設定",
        "prompt": "名前空間内で、新規コンテナのCPU要求が未指定なら既定値を補いたい。どれを設定するか。",
        "choices": [
          "ResourceQuotaの合計上限",
          "Deploymentのreplicas",
          "LimitRangeのdefaultRequest",
          "PodのpriorityClassName"
        ],
        "correct": 2,
        "reasons": [
          "区画全体の消費枠を制限する。",
          "Podの希望数を指定する。",
          "作成時に省略された要求量を補える。",
          "配置の優先度を指定する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/policy/limit-range/"
      },
      {
        "number": 68,
        "category": "クラスタ構成・導入・設定",
        "prompt": "保守チームがリソースに長い作業メモと管理画面のURLを残す。検索用セレクターには使わない。どこに置くのが適切か。",
        "choices": [
          "メタデータのアノテーション",
          "メタデータのラベル",
          "リソース名",
          "UID"
        ],
        "correct": 0,
        "reasons": [
          "選択に使わない付加情報を記録できる。",
          "選択に使う短い値向けでURLの記号にも制限がある。",
          "対象そのものを識別する値だ。",
          "システムが付与する固有識別子だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/"
      },
      {
        "number": 69,
        "category": "ワークロードとスケジューリング",
        "prompt": "希望数7のDeploymentでローリング更新中のmaxUnavailableを25%にした。端数処理を含め、更新設定上の利用不可の許容数は何個か。",
        "choices": [
          "2個",
          "6個",
          "7個",
          "1個"
        ],
        "correct": 3,
        "reasons": [
          "切り上げは割合指定のmaxSurgeで使う。",
          "設定上確保したい利用可能数だ。",
          "希望する総数だ。",
          "7の25%は1.75で、この項目は切り捨てる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 70,
        "category": "ワークロードとスケジューリング",
        "prompt": "ノード選択の必須条件に二つのnodeSelectorTermsがあり、一つ目は東地区かつSSD、二つ目は西地区かつGPUを要求する。東地区のSSD搭載ノードにGPUはない。この条件だけならどうなるか。",
        "choices": [
          "二つの組を同時に満たせず候補外",
          "最後の組だけが有効で候補外",
          "一つ目を満たすので候補になる",
          "優先度の加点だけに使われる"
        ],
        "correct": 2,
        "reasons": [
          "組どうしはANDではない。",
          "後の組が前の組を上書きしない。",
          "条件の組どうしはOR、組の中の式どうしはANDだ。",
          "必須条件なので候補の絞り込みに使う。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/"
      },
      {
        "number": 71,
        "category": "サービスとネットワーク",
        "prompt": "外部の在庫システムを、セレクターなしのServiceと手動管理のEndpointSliceで表す。どのラベル値で対応付けるか。",
        "choices": [
          "appに担当部署名",
          "kubernetes.io/service-nameにService名",
          "kubernetes.io/hostnameにホスト名",
          "endpointslice.kubernetes.io/managed-byに管理ツール名"
        ],
        "correct": 1,
        "reasons": [
          "分類用の任意ラベルだ。",
          "同じ名前空間の対象Serviceに関連付ける。",
          "ノードの識別に使われる。",
          "管理者を示す情報で宛先の指定ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 72,
        "category": "サービスとネットワーク",
        "prompt": "Ingressにホスト名とパスの規則が複数ある。どの規則にも一致しない要求を共通案内ページへ送る宛先を、そのIngressに明示したい。何を指定するか。",
        "choices": [
          "ingressClassName",
          "tlsのsecretName",
          "各パスのpathType",
          "defaultBackend"
        ],
        "correct": 3,
        "reasons": [
          "担当するクラスを示す。",
          "証明書などを収めたSecretを指定する。",
          "個別のパスの照合方法を決める。",
          "一致しない要求の転送先を指定できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 73,
        "category": "サービスとネットワーク",
        "prompt": "一つのServiceに接続先が増え、同じService名を示すEndpointSliceが複数見つかった。接続先全体を把握するにはどう集計するか。",
        "choices": [
          "関連する全スライスを合わせて重複を除く",
          "最も新しい一つだけ読む",
          "最も件数の多い一つを読む",
          "スライスの個数を接続先の数とする"
        ],
        "correct": 0,
        "reasons": [
          "接続先が分割され、更新途中に重複することもある。",
          "他のスライスにも有効な接続先がある。",
          "最大のスライスが全件を含む保証はない。",
          "一つに複数の接続先が入る。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/"
      },
      {
        "number": 74,
        "category": "ストレージ",
        "prompt": "利用中のPodが参照しているPVCに削除申請が出た。使用中の保護機能が働くと、要求オブジェクトはどうなるか。",
        "choices": [
          "すぐに別のPVCへ置き換わる",
          "自動でPodが別ノードへ移る",
          "使用が終わるまで削除完了を待つ",
          "回収方針が必ずRetainになる"
        ],
        "correct": 2,
        "reasons": [
          "保護機能は代替領域を作成しない。",
          "保護の対象は削除処理だ。",
          "使用中のPVCは保護され、削除処理が保留される。",
          "PVの回収方針とは別の仕組みだ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/persistent-volumes/"
      },
      {
        "number": 75,
        "category": "トラブルシューティング",
        "prompt": "設定をConfigMapから環境変数として渡している。ConfigMapを更新しても稼働中の値が古い。新しい値で動かすには何を計画するか。",
        "choices": [
          "DNSの更新待ち",
          "新しいPodへの計画的な入れ替え",
          "Serviceの再作成",
          "ファイルの再読込だけ"
        ],
        "correct": 1,
        "reasons": [
          "名前解決は環境変数を書き換えない。",
          "環境変数は起動時に設定されるため、新しいPodで取り込む。",
          "通信先を変更しても実行環境は変わらない。",
          "今回はファイルとして渡していない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/configmap/"
      },
      {
        "number": 76,
        "category": "トラブルシューティング",
        "prompt": "監視画面でノードのReadyがFalseではなくUnknownになった。まず何を調べるか。",
        "choices": [
          "ノードからの状態通知が途絶えていないか",
          "Podの名前が長すぎないか",
          "Serviceの番号が重複していないか",
          "Jobの完了数が多すぎないか"
        ],
        "correct": 0,
        "reasons": [
          "所定の猶予期間内に通知がないと状態を判断できない。",
          "命名規則の問題は通常作成時に現れる。",
          "通信設定からノードの生存通知は判断できない。",
          "完了数はノードの応答状態を示さない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/nodes/"
      },
      {
        "number": 77,
        "category": "トラブルシューティング",
        "prompt": "同じタグのイメージを更新した後、ノードごとに起動したアプリの版が違う。取得方針はIfNotPresentだ。まず何を確認するか。",
        "choices": [
          "Podの表示順",
          "Serviceの接続維持設定",
          "ボリュームの回収方針",
          "各ノードで再利用されたイメージの実体"
        ],
        "correct": 3,
        "reasons": [
          "順番は起動する版を決めない。",
          "転送先を左右するが起動済みの版は変更しない。",
          "使用後のストレージの扱いだ。",
          "ローカルに存在すると取得を省くため、タグが同じでも実体が違い得る。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/containers/images/"
      },
      {
        "number": 78,
        "category": "トラブルシューティング",
        "prompt": "配備の更新を一時停止したままテンプレートを数回編集した。既存Podが旧版のままのとき、最初に見る設定はどれか。",
        "choices": [
          "Serviceのtype",
          "PodのDNS設定",
          "Deploymentのpaused",
          "ジョブの再試行上限"
        ],
        "correct": 2,
        "reasons": [
          "公開方式は更新の開始条件ではない。",
          "名前解決の方法を決める。",
          "一時停止中の変更は再開まで展開されない。",
          "Deploymentの更新には適用されない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 79,
        "category": "トラブルシューティング",
        "prompt": "名前空間内でコンテナのメモリ上限を最大1Giに制限している。2Giの上限を明記したPodの作成が拒否された。確認すべき項目はどれか。",
        "choices": [
          "ノードの実際の空き容量だけ",
          "LimitRangeのコンテナ単位の最大値",
          "Serviceの対象ラベル",
          "Podの起動ログ"
        ],
        "correct": 1,
        "reasons": [
          "空きが多くても作成時の制限は別に働く。",
          "明示した上限も許容範囲の検査対象になる。",
          "通信先の選択に使う。",
          "作成段階で拒否されたため起動していない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/policy/limit-range/"
      },
      {
        "number": 80,
        "category": "トラブルシューティング",
        "prompt": "集計Jobが再試行上限に達する前にDeadlineExceededで失敗した。実行時間を制限するどの値を確認するか。",
        "choices": [
          "completions",
          "parallelism",
          "ttlSecondsAfterFinished",
          "JobのactiveDeadlineSeconds"
        ],
        "correct": 3,
        "reasons": [
          "成功を必要とする回数だ。",
          "並列に動かす数だ。",
          "終了したJobを片付けるまでの時間だ。",
          "時間制限は再試行回数が残っていても優先される。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
      },
      {
        "number": 81,
        "category": "クラスタ構成・導入・設定",
        "prompt": "棚卸し中、あるPodを直接管理するReplicaSetを確認したい。似たラベルのPodが複数あるとき、管理元を記録する欄はどれか。",
        "choices": [
          "spec.nodeName",
          "metadata.namespace",
          "metadata.ownerReferences",
          "status.podIP"
        ],
        "correct": 2,
        "reasons": [
          "実行先のノードを表す。",
          "所属する区画だけが分かる。",
          "所有元の種類や名前、UIDを参照できる。",
          "通信先のアドレスだ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/owners-dependents/"
      },
      {
        "number": 82,
        "category": "クラスタ構成・導入・設定",
        "prompt": "同じ名前空間でPodを削除し、同名で作り直した。台帳で新旧のオブジェクトを確実に区別する値はどれか。",
        "choices": [
          "UID",
          "名前",
          "名前空間",
          "コンテナイメージ名"
        ],
        "correct": 0,
        "reasons": [
          "新たに作成されたオブジェクトには別の識別子が付く。",
          "今回は同じ名前を再利用している。",
          "新旧で同じ区画だ。",
          "同じイメージで作り直すこともある。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/names/"
      },
      {
        "number": 83,
        "category": "クラスタ構成・導入・設定",
        "prompt": "注文処理のPodが増え、要求資源を満たす配置先が足りない。対応環境でワーカーノードの台数を自動調整する仕組みはどれか。",
        "choices": [
          "Horizontal Pod Autoscaler",
          "ResourceQuota",
          "スケジューラー単体",
          "ノードのオートスケーリング"
        ],
        "correct": 3,
        "reasons": [
          "調整対象はワークロードのレプリカ数だ。",
          "名前空間で利用できる総量を制限する。",
          "既存の配置候補から選ぶ役割だ。",
          "配置できないPodの要求などを基にノードを追加できる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/cluster-administration/cluster-autoscaling/"
      },
      {
        "number": 84,
        "category": "クラスタ構成・導入・設定",
        "prompt": "社内データベースの希望状態をカスタムリソースに書いた。状態を監視し、製品固有の保守処理も自動化する設計はどれか。",
        "choices": [
          "型の登録だけ",
          "Operatorパターン",
          "Serviceの追加だけ",
          "ConfigMapの作成だけ"
        ],
        "correct": 1,
        "reasons": [
          "型の登録だけでは保守処理は動かない。",
          "専用コントローラーで運用知識を処理に組み込む。",
          "接続先を提供する機能だ。",
          "設定値の保存だけでは状態を調整しない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/extend-kubernetes/operator/"
      },
      {
        "number": 85,
        "category": "クラスタ構成・導入・設定",
        "prompt": "同じ名前空間にordersというServiceがある。名前の一意性だけを考えた場合、追加で作成できるのはどれか。",
        "choices": [
          "別ポートの同名Service",
          "ordersというDeployment",
          "異なるラベルの同名Service",
          "異なるセレクターの同名Service"
        ],
        "correct": 1,
        "reasons": [
          "ポートは名前の一意性に関係しない。",
          "リソースの種類が異なるので同名でも区別できる。",
          "ラベルを変えても同じ種類と名前だ。",
          "対象Podを変えても名前は重複する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/overview/working-with-objects/names/"
      },
      {
        "number": 86,
        "category": "ワークロードとスケジューリング",
        "prompt": "現在のレプリカ数が3、平均CPU使用率が要求量の80%、目標が50%だ。全Podが安定稼働し、欠測や上下限などの補正がない場合、HPAの基本式による希望数は何個か。",
        "choices": [
          "4個",
          "3個",
          "2個",
          "5個"
        ],
        "correct": 3,
        "reasons": [
          "小数部分を切り捨てている。",
          "使用率が目標を上回る差を反映していない。",
          "使用率と目標の比を逆にしている。",
          "3×80÷50は4.8で、切り上げて5になる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
      },
      {
        "number": 87,
        "category": "ワークロードとスケジューリング",
        "prompt": "既定のOrderedReadyで、開始番号0のStatefulSetを3個から1個に減らす。最初に終了対象になるPodはどれか。",
        "choices": [
          "db-2",
          "db-0",
          "db-1",
          "3個すべて同時"
        ],
        "correct": 0,
        "reasons": [
          "縮小時は大きい番号から順に終了する。",
          "最後に残す最小番号だ。",
          "db-2の終了後に対象となる。",
          "順序を守る設定で、1個は維持する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/"
      },
      {
        "number": 88,
        "category": "ワークロードとスケジューリング",
        "prompt": "旧版と新版のPodを同時に動かせない。Deploymentの通常のバージョン更新で停止時間を許容し、旧版を終了してから新版を作る戦略はどれか。",
        "choices": [
          "RollingUpdateの標準設定",
          "履歴の保存数をゼロにする",
          "Recreate",
          "更新を一時停止する"
        ],
        "correct": 2,
        "reasons": [
          "新旧の混在が起こり得る。",
          "古いReplicaSetの保管数を変える設定だ。",
          "更新時に旧Podを停止してから新Podを作る。",
          "新版の配備も進まなくなる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      },
      {
        "number": 89,
        "category": "サービスとネットワーク",
        "prompt": "ServiceのinternalTrafficPolicyがLocalで、利用側ノードに準備済みの宛先Podがない。他ノードには正常な宛先がある。クラスタ内のその利用側からはどう見えるか。",
        "choices": [
          "最も近い別ノードに転送される",
          "全ノードの宛先へ均等に転送される",
          "宛先Podが自動で移動する",
          "利用可能な宛先がない"
        ],
        "correct": 3,
        "reasons": [
          "近いノードを優先するだけの設定ではない。",
          "ローカル限定の条件を満たさない。",
          "転送設定は配置を変更しない。",
          "同じノード上の宛先だけが対象になる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
      },
      {
        "number": 90,
        "category": "サービスとネットワーク",
        "prompt": "同じホストのIngressで、Prefixの /shop と /shop/books が別のServiceを指す。/shop/books/42 に適用されるのはどれか。",
        "choices": [
          "/shop の規則",
          "既定のバックエンド",
          "/shop/books の規則",
          "両方に同じ要求を複製"
        ],
        "correct": 2,
        "reasons": [
          "一致するが、より長い一致がある。",
          "一致する規則が存在する。",
          "一致するパスのうち長い方が優先される。",
          "標準のパス選択は複製機能ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 91,
        "category": "サービスとネットワーク",
        "prompt": "受信が制限されたPodに、経理からの受信を許すポリシーと、物流からの受信を許すポリシーが適用された。他の制限はなく両方とも同じ対象ポートを許す。受信できるのはどこからか。",
        "choices": [
          "経理と物流の両方",
          "後で作成した方だけ",
          "先に作成した方だけ",
          "どちらも不可"
        ],
        "correct": 0,
        "reasons": [
          "標準のNetworkPolicyでは許可範囲が合算される。",
          "作成順で上書きしない。",
          "後から追加された許可も有効だ。",
          "二つの許可の共通部分だけを取る方式ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
      },
      {
        "number": 92,
        "category": "サービスとネットワーク",
        "prompt": "Ingressのホストに *.example.com を指定した。標準のワイルドカードに一致するホスト名はどれか。",
        "choices": [
          "example.com",
          "shop.example.com",
          "east.shop.example.com",
          "shop.example.net"
        ],
        "correct": 1,
        "reasons": [
          "先頭の一階層がない。",
          "先頭の一階層だけが置き換わる。",
          "置き換える部分が二階層ある。",
          "末尾のドメインが異なる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/services-networking/ingress/"
      },
      {
        "number": 93,
        "category": "ストレージ",
        "prompt": "永続ボリュームの中のreportsディレクトリだけをコンテナの指定先にマウントしたい。volumeMountsのどの項目でボリューム内の相対位置を指定するか。",
        "choices": [
          "subPath",
          "mountPath",
          "readOnly",
          "name"
        ],
        "correct": 0,
        "reasons": [
          "ボリュームのルートからの相対パスを指定する。",
          "コンテナ側の取り付け先を示す。",
          "読み取り専用にする指定だ。",
          "使用するボリュームを識別する。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/volumes/"
      },
      {
        "number": 94,
        "category": "ストレージ",
        "prompt": "ある名前空間にBound状態のPVCが一つある。同じ名前空間の二つのPodからその要求を参照中だ。PVとPVCの結び付きはどうなるか。",
        "choices": [
          "Podごとに別のPVが自動で増える",
          "一つのPVが二つのPVCに変わる",
          "一つのPVCは一つのPVと結び付く",
          "ノードごとにPVCが複製される"
        ],
        "correct": 2,
        "reasons": [
          "同じ要求の参照だけでは増えない。",
          "Podからの参照は要求を分割しない。",
          "Pod数とは別にPVとPVCは一対一で結び付く。",
          "配置先によって要求が自動複製される仕組みではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/storage/persistent-volumes/"
      },
      {
        "number": 95,
        "category": "トラブルシューティング",
        "prompt": "ConfigMapをボリュームとして使い、subPathで設定ファイル一つだけを取り付けている。更新後、十分待ってもファイルが古い。まず疑う仕様はどれか。",
        "choices": [
          "ConfigMapは必ず変更不可",
          "subPathでは更新が自動反映されない",
          "DNSの有効期限が長い",
          "Serviceが古いポートを使う"
        ],
        "correct": 1,
        "reasons": [
          "変更不可にする設定は任意だ。",
          "通常のディレクトリへの投影とは更新の扱いが異なる。",
          "ファイルの投影は名前解決とは別だ。",
          "通信先の設定はファイル内容を変えない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/configuration/configmap/"
      },
      {
        "number": 96,
        "category": "トラブルシューティング",
        "prompt": "画面にCrashLoopBackOffと表示された。監視台帳でこの表示をどう解釈すべきか。",
        "choices": [
          "Podの正式な最終フェーズだ",
          "正常な完了を意味する",
          "必ずメモリ不足が原因だ",
          "再起動の繰り返しで次の試行を待っている"
        ],
        "correct": 3,
        "reasons": [
          "この表示自体はPodのフェーズ名ではない。",
          "成功した処理を示す表示ではない。",
          "表示だけでは終了原因を特定できない。",
          "待機間隔が延びている状況で原因は別途調べる。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/"
      },
      {
        "number": 97,
        "category": "トラブルシューティング",
        "prompt": "正常終了した集計Jobが、指定した時間を過ぎると関連Podごと一覧から消える。Jobの仕様で最初に確認する項目はどれか。",
        "choices": [
          "parallelism",
          "completions",
          "backoffLimit",
          "ttlSecondsAfterFinished"
        ],
        "correct": 3,
        "reasons": [
          "同時に動かす数の設定だ。",
          "必要な成功回数を設定する。",
          "失敗した際の再試行に関わる。",
          "終了後に自動削除の対象になるまでの時間を表す。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
      },
      {
        "number": 98,
        "category": "トラブルシューティング",
        "prompt": "開発時にlatestタグで作成したPodテンプレートの取得方針はAlwaysになった。後から固定タグへ変更してもAlwaysのままだ。なぜか。",
        "choices": [
          "固定タグは必ずAlwaysになる",
          "作成時に決まった取得方針はタグ変更だけでは再計算されない",
          "タグに数字があるとAlwaysになる",
          "ノード数で方針が変わる"
        ],
        "correct": 1,
        "reasons": [
          "固定タグで新規作成する場合の通常の既定値は異なる。",
          "変更したい場合は方針も明示して管理する。",
          "数字の有無は判定条件ではない。",
          "クラスタの台数による設定ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/containers/images/"
      },
      {
        "number": 99,
        "category": "トラブルシューティング",
        "prompt": "ノードに保守用テイントを付けた後、それに対応する許容設定のない既存Podも退避対象になった。どの効果がこの動作を説明するか。",
        "choices": [
          "NoSchedule",
          "PreferNoSchedule",
          "NoExecute",
          "Equal"
        ],
        "correct": 2,
        "reasons": [
          "新規配置を制限するが既存Podを追い出さない。",
          "新規配置で可能な限り避ける指定だ。",
          "許容しない既存Podの退避にも作用する。",
          "効果ではなく一致条件の演算子だ。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/"
      },
      {
        "number": 100,
        "category": "トラブルシューティング",
        "prompt": "ノードの物理メモリ容量より、Podの配置に使えるメモリ総量が少ない。システム用の予約などを反映した割り当て可能総量はどこで確認するか。",
        "choices": [
          "status.allocatable",
          "status.capacity",
          "Podの実使用量の合計",
          "ノードのReady条件"
        ],
        "correct": 0,
        "reasons": [
          "通常のPodに割り当てられる資源の総量で、現在の空きとは異なる。",
          "ノードが持つ資源の総量を示す。",
          "使用中の量から配置可能総量は直接分からない。",
          "稼働状態を示し、容量の数値ではない。"
        ],
        "reference": "https://kubernetes.io/docs/concepts/architecture/nodes/"
      }
    ]
  }
};
