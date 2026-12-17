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
      }
    ]
  }
};
