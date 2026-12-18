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
      }
    ]
  }
};
