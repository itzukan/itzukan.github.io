window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "トラフィック管理",
        "prompt": "社内の予約サービスで旧版と新版を同じ台数ずつ用意した。両版のサブセットは定義済みで、台数を変えずに HTTP リクエストの約1割だけを新版で処理し、その応答を利用者に返したい。Istio でどの設定を選ぶか。",
        "choices": [
          "新版へのミラーリングを10%にする",
          "VirtualService で旧版と新版への経路の重みを90対10にする",
          "両版への経路の重みを50対50にする",
          "新版だけ応答のタイムアウトを短くする"
        ],
        "correct": 1,
        "reasons": [
          "ミラー先の応答は利用者に返らない。",
          "重み付きルーティングなら台数とは独立に振り分けの割合を指定できる。少数の要求で厳密に1割になる保証はない。",
          "均等配分では新版が約半数を処理する。",
          "待ち時間の上限では経路の割合を指定できない。"
        ],
        "reference": "https://istio.io/latest/docs/tasks/traffic-management/traffic-shifting/"
      },
      {
        "number": 2,
        "category": "Istio の基礎",
        "prompt": "注文サービスの通信経路を変更した。サイドカー構成で、宣言された経路を Envoy 用の設定に変換して配布するのはどれか。",
        "choices": [
          "アプリのコンテナ",
          "Prometheus",
          "Kubernetes のスケジューラー",
          "Istiod"
        ],
        "correct": 3,
        "reasons": [
          "注文処理を担当し、メッシュ全体の設定は配布しない。",
          "時系列の指標を収集する。",
          "Pod の配置先を決める。",
          "制御プレーンで経路の定義を各プロキシが使う設定に変換する。"
        ],
        "reference": "https://istio.io/latest/docs/ops/deployment/architecture/"
      },
      {
        "number": 3,
        "category": "Istio の基礎",
        "prompt": "サイドカー方式の構成図に、業務 Pod で実際の HTTP 通信を中継し、配布された経路ルールを適用する部品を描きたい。何を描くか。",
        "choices": [
          "Envoy プロキシ",
          "Istiod",
          "認証局",
          "トレースの保存先"
        ],
        "correct": 0,
        "reasons": [
          "データプレーンで要求を処理する。",
          "設定を配布する制御プレーンだ。",
          "証明書を発行する。",
          "観測した処理の記録を蓄積する。"
        ],
        "reference": "https://istio.io/latest/docs/ops/deployment/architecture/"
      },
      {
        "number": 4,
        "category": "Istio の基礎",
        "prompt": "アプリごとにサイドカーを追加せず、ノード上の共有プロキシを使う方式を検討している。該当する Istio のデータプレーンはどれか。",
        "choices": [
          "サイドカーモード",
          "リクエストのミラーリング",
          "アンビエントモード",
          "重み付きルーティング"
        ],
        "correct": 2,
        "reasons": [
          "アプリの Pod にプロキシを置く。",
          "要求のコピーを送る機能だ。",
          "ノード単位の ztunnel を使って通信を扱う。",
          "宛先の割合を決める機能だ。"
        ],
        "reference": "https://istio.io/latest/docs/ambient/overview/"
      },
      {
        "number": 5,
        "category": "Istio の基礎",
        "prompt": "稼働中の Pod がある名前空間でサイドカーの自動注入を有効にした。注入対象の既存 Pod にも反映させる計画として適切なのはどれか。",
        "choices": [
          "ラベル反映後に既存 Pod への追加を待つ",
          "Service のみを再作成する",
          "可用性を保ちながら Pod を順次作り直す",
          "Pod 内のアプリプロセスだけを再起動する"
        ],
        "correct": 2,
        "reasons": [
          "作成済みの Pod に後から自動追加されない。",
          "Pod の作成処理は発生しない。",
          "自動注入は新しい Pod が作成されるときに行われる。",
          "同じ Pod のままでは注入の機会がない。"
        ],
        "reference": "https://istio.io/latest/docs/setup/additional-setup/sidecar-injection/"
      },
      {
        "number": 6,
        "category": "Istio の基礎",
        "prompt": "検証用の名前空間で自動注入を有効にした。個別の上書きがない新規 Pod に実際にサイドカーが入ったことを直接示す情報はどれか。",
        "choices": [
          "稼働する Pod のコンテナ一覧に istio-proxy がある",
          "名前空間に注入用ラベルがある",
          "Service にポートが二つある",
          "Deployment の元の定義にアプリだけがある"
        ],
        "correct": 0,
        "reasons": [
          "作成された Pod にプロキシが含まれることを確認できる。",
          "設定の意図を示すが、個別の注入結果までは示さない。",
          "ポート数とコンテナ構成は別だ。",
          "自動注入は Pod の作成時なので元の定義だけでは判断できない。"
        ],
        "reference": "https://istio.io/latest/docs/setup/additional-setup/sidecar-injection/"
      },
      {
        "number": 7,
        "category": "トラフィック管理",
        "prompt": "一つの VirtualService で、全 HTTP 要求に一致する旧版向けルールが先頭にあり、試用部門のヘッダーに一致する新版向けルールが次にある。試用部門だけを新版に送るにはどうするか。",
        "choices": [
          "現在の順序を保つ",
          "新版の Pod 数を増やす",
          "旧版の応答待ち時間を短くする",
          "試用部門のルールを先頭に移す"
        ],
        "correct": 3,
        "reasons": [
          "全件に一致する先頭のルールが選ばれる。",
          "経路の一致順は変わらない。",
          "時間制限は部門の判定に使われない。",
          "最初に一致したルールが使われるため、限定条件を先に置く。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/virtual-service/"
      },
      {
        "number": 8,
        "category": "トラフィック管理",
        "prompt": "社内の在庫照会で行き先のサービスは決まった。そのサービスの複数のインスタンスから接続先を選ぶ負荷分散方式を定義したい。どれを使うか。",
        "choices": [
          "VirtualService の URI 書き換え",
          "DestinationRule の loadBalancer",
          "PeerAuthentication のモード",
          "アクセスログの出力形式"
        ],
        "correct": 1,
        "reasons": [
          "要求のパスを変える設定だ。",
          "経路決定後の宛先に負荷分散方式を設定する。",
          "受信時の相互 TLS 要件を決める。",
          "要求の記録方法を変える。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/destination-rule/"
      },
      {
        "number": 9,
        "category": "トラフィック管理",
        "prompt": "副作用のない社内検索で、新版にも同じ検索要求のコピーを送り、利用者には常に旧版の応答を返したい。どの機能を選ぶか。",
        "choices": [
          "新旧への均等な振り分け",
          "トラフィックミラーリング",
          "新版へのリダイレクト",
          "旧版への再試行"
        ],
        "correct": 1,
        "reasons": [
          "利用者にも新版の応答が返り得る。",
          "複製先の応答は破棄され、元の宛先の応答が使われる。",
          "クライアントの宛先が変わる。",
          "失敗時などに旧版へ再送するだけで新版にコピーされない。"
        ],
        "reference": "https://istio.io/latest/docs/tasks/traffic-management/mirroring/"
      },
      {
        "number": 10,
        "category": "セキュリティ",
        "prompt": "社内決済サービスのサイドカーで、受信接続にはクライアント証明書を伴う相互 TLS を必須にしたい。PeerAuthentication で選ぶモードはどれか。",
        "choices": [
          "PERMISSIVE",
          "DISABLE",
          "UNSET",
          "STRICT"
        ],
        "correct": 3,
        "reasons": [
          "平文と相互 TLS の両方を受け付ける。",
          "この設定では相互 TLS を使わない。",
          "上位設定を継承するため単独では必須と明示できない。",
          "相互 TLS による接続を必須とする。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/peer_authentication/"
      },
      {
        "number": 11,
        "category": "セキュリティ",
        "prompt": "社内の帳票 API は相互 TLS で呼び出し元を識別済みだ。指定したサービスアカウントにだけ特定の HTTP パスの GET を認めたい。権限を定義するリソースはどれか。",
        "choices": [
          "AuthorizationPolicy",
          "PeerAuthentication",
          "DestinationRule",
          "VirtualService"
        ],
        "correct": 0,
        "reasons": [
          "送信元の身元と操作条件を組み合わせて許可を定義できる。",
          "接続相手の認証方式を定義する。",
          "宛先への接続方法を定義する。",
          "要求の配送先を決める。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/authorization-policy/"
      },
      {
        "number": 12,
        "category": "セキュリティ",
        "prompt": "社員向け API に提示された JWT の発行者と署名を検証する。信頼する発行者と公開鍵の取得先を定義するのはどれか。",
        "choices": [
          "PeerAuthentication",
          "ServiceEntry",
          "RequestAuthentication",
          "Gateway のポート設定"
        ],
        "correct": 2,
        "reasons": [
          "接続するワークロード間の認証を扱う。",
          "メッシュのサービス登録を扱う。",
          "JWT の検証ルールを定義する。提示を必須にするには認可の条件も必要だ。",
          "受け付ける通信の入口を定義する。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/request_authentication/"
      },
      {
        "number": 13,
        "category": "セキュリティ",
        "prompt": "新しい認可条件に一致する要求を、現在の許可・拒否の判定を変えずに監査対象として印付けしたい。監査用プラグインは設定済みだ。どのアクションが合うか。",
        "choices": [
          "AUDIT",
          "DENY",
          "ALLOW",
          "CUSTOM"
        ],
        "correct": 0,
        "reasons": [
          "監査対象を指定し、許可・拒否の結果には影響しない。",
          "一致する要求を拒否する。",
          "要求を許可する判定に関与する。",
          "外部の認可処理に判断を委ねる。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/authorization-policy/"
      },
      {
        "number": 14,
        "category": "可観測性",
        "prompt": "通販サイトのサービスごとに、時間帯別の要求数とエラー率を継続的にグラフ化したい。集計に直接使いやすいデータはどれか。",
        "choices": [
          "サンプリングした一件のトレース",
          "証明書の有効期限",
          "サービスの登録一覧",
          "応答コード別のリクエスト数メトリクス"
        ],
        "correct": 3,
        "reasons": [
          "一件の処理経路から全体の件数は分からない。",
          "更新時期を示す情報だ。",
          "通信可能な宛先を示すが実績件数は含まない。",
          "区間ごとの増分から総数とエラーの割合を算出できる。"
        ],
        "reference": "https://istio.io/latest/docs/concepts/observability/"
      },
      {
        "number": 15,
        "category": "可観測性",
        "prompt": "ある注文だけ処理に時間がかかった。注文、在庫、配送の呼び出しの親子関係と各処理の所要時間を一件単位で追いたい。どれを見るか。",
        "choices": [
          "全体の一日平均応答時間",
          "各 Pod のメモリ使用量",
          "分散トレース",
          "経路の設定一覧"
        ],
        "correct": 2,
        "reasons": [
          "個別の呼び出し関係が失われる。",
          "消費量は分かるが要求の親子関係は分からない。",
          "関連するスパンをつなぎ、どの呼び出しに時間がかかったかを追える。",
          "設計上の経路であり、一件の実測時間は含まない。"
        ],
        "reference": "https://istio.io/latest/docs/concepts/observability/"
      },
      {
        "number": 16,
        "category": "可観測性",
        "prompt": "問い合わせ時刻の HTTP 要求ごとにパスと応答コードを照合したい。必要な項目を記録する設定で、プロキシが残すどの記録を使うか。",
        "choices": [
          "所要時間のヒストグラム",
          "アクセスログ",
          "成功率の折れ線グラフ",
          "Pod のイベント履歴"
        ],
        "correct": 1,
        "reasons": [
          "時間の分布に集約される。",
          "個々の要求に対応する記録を時刻で絞れる。",
          "個々の要求のパスまでは分からない。",
          "作成などの出来事が中心で、各要求の記録ではない。"
        ],
        "reference": "https://istio.io/latest/docs/concepts/observability/"
      },
      {
        "number": 17,
        "category": "可観測性",
        "prompt": "中継アプリの前後でトレースが別々に見える。プロキシはスパンを送信できている。アプリが下流へ HTTP 要求を作る際に確認すべき点はどれか。",
        "choices": [
          "受信したトレース用ヘッダーを下流へ引き継ぐ",
          "毎回別のトレース ID を発行する",
          "すべてのサービス名を統一する",
          "メトリクスの収集間隔を短くする"
        ],
        "correct": 0,
        "reasons": [
          "同じ処理の前後を関連付ける情報が伝わる。",
          "前の処理と別の記録になる。",
          "名前だけでは一件ごとの関係を復元できない。",
          "スパンの関連付けには影響しない。"
        ],
        "reference": "https://istio.io/latest/docs/tasks/observability/distributed-tracing/overview/"
      },
      {
        "number": 18,
        "category": "Istio の応用",
        "prompt": "大規模なサイドカー環境で、各プロキシに配布される不要なサービス設定を減らしたい。依存先の名前空間が分かっている場合に適した設定はどれか。",
        "choices": [
          "アクセスログの項目を減らす",
          "トレースの採取率を下げる",
          "接続のタイムアウトを短くする",
          "Sidecar の egress.hosts で取り込む宛先を限定する"
        ],
        "correct": 3,
        "reasons": [
          "ログの量は減るが配布されるサービス設定は変わらない。",
          "観測データ量を調整する設定だ。",
          "接続待ち時間と設定の配布範囲は別だ。",
          "プロキシが扱うサービス設定の範囲を絞れる。アクセス認可は別に設計する。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/sidecar/"
      },
      {
        "number": 19,
        "category": "Istio の応用",
        "prompt": "社内 API の複数の接続先のうち、繰り返しエラーを返す個体を一時的に負荷分散の候補から外したい。DestinationRule でどれを検討するか。",
        "choices": [
          "接続プールの最大接続数だけ",
          "outlierDetection",
          "サブセットの名前変更だけ",
          "TLS の証明書指定だけ"
        ],
        "correct": 1,
        "reasons": [
          "接続数を制限するが、エラー履歴で個体を選別しない。",
          "異常の続く個体を検出して一時的に候補から外せる。",
          "分類名は稼働状態を判定しない。",
          "通信相手の検証に用い、エラーの集計は行わない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/destination-rule/"
      },
      {
        "number": 20,
        "category": "Istio の応用",
        "prompt": "リリース前に、ローカルにそろえた Istio の設定ファイル同士で参照先が欠けていないか、クラスタに接続せず静的に点検したい。どれが適切か。",
        "choices": [
          "実行中プロキシのアクセスログ集計",
          "本番サービスの応答時間の比較",
          "istioctl analyze のローカルファイル解析",
          "証明書の期限確認だけ"
        ],
        "correct": 2,
        "reasons": [
          "稼働後の通信記録が必要になる。",
          "未反映のファイルの整合性は分からない。",
          "クラスタを使わず、用意した設定間の不整合を調べられる。",
          "サービスの参照関係は検査できない。"
        ],
        "reference": "https://istio.io/latest/docs/ops/diagnostic-tools/istioctl-analyze/"
      },
      {
        "number": 21,
        "category": "Istio の応用",
        "prompt": "同じ名前空間で二つのチームが、それぞれ workloadSelector のない Sidecar を既定設定として提案した。適用前のレビューでどの対応を勧めるか。",
        "choices": [
          "名前順で先になる方に重要な設定を置く",
          "二つを順に作成し、後の定義で上書きする",
          "共通の既定設定を一つの Sidecar に統合する",
          "異なるリソース名なら二つとも自動で結合されると考える"
        ],
        "correct": 2,
        "reasons": [
          "名前順に優先される規則はない。",
          "作成順での上書きは保証されない。",
          "セレクターを持たない Sidecar は名前空間内に一つだけ置く。複数ある場合の動作は未定義だ。",
          "別名でも対象範囲は重なり、自動結合は保証されない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/sidecar/"
      },
      {
        "number": 22,
        "category": "Istio の基礎",
        "prompt": "新しい Kubernetes クラスタに公式 Helm チャートで Istio を導入する。制御プレーンの導入前に、クラスタ全体で使うカスタムリソース定義を用意するのはどれか。",
        "choices": [
          "ゲートウェイ用チャート",
          "Istio の base チャート",
          "業務アプリの Service",
          "監視用ダッシュボード"
        ],
        "correct": 1,
        "reasons": [
          "境界で通信を扱うプロキシを配置する。",
          "制御プレーンが必要とする CRD を先に登録する。",
          "アプリの接続先を定義する。",
          "稼働状況を表示するために使う。"
        ],
        "reference": "https://istio.io/latest/docs/setup/install/helm/"
      },
      {
        "number": 23,
        "category": "Istio の基礎",
        "prompt": "グループ会社の住所照会 API は Kubernetes の自動検出対象外だ。Istio 内部のサービス登録簿にこの宛先を追加するリソースはどれか。",
        "choices": [
          "DestinationRule",
          "AuthorizationPolicy",
          "Telemetry",
          "ServiceEntry"
        ],
        "correct": 3,
        "reasons": [
          "登録された宛先への接続方針を設定する。",
          "通信を認める条件を指定する。",
          "観測データの生成を調整する。",
          "自動検出されないサービスのホストやポートを登録できる。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/service-entry/"
      },
      {
        "number": 24,
        "category": "Istio の基礎",
        "prompt": "社内サイトの入口で、待ち受けるポート、プロトコル、対象ホストを定義する。Istio の networking.istio.io で境界のリスナーを表すものはどれか。",
        "choices": [
          "Gateway",
          "VirtualService",
          "DestinationRule",
          "ServiceAccount"
        ],
        "correct": 0,
        "reasons": [
          "メッシュの境界で受け付ける接続の条件を記述する。",
          "受け付けた要求の経路を定義する。",
          "宛先への接続や負荷分散を定義する。",
          "処理を実行する主体の識別に使う。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/gateway/"
      },
      {
        "number": 25,
        "category": "Istio の基礎",
        "prompt": "運用担当者は、どのサイドカーが制御プレーンと設定を同期できているか、まず全体を一覧で把握したい。istioctl のどの機能が合うか。",
        "choices": [
          "proxy-status",
          "proxy-config routes",
          "analyze のローカル解析",
          "version"
        ],
        "correct": 0,
        "reasons": [
          "プロキシごとの同期状態を一覧で比較できる。",
          "特定のプロキシに入った経路の詳細を調べる。",
          "ファイルの整合性を検査するが、実際の配布状況は見えない。",
          "バージョン情報だけでは設定の同期状態は分からない。"
        ],
        "reference": "https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/"
      },
      {
        "number": 26,
        "category": "Istio の基礎",
        "prompt": "アンビエントモードの構成図で、ztunnel がノード間の保護された通信に使う HTTP CONNECT ベースのトンネルに付ける名前はどれか。",
        "choices": [
          "JWT",
          "PromQL",
          "CRD",
          "HBONE"
        ],
        "correct": 3,
        "reasons": [
          "認証情報などを表すトークン形式だ。",
          "メトリクスを問い合わせる言語だ。",
          "Kubernetes のリソース型を拡張する定義だ。",
          "アンビエントの保護された通信を運ぶトンネル方式だ。"
        ],
        "reference": "https://istio.io/latest/docs/ambient/overview/"
      },
      {
        "number": 27,
        "category": "トラフィック管理",
        "prompt": "名前空間 shop の VirtualService に短いホスト名 stock を記載した。実際に意図するのは warehouse 名前空間の stock だ。標準のクラスタドメインで明示すべき名前はどれか。",
        "choices": [
          "stock.shop.svc.cluster.local",
          "stock",
          "stock.warehouse.svc.cluster.local",
          "warehouse.stock.svc.cluster.local"
        ],
        "correct": 2,
        "reasons": [
          "shop の同名サービスを指す。",
          "短い名前は VirtualService の名前空間を基準に解釈される。",
          "サービス名と所属する名前空間を明示できる。",
          "サービス名と名前空間の順が逆だ。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/virtual-service/"
      },
      {
        "number": 28,
        "category": "トラフィック管理",
        "prompt": "VirtualService の gateways に入口の Gateway 名だけを列挙した。同じルールをメッシュ内のサイドカーにも適用したい。個別の match による上書きはない。何を追加するか。",
        "choices": [
          "名前空間名 default",
          "予約語 mesh",
          "宛先の Pod 名",
          "サブセット名 v2"
        ],
        "correct": 1,
        "reasons": [
          "その名前の Gateway を指し、サイドカー全体を表さない。",
          "既存の Gateway 名と併記するとサイドカーも対象にできる。",
          "gateways は宛先 Pod を並べる欄ではない。",
          "宛先の分類名では適用元を指定できない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/virtual-service/"
      },
      {
        "number": 29,
        "category": "トラフィック管理",
        "prompt": "DestinationRule の premium サブセットだけに独自の負荷分散方式を設定した。経路はサービス名だけを指定している。対象の要求でこの方式を使うために必要な変更はどれか。",
        "choices": [
          "premium を定義の先頭に移す",
          "Service の表示名に premium を含める",
          "サブセットの Pod 数を増やす",
          "経路の宛先に premium サブセットを明示する"
        ],
        "correct": 3,
        "reasons": [
          "記載順だけでは宛先に選ばれない。",
          "名前に文字列を含めてもサブセットの指定にはならない。",
          "台数は経路の宛先指定を変えない。",
          "サブセット固有の方針は、そのサブセットへ明示的に送る経路で有効になる。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/destination-rule/"
      },
      {
        "category": "トラフィック管理",
        "prompt": "社内の新しい注文 API は /v2/orders で待ち受ける。利用者のアドレスは /orders のまま、プロキシから送るパスだけ変えたい。VirtualService のどの指定が適切か。",
        "choices": [
          "redirect",
          "timeout",
          "rewrite",
          "retries"
        ],
        "correct": 2,
        "reasons": [
          "別の宛先へ移るようクライアントに応答する。",
          "応答を待つ時間の上限を定める。",
          "転送前に URI を書き換えるため利用者による再要求は不要だ。",
          "再試行の条件や回数を定める。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/virtual-service/",
        "number": 30
      },
      {
        "number": 31,
        "category": "セキュリティ",
        "prompt": "Service のポート 443 が Pod の待受ポート 8443 に対応する。ワークロードを選択した PeerAuthentication で、この待受に厳格な相互 TLS を指定する。portLevelMtls のキーはどれか。",
        "choices": [
          "8443",
          "443",
          "Service の名前",
          "クライアントの一時ポート"
        ],
        "correct": 0,
        "reasons": [
          "ワークロード側のポート番号を使う。",
          "Service が利用者に公開するポートだ。",
          "キーには数値のポートが必要だ。",
          "送信元の番号は対象の待受を識別しない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/peer_authentication/"
      },
      {
        "number": 32,
        "category": "セキュリティ",
        "prompt": "社内 API の認可レビューで、ある要求が ALLOW と DENY の両方の条件に一致した。他に認可ルールがないとき、Istio の判定はどうなるか。",
        "choices": [
          "必ず許可される",
          "拒否される",
          "最後に作成した方が勝つ",
          "条件数の多い方が勝つ"
        ],
        "correct": 1,
        "reasons": [
          "ALLOW への一致だけでは拒否を打ち消せない。",
          "一致する DENY が ALLOW より優先される。",
          "作成時刻で優先順位は決まらない。",
          "条件の数でアクションの順序は変わらない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/authorization-policy/"
      },
      {
        "number": 33,
        "category": "セキュリティ",
        "prompt": "社内の明細 API で提示された JWT の検証は設定済みだ。認証済みの利用者だけにアクセスを限定するため、設計レビューでさらに確認する点はどれか。",
        "choices": [
          "応答時間を短く設定したか",
          "アクセスログを全件保存するか",
          "認可条件で検証済みのリクエスト主体を必須にしているか",
          "接続先を均等に選ぶか"
        ],
        "correct": 2,
        "reasons": [
          "待ち時間の上限は本人確認の条件にならない。",
          "記録するだけではアクセスを限定できない。",
          "RequestAuthentication 単独では資格情報の提示まで必須にならない。",
          "負荷分散は利用者の認可と別の判断だ。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/request_authentication/"
      },
      {
        "number": 34,
        "category": "セキュリティ",
        "prompt": "経理 API のワークロードには ALLOW ポリシーが一つ適用され、経理担当の呼び出しだけに一致する。他に認可ポリシーはない。条件に一致しない要求の扱いはどれか。",
        "choices": [
          "DENY がないので許可される",
          "監査対象として必ず通る",
          "別のバックエンドに転送される",
          "拒否される"
        ],
        "correct": 3,
        "reasons": [
          "ALLOW が適用されている場合は許可条件への一致も必要だ。",
          "ALLOW は監査専用のアクションではない。",
          "認可の不一致は宛先変更の指示ではない。",
          "適用される ALLOW が存在し、どの許可条件にも一致しないためだ。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/authorization-policy/"
      },
      {
        "number": 35,
        "category": "可観測性",
        "prompt": "社内検索の平均値では分からない遅い応答を調べたい。応答時間の95パーセンタイルを推定する元になる Istio 標準の分布はどれか。",
        "choices": [
          "istio_request_bytes",
          "istio_response_bytes",
          "istio_requests_total",
          "istio_request_duration_milliseconds"
        ],
        "correct": 3,
        "reasons": [
          "要求本文の大きさを測る。",
          "応答本文の大きさを測る。",
          "要求件数だけでは時間のばらつきは分からない。",
          "要求の処理時間をミリ秒で集計する。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/metrics/"
      },
      {
        "number": 36,
        "category": "可観測性",
        "prompt": "送信側と受信側の両プロキシが同じ HTTP 通信を記録している。受信サービス側で観測した件数だけを集計する reporter の値はどれか。",
        "choices": [
          "destination",
          "source",
          "両方を足す",
          "reporter を区別せず合計する"
        ],
        "correct": 0,
        "reasons": [
          "サーバー側プロキシからの報告を示す。",
          "クライアント側やゲートウェイからの報告を示す。",
          "同じ通信の両側の記録が重複し得る。",
          "集計前に受信側へ限定できていない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/metrics/"
      },
      {
        "number": 37,
        "category": "可観測性",
        "prompt": "TCP の常時接続を使う社内システムで再接続が増えた疑いがある。直近10分に新しく開いた接続の数を調べるにはどれを見るか。",
        "choices": [
          "同じカウンターの現在値だけ",
          "istio_tcp_connections_opened_total の10分間の増分",
          "受信バイト数の増分",
          "HTTP 要求数の増分"
        ],
        "correct": 1,
        "reasons": [
          "集計開始からの累計で、直近10分に限定できない。",
          "接続が開くたびに増えるカウンターの区間増分を使う。",
          "一つの接続でも大量のデータを受信できる。",
          "要求数と新規 TCP 接続数は一対一とは限らない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/metrics/"
      },
      {
        "number": 38,
        "category": "可観測性",
        "prompt": "上流から採取の判断を受け取らない新規トレースについて、Telemetry のランダムサンプリングでおよそ10%を採取したい。randomSamplingPercentage に指定する数値はどれか。",
        "choices": [
          "0.1",
          "1",
          "10",
          "100"
        ],
        "correct": 2,
        "reasons": [
          "百分率で 0.1% を表す。",
          "1% の設定になる。",
          "百分率なので 10 が約10%を表す。",
          "全件を採取する割合になる。"
        ],
        "reference": "https://istio.io/latest/docs/tasks/observability/distributed-tracing/sampling/"
      },
      {
        "number": 39,
        "category": "Istio の応用",
        "prompt": "アンビエントモードの社内 API で、接続単位の保護に加えて HTTP メソッド別の認可を行いたい。宛先サービスに必要な構成はどれか。",
        "choices": [
          "ztunnel に加え、対象サービスに waypoint を適用する",
          "ztunnel のみを使う",
          "監視用の可視化画面を追加する",
          "サービスのレプリカ数を増やす"
        ],
        "correct": 0,
        "reasons": [
          "waypoint が HTTP の内容を解釈する L7 処理を担当する。",
          "L4 の処理だけでは HTTP メソッドを区別できない。",
          "表示機能は要求を認可するプロキシではない。",
          "処理台数を変えても L7 の機能は加わらない。"
        ],
        "reference": "https://istio.io/latest/docs/ambient/overview/"
      },
      {
        "number": 40,
        "category": "Istio の応用",
        "prompt": "Telemetry の同じ設定項目に、メッシュ共通値、名前空間の既定値、対象ワークロード固有の値が明示されている。競合のない階層で最も優先されるのはどれか。",
        "choices": [
          "名前空間の既定値",
          "対象ワークロード固有の値",
          "ルート名前空間の共通値",
          "最も新しく作成された値"
        ],
        "correct": 1,
        "reasons": [
          "より具体的なワークロード設定があるため最優先ではない。",
          "対象を明示した設定が名前空間やルートの既定値より優先される。",
          "全体の既定値は最も広い範囲を扱う。",
          "階層の優先順位は作成日時で決まらない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/telemetry/"
      },
      {
        "number": 41,
        "category": "可観測性",
        "prompt": "社内の配送追跡システムは、一回の gRPC 呼び出しに対してサーバーから複数の位置情報をストリームで返す。サーバーが送ったメッセージ数を追う Istio の標準指標はどれか。",
        "choices": [
          "istio_response_messages_total",
          "istio_requests_total",
          "istio_request_messages_total",
          "istio_tcp_connections_opened_total"
        ],
        "correct": 0,
        "reasons": [
          "サーバーが送信した gRPC メッセージごとに増える。",
          "呼び出しの件数とストリーム内のメッセージ数は一致しない。",
          "クライアントから送信されたメッセージを数える。",
          "接続の開始を数える。同じ接続で複数のメッセージを送れる。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/metrics/"
      },
      {
        "number": 42,
        "category": "Istio の基礎",
        "prompt": "制御プレーンを先に導入し、入口のゲートウェイは別途構成する。istioctl で制御プレーンのコンポーネントだけを導入するための組み込みプロファイルはどれか。",
        "choices": [
          "demo",
          "minimal",
          "empty",
          "ambient"
        ],
        "correct": 1,
        "reasons": [
          "機能の実演向けでゲートウェイも含む。",
          "制御プレーンだけを先に用意できる。",
          "コンポーネントを選択しない状態から始める。",
          "アンビエント方式のデータプレーンも対象だ。"
        ],
        "reference": "https://istio.io/latest/docs/setup/additional-setup/config-profiles/"
      },
      {
        "number": 43,
        "category": "Istio の基礎",
        "prompt": "社内研修で Bookinfo を動かし、少ないリソースで Istio の機能を実演したい。公式がこの用途に用意するプロファイルはどれか。",
        "choices": [
          "remote",
          "empty",
          "demo",
          "preview"
        ],
        "correct": 2,
        "reasons": [
          "別クラスタの制御プレーンを使う構成向けだ。",
          "必要な機能を個別に選ぶための出発点だ。",
          "サンプルを使った実演を想定している。",
          "開発中の機能を試すための構成だ。"
        ],
        "reference": "https://istio.io/latest/docs/setup/additional-setup/config-profiles/"
      },
      {
        "number": 44,
        "category": "Istio の基礎",
        "prompt": "既存の仮想マシン1台を、社内サービスの接続先の一つとして登録する。ServiceEntry からラベルで選べるよう、個々の仮想マシンのアドレスや属性を記述するものはどれか。",
        "choices": [
          "Gateway",
          "VirtualService",
          "Telemetry",
          "WorkloadEntry"
        ],
        "correct": 3,
        "reasons": [
          "境界で接続を受ける設定だ。",
          "要求の経路を定義する。",
          "監視データの生成方法を決める。",
          "Kubernetes 外の個別のワークロードを表す。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/workload-entry/"
      },
      {
        "number": 45,
        "category": "Istio の基礎",
        "prompt": "Kubernetes Service の同じポートに、ポート名によるプロトコル指定と appProtocol があり、内容が食い違っている。Istio の明示的な判定で優先されるのはどれか。",
        "choices": [
          "appProtocol",
          "ポート名",
          "ポート番号の大小",
          "Service の作成日時"
        ],
        "correct": 0,
        "reasons": [
          "両方ある場合に優先するフィールドだ。",
          "appProtocol があればそちらが優先される。",
          "番号の大きさで優先順位は決まらない。",
          "同じポートの二つの指定を日時では比較しない。"
        ],
        "reference": "https://istio.io/latest/docs/ops/configuration/traffic-management/protocol-selection/"
      },
      {
        "number": 46,
        "category": "Istio の基礎",
        "prompt": "注文サービスの特定のサイドカーに、どの経路が実際に配布されたか調べたい。同期状態の一覧では分からない個別の経路を確認できる機能はどれか。",
        "choices": [
          "istioctl version",
          "istioctl proxy-status の一覧",
          "istioctl analyze のローカル解析",
          "istioctl proxy-config routes"
        ],
        "correct": 3,
        "reasons": [
          "導入版の確認に使う。",
          "同期の概況を示すが個々の経路一覧ではない。",
          "手元の定義を解析しても配布結果は分からない。",
          "指定したプロキシが持つ経路設定を確認できる。"
        ],
        "reference": "https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/"
      },
      {
        "number": 47,
        "category": "トラフィック管理",
        "prompt": "社内検索の HTTP 要求で、上流サービスの応答を待つ時間に上限を設けたい。VirtualService の経路で指定する項目はどれか。",
        "choices": [
          "weight",
          "rewrite",
          "timeout",
          "mirror"
        ],
        "correct": 2,
        "reasons": [
          "宛先への振り分け比率を決める。",
          "転送時のパスなどを変更する。",
          "応答待ちを打ち切るまでの時間を指定する。",
          "別の宛先にコピーを送る。"
        ],
        "reference": "https://istio.io/latest/docs/tasks/traffic-management/request-timeouts/"
      },
      {
        "number": 48,
        "category": "トラフィック管理",
        "prompt": "サイドカー方式で、ある VirtualService のルールを参照できる名前空間を限定したい。通信の認可は別途管理する。どの項目が合うか。",
        "choices": [
          "hosts",
          "exportTo",
          "gateways",
          "http.timeout"
        ],
        "correct": 1,
        "reasons": [
          "ルールが対象とするホスト名を指定する。",
          "ルールを公開する名前空間を指定する。",
          "ルールを適用するゲートウェイなどを選ぶ。",
          "応答待ちの上限を設定する。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/virtual-service/"
      },
      {
        "number": 49,
        "category": "トラフィック管理",
        "prompt": "予約 API の二つの版を、同じ Service の配下でラベルに基づいて区別したい。経路から参照する版ごとの名前とラベルの対応をどこで定義するか。",
        "choices": [
          "DestinationRule の subsets",
          "VirtualService の hosts",
          "Gateway の servers",
          "Telemetry の providers"
        ],
        "correct": 0,
        "reasons": [
          "宛先の一部をラベルで選び名前を付けられる。",
          "経路の対象ホストを指定する。",
          "入口のポートやホストを定義する。",
          "監視データを扱うプロバイダーを選ぶ。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/destination-rule/"
      },
      {
        "number": 50,
        "category": "トラフィック管理",
        "prompt": "旧サイトへ来たブラウザーに、新しい URL に移るよう HTTP 応答で知らせたい。VirtualService のどの動作を選ぶか。",
        "choices": [
          "rewrite",
          "mirror",
          "redirect",
          "retries"
        ],
        "correct": 2,
        "reasons": [
          "プロキシ内部でパスなどを変更する。",
          "要求のコピーを別の宛先に送る。",
          "転送先をクライアントに知らせて再要求を促す。",
          "失敗した要求をプロキシ側で再試行する。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/virtual-service/"
      },
      {
        "number": 51,
        "category": "セキュリティ",
        "prompt": "社内サービスの認可条件に source.namespace を使う。送信元ワークロードの所属を検証できるように、公式資料で前提とされる通信方式はどれか。",
        "choices": [
          "サーバーだけを認証する TLS",
          "相互 TLS",
          "平文の HTTP",
          "DNS による名前解決だけ"
        ],
        "correct": 1,
        "reasons": [
          "接続元のワークロードを相互に確認できない。",
          "接続相手を認証して送信元の所属を判断する。",
          "通信相手の証明書による認証がない。",
          "接続先のアドレスを調べても送信元を認証できない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/conditions/"
      },
      {
        "number": 52,
        "category": "セキュリティ",
        "prompt": "検証済み JWT がどの API 向けに発行されたか、aud の値を認可条件で確認したい。適切なキーはどれか。",
        "choices": [
          "request.auth.principal",
          "source.namespace",
          "destination.port",
          "request.auth.audiences"
        ],
        "correct": 3,
        "reasons": [
          "発行者と主体を組み合わせた識別情報だ。",
          "送信元ワークロードの名前空間だ。",
          "要求を受けるポート番号だ。",
          "トークンが想定する受け手を表す。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/conditions/"
      },
      {
        "number": 53,
        "category": "セキュリティ",
        "prompt": "社内 API で検証済み JWT の文字列クレーム department が経理部を示すことを確認したい。どの条件キーを使うか。",
        "choices": [
          "request.auth.claims[department]",
          "request.headers[department]",
          "source.principal",
          "request.auth.audiences"
        ],
        "correct": 0,
        "reasons": [
          "認証済みトークンの指定したクレームを参照する。",
          "HTTP ヘッダーと検証済みクレームは別の情報だ。",
          "接続元のワークロード主体を示す。",
          "トークンの受け手を示す。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/conditions/"
      },
      {
        "number": 54,
        "category": "セキュリティ",
        "prompt": "ルートではない sales 名前空間に PeerAuthentication を置き、selector で role が report のワークロードを指定した。同じラベルは他の名前空間にもある。対象はどれか。",
        "choices": [
          "全名前空間でラベルが一致するもの",
          "sales 内でラベルが一致するもの",
          "sales 内の全ワークロード",
          "sales に接続する全クライアント"
        ],
        "correct": 1,
        "reasons": [
          "通常の名前空間から全体には適用されない。",
          "通常の名前空間に置いたセレクターの対象はその名前空間内に限られる。",
          "ラベル条件による絞り込みがある。",
          "この指定は受信側のワークロードを選択する。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/peer_authentication/"
      },
      {
        "number": 55,
        "category": "可観測性",
        "prompt": "異なる名前空間に同名の在庫 Service がある。Istio 標準指標の destination_service_name と組み合わせ、宛先 Service の所属別に集計するラベルはどれか。",
        "choices": [
          "source_workload_namespace",
          "reporter",
          "response_code",
          "destination_service_namespace"
        ],
        "correct": 3,
        "reasons": [
          "呼び出し側の所属を示す。",
          "どちら側のプロキシによる報告かを示す。",
          "HTTP の処理結果を示す。",
          "宛先 Service が存在する名前空間を示す。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/metrics/"
      },
      {
        "number": 56,
        "category": "可観測性",
        "prompt": "社内の TCP サービスが応答として送ったデータ量を、直近1時間のバイト数で見たい。区間増分を求める対象はどれか。",
        "choices": [
          "istio_tcp_connections_opened_total",
          "istio_tcp_received_bytes_total",
          "istio_tcp_sent_bytes_total",
          "istio_response_messages_total"
        ],
        "correct": 2,
        "reasons": [
          "新しく開いた接続の本数だ。",
          "受信方向のバイト数だ。",
          "応答で送信したバイト数の累計だ。",
          "gRPC の応答メッセージ数で、バイト数ではない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/metrics/"
      },
      {
        "number": 57,
        "category": "可観測性",
        "prompt": "受信側プロキシの標準メトリクスで、Istio の相互 TLS を使った通信の割合を集計したい。mutual_tls という値を確認するラベルはどれか。",
        "choices": [
          "connection_security_policy",
          "request_protocol",
          "destination_service_name",
          "response_code"
        ],
        "correct": 0,
        "reasons": [
          "受信側で観測した通信の保護方式を表す。",
          "HTTP など要求のプロトコルを示す。",
          "宛先のサービス名を示す。",
          "HTTP の応答結果を示す。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/metrics/"
      },
      {
        "number": 58,
        "category": "Istio の応用",
        "prompt": "新旧の制御プレーンを並行運用している。多数の名前空間に具体的な版番号を直接書かず、stable という名前と実際のリビジョンの対応を管理したい。どれを使うか。",
        "choices": [
          "経路の重み",
          "Service のポート名",
          "JWT の発行者名",
          "リビジョンタグ"
        ],
        "correct": 3,
        "reasons": [
          "アプリの要求を振り分ける設定だ。",
          "通信プロトコルの指定などに使う。",
          "トークンの検証に使う識別情報だ。",
          "複数の名前空間が参照する別名とリビジョンを関連付けられる。"
        ],
        "reference": "https://istio.io/latest/docs/setup/upgrade/canary/"
      },
      {
        "number": 59,
        "category": "Istio の応用",
        "prompt": "アンビエント環境で、名前空間とその中の一つの Service に異なる istio.io/use-waypoint がある。両方が Service 宛ての通信を扱える場合、その Service 宛てのメッシュ内通信で優先されるのはどれか。",
        "choices": [
          "名前空間に指定した waypoint",
          "両方を必ず順に通る",
          "Service に指定した waypoint",
          "作成日時が新しい waypoint"
        ],
        "correct": 2,
        "reasons": [
          "個別指定がない場合の既定となる。",
          "指定の優先順位は直列処理の指示ではない。",
          "対応する通信種別なら、個別の指定が名前空間の指定より優先される。",
          "適用範囲によって決まり、作成順ではない。"
        ],
        "reference": "https://istio.io/latest/docs/ambient/usage/waypoint/"
      },
      {
        "number": 60,
        "category": "Istio の応用",
        "prompt": "複数の名前空間でサイドカーの共通設定を使いたい。各名前空間には Sidecar の定義がない。メッシュ全体の既定を置く場所はどこか。",
        "choices": [
          "任意の業務用名前空間に一つ置く",
          "メッシュのルート名前空間にセレクターなしで置く",
          "各アプリの Service に同じ名前を付ける",
          "監視ダッシュボードの設定に書く"
        ],
        "correct": 1,
        "reasons": [
          "通常の名前空間の既定は他の名前空間に広がらない。",
          "独自の Sidecar がない名前空間に共通の既定を提供できる。",
          "サービス名はプロキシの既定設定を配布しない。",
          "観測画面の設定はプロキシ構成を決めない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/sidecar/"
      },
      {
        "number": 61,
        "category": "Istio の基礎",
        "prompt": "サイドカー環境で、サービスのポートにプロトコルを明示していない。自動判定で HTTP とも HTTP/2 とも識別できない独自の TCP 通信はどう扱われるか。",
        "choices": [
          "すべて HTTP/2 として解釈する",
          "通常の TCP 通信として扱う",
          "すべて HTTP/1.1 として解釈する",
          "自動的に gRPC メッセージへ変換する"
        ],
        "correct": 1,
        "reasons": [
          "HTTP/2 と判別できる情報が必要だ。",
          "プロトコルを自動で判定できない場合は TCP として処理する。",
          "HTTP と判定できない通信を一律に HTTP/1.1 としては扱わない。",
          "自動判定はアプリのデータを別形式に変換する仕組みではない。"
        ],
        "reference": "https://istio.io/latest/docs/ops/configuration/traffic-management/protocol-selection/"
      },
      {
        "number": 62,
        "category": "Istio の基礎",
        "prompt": "名前空間に istio-injection と istio.io/rev が両方残っている。自動注入の設定を整理する際、名前空間のラベルで優先されるのはどれか。",
        "choices": [
          "istio.io/rev",
          "最後に追加した方",
          "辞書順で先の方",
          "istio-injection"
        ],
        "correct": 3,
        "reasons": [
          "リビジョン指定が常に優先されるわけではない。",
          "更新順では決まらない。",
          "ラベルの並びは判定条件ではない。",
          "両方ある場合はこちらが優先される。"
        ],
        "reference": "https://istio.io/latest/docs/setup/additional-setup/sidecar-injection/"
      },
      {
        "number": 63,
        "category": "Istio の基礎",
        "prompt": "サイドカーの同期一覧にある STALE を運用日誌に説明したい。どの状態か。",
        "choices": [
          "Istiod が更新を送ったが確認応答を受け取っていない",
          "送る設定がなく未送信",
          "最新設定の受領確認まで完了",
          "業務データの保存期限切れ"
        ],
        "correct": 0,
        "reasons": [
          "送信と受領確認の間で止まっている。",
          "NOT SENT に相当する。",
          "SYNCED に相当する。",
          "ここで扱うのはプロキシ設定の同期だ。"
        ],
        "reference": "https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/"
      },
      {
        "number": 64,
        "category": "Istio の基礎",
        "prompt": "Pod にサイドカーを自動追加する仕組みについて、Kubernetes が作成要求を処理する段階で Pod の定義を書き換えるものはどれか。",
        "choices": [
          "Service のセレクター",
          "DNS リゾルバー",
          "変更用のアドミッション Webhook",
          "ロードバランサー"
        ],
        "correct": 2,
        "reasons": [
          "通信先の Pod を選ぶ。",
          "名前から接続先を調べる。",
          "Pod の作成時にプロキシなどを定義へ追加する。",
          "要求を接続先に振り分ける。"
        ],
        "reference": "https://istio.io/latest/docs/setup/additional-setup/sidecar-injection/"
      },
      {
        "number": 65,
        "category": "Istio の基礎",
        "prompt": "HTTP/2 の要求を受けた Istio Gateway からバックエンドへ転送する。上流の HTTP バージョン指定も useClientProtocol もない標準動作はどれか。",
        "choices": [
          "必ず HTTP/2 を維持する",
          "HTTP/3 に変換する",
          "HTTP/1.1 で転送する",
          "必ず転送を中止する"
        ],
        "correct": 2,
        "reasons": [
          "受信側の版を使うには別の指定が要る。",
          "既定の上流プロトコルではない。",
          "ゲートウェイは既定で上流向けに HTTP/1.1 を使う。",
          "上流の版を省略しても既定の動作がある。"
        ],
        "reference": "https://istio.io/latest/docs/ops/configuration/traffic-management/protocol-selection/"
      },
      {
        "number": 66,
        "category": "トラフィック管理",
        "prompt": "参照用 API の再試行で、初回も含む一回ごとの待ち時間を制限したい。経路全体の制限とは別に使う項目はどれか。",
        "choices": [
          "perTryTimeout",
          "attempts",
          "retryOn",
          "backoff"
        ],
        "correct": 0,
        "reasons": [
          "初回と再試行の各試行に適用する。",
          "再試行の回数を制限する。",
          "再試行する条件を選ぶ。",
          "次の試行までの待ち時間を調整する。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/virtual-service/"
      },
      {
        "number": 67,
        "category": "トラフィック管理",
        "prompt": "社内の読み取り要求で、経路全体の制限は3秒、各試行の上限は2秒、再試行は最大3回とした。全回数を使い切る前に終了し得る理由はどれか。",
        "choices": [
          "再試行のたびに全体の制限がリセットされる",
          "各試行は必ず2秒を使う",
          "3回分の時間が自動的に加算される",
          "経路全体の制限が再試行中にも適用される"
        ],
        "correct": 3,
        "reasons": [
          "最初の要求からの時間制限は引き継がれる。",
          "各試行は早く終了する場合もある。",
          "回数指定で全体の制限は延長されない。",
          "再試行の回数は上限であり、残り時間によって実行可能な回数は減る。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/virtual-service/"
      },
      {
        "number": 68,
        "category": "トラフィック管理",
        "prompt": "二つの拠点でゾーン名が同じでもリージョンが異なる。Istio の階層的なローカリティ判定で、この二つは同じ場所になるか。",
        "choices": [
          "ゾーン名だけが一致すれば同じになる",
          "リージョンが違うため別の場所になる",
          "Service 名が同じなら同じになる",
          "ポート番号が一致すれば同じになる"
        ],
        "correct": 1,
        "reasons": [
          "上位階層の違いを無視できない。",
          "上位のリージョンを含む階層で比較される。",
          "論理的な宛先名は配置場所を表さない。",
          "接続ポートは配置階層に含まれない。"
        ],
        "reference": "https://istio.io/latest/docs/tasks/traffic-management/locality-load-balancing/"
      },
      {
        "number": 69,
        "category": "トラフィック管理",
        "prompt": "社内の旧式サーバーを保護するため、あるプロキシから宛先ホストへの同時 TCP 接続数を抑えたい。DestinationRule の接続プールで何を指定するか。",
        "choices": [
          "connectTimeout",
          "maxConnections",
          "maxRequestsPerConnection",
          "idleTimeout"
        ],
        "correct": 1,
        "reasons": [
          "接続確立を待つ時間を制限する。",
          "宛先ホストへの接続数の上限を設定する。",
          "一つの接続で処理する要求数を制限する。",
          "使われていない接続を維持する時間を調整する。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/destination-rule/"
      },
      {
        "number": 70,
        "category": "セキュリティ",
        "prompt": "相互 TLS が有効なサービス間通信で、認可条件に送信元の個別のワークロード ID を使いたい。名前空間だけでなく認証済みの主体を表すキーはどれか。",
        "choices": [
          "source.namespace",
          "request.auth.principal",
          "destination.ip",
          "source.principal"
        ],
        "correct": 3,
        "reasons": [
          "所属する名前空間までしか区別できない。",
          "JWT で認証した要求の主体を表す。",
          "受信側のアドレスだ。",
          "接続元ワークロードの認証済みの身元を表す。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/conditions/"
      },
      {
        "number": 71,
        "category": "セキュリティ",
        "prompt": "TLS を使う社内サービスで、クライアントが TLS 接続時に示したサーバー名を認可条件の一つとして参照したい。身元の認証は別に行う。どのキーが該当するか。",
        "choices": [
          "connection.sni",
          "source.ip",
          "destination.port",
          "request.auth.audiences"
        ],
        "correct": 0,
        "reasons": [
          "TLS の Server Name Indication を表す。",
          "接続元の IP アドレスだ。",
          "受信側のポート番号だ。",
          "認証済み JWT の受け手を表す。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/conditions/"
      },
      {
        "number": 72,
        "category": "セキュリティ",
        "prompt": "HTTP と独自の TCP プロトコルを使う二つのサービスに、共通の認可条件を設計している。アプリケーション層の HTTP 情報がなくても両方で使える条件はどれか。",
        "choices": [
          "request.headers[User-Agent]",
          "request.auth.claims[team]",
          "destination.ip",
          "request.auth.audiences"
        ],
        "correct": 2,
        "reasons": [
          "HTTP ヘッダーを前提とする。",
          "HTTP 要求の JWT 検証が前提だ。",
          "宛先 IP は両方の通信で参照できる。",
          "HTTP で認証したトークンの情報が必要だ。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/conditions/"
      },
      {
        "number": 73,
        "category": "セキュリティ",
        "prompt": "アンビエント環境で、waypoint が扱う同じ名前空間の特定の Kubernetes Service に AuthorizationPolicy を直接関連付けたい。適切な指定はどれか。",
        "choices": [
          "targetRefs に対象の Service を指定する",
          "selector と targetRefs の両方を指定する",
          "metadata.name を Service と同じにするだけ",
          "監査ログに Service 名を含める"
        ],
        "correct": 0,
        "reasons": [
          "waypoint 用のポリシーを対象 Service に関連付けられる。",
          "この二つは併用できない。",
          "名前の一致だけでは対象への参照にならない。",
          "出力項目はポリシーの適用先を決めない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/authorization-policy/"
      },
      {
        "number": 74,
        "category": "可観測性",
        "prompt": "gRPC の処理結果を HTTP ステータスとは別に集計したい。Istio の標準メトリクスで、gRPC 固有の応答ステータスを表すラベルはどれか。",
        "choices": [
          "response_code",
          "request_protocol",
          "reporter",
          "grpc_response_status"
        ],
        "correct": 3,
        "reasons": [
          "HTTP 応答コードを表す。",
          "通信プロトコルの種類を表す。",
          "記録したプロキシの側を示す。",
          "gRPC メトリクスに付く処理結果のラベルだ。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/metrics/"
      },
      {
        "number": 75,
        "category": "可観測性",
        "prompt": "同じサービスで同じ HTTP 応答コードが多発した。プロキシが付けた応答や接続についての補足情報でさらに集計したい。どのラベルが役立つか。",
        "choices": [
          "destination_port",
          "source_workload",
          "response_flags",
          "destination_service_name"
        ],
        "correct": 2,
        "reasons": [
          "通信先のポート番号を示す。",
          "呼び出したワークロードを示す。",
          "プロキシが記録した応答や接続の追加情報を示す。",
          "宛先のサービス名を示す。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/metrics/"
      },
      {
        "number": 76,
        "category": "可観測性",
        "prompt": "一つの Service の背後に別名の二つの Deployment がある。観測した要求を実際の処理先ワークロード名ごとに比較したい。どのラベルを使うか。",
        "choices": [
          "destination_service_name",
          "destination_workload",
          "source_workload",
          "destination_service_namespace"
        ],
        "correct": 1,
        "reasons": [
          "同じ Service のため区別できない。",
          "処理先のワークロード名を識別できる。",
          "呼び出した側を識別する。",
          "同じ Service の所属は共通だ。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/metrics/"
      },
      {
        "number": 77,
        "category": "可観測性",
        "prompt": "特定の標準メトリクスだけで、出力するタグの追加や削除を行いたい。Telemetry のメトリクス上書き設定で使うものはどれか。",
        "choices": [
          "tagOverrides",
          "randomSamplingPercentage",
          "accessLogging",
          "workloadSelector だけ"
        ],
        "correct": 0,
        "reasons": [
          "対象の指標についてタグごとの操作を指定できる。",
          "トレースの抽出率を調整する。",
          "アクセスログの出力を扱う。",
          "対象を絞るだけではタグの操作は決まらない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/telemetry/"
      },
      {
        "number": 78,
        "category": "Istio の応用",
        "prompt": "サイドカーの ProxyConfig でワーカースレッド数を変更した。稼働中のアプリへの反映計画で考慮すべき点はどれか。",
        "choices": [
          "経路の同期を待つだけでよい",
          "監視データを再集計する",
          "Service の DNS 名を更新する",
          "対象ワークロードを順次再起動する"
        ],
        "correct": 3,
        "reasons": [
          "経路の動的配布と起動時の設定は異なる。",
          "集計処理ではプロキシの起動設定は変わらない。",
          "名前解決はワーカー数の反映に関係しない。",
          "ProxyConfig の設定は動的に反映されない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/proxy-config/"
      },
      {
        "number": 79,
        "category": "Istio の応用",
        "prompt": "アンビエント環境で、Service の仮想 IP 経由ではなく、直接 Pod IP や仮想マシンの IP に向けた通信だけを扱う waypoint を計画する。waypoint-for の値はどれか。",
        "choices": [
          "service",
          "workload",
          "all",
          "none"
        ],
        "correct": 1,
        "reasons": [
          "元の宛先が Service の通信を扱う。",
          "ワークロードの IP を直接宛先とする通信を扱う。",
          "Service 宛ても含むため範囲が広い。",
          "対象の通信を受け持たない。"
        ],
        "reference": "https://istio.io/latest/docs/ambient/usage/waypoint/"
      },
      {
        "number": 80,
        "category": "Istio の応用",
        "prompt": "上流の HTTP/1.1 と HTTP/2 の両方に対応するバックエンドがある。ゲートウェイからの転送で、受け取った HTTP の版を要求ごとにそのまま使いたい。どの方針が合うか。",
        "choices": [
          "上流を HTTP/2 に固定する",
          "上流を HTTP/1.1 に固定する",
          "useClientProtocol を有効にする",
          "負荷分散をランダムにする"
        ],
        "correct": 2,
        "reasons": [
          "HTTP/1.1 の要求も同じ版に固定される。",
          "HTTP/2 をそのまま転送できない。",
          "受信した要求のプロトコルを上流にも使う。",
          "接続先の選び方とプロトコルの選択は異なる。"
        ],
        "reference": "https://istio.io/latest/docs/ops/configuration/traffic-management/protocol-selection/"
      },
      {
        "number": 81,
        "category": "Istio の応用",
        "prompt": "CPU 上限を設定した Pod でサイドカーのワーカースレッド数を自動決定したい。ノードの全コアを使う指定と区別するため、ProxyConfig の concurrency はどうするか。",
        "choices": [
          "0 を明示する",
          "1 を明示する",
          "未設定にする",
          "ノードのコア数を固定値で指定する"
        ],
        "correct": 2,
        "reasons": [
          "0 はマシンの全コアを使う指定だ。",
          "1 はスレッド数を一つに固定する。",
          "未設定の場合は CPU 上限に基づき自動決定される。",
          "固定値は Pod の CPU 上限に連動しない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/proxy-config/"
      },
      {
        "number": 82,
        "category": "Istio の基礎",
        "prompt": "社内の注文 API の Service で appProtocol は未指定だ。ポート名で HTTP と明示し、用途を示す orders も残したい。Istio の命名規則に合うのはどれか。",
        "choices": [
          "http-orders",
          "orders-http",
          "tcp-orders",
          "orders"
        ],
        "correct": 0,
        "reasons": [
          "プロトコル名の後にハイフンと任意の識別名を置ける。",
          "先頭の orders はプロトコル名ではない。",
          "TCP を指定しており HTTP の明示にはならない。",
          "用途だけではプロトコルを明示できない。"
        ],
        "reference": "https://istio.io/latest/docs/ops/configuration/traffic-management/protocol-selection/"
      },
      {
        "number": 83,
        "category": "可観測性",
        "prompt": "写真投稿サービスで、利用者から送られる HTTP 本文のサイズ分布を調べたい。応答の大きさや処理時間と切り分けるには、どの標準指標を選ぶか。",
        "choices": [
          "istio_response_bytes",
          "istio_request_duration_milliseconds",
          "istio_requests_total",
          "istio_request_bytes"
        ],
        "correct": 3,
        "reasons": [
          "サーバーが返す本文の大きさを測る。",
          "処理時間をミリ秒で測る。",
          "要求件数を数えても一件ごとの大きさの分布は得られない。",
          "HTTP 要求本文の大きさを分布として記録する。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/metrics/"
      },
      {
        "number": 84,
        "category": "トラフィック管理",
        "prompt": "予約サービスのサイドカーについて、どのアドレスとポートで通信を受け付ける設定が入ったかを確認したい。proxy-config で最初に見る一覧はどれか。",
        "choices": [
          "routes",
          "listeners",
          "clusters",
          "endpoints"
        ],
        "correct": 1,
        "reasons": [
          "要求に応じた転送ルールを示す。",
          "待ち受けアドレスやポートを確認できる。",
          "上流の接続先グループを示す。",
          "上流の個々の接続先を示す。"
        ],
        "reference": "https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/"
      },
      {
        "number": 85,
        "category": "Istio の基礎",
        "prompt": "運用チームが本番導入を決める前に、今後の Istio に向けて開発中の実験的な機能を隔離した検証環境で試したい。用途に合うプロファイルはどれか。",
        "choices": [
          "minimal",
          "empty",
          "remote",
          "preview"
        ],
        "correct": 3,
        "reasons": [
          "制御プレーンだけを導入する構成だ。",
          "コンポーネントを選択しない状態から始める。",
          "別のクラスタにある制御プレーンを使う構成だ。",
          "実験的な機能を評価するために用意されている。"
        ],
        "reference": "https://istio.io/latest/docs/setup/additional-setup/config-profiles/"
      },
      {
        "number": 86,
        "category": "Istio の基礎",
        "prompt": "サイドカーで実際に接続候補になっている個々の上流サーバーの IP とポートを照合したい。proxy-config のどの一覧が適切か。",
        "choices": [
          "listeners",
          "endpoints",
          "routes",
          "clusters"
        ],
        "correct": 1,
        "reasons": [
          "プロキシの待ち受け側の設定だ。",
          "個々の接続先のアドレスを確認できる。",
          "要求を振り分ける規則を示す。",
          "上流のグループ単位の構成が中心だ。"
        ],
        "reference": "https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/"
      },
      {
        "number": 87,
        "category": "Istio の基礎",
        "prompt": "配送チームの Pod だけに Sidecar リソースの構成を適用する。同じ名前空間に他チームの Pod もある。対象の Pod ラベルを条件として指定する項目はどれか。",
        "choices": [
          "egress.hosts",
          "metadata.name",
          "workloadSelector",
          "ingress.port"
        ],
        "correct": 2,
        "reasons": [
          "プロキシに取り込む宛先の範囲を扱う。",
          "設定自体の名前であり対象 Pod は選ばない。",
          "この構成を使うワークロードをラベルで選ぶ。",
          "受信ポートを定義する。所属チームの識別には使わない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/sidecar/"
      },
      {
        "number": 88,
        "category": "Istio の基礎",
        "prompt": "設定変更の後、proxy-status の経路の欄が SYNCED になった。この表示だけで確認できたことはどれか。",
        "choices": [
          "Envoy が Istiod から最後に送られた経路設定に応答した",
          "注文処理の結果がすべて正しい",
          "全接続先の応答時間が目標内にある",
          "今後も設定変更が発生しない"
        ],
        "correct": 0,
        "reasons": [
          "その種別の最新設定について受領確認が返った状態だ。",
          "業務の正しさは別途テストが要る。",
          "遅延の測定結果は含まれない。",
          "現時点の確認状態であり将来の変更を制限しない。"
        ],
        "reference": "https://istio.io/latest/docs/ops/diagnostic-tools/proxy-cmd/"
      },
      {
        "number": 89,
        "category": "トラフィック管理",
        "prompt": "社内案内サイトの VirtualService で /Guide と /guide を同じ経路で扱う。ignoreUriCase が適用される URI の一致方式はどれか。",
        "choices": [
          "完全一致と前方一致",
          "正規表現だけ",
          "前方一致だけ",
          "すべての一致方式"
        ],
        "correct": 0,
        "reasons": [
          "この二方式で文字の大小を区別せずに判定できる。",
          "正規表現にはこの指定が適用されない。",
          "完全一致にも適用される。",
          "正規表現を含めて一律には適用されない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/virtual-service/"
      },
      {
        "number": 90,
        "category": "トラフィック管理",
        "prompt": "同一地域で稼働する二つの仮想マシンを同条件の接続先として登録する。一方の処理能力が高いので、WorkloadEntry に相対的な負荷分散の比率を持たせたい。何を調整するか。",
        "choices": [
          "address",
          "ports",
          "weight",
          "locality"
        ],
        "correct": 2,
        "reasons": [
          "接続先の場所を指定する。",
          "サービスのポート名と実際の番号を対応付ける。",
          "値の大きい接続先に比例して多くの通信を割り当てるための重みだ。",
          "地理的な配置を示す。同じ地域内の能力比は表さない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/workload-entry/"
      },
      {
        "number": 91,
        "category": "トラフィック管理",
        "prompt": "起動直後の新しいバックエンドはキャッシュが温まるまで処理能力が低い。対応するラウンドロビン方式で、新規接続先が受け持つ割合を徐々に増やしたい。どの設定を使うか。",
        "choices": [
          "idleTimeout",
          "connectTimeout",
          "maxRequestsPerConnection",
          "warmup"
        ],
        "correct": 3,
        "reasons": [
          "使われていない接続の維持時間だ。",
          "接続が確立するまでの待ち時間だ。",
          "接続一本で処理する要求数を制限する。",
          "新規エンドポイントへの負荷を指定期間で段階的に増やせる。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/destination-rule/"
      },
      {
        "number": 92,
        "category": "セキュリティ",
        "prompt": "一つの AuthorizationPolicy の同じ操作条件に、メソッドは GET と HEAD、パスは /catalog を指定した。この条件に一致する要求はどれか。",
        "choices": [
          "POST /catalog",
          "HEAD /catalog",
          "GET /orders",
          "HEAD /catalog/detail"
        ],
        "correct": 1,
        "reasons": [
          "パスは合うがメソッドが対象外だ。",
          "メソッドはいずれかに一致し、パスの条件も満たす。",
          "メソッドは合うがパスが違う。",
          "完全一致のパスに下位のパスは含まれない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/authorization-policy/"
      },
      {
        "number": 93,
        "category": "セキュリティ",
        "prompt": "公開用の社内マニュアルで /manual/ 以下だけを読み取り対象とする。Istio の AuthorizationPolicy で末尾に * を置く文字列の前方一致を使う場合、どの指定が合うか。",
        "choices": [
          "/manual*",
          "/manual/",
          "/manual/*",
          "*/manual/"
        ],
        "correct": 2,
        "reasons": [
          "/manuals などにも一致し、指定より広い。",
          "完全一致なので配下の文書名を含められない。",
          "末尾のスラッシュまでを共通の先頭部分として扱える。",
          "先頭に記号を置くと後方一致になる。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/authorization-policy/"
      },
      {
        "number": 94,
        "category": "セキュリティ",
        "prompt": "経理 API の認可で、検証済み JWT の発行者と利用者を組み合わせた主体を監査資料に記載する。request.auth.principal が使うクレームの組はどれか。",
        "choices": [
          "aud と exp",
          "iss と sub",
          "iat と exp",
          "iss と aud"
        ],
        "correct": 1,
        "reasons": [
          "対象者と有効期限を示す。",
          "発行者と主体を組み合わせて識別する。",
          "発行時刻と有効期限であり利用者を識別しない。",
          "発行者と受け手では利用者の主体が含まれない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/conditions/"
      },
      {
        "number": 95,
        "category": "セキュリティ",
        "prompt": "社内の通信保護状況を棚卸ししたところ、一部のサイドカーで受信時のモードが PERMISSIVE だった。監査報告として適切な説明はどれか。",
        "choices": [
          "すべての通信で相互 TLS が必須だと報告する",
          "すべての通信が平文だと報告する",
          "全利用者の JWT が検証済みだと報告する",
          "平文と相互 TLS の両方を受け付けるため実際の利用状況も調べる"
        ],
        "correct": 3,
        "reasons": [
          "このモードは相互 TLS だけに限定しない。",
          "相互 TLS の接続も受け付ける。",
          "接続の認証方式から要求の JWT 検証は判断できない。",
          "受信可能な方式と実際に選ばれた方式は分けて確認する。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/security/peer_authentication/"
      },
      {
        "number": 96,
        "category": "可観測性",
        "prompt": "複数の環境で生成する分散トレースに、運用担当が管理する環境名を追加して検索しやすくしたい。Telemetry のトレース設定で何を使うか。",
        "choices": [
          "customTags",
          "randomSamplingPercentage",
          "disableSpanReporting",
          "メトリクスの tagOverrides"
        ],
        "correct": 0,
        "reasons": [
          "生成するスパンに独自のタグを追加できる。",
          "採取する割合を決める。",
          "スパンの報告有無を調整する。",
          "時系列指標のタグを変更する設定だ。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/telemetry/"
      },
      {
        "number": 97,
        "category": "可観測性",
        "prompt": "あるワークロードで Telemetry の disableSpanReporting を true にしたとき、トレースの文脈を下流に伝える処理にはどう影響するか。",
        "choices": [
          "下流への文脈の伝達も必ず止まる",
          "スパンの報告は止まるが、この指定自体は文脈の伝達を変えない",
          "下流への要求が必ず全件採取される",
          "他のワークロードも含めて全トレースが削除される"
        ],
        "correct": 1,
        "reasons": [
          "この項目は伝達を停止する指定ではない。",
          "スパンの報告と文脈の伝達は別々に扱われる。",
          "採取率を変更する項目ではない。",
          "対象外の記録や保存済みデータは削除しない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/telemetry/"
      },
      {
        "number": 98,
        "category": "可観測性",
        "prompt": "社内ポータルのアクセスログを、設定した条件に一致する要求に絞りたい。Telemetry のどの部分で記録対象の条件を表すか。",
        "choices": [
          "accessLogging の filter",
          "tracing の customTags",
          "メトリクスのタグ設定",
          "トレースのランダム採取率"
        ],
        "correct": 0,
        "reasons": [
          "アクセスログの出力条件を式で指定できる。",
          "スパンに属性を加える。",
          "時系列の分類を変える。",
          "アクセスログの条件判定には使われない。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/telemetry/"
      },
      {
        "number": 99,
        "category": "Istio の応用",
        "prompt": "サイドカーの ProxyConfig で、アプリ本体とは別にプロキシのプロセスに環境変数を追加したい。どの項目を使うか。",
        "choices": [
          "concurrency",
          "selector",
          "image",
          "environmentVariables"
        ],
        "correct": 3,
        "reasons": [
          "プロキシのワーカースレッド数を扱う。",
          "構成を適用するワークロードを絞る。",
          "用いるプロキシイメージの設定だ。",
          "プロキシ用に追加する環境変数を指定できる。"
        ],
        "reference": "https://istio.io/latest/docs/reference/config/networking/proxy-config/"
      },
      {
        "number": 100,
        "category": "Istio の応用",
        "prompt": "アンビエント環境で、クライアントは Service の仮想 IP に接続した。Service には waypoint の関連付けがなく、選ばれた Pod にだけ直接の Pod 宛て通信用 waypoint がある。この要求の扱いはどれか。",
        "choices": [
          "必ず Pod 用の waypoint を通る",
          "Service 用の waypoint が自動生成される",
          "Pod 用の waypoint は経由しない",
          "すべての名前空間の waypoint を通る"
        ],
        "correct": 2,
        "reasons": [
          "最終的な Pod だけで経由先を決めるわけではない。",
          "要求の到着は waypoint の作成指示ではない。",
          "元の宛先は Service であり、最終的に選ばれた Pod 用の関連付けには切り替わらない。",
          "無関係な名前空間の設定は経路に追加されない。"
        ],
        "reference": "https://istio.io/latest/docs/ambient/usage/waypoint/"
      }
    ]
  }
};
