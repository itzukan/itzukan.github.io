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
      }
    ]
  }
};
