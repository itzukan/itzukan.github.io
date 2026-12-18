window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "DNSサーバー",
        "prompt": "社内のDNS担当者がBINDのゾーンファイルにプリンターのレコードを追加した。反映前にゾーン名と編集済みファイルを指定して構文と整合性を検査するにはどれを使うか。",
        "choices": [
          "named-checkconf（オプションなし）",
          "named-checkzone",
          "dig",
          "rndc status"
        ],
        "correct": 1,
        "reasons": [
          "既定ではnamed.confの構文を調べる。ゾーンファイル単体の検査には合わない。",
          "指定したゾーン名に対してファイルを読み込み、構文やレコードの整合性を検査できる。",
          "DNSの問い合わせ結果を確認するため、未反映のファイルの内容は調べられない。",
          "稼働中のnamedの状態を表示する。編集したファイルの検査は行わない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 2,
        "category": "DNSサーバー",
        "prompt": "社内サイトのホスト名にIPv6アドレスを直接登録する。必要なDNSレコードはどれか。",
        "choices": [
          "A",
          "PTR",
          "MX",
          "AAAA"
        ],
        "correct": 3,
        "reasons": [
          "IPv4アドレスを登録する。",
          "逆引きで名前を返す。",
          "メール配送先を指定する。",
          "128ビットのIPv6アドレスを登録する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 3,
        "category": "DNSサーバー",
        "prompt": "支店のセカンダリDNSがゾーンの更新有無を比較する。変更時に増やすSOAの値はどれか。",
        "choices": [
          "Serial",
          "Refresh",
          "Retry",
          "Expire"
        ],
        "correct": 0,
        "reasons": [
          "ゾーンの版を表す番号である。",
          "更新を確認する間隔である。",
          "確認失敗後の再試行間隔である。",
          "更新できないときにデータを有効とする期限である。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 4,
        "category": "Webサービス",
        "prompt": "Apacheで同じIPとポートの複数サイトを運用する。各VirtualHostの代表ホスト名を設定する項目はどれか。",
        "choices": [
          "ServerAlias",
          "DocumentRoot",
          "ServerName",
          "DirectoryIndex"
        ],
        "correct": 2,
        "reasons": [
          "別名を追加する。",
          "公開ファイルの基点を選ぶ。",
          "サイトの主となる名前を指定する。",
          "ディレクトリの既定ページを選ぶ。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 5,
        "category": "Webサービス",
        "prompt": "ApacheのHTTPS設定で、サーバー証明書に対応する秘密鍵を別ファイルで管理する。鍵のパスを指定するのはどれか。",
        "choices": [
          "SSLCertificateFile",
          "SSLEngine",
          "SSLCertificateKeyFile",
          "SSLProtocol"
        ],
        "correct": 2,
        "reasons": [
          "証明書を指定する項目で別置きの鍵の指定先ではない。",
          "TLSの有効化を制御する。",
          "サーバーの秘密鍵を読み込む。",
          "利用するプロトコルの版を選ぶ。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 6,
        "category": "Webサービス",
        "prompt": "Squidで利用部門から特定時刻のリクエストがキャッシュにヒットしたか問い合わせがあった。標準的なログのどこを調べるか。",
        "choices": [
          "cache.log",
          "access.log",
          "store.log",
          "squid.conf"
        ],
        "correct": 1,
        "reasons": [
          "プロセスの起動や内部動作の記録が中心である。",
          "要求ごとの処理結果が残る。",
          "オブジェクトの保存や削除を扱う。",
          "動作を決める設定ファイルである。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 7,
        "category": "Webサービス",
        "prompt": "Nginxで注文画面への要求を既存のHTTPアプリに転送する。location内で転送先を指定するのはどれか。",
        "choices": [
          "root",
          "index",
          "listen",
          "proxy_pass"
        ],
        "correct": 3,
        "reasons": [
          "ローカルのファイル探索に使う。",
          "ディレクトリの既定ファイルを指定する。",
          "接続を受け付けるアドレスやポートを決める。",
          "HTTPの転送先を定める。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 8,
        "category": "ファイル共有",
        "prompt": "Sambaの共有定義を編集した。サービスに反映する前にsmb.confを読み込んで設定の整合性を検査するには何を使うか。",
        "choices": [
          "testparm",
          "smbstatus",
          "smbclient",
          "smbpasswd"
        ],
        "correct": 0,
        "reasons": [
          "設定を解析して問題点を報告する。",
          "現在の接続やロックを表示する。",
          "クライアントとして共有を利用する。",
          "Sambaのパスワード管理に使う。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 9,
        "category": "ファイル共有",
        "prompt": "Sambaの資料共有でファイルシステム側には書き込み権限がある。共有全体を閲覧専用にする基本設定はどれか。書き込みを特別に許可するリストはない。",
        "choices": [
          "browseable = yes",
          "read only = yes",
          "guest ok = no",
          "printable = no"
        ],
        "correct": 1,
        "reasons": [
          "一覧への掲載を制御する。",
          "共有経由の書き込みを認めない。",
          "ゲスト接続の可否を指定する。",
          "印刷用の共有かどうかを決める。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 10,
        "category": "ファイル共有",
        "prompt": "NFSサーバーで部署ごとに公開ディレクトリと利用可能なクライアントを定義する。標準の設定ファイルはどれか。",
        "choices": [
          "/etc/exports",
          "/etc/fstab",
          "/etc/hosts",
          "/etc/resolv.conf"
        ],
        "correct": 0,
        "reasons": [
          "公開先とオプションを対応付ける。",
          "ファイルシステムのマウントを定義する。",
          "ホスト名とアドレスの対応を記す。",
          "名前解決に使うDNSサーバーなどを指定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 11,
        "category": "ネットワーククライアント管理",
        "prompt": "ISC DHCPで会議室のプリンターに毎回同じIPv4アドレスを割り当てたい。host宣言内で割り当てるアドレスを書く項目はどれか。",
        "choices": [
          "hardware ethernet",
          "option routers",
          "default-lease-time",
          "fixed-address"
        ],
        "correct": 3,
        "reasons": [
          "機器のMACアドレスを識別に使う。",
          "既定のゲートウェイを配布する。",
          "標準の貸出時間を設定する。",
          "その機器に割り当てるアドレスを指定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 12,
        "category": "ネットワーククライアント管理",
        "prompt": "PAMで本人確認後にアカウントの有効期限を判定したい。担当する管理グループはどれか。",
        "choices": [
          "auth",
          "password",
          "account",
          "session"
        ],
        "correct": 2,
        "reasons": [
          "本人確認を担当する。",
          "認証情報の変更を担当する。",
          "期限などの利用条件を確認する。",
          "利用開始時と終了時の処理を担う。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 13,
        "category": "ネットワーククライアント管理",
        "prompt": "社内LDAPの組織ツリーから部署名に合う既存エントリの属性を読み取りたい。検索用のコマンドはどれか。",
        "choices": [
          "ldapsearch",
          "ldapadd",
          "ldapmodify",
          "slapd"
        ],
        "correct": 0,
        "reasons": [
          "条件に合うエントリと属性を取得する。",
          "新規エントリを登録する。",
          "登録内容を変更する。",
          "ディレクトリサービスを提供するデーモンである。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 14,
        "category": "メールサービス",
        "prompt": "Postfixで配送待ちのメール件数と遅延理由を確認したい。キューの内容を変更せず一覧にするのはどれか。",
        "choices": [
          "postconf -n",
          "newaliases",
          "postfix check",
          "postqueue -p"
        ],
        "correct": 3,
        "reasons": [
          "既定値から変更した設定などを表示する。",
          "別名のデータベースを再構築する。",
          "設定やディレクトリの状態を検査する。",
          "待機中のメールと直近の配送失敗理由などを表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 15,
        "category": "メールサービス",
        "prompt": "出張先のPCと社内端末で同じ受信箱のフォルダー構成や既読状態をサーバーと同期したい。適したプロトコルはどれか。",
        "choices": [
          "POP3",
          "SMTP",
          "IMAP",
          "LMTP"
        ],
        "correct": 2,
        "reasons": [
          "メール取得が中心でフォルダーの同期機能はない。",
          "メールを送信または中継する。",
          "サーバー上のフォルダーや既読フラグを扱える。",
          "ローカル配送などに用いる転送方式である。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 16,
        "category": "システムセキュリティ",
        "prompt": "Linuxルーターで管理対象の2つのIPv4ネットワーク間を中継する。経路と許可ルールのほかに、OSのIPv4転送機能を示す設定はどれか。",
        "choices": [
          "net.ipv4.ip_default_ttl",
          "net.ipv4.ip_forward",
          "net.ipv4.tcp_keepalive_time",
          "net.ipv4.ip_local_port_range"
        ],
        "correct": 1,
        "reasons": [
          "自ホストが生成するパケットの標準TTLを指定する。",
          "インターフェース間のIPv4転送を制御する。",
          "TCPの生存確認を開始するまでの時間を指定する。",
          "自動割り当てするローカルポートの範囲を決める。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 17,
        "category": "システムセキュリティ",
        "prompt": "既存のFTPサービスの運用資料を整備している。パッシブモードでファイル転送用のデータ接続を開始するのはどちらか。",
        "choices": [
          "サーバーからクライアントへ接続する",
          "制御接続でファイルも送る",
          "双方がUDPで送信する",
          "クライアントからサーバーへ接続する"
        ],
        "correct": 3,
        "reasons": [
          "アクティブモードの動作である。",
          "FTPでは制御とデータに別接続を使う。",
          "FTPのデータ接続にはTCPを使う。",
          "サーバーが通知した待受ポートにクライアントが接続する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 18,
        "category": "システムセキュリティ",
        "prompt": "SSHで定期保守先のサーバーが前回確認した相手かを照合する。利用者ごとに既知のホスト公開鍵を記録する標準ファイルはどれか。",
        "choices": [
          "~/.ssh/authorized_keys",
          "~/.ssh/known_hosts",
          "~/.ssh/config",
          "/etc/ssh/sshd_config"
        ],
        "correct": 1,
        "reasons": [
          "ログインを許可する利用者の公開鍵を登録する。",
          "接続先とホスト鍵の対応を記録する。",
          "接続先ごとのクライアント設定を書く。",
          "サーバー側の動作を設定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 19,
        "category": "システムセキュリティ",
        "prompt": "Linux配布元のセキュリティ告知が届いた。古い上流版に修正が取り込まれる場合もある。自社サーバーの更新要否を何で判断するか。",
        "choices": [
          "上流の主バージョンだけを比較する",
          "サーバーの稼働日数で決める",
          "対象リリースと修正済みパッケージ版を照合する",
          "告知の発行月だけを見る"
        ],
        "correct": 2,
        "reasons": [
          "配布元が個別に取り込んだ修正を区別できない。",
          "稼働期間からは修正の有無が分からない。",
          "配布元の修正履歴を踏まえて該当性を判断できる。",
          "対象製品や導入版を特定できない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 20,
        "category": "システムセキュリティ",
        "prompt": "OpenVPNの拠点間接続で、Ethernetフレームを橋渡しせずIPパケットをルーティングしたい。選ぶ仮想デバイスはどれか。",
        "choices": [
          "TUN",
          "TAP",
          "ループバック",
          "ボンディング"
        ],
        "correct": 0,
        "reasons": [
          "ネットワーク層でIPパケットを扱う。",
          "リンク層でEthernetフレームを扱う。",
          "同一ホスト内の通信に使う。",
          "複数の回線を論理的に束ねる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      }
    ]
  }
};
