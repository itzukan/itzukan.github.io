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
      }
    ]
  }
};
