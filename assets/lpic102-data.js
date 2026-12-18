window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "シェルとシェルスクリプト",
        "prompt": "Bashを通常の対話型・非ログインシェルとして開くたびに、自分専用の別名を設定したい。標準で直接読み込まれる個人用ファイルはどれか。",
        "choices": [
          "~/.bash_profile",
          "/etc/profile",
          "~/.bashrc",
          "~/.bash_logout"
        ],
        "correct": 2,
        "reasons": [
          "ログイン時に読む個人設定である。",
          "ログイン時のシステム共通設定である。",
          "対話型の非ログインシェルが起動時に読む。",
          "ログインシェルの終了時に使う。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 2,
        "category": "シェルとシェルスクリプト",
        "prompt": "月次処理で検算と帳票作成を順に行う。検算が終了ステータス0を返したときだけ次の処理へ進む接続記号はどれか。",
        "choices": [
          "&&",
          ";",
          "&",
          "パイプ記号"
        ],
        "correct": 0,
        "reasons": [
          "左側が成功した場合だけ右側を実行する。",
          "左側の成否に関係なく次へ進む。",
          "左側をバックグラウンドで動かし、成功を待たない。",
          "標準出力を次へ渡す仕組みで、成功を条件にしない。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 3,
        "category": "シェルとシェルスクリプト",
        "prompt": "シェルスクリプトで、既に決まっている三つの支店名を順番に一つずつ変数に入れ、同じ集計を繰り返したい。最も直接的な構文はどれか。",
        "choices": [
          "if",
          "read",
          "test",
          "for"
        ],
        "correct": 3,
        "reasons": [
          "条件で処理を分けるが反復はしない。",
          "入力から値を読み取るだけである。",
          "条件の真偽を終了ステータスで返す。",
          "列挙した値を順に割り当てて反復する。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 4,
        "category": "ユーザーインターフェースとデスクトップ",
        "prompt": "X11の端末で、描画を依頼するアプリから見て接続先のXサーバーと画面を示す環境変数はどれか。",
        "choices": [
          "SHELL",
          "DISPLAY",
          "LANG",
          "TERM"
        ],
        "correct": 1,
        "reasons": [
          "利用者のシェルを示す。",
          "Xクライアントが表示先を特定する。",
          "言語などの既定値を決める。",
          "端末の種類を示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 5,
        "category": "ユーザーインターフェースとデスクトップ",
        "prompt": "複数のキーを同時に押すのが難しい社員が、修飾キーと文字キーを順番に押してショートカットを使いたい。どの支援機能を選ぶか。",
        "choices": [
          "スクリーンリーダー",
          "固定キー",
          "スローキー",
          "バウンスキー"
        ],
        "correct": 1,
        "reasons": [
          "画面の情報を音声などで伝える。",
          "修飾キーを離してから次のキーを押せる。",
          "一定時間押し続けた入力だけを受け取る。",
          "短時間に繰り返された同じキーの入力を抑える。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 6,
        "category": "管理業務",
        "prompt": "ローカルアカウントの台帳と照合するため、ユーザー名、UID、ホームディレクトリ、ログインシェルが同じ行にあるファイルを確認したい。",
        "choices": [
          "/etc/skel",
          "/etc/shells",
          "/etc/passwd",
          "/etc/group"
        ],
        "correct": 2,
        "reasons": [
          "新規ホームに配るひな型のディレクトリである。",
          "有効なログインシェルのパスを列挙する。",
          "利用者ごとに識別番号やホーム、シェルを記録する。",
          "グループ名やGIDなどを記録する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 7,
        "category": "管理業務",
        "prompt": "標準的なユーザー用crontabで毎週月曜の午前6時30分に日報を集計する。時刻指定の5欄はどれか。",
        "choices": [
          "30 6 * * 1",
          "6 30 * * 1",
          "30 6 1 * *",
          "30 6 * 1 *"
        ],
        "correct": 0,
        "reasons": [
          "分、時、日、月、曜日の順で曜日1は月曜になる。",
          "時の欄に範囲外の30を置いている。",
          "毎月1日の指定になる。",
          "1月の毎日を指定している。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/crontab.5.html"
      },
      {
        "number": 8,
        "category": "管理業務",
        "prompt": "定期処理とは別に、明日の指定時刻に一度だけ資料の集計を予約したい。対応するデーモンは稼働中である。",
        "choices": [
          "atq",
          "sleep",
          "date",
          "at"
        ],
        "correct": 3,
        "reasons": [
          "予約済みのジョブを一覧表示する。",
          "実行中の処理を一定時間待たせる。",
          "日付や時刻を扱うがジョブは登録しない。",
          "指定時刻に一度だけ行うジョブを登録できる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 9,
        "category": "管理業務",
        "prompt": "LC_ALLを設定していない環境で、メッセージの言語を維持したまま日付や曜日の表示形式だけを地域に合わせたい。",
        "choices": [
          "LC_COLLATE",
          "LC_MESSAGES",
          "LC_TIME",
          "LC_NUMERIC"
        ],
        "correct": 2,
        "reasons": [
          "文字列の照合順序を扱う。",
          "メッセージの言語に関わる。",
          "日時の表記に対応する区分である。",
          "小数点などの数値表記を扱う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 10,
        "category": "重要なシステムサービス",
        "prompt": "chronydを使う端末で、現在の参照先やシステム時刻のずれなど、同期状態の概要を読み取りたい。",
        "choices": [
          "uptime",
          "chronyc tracking",
          "hwclock --show",
          "date"
        ],
        "correct": 1,
        "reasons": [
          "起動後の経過時間や平均負荷を表示する。",
          "参照IDや時刻差、同期状態をまとめて表示する。",
          "ハードウェア時計の値を読む。",
          "現在のシステム日時だけでは同期状態を判断できない。"
        ],
        "reference": "https://chrony-project.org/doc/4.6/chronyc.html"
      },
      {
        "number": 11,
        "category": "重要なシステムサービス",
        "prompt": "systemd-journaldでStorage=autoを使用中。再起動後もログを残す運用で、永続保存のために存在を確認すべきディレクトリはどれか。",
        "choices": [
          "/run/log/journal",
          "/etc/systemd",
          "/var/spool/mail",
          "/var/log/journal"
        ],
        "correct": 3,
        "reasons": [
          "揮発性のジャーナルを置く。",
          "設定ファイルの配置先である。",
          "ローカルメールの格納に使う。",
          "autoではこのディレクトリがあれば永続保存を選ぶ。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/journald.conf.html"
      },
      {
        "number": 12,
        "category": "重要なシステムサービス",
        "prompt": "メール配送が遅れている。Sendmail互換の管理コマンドで、配送待ちのメッセージを一覧にするものはどれか。",
        "choices": [
          "mailq",
          "newaliases",
          "lpq",
          "logger"
        ],
        "correct": 0,
        "reasons": [
          "配送キューに残るメッセージを表示する。",
          "別名のデータベースを更新する。",
          "印刷待ちのジョブを確認する。",
          "システムログへメッセージを送る。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 13,
        "category": "重要なシステムサービス",
        "prompt": "CUPSを使う事務所で、新しい印刷ジョブを送らずに現在のシステム既定のプリンターを確認したい。",
        "choices": [
          "lpstat -d",
          "lpstat -o",
          "lpstat -p",
          "lpstat -v"
        ],
        "correct": 0,
        "reasons": [
          "既定の宛先を表示する。",
          "未完了の印刷ジョブを表示する。",
          "プリンターの状態を表示する。",
          "プリンターが使用する機器の情報を表示する。"
        ],
        "reference": "https://www.cups.org/doc/man-lpstat.html"
      },
      {
        "number": 14,
        "category": "ネットワークの基礎",
        "prompt": "在庫データの転送で、アプリからは順序を保った信頼性のあるバイトストリームとして扱いたい。どのプロトコルが該当するか。",
        "choices": [
          "UDP",
          "ICMP",
          "ARP",
          "TCP"
        ],
        "correct": 3,
        "reasons": [
          "データグラムを扱い、順序と再送を保証しない。",
          "ネットワークの状態やエラーの通知に使う。",
          "同じリンク上でIPv4アドレスに対応する機器のアドレスを調べる。",
          "順序の制御と再送を備えたストリームを提供する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 15,
        "category": "ネットワークの基礎",
        "prompt": "IPv4のネットワーク設計書にある /26 を、ドット区切りのサブネットマスクに直すとどれか。",
        "choices": [
          "255.255.255.0",
          "255.255.255.192",
          "255.255.255.128",
          "255.255.255.224"
        ],
        "correct": 1,
        "reasons": [
          "先頭24ビットだけが1になる。",
          "先頭24ビットに加え末尾の上位2ビットが1で、128と64の和になる。",
          "先頭25ビットが1になる。",
          "先頭27ビットが1になる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 16,
        "category": "ネットワークの基礎",
        "prompt": "社内端末の設定確認で、既定ゲートウェイを含むIPv4の経路表を読みたい。どの表示を選ぶか。",
        "choices": [
          "ip -4 addr show",
          "ip neigh show",
          "ip -4 route show",
          "ip link show"
        ],
        "correct": 2,
        "reasons": [
          "割り当て済みIPv4アドレスを表示する。",
          "近隣機器のアドレス対応を示す。",
          "IPv4の経路と既定経路があればその中継先を示す。",
          "インターフェースのリンク情報を示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 17,
        "category": "ネットワークの基礎",
        "prompt": "Linuxの名前解決で、ローカルファイルとDNSのどちらを先に参照するかを決めるhosts行はどこにあるか。",
        "choices": [
          "/etc/hosts",
          "/etc/resolv.conf",
          "/etc/hostname",
          "/etc/nsswitch.conf"
        ],
        "correct": 3,
        "reasons": [
          "名前とアドレスの対応を書く。",
          "問い合わせ先のDNSサーバーなどを指定する。",
          "端末自身のホスト名を置く。",
          "データベースごとに参照する情報源と順序を指定する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/nsswitch.conf.5.html"
      },
      {
        "number": 18,
        "category": "セキュリティ",
        "prompt": "保守担当者に承認済みの一部の管理操作だけを認め、本人ごとの記録を残す。最小権限に沿うsudoの運用はどれか。",
        "choices": [
          "個人IDごとに必要な操作と実行先ユーザーを限定する",
          "共通の管理IDだけで記録する",
          "担当者に全管理操作を一律に認める",
          "個人IDには閲覧だけを認め管理作業も禁止する"
        ],
        "correct": 0,
        "reasons": [
          "担当範囲と記録の主体を対応付けられる。",
          "個人ごとの追跡が難しい。",
          "業務で必要な権限を超える。",
          "承認済みの作業まで実行できない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 19,
        "category": "セキュリティ",
        "prompt": "運用台帳の更新で、ローカル利用者のパスワード有効期限と最終変更日を変更せず確認したい。",
        "choices": [
          "last",
          "who",
          "chage -l",
          "id"
        ],
        "correct": 2,
        "reasons": [
          "ログイン履歴を表示する。",
          "現在ログイン中の利用者を表示する。",
          "対象者の有効期限などの情報を表示する。",
          "UIDや所属グループを表示する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 20,
        "category": "セキュリティ",
        "prompt": "社内の配布文書に作成者が電子署名を付けた。受け手が署名を検証するために、本人との対応を確認して用意する鍵はどれか。",
        "choices": [
          "作成者の秘密鍵",
          "作成者の公開鍵",
          "受け手の公開鍵",
          "受け手の秘密鍵"
        ],
        "correct": 1,
        "reasons": [
          "署名する側が保管し他者に渡さない。",
          "作成者の秘密鍵で付けた署名の検証に使える。",
          "受け手宛てに暗号化するときに使う鍵である。",
          "受け手宛てに暗号化した内容の復号などに使う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 21,
        "category": "シェルとシェルスクリプト",
        "prompt": "新しい利用者のホームを作成する際に、共通の初期設定ファイルをひな型としてコピーしたい。標準的なひな型ディレクトリはどれか。",
        "choices": [
          "/etc/profile.d",
          "/etc/skel",
          "/usr/share/doc",
          "/etc/default"
        ],
        "correct": 1,
        "reasons": [
          "システム共通の初期化スクリプトを置く場所として使われる。",
          "新規ホームへ配るファイルやディレクトリを用意できる。",
          "パッケージの文書を置く。",
          "各種プログラムの既定設定を置くために使われる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 22,
        "category": "管理業務",
        "prompt": "部署名の変更で、既存のローカルグループのGIDを維持したまま名前だけを変更したい。どのコマンドが適切か。",
        "choices": [
          "groupadd",
          "groups",
          "groupdel",
          "groupmod"
        ],
        "correct": 3,
        "reasons": [
          "別のグループを新設する操作になる。",
          "利用者が所属するグループを表示する。",
          "既存のグループを削除する操作になる。",
          "名前の変更を指定すれば同じGIDのグループを引き続き使える。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 23,
        "category": "重要なシステムサービス",
        "prompt": "日報システムのログを週ごとに切り替え、古い世代を圧縮して一定数だけ残したい。どのツールに設定するか。",
        "choices": [
          "logrotate",
          "logger",
          "journalctl",
          "mailq"
        ],
        "correct": 0,
        "reasons": [
          "切り替え周期、保持世代数、圧縮を管理できる。",
          "ログへメッセージを送るためのもの。",
          "ジャーナルを参照するが任意のテキストログの世代管理は行わない。",
          "配送待ちメールを表示する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 24,
        "category": "ネットワークの基礎",
        "prompt": "自社のWebサイトをIPv6にも対応させた。DNSでホスト名に登録したIPv6アドレスを確認する際、digで指定するレコード種別はどれか。",
        "choices": [
          "MX",
          "A",
          "AAAA",
          "NS"
        ],
        "correct": 2,
        "reasons": [
          "メールの配送先を示す。",
          "IPv4アドレスを表す。",
          "ホスト名に対応するIPv6アドレスを格納する。",
          "ゾーンを担当するネームサーバーを示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 25,
        "category": "シェルとシェルスクリプト",
        "prompt": "Bashで自分の設定ファイルに追加した関数を、今開いているシェルで使いたい。ファイルを現在のシェルで読み込む組み込みコマンドはどれか。",
        "choices": [
          "bash",
          "cat",
          "export",
          "source"
        ],
        "correct": 3,
        "reasons": [
          "別のBashでファイルを実行しても親に関数は残らない。",
          "内容を表示するだけで定義は読み込まない。",
          "既存の変数などを子プロセスに渡すための指定である。",
          "現在のシェルで内容を実行するので関数が残る。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 26,
        "category": "ユーザーインターフェースとデスクトップ",
        "prompt": "Linuxのデスクトップ環境を比較する。GNOMEやKDE Plasmaと同じく、パネルやウィンドウ管理などをまとめて提供するものはどれか。",
        "choices": [
          "VNC",
          "Xfce",
          "Wayland",
          "Xorg"
        ],
        "correct": 1,
        "reasons": [
          "離れた端末から画面を共有する仕組みである。",
          "複数の要素で構成されるデスクトップ環境である。",
          "画面表示に関する通信プロトコルである。",
          "Xサーバーの実装である。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 27,
        "category": "管理業務",
        "prompt": "利用者別のcrontabを運用している。今の利用者が登録した定期処理を編集せず一覧で確認するオプションはどれか。",
        "choices": [
          "-r",
          "-u",
          "-l",
          "-e"
        ],
        "correct": 2,
        "reasons": [
          "登録内容を削除するため閲覧には使わない。",
          "操作対象の利用者を指定するもので、一覧表示の指定ではない。",
          "登録済みの内容を標準出力に表示する。",
          "編集用のエディターを開く。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/crontab.1.html"
      },
      {
        "number": 28,
        "category": "管理業務",
        "prompt": "東京の社員が海外支店の会議時刻を確認する。システム全体の設定を変えず、起動する日時表示プログラムにだけ現地のタイムゾーンを渡したい。",
        "choices": [
          "TZ",
          "LC_TIME",
          "LANG",
          "PATH"
        ],
        "correct": 0,
        "reasons": [
          "そのプロセスが使うタイムゾーンを指定できる。",
          "日時の表示形式を選ぶが時差は指定しない。",
          "言語や地域の既定値を決める。",
          "実行ファイルを探す場所を列挙する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 29,
        "category": "管理業務",
        "prompt": "古い帳票の文字コードと変換先の文字コードは判明している。テキストを別の文字コードへ変換する専用ツールはどれか。",
        "choices": [
          "localedef",
          "file",
          "iconv",
          "locale"
        ],
        "correct": 2,
        "reasons": [
          "ロケール定義をコンパイルする。",
          "ファイルの形式などを識別するが変換は行わない。",
          "変換元と変換先の文字コードを指定して変換できる。",
          "現在のロケールなどを表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/iconv.1.html"
      },
      {
        "number": 30,
        "category": "重要なシステムサービス",
        "prompt": "社内メールで、窓口宛てのローカルメールを担当者に振り分ける別名表を更新した。従来のSendmail互換環境で別名データベースを再構築するものはどれか。",
        "choices": [
          "mailq",
          "lpstat",
          "logrotate",
          "newaliases"
        ],
        "correct": 3,
        "reasons": [
          "配送待ちのメールを表示する。",
          "印刷システムの状態を確認する。",
          "ログの世代交代を管理する。",
          "編集した別名表を配送時に参照する形式に反映する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 31,
        "category": "重要なシステムサービス",
        "prompt": "rsyslogの振り分け規則で、記録元の種類と重要度を区別したい。mail.info の mail が表すものはどれか。",
        "choices": [
          "ファシリティ",
          "重要度",
          "転送先ホスト",
          "保存世代数"
        ],
        "correct": 0,
        "reasons": [
          "メール処理など、メッセージの発生元の分類を示す。",
          "重要度を指定する側はinfoである。",
          "配送先は規則の出力側で指定する。",
          "保持するログの世代数を示す記法ではない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 32,
        "category": "重要なシステムサービス",
        "prompt": "電源を切っている間も時刻を保持する機器の時計と、Linuxが稼働中に管理する時刻を比較したい。機器の時計を直接読み取るものはどれか。",
        "choices": [
          "timedatectl list-timezones",
          "hwclock --show",
          "date -u",
          "uptime"
        ],
        "correct": 1,
        "reasons": [
          "利用可能なタイムゾーンを列挙する。",
          "ハードウェアクロックの時刻を表示する。",
          "システム時刻をUTCで表示する。",
          "稼働時間や負荷などを示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 33,
        "category": "ネットワークの基礎",
        "prompt": "端末を新しい社内LANにつなぐと、IPv4アドレスや既定ゲートウェイが期限付きで自動設定された。この貸し出しを管理する仕組みはどれか。",
        "choices": [
          "ARP",
          "DHCP",
          "DNS",
          "NTP"
        ],
        "correct": 1,
        "reasons": [
          "同じリンク上でIPv4アドレスに対応する機器のアドレスを調べる。",
          "アドレスのリースや追加の設定情報を提供する。",
          "名前とアドレスなどの対応を提供する。",
          "時刻の同期に使う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 34,
        "category": "ネットワークの基礎",
        "prompt": "NetworkManagerで管理しているノートPCで、接続中のものに限らず保存済みの接続プロファイルを端末から一覧表示したい。",
        "choices": [
          "nmcli connection show",
          "nmcli device status",
          "ip link show",
          "ip route show"
        ],
        "correct": 0,
        "reasons": [
          "既定では非アクティブなものも含め接続プロファイルを表示する。",
          "ネットワーク機器ごとの状態を表示する。",
          "リンクの属性を確認する。",
          "現在の経路表を表示する。"
        ],
        "reference": "https://networkmanager.dev/docs/api/latest/nmcli.html"
      },
      {
        "number": 35,
        "category": "ネットワークの基礎",
        "prompt": "IPv6対応の自作アプリを同じ端末内で動作確認する。IPv4の127.0.0.1に相当するIPv6ループバックアドレスはどれか。",
        "choices": [
          "::",
          "ff02::1",
          "2001:db8::1",
          "::1"
        ],
        "correct": 3,
        "reasons": [
          "未指定アドレスを表す。",
          "同一リンク上の全ノードを示すマルチキャストである。",
          "文書用のアドレス範囲に含まれる。",
          "自分自身を指すIPv6のループバックアドレスである。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc4291.html"
      },
      {
        "number": 36,
        "category": "ネットワークの基礎",
        "prompt": "社内の機器台帳を整備する。IPアドレスから対応するホスト名を逆引きするとき、DNSで名前を指すレコードはどれか。",
        "choices": [
          "MX",
          "TXT",
          "PTR",
          "A"
        ],
        "correct": 2,
        "reasons": [
          "メール配送先を指定する。",
          "文字列情報を保持する。",
          "逆引き用の名前からホスト名を参照する。",
          "名前にIPv4アドレスを対応付ける。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 37,
        "category": "セキュリティ",
        "prompt": "共有端末で通常ユーザーが起動するシェルの資源管理を見直す。Bashのulimitで、プロセスが同時に開けるファイル記述子数の上限に対応する指定はどれか。",
        "choices": [
          "-n",
          "-t",
          "-s",
          "-f"
        ],
        "correct": 0,
        "reasons": [
          "開けるファイル記述子数に対応する。",
          "CPU時間の上限を扱う。",
          "スタックサイズを扱う。",
          "作成するファイルのサイズを扱う。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 38,
        "category": "セキュリティ",
        "prompt": "社内サーバーの定期点検で、不要になった常駐サービスが現在も動作し、次回起動時の自動起動も有効だと分かった。依存関係と廃止承認を確認済みの場合、両方に対応する方針はどれか。",
        "choices": [
          "自動起動だけを無効にする",
          "ログの保存期間だけを短くする",
          "稼働中のサービスを停止し自動起動も無効にする",
          "現在のサービスを停止するだけにする"
        ],
        "correct": 2,
        "reasons": [
          "現在のプロセスは停止しない。",
          "サービスの稼働状態は変わらない。",
          "今の稼働と次回起動時の設定をそれぞれ管理できる。",
          "次回の自動起動設定が残る。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 39,
        "category": "セキュリティ",
        "prompt": "SSHで初めて社内の新サーバーに接続する際、管理者から別の信頼できる経路で受け取った指紋と照合する対象はどれか。",
        "choices": [
          "接続先のポート番号",
          "サーバーのホスト公開鍵",
          "利用者の公開鍵",
          "利用者のログイン名"
        ],
        "correct": 1,
        "reasons": [
          "サービスの通信先を示す番号で身元を証明しない。",
          "接続先の身元を確認するために指紋を比較する。",
          "利用者の認証に使う鍵で接続先の鍵とは異なる。",
          "アカウントの識別子で鍵の指紋ではない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 40,
        "category": "セキュリティ",
        "prompt": "担当者が自分の端末でパスフレーズ付きSSH鍵を使っている。秘密鍵のファイルを配布せず、同じ作業セッション内で署名処理を引き受ける常駐プログラムはどれか。",
        "choices": [
          "ssh-add",
          "ssh-keygen",
          "scp",
          "ssh-agent"
        ],
        "correct": 3,
        "reasons": [
          "エージェントへ鍵を登録するクライアントである。",
          "鍵の生成や指紋の確認に使う。",
          "ファイルの転送に使う。",
          "メモリ上で鍵を管理して署名要求を処理する。"
        ],
        "reference": "https://man.openbsd.org/ssh-agent.1"
      },
      {
        "number": 41,
        "category": "シェルとシェルスクリプト",
        "prompt": "Bashで日報のファイル名を組み立てる。日付を出力するコマンドの標準出力を文字列の一部に取り込む仕組みはどれか。",
        "choices": [
          "算術式展開",
          "コマンド置換",
          "チルダ展開",
          "パス名展開"
        ],
        "correct": 1,
        "reasons": [
          "数式を評価して数値を得る。",
          "コマンドの標準出力から末尾の改行を除いて取り込める。",
          "ホームディレクトリなどを表すパスに展開する。",
          "パターンに合うファイル名を列挙する。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 42,
        "category": "シェルとシェルスクリプト",
        "prompt": "Bashの集計処理で、対話中のシェル変数をこれから起動する子プロセスの環境にも含めたい。どの組み込みコマンドを選ぶか。",
        "choices": [
          "unset",
          "alias",
          "read",
          "export"
        ],
        "correct": 3,
        "reasons": [
          "変数の定義を取り除く。",
          "コマンドに別名を付ける。",
          "入力を読み取って変数に代入する。",
          "変数に環境へ引き継ぐ属性を付ける。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 43,
        "category": "シェルとシェルスクリプト",
        "prompt": "帳票の受け渡しを自動化する。Bashのtestで対象が通常ファイルであることを判定する条件はどれか。",
        "choices": [
          "-s",
          "-e",
          "-f",
          "-d"
        ],
        "correct": 2,
        "reasons": [
          "サイズが正かを調べるため空の通常ファイルも除かれる。",
          "存在だけを確認しディレクトリでも真になる。",
          "通常ファイルなら真になる。",
          "ディレクトリかどうかを調べる。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 44,
        "category": "ユーザーインターフェースとデスクトップ",
        "prompt": "Xorgで入力機器ごとの設定を複数のファイルに分け、管理者がシステム全体に適用したい。設定断片を置く標準的な場所はどれか。",
        "choices": [
          "/etc/X11/xorg.conf.d/",
          "/etc/X11/xorg.conf",
          "~/.xsession-errors",
          "/etc/skel/"
        ],
        "correct": 0,
        "reasons": [
          "機器ごとの設定を個別のconfファイルとして管理できる。",
          "単一の設定ファイルで、断片を置くディレクトリではない。",
          "個人のセッションの診断出力に使われる。",
          "新規利用者のホームのひな型を置く。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 45,
        "category": "管理業務",
        "prompt": "利用者の情報をローカルファイルと組織のディレクトリサービスから取得するLinux端末で、NSSの設定に従い特定の利用者のpasswdエントリを参照したい。",
        "choices": [
          "groups",
          "last",
          "getent passwd",
          "who"
        ],
        "correct": 2,
        "reasons": [
          "所属グループを表示する。",
          "ログイン履歴を表示する。",
          "設定された情報源を通じてアカウント情報を取得する。",
          "現在ログインしている人を表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/getent.1.html"
      },
      {
        "number": 46,
        "category": "管理業務",
        "prompt": "個人のcrontabにある処理を管理者がシステム用の /etc/crontab に移す。通常の5欄の時刻指定とコマンドの間に加える情報はどれか。",
        "choices": [
          "曜日",
          "実行時間の上限",
          "プロセスID",
          "実行ユーザー名"
        ],
        "correct": 3,
        "reasons": [
          "曜日は既に5欄の最後に含まれる。",
          "標準のシステム用書式にその欄はない。",
          "起動後に割り当てられるため予約時には指定しない。",
          "システム用の表では各ジョブを誰として実行するか指定する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/crontab.5.html"
      },
      {
        "number": 47,
        "category": "管理業務",
        "prompt": "月次報告で、地域別の表示設定を一時的にまとめて統一したい。LANGと個別のLC変数が設定済みの場合、全ロケール区分で最優先される有効な環境変数はどれか。",
        "choices": [
          "LC_ALL",
          "LANG",
          "LC_NUMERIC",
          "TZ"
        ],
        "correct": 0,
        "reasons": [
          "空でない有効な値なら各区分の指定より優先される。",
          "区分ごとの指定がない場合の既定値になる。",
          "数値表記だけに関わる。",
          "タイムゾーンを選ぶ。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/locale.7.html"
      },
      {
        "number": 48,
        "category": "管理業務",
        "prompt": "登録した一回限りのatジョブについて、実行予定日時とジョブ番号を確認してから引き継ぎたい。自分の予約を列挙するコマンドはどれか。",
        "choices": [
          "jobs",
          "atq",
          "atrm",
          "crontab -l"
        ],
        "correct": 1,
        "reasons": [
          "今のシェルが管理するジョブを示す。",
          "保留中のジョブの番号や予定時刻を表示する。",
          "予約を取り消すために使う。",
          "定期実行の登録内容を表示する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 49,
        "category": "重要なシステムサービス",
        "prompt": "時刻同期の運用点検でchronydの参照候補を比較する。各時刻源の到達状況と、どれが現在選ばれているかを一覧にするにはどれを使うか。",
        "choices": [
          "hwclock --show",
          "chronyc sources",
          "chronyc tracking",
          "date -R"
        ],
        "correct": 1,
        "reasons": [
          "ハードウェア時計の値を読む。",
          "参照先ごとの状態記号と到達状況が分かる。",
          "システムの同期状況をまとめて示し候補別の一覧は出さない。",
          "現在日時をメール用の書式で表示する。"
        ],
        "reference": "https://chrony-project.org/doc/4.6/chronyc.html"
      },
      {
        "number": 50,
        "category": "重要なシステムサービス",
        "prompt": "日次処理の完了を示す短いメッセージをシェルスクリプトからsyslogへ送る。専用コマンドはどれか。",
        "choices": [
          "logger",
          "journalctl",
          "logrotate",
          "wall"
        ],
        "correct": 0,
        "reasons": [
          "シェルからシステムログに記録を送れる。",
          "保存されたジャーナルを参照する。",
          "ログファイルの世代を管理する。",
          "ログイン中の端末に通知を送る。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/logger.1.html"
      },
      {
        "number": 51,
        "category": "重要なシステムサービス",
        "prompt": "ローカル配送で利用者ごとの転送を認めているPostfix環境で、一人の利用者がホームに置く標準的なメール転送設定はどれか。",
        "choices": [
          "/etc/aliases",
          "~/.profile",
          "/etc/hosts",
          "~/.forward"
        ],
        "correct": 3,
        "reasons": [
          "システム全体の別名設定である。",
          "ログイン時のシェル環境を整える。",
          "ホスト名とアドレスの対応を記録する。",
          "その利用者宛ての配送先を指定できる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 52,
        "category": "重要なシステムサービス",
        "prompt": "CUPSの印刷先は決まっている。印刷中の文書が完了したか確認するため、まだ完了していないジョブの識別子と所有者を一覧にしたい。",
        "choices": [
          "lpstat -v",
          "lpstat -r",
          "lpstat -o",
          "lpstat -d"
        ],
        "correct": 2,
        "reasons": [
          "印刷先と機器の対応を表示する。",
          "スケジューラーの稼働状況を表示する。",
          "既定で未完了の印刷要求を表示する。",
          "既定の印刷先を表示する。"
        ],
        "reference": "https://www.cups.org/doc/man-lpstat.html"
      },
      {
        "number": 53,
        "category": "ネットワークの基礎",
        "prompt": "ネットワーク図の凡例を作る。Linuxでサービス名と標準的なポート番号、トランスポートプロトコルの対応を記録したローカルファイルはどれか。",
        "choices": [
          "/etc/services",
          "/etc/hostname",
          "/etc/hosts",
          "/etc/resolv.conf"
        ],
        "correct": 0,
        "reasons": [
          "サービス名とポート番号の対応をプロトコル別に記す。",
          "自分のホスト名を記す。",
          "ホスト名とIPアドレスを対応付ける。",
          "名前解決に用いるサーバーなどを指定する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/services.5.html"
      },
      {
        "number": 54,
        "category": "ネットワークの基礎",
        "prompt": "社内の会議室端末用にIPv4の /27 を一つ割り当てる。ネットワークアドレスとブロードキャストアドレスを除くと、ゲートウェイを含め最大何個のアドレスを機器に割り当てられるか。",
        "choices": [
          "31個",
          "62個",
          "30個",
          "32個"
        ],
        "correct": 2,
        "reasons": [
          "除外したアドレスが一つ足りない。",
          "ホスト部が6ビットの /26 の場合に相当する。",
          "ホスト部5ビットの32個から2個を引く。",
          "予約される2個を含んだ総数である。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 55,
        "category": "ネットワークの基礎",
        "prompt": "systemdを使う端末で、静的ホスト名と一時的なホスト名が異なる。静的ホスト名だけを読み出すにはどれを使うか。",
        "choices": [
          "ip addr show",
          "hostnamectl --static",
          "hostnamectl --transient",
          "hostnamectl --pretty"
        ],
        "correct": 1,
        "reasons": [
          "インターフェースのアドレスを表示する。",
          "設定済みの静的ホスト名を選んで表示する。",
          "一時的なホスト名が対象になる。",
          "人が読むための表示名を対象とする。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/hostnamectl.html"
      },
      {
        "number": 56,
        "category": "ネットワークの基礎",
        "prompt": "従来のリゾルバー設定で、短いホスト名を補うドメインの検索リストを指定する /etc/resolv.conf の項目はどれか。",
        "choices": [
          "nameserver",
          "options",
          "sortlist",
          "search"
        ],
        "correct": 3,
        "reasons": [
          "問い合わせるDNSサーバーのアドレスを指定する。",
          "待ち時間や試行回数などの動作を調整する。",
          "返されたアドレスの優先順を調整する。",
          "短い名前の検索時に試すドメインを並べる。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/resolv.conf.5.html"
      },
      {
        "number": 57,
        "category": "ネットワークの基礎",
        "prompt": "総務端末の通信設計で、同じリンクにあるIPv6機器のリンク層アドレスを調べる役割を担う仕組みはどれか。",
        "choices": [
          "ARP",
          "DNS",
          "NTP",
          "近隣探索（NDP）"
        ],
        "correct": 3,
        "reasons": [
          "IPv4で同様の役割を担う。",
          "名前とIPアドレスなどを対応付ける。",
          "機器の時計を同期する。",
          "ICMPv6の近隣要請と近隣広告でアドレスを解決する。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc4861.html"
      },
      {
        "number": 58,
        "category": "セキュリティ",
        "prompt": "社内サーバーのアカウント台帳を点検する。シャドウパスワード方式で、ローカル利用者のパスワードハッシュや有効期間を一般の利用者から保護して管理するファイルはどれか。",
        "choices": [
          "/etc/shells",
          "/etc/shadow",
          "/etc/passwd",
          "/etc/group"
        ],
        "correct": 1,
        "reasons": [
          "利用可能なログインシェルを列挙する。",
          "読み取りを制限して認証情報と期限を管理する。",
          "利用者名やUIDを持ち、この方式ではハッシュ本体を置かない。",
          "グループ情報を記録する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/shadow.5.html"
      },
      {
        "number": 59,
        "category": "セキュリティ",
        "prompt": "保守計画でsystemdのソケット起動を採用したサービスを調査する。接続を待ち受け、必要なときに対応サービスの起動を促すユニット種別はどれか。",
        "choices": [
          ".mount",
          ".target",
          ".socket",
          ".timer"
        ],
        "correct": 2,
        "reasons": [
          "ファイルシステムのマウントを管理する。",
          "複数ユニットをまとめて起動状態を表す。",
          "通信の待ち受け口を管理し要求に応じてサービスを起動できる。",
          "時刻や経過時間を契機にする。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.socket.html"
      },
      {
        "number": 60,
        "category": "セキュリティ",
        "prompt": "取引先の担当者だけが復号できるよう、担当者の鍵を使ってGnuPGで文書を暗号化する。送信者が信頼できる経路で本人との対応を確かめ、宛先として選ぶ鍵はどれか。",
        "choices": [
          "受信者の公開鍵",
          "受信者の秘密鍵",
          "送信者の公開鍵",
          "送信者の秘密鍵"
        ],
        "correct": 0,
        "reasons": [
          "対応する受信者の秘密鍵で復号できるように暗号化する。",
          "受信者が手元で管理し、送信者には渡さない。",
          "これを宛先にすると送信者自身の鍵で復号することになる。",
          "送信者自身が署名する際などに用いる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 61,
        "category": "シェルとシェルスクリプト",
        "prompt": "行数が事前に分からない日報をBashで処理する。各行の末尾には改行がある。次の行の読み取りに成功したときだけ本体を繰り返し、入力の終端で止めたい。条件が成功する間だけ反復する構文はどれか。",
        "choices": [
          "if",
          "case",
          "while",
          "until"
        ],
        "correct": 2,
        "reasons": [
          "条件に応じて分岐するが、自動では繰り返さない。",
          "値が一致するパターンに応じて処理を選ぶ。",
          "各回の前に読み取り結果を判定し、成功した間だけ本体を実行できる。",
          "条件が失敗している間に本体を実行するため、指定した条件では逆の動作になる。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 62,
        "category": "シェルとシェルスクリプト",
        "prompt": "集計の準備に失敗した場合だけ連絡処理を実行する。Bashで準備処理の終了ステータスが0以外のときだけ右側を実行する演算子はどれか。",
        "choices": [
          "縦棒を二つ並べる論理OR",
          "&&",
          ";",
          "単一の縦棒"
        ],
        "correct": 0,
        "reasons": [
          "左側が失敗した場合に右側を実行する。",
          "左側が成功した場合に右側を実行する。",
          "左側の成否で実行を分けない。",
          "標準出力を次の処理の入力へ渡す。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 63,
        "category": "シェルとシェルスクリプト",
        "prompt": "自作のシェルスクリプトをLinuxで直接起動する。先頭行のシバンが指定するものはどれか。",
        "choices": [
          "処理を開始する時刻",
          "ファイルの所有者",
          "作業ディレクトリ",
          "スクリプトを解釈するプログラム"
        ],
        "correct": 3,
        "reasons": [
          "定時実行はスケジューラーが管理する。",
          "所有者はファイルの属性である。",
          "先頭行の指定で作業場所は切り替わらない。",
          "カーネルが指定されたインタープリターを起動する。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 64,
        "category": "ユーザーインターフェースとデスクトップ",
        "prompt": "視覚に頼らずデスクトップを操作したい社員がいる。画面上のボタン名や選択中の項目を音声で伝える支援機能はどれか。",
        "choices": [
          "オンスクリーンキーボード",
          "スクリーンリーダー",
          "画面拡大鏡",
          "高コントラスト表示"
        ],
        "correct": 1,
        "reasons": [
          "画面上でキー入力を行える。",
          "操作対象の情報を読み上げられる。",
          "画面の一部を大きく表示する。",
          "前景色と背景色の差を大きくする。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 65,
        "category": "管理業務",
        "prompt": "既存の補助グループ所属をすべて維持して、利用者を新しいプロジェクトの補助グループにも加えたい。usermodでどの指定を選ぶか。",
        "choices": [
          "-d",
          "-aG",
          "-Gだけ",
          "-g"
        ],
        "correct": 1,
        "reasons": [
          "ホームディレクトリを指定する。",
          "補助グループの一覧に指定した所属を追加する。",
          "指定した一覧で補助グループ所属を置き換える。",
          "主グループを指定する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/usermod.8.html"
      },
      {
        "number": 66,
        "category": "管理業務",
        "prompt": "研修端末でログインシェルやUIDを変えず、既存のローカル利用者の氏名欄だけを更新する。usermodのどのオプションに氏名を渡すか。",
        "choices": [
          "-u",
          "-l",
          "-c",
          "-s"
        ],
        "correct": 2,
        "reasons": [
          "ユーザーIDを変更する。",
          "ログイン名を変更する。",
          "氏名などに使うコメント欄を更新する。",
          "ログインシェルを変更する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/usermod.8.html"
      },
      {
        "number": 67,
        "category": "管理業務",
        "prompt": "systemdで定期集計を運用する。次回の起動予定と前回の起動日時を、登録済みの稼働中タイマーについて一覧で確認したい。",
        "choices": [
          "systemctl list-timers",
          "systemctl list-unit-files",
          "systemctl get-default",
          "systemctl list-jobs"
        ],
        "correct": 0,
        "reasons": [
          "タイマーごとの次回と前回の発火時刻を確認できる。",
          "ユニットファイルの有効化状態などを確認する。",
          "既定の起動ターゲットを表示する。",
          "現在処理中や待機中のジョブを表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/systemctl.1.html"
      },
      {
        "number": 68,
        "category": "管理業務",
        "prompt": "海外向け帳票を導入する前に、Linux端末で利用できるロケール名をすべて列挙したい。",
        "choices": [
          "locale -m",
          "locale charmap",
          "locale",
          "locale -a"
        ],
        "correct": 3,
        "reasons": [
          "利用できる文字マップを列挙する。",
          "現在の文字マップ名を表示する。",
          "引数なしでは現在のロケール設定を表示する。",
          "利用可能なロケールを一覧表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/locale.1.html"
      },
      {
        "number": 69,
        "category": "重要なシステムサービス",
        "prompt": "世界各地の店舗のログを同じ時間基準で読みたい。システムのタイムゾーンを変更せず、GNU dateで現在のUTC日時を表示する指定はどれか。",
        "choices": [
          "-R",
          "-I",
          "+%Z",
          "-u"
        ],
        "correct": 3,
        "reasons": [
          "メール向けの書式を指定するがUTCには固定しない。",
          "ISO形式を指定するが標準では日付だけになる。",
          "現在のタイムゾーンの略称だけを出力する。",
          "協定世界時で表示する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 70,
        "category": "重要なシステムサービス",
        "prompt": "systemdのジャーナルで、特定のサービスユニットに関係する記録を起動回に限定せずに読みたい。journalctlでユニット名を渡すオプションはどれか。",
        "choices": [
          "-n",
          "-u",
          "-b",
          "-p"
        ],
        "correct": 1,
        "reasons": [
          "表示する直近の件数を指定する。",
          "指定ユニットに関連する記録を選ぶ。",
          "起動回で絞り込む。",
          "優先度で絞り込む。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/journalctl.1.html"
      },
      {
        "number": 71,
        "category": "重要なシステムサービス",
        "prompt": "社内の通知メールを受け付け、宛先に応じて別のメールサーバーに中継するMTAを選ぶ。どのソフトウェアが当てはまるか。",
        "choices": [
          "rsyslog",
          "chrony",
          "Postfix",
          "CUPS"
        ],
        "correct": 2,
        "reasons": [
          "ログの収集や転送を担う。",
          "時計の同期を担う。",
          "メールの受け付けや配送先への転送を担う。",
          "印刷ジョブの管理を担う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 72,
        "category": "重要なシステムサービス",
        "prompt": "会議資料をCUPSで印刷する。プリンター名と各機器の接続先URIの対応を確認したい。",
        "choices": [
          "lpstat -v",
          "lpstat -c",
          "lpstat -a",
          "lpstat -d"
        ],
        "correct": 0,
        "reasons": [
          "印刷先ごとのデバイスURIを表示する。",
          "プリンタークラスとその構成を表示する。",
          "印刷要求を受け付ける状態か表示する。",
          "システムの既定の印刷先を表示する。"
        ],
        "reference": "https://www.cups.org/doc/man-lpstat.html"
      },
      {
        "number": 73,
        "category": "ネットワークの基礎",
        "prompt": "本社と支店で使うIPv4アドレスを整理している。RFC 1918のプライベートアドレス範囲に含まれるものはどれか。",
        "choices": [
          "172.32.4.8",
          "169.254.4.8",
          "172.25.4.8",
          "172.15.4.8"
        ],
        "correct": 2,
        "reasons": [
          "第2オクテットが上限の31を超える。",
          "リンクローカル用でありRFC 1918の範囲外である。",
          "172.16から172.31までがこのプライベート範囲に入る。",
          "第2オクテットが下限の16未満である。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc1918.html"
      },
      {
        "number": 74,
        "category": "ネットワークの基礎",
        "prompt": "自社アプリが、順序保証を必要としない短い計測値をデータグラムとして送る。接続を確立せずに送信し、アプリごとにポート番号を使うプロトコルはどれか。",
        "choices": [
          "TCP",
          "ICMP",
          "ARP",
          "UDP"
        ],
        "correct": 3,
        "reasons": [
          "接続を確立してバイトストリームを送る。",
          "制御メッセージを扱いアプリ用ポート番号を使わない。",
          "同じリンク上でIPv4アドレスに対応する機器のアドレスを調べる。",
          "コネクションレスでポート番号を使用する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 75,
        "category": "ネットワークの基礎",
        "prompt": "社内端末でDNSを使わず、ごく少数のホスト名とIPアドレスの対応を静的に登録したい。NSSはfilesを参照する設定である。",
        "choices": [
          "/etc/hosts",
          "/etc/hostname",
          "/etc/services",
          "/etc/resolv.conf"
        ],
        "correct": 0,
        "reasons": [
          "アドレスとホスト名を行ごとに記載できる。",
          "端末自身のホスト名を設定する。",
          "サービス名とポート番号の対応を記載する。",
          "リゾルバーの問い合わせ先などを設定する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/hosts.5.html"
      },
      {
        "number": 76,
        "category": "ネットワークの基礎",
        "prompt": "自分の端末のネットワーク設定を調べる。インターフェースごとに割り当て済みのIPv4アドレスとプレフィックス長を表示するのはどれか。",
        "choices": [
          "ip -4 rule show",
          "ip -4 addr show",
          "ip link show",
          "ip neigh show"
        ],
        "correct": 1,
        "reasons": [
          "経路選択で使うルールを表示する。",
          "インターフェースに設定されたIPv4アドレスを長さ付きで表示する。",
          "リンクの状態やMACアドレスなどを示す。",
          "隣接機器の情報を示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 77,
        "category": "ネットワークの基礎",
        "prompt": "自社ドメインのメール配送設定を確認する。宛先ドメインのメールを受け取るサーバーとその優先度を記録するDNSレコードはどれか。",
        "choices": [
          "MX",
          "NS",
          "AAAA",
          "PTR"
        ],
        "correct": 0,
        "reasons": [
          "配送先のホスト名と優先度の値を持つ。",
          "ゾーンの権威DNSサーバーを示す。",
          "ホスト名に対応するIPv6アドレスを示す。",
          "逆引きなどで名前を参照する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 78,
        "category": "セキュリティ",
        "prompt": "保守担当者が自分の端末で、承認済みサーバーへのSSH接続に使うユーザー名とホスト別の設定を自分だけに保存したい。どこに記述するか。",
        "choices": [
          "/etc/ssh/sshd_config",
          "~/.ssh/config",
          "/etc/ssh/ssh_config",
          "~/.ssh/known_hosts"
        ],
        "correct": 1,
        "reasons": [
          "サーバー側の設定である。",
          "利用者ごとに接続先別のクライアント設定を持てる。",
          "端末全体のクライアント設定である。",
          "接続先のホスト公開鍵を記録する。"
        ],
        "reference": "https://man.openbsd.org/ssh_config.5"
      },
      {
        "number": 79,
        "category": "セキュリティ",
        "prompt": "Linuxで多数のファイルを開く正規の集計処理について、一般利用者がBashで変更できるソフトリミットの上限を決めるものはどれか。",
        "choices": [
          "実行中のジョブ数",
          "ログの保存期間",
          "ファイルの所有グループ",
          "同じ資源のハードリミット"
        ],
        "correct": 3,
        "reasons": [
          "シェルのジョブ数はこの設定上限を決めない。",
          "保存期間は資源制限の値とは別に決める。",
          "アクセス権の判断に使われるが制限値の上限ではない。",
          "特別な権限のない利用者はこの上限までソフトリミットを調整できる。"
        ],
        "reference": "https://man7.org/linux/man-pages/man2/getrlimit.2.html"
      },
      {
        "number": 80,
        "category": "セキュリティ",
        "prompt": "組織で利用していたOpenPGP鍵を予定より早く廃止する。今後の利用を止める意思を既に公開鍵を持つ関係者にも伝えたい。",
        "choices": [
          "秘密鍵の保護用パスフレーズを変更する",
          "新しい鍵を作るだけにする",
          "失効証明書を適用し失効情報を関係者に配布する",
          "自分の端末から公開鍵だけを消す"
        ],
        "correct": 2,
        "reasons": [
          "手元での鍵の保護が変わるだけである。",
          "新しい鍵の作成だけでは旧鍵の失効を示せない。",
          "相手が公開鍵の状態を更新して失効を確認できる。",
          "他の利用者が持つコピーには伝わらない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 81,
        "category": "シェルとシェルスクリプト",
        "prompt": "Bashを通常の対話型ログインシェルとして起動する。ホームに読み取り可能な .bash_profile、.bash_login、.profile がそろい、互いを読み込む記述はない。Bashがこの3ファイルから直接読み込むものはどれか。",
        "choices": [
          ".profile だけ",
          ".bash_login だけ",
          "3ファイルすべて",
          ".bash_profile だけ"
        ],
        "correct": 3,
        "reasons": [
          "先に調べる2ファイルがどちらも読めない場合に選ばれる。",
          "先に調べる .bash_profile が読み取れるため選ばれない。",
          "最初に見つかった読み取り可能な1ファイルで探索を終える。",
          "個人用の3候補のうち最初に調べるファイルであり、今回は読み取れる。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 82,
        "category": "シェルとシェルスクリプト",
        "prompt": "Bashの関数で受け取った引数を別の処理へ渡す。空白を含む支店名も空の引数もそれぞれ一つの引数として維持する展開はどれか。",
        "choices": [
          "\"$1\"",
          "\"$@\"",
          "\"$*\"",
          "\"$#\""
        ],
        "correct": 1,
        "reasons": [
          "最初の引数しか渡せない。",
          "各位置パラメータを別々の語として保持する。",
          "区切りで連結した一つの語になる。",
          "引数の個数になる。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 83,
        "category": "ユーザーインターフェースとデスクトップ",
        "prompt": "X11で自社の図表アプリを別の計算機で実行し、手元の端末に描画する。Xサーバーとして動作する側はどれか。",
        "choices": [
          "画面と入力機器を管理する手元の端末",
          "描画を要求する図表アプリ",
          "資料の保存先のファイルサーバー",
          "名前解決用のDNSサーバー"
        ],
        "correct": 0,
        "reasons": [
          "描画要求を受け、入力イベントを返す側である。",
          "要求を送るXクライアントである。",
          "資料の保管と画面の管理は別の役割である。",
          "名前とアドレスの対応を提供する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 84,
        "category": "ユーザーインターフェースとデスクトップ",
        "prompt": "仮想デスクトップの設計で、仮想マシンの画面や音声、入力などを複数のチャネルで扱うSimple Protocol for Independent Computing Environmentsの略称はどれか。",
        "choices": [
          "VNC",
          "XDMCP",
          "SPICE",
          "RDP"
        ],
        "correct": 2,
        "reasons": [
          "Virtual Network Computingの略である。",
          "Xディスプレイマネージャーの制御用である。",
          "仮想環境向けの画面転送などを扱うプロトコルである。",
          "Remote Desktop Protocolの略である。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 85,
        "category": "管理業務",
        "prompt": "毎週ではなく各月の最終日に集計したい。Vixie cron系で日を31、曜日を金曜に限定したところ、想定より多く起動した。日と曜日の両方を限定するとどう判定されるか。",
        "choices": [
          "31日がない月は末日に繰り上げる",
          "毎月最後の金曜だけ起動する",
          "日か曜日のどちらかが一致すれば起動する",
          "31日が金曜の場合だけ起動する"
        ],
        "correct": 2,
        "reasons": [
          "存在しない日を月末に置き換えない。",
          "曜日の指定だけでは最終週を選べない。",
          "31日と毎週金曜の両方が対象になる。",
          "両方の一致を要求する規則ではない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/crontab.5.html"
      },
      {
        "number": 86,
        "category": "管理業務",
        "prompt": "Linuxでタイムゾーンを地域名から選びたい。対話式に地域を選ぶとTZに使える値を表示し、システム全体の時計設定を変更しないツールはどれか。",
        "choices": [
          "date",
          "locale",
          "hwclock",
          "tzselect"
        ],
        "correct": 3,
        "reasons": [
          "日時を表示できるが地域の選択メニューはない。",
          "言語などの地域設定を表示する。",
          "機器の時計を扱う。",
          "質問に沿って地域を絞り、識別名を出力する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/tzselect.8.html"
      },
      {
        "number": 87,
        "category": "管理業務",
        "prompt": "保存済みテキストの移行で、ASCIIの範囲だけを含む既存データを同じバイト列で読め、日本語も表現できる符号化方式を選ぶ。",
        "choices": [
          "UTF-8",
          "ASCII",
          "ISO-8859-1",
          "UTF-16"
        ],
        "correct": 0,
        "reasons": [
          "ASCII文字を同じ1バイトで表し、日本語も符号化できる。",
          "日本語の文字を表現できない。",
          "西欧言語向けで日本語を網羅しない。",
          "日本語を扱えるがASCII文字も通常2バイトになる。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/utf-8.7.html"
      },
      {
        "number": 88,
        "category": "管理業務",
        "prompt": "アカウント一覧で、各利用者の主グループを照合したい。ローカルの /etc/passwd で主グループを直接示す欄はどれか。",
        "choices": [
          "第6欄のホーム",
          "第4欄のGID",
          "第3欄のUID",
          "第5欄のコメント"
        ],
        "correct": 1,
        "reasons": [
          "ホームディレクトリのパスが入る。",
          "主グループの数値識別子が入る。",
          "利用者自身の識別子である。",
          "氏名などを記録する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/passwd.5.html"
      },
      {
        "number": 89,
        "category": "重要なシステムサービス",
        "prompt": "systemd環境で自社の集計プログラムの標準出力をパイプで受け、直接ジャーナルに送るためのsystemd付属ツールはどれか。",
        "choices": [
          "timedatectl",
          "systemd-cat",
          "journalctl",
          "systemctl"
        ],
        "correct": 1,
        "reasons": [
          "時刻やタイムゾーンを扱う。",
          "標準入力をジャーナルへ渡せる。",
          "ジャーナルを読み取る。",
          "サービスなどのユニットを管理する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/systemd-cat.1.html"
      },
      {
        "number": 90,
        "category": "重要なシステムサービス",
        "prompt": "rsyslogの従来形式で、重要度の指定をerrとした。等号や除外指定がない場合に対象となるのはどれか。",
        "choices": [
          "errとそれより重大なもの",
          "errだけ",
          "errより軽いものだけ",
          "重要度に関係なくすべて"
        ],
        "correct": 0,
        "reasons": [
          "通常は指定した重大度をしきい値として扱う。",
          "厳密な一致には別の指定が要る。",
          "判定の方向が逆である。",
          "infoやdebugは含まれない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 91,
        "category": "重要なシステムサービス",
        "prompt": "印刷要求を受け付けるCUPSの中心的なスケジューラーの設定を確認したい。標準的な設定ファイルはどれか。",
        "choices": [
          "/etc/cups/client.conf",
          "/etc/aliases",
          "/etc/chrony.conf",
          "/etc/cups/cupsd.conf"
        ],
        "correct": 3,
        "reasons": [
          "クライアント側の接続先などを設定する。",
          "メールの別名を設定する。",
          "時刻同期の設定に使われる。",
          "スケジューラーの動作を設定する。"
        ],
        "reference": "https://www.cups.org/doc/man-cupsd.conf.html"
      },
      {
        "number": 92,
        "category": "重要なシステムサービス",
        "prompt": "従来のntpdを利用する端末で、同期先を管理する標準的なシステム設定ファイルはどれか。",
        "choices": [
          "/etc/chrony.conf",
          "/etc/timezone",
          "/etc/ntp.conf",
          "/etc/localtime"
        ],
        "correct": 2,
        "reasons": [
          "chronyd用の設定である。",
          "一部の配布版で地域名を記録する。",
          "ntpdの参照サーバーなどを設定する。",
          "ローカル時刻への変換に使う地域情報である。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 93,
        "category": "ネットワークの基礎",
        "prompt": "IPv6のアドレスを短く記載するとき、同じアドレス内で連続したゼロの組を表す二重コロンを使える回数は最大何回か。",
        "choices": [
          "1回",
          "0回",
          "2回",
          "8回"
        ],
        "correct": 0,
        "reasons": [
          "省略した組数を一意に復元するため一か所に限る。",
          "連続したゼロの組は省略できる。",
          "二か所ではゼロの組数の配分が曖昧になる。",
          "16ビットの組の数と省略記号の使用回数は異なる。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc4291.html"
      },
      {
        "number": 94,
        "category": "ネットワークの基礎",
        "prompt": "IPv4の端末が別のネットワークへ通常のルーティングで送信する。宛先に一致する経路が複数あり他の条件は同じ場合、どれを優先するか。",
        "choices": [
          "設定時刻が最も新しい経路",
          "機器名が辞書順で最初の経路",
          "プレフィックス長が最も長い経路",
          "常に既定経路"
        ],
        "correct": 2,
        "reasons": [
          "時刻で一致の具体性は決まらない。",
          "機器名の並びは経路選択の基準ではない。",
          "宛先に最も具体的に一致する経路を選ぶ。",
          "より具体的な一致があればそちらが優先される。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc1812.html"
      },
      {
        "number": 95,
        "category": "ネットワークの基礎",
        "prompt": "LANの障害記録で、機器から返された宛先到達不能の通知を確認した。IPv4でこの制御メッセージを運ぶものはどれか。",
        "choices": [
          "NTP",
          "ICMP",
          "DHCP",
          "ARP"
        ],
        "correct": 1,
        "reasons": [
          "時刻同期を行う。",
          "宛先到達不能などの通知を扱う。",
          "端末へアドレスなどを配布する。",
          "リンク上でアドレスの対応を解決する。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc1812.html"
      },
      {
        "number": 96,
        "category": "ネットワークの基礎",
        "prompt": "社内Webサイトの別名をDNSで管理する。ほかのレコードを持たない別名を正式なホスト名に対応付ける種別はどれか。",
        "choices": [
          "A",
          "NS",
          "MX",
          "CNAME"
        ],
        "correct": 3,
        "reasons": [
          "IPv4アドレスを指定する。",
          "権威サーバーを指定する。",
          "メールの配送先を指定する。",
          "別名の参照先を正規名で示す。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc1035.html"
      },
      {
        "number": 97,
        "category": "セキュリティ",
        "prompt": "自分の端末でSSHエージェントに現在登録している鍵を、秘密鍵の内容を表示せず指紋で確認したい。",
        "choices": [
          "ssh -V",
          "ssh -G と接続先名",
          "ssh-add -l",
          "ssh-add -L"
        ],
        "correct": 2,
        "reasons": [
          "クライアントのバージョンを表示する。",
          "対象ホストのクライアント設定を表示する。",
          "エージェントが保持する鍵の指紋を列挙する。",
          "指紋一覧ではなく公開鍵を出力する。"
        ],
        "reference": "https://man.openbsd.org/ssh-add.1"
      },
      {
        "number": 98,
        "category": "セキュリティ",
        "prompt": "管理者がsudoの設定を保守する。編集中の競合を抑え、保存前に構文も検査する専用ツールはどれか。",
        "choices": [
          "chage",
          "visudo",
          "vipw",
          "vigr"
        ],
        "correct": 1,
        "reasons": [
          "パスワードの有効期間を管理する。",
          "編集をロックし構文を検査する。",
          "利用者のアカウント情報を編集する。",
          "グループ情報を編集する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 99,
        "category": "セキュリティ",
        "prompt": "共有端末で保守中の一般利用者にログインを一時的に控えてもらう。pam_nologinが有効で代替パスの指定もない環境で、この目的の案内文を置けるファイルはどれか。",
        "choices": [
          "/etc/motd",
          "/etc/issue",
          "/etc/shells",
          "/etc/nologin"
        ],
        "correct": 3,
        "reasons": [
          "通常はログイン後のお知らせである。",
          "ログイン前の案内用であり、それだけで保守時の制限は行わない。",
          "利用できるシェルを列挙する。",
          "保守中の一般利用者のログインを制限し内容を通知する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/pam_nologin.8.html"
      },
      {
        "number": 100,
        "category": "セキュリティ",
        "prompt": "文書と別ファイルで配るOpenPGPの分離署名を検証する。信頼できる署名者の公開鍵と署名ファイルに加えて何が必要か。",
        "choices": [
          "署名対象となった元の文書",
          "署名者の秘密鍵",
          "受信者の秘密鍵",
          "文書のファイル名だけ"
        ],
        "correct": 0,
        "reasons": [
          "分離署名に文書本体は含まれず、対応するデータが要る。",
          "署名の作成に使うため受け手には渡さない。",
          "暗号化されていない文書の署名確認には必要ない。",
          "名前だけでは内容が一致するか判定できない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      }
    ]
  }
};
