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
      }
    ]
  }
};
