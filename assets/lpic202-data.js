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
      },
      {
        "number": 21,
        "category": "ネットワーククライアント管理",
        "prompt": "部署のLDAPディレクトリで、基点の部署エントリを除き、直属の子エントリだけを検索したい。ldapsearchの検索範囲に何を指定するか。",
        "choices": [
          "base",
          "sub",
          "one",
          "children"
        ],
        "correct": 2,
        "reasons": [
          "基点だけを対象にする。",
          "基点とその下の全階層を含む。",
          "基点の直下の一階層だけを対象にする。",
          "基点を除く子孫全体が対象で、孫も含む。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/ldapsearch.1.html"
      },
      {
        "number": 22,
        "category": "DNSサーバー",
        "prompt": "支店の端末が繰り返し問い合わせる外部の名前について、BINDで取得した回答を再利用したい。再問い合わせまでのキャッシュ有効時間の基準はどれか。",
        "choices": [
          "MXの優先度",
          "SOAのSerial",
          "TTL",
          "SOAのRetry"
        ],
        "correct": 2,
        "reasons": [
          "配送先を選ぶ順序に使う。",
          "ゾーンの版を比較する。",
          "レコードをキャッシュできる時間を秒単位で示す。",
          "セカンダリが更新確認に失敗した後の待ち時間である。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 23,
        "category": "DNSサーバー",
        "prompt": "社内のDNS管理を分担し、子ゾーンの管理を支店の権威DNSサーバーに委任する。親ゾーンで委任先を示すレコードはどれか。",
        "choices": [
          "CNAME",
          "NS",
          "PTR",
          "TXT"
        ],
        "correct": 1,
        "reasons": [
          "別名に対する正式名を示す。",
          "子ゾーンを担当するネームサーバーを示す。",
          "一般に逆引きで名前を示す。",
          "文字列情報を格納する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 24,
        "category": "Webサービス",
        "prompt": "Apacheで部署のサイトを公開する。ディレクトリへのアクセス時に案内ページを優先し、なければ通常のトップページを返す。候補の順序を定める項目はどれか。",
        "choices": [
          "DocumentRoot",
          "ServerAdmin",
          "ErrorLog",
          "DirectoryIndex"
        ],
        "correct": 3,
        "reasons": [
          "公開するディレクトリの基点を決める。",
          "管理者の連絡先を示す。",
          "エラーの記録先を決める。",
          "先頭から順に既定のファイルを探す。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 25,
        "category": "Webサービス",
        "prompt": "Nginxで同じアプリを動かす複数のサーバーを一つの名前でまとめ、複数の転送設定から参照したい。どのブロックでグループを定義するか。",
        "choices": [
          "upstream",
          "location",
          "events",
          "types"
        ],
        "correct": 0,
        "reasons": [
          "転送先のサーバー群を定義できる。",
          "要求URIに対応する処理を定める。",
          "接続処理の動作を定める。",
          "拡張子とメディア型を対応付ける。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 26,
        "category": "Webサービス",
        "prompt": "Squidのキャッシュ用メモリ設定を見直す。主に転送中のオブジェクトやよく使うオブジェクトに割り当てるメモリ量の目安はどれか。",
        "choices": [
          "cache_mem",
          "cache_dir",
          "http_port",
          "access_log"
        ],
        "correct": 0,
        "reasons": [
          "オブジェクト用メモリの目安でありプロセス全体の上限ではない。",
          "ディスク上の保存先や容量を指定する。",
          "要求を受け付けるポートを決める。",
          "要求の記録方法を設定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 27,
        "category": "ファイル共有",
        "prompt": "共有文書の編集中にファイルがロックされた。Sambaサーバー側で現在の接続とロックの一覧を確認するにはどれを使うか。",
        "choices": [
          "testparm",
          "nmblookup",
          "smbpasswd",
          "smbstatus"
        ],
        "correct": 3,
        "reasons": [
          "設定ファイルの整合性を検査する。",
          "NetBIOS名を問い合わせる。",
          "利用者のパスワードを管理する。",
          "セッションやロック中のファイルを表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 28,
        "category": "ファイル共有",
        "prompt": "NFSの公開設定を点検する。サーバー上で現在のエクスポート一覧をオプション付きで表示するものはどれか。",
        "choices": [
          "mount",
          "exportfs -v",
          "df -h",
          "nfsstat -s"
        ],
        "correct": 1,
        "reasons": [
          "引数なしではローカルのマウント状況を表示する。",
          "対象を指定せず詳細表示すると公開条件も確認できる。",
          "使用量と空き容量を読みやすい単位で示す。",
          "サーバー側の処理統計を表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 29,
        "category": "ネットワーククライアント管理",
        "prompt": "ISC DHCPで支店の端末に、別ネットワークへの通信に使う既定のゲートウェイを配布する。どの項目を設定するか。",
        "choices": [
          "option domain-name-servers",
          "option subnet-mask",
          "option routers",
          "option broadcast-address"
        ],
        "correct": 2,
        "reasons": [
          "名前解決用サーバーを渡す。",
          "ネットワーク部の範囲を示す。",
          "端末が利用するルーターのアドレスを渡す。",
          "ブロードキャスト先を示す。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 30,
        "category": "ネットワーククライアント管理",
        "prompt": "LDAPへの登録予定データを、dnと属性名・値の組で表し、標準の交換形式で担当者に渡したい。どの形式を選ぶか。",
        "choices": [
          "CSV",
          "LDIF",
          "PEM",
          "INI"
        ],
        "correct": 1,
        "reasons": [
          "表の列を区切る形式でLDAP固有の変更表現は定めない。",
          "LDAPのエントリや変更をテキストで表現する。",
          "証明書などの符号化に用いる。",
          "一般的なセクション形式の設定に用いる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 31,
        "category": "ネットワーククライアント管理",
        "prompt": "PAMをサービスごとのファイルで管理している。ログイン開始時と終了時に実行する処理はどの種類に分類するか。",
        "choices": [
          "account",
          "auth",
          "password",
          "session"
        ],
        "correct": 3,
        "reasons": [
          "アカウントの利用可否を判断する。",
          "利用者の本人確認を行う。",
          "認証情報の更新を行う。",
          "セッションの開始と終了に伴う処理を担う。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 32,
        "category": "ネットワーククライアント管理",
        "prompt": "OpenLDAPの管理者が、ディレクトリ内の資料担当グループを一意に指す名前を台帳に記載する。同じ短い名前のグループが別部署にもある。何を記載するか。",
        "choices": [
          "RDN",
          "属性名cn",
          "DN",
          "objectClass"
        ],
        "correct": 2,
        "reasons": [
          "直属の親の下での相対名なので親が異なる場合に重なる。",
          "名前を格納する属性の種類しか示さない。",
          "上位階層を含む識別名でエントリを特定する。",
          "エントリの構造や属性の種類を規定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 33,
        "category": "メールサービス",
        "prompt": "Postfixの運用担当が、受信や配送を担う各サービスの起動方法やプロセス数の上限を行ごとに確認する。どのファイルを見るか。",
        "choices": [
          "master.cf",
          "main.cf",
          "aliases",
          "resolv.conf"
        ],
        "correct": 0,
        "reasons": [
          "サービスごとに実行プログラムやプロセス制限を記載する。",
          "メールシステム全体のパラメーターを設定する。",
          "ローカルの宛先を別の宛先に展開する。",
          "名前解決に使うサーバーなどを指定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 34,
        "category": "メールサービス",
        "prompt": "Postfixのローカル配送で総務の代表名を複数人の宛先に展開したい。標準のローカル別名表を参照する設定はどれか。",
        "choices": [
          "myhostname",
          "relayhost",
          "mail_owner",
          "alias_maps"
        ],
        "correct": 3,
        "reasons": [
          "自ホストの完全修飾名を指定する。",
          "外部への中継先を指定する。",
          "メールシステムの所有アカウントを指定する。",
          "ローカル配送時の別名検索表を指定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 35,
        "category": "メールサービス",
        "prompt": "メール保管先を移行する。1通ずつ別ファイルに保存し、tmp、new、curで状態を管理する形式はどれか。",
        "choices": [
          "mbox",
          "Maildir",
          "MIME",
          "LMTP"
        ],
        "correct": 1,
        "reasons": [
          "原則として一つのメールボックスを一つのファイルにまとめる。",
          "受信途中や新着などをディレクトリで分ける。",
          "本文や添付の表現方法を定める。",
          "配送時の通信方式を定める。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 36,
        "category": "メールサービス",
        "prompt": "Postfixで設定の棚卸しをする。main.cfで明示的に設定されたパラメーターと値を一覧にしたい。どれを選ぶか。",
        "choices": [
          "postconf -n",
          "postconf -d",
          "postqueue -p",
          "postconf -m"
        ],
        "correct": 0,
        "reasons": [
          "main.cfに明記された設定を表示する。",
          "組み込みの既定値を表示する。",
          "配送待ちの一覧を表示する。",
          "利用可能な検索表の種類を表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 37,
        "category": "システムセキュリティ",
        "prompt": "自社のLinuxルーターで、監視対象の宛先へOSが選択する経路をパケットを送らず確認したい。宛先を指定する操作はどれか。",
        "choices": [
          "ip link show",
          "ip neigh show",
          "ip route get",
          "ip address show"
        ],
        "correct": 2,
        "reasons": [
          "インターフェースの状態を表示する。",
          "近隣機器とリンク層アドレスの対応を表示する。",
          "指定した宛先への経路選択結果を返す。",
          "自ホストのインターフェースに付いたアドレスを表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 38,
        "category": "システムセキュリティ",
        "prompt": "既存のvsftpdサーバーで、許可されたファイル転送の記録を残す。アップロードとダウンロードのログを有効にする項目はどれか。",
        "choices": [
          "ftpd_banner",
          "idle_session_timeout",
          "local_umask",
          "xferlog_enable"
        ],
        "correct": 3,
        "reasons": [
          "接続時の案内文を決める。",
          "操作のないセッションの待ち時間を決める。",
          "ローカル利用者が作るファイルの権限に影響する。",
          "ファイル転送をログに記録する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 39,
        "category": "システムセキュリティ",
        "prompt": "保守担当者がOpenSSHクライアントで接続先ごとに既定の利用者名を設定する。Hostの設定内で指定する項目はどれか。",
        "choices": [
          "HostName",
          "User",
          "Port",
          "IdentityFile"
        ],
        "correct": 1,
        "reasons": [
          "実際に接続するホストを指定する。",
          "接続先で使うログイン名を指定する。",
          "接続先のポート番号を指定する。",
          "認証に使う鍵ファイルの場所を指定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 40,
        "category": "システムセキュリティ",
        "prompt": "社内VPNの保守で、認証局が発行した有効期限内の証明書のうち、廃止済み端末のものを失効として確認したい。OpenVPNで参照する一覧はどれか。",
        "choices": [
          "CRL",
          "CSR",
          "CA証明書",
          "接続状態ログ"
        ],
        "correct": 0,
        "reasons": [
          "認証局が失効させた証明書のシリアル番号などを掲載する。",
          "証明書の発行を依頼する情報である。",
          "認証局の公開鍵などを含むが失効一覧ではない。",
          "現在の接続状況を示すが証明書の失効を証明しない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 41,
        "category": "Webサービス",
        "prompt": "Apacheで部署ごとにアクセスログを分ける。各VirtualHost内で出力先ファイルと定義済みのログ書式名を組にして指定するのはどれか。",
        "choices": [
          "LogFormat",
          "ErrorLog",
          "CustomLog",
          "LogLevel"
        ],
        "correct": 2,
        "reasons": [
          "書式に名前を付けられるが出力先ファイルは指定しない。",
          "診断やエラーの記録先を指定する。",
          "アクセスログの出力先と使用する書式を指定できる。",
          "エラーログに記録する重要度を調整する。"
        ],
        "reference": "https://httpd.apache.org/docs/2.4/mod/mod_log_config.html#customlog"
      },
      {
        "number": 42,
        "category": "DNSサーバー",
        "prompt": "社内DNSで、同じメールドメインに優先度10と30のMXがある。両方が利用できるとき、送信側の標準的な選択はどれか。",
        "choices": [
          "10を優先する",
          "30を優先する",
          "常に半数ずつに分ける",
          "TTLが短い方を優先する"
        ],
        "correct": 0,
        "reasons": [
          "MXの優先度は小さい値ほど優先される。",
          "値の大小と優先順が逆である。",
          "異なる優先度は均等配分を指示しない。",
          "TTLはキャッシュの有効期間を決める。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 43,
        "category": "DNSサーバー",
        "prompt": "社内のBINDで、キャッシュにない外部名の問い合わせを決まった上位DNSに転送する。上位DNSのアドレスを列挙する設定はどれか。",
        "choices": [
          "listen-on",
          "forwarders",
          "directory",
          "allow-query"
        ],
        "correct": 1,
        "reasons": [
          "自分が問い合わせを受けるIPv4アドレスなどを指定する。",
          "転送先のDNSサーバーを指定する。",
          "作業ディレクトリを指定する。",
          "問い合わせを受け付ける相手を定める。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 44,
        "category": "DNSサーバー",
        "prompt": "署名済みの子ゾーンを親ゾーンからDNSSECで検証できるようにする。子のDNSKEYのダイジェストなどを親側に登録するレコードはどれか。",
        "choices": [
          "RRSIG",
          "DNSKEY",
          "NSEC",
          "DS"
        ],
        "correct": 3,
        "reasons": [
          "レコード集合への署名を保持する。",
          "公開鍵そのものを保持する。",
          "名前やレコード種別が存在しないことの証明に使う。",
          "親から子の鍵への信頼をつなぐ。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 45,
        "category": "Webサービス",
        "prompt": "Apacheの設定変更を反映する際、処理中のリクエストを完了させてから古い子プロセスを順次入れ替えたい。apachectlのどの操作を選ぶか。",
        "choices": [
          "configtest",
          "graceful-stop",
          "graceful",
          "status"
        ],
        "correct": 2,
        "reasons": [
          "構文を検査するだけで反映しない。",
          "処理の完了を待つが新しい世代を起動しない。",
          "処理を終えた子から新設定の世代へ移行する。",
          "稼働状況を表示する操作である。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 46,
        "category": "Webサービス",
        "prompt": "Nginxで画像用のパスに対し、要求URIのうちlocationに一致した部分を指定のディレクトリに置き換えてファイルを探したい。どれを使うか。",
        "choices": [
          "alias",
          "root",
          "index",
          "default_type"
        ],
        "correct": 0,
        "reasons": [
          "一致した部分に代わるパスを指定する。",
          "指定した基点に要求URIを連結する。",
          "ディレクトリの既定ファイルを決める。",
          "既定のメディア型を決める。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 47,
        "category": "Webサービス",
        "prompt": "同じIPで複数のHTTPSサイトを運用し、サイトごとに証明書を選ぶ。HTTP要求を読む前にクライアントがTLSで接続先名を伝える仕組みはどれか。",
        "choices": [
          "Hostヘッダー",
          "SNI",
          "ALPN",
          "DNSのMX"
        ],
        "correct": 1,
        "reasons": [
          "通常はTLS確立後のHTTP要求に含まれる。",
          "TLSの開始時にサーバー名を通知できる。",
          "HTTPなど利用するアプリケーションプロトコルを交渉する。",
          "メールの配送先を示す。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 48,
        "category": "ファイル共有",
        "prompt": "Sambaで各利用者のホームディレクトリを個別の共有として動的に提供したい。利用者ごとに設定を列挙せずに済む特別なセクションはどれか。",
        "choices": [
          "[global]",
          "[printers]",
          "[public]",
          "[homes]"
        ],
        "correct": 3,
        "reasons": [
          "サーバー全般に関わる設定を記述する。",
          "プリンター共有のひな型になる。",
          "この名前だけではホーム共有を動的に生成しない。",
          "利用者名に対応するホーム共有のひな型になる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 49,
        "category": "ファイル共有",
        "prompt": "NFSサーバーで、変更を安定した記憶領域へ反映してからクライアントへ応答する方針を明示したい。どの公開オプションが該当するか。",
        "choices": [
          "sync",
          "ro",
          "root_squash",
          "subtree_check"
        ],
        "correct": 0,
        "reasons": [
          "安定した記憶領域への反映後に応答する。",
          "書き込み自体を認めない。",
          "クライアントの特権利用者を匿名IDに対応付ける。",
          "公開範囲内のファイルかを確認する仕組みである。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 50,
        "category": "ファイル共有",
        "prompt": "LinuxのNFSクライアントで、現在のマウントに使われているNFSの版や読み書きの転送サイズをまとめて調べたい。どれが適切か。",
        "choices": [
          "nfsstat -c",
          "exportfs -v",
          "nfsstat -m",
          "df -i"
        ],
        "correct": 2,
        "reasons": [
          "クライアントの処理統計を表示する。",
          "サーバー側の公開条件を表示する。",
          "マウントごとに有効なオプションを表示する。",
          "ファイルシステムのinode使用状況を表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 51,
        "category": "ネットワーククライアント管理",
        "prompt": "ISC DHCPで来客用端末に動的に貸し出すIPv4アドレスの開始と終了を指定する。subnet内で使う項目はどれか。",
        "choices": [
          "max-lease-time",
          "option domain-name",
          "fixed-address",
          "range"
        ],
        "correct": 3,
        "reasons": [
          "貸し出す時間の上限を示す。",
          "端末に渡すドメイン名を示す。",
          "特定の機器に割り当てるアドレスを示す。",
          "動的割り当てのアドレス範囲を示す。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 52,
        "category": "ネットワーククライアント管理",
        "prompt": "PAMの同じ処理段階で、あるモジュールが失敗しても残りの通常のチェックを続け、最終的には失敗とする。単純な制御フラグのどれか。",
        "choices": [
          "requisite",
          "required",
          "optional",
          "sufficient"
        ],
        "correct": 1,
        "reasons": [
          "失敗した時点で直ちに失敗を返す。",
          "失敗を記録して後続の評価を続ける。",
          "通常はその失敗だけで全体の失敗を決めない。",
          "成功時に条件次第で評価を終了できるが失敗は必須扱いにならない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 53,
        "category": "ネットワーククライアント管理",
        "prompt": "OpenLDAPで部署エントリに登録できる属性や必須属性を調べる。スキーマのどの定義にMUSTとMAYが記載されるか。",
        "choices": [
          "属性型の定義",
          "検索のbase DN",
          "objectClassの定義",
          "アクセス制御規則"
        ],
        "correct": 2,
        "reasons": [
          "個別の属性の構文や照合規則などを定める。",
          "検索を始める位置を示す。",
          "クラスが要求する属性と許容する属性を列挙する。",
          "利用者ごとに許可する操作を定める。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 54,
        "category": "メールサービス",
        "prompt": "Postfixで自社サーバー自身が最終配送先としてローカル配送を行うドメインを設定する。仮想ドメインを使わない場合の設定はどれか。",
        "choices": [
          "myorigin",
          "mydestination",
          "mynetworks",
          "relayhost"
        ],
        "correct": 1,
        "reasons": [
          "自ホストから送るメールの既定のドメインに関わる。",
          "ローカルで受け持つ宛先ドメインを指定する。",
          "信頼するクライアントのネットワークを指定する。",
          "外向きの配送を委ねる中継先を指定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 55,
        "category": "メールサービス",
        "prompt": "メール利用者が、受信時に件名の条件でメールをフォルダーに振り分けたい。サーバーが対応しており、PCを閉じていても処理するためのフィルター記述言語はどれか。",
        "choices": [
          "IMAP",
          "SMTP",
          "MIME",
          "Sieve"
        ],
        "correct": 3,
        "reasons": [
          "保存されたメールを操作するプロトコルである。",
          "メールを転送するプロトコルである。",
          "本文や添付のデータ形式を表す。",
          "配送時などのメール選別規則を記述できる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 56,
        "category": "システムセキュリティ",
        "prompt": "Linuxルーターで同じ宛先プレフィックスへの候補が同じ経路表に二つある。他の条件が同じで、metricが100と200ならどちらが優先されるか。",
        "choices": [
          "100の経路",
          "200の経路",
          "常に交互に使う",
          "最後に追加した経路"
        ],
        "correct": 0,
        "reasons": [
          "同条件では小さいmetricを優先する。",
          "数値が大きいほど優先される仕組みではない。",
          "異なるmetricの指定は交互利用の指定ではない。",
          "追加時刻で優先度は決まらない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 57,
        "category": "システムセキュリティ",
        "prompt": "vsftpdでローカル利用者が新しく作成するファイルの許可ビットを制限したい。作成時のマスクを設定する項目はどれか。",
        "choices": [
          "local_umask",
          "anon_umask",
          "local_max_rate",
          "max_clients"
        ],
        "correct": 0,
        "reasons": [
          "ローカル利用者の新規作成時に許可ビットを絞る。",
          "匿名利用者の作成時に使う。",
          "ローカル利用者の転送速度を制限する。",
          "同時接続数に関わる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 58,
        "category": "システムセキュリティ",
        "prompt": "OpenSSHで保守担当者の古い公開鍵と更新後の鍵を台帳と照合する。公開鍵ファイルからフィンガープリントを表示する用途に合うものはどれか。",
        "choices": [
          "ssh-add -l",
          "ssh -V",
          "ssh -G",
          "ssh-keygen -l"
        ],
        "correct": 3,
        "reasons": [
          "エージェントに登録された鍵の指紋を一覧にする。",
          "クライアントの版を表示する。",
          "接続先に適用する設定を表示する。",
          "鍵を指定して指紋を表示するためのオプションである。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 59,
        "category": "システムセキュリティ",
        "prompt": "保守作業でOpenSSHの秘密鍵を担当者の端末内で管理し、同じ作業時間中の署名要求をローカルで受けるプロセスを使いたい。どれが該当するか。",
        "choices": [
          "ssh-add",
          "ssh-agent",
          "sshd",
          "sftp"
        ],
        "correct": 1,
        "reasons": [
          "鍵をエージェントへ登録するクライアントである。",
          "登録した鍵を保持し署名要求に応じる。",
          "接続を受けるサーバープロセスである。",
          "ファイル転送用のクライアントである。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 60,
        "category": "システムセキュリティ",
        "prompt": "OpenVPNで本社と支店の接続を運用している。通信が途絶えた場合に一定時間後の再接続判断を助けるため、定期的な生存確認とタイムアウトをまとめて設定するのはどれか。",
        "choices": [
          "dev",
          "proto",
          "keepalive",
          "status"
        ],
        "correct": 2,
        "reasons": [
          "仮想ネットワークデバイスを指定する。",
          "通信に使うプロトコルを指定する。",
          "pingとping-restartの設定をまとめて指定できる。",
          "稼働状況の出力先などを指定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 61,
        "category": "DNSサーバー",
        "prompt": "BINDで管理する社内ゾーンについて、通常の名前解決は社内端末に提供しつつ、ゾーン転送を受けられる相手は指定したセカンダリDNSだけに限定したい。転送先の許可範囲を定める項目はどれか。",
        "choices": [
          "allow-query",
          "allow-transfer",
          "allow-update",
          "allow-recursion"
        ],
        "correct": 1,
        "reasons": [
          "通常のDNS問い合わせを受け付ける相手を定める。",
          "ゾーン転送を許可する相手を指定し、通常の問い合わせとは別に管理できる。",
          "動的更新を許可する相手を定める。",
          "再帰的な名前解決を利用できる相手を定める。"
        ],
        "reference": "https://bind9.readthedocs.io/en/stable/reference.html#namedconf-statement-allow-transfer"
      },
      {
        "number": 62,
        "category": "DNSサーバー",
        "prompt": "社内の権威DNSでゾーンを更新した。定期確認の時刻を待たず、セカンダリに更新の確認を促すDNSの仕組みはどれか。",
        "choices": [
          "AXFR",
          "NOTIFY",
          "IXFR",
          "PTR"
        ],
        "correct": 1,
        "reasons": [
          "ゾーン全体を転送する方式で、更新を知らせる通知ではない。",
          "変更の通知を受けた側が更新の必要性を確認する。",
          "変更分を転送する方式である。",
          "アドレスから名前を引く際に用いるレコードである。"
        ],
        "reference": "https://bind9.readthedocs.io/en/stable/reference.html"
      },
      {
        "number": 63,
        "category": "DNSサーバー",
        "prompt": "BINDで複数のゾーンを管理している。個別のゾーンデータを検査する前に、named.conf自体の文法を標準の専用ツールで点検したい。どれを選ぶか。",
        "choices": [
          "named-checkzone",
          "dig",
          "named-checkconf",
          "rndc status"
        ],
        "correct": 2,
        "reasons": [
          "個別ゾーンのデータを検査する。",
          "DNSサーバーの応答を確認する。",
          "設定ファイルの構文を解析する。",
          "稼働中のサーバーの状態を表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 64,
        "category": "Webサービス",
        "prompt": "Apacheで新しいサイトを追加した。起動前に、どの仮想ホストがどのアドレスやポートに割り当てられたかを解析結果から確認するにはどれを使うか。",
        "choices": [
          "apachectl -M",
          "apachectl -v",
          "apachectl -l",
          "apachectl -S"
        ],
        "correct": 3,
        "reasons": [
          "読み込まれるモジュールを表示する。",
          "サーバーのバージョンを表示する。",
          "コンパイル時に組み込まれたモジュールを表示する。",
          "解析した仮想ホストの対応関係を表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 65,
        "category": "Webサービス",
        "prompt": "Apacheの複数サイトで同じ設定断片を使う。必須の共通ファイルを読み込み、ファイル名を直接指定してそのファイルがなければ設定エラーにしたい。選ぶ指令はどれか。",
        "choices": [
          "Include",
          "IncludeOptional",
          "Alias",
          "ServerRoot"
        ],
        "correct": 0,
        "reasons": [
          "指定した必須ファイルを設定の一部として取り込む。",
          "対象が存在しなくても無視できるため欠落に気付きにくい。",
          "URLと実ファイルの場所を対応付ける。",
          "設定などの基点となるディレクトリを指定する。"
        ],
        "reference": "https://httpd.apache.org/docs/2.4/mod/core.html#include"
      },
      {
        "number": 66,
        "category": "Webサービス",
        "prompt": "Squid 6で社員用の送信元ネットワークを名前付きのaclとして定義した。HTTP要求をその条件で許可するか拒否するかを順に判定する行はどれか。",
        "choices": [
          "http_access",
          "acl",
          "cache_dir",
          "visible_hostname"
        ],
        "correct": 0,
        "reasons": [
          "定義済みの条件に基づき要求の可否を決める。",
          "条件に名前を付けるだけで許可や拒否は決めない。",
          "保存領域を指定する。",
          "外部に表示するプロキシ名を指定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 67,
        "category": "Webサービス",
        "prompt": "Nginxのリバースプロキシで、上流に送るHTTP要求のヘッダーを、運用チームが決めた値に設定したい。どの指令が該当するか。",
        "choices": [
          "add_header",
          "proxy_read_timeout",
          "proxy_buffer_size",
          "proxy_set_header"
        ],
        "correct": 3,
        "reasons": [
          "クライアントに返す応答ヘッダーを追加する。",
          "上流からの読み取り間隔に対する制限を定める。",
          "上流の応答の先頭部分を読むバッファーを定める。",
          "上流への要求ヘッダーを設定する。"
        ],
        "reference": "https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_set_header"
      },
      {
        "number": 68,
        "category": "ファイル共有",
        "prompt": "Sambaの部門共有で、ログイン済みの利用者のうち指定グループだけが接続できるようにしたい。ファイル権限も別途適切に設定する。共有定義で使う項目はどれか。",
        "choices": [
          "browseable",
          "comment",
          "valid users",
          "create mask"
        ],
        "correct": 2,
        "reasons": [
          "共有一覧に載せるかを決める。",
          "共有の説明文を設定する。",
          "共有への接続を許す利用者やグループを指定する。",
          "新規ファイルの許可ビットを制限する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 69,
        "category": "ファイル共有",
        "prompt": "Sambaの既存共有に対し、Linux端末から正規の利用者として接続し、対話形式でディレクトリの移動やファイルの取得を行いたい。マウントせずに使える専用クライアントはどれか。",
        "choices": [
          "mount.cifs",
          "smbclient",
          "smbstatus",
          "smbd"
        ],
        "correct": 1,
        "reasons": [
          "共有をローカルのディレクトリにマウントする。",
          "対話式のファイル操作を提供する。",
          "サーバー側の接続状態を確認する。",
          "ファイル共有を提供するデーモンである。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 70,
        "category": "ファイル共有",
        "prompt": "NFSの公開設定で、クライアントのUID 0によるアクセスをサーバー側で匿名ユーザーに対応付け、通常の利用者のUIDは維持したい。どれを明示するか。",
        "choices": [
          "all_squash",
          "sync",
          "root_squash",
          "ro"
        ],
        "correct": 2,
        "reasons": [
          "一般利用者も含めて匿名IDに対応付ける。",
          "書き込みに応答するタイミングを定める。",
          "クライアントの特権IDを匿名IDへ対応付ける。",
          "書き込みを禁止するがIDの対応付けは定めない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 71,
        "category": "ネットワーククライアント管理",
        "prompt": "ISC DHCPで利用者から、現在どの端末にいつまでアドレスを貸し出しているか問い合わせがあった。サーバーが記録した貸出履歴と有効期限を確認するファイルはどれか。",
        "choices": [
          "dhcpd.conf",
          "dhclient.conf",
          "resolv.conf",
          "dhcpd.leases"
        ],
        "correct": 3,
        "reasons": [
          "貸出範囲や配布条件を定義する。",
          "端末側のDHCPクライアントを設定する。",
          "名前解決先などを設定する。",
          "リースの開始や終了などの情報を保存する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 72,
        "category": "ネットワーククライアント管理",
        "prompt": "OpenLDAPのldapsearchで部署ごとに検索を分ける。検索を始めるエントリの識別名を指定するオプションはどれか。",
        "choices": [
          "-s",
          "-b",
          "-D",
          "-H"
        ],
        "correct": 1,
        "reasons": [
          "基点からどの階層まで探すかを指定する。",
          "検索の基点となるDNを指定する。",
          "接続時の認証に使うDNを指定する。",
          "接続先のLDAP URIを指定する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/ldapsearch.1.html"
      },
      {
        "number": 73,
        "category": "ネットワーククライアント管理",
        "prompt": "PAMを通じて、ログインした利用者のプロセス数や開けるファイル数に運用基準を適用する。limits.confを読み込むモジュールはどれか。",
        "choices": [
          "pam_limits",
          "pam_env",
          "pam_motd",
          "pam_unix"
        ],
        "correct": 0,
        "reasons": [
          "セッションに資源の上限を設定する。",
          "環境変数を設定する。",
          "ログイン時のお知らせを表示する。",
          "標準的なUnixの利用者情報による認証などを担う。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 74,
        "category": "メールサービス",
        "prompt": "Postfixが別のメールサーバーへ送信する側として動くときのTLS方針を確認したい。接続を受ける側の設定と区別して選ぶ項目はどれか。",
        "choices": [
          "smtpd_tls_security_level",
          "mydestination",
          "alias_maps",
          "smtp_tls_security_level"
        ],
        "correct": 3,
        "reasons": [
          "SMTPサーバーとして受ける側のTLS方針を定める。",
          "自サーバーが最終配送するドメインを定める。",
          "ローカル配送の別名検索表を定める。",
          "SMTPクライアントとして送る側のTLS方針を定める。"
        ],
        "reference": "https://www.postfix.org/postconf.5.html#smtp_tls_security_level"
      },
      {
        "number": 75,
        "category": "メールサービス",
        "prompt": "Dovecotで休暇中の自動返信を用意する。同じ送信者への返信間隔も管理できるSieveの拡張はどれか。",
        "choices": [
          "fileinto",
          "copy",
          "vacation",
          "imap4flags"
        ],
        "correct": 2,
        "reasons": [
          "指定フォルダーへメールを保存する。",
          "転送や振り分け時に元のメールを残す動作を補う。",
          "不在通知と同じ相手への再通知間隔を扱う。",
          "既読などのフラグを操作する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 76,
        "category": "メールサービス",
        "prompt": "Dovecotの設定を複数のファイルに分けた。読み込んだ設定のうち既定値と異なる項目をまとめて確認するにはどれを使うか。",
        "choices": [
          "doveconf -n",
          "doveconf -d",
          "doveadm who",
          "postconf -n"
        ],
        "correct": 0,
        "reasons": [
          "既定値から変更された設定を表示する。",
          "既定の設定を表示する。",
          "接続している利用者の情報を表示する。",
          "Postfix側の設定を表示する。"
        ],
        "reference": "https://doc.dovecot.org/main/core/man/doveconf.1.html"
      },
      {
        "number": 77,
        "category": "システムセキュリティ",
        "prompt": "Linuxルーターの経路表に宛先と一致する/24と/16の経路があり、どちらも利用可能である。同じ表で通常の宛先検索をするとき最初に優先する基準はどれか。",
        "choices": [
          "一致する範囲が広い方",
          "一致するプレフィックスが長い方",
          "登録日時が古い方",
          "常にmetricが小さい方"
        ],
        "correct": 1,
        "reasons": [
          "/16はより多くの宛先を含むが具体性が低い。",
          "より具体的な範囲を示す/24が優先される。",
          "登録日時は最長一致の基準ではない。",
          "異なる長さの経路では先に最長一致を適用する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 78,
        "category": "システムセキュリティ",
        "prompt": "既存のvsftpdサービスで、通常のファイル転送が回線を占有しないようにしたい。ローカル利用者の転送速度をバイト毎秒で制限する項目はどれか。",
        "choices": [
          "max_clients",
          "idle_session_timeout",
          "anon_max_rate",
          "local_max_rate"
        ],
        "correct": 3,
        "reasons": [
          "同時に接続できるクライアント数を制限する。",
          "操作のない時間に上限を設ける。",
          "匿名利用者の転送速度を制限する。",
          "ローカル利用者の転送速度に上限を設ける。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 79,
        "category": "システムセキュリティ",
        "prompt": "保守先ごとにOpenSSHクライアントの設定を分けている。接続を開始する前に、対象ホストについて設定を評価した結果を表示するオプションはどれか。",
        "choices": [
          "-V",
          "-Q",
          "-G",
          "-p"
        ],
        "correct": 2,
        "reasons": [
          "クライアントのバージョンを表示する。",
          "サポートされる方式などを一覧にする。",
          "HostやMatchを評価した設定を出力して終了する。",
          "接続に使うポートを指定する。"
        ],
        "reference": "https://man.openbsd.org/ssh.1"
      },
      {
        "number": 80,
        "category": "システムセキュリティ",
        "prompt": "OpenVPNの運用担当者が、マルチクライアント構成で現在の接続利用者と経路の一覧を定期的にファイルに書き出したい。どの設定が適切か。",
        "choices": [
          "status",
          "verb",
          "keepalive",
          "dev"
        ],
        "correct": 0,
        "reasons": [
          "接続状況や経路表のスナップショットを出力する。",
          "ログの詳しさを調整する。",
          "相手の生存確認を設定する。",
          "使用する仮想ネットワークデバイスを指定する。"
        ],
        "reference": "https://openvpn.net/community-docs/community-articles/openvpn-2-6-manual.html"
      },
      {
        "number": 81,
        "category": "ネットワーククライアント管理",
        "prompt": "社内ディレクトリで利用者を一元管理している。各Linux端末で利用者が初めてセッションを開始するとき、その端末にホームディレクトリがなければ作成したい。どのPAMモジュールが適しているか。",
        "choices": [
          "pam_mkhomedir",
          "pam_limits",
          "pam_env",
          "pam_motd"
        ],
        "correct": 0,
        "reasons": [
          "セッション開始時にホームディレクトリが存在しなければ作成する。",
          "プロセス数などの資源制限を適用する。",
          "環境変数を設定する。ホームのパスを変数に設定してもディレクトリは作成されない。",
          "ログイン時に案内文を表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/pam_mkhomedir.8.html"
      },
      {
        "number": 82,
        "category": "DNSサーバー",
        "prompt": "社内の印刷サーバーはアドレスを変更することがある。利用者向けの別名を既存の正式なホスト名に向け、アドレスの管理を正式名側にまとめたい。別名には他のレコードを置かない。何を使うか。",
        "choices": [
          "CNAME",
          "A",
          "NS",
          "MX"
        ],
        "correct": 0,
        "reasons": [
          "別名から正式名を参照できる。",
          "IPv4アドレスを直接持つため二重管理になる。",
          "ゾーンの権威サーバーを示す。",
          "メールの配送先を示す。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 83,
        "category": "DNSサーバー",
        "prompt": "BINDのゾーンファイルで相対名を使っている。途中から相対名に補うドメイン名を変更する指令はどれか。",
        "choices": [
          "$TTL",
          "$ORIGIN",
          "$INCLUDE",
          "$GENERATE"
        ],
        "correct": 1,
        "reasons": [
          "レコードの既定の有効期間を指定する。",
          "以後の相対名を完全な名前にする基点を設定する。",
          "別ファイルの記述を取り込む。",
          "番号の範囲から複数レコードを生成する。"
        ],
        "reference": "https://bind9.readthedocs.io/en/stable/chapter3.html"
      },
      {
        "number": 84,
        "category": "Webサービス",
        "prompt": "Apacheで公開ディレクトリごとの設定を中央で管理する。対象ディレクトリで.htaccess内の指令をどの種類まで認めるか決める項目はどれか。",
        "choices": [
          "DirectoryIndex",
          "AccessFileName",
          "Options",
          "AllowOverride"
        ],
        "correct": 3,
        "reasons": [
          "既定のページ候補を指定する。",
          "設定ファイルの名前を指定する。",
          "ディレクトリで有効な機能を選択する。",
          "ディレクトリごとの設定ファイルに許可する指令の種類を定める。"
        ],
        "reference": "https://httpd.apache.org/docs/2.4/mod/core.html#allowoverride"
      },
      {
        "number": 85,
        "category": "Webサービス",
        "prompt": "Nginxの更新前に、設定の構文と参照ファイルを開けるかを検査したい。設定内容を標準出力に展開せず、稼働中の設定も変更しない操作はどれか。",
        "choices": [
          "nginx -T",
          "nginx -v",
          "nginx -t",
          "nginx -s reload"
        ],
        "correct": 2,
        "reasons": [
          "検査に加えて設定内容も出力する。",
          "バージョンを表示する。",
          "構文と参照ファイルの検査を行う。",
          "稼働プロセスに再読み込みを要求する。"
        ],
        "reference": "https://nginx.org/en/docs/switches.html"
      },
      {
        "number": 86,
        "category": "Webサービス",
        "prompt": "Squid 6で本社の上位プロキシを親として登録したい。相手のホスト名や種類、ポートをまとめて指定する指令はどれか。",
        "choices": [
          "http_port",
          "cache_mem",
          "cache_peer",
          "access_log"
        ],
        "correct": 2,
        "reasons": [
          "自分がHTTP要求を受けるポートを指定する。",
          "オブジェクト用のメモリ量を指定する。",
          "親や兄弟となるプロキシの情報を定義する。",
          "アクセスの記録先を指定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 87,
        "category": "ファイル共有",
        "prompt": "Sambaで新しい共有を定義する。利用者に見せる共有名とサーバー内のディレクトリ名が違う。実際の保存先を指定する項目はどれか。",
        "choices": [
          "workgroup",
          "comment",
          "directory mask",
          "path"
        ],
        "correct": 3,
        "reasons": [
          "所属するワークグループなどを指定する。",
          "共有の説明を記載する。",
          "新規ディレクトリの許可ビットを制限する。",
          "共有に対応するディレクトリを指定する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 88,
        "category": "ファイル共有",
        "prompt": "LinuxのNFSクライアントで、サーバーの一時停止中も処理の待ち時間よりデータの整合性を優先する。要求がタイムアウトしても応答まで再試行し続ける動作を明示するのはどれか。",
        "choices": [
          "soft",
          "hard",
          "timeo",
          "rsize"
        ],
        "correct": 1,
        "reasons": [
          "所定の再試行後にエラーを返す。",
          "タイムアウト後も要求の再試行を継続する。",
          "応答を待つ時間を調整する。",
          "一度に読み取るデータ量に関わる。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/nfs.5.html"
      },
      {
        "number": 89,
        "category": "ネットワーククライアント管理",
        "prompt": "ISC DHCPで別のネットワークにある既存のDHCPサーバーを利用したい。端末からのブロードキャストを受けてサーバーへ中継する役割はどれか。",
        "choices": [
          "DHCPリレー",
          "DNSフォワーダー",
          "DHCPクライアント",
          "NTPサーバー"
        ],
        "correct": 0,
        "reasons": [
          "端末と別ネットワークのサーバーの間でDHCPメッセージを中継する。",
          "名前解決の問い合わせを上位へ渡す。",
          "自端末用のネットワーク設定を取得する。",
          "機器に時刻情報を提供する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 90,
        "category": "ネットワーククライアント管理",
        "prompt": "OpenLDAPの管理者が引き継いだ環境では、稼働中のサーバー設定をディレクトリのエントリとして管理している。この設定ツリーの基点はどれか。",
        "choices": [
          "cn=Monitor",
          "cn=config",
          "dc=example,dc=org",
          "ou=People"
        ],
        "correct": 1,
        "reasons": [
          "稼働状況などを提供する監視用のツリーである。",
          "動的設定を保持するツリーの基点である。",
          "組織のデータ用に使うことがある識別名である。",
          "人物のエントリをまとめる組織単位の例である。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 91,
        "category": "ネットワーククライアント管理",
        "prompt": "PAMを利用する複数のサービスで、利用者の環境変数を同じ規則で設定する。専用のモジュールはどれか。",
        "choices": [
          "pam_motd",
          "pam_limits",
          "pam_mkhomedir",
          "pam_env"
        ],
        "correct": 3,
        "reasons": [
          "ログイン時にメッセージを表示する。",
          "資源制限を適用する。",
          "存在しないホームディレクトリを作成する。",
          "設定ファイルから環境変数を設定できる。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/pam_env.8.html"
      },
      {
        "number": 92,
        "category": "ネットワーククライアント管理",
        "prompt": "OpenLDAPで夜間にディレクトリのデータベースを保守する。サーバー停止中にローカルのデータベースからエントリをLDIF形式で書き出す専用ツールはどれか。",
        "choices": [
          "slapcat",
          "slapadd",
          "slapindex",
          "ldapsearch"
        ],
        "correct": 0,
        "reasons": [
          "データベースを直接読みLDIFとして出力する。",
          "LDIFからデータベースに取り込む。",
          "検索用の索引を再構築する。",
          "稼働しているLDAPサーバーに問い合わせる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 93,
        "category": "メールサービス",
        "prompt": "Postfixでローカルの別名ファイルを管理している。テキスト形式の/etc/aliasesを更新した後、対応する索引付き別名データベースを作り直すにはどれを使うか。",
        "choices": [
          "postqueue -p",
          "postconf -m",
          "newaliases",
          "doveconf -n"
        ],
        "correct": 2,
        "reasons": [
          "配送待ちメールを表示する。",
          "利用できる検索表の種類を表示する。",
          "設定されたローカル別名データベースを再構築する。",
          "Dovecotの設定を表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 94,
        "category": "メールサービス",
        "prompt": "Sieveで部署宛てのメールを専用フォルダーへ保存し、受信箱にも通常どおり残したい。copy拡張が利用できるとき、fileintoに付けて暗黙のkeepを取り消さない指定はどれか。",
        "choices": [
          ":contains",
          ":is",
          ":matches",
          ":copy"
        ],
        "correct": 3,
        "reasons": [
          "文字列が含まれるかを判定する。",
          "文字列の一致を判定する。",
          "パターンとの一致を判定する。",
          "振り分け後も暗黙の受信箱への保存を維持する。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc3894.html"
      },
      {
        "number": 95,
        "category": "システムセキュリティ",
        "prompt": "支店のIPv4アドレス設計で、RFC 1918のプライベートアドレス範囲だけで構成されるネットワークを選びたい。どれが該当するか。",
        "choices": [
          "172.32.0.0/16",
          "172.16.0.0/12",
          "169.254.0.0/16",
          "192.0.2.0/24"
        ],
        "correct": 1,
        "reasons": [
          "第2オクテットがプライベート範囲の上限を超える。",
          "172.16から172.31までのプライベート範囲である。",
          "IPv4リンクローカル用である。",
          "文書の例示用に予約された範囲である。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc1918.html"
      },
      {
        "number": 96,
        "category": "システムセキュリティ",
        "prompt": "IPv6の設計書で、同一リンク内の通信に使い、ルーターが別のリンクへ転送しないリンクローカルユニキャストの範囲を確認する。どれか。",
        "choices": [
          "fc00::/7",
          "ff00::/8",
          "fe80::/10",
          "::1/128"
        ],
        "correct": 2,
        "reasons": [
          "ユニークローカル用で複数リンクにまたがって利用できる。",
          "マルチキャスト用である。",
          "リンクローカルユニキャスト用の範囲である。",
          "自ホストへのループバックである。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc4291.html"
      },
      {
        "number": 97,
        "category": "システムセキュリティ",
        "prompt": "OpenSSHサーバーで保守作業を担当するアカウントだけにログインを許可したい。利用者名の許可リストを設定する項目はどれか。",
        "choices": [
          "AllowUsers",
          "AllowGroups",
          "PubkeyAuthentication",
          "LoginGraceTime"
        ],
        "correct": 0,
        "reasons": [
          "ログインを認める利用者名のパターンを指定する。",
          "グループ名を基準にする。",
          "公開鍵認証を利用するかを決める。",
          "認証を完了するまでの制限時間を決める。"
        ],
        "reference": "https://man.openbsd.org/sshd_config.5"
      },
      {
        "number": 98,
        "category": "システムセキュリティ",
        "prompt": "OpenSSHサーバーの設定を変更する前に、正規の保守担当者が作業中の接続を失わないようにする。構文検査を終えた後の確認方法として適切なのはどれか。",
        "choices": [
          "反映前の接続だけで作業を続ける",
          "構文検査の成功だけで完了とする",
          "サーバーの時刻だけを確認する",
          "既存の管理接続を保ち、反映後に別の接続でログインを確認する"
        ],
        "correct": 3,
        "reasons": [
          "既存接続では反映後の新規認証を検証できない。",
          "構文が正しくても意図した利用者が接続できるとは限らない。",
          "時刻の確認だけではログインの可否は分からない。",
          "現在の作業経路を維持しつつ新しい設定での接続可否を確認できる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 99,
        "category": "システムセキュリティ",
        "prompt": "vsftpdで利用者が操作しないまま残った制御セッションを、一定秒数経過後に終了したい。どの設定を確認するか。",
        "choices": [
          "data_connection_timeout",
          "idle_session_timeout",
          "local_max_rate",
          "max_clients"
        ],
        "correct": 1,
        "reasons": [
          "データ転送が進まない時間を制限する。",
          "次のFTPコマンドを待つ時間を制限する。",
          "ローカル利用者の転送速度を制限する。",
          "同時接続数を制限する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 100,
        "category": "システムセキュリティ",
        "prompt": "OpenVPNで、承認された保守用クライアントの接続先としてVPNサーバーのホスト名とポートを登録する。どの項目を使うか。",
        "choices": [
          "local",
          "dev",
          "remote",
          "verb"
        ],
        "correct": 2,
        "reasons": [
          "自端末で使用するローカルアドレスを指定する。",
          "トンネル用の仮想デバイスを指定する。",
          "接続する相手のホストやポートを指定する。",
          "ログの詳しさを指定する。"
        ],
        "reference": "https://openvpn.net/community-docs/community-articles/openvpn-2-6-manual.html"
      }
    ]
  }
};
