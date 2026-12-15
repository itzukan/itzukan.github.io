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
      }
    ]
  }
};
