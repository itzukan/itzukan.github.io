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
      }
    ]
  }
};
