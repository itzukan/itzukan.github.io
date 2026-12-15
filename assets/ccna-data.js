window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "IPv4とサブネット",
        "prompt": "192.0.2.70/26 と同じサブネットにある、端末へ割り当て可能なアドレスはどれか。",
        "choices": [
          "192.0.2.63",
          "192.0.2.64",
          "192.0.2.100",
          "192.0.2.127"
        ],
        "correct": 2,
        "reasons": [
          "直前のサブネットのブロードキャストです。",
          "対象サブネットのネットワークアドレスです。",
          "/26は64アドレス単位で、対象の端末範囲は192.0.2.65〜126です。",
          "対象サブネットのブロードキャストです。"
        ],
        "illustration": {
          "src": "/materials/ccna/practice/explanation-1.svg",
          "alt": "/26のアドレス範囲。.64 ネットワーク。.65〜.126 端末に割り当て可能。.127 ブロードキャスト"
        }
      },
      {
        "number": 2,
        "category": "IPv4とサブネット",
        "prompt": "192.0.2.0/24 を /27 に分けると、一つのサブネットで通常の端末に割り当てられるIPv4アドレスはいくつか。",
        "choices": [
          "30",
          "32",
          "62",
          "126"
        ],
        "correct": 0,
        "reasons": [
          "ホスト部は5ビットです。32個からネットワークアドレスとブロードキャストを除きます。",
          "予約される2個も含めた総数です。",
          "/26の通常の端末数です。",
          "/25の通常の端末数です。"
        ],
        "illustration": {
          "src": "/materials/ccna/practice/explanation-2.svg",
          "alt": "/27の32アドレス。1個 ネットワーク。30個 端末用。1個 ブロードキャスト"
        }
      },
      {
        "number": 3,
        "category": "IP接続",
        "prompt": "宛先192.0.2.77に対し、経路表に 0.0.0.0/0 → A、192.0.2.0/24 → B、192.0.2.64/26 → C、192.0.2.128/26 → D がある。選ばれる転送先はどれか。",
        "choices": [
          "A",
          "B",
          "C",
          "D"
        ],
        "correct": 2,
        "reasons": [
          "一致する具体的な経路があれば、デフォルト経路より優先されます。",
          "/24にも一致しますが、/26のCの方が長く一致します。",
          "宛先は64〜127に含まれます。一致する経路の中でプレフィックスが最長です。",
          "Dの範囲は128〜191です。77は含まれません。"
        ],
        "illustration": {
          "src": "/materials/ccna/practice/explanation-3.svg",
          "alt": "一致する経路を比較。/0 → A 全宛先。/24 → B 範囲内。/26 → C 最も具体的"
        }
      },
      {
        "number": 4,
        "category": "IP接続",
        "prompt": "ルーターに宛先198.51.100.20への個別経路がない。デフォルト経路で上位ルーターへ転送したいとき、使う宛先プレフィックスはどれか。",
        "choices": [
          "198.51.100.20/32",
          "198.51.100.0/24",
          "127.0.0.0/8",
          "0.0.0.0/0"
        ],
        "correct": 3,
        "reasons": [
          "この1アドレスだけを対象にするホスト経路です。",
          "このネットワークだけに一致します。",
          "ループバック用のアドレス範囲です。",
          "/0は先頭ビットを比較しないので、より具体的な経路がないIPv4宛先に使われます。"
        ],
        "illustration": {
          "src": "/materials/ccna/practice/explanation-4.svg",
          "alt": "経路表の探し方。宛先を確認 198.51.100.20。個別経路 一致なし。0.0.0.0/0 上位ルーターへ"
        }
      },
      {
        "number": 5,
        "category": "ネットワークアクセス",
        "prompt": "2台のスイッチの間にケーブルが1本ある。その1本でVLAN 10とVLAN 20の両方の通信を運ぶには何を使うか。",
        "choices": [
          "VLAN 10のアクセスポート同士を接続する",
          "IEEE 802.1Qトランクで両方のVLANを許可する",
          "両VLANの端末をすべてVLAN 10へ移す",
          "各スイッチの管理用IPアドレスを同じにする"
        ],
        "correct": 1,
        "reasons": [
          "通常のアクセスポートは一つのVLANに属します。",
          "トランクで両VLANを運び、802.1Qのタグでフレームの所属VLANを識別できます。",
          "VLANを分ける条件を維持できません。",
          "管理用IPの重複はアドレス競合を招き、VLANの伝送には関与しません。"
        ],
        "illustration": {
          "src": "/materials/ccna/practice/explanation-5.svg",
          "alt": "スイッチ間の1本で2 VLAN。スイッチ A VLAN 10・20。802.1Qトランク 両VLANを運ぶ。スイッチ B VLAN 10・20"
        }
      },
      {
        "number": 6,
        "category": "ネットワークの基礎",
        "prompt": "天井の無線アクセスポイントに、1本のLANケーブルで通信と電力の両方を届けたい。給電側と受電側に必要な対応はどれか。",
        "choices": [
          "VLAN",
          "PoE",
          "DHCP",
          "NTP"
        ],
        "correct": 1,
        "reasons": [
          "同じ物理ネットワークを論理的に分ける仕組みです。電源は供給しません。",
          "対応するスイッチなどから、通信に使うLANケーブルを通じて機器に給電できます。",
          "IPアドレスなどの設定を端末に配ります。電力とは別です。",
          "機器の時計を合わせるために使います。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=1"
      },
      {
        "number": 7,
        "category": "ネットワークの基礎",
        "prompt": "ファイル転送用のアプリを設計している。途中で失われたデータを再送し、送った順序でアプリにバイト列を渡す機能を持つトランスポート層のプロトコルはどれか。",
        "choices": [
          "UDP",
          "IP",
          "Ethernet",
          "TCP"
        ],
        "correct": 3,
        "reasons": [
          "データグラムを送りますが、UDP自体には再送や順序保証がありません。",
          "宛先までパケットを届ける役割を担い、到着順を保証しません。",
          "同一リンク上でフレームを運ぶ技術です。端末間のバイト列を管理しません。",
          "シーケンス番号や確認応答を使い、欠落した部分を再送して順に渡します。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=1"
      },
      {
        "number": 8,
        "category": "ネットワークアクセス",
        "prompt": "スイッチのポート3に端末Aから端末B宛てのフレームが届いた。この受信によって、スイッチが動的に学習する組合せはどれか。同一VLAN内とする。",
        "choices": [
          "AのMACアドレスとポート3",
          "BのMACアドレスとポート3",
          "AのIPアドレスとポート3",
          "BのIPアドレスとポート3"
        ],
        "correct": 0,
        "reasons": [
          "送信元Aのフレームが入ってきたポートを記憶し、次にAへ送るときに使います。",
          "Bは宛先です。今回の受信だけではBの接続ポートは分かりません。",
          "MACアドレス表に登録するのは送信元のMACアドレスです。",
          "宛先IPアドレスはこの学習のキーではありません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 9,
        "category": "ネットワークアクセス",
        "prompt": "受付で来客用Wi-Fiを案内する。端末の無線ネットワーク一覧で「Guest-Lounge」と表示される識別子を何と呼ぶか。",
        "choices": [
          "チャネル",
          "BSSID",
          "SSID",
          "サブネットマスク"
        ],
        "correct": 2,
        "reasons": [
          "電波で使う周波数帯の区分です。",
          "個々の無線セルを識別し、一般にMACアドレスの形式を取ります。",
          "利用者が接続先の無線ネットワークを選ぶときに見る識別子です。",
          "IPv4アドレスのネットワーク部分を区別します。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 10,
        "category": "IP接続",
        "prompt": "IPv6のリンクローカルアドレスだけで通信できる範囲はどれか。",
        "choices": [
          "同じ組織の全拠点",
          "同じリンク上の機器同士",
          "同じ国の全ネットワーク",
          "インターネット上の全端末"
        ],
        "correct": 1,
        "reasons": [
          "会社が同じでも、ルーターで分かれたリンクには届きません。",
          "リンク内で使うアドレスで、ルーターは別リンクへ転送しません。",
          "地理的な境界で範囲は決まりません。",
          "インターネット全体で経路制御されるアドレスではありません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 11,
        "category": "IPサービス",
        "prompt": "店舗の端末を起動するたび、空いているIPv4アドレスを一定期間貸し出し、デフォルトゲートウェイも自動で知らせたい。どのサービスを使うか。",
        "choices": [
          "DNS",
          "NTP",
          "DHCP",
          "syslog"
        ],
        "correct": 2,
        "reasons": [
          "ドメイン名に対応するIPアドレスなどを照会する仕組みです。",
          "端末の時刻を同期します。",
          "アドレスの貸出期間を管理し、ゲートウェイなどの設定も配布できます。",
          "機器が発生させたログを記録・転送するために使います。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=3"
      },
      {
        "number": 12,
        "category": "IPサービス",
        "prompt": "社内ポータルのドメイン名 portal.example に対応するIPv4アドレスをAレコードから調べる。端末が問い合わせるサービスはどれか。",
        "choices": [
          "DNS",
          "DHCP",
          "ARP",
          "NTP"
        ],
        "correct": 0,
        "reasons": [
          "Aレコードにはドメイン名に対応するIPv4アドレスが登録されます。",
          "端末にDNSサーバーのアドレスを配布できますが、Aレコードの検索はDNSの役目です。",
          "同じリンク内で既知のIPv4アドレスに対応するMACアドレスを調べます。",
          "時計を合わせるためのサービスです。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=3"
      },
      {
        "number": 13,
        "category": "IPサービス",
        "prompt": "複数店舗の障害記録を時系列で並べたい。時計が数分ずれている機器を共通の時刻源に継続して同期する仕組みはどれか。",
        "choices": [
          "syslog",
          "DNS",
          "QoS",
          "NTP"
        ],
        "correct": 3,
        "reasons": [
          "ログを集めても、発生元の時計のずれは直りません。",
          "時刻サーバーのドメイン名を解決できますが、時刻は同期しません。",
          "通信の優先順位や帯域の扱いを制御します。",
          "時刻サーバーとのやり取りを通じて機器の時計のずれを補正します。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=3"
      },
      {
        "number": 14,
        "category": "自動化とプログラマビリティ",
        "prompt": "ネットワーク管理用のREST APIで、登録済みの機器情報を変更せず取得する。一般的なHTTPメソッドはどれか。",
        "choices": [
          "PUT",
          "DELETE",
          "GET",
          "PATCH"
        ],
        "correct": 2,
        "reasons": [
          "指定したリソースの作成や置換に使います。",
          "指定したリソースの削除を求めます。",
          "指定したリソースの情報を読み取るためのメソッドです。",
          "リソースの一部を変更するときに使います。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 15,
        "category": "自動化とプログラマビリティ",
        "prompt": "機器情報のJSONで、ports の値を数値1と2が並ぶ配列として表したものはどれか。",
        "choices": [
          "{\"ports\":\"1,2\"}",
          "{\"ports\":[1,2]}",
          "{\"ports\":[\"1\",\"2\"]}",
          "{\"ports\":{\"first\":1,\"second\":2}}"
        ],
        "correct": 1,
        "reasons": [
          "引用符で囲んだ「1,2」は一つの文字列です。",
          "角括弧は配列を表します。1と2に引用符がないため、要素はどちらも数値です。",
          "配列ですが、二つの要素は文字列です。",
          "波括弧の中にキーと値の組があるのでオブジェクトです。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 16,
        "category": "ネットワークの基礎",
        "prompt": "校舎間を光ファイバーで結ぶ。機器の仕様では、マルチモード用モジュールは最大400m、シングルモード用は最大10km。配線距離が2kmのとき、仕様を満たす構成はどれか。",
        "choices": [
          "両端をマルチモード用にしてマルチモードで接続",
          "両端をマルチモード用にしてシングルモードで接続",
          "片端をシングルモード用、もう片端をマルチモード用にする",
          "両端を同じ規格のシングルモード用にしてシングルモードで接続"
        ],
        "correct": 3,
        "reasons": [
          "2kmは2,000mです。400mを超えるので、このモジュールの仕様外です。",
          "ケーブルだけを替えても、モジュールが対応する媒体や距離の条件は変わりません。",
          "両端で対応する光の規格と媒体をそろえる必要があります。",
          "両端と媒体の種類がそろい、2kmは指定の10km以内です。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=1"
      },
      {
        "number": 17,
        "category": "ネットワークの基礎",
        "prompt": "古い100Mbpsの機器とスイッチの間で、送信と受信が重なると通信が遅くなる。機器は半二重、スイッチは全二重と表示された。直接確認できる不一致はどれか。",
        "choices": [
          "リンク速度",
          "二重方式",
          "サブネットマスク",
          "時刻同期"
        ],
        "correct": 1,
        "reasons": [
          "両端の通信速度が異なるという情報はありません。100Mbpsと二重方式は別の項目です。",
          "半二重は送信と受信を交互に行い、全二重は同時に行えます。この前提が両端で違います。",
          "IPアドレスの範囲を決める値です。送受信の方式を示す表示とは別です。",
          "時計のずれはログの比較に影響しますが、半二重と全二重の違いを説明しません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=1"
      },
      {
        "number": 18,
        "category": "ネットワークの基礎",
        "prompt": "社内用のIPv4アドレスを選ぶ。次のうちRFC 1918のプライベートアドレスに該当するのはどれか。",
        "choices": [
          "172.31.8.20",
          "172.32.8.20",
          "192.169.8.20",
          "169.254.8.20"
        ],
        "correct": 0,
        "reasons": [
          "172.16.0.0/12の第2オクテットは16〜31です。31も範囲に含まれます。",
          "第2オクテットの32は、対象範囲の上限31を一つ超えています。",
          "192で始まるプライベート範囲は192.168.0.0/16です。169は対象外です。",
          "IPv4のリンクローカル用です。RFC 1918のプライベート範囲とは別です。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=1"
      },
      {
        "number": 19,
        "category": "ネットワークの基礎",
        "prompt": "1台のルーターで、部門ごとに独立した経路表を使いたい。部門間で同じIPv4アドレス範囲を使っていても、別々の宛先として扱える仕組みはどれか。",
        "choices": [
          "VLAN",
          "リンク集約",
          "VRF",
          "QoS"
        ],
        "correct": 2,
        "reasons": [
          "レイヤー2の通信範囲を分けます。これだけで部門ごとに独立した経路表は作れません。",
          "物理回線を束ねる仕組みで、宛先の検索に使う経路表を分けるものではありません。",
          "ルーター内に複数の経路表と転送の区分を持てるので、同じ宛先でも所属する区分ごとに転送先を決められます。",
          "通信の優先度などを制御します。アドレスが重複する経路表の分離とは目的が異なります。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 20,
        "category": "ネットワークアクセス",
        "prompt": "異なるメーカーのスイッチが隣接している。両方が対応しているIEEE標準の仕組みで、直結した相手の機器情報やポート情報を交換したい。どれを使うか。",
        "choices": [
          "CDP",
          "LLDP",
          "LACP",
          "OSPF"
        ],
        "correct": 1,
        "reasons": [
          "隣接機器の情報を交換できますが、Cisco独自のプロトコルです。",
          "IEEE 802.1ABで標準化された隣接機器の情報交換の仕組みです。",
          "複数のリンクを束ねるために相手と交渉します。一般的な隣接機器情報の通知とは用途が違います。",
          "ルーター同士で経路情報を交換するためのプロトコルです。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 21,
        "category": "ネットワークアクセス",
        "prompt": "スイッチ間の物理リンク2本を一つの論理リンクとして使う。束ねるリンクを対向機器と動的に交渉するIEEE標準のプロトコルはどれか。",
        "choices": [
          "STP",
          "802.1Q",
          "PAgP",
          "LACP"
        ],
        "correct": 3,
        "reasons": [
          "ループを防ぐために転送経路を制御します。複数リンクを束ねる交渉はしません。",
          "フレームにVLANを識別するタグを付ける規格です。",
          "リンク集約の交渉に使えますが、Cisco独自の方式です。",
          "対応する両端が情報を交換し、同じ集約グループに参加できるリンクを決めます。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 22,
        "category": "ネットワークアクセス",
        "prompt": "3台のスイッチを三角形につないだ。同一VLANでRapid PVST+が動作し、正常なリンクの一端が代替ポートとして破棄状態になった。主な理由はどれか。",
        "choices": [
          "転送経路が輪になるのを防ぐため",
          "ケーブルが断線したため",
          "3台のスイッチでIPアドレスを共有するため",
          "複数のリンクを一つの回線に束ねるため"
        ],
        "correct": 0,
        "reasons": [
          "冗長な物理経路を残しつつ、通常のフレームが循環しないように転送を制限しています。",
          "物理リンクは正常です。代替ポートは障害時に別経路として使える場合があります。",
          "スパニングツリーはレイヤー2のループを防ぎます。仮想IPの共有とは別です。",
          "リンク集約と、冗長な経路で転送を止める動作は異なります。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 23,
        "category": "ネットワークアクセス",
        "prompt": "802.1Qトランクでタグのない通常のデータフレームを受信した。標準的なCiscoスイッチの動作で、タグなしフレームを受け入れる場合、どのVLANに分類するか。",
        "choices": [
          "許可された全VLAN",
          "常にVLAN 1",
          "そのトランクのネイティブVLAN",
          "許可されたVLANのうち番号が最も大きいもの"
        ],
        "correct": 2,
        "reasons": [
          "タグがなくても、全VLANに複製するわけではありません。",
          "初期値が1でも、トランクごとに別の番号を指定できます。",
          "受信したタグなしデータフレームをどのVLANに対応させるかを定めます。",
          "許可リストの番号順で決まるものではありません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 24,
        "category": "IP接続",
        "prompt": "同じ宛先プレフィックスに対して、異なる経路情報源から有効な候補が届いた。管理距離は経路Aが90、経路Bが110で、メトリックはAが500、Bが10。通常、どちらを経路表に採用するか。",
        "choices": [
          "メトリックが小さいB",
          "管理距離が大きいB",
          "管理距離が小さいA",
          "同じプレフィックスなので両方を均等に使う"
        ],
        "correct": 2,
        "reasons": [
          "異なる経路情報源のメトリックは計算方法が違うため、数値だけでは比較できません。",
          "管理距離は小さい方が優先されます。",
          "宛先とプレフィックス長が同じで情報源が異なる場合、管理距離90のAを110のBより優先します。",
          "宛先が同じだけでは等コストになりません。今回は管理距離に差があります。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=3"
      },
      {
        "number": 25,
        "category": "IP接続",
        "prompt": "同一OSPFエリア内で同じ宛先までの候補が二つある。経路Aの通過コストは4と5、経路Bは2と2と2。これ以外のコストに差がないとき、どちらを優先するか。",
        "choices": [
          "合計コストが6のB",
          "通過リンクが少ないA",
          "合計コストが9のA",
          "同じエリアなので両方を均等に使う"
        ],
        "correct": 0,
        "reasons": [
          "OSPFでは経路上のコストを足します。Bは2＋2＋2で6となり、Aの9より小さくなります。",
          "リンク数だけで優先順位は決まりません。各リンクのコストを合計します。",
          "OSPFで優先するのは大きいコストではなく、小さいコストです。",
          "同一エリアでもコストは異なります。今回は等コストではありません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=3"
      },
      {
        "number": 26,
        "category": "IP接続",
        "prompt": "支店の通常経路の管理距離は110。同じ宛先とプレフィックス長の静的経路を、通常経路が消えたときだけ使う予備にしたい。次の管理距離のうち適切なものはどれか。",
        "choices": [
          "1",
          "90",
          "110",
          "150"
        ],
        "correct": 3,
        "reasons": [
          "110より小さいため、通常経路より先に選ばれてしまいます。",
          "110に近くても、110より小さい限り優先されます。",
          "同じ値では、静的経路の優先度を明確に下げられません。",
          "通常の110より大きいので、通常経路がある間は優先されません。これがフローティングスタティックルートの考え方です。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=3"
      },
      {
        "number": 27,
        "category": "IP接続",
        "prompt": "オフィスの端末に設定するゲートウェイのIPアドレスは一つにしたい。2台のルーターの片方が停止しても、端末の設定を変えずにもう片方で引き継ぐ仕組みはどれか。",
        "choices": [
          "静的NAT",
          "FHRPによる仮想ゲートウェイ",
          "スイッチ間のトランク",
          "DNSキャッシュ"
        ],
        "correct": 1,
        "reasons": [
          "内部と外部のアドレスを対応付けます。ゲートウェイの引継ぎとは別です。",
          "端末は共通の仮想IPアドレスを使います。HSRPなどでは障害時に別の機器が役割を引き継ぎます。",
          "複数のVLANを運べますが、ルーター間で仮想ゲートウェイを提供しません。",
          "ドメイン名の問い合わせ結果を一時保存します。ゲートウェイの切替えは担当しません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=3"
      },
      {
        "number": 28,
        "category": "IPサービス",
        "prompt": "本社のDHCPサーバーを別のサブネットにある支店でも使いたい。支店端末が最初に送るDHCPブロードキャストを受け取り、本社のサーバーへ届ける機能はどれか。",
        "choices": [
          "DHCPリレー",
          "DNSフォワーダー",
          "デフォルトルートだけ",
          "NTPクライアント"
        ],
        "correct": 0,
        "reasons": [
          "端末と同じリンクで要求を受け、別のネットワークにあるDHCPサーバーとの間を中継します。",
          "上位のDNSサーバーに転送するのはドメイン名などの問い合わせです。",
          "通常の経路を追加しても、端末のローカルブロードキャストはそのまま別のサブネットへ届きません。",
          "時刻を同期します。アドレス取得の要求は中継しません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 29,
        "category": "IPサービス",
        "prompt": "管理システムからスイッチの各ポートの受信バイト数を定期的に読み出し、前回との差から通信量をグラフにしたい。管理対象のカウンターを問い合わせる仕組みはどれか。",
        "choices": [
          "syslog",
          "LLDP",
          "NTP",
          "SNMPポーリング"
        ],
        "correct": 3,
        "reasons": [
          "イベントの記録を送る用途が中心です。管理対象のカウンターを定期的に読み出す仕組みとは異なります。",
          "直結する機器の情報を交換します。管理サーバーからのカウンター取得ではありません。",
          "測定時刻をそろえるのに役立ちますが、受信バイト数は取得しません。",
          "管理側から機器のエージェントに問い合わせ、インタフェースのカウンターなどを取得できます。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 30,
        "category": "IPサービス",
        "prompt": "syslogの重大度が2、4、6、7のメッセージが1件ずつ届いた。最も重大なものから確認するなら、どの番号を先に見るか。",
        "choices": [
          "7",
          "2",
          "4",
          "6"
        ],
        "correct": 1,
        "reasons": [
          "デバッグ用のレベルです。数字が最大でも重大度は最も低くなります。",
          "syslogは0が最も重大で、7が最も軽い分類です。候補中で最小の2はCriticalです。",
          "Warningに相当し、2のCriticalより軽い分類です。",
          "Informationalに相当します。通常の情報を示す分類です。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 31,
        "category": "IPサービス",
        "prompt": "混雑時の音声通話を優先する準備として、音声と判定済みのIPパケットにDSCP値を付け、後続機器が扱いを区別できるようにする。この処理はどれか。",
        "choices": [
          "分類",
          "キューイング",
          "マーキング",
          "シェーピング"
        ],
        "correct": 2,
        "reasons": [
          "どの通信に当たるかを見分ける段階です。今回は音声と判定済みです。",
          "送信を待つパケットを列に並べる段階です。値を付ける操作とは異なります。",
          "ヘッダーに目印を記録します。実際の優先処理には、その値をどう扱うかという機器側の方針も必要です。",
          "パケットを一時的に待たせるなどして送信速度を調整します。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 32,
        "category": "セキュリティの基礎",
        "prompt": "運用担当者が本人確認を済ませた後、所属するチームに応じて「閲覧だけ」「変更も可能」を決める。AAAのどの役割か。",
        "choices": [
          "認証（Authentication）",
          "記録（Accounting）",
          "暗号化",
          "認可（Authorization）"
        ],
        "correct": 3,
        "reasons": [
          "本人かどうかを確かめる段階です。今回はすでに終わっています。",
          "誰がいつ何をしたかを記録する役割です。許可する操作の決定とは別です。",
          "通信内容などを保護しますが、担当者に許す操作を決める役割ではありません。",
          "認証された利用者がどの操作を実行できるかを権限に基づいて判断します。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 33,
        "category": "セキュリティの基礎",
        "prompt": "社内サービスで、異なる種類の認証要素を二つ組み合わせる。次のうち、知識と所持の組合せはどれか。",
        "choices": [
          "パスワードと本人に貸与された物理セキュリティキー",
          "パスワードと暗証番号",
          "指紋と顔の特徴",
          "社員証のICカードと物理セキュリティキー"
        ],
        "correct": 0,
        "reasons": [
          "記憶している情報と、手元にある機器を組み合わせています。",
          "二つ入力しても、どちらも知っている情報です。",
          "どちらも身体的な特徴を使う生体要素です。",
          "どちらも持っている物を使う所持要素です。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 34,
        "category": "自動化とプログラマビリティ",
        "prompt": "管理アプリがネットワークコントローラーに対し、支店ごとの通信方針を伝える。アプリとコントローラーを結ぶインタフェースはどれか。",
        "choices": [
          "サウスバウンドAPI",
          "物理コンソールポート",
          "ノースバウンドAPI",
          "スイッチのアクセスポート"
        ],
        "correct": 2,
        "reasons": [
          "コントローラーが配下のネットワーク機器とやり取りする側です。",
          "個別機器に直接つなぐ管理用の端子です。アプリとの論理的な関係を示す用語ではありません。",
          "上位アプリとコントローラーを結び、アプリから方針の指定や状態の取得を行えます。",
          "端末などをVLANに接続するポートです。管理アプリとのAPIではありません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 35,
        "category": "自動化とプログラマビリティ",
        "prompt": "ルーターで、経路情報の交換と最適経路の計算が済んでいる。到着した各パケットの宛先を転送表で調べ、出力ポートへ送る役割はどれか。",
        "choices": [
          "コントロールプレーン",
          "データプレーン",
          "マネジメントプレーン",
          "アプリケーション層"
        ],
        "correct": 1,
        "reasons": [
          "経路情報を交換し、どの経路を使うか決める役割です。今回は決定済みの情報を使います。",
          "各パケットを、既に用意された転送情報に従って実際に送り出します。",
          "機器の監視や管理を扱います。通常の利用者パケットを転送する役割ではありません。",
          "アプリが利用する通信の取り決めを扱います。ルーターの転送処理を担う区分ではありません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 36,
        "category": "ネットワークの基礎",
        "prompt": "データセンターで各リーフスイッチを全スパインスイッチに接続した。同じ層の機器同士は直結しない。異なるリーフ間を最短で結ぶ経路は？",
        "choices": [
          "リーフ同士を直接通る",
          "リーフ→スパイン→リーフ",
          "リーフ→スパイン→スパイン→リーフ",
          "必ず拠点外のWANを経由する"
        ],
        "correct": 1,
        "reasons": [
          "同じ層の機器を結ぶ回線がありません。",
          "双方のリーフが同じスパインに接続されているため、中継は1台です。",
          "スパイン同士の直結が必要になる経路です。",
          "データセンター内の接続だけで両リーフ間を結べます。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=1"
      },
      {
        "number": 37,
        "category": "ネットワークの基礎",
        "prompt": "仮想マシンを複数動かす場合と比べて、同一ホスト上の一般的なLinuxコンテナ同士が共有するものは？",
        "choices": [
          "アプリの全設定",
          "すべてのプロセスの一覧",
          "書き込み可能なファイルの全内容",
          "ホストOSのカーネル"
        ],
        "correct": 3,
        "reasons": [
          "コンテナごとに異なる設定を渡せます。",
          "通常は名前空間によってプロセスの見える範囲を分けます。",
          "個別の書き込み層があり、共有したい領域は別に指定します。",
          "各コンテナがホストのカーネルを利用します。仮想マシンでは各ゲストOSが自分のカーネルを動かします。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 38,
        "category": "ネットワークの基礎",
        "prompt": "複数拠点のサーバーに同じIPv6アドレスを割り当て、経路選択で最も近い1拠点に要求を届ける方式は？",
        "choices": [
          "エニーキャスト",
          "マルチキャスト",
          "ブロードキャスト",
          "リンクローカル通信"
        ],
        "correct": 0,
        "reasons": [
          "同じ宛先を複数拠点から通知し、経路上の近さで一つが選ばれます。",
          "グループに参加した複数の受信者に配信します。",
          "同じ範囲の全員に送る考え方で、IPv6にはブロードキャストがありません。",
          "同じリンク内に範囲が限られ、離れた拠点の選択には使えません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 39,
        "category": "ネットワークアクセス",
        "prompt": "隣り合う3教室で2.4GHz帯の無線LANを使う。チャネル幅20MHz、利用可能範囲1〜11で、周波数の重なりを避ける組合せは？",
        "choices": [
          "1・2・3",
          "1・6・7",
          "1・6・11",
          "1・10・11"
        ],
        "correct": 2,
        "reasons": [
          "隣の番号とは中心周波数が5MHzしか離れず、大きく重なります。",
          "6と7が隣り合っているため重なります。",
          "中心周波数の間隔がそれぞれ25MHzになり、20MHz幅を分けて使えます。",
          "1からは離れていても10と11が重なります。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 40,
        "category": "ネットワークアクセス",
        "prompt": "同じVLANの端末宛てにユニキャストフレームが届いた。宛先MACアドレスは未学習。通常のスイッチが転送する範囲は？",
        "choices": [
          "受信ポートだけ",
          "受信ポートを除く同一VLANの転送可能なポート",
          "別のVLANも含む全ポート",
          "常に上位ルーターのポートだけ"
        ],
        "correct": 1,
        "reasons": [
          "受信したポートに同じフレームを送り返しません。",
          "宛先の位置が不明なので、同じVLAN内でフラッディングします。",
          "VLANごとに転送範囲は分かれています。",
          "スイッチは未知の宛先を一律にルーターへ渡す動作はしません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 41,
        "category": "ネットワークアクセス",
        "prompt": "同じスイッチに接続した営業部と総務部のPCは、別々のVLANとIPサブネットに属する。両者がIPで通信するために必要な機能は？",
        "choices": [
          "VLAN間ルーティング",
          "リンクの束ね合わせ",
          "隣接機器の自動検出",
          "MACアドレスの学習だけ"
        ],
        "correct": 0,
        "reasons": [
          "ルーターやL3スイッチが、異なるサブネット間でパケットを転送します。",
          "帯域や冗長性を確保しますが、サブネット間の転送は行いません。",
          "接続相手を把握できますが、転送経路は提供しません。",
          "同一VLAN内の転送先を覚える動作です。別VLANには渡せません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=2"
      },
      {
        "number": 42,
        "category": "IP接続",
        "prompt": "IPv6の宛先2001:db8:10::5の1台だけを指定するホスト経路のプレフィックス長は？",
        "choices": [
          "/32",
          "/64",
          "/127",
          "/128"
        ],
        "correct": 3,
        "reasons": [
          "IPv4なら1台を表しますが、IPv6では残り96ビットが可変です。",
          "一般的なIPv6サブネットの長さで、複数の端末を含みます。",
          "末尾1ビットが変化できるため二つのアドレスを含みます。",
          "IPv6アドレスの全128ビットを固定し、一つだけに一致します。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=3"
      },
      {
        "number": 43,
        "category": "IP接続",
        "prompt": "支店ルーターの経路表に「宛先 192.0.2.0/24、次ホップ 198.51.100.1」とある。NATなしで192.0.2.8へ送るとき、次ホップが示すものは？",
        "choices": [
          "最終的に受け取る端末",
          "送信元端末のIPアドレス",
          "次にパケットを渡すルーターのIPアドレス",
          "宛先のサブネットマスク"
        ],
        "correct": 2,
        "reasons": [
          "最終宛先は192.0.2.8です。",
          "次ホップは送信元を特定する欄ではありません。",
          "198.51.100.1に中継を頼みます。パケットの宛先IPは192.0.2.8のままです。",
          "マスクに対応するのは宛先の末尾にある/24です。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=3"
      },
      {
        "number": 44,
        "category": "IPサービス",
        "prompt": "拠点の送信速度が契約帯域を一時的に超える。超過分を可能な範囲でキューにためて後から送信し、速度を平準化する処理は？",
        "choices": [
          "シェーピング",
          "ポリシング",
          "分類",
          "マーキング"
        ],
        "correct": 0,
        "reasons": [
          "送信を遅らせて流量を整えます。バッファには上限があります。",
          "超過分を破棄したり印を変えたりします。後で送るために待たせる処理とは異なります。",
          "通信を種類ごとに分けるだけでは送信速度は変わりません。",
          "優先度などの印を付けます。待ち時間はそれだけでは制御できません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 45,
        "category": "IPサービス",
        "prompt": "機器のsyslogで重大度0〜4だけを記録する。次のうち記録されるメッセージは？",
        "choices": [
          "5 Notice",
          "3 Error",
          "6 Informational",
          "7 Debug"
        ],
        "correct": 1,
        "reasons": [
          "通常だが重要な通知です。5は対象範囲の外です。",
          "数値が小さいほど重大です。3は0〜4に含まれます。",
          "一般的な情報で、指定した上限4を超えます。",
          "詳細なデバッグ情報は重大度の数値が最も大きく、対象外です。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 46,
        "category": "セキュリティの基礎",
        "prompt": "ネットワーク機器で、担当者がいつ作業を始め、どの操作をしたかを後で確認したい。AAAで利用記録を残す役割は？",
        "choices": [
          "認証",
          "認可",
          "アカウンティング",
          "暗号化"
        ],
        "correct": 2,
        "reasons": [
          "接続する人の本人確認を行います。",
          "その人に許可する操作を決定します。",
          "操作や接続時間などの利用実績を記録し、事後確認に使います。",
          "通信内容を第三者に読まれにくくします。操作履歴を作る役割ではありません。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      },
      {
        "number": 47,
        "category": "自動化とプログラマビリティ",
        "prompt": "管理システムが返したJSONで、ポートの有効状態を文字列ではなく真偽値で表す値はどれか。",
        "choices": [
          "\"true\"",
          "1",
          "True",
          "true"
        ],
        "correct": 3,
        "reasons": [
          "引用符で囲むと文字列です。",
          "数値の1です。JSONの真偽値とは型が違います。",
          "JSONでは真偽値を小文字で書きます。",
          "引用符なしの小文字で表すのがJSONの真偽値です。無効ならfalseを使えます。"
        ],
        "reference": "https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf#page=4"
      }
    ]
  }
};
