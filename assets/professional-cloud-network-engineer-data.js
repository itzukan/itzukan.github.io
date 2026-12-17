window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "VPCの設計と計画",
        "prompt": "部門ごとにプロジェクトを分けつつ、共通のVPCとサブネットはネットワーク部が管理します。Shared VPCの役割分担は？",
        "choices": [
          "全プロジェクトを別々のホストにするだけ",
          "ネットワーク部のホストプロジェクトに各部門のサービスプロジェクトを接続する",
          "全員に全プロジェクトの管理権限を付ける",
          "部門ごとに独立したVPCを作るだけ"
        ],
        "correct": 1,
        "reasons": [
          "同じVPCを共有する構成になりません。",
          "ホスト側でネットワークを管理し、各部門は許可されたサブネットを使えます。",
          "ネットワークの管理を分離できません。",
          "共通のサブネットを利用できません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/shared-vpc"
      },
      {
        "number": 2,
        "category": "VPCの設計と計画",
        "prompt": "東京と大阪の両リージョンにVMを配置します。一つのカスタムモードVPCで両地域をカバーするときの構成は？",
        "choices": [
          "東京のサブネットを大阪のVMにも直接割り当てる",
          "一つのグローバルサブネットを作る",
          "必ず地域ごとに別VPCを作る",
          "共通のVPCに東京用と大阪用のサブネットを作る"
        ],
        "correct": 3,
        "reasons": [
          "VMとサブネットのリージョンが異なります。",
          "サブネットにはリージョンがあります。",
          "一つのVPCに複数地域のサブネットを置けます。",
          "VPCはグローバルで、サブネットはリージョン単位です。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/vpc"
      },
      {
        "number": 3,
        "category": "VPCの設計と計画",
        "prompt": "通常のIPv4サブネットのプライマリ範囲を/26で設計します。Google Cloudが予約する4個を除き、他の割り当てがない場合に使えるアドレスは何個ですか？",
        "choices": [
          "60個",
          "62個",
          "64個",
          "28個"
        ],
        "correct": 0,
        "reasons": [
          "全64個から予約分4個を引きます。",
          "予約分を2個しか引いていません。",
          "予約分を含む総数です。",
          "これは/27の総数32個から4個を引いた値です。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/subnets"
      },
      {
        "number": 4,
        "category": "VPCの設計と計画",
        "prompt": "独立したVPCのAとB、BとCをそれぞれピアリングします。追加の中継機能がない場合、AとCの直接通信について適切な判断は？",
        "choices": [
          "Bとつながる全VPCが相互接続される",
          "同じ組織なら自動的に中継される",
          "Bを経由する接続は自動では成立しない",
          "同じリージョンなら必ず届く"
        ],
        "correct": 2,
        "reasons": [
          "接続関係は各ペアで独立しています。",
          "組織が同じでも中継は提供されません。",
          "VPCネットワークピアリングに推移性はありません。",
          "配置場所だけでは接続関係は増えません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/vpc-peering"
      },
      {
        "number": 5,
        "category": "VPCの実装",
        "prompt": "外部IPのないVMから、対応するGoogle APIの通常の公開エンドポイントを利用します。必要な経路とDNSは設定済みです。Cloud NATを使わずサブネットで有効にする機能は？",
        "choices": [
          "限定公開のGoogleアクセス",
          "VPCフローログ",
          "サブネットの範囲拡張",
          "Cloud CDN"
        ],
        "correct": 0,
        "reasons": [
          "外部IPのないVMでも対象のGoogle APIを利用できます。",
          "通信の記録用です。",
          "内部アドレスの空きが増えるだけです。",
          "コンテンツ配信のキャッシュです。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/private-google-access"
      },
      {
        "number": 6,
        "category": "VPCの実装",
        "prompt": "VPCネイティブのGKEで、ノードのアドレスとPod用のIPv4アドレスを分けます。Pod用の範囲をノードに割り当てる仕組みは？",
        "choices": [
          "各Podに外部IPを直接割り当てる",
          "サブネットのセカンダリ範囲を使うエイリアスIP",
          "ノードの主IPを全Podで共有する",
          "DNSレコードの数を増やす"
        ],
        "correct": 1,
        "reasons": [
          "内部のPodアドレス範囲の割り当てではありません。",
          "ノードの主IPとは別にPod用の範囲を持てます。",
          "個々のPodに固有のIPを持たせられません。",
          "名前の登録ではアドレス範囲を割り当てられません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/alias-ip"
      },
      {
        "number": 7,
        "category": "VPCの実装",
        "prompt": "VPCのルート表で、新しいサブネットのプライマリIPv4範囲に対応する経路を確認します。サブネット作成と同時に自動で用意されるものは？",
        "choices": [
          "手動のカスタム静的ルート",
          "BGPで学習した動的ルート",
          "サブネットルート",
          "すべての通信を許可するルール"
        ],
        "correct": 2,
        "reasons": [
          "管理者が明示的に定義する経路です。",
          "外部の経路情報を学習する仕組みです。",
          "サブネットの宛先範囲に対応してシステムが生成します。",
          "経路の作成と通信の許可は別です。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/routes"
      },
      {
        "number": 8,
        "category": "VPCの実装",
        "prompt": "別チームがPrivate Service Connectで公開したサービスを利用します。相手のVPC全体を接続せず、自分のVPCの内部IPを接続先にしたい。利用側で作るものは？",
        "choices": [
          "公開側と同じサービスアタッチメント",
          "VPC全体のピアリング",
          "外部向けDNSの登録だけ",
          "公開側のサービスアタッチメントを参照するエンドポイント"
        ],
        "correct": 3,
        "reasons": [
          "サービスを提供する側のリソースです。",
          "サービス単位の接続という要件から外れます。",
          "内部IPを持つ接続先は作られません。",
          "利用側の内部IPから特定サービスへ接続できます。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/private-service-connect"
      },
      {
        "number": 9,
        "category": "マネージドネットワークサービス",
        "prompt": "Cloud CDNで配信中の案内画像を同じURLで訂正しました。配信元は更新済みです。期限前に該当パスの古いコピーだけをCDNから取り除く操作は？",
        "choices": [
          "DNSのTTLだけを短くする",
          "配信元の訂正版を削除する",
          "対象パスのキャッシュを無効化する",
          "ログの保存期間を短縮する"
        ],
        "correct": 2,
        "reasons": [
          "画像のキャッシュには作用しません。",
          "再取得する正しい画像がなくなります。",
          "無効化が反映されると次の要求で配信元の内容を取得できます。",
          "配信中のコピーは変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/cdn/docs/cache-invalidation-overview"
      },
      {
        "number": 10,
        "category": "マネージドネットワークサービス",
        "prompt": "社内予約システムの名前を、指定したVPCからだけ解決できるようにします。公開DNSに登録しない場合、Cloud DNSで選ぶ構成は？",
        "choices": [
          "対象VPCを承認した限定公開ゾーン",
          "公開ゾーンでTTLを短くする",
          "公開ゾーンで別名を使う",
          "社内向けの説明文を付けるだけ"
        ],
        "correct": 0,
        "reasons": [
          "名前解決を許可するネットワークを指定できます。",
          "キャッシュ期間を変えても公開範囲は変わりません。",
          "名前を変えても限定公開にはなりません。",
          "説明文では参照範囲を制御できません。"
        ],
        "reference": "https://docs.cloud.google.com/dns/docs/zones/zones-overview"
      },
      {
        "number": 11,
        "category": "マネージドネットワークサービス",
        "prompt": "同じ外部IPと443番ポートでshop.exampleとnews.exampleを受け付けます。証明書は設定済みです。ホスト名ごとに別のバックエンドを選ぶには？",
        "choices": [
          "宛先ポートだけを比較する",
          "宛先IPだけを比較する",
          "バックエンドの台数だけを変更する",
          "外部アプリケーションロードバランサのURLマップにホストルールを設定する"
        ],
        "correct": 3,
        "reasons": [
          "どちらも443番です。",
          "入口のIPは共通です。",
          "ホスト名の振り分け条件は定義されません。",
          "HTTPのホスト名を基に転送先を選べます。"
        ],
        "reference": "https://docs.cloud.google.com/load-balancing/docs/https"
      },
      {
        "number": 12,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "社内ルーターとGoogle Cloudの間でBGPにより経路を交換します。Cloud Routerの担当は？",
        "choices": [
          "すべての業務パケットを自身で転送する",
          "経路の学習と広告を行う",
          "専用線の物理ケーブルを提供する",
          "社内名のDNSレコードを管理する"
        ],
        "correct": 1,
        "reasons": [
          "実際の転送はデータプレーンが担当します。",
          "経路情報を交換する制御プレーンの機能です。",
          "物理接続そのものではありません。",
          "名前解決は別の役割です。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/router/concepts/overview"
      },
      {
        "number": 13,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "自社設備からGoogleの接続拠点へ直接回線を引けません。対応する通信事業者を通してオンプレミスとVPCを接続したい。専用の接続サービスは？",
        "choices": [
          "Dedicated Interconnect",
          "VPCネットワークピアリング",
          "Cloud DNS",
          "Partner Interconnect"
        ],
        "correct": 3,
        "reasons": [
          "Googleの接続拠点への直接接続が前提です。",
          "VPC同士を接続します。",
          "名前解決用で回線は提供しません。",
          "対応するサービスプロバイダのネットワークを利用できます。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview"
      },
      {
        "number": 14,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "小規模な支店とVPCを既存のインターネット回線でつなぎ、拠点間の通信をIPsecで暗号化したい。適したサービスは？",
        "choices": [
          "Cloud Router単体",
          "Cloud NAT単体",
          "Cloud VPN",
          "Cloud CDN"
        ],
        "correct": 2,
        "reasons": [
          "経路交換だけでは暗号化トンネルを作れません。",
          "アドレス変換は拠点間VPNではありません。",
          "拠点間で暗号化されたトンネルを構成できます。",
          "公開コンテンツの配信を支援します。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview"
      },
      {
        "number": 15,
        "category": "ネットワークの運用と監視",
        "prompt": "予定している社内アプリの通信について、指定した送信元と宛先の間で、現在の経路やファイアウォール設定が通信を許すか構成から分析したい。何を使いますか？",
        "choices": [
          "請求レポート",
          "Connectivity Tests",
          "DNSの登録一覧だけ",
          "CPU使用率だけ"
        ],
        "correct": 1,
        "reasons": [
          "費用の内訳を見るためのものです。",
          "指定した通信経路に関係する構成を分析できます。アプリの正常動作までは保証しません。",
          "経路や通信許可を総合的に判定できません。",
          "計算負荷から経路の可否は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/network-intelligence-center/docs/connectivity-tests/concepts/overview"
      },
      {
        "number": 16,
        "category": "ネットワークの運用と監視",
        "prompt": "支店別の転送量を調査します。VPC内の通信について、送信元と宛先、ポート、バイト数などをサンプリングした記録は？",
        "choices": [
          "VPC Flow Logs",
          "Cloud Audit Logsの管理アクティビティ",
          "DNSのクエリログ",
          "ロードバランサの設定一覧"
        ],
        "correct": 0,
        "reasons": [
          "通信の流れを集約して記録します。全パケットの本文を保存するものではありません。",
          "設定変更などの管理操作が対象です。",
          "名前の問い合わせが中心です。",
          "実際に流れた通信量は分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/flow-logs"
      },
      {
        "number": 17,
        "category": "ネットワークの運用と監視",
        "prompt": "二つのリージョン間で遅延を感じます。自社VM間のパケット損失と遅延の傾向をGoogle Cloud全体の傾向と比較する画面は？",
        "choices": [
          "Cloud DNSのゾーン一覧",
          "ルートの一覧",
          "Performance Dashboard",
          "割り当ての一覧"
        ],
        "correct": 2,
        "reasons": [
          "名前解決用の構成を表示します。",
          "宛先と転送先を示しますが遅延の履歴はありません。",
          "プロジェクトとGoogle Cloudのネットワーク性能を比較できます。",
          "リソースの上限を把握する画面です。"
        ],
        "reference": "https://docs.cloud.google.com/network-intelligence-center/docs/performance-dashboard/concepts/overview"
      },
      {
        "number": 18,
        "category": "ネットワークセキュリティ",
        "prompt": "VPCファイアウォールで許可されたTCP接続が確立しました。その接続に対応する応答のためだけに逆方向の許可ルールを追加する必要がありますか？",
        "choices": [
          "必要。常に往復で二つのルールが要る",
          "不要。接続の状態を追跡して応答を許可する",
          "不要。逆向きの新規接続もすべて許可される",
          "必要。応答用にDNSレコードを追加する"
        ],
        "correct": 1,
        "reasons": [
          "接続に対する応答は新規接続と区別されます。",
          "ステートフルなため、追跡中の接続に対する戻り通信は許可されます。",
          "戻り通信と別の新規接続は異なります。",
          "名前解決は通信許可ルールではありません。"
        ],
        "reference": "https://docs.cloud.google.com/firewall/docs/firewalls"
      },
      {
        "number": 19,
        "category": "ネットワークセキュリティ",
        "prompt": "組織の特定フォルダ配下にある複数プロジェクトへ、共通の通信制限を一元的に適用したい。新しく加わるプロジェクトも対象にするには？",
        "choices": [
          "フォルダに階層型ファイアウォールポリシーを関連付ける",
          "現在の各VMに説明を追記する",
          "現在の一つのVPCにだけルールを追加する",
          "全プロジェクトのログをまとめるだけ"
        ],
        "correct": 0,
        "reasons": [
          "リソース階層を通じて配下に共通方針を適用できます。",
          "説明に制御機能はありません。",
          "他のプロジェクトのVPC全体には及びません。",
          "可視化だけでは通信を制限できません。"
        ],
        "reference": "https://docs.cloud.google.com/firewall/docs/firewall-policies"
      },
      {
        "number": 20,
        "category": "ネットワークセキュリティ",
        "prompt": "外部アプリケーションロードバランサで公開する予約サイトです。バックエンドへ到達する前にHTTPリクエストに対する保護ルールを評価したい。何を使いますか？",
        "choices": [
          "Cloud Routerの経路広告",
          "Cloud NATのアドレス割り当て",
          "VPC Flow Logsの集計",
          "Google Cloud Armorのセキュリティポリシー"
        ],
        "correct": 3,
        "reasons": [
          "HTTPの内容は評価しません。",
          "送信時のアドレス変換が主な役割です。",
          "通信の記録だけでは要求を制御しません。",
          "対応するバックエンドサービスに関連付けてリクエストを評価できます。"
        ],
        "reference": "https://docs.cloud.google.com/armor/docs/cloud-armor-overview"
      },
      {
        "number": 21,
        "category": "ネットワークセキュリティ",
        "prompt": "外部IPを持たないVMから取引先のAPIへ接続します。取引先に事前申請した送信元IPの範囲を維持するため、Public NATで選ぶ構成は？",
        "choices": [
          "NAT用IPを常に自動割り当てにする",
          "DNSのTTLを長くする",
          "予約したリージョン外部IPを手動でNATに割り当てる",
          "VMの内部IPだけを申請する"
        ],
        "correct": 2,
        "reasons": [
          "自動割り当てでは使用するIPの集合が変わり得ます。",
          "名前解決の期間では送信元IPを固定できません。",
          "利用する外部IPを明示して事前に共有できます。必要な容量も見積もります。",
          "取引先から見えるのは変換後の外部IPです。"
        ],
        "reference": "https://docs.cloud.google.com/nat/docs/public-nat"
      },
      {
        "number": 22,
        "category": "VPCの設計と計画",
        "prompt": "今後リージョンが増えても、計画した地域にだけサブネットを設け、IPv4範囲も自社で指定したい。新規VPCに選ぶモードは？",
        "choices": [
          "カスタムモード",
          "自動モード",
          "自動モードで名前だけ変更",
          "自動モードでログを有効化"
        ],
        "correct": 0,
        "reasons": [
          "必要な地域とアドレス範囲を選んで作成できます。",
          "新しいリージョンにもサブネットが自動追加されます。",
          "命名を変えても自動追加は続きます。",
          "記録の設定は作成範囲を変えません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/vpc"
      },
      {
        "number": 23,
        "category": "VPCの設計と計画",
        "prompt": "将来ピアリングする二つのVPCで、一方のサブネットに10.4.0.0/16を使います。他に割り当てがない場合、もう一方で重複しない候補は？",
        "choices": [
          "10.4.1.0/24",
          "10.4.128.0/17",
          "10.4.0.0/15",
          "10.5.0.0/16"
        ],
        "correct": 3,
        "reasons": [
          "先の範囲に含まれます。",
          "先の範囲の後半と重なります。",
          "10.4で始まる範囲も含むため重複します。",
          "第2オクテットが異なり範囲が分かれます。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/vpc-peering"
      },
      {
        "number": 24,
        "category": "VPCの設計と計画",
        "prompt": "Shared VPCで開発チームに開発用サブネットだけを使わせます。チームはVM作成権限を持っています。追加するネットワーク利用権限の最小範囲は？",
        "choices": [
          "ホストプロジェクト全体でネットワークユーザーを付与",
          "開発用サブネットだけにネットワークユーザーを付与",
          "組織全体のネットワーク管理者にする",
          "サービスプロジェクトの閲覧権限だけを付与"
        ],
        "correct": 1,
        "reasons": [
          "他のサブネットにも範囲が広がります。",
          "対象のサブネットに利用を限定できます。",
          "利用を超えて設定の管理まで許可します。",
          "ホスト側のサブネットを使う権限になりません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/shared-vpc"
      },
      {
        "number": 25,
        "category": "VPCの設計と計画",
        "prompt": "拠点とVPCを接続します。途中に小さなパケットしか通せない区間があります。断片化なしで送れるIPパケットの大きさを決める経路MTUは？",
        "choices": [
          "経路上のMTUの最大値",
          "各区間のMTUの平均値",
          "経路上のMTUの最小値",
          "各区間のMTUの合計値"
        ],
        "correct": 2,
        "reasons": [
          "小さい上限の区間で収まりません。",
          "平均より小さな区間を通れる保証がありません。",
          "全区間を通るため最も小さい上限に制約されます。",
          "一つのパケットの上限は足し合わせられません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/mtu"
      },
      {
        "number": 26,
        "category": "VPCの実装",
        "prompt": "既存サブネットのプライマリIPv4範囲10.8.0.0/24が不足しました。隣接範囲に空きがあり他の制約もありません。現在の割り当てを含めて拡張する案は？",
        "choices": [
          "10.8.0.0/25に変更する",
          "10.8.0.0/23に広げる",
          "10.9.0.0/24に置き換える",
          "10.8.1.0/24に置き換える"
        ],
        "correct": 1,
        "reasons": [
          "範囲が縮小します。",
          "現在の範囲と隣の10.8.1.0/24を含みます。",
          "既存範囲を含まず、拡張になりません。",
          "隣の範囲だけでは既存アドレスを維持できません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/subnets"
      },
      {
        "number": 27,
        "category": "VPCの実装",
        "prompt": "Private Services Accessを使うマネージドサービスを導入します。サービス提供側がサブネットを作るためのアドレスをどう確保しますか？",
        "choices": [
          "利用側VPCで重複のない専用の内部IP範囲を割り当てる",
          "既存VMの使用中アドレスを指定する",
          "外部ロードバランサ用IPを予約する",
          "DNSにサービス名を追加するだけ"
        ],
        "correct": 0,
        "reasons": [
          "提供側は割り当てられた範囲から必要なサブネットを確保します。",
          "利用中のアドレスと競合します。",
          "内部接続のアドレス範囲になりません。",
          "名前の登録では範囲を予約できません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/configure-private-services-access"
      },
      {
        "number": 28,
        "category": "VPCの実装",
        "prompt": "複数のVPCをNetwork Connectivity Centerで一元的に接続管理します。中央の管理リソースと各VPCの関係は？",
        "choices": [
          "VPCごとに孤立したハブを作るだけ",
          "サブネット名を全VPCで統一する",
          "各VPCでフローログを有効化するだけ",
          "ハブに各VPCをVPCスポークとして接続する"
        ],
        "correct": 3,
        "reasons": [
          "共通の接続関係ができません。",
          "名前の一致は接続を作りません。",
          "記録だけではネットワークは接続されません。",
          "ハブを中心に複数のスポークを管理できます。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/overview"
      },
      {
        "number": 29,
        "category": "VPCの実装",
        "prompt": "同じVMに適用される通常の静的ルートが二つあります。宛先は0.0.0.0/0と10.20.0.0/16で、ほかに該当経路はありません。10.20.3.4宛てはどちらを選びますか？",
        "choices": [
          "10.20.0.0/16",
          "0.0.0.0/0",
          "両経路に同じパケットを複製する",
          "どちらも選ばない"
        ],
        "correct": 0,
        "reasons": [
          "一致する宛先のうち、より長いプレフィックスが優先されます。",
          "より具体的な宛先があるためデフォルトは使いません。",
          "範囲が重なっても複製はしません。",
          "宛先は両範囲に含まれ、選択できます。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/routes"
      },
      {
        "number": 30,
        "category": "マネージドネットワークサービス",
        "prompt": "社内ドメインの正本をオンプレミスのDNSに残します。接続経路は確保済みです。VPCからそのドメインへの問い合わせを既存DNSへ送るCloud DNSの設定は？",
        "choices": [
          "空の限定公開ゾーンだけを作る",
          "転送ゾーンで既存DNSを転送先に指定する",
          "公開ゾーンに同名で登録する",
          "TTLを短くするだけ"
        ],
        "correct": 1,
        "reasons": [
          "既存DNSへの転送先がありません。",
          "該当ドメインの問い合わせを指定したサーバーに送れます。",
          "社内の正本へ問い合わせを転送する構成ではありません。",
          "問い合わせ先は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/dns/docs/zones/forwarding-zones"
      },
      {
        "number": 31,
        "category": "マネージドネットワークサービス",
        "prompt": "ロードバランサのヘルスチェックで、一時的な1回の失敗だけではバックエンドを異常と判定せず、連続3回の失敗で異常としたい。設定する項目は？",
        "choices": [
          "正常しきい値を3にする",
          "間隔を3秒にする",
          "異常しきい値を3にする",
          "タイムアウトを3秒にする"
        ],
        "correct": 2,
        "reasons": [
          "正常へ戻すための連続成功回数です。",
          "確認の頻度であり判定回数ではありません。",
          "異常へ切り替える連続失敗回数を決めます。",
          "1回の応答待ち時間を決めます。"
        ],
        "reference": "https://docs.cloud.google.com/load-balancing/docs/health-check-concepts"
      },
      {
        "number": 32,
        "category": "マネージドネットワークサービス",
        "prompt": "社内のUDPアプリを内部IPで負荷分散します。バックエンドで元のクライアントIPを確認でき、プロキシで接続を終端しない方式は？",
        "choices": [
          "内部アプリケーションロードバランサ",
          "外部パススルーネットワークロードバランサ",
          "内部プロキシネットワークロードバランサ",
          "内部パススルーネットワークロードバランサ"
        ],
        "correct": 3,
        "reasons": [
          "HTTP系のアプリ向けです。",
          "外部向けの入口になります。",
          "プロキシ型でありUDPのパススルー要件に合いません。",
          "UDPを扱い送信元IPを維持して転送できます。"
        ],
        "reference": "https://docs.cloud.google.com/load-balancing/docs/internal"
      },
      {
        "number": 33,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "HA VPNで対向側に独立したゲートウェイが2台あり、それぞれ外部IPが一つあります。Google側の片方のインターフェースが停止しても経路を残す設計は？",
        "choices": [
          "両方とも同じGoogle側インターフェースを使う",
          "トンネルを1本だけ作る",
          "異なるインターフェースからそれぞれ別の対向機器へトンネルを張る",
          "1本のトンネルに監視を追加するだけ"
        ],
        "correct": 2,
        "reasons": [
          "そのインターフェースが共通の障害点です。",
          "代替経路がありません。",
          "一方が停止しても他方の経路を利用できるよう冗長化できます。",
          "障害を検知できても別経路はできません。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies"
      },
      {
        "number": 34,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "Cloud RouterのBGPセッションで、自社が管理する特定の二つのプレフィックスだけを対向側へ通知したい。追加のサブネット範囲を自動で含めない構成は？",
        "choices": [
          "カスタム広告で対象の二つだけを指定する",
          "デフォルト広告のままにする",
          "全サブネットを含める設定も追加する",
          "BGPセッションを停止する"
        ],
        "correct": 0,
        "reasons": [
          "広告対象の範囲を明示できます。",
          "対象の二つに固定できません。",
          "予定外の範囲も広告され得ます。",
          "必要な範囲も通知できません。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/router/concepts/advertised-routes"
      },
      {
        "number": 35,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "Cloud Interconnectの物理接続を利用し、特定のVPCとリージョンへの論理接続を設定します。Cloud Routerと関連付けるリソースは？",
        "choices": [
          "DNS転送ゾーン",
          "Cloud NATの外部IP",
          "VPNトンネルだけ",
          "VLANアタッチメント"
        ],
        "correct": 3,
        "reasons": [
          "名前解決を転送する仕組みです。",
          "アドレス変換用のIPです。",
          "Interconnectの論理接続を定義するリソースではありません。",
          "物理接続上にVPCへの論理接続を構成します。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview"
      },
      {
        "number": 36,
        "category": "ネットワークの運用と監視",
        "prompt": "複数リージョンのVMやロードバランサ間で、どのリソース同士が通信しているかを図で把握したい。Network Intelligence Centerのどの機能を使いますか？",
        "choices": [
          "Cloud DNSのゾーン一覧",
          "Network Topology",
          "割り当て上限の一覧",
          "課金明細だけ"
        ],
        "correct": 1,
        "reasons": [
          "名前の管理単位を示す画面です。",
          "リソースと通信の関係をグラフで確認できます。",
          "リソース間の通信関係は示しません。",
          "利用料金から個々の接続関係は把握できません。"
        ],
        "reference": "https://docs.cloud.google.com/network-intelligence-center/docs/network-topology/concepts/overview"
      },
      {
        "number": 37,
        "category": "ネットワークの運用と監視",
        "prompt": "構成変更のたびに担当者が個別の通信ペアを指定せず、VPCの設定上の問題と改善のヒントを継続的に受け取りたい。どの機能が適切ですか？",
        "choices": [
          "手動で指定した1組のConnectivity Testsだけ",
          "Cloud CDNのキャッシュ無効化",
          "ログの保持期間延長",
          "Network Analyzer"
        ],
        "correct": 3,
        "reasons": [
          "その組以外の構成を広く自動分析する用途とは異なります。",
          "配信内容を更新する操作です。",
          "記録の保存だけでは構成の問題を分析できません。",
          "ネットワーク構成を自動分析し、検出事項や推奨事項を示します。"
        ],
        "reference": "https://docs.cloud.google.com/network-intelligence-center/docs/network-analyzer/overview"
      },
      {
        "number": 38,
        "category": "ネットワークの運用と監視",
        "prompt": "変更したファイアウォールポリシーの特定のルールが、業務通信の許可判断に使われたか確認したい。次回の接続に備えて何を設定しますか？",
        "choices": [
          "ルールの説明欄に変更日を書く",
          "構成変更の監査ログだけを確認する",
          "対象ルールのロギングを有効化する",
          "DNSの問い合わせログだけを有効にする"
        ],
        "correct": 2,
        "reasons": [
          "実際の接続記録は生成されません。",
          "設定操作と通信への適用は異なります。",
          "ルールに一致した接続の記録を確認できます。",
          "名前解決だけでは一致したルールは分かりません。"
        ],
        "reference": "https://docs.cloud.google.com/firewall/docs/firewall-rules-logging"
      },
      {
        "number": 39,
        "category": "ネットワークセキュリティ",
        "prompt": "同じVMの同じ受信通信に二つのVPCファイアウォールルールが一致します。優先度500が許可、優先度1000が拒否です。他のポリシーがない場合の判定は？",
        "choices": [
          "500の許可が適用される",
          "1000の拒否が数値の大きさで優先される",
          "異なる優先度でも常に拒否が勝つ",
          "最後に作った方が適用される"
        ],
        "correct": 0,
        "reasons": [
          "優先度の数値が小さいルールが先に適用されます。",
          "数値の比較方向が逆です。",
          "同じ優先度で競合する場合と異なります。",
          "作成順による判定ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/firewall/docs/firewalls"
      },
      {
        "number": 40,
        "category": "マネージドネットワークサービス",
        "prompt": "開発VPCから共通基盤VPCの名前解決順序を利用したい。指定ドメインの問い合わせを相手VPCで解決し、レコードの複製を避けるCloud DNSの機能は？",
        "choices": [
          "VPCネットワークピアリングだけ",
          "DNSピアリングゾーン",
          "開発側に同じレコードを手入力",
          "公開ゾーンのTTLを短くする"
        ],
        "correct": 1,
        "reasons": [
          "接続だけでは相手の限定公開ゾーンは共有されません。",
          "利用側から対象VPCの名前解決を使えます。",
          "二重管理になります。",
          "対象VPCに名前解決を委ねる設定ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/dns/docs/zones/zones-overview"
      },
      {
        "number": 41,
        "category": "ネットワークセキュリティ",
        "prompt": "Public NATを使うVMごとに外部接続数が大きく変動します。VMごとに最小値と最大値を決め、必要に応じて割り当てるポート数を増減する方式は？",
        "choices": [
          "静的ポート割り当て",
          "動的ポート割り当て",
          "外部IPの手動指定だけ",
          "フローログの集計間隔変更"
        ],
        "correct": 1,
        "reasons": [
          "VMの需要に応じた増減には向きません。",
          "設定した範囲内で使用状況に合わせて割り当てを調整します。",
          "送信元IPの指定とポート割り当て方式は別です。",
          "記録の粒度は変わりますがポート数は調整されません。"
        ],
        "reference": "https://docs.cloud.google.com/nat/docs/ports-and-addresses"
      },
      {
        "number": 42,
        "category": "VPCの設計と計画",
        "prompt": "リージョン外部アプリケーションロードバランサに必要なプロキシ専用サブネットを計画します。この範囲のIPを使うのは誰ですか？",
        "choices": [
          "Googleが管理するリージョン内のプロキシ",
          "サイトを訪問する一般利用者",
          "バックエンドの業務VM",
          "公開DNSの利用者"
        ],
        "correct": 0,
        "reasons": [
          "バックエンドに接続するプロキシ用の範囲です。",
          "利用者にこの内部IPを配る仕組みではありません。",
          "通常のVMはプロキシ専用範囲とは別に配置します。",
          "名前解決を行う端末のアドレスとは無関係です。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/subnets"
      },
      {
        "number": 43,
        "category": "VPCの設計と計画",
        "prompt": "自動モードのVPCをカスタムモードへ切り替える計画です。将来の切り戻しについて正しい説明は？",
        "choices": [
          "翌日には自動モードに戻せる",
          "サブネットを一つ削除すれば戻せる",
          "動的ルーティングをグローバルにすれば戻せる",
          "同じVPCを自動モードに戻すことはできない"
        ],
        "correct": 3,
        "reasons": [
          "時間経過で逆変換が可能にはなりません。",
          "サブネット数は逆変換の条件ではありません。",
          "経路の扱いを変えても作成モードは戻りません。",
          "自動からカスタムへの変更は一方向です。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/vpc"
      },
      {
        "number": 44,
        "category": "VPCの設計と計画",
        "prompt": "Private Services Accessで接続済みのVPCに、別部署のVPCを通常のピアリングで追加します。別部署からも同じ提供側の内部IPに自動で届くと考えてよいですか？",
        "choices": [
          "はい。同じ請求先なら届く",
          "いいえ。提供側との接続を含む中継は自動では成立しない",
          "はい。宛先の名前が解決できれば届く",
          "はい。同じリージョンなら届く"
        ],
        "correct": 1,
        "reasons": [
          "請求先の一致は通信経路を作りません。",
          "Private Services Accessはピアリングに基づき、別のピアリングを経由した推移的な接続は提供しません。",
          "名前解決とネットワークの到達性は別です。",
          "リージョンの一致だけでは中継されません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/private-services-access"
      },
      {
        "number": 45,
        "category": "VPCの設計と計画",
        "prompt": "GKEでPod用に/20を確保し、各ノードに重複しない/24を一つずつ割り当てます。他の制限を除き、この範囲を何ノード分に分割できますか？",
        "choices": [
          "4ノード",
          "8ノード",
          "16ノード",
          "256ノード"
        ],
        "correct": 2,
        "reasons": [
          "長さの差をそのまま個数にしています。",
          "これは差が3の場合です。",
          "プレフィックス長の差が4なので2の4乗個に分割できます。",
          "256は一つの/24に含まれるアドレス数です。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/alias-ips"
      },
      {
        "number": 46,
        "category": "VPCの実装",
        "prompt": "ピアリングしたVPCで、Bにある共有可能なカスタム静的ルートをA側に取り込みます。両側で対応する設定は？",
        "choices": [
          "Aでエクスポート、Bでインポート",
          "Bでエクスポート、Aでインポート",
          "両側でインポートだけ",
          "両側でエクスポートだけ"
        ],
        "correct": 1,
        "reasons": [
          "必要な向きと逆です。",
          "経路を提供する側と受け取る側で方向をそろえます。",
          "Bが経路を提供しません。",
          "Aが経路を取り込みません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/vpc-peering"
      },
      {
        "number": 47,
        "category": "VPCの実装",
        "prompt": "社内サーバーを来月作り直しても同じ内部IPv4を再利用したい。現在の一時的な内部IPを変更せずに確保するには？",
        "choices": [
          "現在のエフェメラル内部IPを静的内部IPへ昇格する",
          "IPを予約せずにVMを削除してから考える",
          "別の外部IPを予約する",
          "VMの表示名を記録するだけ"
        ],
        "correct": 0,
        "reasons": [
          "使用中の値を維持したまま予約できます。",
          "解放された値を再取得できる保証がありません。",
          "内部アドレスの維持にはなりません。",
          "名前を控えてもIPは予約されません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/reserve-static-internal-ip-address"
      },
      {
        "number": 48,
        "category": "VPCの実装",
        "prompt": "IPv4のカスタムモードVPCを新設し、VMを作る前にネットワークだけを準備します。リージョンごとのアドレス範囲を後日決めたい場合、可能な進め方は？",
        "choices": [
          "全リージョンのサブネットを先に作る必要がある",
          "最初に必ず自動モードで作る",
          "VMの作成が済むまでVPCは作れない",
          "サブネットなしでVPCを作り、必要になった時点でサブネットを追加する"
        ],
        "correct": 3,
        "reasons": [
          "使用しない地域まで作成する必要はありません。",
          "最初からカスタムモードを選べます。",
          "VPCはVMとは独立して作成できます。",
          "カスタムモードではサブネットの作成時期を選べます。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/using-vpc"
      },
      {
        "number": 49,
        "category": "VPCの実装",
        "prompt": "Serverless VPC Accessコネクタを新設します。既存のサブネットを明示的に指定する場合、適切なプライマリIPv4範囲と用途は？",
        "choices": [
          "コネクタ専用の/28",
          "VMと共有する/28",
          "コネクタ専用の/24",
          "複数のコネクタで一つの/28を共有"
        ],
        "correct": 0,
        "reasons": [
          "各コネクタに他のリソースと共有しない/28が必要です。",
          "長さが合っていても専用ではありません。",
          "広い範囲を指定するのではなく/28が必要です。",
          "コネクタごとに専用の範囲が必要です。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/configure-serverless-vpc-access"
      },
      {
        "number": 50,
        "category": "マネージドネットワークサービス",
        "prompt": "世界各地から一つの公開IPでHTTPSを受け付け、複数リージョンのバックエンドへ振り分けます。グローバルな外部アプリケーションロードバランサで公開IPとポートを指定するのは？",
        "choices": [
          "URLマップ",
          "グローバル転送ルール",
          "ヘルスチェック",
          "バックエンドサービスのタイムアウト"
        ],
        "correct": 1,
        "reasons": [
          "HTTPの内容から転送先を選びます。",
          "フロントエンドのIPとポートを指定し、対象プロキシに結び付けます。",
          "バックエンドの状態を確認します。",
          "処理待ち時間を設定します。"
        ],
        "reference": "https://docs.cloud.google.com/load-balancing/docs/https"
      },
      {
        "number": 51,
        "category": "マネージドネットワークサービス",
        "prompt": "オンプレミスの社内DNSから、接続済みVPCで利用できる限定公開の名前を問い合わせたい。Cloud DNS側で受け口を用意する機能は？",
        "choices": [
          "アウトバウンドサーバーポリシー",
          "公開ゾーンへの移行",
          "インバウンドサーバーポリシー",
          "DNSクエリのログ記録だけ"
        ],
        "correct": 2,
        "reasons": [
          "VPC側から代替DNSへ問い合わせる向きです。",
          "名前を社内に限定する条件が失われます。",
          "社内DNSの転送先にできる受信エントリポイントを用意します。",
          "問い合わせの受け口は作られません。"
        ],
        "reference": "https://docs.cloud.google.com/dns/docs/server-policies-overview"
      },
      {
        "number": 52,
        "category": "マネージドネットワークサービス",
        "prompt": "Cloud CDNで、配信元が有効なキャッシュ指示を付けた成功応答だけをキャッシュ対象としたい。選ぶモードは？",
        "choices": [
          "CACHE_ALL_STATIC",
          "FORCE_CACHE_ALL",
          "CDNを無効にする",
          "USE_ORIGIN_HEADERS"
        ],
        "correct": 3,
        "reasons": [
          "明示的な指示がない静的コンテンツも対象になり得ます。",
          "配信元の指示を必須とする運用に合いません。",
          "キャッシュしたい応答も対象外になります。",
          "配信元の有効なキャッシュヘッダーを必要とします。"
        ],
        "reference": "https://docs.cloud.google.com/cdn/docs/caching"
      },
      {
        "number": 53,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "拠点ルーターがBGPで社内のプレフィックスをCloud Routerに通知しました。Google Cloud側でその情報を使って生成するものは？",
        "choices": [
          "サブネット",
          "DNSのAレコード",
          "動的ルート",
          "外部IPアドレス"
        ],
        "correct": 2,
        "reasons": [
          "経路を学習してもVPC内に同じアドレス範囲を作りません。",
          "プレフィックスの通知はホスト名の登録ではありません。",
          "BGPで学習した経路情報をVPCの転送に利用できます。",
          "経路の受信はIPの予約ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/router/concepts/overview"
      },
      {
        "number": 54,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "既存のCloud Interconnect経由で拠点とVPCを結んでいます。この経路上でIPsecによる暗号化を追加したい。適した構成は？",
        "choices": [
          "HA VPN over Cloud Interconnect",
          "VLANアタッチメントの名前変更",
          "BGPで広告する範囲の追加",
          "回線容量の増加だけ"
        ],
        "correct": 0,
        "reasons": [
          "Interconnectの接続上にIPsecトンネルを構成できます。",
          "暗号化の方式は変わりません。",
          "通知する宛先が増えるだけです。",
          "帯域を増やしても暗号化は追加されません。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/ha-vpn-interconnect"
      },
      {
        "number": 55,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "Google Cloudと別のクラウド事業者のネットワークを専用の物理接続で結び、自社拠点経由の転送を減らしたい。対応拠点で選べるサービスは？",
        "choices": [
          "VPCネットワークピアリング",
          "Cloud CDN",
          "Cloud Routerだけ",
          "Cross-Cloud Interconnect"
        ],
        "correct": 3,
        "reasons": [
          "Google CloudのVPC間の接続に使います。",
          "コンテンツ配信用です。",
          "経路交換の設定だけでは物理接続はできません。",
          "Google Cloudと別のクラウドのネットワーク間を直接接続できます。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/cci-overview"
      },
      {
        "number": 56,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "Cloud Interconnectの対応するBGPセッションで対向ルーターとの転送経路の障害を早く検知したい。双方で対応を確認したうえで併用する仕組みは？",
        "choices": [
          "DNSのTTL短縮",
          "VLANの帯域増加",
          "BFD",
          "キャッシュの無効化"
        ],
        "correct": 2,
        "reasons": [
          "名前解決結果の有効期間が変わります。",
          "障害検出用の信号は追加されません。",
          "双方向の疎通状態を短い間隔で確認し、障害検出を速めます。",
          "配信データの更新に使う操作です。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/router/concepts/bfd"
      },
      {
        "number": 57,
        "category": "ネットワークの運用と監視",
        "prompt": "Cloud DNSでクエリログを有効にしました。同じ名前に繰り返し問い合わせたのに、記録数が試行数より少なくなりました。既定の挙動として考えられる理由は？",
        "choices": [
          "成功した応答はすべて記録されない",
          "名前ごとに永久に1件だけ記録される",
          "ログ件数の差は必ず通信断を意味する",
          "キャッシュから返した応答は通常記録されない"
        ],
        "correct": 3,
        "reasons": [
          "正常な問い合わせも記録されます。",
          "キャッシュの有効期間などにより再び記録され得ます。",
          "キャッシュの影響だけでも件数に差が生じ得ます。",
          "同じ名前への試行が毎回ログになるとは限りません。"
        ],
        "reference": "https://docs.cloud.google.com/dns/docs/monitoring"
      },
      {
        "number": 58,
        "category": "ネットワークの運用と監視",
        "prompt": "Cloud NATで利用できるポートがなくパケットが破棄された記録を集めます。正常な新規接続の記録は不要です。選ぶログフィルタは？",
        "choices": [
          "変換のみ",
          "変換とエラーの両方",
          "エラーのみ",
          "ログ無効"
        ],
        "correct": 2,
        "reasons": [
          "正常な接続を記録する側です。",
          "不要な新規接続の記録も含まれます。",
          "ポート不足による破棄を記録し、新規接続の変換記録を省けます。",
          "必要な破棄記録も取れません。"
        ],
        "reference": "https://docs.cloud.google.com/nat/docs/monitoring"
      },
      {
        "number": 59,
        "category": "ネットワークセキュリティ",
        "prompt": "Cloud Armorの新しいルールを本番に適用する前に、正規利用者のリクエストまで対象にならないか、動作を変えずに確認したい。どの機能を使いますか？",
        "choices": [
          "ルールのプレビュー",
          "直ちに拒否を強制する",
          "ルールを削除して監視する",
          "DNSのTTLを延長する"
        ],
        "correct": 0,
        "reasons": [
          "ルールを強制せずに一致状況を確認できます。",
          "対象の利用者に影響が出ます。",
          "そのルールの一致状況を評価できません。",
          "リクエストの評価方法は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/armor/docs/security-policy-overview"
      },
      {
        "number": 60,
        "category": "ネットワークセキュリティ",
        "prompt": "同じ受信通信に対して、同じ優先度のVPCファイアウォールルールで許可と拒否が一致しました。他のルールがない場合に適用されるのは？",
        "choices": [
          "許可",
          "拒否",
          "先に作ったルール",
          "ルール名の辞書順で先のもの"
        ],
        "correct": 1,
        "reasons": [
          "許可が必ず先に評価されるわけではありません。",
          "同じ優先度で競合する場合は拒否が優先されます。",
          "作成日時では決まりません。",
          "ルール名による優先順位ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/firewall/docs/firewalls"
      },
      {
        "number": 61,
        "category": "VPCの設計と計画",
        "prompt": "二つのVPCをピアリングする設計で、接続後の通信ルール管理についてチーム間で合意すべきことは？",
        "choices": [
          "片方のルールが自動で複製される",
          "両側の設定をそれぞれ確認し必要な通信だけを許可する",
          "名前が同じルールだけが同期する",
          "接続後はルール管理が不要になる"
        ],
        "correct": 1,
        "reasons": [
          "ピアリングはファイアウォールルールを交換しません。",
          "経路の共有と通信許可は別であり、各VPCの管理方針に沿った確認が必要です。",
          "名前をそろえても同期されません。",
          "接続後も各VPCのルールが適用されます。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/vpc-peering"
      },
      {
        "number": 62,
        "category": "VPCの設計と計画",
        "prompt": "VMの主内部IPv4と追加のエイリアスIPを計画します。通常のサブネットのセカンダリIPv4範囲を使えるのはどれですか？",
        "choices": [
          "エイリアスIP",
          "VMの主内部IPv4",
          "外部公開用のIPv4",
          "グローバル外部転送ルールのIP"
        ],
        "correct": 0,
        "reasons": [
          "セカンダリ範囲はエイリアスIPの割り当てに使えます。",
          "主アドレスはプライマリ範囲から取得します。",
          "サブネット内部の追加範囲とは別です。",
          "リージョン内のセカンダリ範囲からは取得しません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/subnets"
      },
      {
        "number": 63,
        "category": "VPCの設計と計画",
        "prompt": "複数のネットワークインターフェースがあるVMで、OSの経路設定は初期状態です。直接接続されたサブネット以外に向かう通常のデフォルト経路はどれに対応しますか？",
        "choices": [
          "最後に追加したインターフェース",
          "すべてのインターフェースを順番に使用",
          "最も空き帯域が多いもの",
          "nic0"
        ],
        "correct": 3,
        "reasons": [
          "追加順に既定経路が移るわけではありません。",
          "自動的に均等分散する設定ではありません。",
          "帯域を測って既定経路を選ぶ仕組みではありません。",
          "既定経路は最初のインターフェースに関連付けられます。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/multiple-interfaces-concepts"
      },
      {
        "number": 64,
        "category": "VPCの設計と計画",
        "prompt": "Private Service Connectで公開されたサービスを利用します。利用側が独自URLや高度なトラフィック制御をロードバランサで提供したい場合、適した形は？",
        "choices": [
          "単独のエンドポイントだけ",
          "Private Service Connectバックエンド",
          "提供側から接続を開始するインターフェース",
          "DNSのTTL変更だけ"
        ],
        "correct": 1,
        "reasons": [
          "直接接続だけでは指定したロードバランサ機能を提供できません。",
          "利用側のロードバランサの機能を組み合わせられます。",
          "想定している接続方向が逆です。",
          "配信制御の仕組みは追加されません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/private-service-connect"
      },
      {
        "number": 65,
        "category": "VPCの設計と計画",
        "prompt": "世界各地の利用者向けに、費用の最小化よりもGoogleのグローバルネットワークを活用した通信性能を重視します。Network Service Tiersの選択は？",
        "choices": [
          "Standard Tier",
          "Cloud StorageのStandard",
          "Premium Tier",
          "VMのマシンタイプだけを変更"
        ],
        "correct": 2,
        "reasons": [
          "コストを重視する選択です。",
          "データの保管クラスです。",
          "Googleのネットワークを広く利用し性能を重視する選択です。",
          "インターネットとの通信経路の階層は変わりません。"
        ],
        "reference": "https://docs.cloud.google.com/network-tiers/docs/overview"
      },
      {
        "number": 66,
        "category": "VPCの実装",
        "prompt": "東京リージョンの内部ロードバランサで提供するサービスをPrivate Service Connectで公開します。提供側の専用サブネットはどこに作りますか？",
        "choices": [
          "大阪リージョンだけ",
          "ロードバランサと同じ東京リージョン",
          "利用者の所在地ごとに海外だけ",
          "グローバルなサブネットを一つ"
        ],
        "correct": 1,
        "reasons": [
          "提供側のロードバランサと地域が一致しません。",
          "公開するサービスのロードバランサと同じ地域に専用範囲を設けます。",
          "利用者の所在地では決まりません。",
          "サブネットはリージョン単位です。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/configure-private-service-connect-producer"
      },
      {
        "number": 67,
        "category": "VPCの実装",
        "prompt": "同じ宛先への通信でも、送信元のIP範囲によって通過させる社内の検査経路を分けたい。VPCで送信元も経路選択条件に使える機能は？",
        "choices": [
          "ポリシーベースのルート",
          "宛先だけを指定した通常の静的ルート",
          "DNSの別名レコード",
          "VPCフローログ"
        ],
        "correct": 0,
        "reasons": [
          "送信元や宛先などを条件に転送先を指定できます。",
          "同じ宛先の通信を送信元で分けられません。",
          "名前の対応を設定する機能です。",
          "通信を記録しても転送経路は決めません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/policy-based-routes"
      },
      {
        "number": 68,
        "category": "VPCの実装",
        "prompt": "GKEで同じ名前の問い合わせが多数のPodから繰り返し発生します。DNS応答を各ノードの近くに保持し、上流への問い合わせを減らすには？",
        "choices": [
          "Podのログ保持期間を延ばす",
          "DNSのTTLを常にゼロにする",
          "PodのIP範囲だけ拡張する",
          "NodeLocal DNSCache"
        ],
        "correct": 3,
        "reasons": [
          "DNS応答は保存されません。",
          "応答を再利用しにくくなります。",
          "名前解決の負荷対策にはなりません。",
          "各ノードでキャッシュを利用できます。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/nodelocal-dns-cache"
      },
      {
        "number": 69,
        "category": "VPCの実装",
        "prompt": "移行期間中、同じVMのネットワークインターフェースでIPv4とIPv6を併用します。対応するサブネットとインターフェースで使う構成は？",
        "choices": [
          "デュアルスタック",
          "IPv4のみ",
          "IPv6のみ",
          "IPv4のセカンダリ範囲だけ追加"
        ],
        "correct": 0,
        "reasons": [
          "両方のIPバージョンを同時に利用できます。",
          "IPv6アドレスを持てません。",
          "IPv4アドレスを同じインターフェースに持てません。",
          "IPv6を使える設定にはなりません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/ipv6-support"
      },
      {
        "number": 70,
        "category": "マネージドネットワークサービス",
        "prompt": "HTTPでアクセスした利用者のブラウザにHTTPSのURLへ移動してもらいたい。外部アプリケーションロードバランサのHTTP側で行う処理は？",
        "choices": [
          "バックエンドとの接続だけHTTPSにする",
          "HTTPSへのリダイレクトを返す",
          "証明書を登録するだけ",
          "DNSで同じIPを再回答する"
        ],
        "correct": 1,
        "reasons": [
          "ブラウザと入口の間はHTTPのままです。",
          "ブラウザに新しいURLへの再要求を促せます。",
          "HTTPの要求に移動先を通知できません。",
          "通信方式は切り替わりません。"
        ],
        "reference": "https://docs.cloud.google.com/load-balancing/docs/https/setting-up-http-https-redirect"
      },
      {
        "number": 71,
        "category": "マネージドネットワークサービス",
        "prompt": "Cloud DNSで二つの配信先に対し、DNS応答をおおむね3対1の比率で振り分けたい。適したポリシーは？",
        "choices": [
          "地理的位置だけで選択",
          "障害時だけ予備へ切り替え",
          "重み付きラウンドロビン",
          "TTLだけ短縮"
        ],
        "correct": 2,
        "reasons": [
          "地域による選択であり比率の指定ではありません。",
          "平常時の比率を指定する方式ではありません。",
          "応答の比率を重みで調整します。キャッシュのため実リクエスト比は一致するとは限りません。",
          "二つの応答の重みは設定されません。"
        ],
        "reference": "https://docs.cloud.google.com/dns/docs/routing-policies-overview"
      },
      {
        "number": 72,
        "category": "マネージドネットワークサービス",
        "prompt": "Cloud Runサービスを外部アプリケーションロードバランサのバックエンドとして登録します。VMを直接指定せず、サービスを参照するグループは？",
        "choices": [
          "ゾーンNEGのVMのIPとポート",
          "マネージドインスタンスグループ",
          "Cloud DNSのレコードセット",
          "サーバーレスNEG"
        ],
        "correct": 3,
        "reasons": [
          "VM上のエンドポイントを直接指定する方式です。",
          "VM群を管理するためのものです。",
          "名前解決に使う情報です。",
          "Cloud Runなどのサービスをバックエンドとして参照できます。"
        ],
        "reference": "https://docs.cloud.google.com/load-balancing/docs/negs"
      },
      {
        "number": 73,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "同じ都市圏でDedicated Interconnectの接続を二重化します。一方のエッジ可用性ドメイン全体の停止に備え、接続拠点の表で何を確認しますか？",
        "choices": [
          "接続の表示名が違うことだけ",
          "同じ回線上のVLAN番号が違うことだけ",
          "二つの接続が異なるエッジ可用性ドメインを使うこと",
          "両方の回線の速度が同じことだけ"
        ],
        "correct": 2,
        "reasons": [
          "名前から設備の独立性は分かりません。",
          "物理回線の障害は共通です。",
          "一つのドメインに共通する障害の影響を分けられます。",
          "容量と障害範囲は別です。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/choosing-colocation-facilities"
      },
      {
        "number": 74,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "対向ルーターから広告されない拠点側の特定プレフィックスを、合意済みのBGPセッションに関連付けてCloud Router側に明示的に登録したい。使う設定は？",
        "choices": [
          "カスタム学習ルート",
          "カスタム広告ルート",
          "DNS転送先",
          "ロードバランサの重み"
        ],
        "correct": 0,
        "reasons": [
          "対向側から受け取る経路を補う形で指定できます。",
          "こちらから相手に通知する方向です。",
          "名前解決の問い合わせ先です。",
          "バックエンドへの配分に関する設定です。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/router/concepts/learned-routes"
      },
      {
        "number": 75,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "Cloud Router全体に設定した広告内容を、今後の変更も含めて新しいBGPセッションに引き継がせたい。セッション側で選ぶモードは？",
        "choices": [
          "カスタム広告で現在値だけ複製する",
          "特定の範囲だけを個別に広告する",
          "カスタム学習ルートを指定する",
          "デフォルト広告モード"
        ],
        "correct": 3,
        "reasons": [
          "ルーター側を変更しても自動追従しません。",
          "セッション独自の設定になります。",
          "受け取る方向の経路に関する設定です。",
          "ルーター側の広告設定に従います。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/router/concepts/advertised-routes"
      },
      {
        "number": 76,
        "category": "ネットワークの運用と監視",
        "prompt": "定期棚卸しで、長期間使用されていない可能性のあるファイアウォールルールを見つけ、担当者と必要性を再確認します。どの機能を使いますか？",
        "choices": [
          "Cloud CDNのキャッシュ統計",
          "DNSゾーンの一覧",
          "Firewall Insights",
          "Cloud Routerの広告一覧"
        ],
        "correct": 2,
        "reasons": [
          "配信内容の再利用状況です。",
          "ルールの利用状況は分かりません。",
          "利用状況から見直し候補を探せます。季節業務なども確認して判断します。",
          "経路の通知内容だけでは判断できません。"
        ],
        "reference": "https://docs.cloud.google.com/network-intelligence-center/docs/firewall-insights/concepts/overview"
      },
      {
        "number": 77,
        "category": "ネットワークの運用と監視",
        "prompt": "VPCフローログを基に、大きな転送量を占める送信元と宛先を期間別に集計し、会話単位で比較したい。対象の機能は？",
        "choices": [
          "Cloud DNSのゾーン管理",
          "Cloud RouterのBGP状態",
          "証明書の有効期限一覧",
          "Flow Analyzer"
        ],
        "correct": 3,
        "reasons": [
          "名前の対応を管理する画面です。",
          "経路交換の状態だけでは転送量を比較できません。",
          "通信量の記録ではありません。",
          "フローログを集計して通信の傾向や上位の組み合わせを調べられます。"
        ],
        "reference": "https://docs.cloud.google.com/network-intelligence-center/docs/flow-analyzer/overview"
      },
      {
        "number": 78,
        "category": "ネットワークの運用と監視",
        "prompt": "Connectivity Testsで構成分析の結果は到達可能でしたが、実際の通信状態も調べたい。対応する接続パターンで追加される分析は？",
        "choices": [
          "請求先アカウントの照合",
          "構成図の保存だけ",
          "ライブデータプレーン分析",
          "DNSレコードの有効期限確認だけ"
        ],
        "correct": 2,
        "reasons": [
          "実通信の確認にはなりません。",
          "保存しても通信は検証されません。",
          "実際にテストパケットを送って接続状態を確認します。",
          "実際の転送経路の検証には足りません。"
        ],
        "reference": "https://docs.cloud.google.com/network-intelligence-center/docs/connectivity-tests/concepts/overview"
      },
      {
        "number": 79,
        "category": "ネットワークセキュリティ",
        "prompt": "公開サイトの通常のリクエスト傾向を学習し、アプリケーション層で異常なトラフィックを検知して保護ルールの候補を得たい。Cloud Armorのどの機能が適切ですか？",
        "choices": [
          "Adaptive Protection",
          "Cloud CDNのキャッシュ無効化",
          "Cloud NATのポート割り当て",
          "DNSピアリング"
        ],
        "correct": 0,
        "reasons": [
          "トラフィックの特徴を分析し、異常の通知や対策候補を提供します。",
          "古い配信内容を取り除く操作です。",
          "外向き通信の変換に使います。",
          "名前解決の連携に使います。"
        ],
        "reference": "https://docs.cloud.google.com/armor/docs/adaptive-protection-overview"
      },
      {
        "number": 80,
        "category": "ネットワークセキュリティ",
        "prompt": "社内のクラウド業務環境から外部のWebサービスへ向かうHTTPとHTTPS通信を、許可する宛先のポリシーで一元管理したい。マネージドな送信プロキシは？",
        "choices": [
          "Cloud NATだけ",
          "Secure Web Proxy",
          "外部向けサイトのCloud Armorポリシー",
          "Cloud DNSの問い合わせログだけ"
        ],
        "correct": 1,
        "reasons": [
          "アドレス変換だけではWebプロキシの制御になりません。",
          "外向きWeb通信にポリシーを適用できます。",
          "公開サービスが受ける要求を保護する用途です。",
          "記録するだけでは通信を制御できません。"
        ],
        "reference": "https://docs.cloud.google.com/secure-web-proxy/docs/overview"
      },
      {
        "number": 81,
        "category": "マネージドネットワークサービス",
        "prompt": "Cloud DNSで問い合わせ元の地理的な位置に応じて、同じホスト名に対し地域別の接続先を返します。選ぶルーティングポリシーは？",
        "choices": [
          "重み付きラウンドロビン",
          "フェイルオーバー",
          "地理位置情報",
          "TTLの短縮"
        ],
        "correct": 2,
        "reasons": [
          "応答の比率を制御します。",
          "主系の障害時に予備へ切り替える用途です。",
          "送信元の地理的位置に対応する応答を指定できます。",
          "キャッシュ期間だけでは地域別の応答を設定できません。"
        ],
        "reference": "https://docs.cloud.google.com/dns/docs/routing-policies-overview"
      },
      {
        "number": 82,
        "category": "マネージドネットワークサービス",
        "prompt": "公開を終了した画像への同じ要求が集中しています。Cloud CDNで404応答を短時間だけ再利用し、配信元の負荷を抑えるには？",
        "choices": [
          "ネガティブキャッシュ",
          "DNSのTTLだけ延長",
          "キャッシュを毎回無効化",
          "配信元のログを削除"
        ],
        "correct": 0,
        "reasons": [
          "404など対象のエラー応答にキャッシュ期間を設定できます。",
          "名前解決の結果とHTTP応答は別です。",
          "再利用できず配信元への問い合わせが増えます。",
          "記録を消しても要求数は減りません。"
        ],
        "reference": "https://docs.cloud.google.com/cdn/docs/using-negative-caching"
      },
      {
        "number": 83,
        "category": "マネージドネットワークサービス",
        "prompt": "合成データだけの検証環境で、読み取り専用APIの要求のコピーを新版にも送り、利用者には旧版の応答だけを返します。グローバル外部アプリケーションロードバランサで使う機能は？",
        "choices": [
          "重み付き振り分け",
          "HTTPSリダイレクト",
          "URL書き換えだけ",
          "リクエストミラーリング"
        ],
        "correct": 3,
        "reasons": [
          "一部の利用者に新版の応答が返ります。",
          "クライアントに再要求を促します。",
          "転送先のパスなどを変えるだけではコピーしません。",
          "副系にコピーを送り、その応答を利用者には返しません。"
        ],
        "reference": "https://docs.cloud.google.com/load-balancing/docs/https/traffic-management-global"
      },
      {
        "number": 84,
        "category": "ネットワークの運用と監視",
        "prompt": "VPCフローログで、同じ通信の変化をより細かい時間単位で比較したい。サンプリングされた通信を一つの記録にまとめる時間を変えるには？",
        "choices": [
          "保存期間を短縮",
          "集約間隔を短縮",
          "メタデータを除外",
          "ダッシュボード名を変更"
        ],
        "correct": 1,
        "reasons": [
          "記録が残る期間だけが変わります。",
          "同じ通信をまとめる時間幅が短くなります。全パケットの記録にはなりません。",
          "付加情報と時間の分解能は別です。",
          "表示名は記録単位に影響しません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/flow-logs"
      },
      {
        "number": 85,
        "category": "VPCの設計と計画",
        "prompt": "開発用と本番用に別々のShared VPCホストプロジェクトがあります。一つのサービスプロジェクトを両方のホストに同時に関連付ける計画は成立しますか？",
        "choices": [
          "同じ組織なら成立する",
          "両ホストの利用地域を分ければ成立する",
          "両方の管理者が同じなら成立する",
          "成立しない。サービスプロジェクトが接続できるホストは一つ"
        ],
        "correct": 3,
        "reasons": [
          "組織が同じでも上限は変わりません。",
          "プロジェクトの関連付けはリージョン別ではありません。",
          "担当者の兼務と関連付けの上限は別です。",
          "複数のホストを用意できても、一つのサービスプロジェクトの関連付け先は一つです。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/shared-vpc"
      },
      {
        "number": 86,
        "category": "VPCの設計と計画",
        "prompt": "標準の自動モードVPC同士をピアリングしたいと相談されました。初期状態で接続できない理由は？",
        "choices": [
          "プロジェクト名が異なるため",
          "自動割り当てのサブネット範囲が互いに重なるため",
          "両方にインターネット向けの既定経路があるため",
          "VMがまだ存在しないため"
        ],
        "correct": 1,
        "reasons": [
          "異なるプロジェクトのVPCも接続できます。",
          "同じアドレス計画で生成された範囲は重複し、ピアリングの条件を満たしません。",
          "既定経路の存在自体は原因ではありません。",
          "VMを用意しても範囲の重複は解決しません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/vpc-peering"
      },
      {
        "number": 87,
        "category": "VPCの設計と計画",
        "prompt": "通常の外部IPv6対応サブネットのアドレス計画で、サブネット全体と、その中のVMのインターフェースに割り当てる外部IPv6範囲の組み合わせは？",
        "choices": [
          "サブネット/96、インターフェース/64",
          "どちらも/64",
          "サブネット/64、インターフェース/96",
          "サブネット/64、インターフェース/128"
        ],
        "correct": 2,
        "reasons": [
          "インターフェースの範囲が親より大きくなります。",
          "一つのインターフェースにサブネット全体を割り当てません。",
          "サブネットの範囲を分けて各インターフェースに/96を割り当てます。",
          "/128は単一アドレスで、割り当て範囲とは異なります。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/subnets"
      },
      {
        "number": 88,
        "category": "VPCの設計と計画",
        "prompt": "管理サービス側から、利用企業が許可したVPC内のデータソースへ接続を開始したい。接続を利用側が承認するPrivate Service Connectの構成は？",
        "choices": [
          "Private Service Connectインターフェース",
          "利用側から公開サービスへ向かうエンドポイントだけ",
          "利用側ロードバランサのPSCバックエンドだけ",
          "DNSの転送ゾーンだけ"
        ],
        "correct": 0,
        "reasons": [
          "提供側のサービスから利用側VPCへ接続を開始できる仕組みです。",
          "接続の開始方向が逆です。",
          "提供サービス側を宛先にする仕組みです。",
          "名前解決だけではデータ通信の経路はできません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/private-service-connect"
      },
      {
        "number": 89,
        "category": "VPCの実装",
        "prompt": "同じVMに適用される通常の静的ルートが二つあり、宛先範囲は同じです。どちらも有効で優先度は100と500です。他の候補がない場合は？",
        "choices": [
          "500の経路を優先する",
          "必ず半分ずつ流す",
          "100の経路を優先する",
          "先に登録した経路を使う"
        ],
        "correct": 2,
        "reasons": [
          "数値が大きいほど優先度は低くなります。",
          "二つの優先度が異なります。",
          "同じ宛先範囲で比較する場合、数値の小さい方が高い優先度です。",
          "登録順では決まりません。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/using-routes"
      },
      {
        "number": 90,
        "category": "VPCの実装",
        "prompt": "仮想アプライアンスVMを静的ルートの次ホップにする設計です。次ホップを内部IPv4で指定するとき、エイリアスIPと主IPのどちらを選びますか？",
        "choices": [
          "エイリアス範囲内の任意のIP",
          "VMの外部IP",
          "サブネットの予約済みゲートウェイIP",
          "対象インターフェースの主内部IPv4"
        ],
        "correct": 3,
        "reasons": [
          "そのIPを指定しても有効な次ホップとして転送に使われません。",
          "内部IPv4による指定という要件に合いません。",
          "対象VMのインターフェースを指定できません。",
          "次ホップとして認識される主内部IPv4を使い、転送設定も確認します。"
        ],
        "reference": "https://docs.cloud.google.com/vpc/docs/alias-ip"
      },
      {
        "number": 91,
        "category": "VPCの実装",
        "prompt": "Network Connectivity Centerで、拠点との既存HA VPNトンネルをハブに関連付けます。どの種類のスポークを使いますか？",
        "choices": [
          "HA VPNトンネルを使用するハイブリッドスポーク",
          "VPCスポークだけ",
          "VLANアタッチメントを使うスポーク",
          "ルーターアプライアンスのスポーク"
        ],
        "correct": 0,
        "reasons": [
          "拠点との接続リソースをハブに関連付けられます。",
          "VPC自体を関連付ける形式です。",
          "Interconnectの接続を扱う形式です。",
          "ルーターとして動くVMを使う形式です。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/overview"
      },
      {
        "number": 92,
        "category": "VPCの実装",
        "prompt": "GKEのIngressで社内向けHTTPアプリを公開します。外部の公開IPを使わず、VPCの内部アドレスで受け付ける構成は？",
        "choices": [
          "外部アプリケーションロードバランサ用のIngress",
          "内部アプリケーションロードバランサ用のIngress",
          "Podごとの一時IPを社内に通知する",
          "NodeLocal DNSCacheだけを設定する"
        ],
        "correct": 1,
        "reasons": [
          "外部向けの入口になります。",
          "HTTPのルーティングを内部の入口で利用できます。",
          "入れ替えで変わるIPでありIngressの入口がありません。",
          "名前解決のキャッシュはHTTPを振り分けません。"
        ],
        "reference": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/ingress"
      },
      {
        "number": 93,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "Partner Interconnectで、通信事業者にCloud RouterとのBGPセッションの管理を任せる契約です。接続方式は？",
        "choices": [
          "レイヤ3接続",
          "レイヤ2接続",
          "VPCピアリング",
          "Cloud NAT"
        ],
        "correct": 0,
        "reasons": [
          "通信事業者がCloud RouterとのBGPを担当します。",
          "利用企業のルーターがCloud RouterとのBGPを担当します。",
          "通信事業者を介した拠点接続の契約方式ではありません。",
          "アドレス変換の仕組みです。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/partner-overview"
      },
      {
        "number": 94,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "Cloud Routerで対向側から受け入れるBGP経路の条件を管理します。自社から広告する経路には影響させず、受信方向にだけ適用するのは？",
        "choices": [
          "エクスポートのBGPルートポリシー",
          "DNSのインバウンドポリシー",
          "インポートのBGPルートポリシー",
          "VMの受信ファイアウォールルール"
        ],
        "correct": 2,
        "reasons": [
          "対向側へ広告する経路を評価します。",
          "DNS問い合わせを受けるための設定です。",
          "対向側から受信した経路を評価できます。",
          "パケットの許可と経路情報の受け入れは別です。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/router/concepts/bgp-route-policies-overview"
      },
      {
        "number": 95,
        "category": "ハイブリッドとマルチクラウド接続",
        "prompt": "拠点のVPN機器を更新してGoogle CloudのHA VPNと接続します。経路交換のために対向機器が対応すべき方式は？",
        "choices": [
          "静的ルートのみ",
          "BGPによる動的ルーティング",
          "OSPFだけ",
          "DNSのゾーン転送"
        ],
        "correct": 1,
        "reasons": [
          "HA VPNでは動的ルーティングが必要です。",
          "HA VPNはCloud RouterとBGPで経路を交換します。",
          "Cloud Routerと直接BGPセッションを張れません。",
          "名前情報の同期であり経路交換ではありません。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/choosing-networks-routing"
      },
      {
        "number": 96,
        "category": "ネットワークの運用と監視",
        "prompt": "拠点から一時的に接続できなかったという報告がありました。Cloud Routerで特定のBGPピアとのセッションが切断し、再び確立した時刻を調べる資料は？",
        "choices": [
          "現在の広告プレフィックス一覧だけ",
          "DNSレコード一覧",
          "回線の契約容量",
          "Cloud RouterのBGPピアの状態変化ログ"
        ],
        "correct": 3,
        "reasons": [
          "過去の切断時刻までは分かりません。",
          "ルーター間のセッション履歴ではありません。",
          "実際の切断や復旧時刻を記録しません。",
          "ピアごとの接続状態の変化を時刻とともに確認できます。"
        ],
        "reference": "https://docs.cloud.google.com/network-connectivity/docs/router/how-to/viewing-logs-metrics"
      },
      {
        "number": 97,
        "category": "ネットワークの運用と監視",
        "prompt": "Performance Dashboardのリージョン間遅延の中央値が20ミリ秒でした。利用者に結果を共有する際の正しい解釈は？",
        "choices": [
          "全測定値が20ミリ秒以下",
          "測定値を小さい順に並べた中央の値が20ミリ秒",
          "最も頻繁に観測された値が必ず20ミリ秒",
          "アプリの処理を含む応答時間が必ず20ミリ秒"
        ],
        "correct": 1,
        "reasons": [
          "最大値については判断できません。",
          "中央値は分布の中央を示します。",
          "最頻値と中央値は別です。",
          "ネットワーク遅延だけでは処理時間を含む応答は決まりません。"
        ],
        "reference": "https://docs.cloud.google.com/network-intelligence-center/docs/performance-dashboard/concepts/overview"
      },
      {
        "number": 98,
        "category": "ネットワークセキュリティ",
        "prompt": "Cloud Armorで通常のアクセスを維持しつつ、設定したレートを超えた分だけ制限したい。しきい値超過後に一定期間まとめて拒否する方式は避けます。適切なアクションは？",
        "choices": [
          "スロットリング",
          "レートベースの禁止",
          "プレビューだけ",
          "すべて許可"
        ],
        "correct": 0,
        "reasons": [
          "しきい値に応じて超過分を制御します。",
          "禁止期間を設けて対象からの要求を拒否する動作です。",
          "一致状況を確認できますが制限は適用されません。",
          "設定したレートを超えても制限しません。"
        ],
        "reference": "https://docs.cloud.google.com/armor/docs/rate-limiting-overview"
      },
      {
        "number": 99,
        "category": "ネットワークセキュリティ",
        "prompt": "階層型ファイアウォールポリシーで、ある通信の最終判断を上位階層で確定させず、下位階層に委ねたい。該当するアクションは？",
        "choices": [
          "allow",
          "deny",
          "ログの有効化だけ",
          "goto_next"
        ],
        "correct": 3,
        "reasons": [
          "その段階で許可を決めます。",
          "その段階で拒否を決めます。",
          "記録の設定だけでは評価先を変更できません。",
          "下位のポリシーなどへ評価を委ねます。"
        ],
        "reference": "https://docs.cloud.google.com/firewall/docs/firewall-policies"
      },
      {
        "number": 100,
        "category": "ネットワークセキュリティ",
        "prompt": "接続要件を満たした二つの社内ネットワークで、送信元のIPv4範囲が重複しています。送信元を重複しない内部アドレスに変換し、プライベート経路で通信するための機能は？",
        "choices": [
          "Public NAT",
          "Cloud DNSの限定公開ゾーン",
          "Private NAT",
          "VPCフローログ"
        ],
        "correct": 2,
        "reasons": [
          "インターネット向けの外部アドレス変換が目的です。",
          "名前解決だけでは送信元アドレスを変換できません。",
          "重複のない内部の送信元アドレスに変換できます。",
          "通信を記録しますがアドレスは変換しません。"
        ],
        "reference": "https://docs.cloud.google.com/nat/docs/overview"
      }
    ]
  }
};
