window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "ネットワークの可観測性",
        "prompt": "自社の注文サービスを更新した。運用担当者は、設計図に書かれた接続先と実際の通信先が一致するかを確かめたい。Cilium を導入済みのクラスタで、サービス間の通信関係を観測するために使うものはどれか。",
        "choices": [
          "Deployment の更新履歴",
          "Hubble のサービスマップ",
          "Pod の CPU 使用率グラフ",
          "Service の定義一覧"
        ],
        "correct": 1,
        "reasons": [
          "配布した版は分かりますが、実際に通信した相手は分かりません。",
          "観測した通信を基に、サービス同士の依存関係を確認できます。",
          "処理負荷の推移だけでは通信相手を特定できません。",
          "定義された接続先が実際に利用されたかどうかまでは分かりません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/overview/intro/"
      },
      {
        "number": 2,
        "category": "アーキテクチャ",
        "prompt": "新しい Pod がノードに配置されるとき、コンテナランタイム側から呼び出されて Cilium と連携し、Pod のネットワーク接続を用意する部品はどれか。",
        "choices": [
          "Hubble UI",
          "Hubble Relay",
          "Helm",
          "Cilium CNI プラグイン"
        ],
        "correct": 3,
        "reasons": [
          "観測した通信を可視化します。",
          "複数ノードの観測情報を集約します。",
          "導入するソフトウェアの構成を管理します。",
          "Pod の作成や削除に伴うネットワーク処理の窓口です。"
        ],
        "reference": "https://docs.cilium.io/en/stable/overview/component-overview/"
      },
      {
        "number": 3,
        "category": "アーキテクチャ",
        "prompt": "各ノードで Kubernetes の変更を把握し、ローカルのネットワークやポリシーを管理する常駐コンポーネントはどれか。",
        "choices": [
          "Cilium Agent",
          "Cilium Operator",
          "Hubble UI",
          "CNI プラグイン"
        ],
        "correct": 0,
        "reasons": [
          "ノードごとに動作し、ネットワークの状態を反映します。",
          "クラスタ全体で処理する管理業務を担当します。",
          "通信状況の表示を担当します。",
          "Pod の接続時などに呼び出される部品で、常駐して変更を監視する担当ではありません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/overview/component-overview/"
      },
      {
        "number": 4,
        "category": "アーキテクチャ",
        "prompt": "社内のクラスタでカプセル化を使わず、ネイティブルーティングで別ノードの Pod と通信したい。基盤ネットワークについて先に確認することはどれか。",
        "choices": [
          "全 Pod の名前が同じこと",
          "Hubble UI が表示されること",
          "各 Pod のアドレス範囲へ経路が通ること",
          "各ノードの CPU 数が同じこと"
        ],
        "correct": 2,
        "reasons": [
          "名前の一致では経路を確保できません。",
          "観測画面の表示だけでは Pod 間の到達性を保証できません。",
          "基盤側で Pod 宛てのパケットを転送できる必要があります。",
          "計算資源の均一性は転送経路の条件ではありません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/concepts/routing/"
      },
      {
        "number": 5,
        "category": "アーキテクチャ",
        "prompt": "Cilium のクラスタプール方式で Pod 用のアドレスを管理する。プールから各ノードにアドレスの範囲を割り当てる担当はどれか。",
        "choices": [
          "Hubble Server",
          "Cilium Operator",
          "アプリのコンテナ",
          "Ingress コントローラー"
        ],
        "correct": 1,
        "reasons": [
          "ノードの通信情報を観測します。",
          "クラスタ全体のプールからノード単位の範囲を割り当てます。",
          "アプリ自身がクラスタの範囲を割り当てる方式ではありません。",
          "外部からサービスへの通信経路を扱います。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/kubernetes/ipam-cluster-pool/"
      },
      {
        "number": 6,
        "category": "ネットワークポリシー",
        "prompt": "受注アプリの Pod は入れ替わるたびに IP が変わる。同じ役割の Pod に同じ通信方針を適用し続けるため、Cilium のセキュリティ ID の基になる何を管理するか。",
        "choices": [
          "Pod の起動時刻",
          "コンテナのメモリ使用量",
          "現在の Pod IP の固定リスト",
          "識別に使うラベルの組み合わせ"
        ],
        "correct": 3,
        "reasons": [
          "起動ごとに異なり役割を表しません。",
          "負荷で変動する観測値です。",
          "入れ替え時に古い宛先が残ります。",
          "IP が変わっても役割を表すラベルに基づいて識別できます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/network/identity/"
      },
      {
        "number": 7,
        "category": "ネットワークポリシー",
        "prompt": "標準のポリシー適用モードで、他のルールがない Pod に受信方向だけの通常の許可ルールを適用した。既定拒否を無効にする特別な設定はない。通信の扱いはどうなるか。",
        "choices": [
          "送信だけが制限される",
          "必ず両方向とも既定拒否になる",
          "受信は許可されたものに限られ、送信側の既定動作は変わらない",
          "受信はすべて許可されたままになる"
        ],
        "correct": 2,
        "reasons": [
          "ルールの方向が逆です。",
          "受信方向の選択だけでは送信方向は変わりません。",
          "既定拒否への移行は方向別です。",
          "受信ルールが対象を選択した影響を見落としています。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/intro/"
      },
      {
        "number": 8,
        "category": "ネットワークポリシー",
        "prompt": "社内の請求サービスが帳票サービスからの TCP 8443 だけを受け付ける。他の許可ルールはない。最小権限に沿う受信ルールはどれか。",
        "choices": [
          "全サービスから TCP 8443 を許可する",
          "送信元を帳票サービスに限定し TCP 8443 を許可する",
          "帳票サービスから全ポートを許可する",
          "帳票サービスから UDP 8443 を許可する"
        ],
        "correct": 1,
        "reasons": [
          "不要な送信元も含まれます。",
          "必要な相手と通信の種類の両方を限定します。",
          "使わないポートまで許可します。",
          "要求された通信プロトコルと異なります。"
        ],
        "reference": "https://docs.cilium.io/en/stable/overview/intro/"
      },
      {
        "number": 9,
        "category": "ネットワークポリシー",
        "prompt": "同じ TCP ポートを使う社内 HTTP API で、指定した参照用パスへの GET だけを許可したい。HTTP の内容を判定できる構成で必要な条件はどれか。",
        "choices": [
          "レイヤー7でメソッドとパスを指定する",
          "TCP ポートだけを指定する",
          "送信元 IP だけを指定する",
          "通信量の上限だけを設ける"
        ],
        "correct": 0,
        "reasons": [
          "HTTP の操作と対象を区別できます。",
          "同じポートの更新操作も区別できません。",
          "同じ送信元からの操作の違いは分かりません。",
          "データ量は操作の種類を示しません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/overview/intro/"
      },
      {
        "number": 10,
        "category": "サービスメッシュ",
        "prompt": "Cilium のサービスメッシュが HTTP などアプリケーション層の内容を解析する際、カーネル内の処理と組み合わせるプロキシの代表例はどれか。",
        "choices": [
          "Envoy",
          "Hubble Relay",
          "Cilium CNI プラグイン",
          "Helm"
        ],
        "correct": 0,
        "reasons": [
          "HTTP や gRPC などの上位プロトコルを処理します。",
          "観測情報を集約する役割です。",
          "Pod のネットワーク接続を用意します。",
          "パッケージの導入や更新に使います。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/"
      },
      {
        "number": 11,
        "category": "サービスメッシュ",
        "prompt": "複数の社内サイトを別々の Ingress として管理しながら、Cilium Ingress Controller のロードバランサーを共用したい。適したモードはどれか。",
        "choices": [
          "dedicated",
          "ネイティブルーティング",
          "shared",
          "クラスタプール IPAM"
        ],
        "correct": 2,
        "reasons": [
          "Ingress ごとに専用のロードバランサーを使います。",
          "Pod 間の転送方式であり共用単位を選ぶ設定ではありません。",
          "複数の Ingress で共通のロードバランサーを使います。",
          "Pod 向けアドレスの割り当て方式です。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/ingress/"
      },
      {
        "number": 12,
        "category": "サービスメッシュ",
        "prompt": "Gateway API で店舗サイトの HTTPRoute を追加した。指定した親 Gateway がそのルートを受理したか、最初にどの状態を読むか。",
        "choices": [
          "バックエンドの CPU 使用率",
          "Pod の再起動回数",
          "クラスタのノード数",
          "HTTPRoute の該当する親の Accepted 条件"
        ],
        "correct": 3,
        "reasons": [
          "負荷だけではルートが受理されたか分かりません。",
          "コンテナの稼働履歴です。",
          "規模を示す値でルートの判定結果ではありません。",
          "親ごとにルートの受理結果を確認できます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/gateway-api/gateway-api/"
      },
      {
        "number": 13,
        "category": "ネットワークの可観測性",
        "prompt": "自社の複数ノードで動く Hubble Server の観測情報を一つの窓口から参照したい。各ノードの情報を集約するものはどれか。",
        "choices": [
          "単一ノードの Hubble Server だけ",
          "Hubble Relay",
          "Cilium Operator",
          "Pod の CNI プラグイン"
        ],
        "correct": 1,
        "reasons": [
          "そのノードでの観測が中心です。",
          "各ノードの Hubble Server に接続して横断的な観測を可能にします。",
          "クラスタ管理を担当し、フローの集約窓口ではありません。",
          "ネットワーク接続の作成や削除を扱います。"
        ],
        "reference": "https://docs.cilium.io/en/stable/overview/component-overview/"
      },
      {
        "number": 14,
        "category": "インストールと構成",
        "prompt": "検証クラスタに Cilium を導入した。コンポーネントの起動に加えて、実際に想定した通信が成立するかを公式の検査機能で確かめたい。何を選ぶか。",
        "choices": [
          "インストールした版の確認だけ",
          "ノード数の集計だけ",
          "Cilium の接続テスト",
          "Helm のリリース名の確認だけ"
        ],
        "correct": 2,
        "reasons": [
          "版が分かっても通信の成否は分かりません。",
          "ノードがあっても相互に通信できるとは限りません。",
          "テスト用の通信を通じて接続性を検証します。",
          "導入の識別情報であり通信試験ではありません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/gettingstarted/k8s-install-default/"
      },
      {
        "number": 15,
        "category": "インストールと構成",
        "prompt": "Cilium を Helm で複数の検証環境に導入する。後日も同じ版と構成を再現しやすくするには何を記録するか。",
        "choices": [
          "チャートのバージョンと適用した設定値",
          "リリース名だけ",
          "導入担当者の名前だけ",
          "稼働中の Pod 数だけ"
        ],
        "correct": 0,
        "reasons": [
          "どの版をどの設定で導入したか追跡できます。",
          "同じ名前でも版や設定は異なり得ます。",
          "環境の構成は再現できません。",
          "Pod 数から導入時の設定を復元することはできません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/installation/k8s-install-helm/"
      },
      {
        "number": 16,
        "category": "クラスタメッシュ",
        "prompt": "二つのクラスタを通常の Cluster Mesh で接続する計画がある。Pod のアドレス設計について満たすべき前提はどれか。",
        "choices": [
          "同じ範囲を割り当てて Pod 名だけ変える",
          "クラスタ名だけ変えれば IP は重複してよい",
          "両方のノード台数を同じにする",
          "両クラスタの Pod 用アドレス範囲を重複させない"
        ],
        "correct": 3,
        "reasons": [
          "名前を変えても IP の衝突はなくなりません。",
          "クラスタの識別とアドレス設計は別の条件です。",
          "台数をそろえてもアドレスの重複は解消されません。",
          "接続先の Pod を一意に識別できるようにします。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/clustermesh/setup/index.html"
      },
      {
        "number": 17,
        "category": "クラスタメッシュ",
        "prompt": "Cluster Mesh を構成済みの二拠点で、同じ業務サービスのバックエンドをクラスタをまたいで利用したい。Cilium が提供するサービス検出と負荷分散の機能はどれか。",
        "choices": [
          "Hubble のサービスマップ",
          "Pod のリソース制限",
          "ノードへの Pod 用アドレス割り当て",
          "Global Services"
        ],
        "correct": 3,
        "reasons": [
          "通信関係の可視化で、転送先は増えません。",
          "CPU やメモリの利用量を制御します。",
          "アドレスを確保してもサービスは共有されません。",
          "複数クラスタのサービスを連携させてバックエンドを利用できます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/clustermesh/load-balancing/index.html"
      },
      {
        "number": 18,
        "category": "eBPF",
        "prompt": "Cilium がアプリ本体を作り直さずに Linux のネットワーク処理へ観測や制御を加えられる理由はどれか。",
        "choices": [
          "すべてのアプリが同一言語で書かれるため",
          "eBPF プログラムがカーネル内で動作するため",
          "Hubble UI がアプリのソースを編集するため",
          "Helm が全通信を中継するため"
        ],
        "correct": 1,
        "reasons": [
          "アプリの開発言語を統一する前提はありません。",
          "アプリの外側でネットワーク処理に連携できます。",
          "UI は観測結果を表示します。",
          "Helm はパッケージの管理を担います。"
        ],
        "reference": "https://docs.cilium.io/en/stable/overview/intro/"
      },
      {
        "number": 19,
        "category": "eBPF",
        "prompt": "eBPF の処理で複数回の実行にわたって集計値を保持し、利用者空間のプログラムとも値を共有したい。適したデータ構造はどれか。",
        "choices": [
          "関数の一時的なローカル変数",
          "Pod の表示名",
          "BPF マップ",
          "HTTP のリクエスト本文"
        ],
        "correct": 2,
        "reasons": [
          "一回の実行を終えても残る共有領域ではありません。",
          "識別用の文字列で集計値の共有機構ではありません。",
          "処理をまたいでデータを保持し、利用者空間からも参照できます。",
          "個別の通信内容であり共通の集計領域ではありません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/reference-guides/bpf/architecture/"
      },
      {
        "number": 20,
        "category": "BGPと外部ネットワーク",
        "prompt": "自社ネットワークのルーターにクラスタの経路情報を通知したい。Cilium BGP Control Plane の担当範囲を正しく説明しているものはどれか。",
        "choices": [
          "外部ルーターへ経路を広報し、クラスタ内部の転送処理は別途構成する",
          "BGP だけでクラスタ内の全転送処理を構成する",
          "HTTP のパスごとに接続先を選ぶ",
          "Pod に CPU を割り当てる"
        ],
        "correct": 0,
        "reasons": [
          "経路情報を交換する機能で、内部のデータパスを構成するものではありません。",
          "内部の到達性を確保する役割まで含めています。",
          "アプリケーション層の振り分けと経路広報は異なります。",
          "計算資源の管理は経路制御の役割ではありません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/bgp-control-plane/bgp-control-plane/"
      }
    ]
  }
};
