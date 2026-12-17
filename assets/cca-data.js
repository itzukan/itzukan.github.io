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
      },
      {
        "number": 21,
        "category": "アーキテクチャ",
        "prompt": "二つの検証環境で基盤ネットワークの MTU は同じ。片方だけノード間のパケットを VXLAN でカプセル化する。ほかの条件が同じ場合、カプセル化した側で元のパケットに使えるサイズが小さくなる理由はどれか。",
        "choices": [
          "Pod の個数に応じて MTU が均等に分割されるため",
          "Hubble が観測した通信量を差し引くため",
          "外側のヘッダーにも領域が必要になるため",
          "Pod のラベルがすべて毎回パケットに付くため"
        ],
        "correct": 2,
        "reasons": [
          "MTU は Pod ごとに分け合う容量ではありません。",
          "観測した通信量はパケットのサイズ上限から引かれません。",
          "外側のヘッダーを含めて基盤の MTU に収めるため、元のパケットに使える領域は減ります。",
          "ラベル一覧を毎回積むことが原因ではありません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/concepts/routing/"
      },
      {
        "number": 22,
        "category": "アーキテクチャ",
        "prompt": "ノード間の IP 通信はできるが、基盤ルーターに個々の Pod の経路を登録できない。必要なトンネル通信は許可されている。基盤に Pod の経路を要求しない方式はどれか。",
        "choices": [
          "Pod の経路がないままネイティブルーティングにする",
          "Pod のラベルだけを変更する",
          "Hubble の記録を増やす",
          "VXLAN によるカプセル化"
        ],
        "correct": 3,
        "reasons": [
          "基盤が Pod 宛ての転送に対応できません。",
          "転送の方式は変わりません。",
          "観測量を増やしても通信経路は作られません。",
          "ノード間の通信に包み、基盤にはノードへの経路を使います。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/concepts/routing/"
      },
      {
        "number": 23,
        "category": "アーキテクチャ",
        "prompt": "クラスタプール方式で Pod 用の IPv4 アドレスが不足した。既存の割り当てを保ちながら拡張する方針はどれか。",
        "choices": [
          "既存の範囲を維持し、重複しない範囲をリストに追加する",
          "既存の範囲を別の範囲に置き換える",
          "既存の範囲を同じ値でもう一度登録する",
          "Service 用のアドレスだけを増やす"
        ],
        "correct": 0,
        "reasons": [
          "既存要素を変えずに新しい割り当て元を増やせます。",
          "割り当て済みの範囲と整合しなくなるおそれがあります。",
          "新しいアドレスは増えません。",
          "不足しているのは Pod 用のプールです。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/concepts/ipam/cluster-pool/"
      },
      {
        "number": 24,
        "category": "アーキテクチャ",
        "prompt": "ノードへの新しいアドレス範囲の割り当てを Operator に依存している。Operator が一時停止し、各ノードの Agent と既存の転送処理は正常である。特に影響を受けやすいのはどれか。",
        "choices": [
          "既存の全通信が必ず即時停止する",
          "新たな割り当てを必要とするワークロードの起動",
          "保存済みのアプリのソースが消える",
          "全ノードの CPU 数が減る"
        ],
        "correct": 1,
        "reasons": [
          "既存の転送処理が常に Operator を経由するわけではありません。",
          "新しいアドレスを確保できず、起動が遅れることがあります。",
          "ソース管理は担当外です。",
          "アドレス割り当ての停止で CPU 数は変わりません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/overview/component-overview/"
      },
      {
        "number": 25,
        "category": "ネットワークポリシー",
        "prompt": "Cilium の対応するポリシーで、同じ通信に広い許可ルールと限定的な明示の拒否ルールが両方一致する。どう判定されるか。",
        "choices": [
          "許可される",
          "新しい方のルールで決まる",
          "拒否される",
          "先に登録した方で決まる"
        ],
        "correct": 2,
        "reasons": [
          "許可だけを見て拒否の優先順位を無視しています。",
          "更新時刻による上書きではありません。",
          "明示的な拒否は許可に優先します。",
          "登録順による先勝ちではありません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/deny/"
      },
      {
        "number": 26,
        "category": "ネットワークポリシー",
        "prompt": "同じクラスタの開発用と本番用の名前空間に、同じ役割ラベルの Pod がある。開発用の名前空間に作成した CiliumNetworkPolicy の endpointSelector が選ぶ適用対象はどれか。",
        "choices": [
          "両方の名前空間で条件を満たす Pod",
          "本番用の Pod だけ",
          "開発用のすべての Pod",
          "開発用の名前空間で条件を満たす Pod"
        ],
        "correct": 3,
        "reasons": [
          "ラベルが一致しても適用対象の名前空間は広がりません。",
          "ポリシーを作成した名前空間と異なります。",
          "役割ラベルの条件を満たす必要があります。",
          "名前空間に属するポリシーの適用対象はその範囲内です。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/kubernetes/"
      },
      {
        "number": 27,
        "category": "ネットワークポリシー",
        "prompt": "全エンドポイントでポリシー適用を有効にし、まだルールに選択されていない対象にも適用を求める。Cilium の always モードについて正しい説明はどれか。",
        "choices": [
          "最初に選択されるまで適用されない",
          "個別のルールで未選択の対象にも適用される",
          "Hubble で表示した対象だけに適用される",
          "新しく作った名前空間だけに適用される"
        ],
        "correct": 1,
        "reasons": [
          "これは標準モードとの違いを見落としています。",
          "必要な通信を事前に洗い出す必要があります。",
          "観測画面での選択は適用条件ではありません。",
          "名前空間の作成時刻で区別しません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/intro/"
      },
      {
        "number": 28,
        "category": "サービスメッシュ",
        "prompt": "TLS パススルーで複数の社内サイトが一つのポートを共有する。クライアントが通常の TLS 接続時に示す、Envoy が転送先を選ぶためのホスト名情報はどれか。",
        "choices": [
          "暗号化された HTTP 本文",
          "HTTP の応答コード",
          "SNI",
          "Pod の CPU 要求量"
        ],
        "correct": 2,
        "reasons": [
          "パススルーでは本文を復号して判定しません。",
          "転送先を決めた後に返る情報です。",
          "TLS 接続開始時のサーバー名を使って転送先を分けられます。",
          "接続先のホスト名を示しません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/ingress/"
      },
      {
        "number": 29,
        "category": "サービスメッシュ",
        "prompt": "Cilium Ingress の TLS パススルーで、バックエンドから見える転送接続の送信元 IP をログ設計に使いたい。通常どのアドレスが見えるか。",
        "choices": [
          "中継する Cilium Envoy の IP",
          "必ず元の利用者端末の IP",
          "DNS サーバーの IP",
          "証明書を発行した組織の IP"
        ],
        "correct": 0,
        "reasons": [
          "プロキシからバックエンドへの転送接続だからです。",
          "パススルーでも転送接続の送信元はプロキシです。",
          "名前解決は転送接続とは別です。",
          "証明書の発行者は通信を中継しません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/ingress/"
      },
      {
        "number": 30,
        "category": "サービスメッシュ",
        "prompt": "Gateway の HTTPS リスナーが参照する証明書の Secret を見つけ、利用できているかを調べる。リスナーのどの条件を確認するか。",
        "choices": [
          "ResolvedRefs",
          "Pod の Ready",
          "Deployment の Available",
          "ノードの MemoryPressure"
        ],
        "correct": 0,
        "reasons": [
          "参照先が存在し利用が認められているかを示します。",
          "Pod の準備状態だけでは証明書の参照を確認できません。",
          "アプリの利用可能性の指標です。",
          "ノードのメモリ不足を示す条件です。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/gateway-api/gateway-api/"
      },
      {
        "number": 31,
        "category": "ネットワークの可観測性",
        "prompt": "単一のノードで発生した通信の観測情報を、各ノード上で Cilium の eBPF 処理から受け取る Hubble の構成要素はどれか。",
        "choices": [
          "Hubble UI",
          "Hubble Server",
          "Hubble Relay",
          "Cilium Operator"
        ],
        "correct": 1,
        "reasons": [
          "収集済みの情報を表示します。",
          "各ノードで動作し、そのノードの観測情報を取得します。",
          "各サーバーを横断して情報を提供します。",
          "クラスタ全体の管理を担当します。"
        ],
        "reference": "https://docs.cilium.io/en/stable/overview/component-overview/"
      },
      {
        "number": 32,
        "category": "ネットワークの可観測性",
        "prompt": "社内アプリで「名前解決に失敗した」という報告がある。Hubble で必要な DNS の観測が有効な場合、報告と直接照合できる情報はどれか。",
        "choices": [
          "サービスマップの接続線の総数",
          "クラスタのノード数",
          "アプリのイメージ容量",
          "該当時刻の対象アプリの DNS 問い合わせと失敗の応答"
        ],
        "correct": 3,
        "reasons": [
          "個々の名前解決結果は分かりません。",
          "DNS の成否を示しません。",
          "配布物の大きさは名前解決の結果ではありません。",
          "該当の名前を解決できたかを直接確認できます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/overview/intro/"
      },
      {
        "number": 33,
        "category": "インストールと構成",
        "prompt": "Cilium の更新で新しいイメージの取得に時間がかかると、ノードごとの切り替えが長引く。公式の事前点検でこの待ち時間を減らす仕組みはどれか。",
        "choices": [
          "稼働中の旧版だけを再取得する",
          "更新後にのみ取得を開始する",
          "更新先のイメージをあらかじめ取得する",
          "サービスの名前を短くする"
        ],
        "correct": 2,
        "reasons": [
          "新版を取得する時間は残ります。",
          "切り替え中の待ち時間を減らせません。",
          "入れ替え時に初めて取得する負担を軽減できます。",
          "イメージの取得とは無関係です。"
        ],
        "reference": "https://docs.cilium.io/en/stable/operations/upgrade/"
      },
      {
        "number": 34,
        "category": "インストールと構成",
        "prompt": "運用中の Cilium を二つ先のマイナーバージョンへ更新したい。公式の更新経路に沿う計画はどれか。",
        "choices": [
          "中間版を飛ばして直接更新する",
          "一つ先のマイナー版を経由し、各段階で正常性を確認する",
          "管理端末の CLI だけを更新する",
          "バージョン表示用の資料だけを書き換える"
        ],
        "correct": 1,
        "reasons": [
          "連続する版の間という条件から外れます。",
          "連続するマイナー版の間で更新する経路がサポートされています。",
          "クラスタの Cilium 本体は更新されません。",
          "稼働中の版は変わりません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/operations/upgrade/"
      },
      {
        "number": 35,
        "category": "クラスタメッシュ",
        "prompt": "独立運用してきた二つのクラスタを Cluster Mesh に参加させる。名称は異なるが数値のクラスタ ID が同一だった。接続の設計で確認すべきことはどれか。",
        "choices": [
          "クラスタ名と数値 ID の両方がそれぞれ一意であること",
          "名前さえ異なれば ID の重複は許される",
          "ID だけを変えてクラスタ名は同じにする",
          "ノード数を別々にすればよい"
        ],
        "correct": 0,
        "reasons": [
          "どちらもクラスタを識別するために重複を避けます。",
          "数値 ID も一意である必要があります。",
          "名前も一意にする必要があります。",
          "台数はクラスタ識別子の代わりになりません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/clustermesh/setup/index.html"
      },
      {
        "number": 36,
        "category": "クラスタメッシュ",
        "prompt": "別拠点のクラスタ同士を Cluster Mesh で接続する。各クラスタ内は正常で Pod のアドレスも重複していない。ノード間の前提として確認することはどれか。",
        "choices": [
          "両拠点で同じホスト名を使うこと",
          "全ノードで同じアプリを動かすこと",
          "両拠点で同じ数の Pod を動かすこと",
          "両拠点のノードが互いの InternalIP に到達できること"
        ],
        "correct": 3,
        "reasons": [
          "名前の一致は到達性を保証しません。",
          "アプリの一致は接続の要件ではありません。",
          "台数をそろえても経路は確保されません。",
          "クラスタをまたぐノード間の IP 接続が必要です。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/clustermesh/setup/index.html"
      },
      {
        "number": 37,
        "category": "eBPF",
        "prompt": "eBPF プログラムをカーネルで動かす前に、安全に実行できるかを検査する役割はどれか。",
        "choices": [
          "JIT コンパイラー",
          "Hubble UI",
          "BGP のピア",
          "BPF ベリファイア"
        ],
        "correct": 3,
        "reasons": [
          "主な役割は機械語への変換です。",
          "通信の観測結果を表示します。",
          "ルーター間で経路情報を交換します。",
          "カーネルがプログラムを受け入れる前に安全性を検査します。"
        ],
        "reference": "https://docs.cilium.io/en/stable/reference-guides/bpf/architecture/"
      },
      {
        "number": 38,
        "category": "eBPF",
        "prompt": "eBPF の JIT コンパイルが有効な環境で、プログラムの実行効率を高めるために行われる処理はどれか。",
        "choices": [
          "通信記録を画像に変換する",
          "Pod の名前を IP に置き換える",
          "BPF 命令を実行環境の機械語に変換する",
          "アプリのソースを別の言語で書き直す"
        ],
        "correct": 2,
        "reasons": [
          "可視化は命令の変換ではありません。",
          "名前解決の役割です。",
          "CPU が直接実行できる命令に変換します。",
          "変換対象はアプリ本体ではありません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/reference-guides/bpf/architecture/"
      },
      {
        "number": 39,
        "category": "BGPと外部ネットワーク",
        "prompt": "Cilium を IPv4 のみで構成している。BGP Control Plane で IPv6 の経路も広報したいという計画について、アドレスファミリーの観点から正しい判断はどれか。",
        "choices": [
          "BGP を使えば自動で IPv6 も有効になる",
          "現状の IPv4 のみの構成では IPv6 経路を広報できない",
          "ルーターの名前を変えれば広報できる",
          "Hubble Relay を追加すれば広報できる"
        ],
        "correct": 1,
        "reasons": [
          "経路交換だけでは Cilium のアドレス構成は変わりません。",
          "Cilium 側で対応するアドレスファミリーが有効である必要があります。",
          "名前はアドレスファミリーの設定ではありません。",
          "観測情報の集約は経路広報とは別です。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/bgp-control-plane/bgp-control-plane/"
      },
      {
        "number": 40,
        "category": "BGPと外部ネットワーク",
        "prompt": "運用担当者が Cilium の BGP 設計を確認している。ピアとの接続設定とは別に、広報対象の種類を定義するリソースはどれか。",
        "choices": [
          "CiliumBGPAdvertisement",
          "CiliumBGPPeerConfig",
          "CiliumNetworkPolicy",
          "HTTPRoute"
        ],
        "correct": 0,
        "reasons": [
          "どの種類の経路を広報するかを定義します。",
          "ピアとのセッションの設定を担います。",
          "ワークロードの通信許可を制御します。",
          "HTTP の転送規則を指定します。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/bgp-control-plane/bgp-control-plane-configuration/"
      },
      {
        "number": 41,
        "category": "サービスメッシュ",
        "prompt": "社内ポータルの Cilium Ingress には有効な証明書を設定済み。旧ブックマークから HTTP で訪れた人を、この Ingress に限って HTTPS へ自動で案内したい。どの機能を使うか。",
        "choices": [
          "ロードバランサーの共用",
          "HTTPS リダイレクトの強制",
          "Hubble のサービスマップ",
          "Pod のアドレスプール拡張"
        ],
        "correct": 1,
        "reasons": [
          "共用はロードバランサーを複数の Ingress で使う設定です。",
          "Ingress 単位で HTTPS への転送を有効にし、旧 URL からの利用者を案内できます。",
          "通信を観測する機能で、ブラウザーの接続先は変更しません。",
          "Pod のアドレス数を増やしても HTTP の転送は有効になりません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/ingress/"
      },
      {
        "number": 42,
        "category": "アーキテクチャ",
        "prompt": "Kubernetes ホストスコープの IPAM で、IPv4 の PodCIDR を必須にした。新規ノードで Agent が範囲の割り当てを待っている。最初に確認する情報はどれか。",
        "choices": [
          "Service の公開ポート",
          "Ingress の証明書",
          "Hubble UI の表示言語",
          "Kubernetes の Node に割り当てられた PodCIDR"
        ],
        "correct": 3,
        "reasons": [
          "サービスの受付番号からは割り当て範囲が分かりません。",
          "HTTPS の設定でありアドレスの供給元ではありません。",
          "観測画面の設定は割り当てに影響しません。",
          "この方式ではノードの情報から Pod 用の範囲を取得します。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/concepts/ipam/kubernetes/"
      },
      {
        "number": 43,
        "category": "アーキテクチャ",
        "prompt": "マルチプール IPAM で、一つのプールに Pod と名前空間の両方のセレクターを設定した。自動選択でこのプールの割り当て条件を満たすのはどれか。",
        "choices": [
          "Pod と所属する名前空間が両方とも条件に一致する",
          "Pod だけ一致し名前空間は不一致",
          "名前空間だけ一致し Pod は不一致",
          "ノードの名前だけが一致する"
        ],
        "correct": 0,
        "reasons": [
          "二つのセレクターを指定した場合は両方の一致が必要です。",
          "名前空間の条件を満たしていません。",
          "Pod の条件も必要です。",
          "ノード名はこの二条件の代わりにはなりません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/concepts/ipam/multi-pool/"
      },
      {
        "number": 44,
        "category": "アーキテクチャ",
        "prompt": "社内サービスは ClusterIP のまま利用し、kube-proxy の役割を Cilium に移す構成を検討している。Service の負荷分散を担う機能はどれか。",
        "choices": [
          "Hubble の通信記録",
          "クラスタプール IPAM",
          "Cilium の eBPF による kube-proxy 代替機能",
          "証明書の自動更新"
        ],
        "correct": 2,
        "reasons": [
          "転送結果の観測が役割です。",
          "Pod 用のアドレス範囲を割り当てます。",
          "ClusterIP などの Service を処理できます。",
          "証明書の期限を管理する機能です。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/kubernetes/kubeproxy-free/"
      },
      {
        "number": 45,
        "category": "アーキテクチャ",
        "prompt": "基盤上でトンネル方式を維持しながら、VXLAN 以外に Cilium の公式ルーティング資料が挙げているカプセル化方式を検討する。該当するのはどれか。",
        "choices": [
          "BGP",
          "Geneve",
          "ネイティブルーティング",
          "IPAM"
        ],
        "correct": 1,
        "reasons": [
          "経路情報を交換するプロトコルです。",
          "ノード間のパケットを包んで転送する方式です。",
          "この構成はトンネルで包まずに転送します。",
          "アドレスの割り当てを管理します。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/concepts/routing/"
      },
      {
        "number": 46,
        "category": "ネットワークポリシー",
        "prompt": "同じ名前空間の取込処理と帳票処理に、別々の Kubernetes サービスアカウントを割り当てている。取込処理からだけ受信するため、既存の実行主体の違いをそのまま使う選択条件はどれか。",
        "choices": [
          "送信元の名前空間だけ",
          "宛先のポートだけ",
          "送信元のレプリカ数",
          "送信元 Pod のサービスアカウント"
        ],
        "correct": 3,
        "reasons": [
          "二つの処理が同じ名前空間にあります。",
          "同じポートを使う送信元同士を区別できません。",
          "台数は処理の実行主体を表しません。",
          "Cilium では Pod のサービスアカウントに基づいて通信方針を定義できます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/kubernetes/"
      },
      {
        "number": 47,
        "category": "ネットワークポリシー",
        "prompt": "社内のクラスタ外にある旧式の機器群には Kubernetes のラベルがない。宛先は専用の固定 IP 範囲で管理され、クラスタのノードや Pod は含まない。送信先をこの範囲に絞る方法はどれか。",
        "choices": [
          "送信元 Pod のラベルだけを指定する",
          "すべての外部宛てを一括で許可する",
          "宛先の CIDR を条件にする",
          "宛先 Pod の名前空間を指定する"
        ],
        "correct": 2,
        "reasons": [
          "対象アプリを選べても宛先は限定できません。",
          "専用範囲の外まで対象になります。",
          "外部機器の連続したアドレス範囲を表せます。",
          "機器は Kubernetes の名前空間に属していません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/layer3/"
      },
      {
        "number": 48,
        "category": "ネットワークポリシー",
        "prompt": "受注 Pod から集計先に開始する新規通信だけを制御したい。受注 Pod を適用対象にするとき、どちら向きのルールで集計先を指定するか。",
        "choices": [
          "Ingress の送信元条件",
          "Egress の宛先条件",
          "受注 Pod の選択条件だけ",
          "集計先の表示名だけを変更する"
        ],
        "correct": 1,
        "reasons": [
          "受注 Pod に入る通信を対象にします。",
          "受注 Pod を出ていく新規通信を対象にできます。",
          "どの Pod に適用するかしか決まりません。",
          "名前を変えても通信条件にはなりません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/intro/"
      },
      {
        "number": 49,
        "category": "ネットワークポリシー",
        "prompt": "社内の運用ツールから Kubernetes API サーバーへの通信を、Cilium が用意する専用のエンティティで表したい。どれを使うか。",
        "choices": [
          "kube-apiserver",
          "world",
          "host",
          "cluster"
        ],
        "correct": 0,
        "reasons": [
          "API サーバーを指す専用の識別子です。",
          "クラスタ外を広く表し、対象を限定できません。",
          "ローカルホストを表し、API サーバー専用ではありません。",
          "クラスタ全体を含み、目的より広い条件です。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/layer3/"
      },
      {
        "number": 50,
        "category": "サービスメッシュ",
        "prompt": "Gateway の設定は受理された。さらに Envoy に設定が反映されたことを Gateway の状態から確認したい。どの条件を見るか。",
        "choices": [
          "Programmed",
          "Accepted",
          "リスナーの ResolvedRefs",
          "バックエンド Pod の Ready"
        ],
        "correct": 0,
        "reasons": [
          "構成がデータプレーンに反映されたかを示します。",
          "設定の受理を示しますが反映の完了とは別です。",
          "参照先の解決状態を表します。",
          "アプリの準備状態だけでは Gateway への反映は分かりません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/gateway-api/gateway-api/"
      },
      {
        "number": 51,
        "category": "サービスメッシュ",
        "prompt": "Cilium Ingress で特定の帳票サイトだけ、バックエンドへの HTTP 要求を待つ時間を明示したい。どの設定を選ぶか。",
        "choices": [
          "force-https",
          "loadbalancer-mode",
          "Ingress の request-timeout",
          "Pod の終了猶予時間"
        ],
        "correct": 2,
        "reasons": [
          "HTTPS へ転送する方針です。",
          "ロードバランサーの共用方式を選びます。",
          "バックエンドへの HTTP 要求の制限時間を秒で指定します。",
          "Pod の停止処理のための時間です。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/ingress/"
      },
      {
        "number": 52,
        "category": "ネットワークの可観測性",
        "prompt": "週ごとの DNS 問い合わせ件数の推移をダッシュボードに出したい。個別の通信を毎回数え直さず、Hubble の集計値を使う構成はどれか。",
        "choices": [
          "現在のサービスマップを一度だけ保存する",
          "Pod のメモリ使用量だけを保存する",
          "現在の Service 一覧を数える",
          "DNS メトリクスを有効にして Prometheus で継続収集する"
        ],
        "correct": 3,
        "reasons": [
          "過去の件数の推移は得られません。",
          "DNS の問い合わせ数を直接示しません。",
          "接続先の定義数と問い合わせ件数は異なります。",
          "時系列の集計値として保存し期間を比較できます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/observability/metrics/"
      },
      {
        "number": 53,
        "category": "ネットワークの可観測性",
        "prompt": "Hubble のメトリクスを送信元の名前空間ごとに集計したい。名前空間の数は少ないが Pod は毎日入れ替わる。不要な時系列を増やさず集計に必要な情報を残す設計はどれか。",
        "choices": [
          "送信元の全 Pod 名と IP もラベルにする",
          "送信元の名前空間をラベルにする",
          "宛先の名前空間だけをラベルにする",
          "送信元の情報をすべて省く"
        ],
        "correct": 1,
        "reasons": [
          "入れ替えのたびに不要な組み合わせが増えます。",
          "目的と同じ単位でまとめられます。",
          "送信元の区別ができません。",
          "必要な集計軸まで失われます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/observability/metrics/"
      },
      {
        "number": 54,
        "category": "インストールと構成",
        "prompt": "Helm で Cilium のチャートを別バージョンへ更新する。旧版の設定値を引き継ぐ際の適切な準備はどれか。",
        "choices": [
          "版が変わっても常に旧設定の自動再利用だけに頼る",
          "リリース名だけから以前の全設定を推測する",
          "以前の設定値を保存し、新版の変更点と照合して移す",
          "旧設定を記録せず全項目を既定値に戻す"
        ],
        "correct": 2,
        "reasons": [
          "公式資料は版が変わる場合の無条件の再利用を推奨していません。",
          "実際に上書きした値を特定できません。",
          "版による既定値や設定項目の違いを確認できます。",
          "必要な環境固有の値も失われます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/operations/upgrade/"
      },
      {
        "number": 55,
        "category": "インストールと構成",
        "prompt": "導入後、特定ノードの Agent が管理している割り当て済みアドレスや内部コントローラーの状態を詳しく知りたい。どの情報が適切か。",
        "choices": [
          "対象 Agent の詳細ステータス",
          "チャートの配布元一覧",
          "アプリの HTTP 応答時間だけ",
          "クラスタ名の一覧"
        ],
        "correct": 0,
        "reasons": [
          "IPAM の割り当て状況やコントローラーの状態を確認できます。",
          "取得元だけでは現在の割り当ては分かりません。",
          "Agent 内部の状態を直接示しません。",
          "個別ノードの情報がありません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/operations/troubleshooting/"
      },
      {
        "number": 56,
        "category": "クラスタメッシュ",
        "prompt": "ネイティブルーティングを使う二つのクラスタを Cluster Mesh で連携する。それぞれの Pod のアドレス範囲が異なるとき、各クラスタのネイティブルーティング用 CIDR はどこまで含めるか。",
        "choices": [
          "自クラスタの Pod の範囲だけ",
          "相手クラスタの Service IP だけ",
          "管理端末の IP だけ",
          "参加する全クラスタの Pod の範囲"
        ],
        "correct": 3,
        "reasons": [
          "相手クラスタの範囲が抜けます。",
          "Pod 間通信に使うアドレス範囲を含められません。",
          "管理者の接続元と Pod の経路は別です。",
          "他拠点の Pod 宛ても対象となるように設計します。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/clustermesh/setup/index.html"
      },
      {
        "number": 57,
        "category": "クラスタメッシュ",
        "prompt": "Cluster Mesh の規模を拡大する。各クラスタの maxConnectedClusters の値について、公式の前提に沿う方針はどれか。",
        "choices": [
          "クラスタ ID と同じ値を個別に使う",
          "各拠点の Pod 数に合わせて異なる値にする",
          "各ノードの CPU 数にそろえる",
          "参加クラスタすべてで同じ値を使う"
        ],
        "correct": 3,
        "reasons": [
          "個別に区別する ID と共通の上限は別です。",
          "Pod 数で個別に決める値ではありません。",
          "計算資源と接続クラスタ数の上限は異なります。",
          "メッシュ内で共通の上限設定が求められます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/clustermesh/setup/index.html"
      },
      {
        "number": 58,
        "category": "eBPF",
        "prompt": "管理プロセスの再起動をまたいで、同じ BPF マップをファイルシステム上の名前で再参照したい。ノード自体は再起動しない。どの仕組みが該当するか。",
        "choices": [
          "JIT コンパイル",
          "BPF ファイルシステムへのピン留め",
          "Pod 名の固定",
          "メトリクスの表示期間の延長"
        ],
        "correct": 1,
        "reasons": [
          "命令の実行方式を変えるもので参照を保存しません。",
          "パスを通してオブジェクトへの参照を維持できます。",
          "Pod 名だけではカーネル内のオブジェクトを保持できません。",
          "過去の表示期間を変えてもマップは保持されません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/reference-guides/bpf/architecture/"
      },
      {
        "number": 59,
        "category": "eBPF",
        "prompt": "eBPF の処理を複数のプログラムに分ける。あるプログラムから別のプログラムに直接実行を引き渡す仕組みはどれか。",
        "choices": [
          "マップのピン留め",
          "ベリファイアによる検査",
          "テールコール",
          "通信の件数集計"
        ],
        "correct": 2,
        "reasons": [
          "オブジェクトへの参照を保持する仕組みです。",
          "実行前に安全性を検査する役割です。",
          "別の BPF プログラムへ実行を移します。",
          "観測結果を集計しても実行先は変わりません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/reference-guides/bpf/architecture/"
      },
      {
        "number": 60,
        "category": "BGPと外部ネットワーク",
        "prompt": "外部ルーターに接続する指定ラックのノードだけに CiliumBGPClusterConfig を適用したい。ラック情報はノードのラベルで管理している。どの項目を使うか。",
        "choices": [
          "nodeSelector",
          "ピアのアドレス",
          "広報する Service の選択条件",
          "Pod の名前空間"
        ],
        "correct": 0,
        "reasons": [
          "ラベル条件で BGP 構成を適用するノードを選べます。",
          "接続先を示し、適用元ノードは選びません。",
          "対象サービスを選ぶ条件で、ノードの指定ではありません。",
          "ラックを示すノードラベルとは異なります。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/bgp-control-plane/bgp-control-plane-configuration/"
      },
      {
        "number": 61,
        "category": "サービスメッシュ",
        "prompt": "専用ロードバランサーを使う Cilium Ingress について、作成される Service を担当するロードバランサーのクラスを明示したい。適した指定はどれか。",
        "choices": [
          "request-timeout",
          "force-https",
          "TLS のサーバー名",
          "loadbalancer-class"
        ],
        "correct": 3,
        "reasons": [
          "HTTP 要求の待ち時間です。",
          "HTTP から HTTPS への転送を制御します。",
          "接続先の識別に使われ、クラスは選べません。",
          "専用モードでロードバランサーのクラスを指定できます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/ingress/"
      },
      {
        "number": 62,
        "category": "アーキテクチャ",
        "prompt": "検証クラスタで IPv4 の /24 のプールを、ノードごとに重ならない /26 の範囲に分ける。予約範囲はなく各ノードに一つずつ割り当てる場合、何台分になるか。",
        "choices": [
          "4台",
          "2台",
          "8台",
          "64台"
        ],
        "correct": 0,
        "reasons": [
          "プレフィックスの差は2ビットなので、4区画になります。",
          "2区画になるのは /25 に分ける場合です。",
          "8区画になるのは /27 に分ける場合です。",
          "64は一つの /26 に含まれるアドレス数です。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/concepts/ipam/cluster-pool/"
      },
      {
        "number": 63,
        "category": "ネットワークの可観測性",
        "prompt": "自社の検証環境で、パケットが破棄された件数の変化を追いたい。Hubble で優先して集めるメトリクスはどれか。",
        "choices": [
          "dns",
          "drop",
          "port-distribution",
          "httpV2"
        ],
        "correct": 1,
        "reasons": [
          "名前解決の状況を扱い、破棄全般を数える指標ではありません。",
          "破棄の発生を集計し、時系列で増減を確認できます。",
          "通信先ポートの分布を扱います。",
          "HTTP に関する指標であり、HTTP 以外も含む破棄全体は分かりません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/observability/metrics/"
      },
      {
        "number": 64,
        "category": "クラスタメッシュ",
        "prompt": "二つの検証クラスタを接続した。各クラスタ内のテストは成功したが、拠点間の Pod 通信が成立するかは未確認である。目的に最も合う追加検査はどれか。",
        "choices": [
          "両方のノード数を比較する",
          "片方だけで内部テストを繰り返す",
          "両方を対象にマルチクラスタ接続テストを行う",
          "クラスタ ID の一覧だけを保存する"
        ],
        "correct": 2,
        "reasons": [
          "台数から拠点間の通信結果は判断できません。",
          "もう一方への経路を試せません。",
          "クラスタの境界をまたぐ実際の接続性を確認できます。",
          "識別情報だけでは通信の成立を確認できません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/clustermesh/setup/index.html"
      },
      {
        "number": 65,
        "category": "アーキテクチャ",
        "prompt": "マルチプール IPAM で、ある Pod が同じ IPv4 用の二つの専用プールの選択条件に同時に一致した。どちらも空きがある。割り当てはどうなるか。",
        "choices": [
          "空きの多い方が必ず選ばれる",
          "両方から一つずつ付与される",
          "名前順で最初のものを使う",
          "一致先を一つに決められず失敗する"
        ],
        "correct": 3,
        "reasons": [
          "空きの比較で重複は解消されません。",
          "同じファミリーでの重複一致は複数付与の指定ではありません。",
          "名前順による選択規則はありません。",
          "同じアドレスファミリーでは一致するプールを一つに絞る必要があります。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/concepts/ipam/multi-pool/"
      },
      {
        "number": 66,
        "category": "アーキテクチャ",
        "prompt": "専用のアドレス範囲を使う経理用 Pod が、マルチプール IPAM の専用プールに一致しなかった。既定プールへの割り当てを防ぎ、設定の不一致に気付けるようにしたい。どの方針が合うか。",
        "choices": [
          "既定プールだけを拡張する",
          "対象 Pod に require-pool-match を有効にする",
          "Pod の CPU 要求量を増やす",
          "専用プールの表示名だけを変える"
        ],
        "correct": 1,
        "reasons": [
          "空きが増えても専用プールへの一致は保証されません。",
          "既定以外のプールに一致することを割り当ての条件にできます。",
          "アドレス選択の条件は変わりません。",
          "名前変更だけでは一致を必須にできません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/concepts/ipam/multi-pool/"
      },
      {
        "number": 67,
        "category": "アーキテクチャ",
        "prompt": "外部から来る同一の通信を、どのノードで受けても同じバックエンドに振り分けたい。バックエンド集合は共通で、ノード間で接続状態を逐次共有せず通信の5要素から選ぶ。対応する方式はどれか。",
        "choices": [
          "ノードごとに独立した無作為抽選",
          "Pod IP のプール分割",
          "Maglev による一貫性ハッシュ",
          "DNS の記録期間の延長"
        ],
        "correct": 2,
        "reasons": [
          "同じ通信でも選択結果が変わり得ます。",
          "アドレスの供給方法であり転送先の選択方式ではありません。",
          "同じ構成と入力を使い、ノードをまたいで一貫した選択ができます。",
          "観測履歴は転送先の決定に使われません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/kubernetes/kubeproxy-free/"
      },
      {
        "number": 68,
        "category": "ネットワークポリシー",
        "prompt": "自社クラスタの Pod から、その Pod が動いているノード自身にある管理用サービスへの通信を表したい。ローカルノードを指す Cilium のエンティティはどれか。",
        "choices": [
          "host",
          "remote-node",
          "world",
          "cluster"
        ],
        "correct": 0,
        "reasons": [
          "対象の Pod が動くローカルホストを表します。",
          "ローカル以外のノードを表します。",
          "クラスタ外の相手を表します。",
          "ローカルノード以外の対象も含みます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/layer3/"
      },
      {
        "number": 69,
        "category": "ネットワークポリシー",
        "prompt": "クラスタ外の委託先ネットワークのうち、専用の検証区画だけを一つの許可範囲から除きたい。検証区画はその範囲に完全に含まれ、他の許可ルールはない。適した CIDR の表現はどれか。",
        "choices": [
          "大きな範囲を指定し、検証区画を except に指定する",
          "大きな範囲と検証区画を両方とも許可先に並べる",
          "検証区画だけを許可する",
          "大きな範囲だけを許可する"
        ],
        "correct": 0,
        "reasons": [
          "指定範囲から部分範囲を差し引けます。",
          "許可範囲を足しても検証区画は除かれません。",
          "対象が逆になります。",
          "検証区画も含まれたままです。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/layer3/"
      },
      {
        "number": 70,
        "category": "ネットワークポリシー",
        "prompt": "自社の二つの接続済みクラスタで、ローカルホストを除くノード群をまとめて表したい。個別ノードのラベルで絞り込む必要はない。適切なエンティティはどれか。",
        "choices": [
          "host",
          "world",
          "remote-node",
          "kube-apiserver"
        ],
        "correct": 2,
        "reasons": [
          "自ノードを指すため逆の指定です。",
          "クラスタ外の一般の通信相手を表します。",
          "接続されたクラスタのうち、自ノード以外のノードを指します。",
          "API サーバーに対象が限られます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/layer3/"
      },
      {
        "number": 71,
        "category": "サービスメッシュ",
        "prompt": "Cilium Ingress でパス /shop を Prefix として登録した。/shop/cart と /shopping への要求のうち、このルールに一致するのはどれか。",
        "choices": [
          "/shopping だけ",
          "両方",
          "どちらも一致しない",
          "/shop/cart だけ"
        ],
        "correct": 3,
        "reasons": [
          "shopping は shop と異なる要素です。",
          "先頭の文字列が同じだけでは一致しません。",
          "Prefix は下位のパスにも一致します。",
          "スラッシュで区切った要素ごとに比較するため、shop の後に別の要素を続けられます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/ingress/"
      },
      {
        "number": 72,
        "category": "サービスメッシュ",
        "prompt": "社内クラスタで Gateway API の導入を準備している。Kubernetes が HTTPRoute というリソースの種類そのものを認識していない。最初に確認する前提はどれか。",
        "choices": [
          "バックエンドのレプリカ数が偶数か",
          "対応する Gateway API の CRD が導入されているか",
          "Pod のログ保持日数が十分か",
          "サイトの証明書が更新済みか"
        ],
        "correct": 1,
        "reasons": [
          "台数と API の種類の登録は無関係です。",
          "API サーバーが種類を認識するにはリソース定義が必要です。",
          "保存期間を変えても種類は登録されません。",
          "証明書はリソースの種類を登録しません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/gateway-api/gateway-api/"
      },
      {
        "number": 73,
        "category": "サービスメッシュ",
        "prompt": "Cilium Ingress の Envoy で HTTPS を終端し、社内アプリへ HTTP を転送している。信頼済みプロキシの設定に沿ってクライアントの経路を記録するため、転送元アドレスの列を参照できるヘッダーはどれか。",
        "choices": [
          "Content-Type",
          "Accept-Language",
          "X-Forwarded-For",
          "Content-Length"
        ],
        "correct": 2,
        "reasons": [
          "本文の種類を表します。",
          "希望する言語の情報です。",
          "プロキシが転送元のアドレス情報を引き継ぐために使います。",
          "本文の長さを示します。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/ingress/"
      },
      {
        "number": 74,
        "category": "ネットワークの可観測性",
        "prompt": "Hubble の古い http メトリクスから httpV2 へ移行する。設定の組み合わせとして正しいものはどれか。",
        "choices": [
          "同じ設定で両方を常時有効にする",
          "従来の http を外して httpV2 に切り替える",
          "dns だけに置き換える",
          "http のまま収集間隔を短くする"
        ],
        "correct": 1,
        "reasons": [
          "同時利用の制約に反します。",
          "二つのメトリクスは同時に有効化できません。",
          "HTTP の観測が目的なので DNS だけでは足りません。",
          "取得頻度が変わっても新しい形式には移りません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/observability/metrics/"
      },
      {
        "number": 75,
        "category": "インストールと構成",
        "prompt": "Cilium の更新に備え、現在クラスタに登録されている CiliumNetworkPolicy の定義が妥当かを確認したい。事前点検のどの機能が対応するか。",
        "choices": [
          "新版イメージの事前取得",
          "Hubble のフロー集計",
          "ノードの空きメモリ確認",
          "CNP Validator"
        ],
        "correct": 3,
        "reasons": [
          "更新時の取得待ちを減らします。",
          "発生した通信の集計だけでは定義全体を検査できません。",
          "容量の確認と定義の検証は別です。",
          "既存のポリシー定義を検査します。"
        ],
        "reference": "https://docs.cilium.io/en/stable/operations/upgrade/"
      },
      {
        "number": 76,
        "category": "インストールと構成",
        "prompt": "更新後に一部のノードで不調が続いた。許可された社内調査用に、複数のノードに関する Cilium の状態やログをまとめて収集したい。どの機能が合うか。",
        "choices": [
          "Cilium の sysdump",
          "単一の Pod の標準出力だけを保存する",
          "導入した Helm の版だけを記録する",
          "Ingress のルール一覧だけを保存する"
        ],
        "correct": 0,
        "reasons": [
          "クラスタの診断に使う情報をまとめて収集できます。",
          "ほかのノードの状態が分かりません。",
          "現在の稼働状況やログが含まれません。",
          "ネットワーク全体の診断に必要な情報を網羅できません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/operations/troubleshooting/"
      },
      {
        "number": 77,
        "category": "クラスタメッシュ",
        "prompt": "二つの拠点を通常の Cluster Mesh で結ぶ。片方はカプセル化、もう片方はネイティブルーティングを使用中である。接続準備で整合させるべき設定はどれか。",
        "choices": [
          "クラスタ ID を同じにする",
          "両クラスタのデータパスモードを同じにする",
          "両方で同じ Pod アドレス範囲を使う",
          "片方だけで Hubble UI を有効にする"
        ],
        "correct": 1,
        "reasons": [
          "識別子はそれぞれ一意にする必要があります。",
          "参加クラスタは同じ転送モードで構成する必要があります。",
          "範囲が重複してしまいます。",
          "表示機能を変えても転送方式はそろいません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/clustermesh/setup/index.html"
      },
      {
        "number": 78,
        "category": "eBPF",
        "prompt": "eBPF で各 CPU が個別に件数を更新し、後からまとめて全体を集計したい。同じキーに対して CPU ごとの値を保持する構造はどれか。",
        "choices": [
          "per-CPU マップ",
          "すべての CPU が同じ一つの値を共有する通常のマップ",
          "プログラムの戻り値だけ",
          "コンテナの名前"
        ],
        "correct": 0,
        "reasons": [
          "各 CPU に対応する値を持てるため、集計時にそれらを合算できます。",
          "同一キーに対する CPU ごとの値を自動では持ちません。",
          "各回の結果だけでは継続して件数を保持できません。",
          "CPU 別の集計領域ではありません。"
        ],
        "reference": "https://docs.cilium.io/en/stable/reference-guides/bpf/architecture/"
      },
      {
        "number": 79,
        "category": "eBPF",
        "prompt": "eBPF プログラムでカーネルが提供する既定の処理を利用したい。マップの要素を参照するなど、定められた機能を呼び出すための仕組みはどれか。",
        "choices": [
          "テールコールだけ",
          "JIT コンパイル",
          "オブジェクトのピン留め",
          "BPF ヘルパー関数"
        ],
        "correct": 3,
        "reasons": [
          "別の BPF プログラムへ処理を移すための仕組みです。",
          "命令を機械語へ変換する役割です。",
          "オブジェクトへの参照を維持する仕組みです。",
          "カーネル側が提供する機能を定められた形で利用できます。"
        ],
        "reference": "https://docs.cilium.io/en/stable/reference-guides/bpf/architecture/"
      },
      {
        "number": 80,
        "category": "BGPと外部ネットワーク",
        "prompt": "複数の BGP ピアで接続設定を共用したい。CiliumBGPClusterConfig 内の各ピアから同じ CiliumBGPPeerConfig を参照する項目はどれか。",
        "choices": [
          "nodeSelector",
          "peerAddress",
          "peerConfigRef",
          "peerASN"
        ],
        "correct": 2,
        "reasons": [
          "構成を適用するノードを選びます。",
          "相手のアドレスを指定する欄です。",
          "定義済みのピア設定を名前で参照できます。",
          "相手の自律システム番号を表します。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/bgp-control-plane/bgp-control-plane-configuration/"
      },
      {
        "number": 81,
        "category": "アーキテクチャ",
        "prompt": "マルチプール IPAM を使う二つの拠点で、同じアプリの Pod に配置先の拠点に応じた既定プールから IP を割り当てたい。拠点ラベルはノードにある。どの設定が適切か。",
        "choices": [
          "両拠点の Pod に同じプール名を明示する",
          "CiliumNodeConfig で拠点ラベルごとに既定プールを指定する",
          "両拠点でノードに割り当てるアドレスブロックの大きさを変える",
          "Service の外部 IP 用プールを拠点別にする"
        ],
        "correct": 1,
        "reasons": [
          "同じプールの指定では配置先の違いを反映できない。",
          "ノードのラベルで対象を選び、ipam-default-ip-pool で拠点ごとの既定値を設定できる。",
          "ブロックの大きさは割り当て単位を決める。プールの選択には別の設定が要る。",
          "外部 IP の割り当ては Service 用で、Pod の既定プールは変わらない。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/concepts/ipam/multi-pool/"
      },
      {
        "number": 82,
        "category": "アーキテクチャ",
        "prompt": "社内の集計 Pod が Service 経由で同じノードのキャッシュだけを使う。Cilium の kube-proxy 代替環境で内部通信に指定する値はどれか。",
        "choices": [
          "internalTrafficPolicy を Cluster",
          "externalTrafficPolicy を Local",
          "sessionAffinity を ClientIP",
          "internalTrafficPolicy を Local"
        ],
        "correct": 3,
        "reasons": [
          "他のノードも候補になる。",
          "外部から入る通信に適用される。",
          "同じ接続先を選びやすくするが、同一ノードとは限らない。",
          "内部の要求を同一ノードのエンドポイントに限定する。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/kubernetes/kubeproxy-free/"
      },
      {
        "number": 83,
        "category": "アーキテクチャ",
        "prompt": "外部向け Service でバックエンドの増減時に、同じ通信を担当するサーバーの変更を抑えたい。Maglev の採用に伴い見積もるべき追加資源はどれか。",
        "choices": [
          "各ノードの検索テーブル用メモリ",
          "各 Pod 専用の外部 IP",
          "応答本文を保存するディスク",
          "Service ごとの専用ノード"
        ],
        "correct": 0,
        "reasons": [
          "Service ごとの対応表を保持するためランダム選択よりメモリを使う。",
          "選択方式の変更で各 Pod に外部 IP は必要にならない。",
          "対応表は応答をキャッシュしない。",
          "負荷分散アルゴリズムは専用ノードを要求しない。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/kubernetes/kubeproxy-free/"
      },
      {
        "number": 84,
        "category": "アーキテクチャ",
        "prompt": "別ノードに転送された NodePort の要求に対し、応答が入口ノードを経由する負荷を抑えたい。基盤は DSR に対応する。DSR の応答経路はどれか。",
        "choices": [
          "必ず入口ノードを経由して返す",
          "Operator が応答を中継する",
          "処理したバックエンド側からクライアントへ直接返す",
          "クライアントが別の Pod に結果を取りに行く"
        ],
        "correct": 2,
        "reasons": [
          "通常の SNAT で見られる復路だ。",
          "Operator はアプリの応答経路に入らない。",
          "復路で入口ノードに戻す必要がなくなる。",
          "応答経路の変更に追加の要求は不要だ。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/kubernetes/kubeproxy-free/"
      },
      {
        "number": 85,
        "category": "ネットワークポリシー",
        "prompt": "一つの送信元セレクター内で、環境が本番、担当が経理という二つの matchExpressions を指定した。対象になるのはどれか。",
        "choices": [
          "本番または経理のどちらか一方だけ",
          "経理なら環境を問わない",
          "本番かつ経理",
          "本番なら担当を問わない"
        ],
        "correct": 2,
        "reasons": [
          "一方だけでは条件が不足する。",
          "担当の条件は環境の条件を上書きしない。",
          "同じセレクター内の条件はすべて満たす必要がある。",
          "最初の条件に一致しても担当の判定は残る。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/kubernetes/"
      },
      {
        "number": 86,
        "category": "ネットワークポリシー",
        "prompt": "複数の名前空間にまたがる社内利用者を、管理者が名前空間に付けた部門ラベルでまとめて送信元にしたい。fromEndpoints で何を参照するか。",
        "choices": [
          "io.cilium.k8s.namespace.labels に続けて部門キーを指定",
          "Pod 自身の部門キーだけ",
          "名前空間名の完全一致だけ",
          "ノードの部門ラベルだけ"
        ],
        "correct": 0,
        "reasons": [
          "名前空間のラベルを送信元選択に利用できる。",
          "名前空間と Pod のラベルは別に管理される。",
          "部門が同じ別名の名前空間をまとめられない。",
          "同じノードにも異なる部門の Pod を配置できる。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/kubernetes/"
      },
      {
        "number": 87,
        "category": "ネットワークポリシー",
        "prompt": "許可済みの外部サービスの IP が変動する。Cilium の toFQDNs が通信先の IP を把握する情報源はどれか。",
        "choices": [
          "HTTP 応答のステータス",
          "送信元の ServiceAccount 名",
          "ノードの Pod CIDR",
          "対象 Pod の名前解決に対する DNS 応答"
        ],
        "correct": 3,
        "reasons": [
          "処理結果であり名前と IP の対応表ではない。",
          "利用者側の識別に使い、宛先の IP は示さない。",
          "クラスタ側で Pod に使う範囲だ。",
          "DNS プロキシが名前と応答中の IP の対応を取得する。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/layer3/"
      },
      {
        "number": 88,
        "category": "ネットワークポリシー",
        "prompt": "クラスタ全体で管理対象 Pod に共通の通信要件を適用したい。名前空間ごとに定義を複製せず、対象をラベルで絞れる Cilium のリソースはどれか。",
        "choices": [
          "CiliumNetworkPolicy",
          "CiliumClusterwideNetworkPolicy",
          "CiliumNodeConfig",
          "CiliumPodIPPool"
        ],
        "correct": 1,
        "reasons": [
          "適用対象はそのリソースの名前空間に属する。",
          "対象を名前空間をまたいで選択できる。",
          "ノード別のエージェント設定を扱う。",
          "Pod のアドレス範囲を管理する。"
        ],
        "reference": "https://docs.cilium.io/en/stable/security/policy/kubernetes/"
      },
      {
        "number": 89,
        "category": "サービスメッシュ",
        "prompt": "同じホストに Exact の /orders と Prefix の /orders があり、別々のサービスを指す。Cilium Ingress が /orders への要求で優先するのはどれか。",
        "choices": [
          "Prefix 側",
          "Exact 側",
          "作成日時が古い側",
          "両方へ一件ずつ複製"
        ],
        "correct": 1,
        "reasons": [
          "配下にも一致するが完全一致より優先度は低い。",
          "同じパスに一致した場合は完全一致が優先される。",
          "この場合はパスの種類で決まる。",
          "経路の優先順位は複製を指示しない。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/ingress/"
      },
      {
        "number": 90,
        "category": "サービスメッシュ",
        "prompt": "既存の Cilium Ingress をホストネットワークモードへ変更する計画だ。入口の公開方式について正しい見積もりはどれか。",
        "choices": [
          "両方式が必ず並行稼働する",
          "NodePort だけは必ず残る",
          "バックエンドの全 Pod がホストネットワークになる",
          "Ingress 用の LoadBalancer・NodePort 方式は自動で無効になる"
        ],
        "correct": 3,
        "reasons": [
          "同時に有効にはならない。",
          "NodePort も排他対象に含まれる。",
          "入口のリスナーの変更はアプリの Pod 設定を変えない。",
          "ホストネットワーク方式とこの Service 方式は排他的だ。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/ingress/"
      },
      {
        "number": 91,
        "category": "サービスメッシュ",
        "prompt": "LB IPAM で管理する特定の IP を Cilium Gateway に希望する。Gateway の spec.addresses でサポートされる型はどれか。",
        "choices": [
          "IPAddress",
          "Hostname",
          "ServiceAccount",
          "PodCIDR"
        ],
        "correct": 0,
        "reasons": [
          "LB IPAM と連携して IP アドレスを指定する。",
          "この機能ではホスト名による指定に対応しない。",
          "ワークロードの身元を示す。",
          "Pod に使うアドレス範囲で、Gateway の希望 IP の型ではない。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/servicemesh/gateway-api/gateway-api/"
      },
      {
        "number": 92,
        "category": "ネットワークの可観測性",
        "prompt": "監視項目を月ごとに調整する。Cilium Agent の再起動なしで Hubble のメトリクス定義を変更したい。導入時に選ぶ方式はどれか。",
        "choices": [
          "静的メトリクスエクスポーター",
          "Hubble UI の表示フィルター",
          "動的メトリクスエクスポーター",
          "Prometheus の取得間隔の短縮"
        ],
        "correct": 2,
        "reasons": [
          "起動時の固定構成を使う。",
          "表示対象を絞っても収集する指標の定義は変わらない。",
          "定義の変更を稼働中に反映できる。",
          "取得頻度と出力項目は別の設定だ。"
        ],
        "reference": "https://docs.cilium.io/en/stable/observability/metrics/"
      },
      {
        "number": 93,
        "category": "ネットワークの可観測性",
        "prompt": "通信件数のダッシュボードで、同じサービスへの送信と受信を方向別に集計したい。Hubble の labelsContext に加える項目はどれか。",
        "choices": [
          "traffic_direction",
          "source_namespace",
          "destination_workload",
          "source_ip"
        ],
        "correct": 0,
        "reasons": [
          "通信方向を時系列の区分に使える。",
          "送信元の所属を示す。",
          "宛先のワークロードを示す。",
          "送信元アドレスを示す。同じ送信元でも観測方向は異なり得る。"
        ],
        "reference": "https://docs.cilium.io/en/stable/observability/metrics/"
      },
      {
        "number": 94,
        "category": "インストールと構成",
        "prompt": "隣のマイナー版へ移行する前に、現在の系列に未適用のパッチがある。切り戻しも考慮した公式推奨の準備はどれか。",
        "choices": [
          "現在の系列の初版に戻す",
          "移行先の初版だけを選び現行版は確認しない",
          "チャートの取得だけで更新済みとみなす",
          "現在の系列で最新パッチにそろえる"
        ],
        "correct": 3,
        "reasons": [
          "その後の修正が失われる。",
          "現行系列の更新を先に行う推奨を満たさない。",
          "取得だけでは稼働版は変わらない。",
          "現行系列を最新にしてから次の系列へ進むことが推奨される。"
        ],
        "reference": "https://docs.cilium.io/en/stable/operations/upgrade/"
      },
      {
        "number": 95,
        "category": "インストールと構成",
        "prompt": "新しいマイナー版の機能を使い始めた後に旧版へ戻す計画を立てる。旧版との互換性を判断するためにまず読む資料はどれか。",
        "choices": [
          "Pod の直近の CPU 使用率",
          "ロードバランサーの料金表",
          "対象バージョン固有の注意事項",
          "現在のリリース番号だけ"
        ],
        "correct": 2,
        "reasons": [
          "負荷の記録から機能の互換性は分からない。",
          "費用の資料は旧版の対応機能を示さない。",
          "新機能を使った場合に必要な切り戻し準備を確認できる。",
          "版を特定できても機能ごとの注意点が不足する。"
        ],
        "reference": "https://docs.cilium.io/en/stable/operations/upgrade/"
      },
      {
        "number": 96,
        "category": "クラスタメッシュ",
        "prompt": "独立した認証局を使う二拠点を Cluster Mesh で接続する。それぞれの認証局を維持しつつ相互の証明書を検証するには何を準備するか。",
        "choices": [
          "両拠点で同じクラスタ ID",
          "各側で信頼する認証局を含む CA バンドル",
          "共通の Pod 用アドレス帯",
          "同名の業務 Service"
        ],
        "correct": 1,
        "reasons": [
          "識別子は異なる値が必要で、証明書の信頼も確立しない。",
          "相手の証明書を発行した認証局を双方が信頼できるようにする。",
          "アドレス設計は証明書検証の根拠にならない。",
          "名前の一致は相互の認証局への信頼を意味しない。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/clustermesh/setup/index.html"
      },
      {
        "number": 97,
        "category": "クラスタメッシュ",
        "prompt": "Cluster Mesh の制御プレーンを NodePort で公開する。ノードを頻繁に入れ替える基盤で、接続先の保守上の懸念はどれか。",
        "choices": [
          "登録済みノードの IP が全て変わると接続情報の更新が必要になり得る",
          "業務用 Pod が一つ移動するたびにクラスタ ID が変わる",
          "全 Service が自動で拠点間共有になる",
          "ノード交代のたびに認証局が必ず変わる"
        ],
        "correct": 0,
        "reasons": [
          "NodePort 方式は安定したノード IP を前提にする。",
          "クラスタ ID は Pod の配置に依存しない。",
          "共有の指定は制御プレーンの公開方式と別だ。",
          "ノード IP と認証局の更新は別に管理される。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/clustermesh/setup/index.html"
      },
      {
        "number": 98,
        "category": "eBPF",
        "prompt": "eBPF の設計図でヘルパー関数の処理結果を示す矢印を描く。呼び出し規約で戻り値を受け取るレジスターはどれか。",
        "choices": [
          "r1",
          "r6",
          "r10",
          "r0"
        ],
        "correct": 3,
        "reasons": [
          "第1引数に使う。",
          "呼び出しをまたいで値を保持する側だ。",
          "スタックのフレームポインターだ。",
          "ヘルパーの戻り値に使う。"
        ],
        "reference": "https://docs.cilium.io/en/stable/reference-guides/bpf/architecture/"
      },
      {
        "number": 99,
        "category": "eBPF",
        "prompt": "eBPF の共通処理を呼び出した後、元の処理の続きに戻る構造を表したい。どの仕組みが合うか。",
        "choices": [
          "成功したテールコール",
          "BPF 間の通常の関数呼び出し",
          "マップのピン留め",
          "JIT コンパイル"
        ],
        "correct": 1,
        "reasons": [
          "次のプログラムに処理を渡し、元には戻らない。",
          "サブプログラムから呼び出し元に戻れる。",
          "オブジェクトの参照を維持する仕組みだ。",
          "実行形式の変換であり呼び出し関係を定めない。"
        ],
        "reference": "https://docs.cilium.io/en/stable/reference-guides/bpf/architecture/"
      },
      {
        "number": 100,
        "category": "BGPと外部ネットワーク",
        "prompt": "同じ経路を社内の iBGP と社外の eBGP に広告する。Cilium の LocalPreference 属性が有効なのはどちらか。",
        "choices": [
          "eBGP のみ",
          "双方で同じ値が伝わる",
          "iBGP のみ",
          "どちらにも適用されない"
        ],
        "correct": 2,
        "reasons": [
          "外部ピアへの広告ではこの指定は無視される。",
          "AS をまたいで同じ値を伝える属性ではない。",
          "同一 AS 内で経路の優先度を伝える属性だ。",
          "内部ピアへの広告には利用できる。"
        ],
        "reference": "https://docs.cilium.io/en/stable/network/bgp-control-plane/bgp-control-plane-configuration/"
      }
    ]
  }
};
